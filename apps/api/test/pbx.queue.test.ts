import { describe, expect, it } from "vitest";
import { queueName, enqueueCaller, dequeueCaller, queueWait } from "../src/pbx/queue.js";
const businessId = "11111111-1111-4111-8111-111111111111";
const groupId = "22222222-2222-4222-8222-222222222222";
describe("PBX queue primitives", () => {
  it("isolates provider queues by business and group", () => {
    expect(queueName(businessId, groupId)).not.toBe(queueName(groupId, groupId));
    expect(() => queueName("shared-name", groupId)).toThrow();
    const name = queueName(businessId, groupId);
    expect(name).toHaveLength(64);
    expect(enqueueCaller({ businessId, groupId, waitUrl: "https://example.test/wait", actionUrl: "https://example.test/result" }).toString()).toContain(name);
    expect(dequeueCaller({ businessId, groupId }).toString()).toContain(name);
  });
  it("uses bounded fallback prompts when no hold-music asset is configured", () => {
    const out = queueWait({ elapsedS: 0, maxWaitS: 60 });
    expect(out.toString()).toContain("Veuillez patienter.");
    expect(out.toString()).toContain("Please hold.");
    expect(out.toString()).toContain("<Pause");
  });
  it("wraps hold music in an interruptible DTMF gather without unsupported pause verbs", () => {
    const out = queueWait({ elapsedS: 10, maxWaitS: 60, audioUrl: "https://example.test/audio?token=signed", inputUrl: "https://example.test/leave" }).toString();
    expect(out).toContain("<Gather");
    expect(out).toContain("https://example.test/leave");
    expect(out).toContain("https://example.test/audio?token=signed");
    expect(out).not.toContain("<Pause");
  });
  it("plays private audio while waiting and leaves at the deadline", () => {
    const audioUrl = "https://example.test/audio?token=signed";
    expect(queueWait({ elapsedS: 0, maxWaitS: 60, audioUrl }).toString()).toContain(audioUrl);
    expect(queueWait({ elapsedS: 60, maxWaitS: 60, audioUrl }).toString()).toContain("<Leave");
    expect(queueWait({ elapsedS: NaN, maxWaitS: 60 }).toString()).toContain("<Leave");
    expect(queueWait({ elapsedS: 59, maxWaitS: 60 }).toString()).toContain('length="1"');
  });
});
