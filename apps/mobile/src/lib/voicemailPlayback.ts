import type { VoicemailDto } from "../api/types";

type Recording = Pick<VoicemailDto, "id" | "audioUrl" | "audioUrlExpiresAt">;

function fresh(vm: Recording | undefined): vm is Recording & { audioUrl: string } {
  return !!vm?.audioUrl && !!vm.audioUrlExpiresAt && Date.parse(vm.audioUrlExpiresAt) - Date.now() >= 60_000;
}

/**
 * Loading an audio URL marks the message as listened. Creating this callback must have no
 * side effects, including when a conversation is opened through the recent activity list.
 */
export function voicemailPlayAction(
  vm: Recording,
  refresh: () => Promise<{ voicemails: Recording[] }>,
  player: { replace: (url: string) => void; play: () => void },
) {
  return async (current: () => boolean): Promise<"playing" | "cancelled" | "failed"> => {
    if (!current()) return "cancelled";
    try {
      const recording = fresh(vm) ? vm : (await refresh()).voicemails.find((item) => item.id === vm.id);
      if (!current()) return "cancelled";
      if (!fresh(recording)) return "failed";
      player.replace(recording.audioUrl);
      player.play();
      return "playing";
    } catch {
      // Do not emit errors containing private recording URLs.
      return current() ? "failed" : "cancelled";
    }
  };
}
