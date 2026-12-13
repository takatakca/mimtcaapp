import { describe, expect, it, vi } from "vitest";
import { voicemailPlayAction } from "./voicemailPlayback";

const recording = () => ({ id: "current", audioUrl: "selected", audioUrlExpiresAt: new Date(Date.now() + 900_000).toISOString() });
const stale = () => ({ ...recording(), audioUrl: "old", audioUrlExpiresAt: new Date(Date.now() - 1000).toISOString() });
const setup = () => ({
  player: { replace: vi.fn(), play: vi.fn() },
  refresh: vi.fn(async () => ({ voicemails: [{ ...recording(), id: "other", audioUrl: "different" }, recording()] })),
});

describe("Voicemail playback", () => {
  it("does not load media just because the transcript was opened", async () => {
    const { player, refresh } = setup();
    const tap = voicemailPlayAction(recording(), refresh, player);
    expect(player.replace).not.toHaveBeenCalled();
    expect(player.play).not.toHaveBeenCalled();
    expect(refresh).not.toHaveBeenCalled();
    expect(await tap(() => true)).toBe("playing");
    expect(player.replace).toHaveBeenCalledWith("selected");
    expect(player.play).toHaveBeenCalledTimes(1);
    expect(refresh).not.toHaveBeenCalled();
  });
  it("refreshes a stale link only on tap and only loads the selected recording", async () => {
    const { player, refresh } = setup();
    const tap = voicemailPlayAction(stale(), refresh, player);
    expect(refresh).not.toHaveBeenCalled();
    expect(await tap(() => true)).toBe("playing");
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(player.replace).toHaveBeenCalledExactlyOnceWith("selected");
  });
  it("never starts playback after a blur or session change during refresh", async () => {
    const { player, refresh } = setup();
    const current = vi.fn().mockReturnValueOnce(true).mockReturnValue(false);
    expect(await voicemailPlayAction(stale(), refresh, player)(current)).toBe("cancelled");
    expect(player.replace).not.toHaveBeenCalled();
    expect(player.play).not.toHaveBeenCalled();
  });
  it("cannot fall back to another recording or an invalid link", async () => {
    const { player, refresh } = setup();
    for (const vm of [{ ...recording(), id: "other" }, stale(), { ...recording(), audioUrlExpiresAt: "invalid" }]) {
      refresh.mockResolvedValueOnce({ voicemails: [vm] });
      expect(await voicemailPlayAction(stale(), refresh, player)(() => true)).toBe("failed");
    }
    expect(player.replace).not.toHaveBeenCalled();
    expect(player.play).not.toHaveBeenCalled();
  });
});
