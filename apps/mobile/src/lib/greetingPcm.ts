import { GREETING_MAX_S } from "@mimt/shared";

export const GREETING_HZ = 16_000;

/**
 * Expo's Android int16 stream contains little-endian PCM. The hardware can
 * return a different rate. Average each source interval before downsampling
 * so even 48 kHz input stays under the greeting upload limit at 60 seconds.
 * Keep only the bounded destination and never retain native buffers.
 */
export class GreetingPcm {
  private readonly samples = new Int16Array(GREETING_HZ * GREETING_MAX_S);
  private inputRate = 0;
  private written = 0;
  private sum = 0;
  private count = 0;
  private phase = 0;

  private get rate() {
    return Math.min(this.inputRate, GREETING_HZ);
  }

  get seconds() {
    return this.rate ? this.written / this.rate : 0;
  }

  /** Returns true when the time limit is reached, even mid-buffer. */
  append({ data, sampleRate, channels }: { data: ArrayBuffer; sampleRate: number; channels: number }): boolean {
    if (channels !== 1 || !Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 48000
      || (this.inputRate && this.inputRate !== sampleRate) || data.byteLength % 2) {
      throw new Error("Unsupported microphone format");
    }
    this.inputRate = sampleRate;
    const max = this.rate * GREETING_MAX_S;
    const input = new DataView(data);
    for (let i = 0; i < input.byteLength && this.written < max; i += 2) {
      this.sum += input.getInt16(i, true);
      this.count++;
      this.phase += this.rate;
      if (this.phase >= sampleRate) {
        this.samples[this.written++] = Math.round(this.sum / this.count);
        this.phase -= sampleRate;
        this.sum = this.count = 0;
      }
    }
    return this.written === max;
  }

  wav(): Uint8Array {
    if (!this.written) throw new Error("Empty microphone recording");
    const size = this.written * 2;
    const wav = new DataView(new ArrayBuffer(44 + size));
    function label(offset: number, text: string) {
      for (let i = 0; i < text.length; i++) wav.setUint8(offset + i, text.charCodeAt(i));
    }
    label(0, "RIFF");
    wav.setUint32(4, 36 + size, true);
    label(8, "WAVEfmt ");
    wav.setUint32(16, 16, true);
    wav.setUint16(20, 1, true); // PCM
    wav.setUint16(22, 1, true); // mono
    wav.setUint32(24, this.rate, true);
    wav.setUint32(28, this.rate * 2, true);
    wav.setUint16(32, 2, true);
    wav.setUint16(34, 16, true);
    label(36, "data");
    wav.setUint32(40, size, true);
    for (let i = 0; i < this.written; i++) wav.setInt16(44 + 2 * i, this.samples[i]!, true);
    return new Uint8Array(wav.buffer);
  }
}
