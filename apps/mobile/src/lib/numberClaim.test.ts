import type { ClaimNumberResponse, MeResponse } from "@mimt/shared";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiClientError } from "../api/errors";
import { canPlaceCall } from "./dial";
import { canClaim, confirmedLine, createNumberClaims, loadInventory } from "./numberClaim";
import { nextOnboardingStep } from "./onboarding";

const number = "+15145550101";
const line: ClaimNumberResponse = { id: "chosen", e164: number, state: "active" };
const me = {
  user: { id: "member" }, account: { id: "a", plan: "lock", kind: "consumer", status: "ACTIVE_INDEPENDENT" },
  e911: { addressRegistered: true, noticeAccepted: true, noticeVersion: "1" }, numbers: [],
} as unknown as MeResponse;
const active = { ...me, numbers: [line] };
const other = { ...active, account: { ...me.account, id: "b" } };
const differentUser = { ...active, user: { ...me.user, id: "someone" } };
const inventory = { areaCode: "514", numbers: [{ e164: number }] };
function fixture() {
  const claims = createNumberClaims();
  const client = {
    availableNumbers: vi.fn(async () => inventory),
    me: vi.fn(async () => me),
    claimNumber: vi.fn(async (_value: string, _signal: AbortSignal) => line),
  };
  const refresh = vi.fn(async (): Promise<MeResponse | null> => active);
  const submit = (current = () => true) => claims.submit(me, "514", number, current, client, refresh);
  const get = () => claims.get(me)!;
  return { claims, client, refresh, submit, get };
}
afterEach(() => vi.useRealTimers());

describe("first-line activation", () => {
  it("does not accept a route or cached profile as proof", async () => {
    const { claims, get, submit, refresh } = fixture();
    expect(claims.get(active)).toBeUndefined();
    await submit();
    expect(refresh).toHaveBeenCalledOnce();
    expect(confirmedLine(get(), active)).toEqual(line);
    expect(confirmedLine(get(), me)).toBeUndefined();
    expect(confirmedLine(get(), other)).toBeUndefined();
    expect(claims.get(other)).toBeUndefined();
    expect(claims.get(differentUser)).toBeUndefined();
    claims.finish(get());
    expect(get()).toBeUndefined();
  });

  it.each([null, me, other, differentUser, { ...active, numbers: [{ ...line, id: "else" }] },
    { ...active, numbers: [{ ...line, e164: "+15145550102" }] },
    { ...active, numbers: [{ ...line, state: "locked" as const }] }])(
    "requires fresh account, user, active state, number and receipt ID (%#)", async profile => {
      const { claims, get, submit, client, refresh } = fixture();
      refresh.mockResolvedValueOnce(profile);
      await submit();
      expect(get().phase).toBe("unknown");
      expect(confirmedLine(get(), active)).toBeUndefined();
      await submit();
      await claims.check(get(), refresh);
      expect(confirmedLine(get(), active)).toEqual(line);
      expect(client.claimNumber).toHaveBeenCalledOnce();
    });

  it.each(["offline", "server", "missing ID", "wrong number", "inactive"])(
    "offers only a profile check after an ambiguous result (%s)", async reason => {
      const { claims, get, submit, client, refresh } = fixture();
      if (reason === "offline") client.claimNumber.mockRejectedValueOnce(new Error());
      if (reason === "server") client.claimNumber.mockRejectedValueOnce(new ApiClientError(500, null, "error.server", ""));
      if (reason === "missing ID") client.claimNumber.mockResolvedValueOnce({ ...line, id: "" });
      if (reason === "wrong number") client.claimNumber.mockResolvedValueOnce({ ...line, e164: "+15145550102" });
      if (reason === "inactive") client.claimNumber.mockResolvedValueOnce({ ...line, state: "grace" });
      await submit();
      expect(get().phase).toBe("unknown");
      expect(refresh).not.toHaveBeenCalled();
      await submit();
      const stale = get();
      await Promise.all([claims.check(stale, refresh), claims.check(stale, refresh)]);
      expect(confirmedLine(get(), active)).toEqual(line);
      expect(refresh).toHaveBeenCalledOnce();
      expect(client.claimNumber).toHaveBeenCalledOnce();
    });

  it("blocks stale, changed and already taken selections before the POST", async () => {
    const { submit, client } = fixture();
    client.availableNumbers.mockResolvedValueOnce({ ...inventory, numbers: [] });
    expect(await submit()).toBe("error.numberTaken");
    client.me.mockResolvedValueOnce({ ...me, account: other.account });
    expect(await submit()).toBe("number.changed");
    client.me.mockResolvedValueOnce({ ...me, account: { ...me.account, plan: "premium" } });
    expect(await submit()).toBe("number.changed");
    expect(await submit(vi.fn().mockReturnValueOnce(true).mockReturnValueOnce(false))).toBe("number.changed");
    expect(client.claimNumber).not.toHaveBeenCalled();
  });

  it("permits a new explicit selection only after a definite refusal", async () => {
    const { submit, client, get } = fixture();
    client.claimNumber.mockRejectedValueOnce(new ApiClientError(409, "number_unavailable", "error.numberTaken", ""));
    expect(await submit()).toBe("error.numberTaken");
    expect(get()).toBeUndefined();
    expect(client.claimNumber).toHaveBeenCalledOnce();
  });

  it("times out an ambiguous POST, with no replay or late success", async () => {
    vi.useFakeTimers();
    const { submit, client, get } = fixture();
    let finish!: (n: ClaimNumberResponse) => void;
    client.claimNumber.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
    const requests = [submit(), submit()];
    await vi.advanceTimersByTimeAsync(30_000);
    await Promise.all(requests);
    expect(client.claimNumber.mock.calls[0]?.[1].aborted).toBe(true);
    finish(line);
    await submit();
    expect(get().phase).toBe("unknown");
    expect(client.claimNumber).toHaveBeenCalledOnce();
  });

  it("leaves a slow profile check uncertain and ignores its late reply", async () => {
    vi.useFakeTimers();
    const { submit, claims, get, client, refresh } = fixture();
    let finish!: (profile: MeResponse) => void;
    refresh.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
    const pending = submit();
    await vi.advanceTimersByTimeAsync(8000);
    await pending;
    finish(active);
    await Promise.resolve();
    expect(get().phase).toBe("unknown");
    expect(confirmedLine(get(), active)).toBeUndefined();
    await claims.check(get(), refresh);
    expect(confirmedLine(get(), active)).toEqual(line);
    expect(client.claimNumber).toHaveBeenCalledOnce();
  });

  it("keeps Free on handle onboarding and never blocks 9-1-1", () => {
    const free = { ...me, account: { ...me.account, plan: "free" as const } };
    expect(canClaim(free)).toBe(false);
    expect(nextOnboardingStep(free)).toBeNull();
    expect(nextOnboardingStep(me)).toBe("number");
    expect(canClaim({ ...me, e911: { ...me.e911, noticeAccepted: false } })).toBe(false);
    expect(canPlaceCall("9-1-1", undefined)).toBe(true);
  });
});

describe("inventory deadlines", () => {
  it.each(["public", "account"])("expires %s reads after 8 seconds, ignores late data and allows a new lookup", async access => {
    vi.useFakeTimers();
    let finish!: (data: unknown) => void;
    const read = vi.fn((_code: string, _signal: AbortSignal) => new Promise<unknown>(resolve => { finish = resolve; }));
    const onRows = vi.fn();
    const first = loadInventory("514", read).then(onRows).catch(() => "expired");
    await vi.advanceTimersByTimeAsync(8000);
    expect(await first).toBe("expired");
    expect(read.mock.calls[0]?.[1].aborted).toBe(true);
    finish(inventory);
    const reply = access === "public" ? { areaCodes: ["514"], numbers: inventory.numbers } : inventory;
    expect(await loadInventory("514", async () => reply)).toEqual([number]);
    expect(onRows).not.toHaveBeenCalled();
  });
});
