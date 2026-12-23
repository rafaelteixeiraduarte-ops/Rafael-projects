// Gera public/natal-trilha.wav: "Jingle Bells" (domínio público) em caixinha de música com guizos.
// 200 bpm: 1 tempo = 0,3 s = 9 quadros a 30 fps.
import { writeFileSync } from "node:fs";
const SR = 44100, B = 0.3, N = SR * 10;
const out = new Float64Array(N);
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const add = (t, dur, f) => {
  const s = Math.round(t * SR);
  for (let i = 0; i < dur * SR && s + i < N; i++) out[s + i] += f(i / SR);
};
const bell = (t, m, g) => {
  const w = 2 * Math.PI * hz(m);
  add(t, 1.8, (x) => g * Math.min(1, x / 0.003) *
    (Math.sin(w * x) * Math.exp(-3.2 * x) + 0.35 * Math.sin(2 * w * x) * Math.exp(-5 * x) + 0.18 * Math.sin(4.07 * w * x) * Math.exp(-11 * x)));
};
const E = 76, F = 77, G = 79, C = 72, D = 74;
const mel = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,0.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,0.5],[F,1],[E,1],[E,1],[E,0.5],[E,0.5],[G,1],[G,1],[F,1],[D,1],[C,4]];
let b = 0;
for (const [m, d] of mel) { bell(b * B, m, 0.3); bell(b * B, m + 12, 0.07); b += d; }
const c = [48, 55, 64], f = [53, 57, 60], g = [43, 55, 59];
[c, c, c, c, f, c, g, c].forEach((ch, i) => {
  bell(i * 4 * B, ch[0], 0.22);
  if (i < 7) { bell((i * 4 + 1) * B, ch[1], 0.1); bell((i * 4 + 1) * B, ch[2], 0.1); bell((i * 4 + 2) * B, ch[0], 0.14); bell((i * 4 + 3) * B, ch[1], 0.1); bell((i * 4 + 3) * B, ch[2], 0.1); }
});
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
for (let k = 0; k <= 28; k++) {
  let p = 0;
  const v = k % 2 ? 0.05 : 0.09;
  add(k * B, 0.16, (x) => { const n = rnd(); const h = n - p; p = n; return v * Math.exp(-24 * x) * (h * 0.6 + Math.sin(2 * Math.PI * 6100 * x) * 0.5 + Math.sin(2 * Math.PI * 7430 * x) * 0.4); });
}
let peak = 0;
for (let i = 0; i < N; i++) { out[i] *= Math.min(1, (N - i) / (SR * 0.6)); peak = Math.max(peak, Math.abs(out[i])); }
const buf = Buffer.alloc(44 + N * 2);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 2, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) buf.writeInt16LE(Math.round((out[i] / peak) * 0.8 * 32767), 44 + i * 2);
writeFileSync("public/natal-trilha.wav", buf);
