import { GREETING_MAX_S } from "@mimt/shared";
import { expect, it } from "vitest";
import { greetingWav } from "./greetingWav";

it("downmixes the channels, clamps peaks and emits a valid 16 kHz mono PCM header", () => {
  const channels = [Float32Array.of(2, -1, 1, 1), Float32Array.of(1, -1, -1, 0)];
  const wav = greetingWav({ numberOfChannels: 2, sampleRate: 16000, length: 4, getChannelData: (i) => channels[i]! });
  const data = new DataView(wav);
  expect(new TextDecoder().decode(wav.slice(0, 4))).toBe("RIFF");
  expect(new TextDecoder().decode(wav.slice(8, 16))).toBe("WAVEfmt ");
  expect(data.getUint32(4, true)).toBe(wav.byteLength - 8);
  expect(data.getUint16(22, true)).toBe(1);
  expect(data.getUint32(24, true)).toBe(16000);
  expect(data.getUint16(34, true)).toBe(16);
  expect(data.getUint32(40, true)).toBe(8);
  expect([44, 46, 48, 50].map((offset) => data.getInt16(offset, true))).toEqual([32767, -32768, 0, 16384]);
});

it("rejects empty audio and truncates overshoot at the greeting limit", () => {
  const length = 16000 * GREETING_MAX_S;
  const audio = { numberOfChannels: 1, sampleRate: 16000, length: length + 4000, getChannelData: () => new Float32Array(length + 4000) };
  expect(greetingWav(audio).byteLength).toBe(44 + length * 2);
  expect(() => greetingWav({ ...audio, length: 0 })).toThrow();
});
