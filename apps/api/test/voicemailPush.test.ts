import { DEFAULT_CALL_SETTINGS } from "@mimt/shared";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CompositeNotifier, NativePushNotifier, type NativePushSender } from "../src/services/nativePush.js";
import { notifyNewVoicemail } from "../src/services/voicemailPush.js";
import { pushPayload, WebPushNotifier } from "../src/services/webPush.js";
import { makeUser, setup, twilioPost, type Ctx } from "./helpers.js";
import { makeBusiness } from "./pbxFixtures.js";

let ctx: Ctx;
beforeEach(async () => { ctx = await setup(); });
afterEach(async () => { await ctx.app.close(); });

const recording = { CallSid: "test-call", RecordingSid: "test-recording", RecordingStatus: "completed" };
const record = (numberId: string, changes: Partial<typeof recording> = {}) =>
  twilioPost(ctx, `/webhooks/twilio/voice/recording?n=${numberId}`, { ...recording, ...changes });
const personal = () => makeUser(ctx, { number: "+15145550100" });
const settle = () => new Promise<void>((resolve) => setImmediate(resolve));

describe("new voicemail push", () => {
  it("alerts the owner once on concurrent callbacks, independently of AI, transcription and email", async () => {
    const u = await personal();
    const receive = () => record(u.number!.id);
    const results = [...await Promise.all([receive(), receive()]), await receive()];
    expect(results.map((r) => r.statusCode)).toEqual([204, 204, 204]);
    await settle();
    expect(ctx.notifier.sent).toEqual([[u.user.id, "voicemail_received", {}]]);
    expect(ctx.repo.media.emails).toHaveLength(0);
    expect(await ctx.repo.listVoicemails(u.account.id)).toHaveLength(1);
    await record(u.number!.id, { RecordingSid: "next-recording", CallSid: "next-call" });
    await settle();
    expect(ctx.notifier.sent).toHaveLength(2);
  });

  it("never displays private voicemail metadata even when given additional content", () => {
    const data = { from: "caller", voicemailId: "internal", text: "transcript", audioUrl: "private" };
    expect(pushPayload("voicemail_received", data, "fr-CA")).toEqual({
      title: "Nouveau message vocal", body: "Écoutez-le dans MIMT.", url: "/messagerie", tag: "vm",
    });
  });

  it("ignores unfinished or incomplete deliveries", async () => {
    const u = await personal();
    await record(u.number!.id, { RecordingStatus: "in-progress" });
    await record(u.number!.id, { RecordingSid: "" });
    await settle();
    expect(ctx.notifier.sent).toEqual([]);
    expect(await ctx.repo.listVoicemails(u.account.id)).toEqual([]);
  });

  it("keeps an ordinary voicemail silent during quiet hours or for a blocked caller", async () => {
    const u = await personal();
    const controls = ctx.repo.callControls;
    await controls.saveCallSettings(u.account.id, { ...DEFAULT_CALL_SETTINGS, dnd: { enabled: true, schedule: null } });
    await record(u.number!.id);
    await settle();
    await controls.saveCallSettings(u.account.id, { ...DEFAULT_CALL_SETTINGS, blockedCallAction: "voicemail" });
    const caller = "+14165550123";
    await controls.addBlock({ telecomAccountId: u.account.id, e164: caller, label: null });
    await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: "blocked", From: caller, To: u.number!.e164 });
    await record(u.number!.id, { CallSid: "blocked", RecordingSid: "blocked-recording" });
    await settle();
    expect(await ctx.repo.listVoicemails(u.account.id)).toHaveLength(2);
    expect(ctx.notifier.sent).toEqual([]);
  });

  it("does not alert a subsequent holder on a late recording callback", async () => {
    const u = await personal();
    const another = await makeUser(ctx);
    await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: recording.CallSid, To: u.number!.e164 });
    await ctx.repo.updateNumber(u.number!.id, { telecomAccountId: another.account.id });
    await record(u.number!.id);
    await settle();
    expect(ctx.notifier.sent).not.toContainEqual([another.user.id, "voicemail_received", expect.anything()]);
  });

  it("keeps the general mailbox and the assigned PBX extension separate, including retries", async () => {
    const { business, didNumber, owner, ext, staff } = await makeBusiness(ctx);
    const path = `/webhooks/twilio/pbx/voicemail-recorded?b=${business.id}&n=${didNumber.id}`;
    const extension = () => twilioPost(ctx, path + "&x=" + ext.id, recording);
    await Promise.all([extension(), extension()]);
    await settle();
    expect(ctx.notifier.sent).toEqual([[staff.user.id, "voicemail_received", {}]]);
    await twilioPost(ctx, path, { ...recording, RecordingSid: "general", CallSid: "general-call" });
    await settle();
    expect(ctx.notifier.sent).toEqual([[staff.user.id, "voicemail_received", {}], [owner.user.id, "voicemail_received", {}]]);
  });

  it("does not redirect a missing or foreign extension's alert to the owner", async () => {
    const a = await makeBusiness(ctx);
    const b = await makeBusiness(ctx, { did: "+15145550101" });
    const path = `/webhooks/twilio/pbx/voicemail-recorded?b=${a.business.id}&n=${a.didNumber.id}&x=${b.ext.id}`;
    await twilioPost(ctx, path, recording);
    await settle();
    expect(ctx.notifier.sent).toEqual([]);
  });

  it("skips an extension with no active membership", async () => {
    const { business, didNumber, ext } = await makeBusiness(ctx);
    vi.spyOn(ctx.repo.pbx, "getMembership").mockResolvedValue(null);
    const path = `/webhooks/twilio/pbx/voicemail-recorded?b=${business.id}&n=${didNumber.id}&x=${ext.id}`;
    await twilioPost(ctx, path, recording);
    await settle();
    expect(ctx.notifier.sent).toEqual([]);
  });

  it("skips inaccessible mailboxes and owners", async () => {
    const a = await personal();
    const b = await makeUser(ctx, { number: "+15145550101" });
    await ctx.repo.updateAccount(a.account.id, { status: "CLOSED" });
    await ctx.repo.updateUser(b.user.id, { status: "pending_deletion" });
    await record(a.number!.id);
    await record(b.number!.id, { RecordingSid: "pending", CallSid: "pending-call" });
    await settle();
    expect(ctx.notifier.sent).toEqual([]);
  });

  it("uses only registered providers for this mailbox and sends generic, localized, non-call alerts", async () => {
    const owner = await personal();
    const other = await makeUser(ctx);
    const { repo, cipher } = ctx.deps;
    const log = { info: vi.fn(), warn: vi.fn() };
    const send = vi.fn(async (_sub: unknown, _payload: string) => undefined);
    const senders = (["fcm", "apns", "hms", "adm"] as const).map((provider) => ({
      provider, incomingCall: provider === "fcm" || provider === "apns" ? "skip" : "alert",
      send: vi.fn<NativePushSender["send"]>(async () => "sent"),
    } satisfies NativePushSender));
    ctx.deps.notifier = new CompositeNotifier([
      new WebPushNotifier({ repo, cipher, log }, send), new NativePushNotifier({ repo, senders, log }),
    ]);
    async function subscribe(userId: string) {
      await repo.webPush.upsert({ userId, endpoint: "https://example.invalid/" + userId, p256dh: "unused", auth: "unused" });
      for (const { provider } of senders) {
        await repo.upsertPushToken({ userId, token: provider + userId, provider, kind: "messages", platform: provider === "apns" ? "ios" : "android" });
      }
    }
    const vm = { telecomAccountId: owner.account.id, fromNumber: "+14165550123" };
    await subscribe(other.user.id);
    await notifyNewVoicemail(ctx.deps, vm, log);
    expect(send).not.toHaveBeenCalled();
    for (const s of senders) expect(s.send).not.toHaveBeenCalled();
    await subscribe(owner.user.id);
    await repo.updateUser(owner.user.id, { locale: "en-CA" });
    await notifyNewVoicemail(ctx.deps, vm, log);
    const expected = { title: "New voicemail", body: "Listen in MIMT.", url: "/messagerie", tag: "vm" };
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0]![0]).toMatchObject({ endpoint: "https://example.invalid/" + owner.user.id });
    expect(JSON.parse(send.mock.calls[0]![1])).toEqual(expected);
    for (const s of senders) {
      expect(s.send).toHaveBeenCalledTimes(1);
      expect(s.send).toHaveBeenCalledWith(s.provider + owner.user.id, {
        ...expected, template: "voicemail_received", urgent: false, ttlSeconds: 3600,
      });
    }
  });

  it("acknowledges and preserves storage if delivery fails, without leaking details or retrying", async () => {
    const u = await personal();
    const notify = vi.fn(async () => { throw new Error("private detail"); });
    ctx.deps.notifier = { notify };
    expect((await record(u.number!.id)).statusCode).toBe(204);
    expect((await record(u.number!.id)).statusCode).toBe(204);
    await settle();
    expect(notify).toHaveBeenCalledTimes(1);
    expect(await ctx.repo.listVoicemails(u.account.id)).toHaveLength(1);
    const log = { warn: vi.fn() };
    await notifyNewVoicemail(ctx.deps, { telecomAccountId: u.account.id, fromNumber: null }, log);
    expect(log.warn.mock.calls).toEqual([[{ template: "voicemail_received" }, "voicemail push unavailable"]]);
  });
});
