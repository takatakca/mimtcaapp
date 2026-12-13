import { dndActive } from "@mimt/shared";
import type { FastifyBaseLogger } from "fastify";
import type { AppDeps } from "../deps.js";
import type { Voicemail } from "../repo/types.js";

/**
 * Only the recording callback that inserted this voicemail may call this. The mailbox
 * owns the alert (including a personal extension), never the caller or the whole PBX.
 * Native and Web Push select this user's existing registrations and localize the alert.
 * Keep delivery off the webhook response path. Never retry by replaying the recording.
 */
export async function notifyNewVoicemail(
  deps: Pick<AppDeps, "repo" | "notifier" | "now">,
  vm: Pick<Voicemail, "telecomAccountId" | "fromNumber">,
  log: Pick<FastifyBaseLogger, "warn">,
  extensionBusinessId?: string,
): Promise<void> {
  try {
    const { repo } = deps;
    const account = await repo.getAccount(vm.telecomAccountId);
    if (!account || account.status === "CLOSED" || account.status === "SUSPENDED") return;
    const owner = await repo.getUser(account.ownerUserId);
    if (owner?.status !== "active") return;
    if (extensionBusinessId && !(await repo.pbx.getMembership(extensionBusinessId, owner.id))) return;

    const settings = await repo.callControls.getCallSettings(account.id);
    if (dndActive(settings.dnd, deps.now())) return;
    if (vm.fromNumber && await repo.callControls.isBlocked(account.id, vm.fromNumber)) return;

    // The lock screen needs no caller, content, account or voicemail identifiers.
    await deps.notifier.notify(owner.id, "voicemail_received", {});
  } catch {
    log.warn({ template: "voicemail_received" }, "voicemail push unavailable");
  }
}
