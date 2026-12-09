import { mkdirSync, writeFileSync } from "node:fs";

// Reproducible synthesized soundtrack. Times follow the picture edit.
const rate = 44100;
const length = Math.ceil((950 / 60) * rate);
const mix = new Float32Array(length);
function voice(start, duration, sample) {
  const offset = Math.round(start * rate);
  for (let i = 0; i < duration * rate && offset + i < length; i++) {
    const t = i / rate;
    mix[offset + i] += sample(t, t / duration);
  }
}
const tau = 2 * Math.PI;
let seed = 29;
function hiss() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
}
for (const beat of [
  1.53, 1.91, 2.17, 2.59, 3.05, 3.48, 4.16, 4.53, 5.21, 5.87, 6.94, 7.84, 8.39,
  9.32, 9.76, 10.38, 11.34, 11.7, 11.87, 12.16, 12.39, 12.62, 12.88, 13.1,
  13.48, 13.9,
]) {
  voice(
    beat,
    0.32,
    (t) =>
      0.43 *
        Math.exp(-15 * t) *
        Math.sin(tau * (53 * t + 0.89 * (1 - Math.exp(-32 * t)))) +
      0.09 * hiss() * Math.exp(-100 * t),
  );
}
for (const end of [3.2, 5.87, 8.39, 9.32, 11.34, 13.48]) {
  voice(
    end - 0.45,
    0.45,
    (t, p) =>
      0.2 *
      p *
      p *
      (0.45 * Math.sin(tau * (130 * t + 700 * t * t)) + 0.55 * hiss()),
  );
}
for (let i = 0; i < 20; i++)
  voice(7.16 + i * 0.032, 0.023, (t) => 0.11 * hiss() * Math.exp(-125 * t));
for (const [time, pitch] of [
  [5.87, 330],
  [6.04, 495],
  [6.24, 660],
  [9.32, 440],
  [13.9, 220],
  [13.9, 330],
  [13.9, 550],
]) {
  voice(
    time,
    1.6,
    (t, p) =>
      0.115 *
      Math.sin(tau * pitch * t) *
      Math.exp(-3.5 * t) *
      Math.min(t * 120, 1) *
      (1 - p),
  );
}
const wav = Buffer.alloc(44 + length * 2);
wav.write("RIFF");
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(length * 2, 40);
for (let i = 0; i < length; i++)
  wav.writeInt16LE(Math.round(Math.tanh(mix[i]) * 29000), 44 + i * 2);
mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
writeFileSync(new URL("../public/score.wav", import.meta.url), wav);
