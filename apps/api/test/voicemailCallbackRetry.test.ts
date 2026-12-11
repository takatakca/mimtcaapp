// Tenth rehearsal layer: Twilio retries the voicemail recording callback until it gets a 2xx. Whatever the first
// delivery did (one voicemail, one email, one private copy, one transcription) a retry must not do again.
// Memory repository only (the email outbox is read through the memory test double). No real call, no secret.
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { MemoryRepository } from "../src/repo/memory.js";
import { MemoryMediaStore } from "../src/gateways/media.js";
import { fakeTwilio, makeUser, setup, twilioPost, type Ctx } from "./helpers.js";

let ctx: Ctx;
let repo: MemoryRepository;
let store: MemoryMediaStore;
let tw: ReturnType<typeof makeTwilio>;
const makeTwilio = () => ({
  ...fakeTwilio(),
  fetchRecording: vi.fn(async (_i: { recordingSid: string }) => ({ contentType: "audio/mpeg", body: Buffer.from("ID3audio") })),
  deleteRecording: vi.fn(async (_i: { recordingSid: string }) => {}),
});

beforeEach(async () => {
  tw = makeTwilio();
  ctx = await setup({ twilio: tw as never });
  store = new MemoryMediaStore();
  ctx.deps.mediaFiles = store;
  ctx.deps.media = store as never;
  repo = ctx.repo;
});

async function optedInUser() {
  const u = await makeUser(ctx, { number: "+15145550100" });
  await repo.upsertSubscription({ telecomAccountId: u.account.id, kind: "plan", code: "premium", quantity: 1, stripeSubscriptionId: "sub_p", status: "active", source: "stripe", currentPeriodEnd: null });
  await repo.updateUser(u.user.id, { email: "client@exemple.ca" });
  expect((await ctx.app.inject({ method: "PATCH", url: "/v1/voicemail/settings", headers: u.auth, payload: { emailEnabled: true } })).statusCode).toBe(200);
  return u;
}

describe("voicemail recording callback retried", () => {
  it("the same callback delivered 4 times (2 at once, 2 later): one voicemail, one email in the outbox", async () => {
    const u = await optedInUser();
    const SID = "CAvm0000000000000000000000000001";
    await twilioPost(ctx, "/webhooks/twilio/voice/inbound", { CallSid: SID, From: "+14165550123", To: "+15145550100" });
    const cb = () =>
      twilioPost(ctx, `/webhooks/twilio/voice/recording?n=${u.number!.id}`, {
        CallSid: SID, RecordingSid: "REvm1", RecordingUrl: "https://api.twilio.com/rec/REvm1", RecordingDuration: "42", RecordingStatus: "completed",
      });
    const rs = [...(await Promise.all([cb(), cb()])), await cb(), await cb()];
    expect(rs.every((r) => r.statusCode === 204)).toBe(true);
    expect(await repo.listVoicemails(u.account.id)).toHaveLength(1);
    expect(repo.media.emails.filter((e) => e.template === "voicemail_received")).toHaveLength(1);
  });
});
