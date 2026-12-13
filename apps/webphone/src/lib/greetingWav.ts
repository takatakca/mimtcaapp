import { GREETING_MAX_S } from "@mimt/shared";

/** Mono PCM, 16 kHz, 16 bit. A minute is under 2 MiB. Include only complete samples within the limit. */
const SAMPLE_RATE = 16_000;

export function greetingWav(audio: Pick<AudioBuffer, "numberOfChannels" | "getChannelData" | "sampleRate" | "length">) {
  if (!audio.length || audio.sampleRate !== SAMPLE_RATE || !audio.numberOfChannels) throw new Error("Invalid audio");
  const channels = Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i));
  const frames = Math.min(audio.length, SAMPLE_RATE * GREETING_MAX_S);
  const data = new DataView(new ArrayBuffer(44 + frames * 2));
  const label = (offset: number, s: string) => [...s].forEach((c, i) => data.setUint8(offset + i, c.charCodeAt(0)));
  label(0, "RIFF");
  data.setUint32(4, data.byteLength - 8, true);
  label(8, "WAVEfmt ");
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 1, true);
  data.setUint32(24, SAMPLE_RATE, true);
  data.setUint32(28, SAMPLE_RATE * 2, true);
  data.setUint16(32, 2, true);
  data.setUint16(34, 16, true);
  label(36, "data");
  data.setUint32(40, frames * 2, true);
  for (let i = 0; i < frames; i++) {
    let sum = 0;
    for (const channel of channels) sum += channel[i]!;
    const sample = Math.min(1, Math.max(-1, sum / channels.length));
    data.setInt16(44 + i * 2, Math.round(sample * (sample < 0 ? 32768 : 32767)), true);
  }
  return data.buffer;
}

export async function convertGreeting(source: Blob) {
  // decodeAudioData also resamples the browser's recording (WebM, MP4, etc.) to the context rate.
  const context = new OfflineAudioContext(1, 1, SAMPLE_RATE);
  const audio = await context.decodeAudioData(await source.arrayBuffer());
  return new File([greetingWav(audio)], "mimt.wav", { type: "audio/wav" });
}
