import type { VoicemailDto } from "../api/types";

type Audio = Pick<VoicemailDto, "id" | "audioUrl" | "audioUrlExpiresAt">;

interface ShareRequest {
  id: string;
  apiUrl: string;
  isCurrent: () => boolean;
  refresh: () => Promise<{ voicemails: Audio[] }>;
  present: (url: string) => Promise<unknown>;
}

/** Called only after confirmation. Never reuse the playback URL, even when the refresh fails. */
export async function shareFreshVoicemail(request: ShareRequest): Promise<"presented" | "cancelled" | "failed"> {
  try {
    if (!request.isCurrent()) return "cancelled";
    const { voicemails } = await request.refresh();
    if (!request.isCurrent()) return "cancelled";
    const vm = voicemails.find((v) => v.id === request.id);
    if (!vm?.audioUrl || !vm.audioUrlExpiresAt) return "failed";
    const expires = Date.parse(vm.audioUrlExpiresAt);
    if (!Number.isFinite(expires) || expires - Date.now() < 60_000) return "failed";
    const prefix = request.apiUrl + "/v1/voicemails/" + encodeURIComponent(request.id) + "/audio?token=";
    if (!prefix.startsWith("https://") || !vm.audioUrl.startsWith(prefix)) return "failed";
    if (!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(vm.audioUrl.slice(prefix.length))) return "failed";
    await request.present(vm.audioUrl);
    // The system sheet may have been dismissed. Never claim that a recipient got the recording.
    return "presented";
  } catch {
    // Error details can include the signed URL.
    return request.isCurrent() ? "failed" : "cancelled";
  }
}
