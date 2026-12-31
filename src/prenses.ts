import { c, r, box, ink } from "./art";

// A short patrol on the right edge of the rug. Pause while being approached.
export class Prenses {
  x = 289;
  y = 183;
  clock = 0;
  mode = "sitting";
  update(dt: number, waiting: boolean, pet: boolean) {
    if (!waiting) this.clock = (this.clock + dt) % 19800;
    const t = this.clock;
    const u = Math.min(
      1,
      Math.max(0, Math.min((t - 4000) / 2100, (15600 - t) / 2100)),
    );
    this.x = Math.round(289 + 20 * u);
    this.y = Math.round(183 + 26 * u);
    this.mode = pet
      ? "petting"
      : waiting
        ? "sitting"
        : u > 0 && u < 1
          ? "walking"
          : t > 7200 && t < 12700
            ? "sleeping"
            : "sitting";
  }
  draw(t: number, direction?: number, nuzzle = false, meowing = false) {
    const walk = this.mode === "walking",
      sleep = this.mode === "sleeping",
      pet = this.mode === "petting";
    const dark = "616175",
      gray = "999cae",
      light = "ced2dc",
      white = "f5eff0",
      pink = "f59ca5";
    const stride = t / 112,
      breath = Math.sin(t / 520),
      rub = Math.sin(t / 150);
    c.save();
    c.translate(this.x, this.y);
    if (walk && (direction === undefined ? this.clock < 7000 : direction > 0)) {
      c.translate(14, 0);
      c.scale(-1, 1);
    }
    r(-4, -1, 26, 3, "29132d65");
    // Tail with a pale tip
    for (let i = 0; i < 14; i++) {
      const x = sleep ? 16 - i : 11 + i,
        y = sleep
          ? -3
          : walk
            ? -6 - i * 0.75 + Math.sin(i / 4 + t / 350) * 2
            : -3 + Math.sin(t / 530 + i / 6) * i * 0.27;
      r(x, y, 3, 4, ink);
      r(x, y, 3, 3, i > 10 ? light : i % 6 < 2 ? dark : gray);
    }
    const rise = walk
      ? Math.abs(Math.sin(stride)) * 2
      : sleep
        ? breath
        : breath * 0.7;
    const back = sleep ? -9 - rise : walk ? -13 - rise : -15 - rise;
    box(1, back, 18, Math.round(-back) - (walk ? 4 : 1), dark);
    r(2, back + 1, 15, 5, gray);
    for (let i = 5; i < 17; i += 4) r(i, back + 1, 2, 3, dark);
    if (!sleep) {
      for (let j = 0; j < 4; j++) {
        const phase = stride + (j % 2) * Math.PI + (j > 1 ? 1.5 : 0),
          x =
            1 +
            (j % 2) * 4 +
            (j > 1 ? 9 : 0) +
            (walk ? Math.cos(phase) * 2 : 0);
        const y = walk ? -Math.max(0, Math.sin(phase)) * 3 : 0;
        r(x, y - 6, 4, 7, ink);
        r(x + 1, y - 6, 2, 6, gray);
        r(x, y - 2, 3, 2, light);
      }
      r(2, back + 5, 6, 5, light);
    } else {
      r(3, -4, 15, 4, light);
      r(5, -3, 10, 2, gray);
    }
    const h = Math.round(
      sleep
        ? -2
        : nuzzle
          ? -7 + rub * 1.5
          : pet
            ? -6 + rub * 2
            : walk
              ? -7 - rise
              : -9 - rise,
    );
    c.translate(
      nuzzle ? Math.round(2 * rub) : pet ? Math.round(rub) : sleep ? 2 : 0,
      h,
    );
    for (const x of [-5, 4]) {
      r(x, -12, 4, 6, ink);
      r(x + 1, -11, 2, 4, pink);
    }
    box(-5, -9, 13, 10, gray);
    r(-6, -6, 15, 5, gray);
    r(-3, -2, 9, 3, light);
    for (let x of [-1, 2, 5]) r(x, -8, 1, 2, dark);
    for (let x of [-3, 4]) {
      const closed = nuzzle || pet || sleep || t % 4200 < 150;
      r(x, -5, 3, closed ? 1 : 3, ink);
      if (!closed) {
        r(x, -5, 1, 1, white);
        r(x + 2, -4, 1, 2, "b5cf79");
      }
    }
    r(0, -3, 3, 2, pink);
    for (let x of [-8, 6]) r(x, -2, 5, 1, white);
    if (meowing) r(0, -1, 3, 2, ink);
    if (pet) {
      const y = -19 - (Math.floor(t / 180) % 4);
      r(4, y, 3, 2, "ff6383");
      r(8, y, 3, 2, "ff6383");
      r(4, y + 2, 7, 2, "ff4362");
      r(5, y + 4, 5, 1, "ff4362");
      r(6, y + 5, 3, 1, "ff4362");
      r(7, y + 6, 1, 1, "ff4362");
      r(5, y + 1, 1, 1, white);
    }
    c.restore();
  }
}

// Soft, pulsed throat noise with alternating inhalation and exhalation.
export class Purr {
  ctx?: AudioContext;
  source?: AudioBufferSourceNode;
  gain?: GainNode;
  unlock() {
    if (!window.AudioContext) return;
    this.ctx ??= new AudioContext();
    void this.ctx.resume().catch(() => {});
  }
  meow() {
    const ctx = this.ctx;
    if (!ctx) return;
    const sound = ctx.createBuffer(
      1,
      Math.floor(0.79 * ctx.sampleRate),
      ctx.sampleRate,
    );
    const data = sound.getChannelData(0);
    let phase = 0;
    for (let i = 0; i < data.length; i++) {
      const u = i / data.length;
      const pitch =
        390 +
        235 * Math.sin(Math.PI * Math.pow(u, 0.62)) -
        98 * u +
        7 * Math.sin(u * 41);
      phase += (2 * Math.PI * pitch) / ctx.sampleRate;
      const breath = Math.sin(Math.PI * u) ** 0.84;
      const tone =
        Math.sin(phase) +
        (0.55 - 0.3 * u) * Math.sin(2 * phase) +
        0.21 * Math.sin(3 * phase) +
        0.09 * Math.sin(4 * phase);
      data[i] = 0.105 * breath * (tone + 0.025 * (Math.random() - 0.5));
    }
    const src = ctx.createBufferSource();
    src.buffer = sound;
    src.connect(ctx.destination);
    src.start();
  }
  play() {
    const ctx = this.ctx;
    if (!ctx) return;
    const buffer = ctx.createBuffer(
      1,
      Math.floor(ctx.sampleRate * 3.2),
      ctx.sampleRate,
    );
    const data = buffer.getChannelData(0);
    let phase = 0,
      noise = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / ctx.sampleRate,
        air = Math.sin(t * 4.8);
      phase +=
        (Math.PI * 2 * (25 + air * 1.7 + 0.5 * Math.sin(t * 18))) /
        ctx.sampleRate;
      noise = 0.94 * noise + 0.06 * (Math.random() * 2 - 1);
      const pulse = (0.5 + 0.5 * Math.cos(phase)) ** 3;
      data[i] =
        (0.32 + 0.68 * Math.abs(air)) *
        pulse *
        (noise * 1.7 + 0.13 * Math.sin(phase * 5) + 0.08 * Math.sin(phase * 7));
    }
    const src = (this.source = ctx.createBufferSource()),
      gain = (this.gain = ctx.createGain());
    src.buffer = buffer;
    const now = ctx.currentTime;
    gain.gain
      .setValueAtTime(0, now)
      .linearRampToValueAtTime(0.7, now + 0.15)
      .setValueAtTime(0.7, now + 2.8)
      .linearRampToValueAtTime(0, now + 3.2);
    src.connect(gain).connect(ctx.destination);
    src.start();
  }
  stop() {
    if (this.ctx && this.source && this.gain) {
      const now = this.ctx.currentTime;
      this.gain.gain.cancelScheduledValues(now);
      this.gain.gain.setTargetAtTime(0, now, 0.015);
      this.source.stop(now + 0.08);
      this.source = undefined;
    }
  }
}
