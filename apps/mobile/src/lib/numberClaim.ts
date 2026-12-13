import { PLANS, type ClaimNumberResponse, type MeResponse } from "@mimt/shared";
import { ApiClientError } from "../api/errors";
import type { TKey } from "../i18n/core";
import { exactInventory } from "./numberRegion";

type Owner = { userId: string; accountId: string };
type Ticket = Owner & {
  e164: string;
  lineId?: string;
  phase: "ordering" | "checking" | "unknown" | "confirmed";
};
type Refresh = (check: Owner & { signal: AbortSignal }) => Promise<MeResponse | null>;
type Inventory = (code: string, signal: AbortSignal) => Promise<unknown>;
type Client = {
  availableNumbers: Inventory;
  me: (signal: AbortSignal) => Promise<MeResponse>;
  claimNumber: (number: string, signal: AbortSignal) => Promise<ClaimNumberResponse>;
};

async function bounded<T>(ms: number, run: (signal: AbortSignal) => Promise<T>, controller = new AbortController()) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      run(controller.signal),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error("deadline exceeded"));
          controller.abort();
        }, ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/** Both guest and signed-in lookups expire even when native fetch ignores cancellation. */
export async function loadInventory(code: string, read: Inventory, controller?: AbortController) {
  const response = await bounded(8_000, signal => read(code, signal), controller);
  return exactInventory(code, response);
}

export function canClaim(me: MeResponse | null): me is MeResponse {
  return !!me?.user?.id && !!me.account?.id && ["active", "ACTIVE_INDEPENDENT", "ACTIVE_MANAGED"].includes(me.account.status)
    && PLANS[me.account.plan]?.caps.hasNumber === true && Array.isArray(me.numbers) && me.numbers.length === 0
    && me.e911?.addressRegistered === true && me.e911.noticeAccepted === true && !!me.e911.noticeVersion;
}

function matches(ticket: Owner, me: MeResponse | null): me is MeResponse {
  return !!me && me.user?.id === ticket.userId && me.account?.id === ticket.accountId;
}

function activeLine(ticket: Ticket, me: MeResponse | null) {
  if (!matches(ticket, me) || !Array.isArray(me.numbers)) return;
  return me.numbers.find(n => n?.state === "active" && n.e164 === ticket.e164 &&
    typeof n.id === "string" && n.id.trim() && (!ticket.lineId || ticket.lineId === n.id));
}

/** Rendering requires both a successful, fresh profile read and the same line in the current session. */
export function confirmedLine(ticket: Ticket, me: MeResponse | null) {
  return ticket.phase === "confirmed" ? activeLine(ticket, me) : undefined;
}

function refusal(error: unknown): TKey | null {
  if (!(error instanceof ApiClientError) || !error.status || error.status >= 500) return null;
  if (error.code === "number_unavailable" || error.code === "number_taken") return "error.numberTaken";
  if (error.code === "verification_required") return "error.phoneRequired";
  return [400, 401, 402, 403, 429].includes(error.status) ? error.key : null;
}

/** Kept in memory across screen changes. Routes and links never carry the number or an activation flag. */
export function createNumberClaims() {
  const pending = new Map<string, Ticket>();
  const listeners = new Set<() => void>();
  const key = (owner: Owner) => JSON.stringify([owner.accountId, owner.userId]);
  const write = (ticket: Ticket, next: Ticket | null) => {
    if (next) pending.set(key(ticket), next);
    else pending.delete(key(ticket));
    listeners.forEach(listener => listener());
  };
  function get(me: MeResponse | null) {
    return me ? pending.get(key({ userId: me.user.id, accountId: me.account.id })) : undefined;
  }

  /** Read-only reconciliation. A timeout, unmount or missing line can never issue another order. */
  async function check(ticket: Ticket, refresh: Refresh) {
    if (pending.get(key(ticket)) !== ticket || ticket.phase === "ordering" || ticket.phase === "checking") return;
    const checking: Ticket = { ...ticket, phase: "checking" };
    write(ticket, checking);
    const profile = await bounded(8_000, signal =>
      refresh({ accountId: ticket.accountId, userId: ticket.userId, signal })).catch(() => null);
    const line = activeLine(ticket, profile);
    write(checking, line ? { ...ticket, phase: "confirmed", lineId: line.id } : { ...ticket, phase: "unknown" });
  }

  async function submit(
    me: MeResponse, code: string, e164: string, current: () => boolean, client: Client, refresh: Refresh,
  ): Promise<TKey | null> {
    if (!canClaim(me) || !current()) return "number.changed";
    if (get(me)) return null;
    const ticket: Ticket = { userId: me.user.id, accountId: me.account.id, e164, phase: "ordering" };
    try {
      const [fresh, rows] = await Promise.all([
        bounded(8_000, signal => client.me(signal)),
        loadInventory(code, client.availableNumbers),
      ]);
      if (!current() || !canClaim(fresh) || !matches(ticket, fresh) || fresh.account.plan !== me.account.plan
        || fresh.account.kind !== me.account.kind || fresh.account.status !== me.account.status
        || fresh.e911.noticeVersion !== me.e911.noticeVersion) return "number.changed";
      if (!rows.includes(e164)) return "error.numberTaken";
    } catch {
      return "numberRegion.unavailable";
    }
    if (get(me)) return null;
    write(ticket, ticket);
    let receipt: ClaimNumberResponse;
    try {
      receipt = await bounded(30_000, signal => client.claimNumber(e164, signal));
    } catch (err) {
      const reason = refusal(err);
      write(ticket, reason ? null : { ...ticket, phase: "unknown" });
      return reason;
    }
    if (receipt?.e164 !== e164 || receipt.state !== "active" || typeof receipt.id !== "string" || !receipt.id.trim()) {
      write(ticket, { ...ticket, phase: "unknown" });
      return null;
    }
    const received: Ticket = { ...ticket, phase: "unknown", lineId: receipt.id };
    write(ticket, received);
    await check(received, refresh);
    return null;
  }
  return {
    get, check, submit,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    finish(ticket: Ticket) {
      if (ticket.phase === "confirmed" && pending.get(key(ticket)) === ticket) write(ticket, null);
    },
  };
}

export const numberClaims = createNumberClaims();
