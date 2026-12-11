import { describe, expect, it, vi } from "vitest";
import { shareFreshVoicemail } from "./voicemailShare";

const apiUrl = "https://api.example.test";
const url = apiUrl + "/v1/voicemails/selected/audio?token=header.payload.signature";
const message = () => ({ id: "selected", audioUrl: url, audioUrlExpiresAt: new Date(Date.now() + 900_000).toISOString() });
function request() {
  return {
    id: "selected", apiUrl, isCurrent: () => true,
    refresh: vi.fn(async () => ({ voicemails: [{ ...message(), id: "other", audioUrl: "unrelated" }, message()] })),
    present: vi.fn(async (_url: string) => ({ action: "dismissedAction" })),
  };
}

describe("voicemail sharing after confirmation", () => {
  it("fetches the selected recording again and opens the sheet once without assuming delivery", async () => {
    const req = request();
    expect(await shareFreshVoicemail(req)).toBe("presented");
    expect(req.refresh).toHaveBeenCalledTimes(1);
    expect(req.present).toHaveBeenCalledTimes(1);
    expect(req.present).toHaveBeenCalledWith(url);
  });
  it("does not request a link after leaving the account", async () => {
    const req = request();
    expect(await shareFreshVoicemail({ ...req, isCurrent: () => false })).toBe("cancelled");
    expect(req.refresh).not.toHaveBeenCalled();
    expect(req.present).not.toHaveBeenCalled();
  });
  it("discards responses after blur, sign-out or account switch", async () => {
    const req = request();
    const isCurrent = vi.fn().mockReturnValueOnce(true).mockReturnValue(false);
    expect(await shareFreshVoicemail({ ...req, isCurrent })).toBe("cancelled");
    expect(req.present).not.toHaveBeenCalled();
  });
  it("does not share a deleted message or fall back to a different recording", async () => {
    const req = request();
    req.refresh.mockResolvedValue({ voicemails: [{ ...message(), id: "other" }] });
    expect(await shareFreshVoicemail(req)).toBe("failed");
    expect(req.present).not.toHaveBeenCalled();
  });
  it("rejects missing audio, stale links, invalid expiry, wrong message and untrusted URLs", async () => {
    for (const changes of [
      { audioUrl: null }, { audioUrlExpiresAt: null }, { audioUrlExpiresAt: "invalid" },
      { audioUrlExpiresAt: new Date(Date.now() - 60_000).toISOString() },
      { audioUrlExpiresAt: new Date(Date.now() + 30_000).toISOString() },
      { audioUrl: url.replace("selected", "other") }, { audioUrl: url.replace("api.", "other.") },
      { audioUrl: url + "&extra=value" }, { audioUrl: url.split("=")[0] + "=" },
    ]) {
      const req = request();
      const refresh = async () => ({ voicemails: [{ ...message(), ...changes }] });
      expect(await shareFreshVoicemail({ ...req, refresh })).toBe("failed");
      expect(req.present).not.toHaveBeenCalled();
    }
  });
  it("fails closed on a network error or a rejected native sheet", async () => {
    const req = request();
    req.refresh.mockRejectedValueOnce(new Error("offline"));
    expect(await shareFreshVoicemail(req)).toBe("failed");
    expect(req.present).not.toHaveBeenCalled();
    req.present.mockRejectedValueOnce(new Error(url));
    expect(await shareFreshVoicemail(req)).toBe("failed");
    expect(req.present).toHaveBeenCalledTimes(1);
  });
});
