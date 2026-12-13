import { GREETING_MAX_S, MEDIA_LIMITS } from "@mimt/shared";
import { describe, expect, it } from "vitest";
import { GreetingPcm } from "./greetingPcm";

function pcm(samples: number[], sampleRate = 16000) {
  const bytes = new DataView(new ArrayBuffer(samples.length * 2));
  samples.forEach((s, i) => bytes.setInt16(i * 2, s, true));
  return { data: bytes.buffer, channels: 1, sampleRate };
}

describe("local Android voicemail greeting", () => {
  it("preserves signed 16-bit PCM and writes a valid mono WAV header from multiple chunks", () => {
    const audio = new GreetingPcm();
    const chunk = pcm([-32768, -12, 0]);
    expect(audio.append(chunk)).toBe(false);
    new Uint8Array(chunk.data).fill(0);
    audio.append(pcm([12, 32767]));
    const bytes = Buffer.from(audio.wav());
    expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
    expect(bytes.readUInt32LE(4)).toBe(bytes.length - 8);
    expect(bytes.toString("ascii", 8, 16)).toBe("WAVEfmt ");
    expect(bytes.readUInt32LE(16)).toBe(16);
    expect(bytes.readUInt16LE(20)).toBe(1);
    expect(bytes.readUInt16LE(22)).toBe(1);
    expect(bytes.readUInt32LE(24)).toBe(16000);
    expect(bytes.readUInt32LE(28)).toBe(32000);
    expect(bytes.readUInt16LE(32)).toBe(2);
    expect(bytes.readUInt16LE(34)).toBe(16);
    expect(bytes.toString("ascii", 36, 40)).toBe("data");
    expect(bytes.readUInt32LE(40)).toBe(10);
    expect([44, 46, 48, 50, 52].map(i => bytes.readInt16LE(i))).toEqual([-32768, -12, 0, 12, 32767]);
  });

  it("averages fallback hardware samples across buffer boundaries", () => {
    const audio = new GreetingPcm();
    audio.append(pcm([60, 120], 48000));
    audio.append(pcm([-30, 200, -100, -400], 48000));
    const bytes = Buffer.from(audio.wav());
    expect(bytes.readInt16LE(44)).toBe(50);
    expect(bytes.readInt16LE(46)).toBe(-100);
  });

  it.each([8000, 16000, 22050, 44100, 48000])("caps %i Hz, including a partial last chunk, below the server limit", sampleRate => {
    const audio = new GreetingPcm();
    const block = { data: new ArrayBuffer(sampleRate * 2), channels: 1, sampleRate };
    audio.append(pcm([1, 2, 3], sampleRate));
    for (let i = 1; i < GREETING_MAX_S; i++) expect(audio.append(block)).toBe(false);
    expect(audio.append(block)).toBe(true);
    expect(audio.append(block)).toBe(true);
    expect(audio.seconds).toBe(GREETING_MAX_S);
    const wav = Buffer.from(audio.wav());
    expect(wav.readUInt32LE(24)).toBe(Math.min(sampleRate, 16000));
    expect(wav.length).toBe(44 + 2 * Math.min(sampleRate, 16000) * GREETING_MAX_S);
    expect(wav.length).toBeLessThanOrEqual(MEDIA_LIMITS.greeting.maxBytes);
  });

  it("rejects empty drafts, malformed data, stereo and changing sample rates", () => {
    const audio = new GreetingPcm();
    expect(() => audio.wav()).toThrow();
    expect(() => audio.append({ ...pcm([]), data: new ArrayBuffer(7) })).toThrow();
    expect(() => audio.append({ ...pcm([1]), channels: 2 })).toThrow();
    expect(() => audio.append(pcm([1], 0))).toThrow();
    audio.append(pcm([1]));
    expect(() => audio.append(pcm([1], 8000))).toThrow();
  });
});
