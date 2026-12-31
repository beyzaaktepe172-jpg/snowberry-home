import { c, r, box, bevel, star, cream, ink, gold } from "./art";
const ice = "aff8ff",
  blue = "2164ab",
  navy = "0b1d4d";
function halo(x: number, y: number, size: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, size);
  g.addColorStop(0, "#" + color);
  g.addColorStop(1, "#" + color.slice(0, 6) + "00");
  c.fillStyle = g;
  c.fillRect(x - size, y - size, size * 2, size * 2);
}
export function sonic(x: number, y: number) {
  for (let i = 0; i < 12; i++) {
    const h = y - Math.floor(i / 2);
    r(x + i, h, 2, 4, ink);
    r(x + i, h + 1, 1, 2, i % 4 < 2 ? "afced6" : "876e53");
  }
  r(x + 10, y - 6, 3, 4, "42bba8");
  r(x + 11, y - 6, 2, 2, "bfffea");
}
// Four rows per glyph keep both lines on the native pixel grid.
const signLetters: Record<string, string> = {
  P: "111101111100", O: "111101101111", L: "100100100111",
  I: "1111", C: "111100100111", E: "111110100111",
  U: "101101101111", B: "110111101111", A: "010101111101",
  X: "101010010101", " ": "0000",
};
function cabinSign() {
  box(190, 84, 51, 11, "061333", navy);
  for (const [line, text] of ["POLICE PUBLIC", "CALL BOX"].entries()) {
    let x = line === 0 ? 193 : 201;
    for (const letter of text) {
      const bits = signLetters[letter];
      const width = bits.length / 4;
      for (let i = 0; i < bits.length; i++) {
        if (bits[i] === "1")
          r(x + i % width, 85 + line * 5 + Math.floor(i / width), 1, 1, "ffffff");
      }
      x += width + 1;
    }
  }
}
export function cabin(t: number, door: number, flash: boolean) {
  const pulse = 0.5 + 0.5 * Math.cos(t / (flash ? 69 : 200));
  r(187, 151, 57, 10, "10133175");
  bevel(190, 150, 51, 8, blue, ice, navy);
  bevel(193, 81, 45, 71, blue, "549ada", navy);
  box(199, 94, 33, 57, navy, ink);
  if (door > 0) {
    for (let i = 0; i < 14; i++)
      r(
        201 + i,
        96 + i,
        29 - 2 * i,
        53 - i * 2,
        ["1d3969", "32649a", "5a9ab7", "a1dada", "ffdb95"][Math.min(4, i >> 1)],
      );
    for (let i = 0; i < 19; i++)
      r(
        202 + ((i * 13) % 27),
        98 + ((i * 17 + Math.floor(t / 47)) % 48),
        1,
        1,
        cream,
      );
    halo(215, 126, 22, "ffdd8290");
  }
  for (let s of [-1, 1]) {
    const x = s < 0 ? 193 : 232;
    bevel(x, 86, 6, 65, blue, "61a8e8", navy);
    r(x + 2, 99, 1, 44, "85bbe6");
    c.save();
    c.translate(s < 0 ? 200 : 231, 96);
    c.scale(s * Math.max(0.09, 1 - door) * -1, 1);
    box(0, 0, 16, 55, "184581", navy);
    for (let a = 0; a < 3; a++)
      for (let b = 0; b < 2; b++)
        r(2 + 4 * a, 2 + b * 7, 3, 6, b ? "ffdb97" : "ffefc5");
    for (let j = 0; j < 2; j++) {
      bevel(2, 17 + j * 18, 12, 17, blue, "4a8cce", navy);
      box(4, 20 + j * 18, 8, 11, "1b528b", "143669");
    }
    r(13, 30, 2, 4, gold);
    c.restore();
  }
  bevel(189, 78, 53, 7, blue, ice, navy);
  cabinSign();
  for (let i = 0; i < 5; i++) r(191 + 3 * i, 78 - i, 49 - 6 * i, 1, "3578b4");
  for (let i = 0; i < 53; i++) {
    const y = 76 - Math.min(5, Math.floor(Math.min(i, 52 - i) / 3));
    r(189 + i, y, 1, 3 + (i % 3), "c6e4ff");
    r(189 + i, y, 1, 2, "ffffff");
  }
  bevel(210, 62, 11, 11, ice, cream, blue);
  r(209, 61, 13, 3, navy);
  r(212, 60, 7, 1, cream);
  star(215, 67, 3, "ffffff");
  halo(215, 67, 16 + 16 * pulse, "74deffd0");
  for (let i = 0; i < 42; i++)
    r(
      178 + ((i * 31 + Math.floor(t / 260)) % 76),
      52 + ((i * 37 + Math.floor(t / (36 + (i % 8) * 8))) % 108),
      i % 6 ? 1 : 2,
      1,
      "e0f7ff",
    );
}
export function visitor(
  x: number,
  y: number,
  t: number,
  walking: boolean,
  back: boolean,
  smile: boolean,
) {
  c.save();
  c.translate(Math.round(x), Math.round(y));
  const step = walking ? Math.sin(t / 103) : 0;
  r(-10, -1, 21, 3, "260d3977");
  for (let s of [-1, 1]) {
    let b = Math.round(Math.max(0, s * step * 4));
    box(s * 5 - 3, -10 - b, 7, 11, "432539");
    r(s * 5 - 3, -2 - b, 7, 2, ink);
  }
  c.translate(0, Math.round(-Math.abs(step) * 2 + Math.sin(t / 470)));
  for (let i = 0; i < 19; i++) {
    const w = 7 + (i >> 2);
    r(-w, -26 + i, w * 2 + 1, 1, ink);
    r(1 - w, -26 + i, w * 2 - 1, 1, i > 14 ? cream : "b61f3a");
    r(2 - w, -26 + i, 2, 1, i > 14 ? "ffffff" : "f14944");
  }
  if (!back) r(1, -25, 3, 15, cream);
  r(-9, -17, 19, 4, ink);
  if (!back) box(-1, -18, 7, 6, ink, gold);
  for (let s of [-1, 1]) {
    const b = -22 + Math.round(s * step * 3);
    box(10 * s - 3, b, 7, 11, "d6293f");
    r(10 * s - 2, b + 8, 5, 3, cream);
    box(s * 10 - 2, b + 11, 5, 4, "663944");
  }
  box(-10, -38, 21, 14, "422638");
  for (let i = -2; i <= 2; i++)
    box(i * 4 - 3, -38 + Math.abs(i), 7, 8, "533340");
  if (!back) {
    // Warm skin, dark eyes and a softly shaded jaw.
    r(-7, -34, 16, 10, "b96554");
    r(-5, -34, 14, 10, "f3ac89");
    r(-4, -25, 12, 2, "df8f71");
    r(-7, -30, 2, 4, "e79276");
    for (const x of [-3, 5]) {
      r(x - 1, -33, 4, 1, "61302c");
      r(x, -31, 2, t % 3400 < 125 ? 1 : 3, ink);
      r(x - 1, -28, 3, 1, "e37e71");
    }
    r(2, -29, 2, 2, "da8568");
    r(1, -26, 4, 1, "953d40");
    if (smile) {
      r(0, -27, 6, 2, ink);
      r(1, -27, 4, 1, "fff8eb");
    }
    r(-7, -35, 4, 3, "50282b");
    r(-4, -35, 4, 2, "623334");
    r(-7, -24, 3, 2, "fff7ed");
    r(6, -24, 3, 2, "fff7ed");
  }
  const fur = "fff7ef";
  r(-7, -23, 15, 2, fur);
  if (!back) r(1, -21, 2, 4, fur);
  for (let i = 0; i < 10; i++) {
    const w = 3 + (i >> 1);
    r(-w - 8 + i, -48 + i, 2 * w + 2, 2, "de293b");
  }
  box(-14, -48, 6, 6, fur);
  box(-11, -40, 23, 6, fur);
  r(-10, -39, 21, 2, "fff9e8");
  c.restore();
}
export function space(t: number) {
  r(0, -34, 480, 334, "070a20");
  halo(80, 28, 213, "393084aa");
  halo(423, 231, 207, "203b77bb");
  for (let i = 0; i < 30; i++)
    halo(
      i * 17,
      277 - i * 10 + Math.sin(i * 0.68 + t / 5600) * 14,
      50 + (i % 6) * 8,
      i % 2 ? "6351ad30" : "c060a520",
    );
  for (let i = 1; i < 785; i++) {
    const speed = (i % 5) + 1,
      x = (i * 241.631 + t * 0.0018 * speed) % 480,
      y = ((i * i * 13.223 + t * 0.0008 * speed) % 334) - 34;
    r(x, y, 1, 1, i % 3 ? "beceff98" : "fff0c4");
    if (i % 43 === 0) {
      halo(x, y, 9, "96dcff77");
      star(x, y, 2 + Math.round(Math.sin(t / 470 + i)), cream);
    }
  }
  halo(240, 128, 164, "080721c5");
  const u = (t / 3900) % 1;
  for (let i = 0; i < 48; i++)
    r(
      490 - 600 * u + i,
      10 + 212 * u - i * 0.38,
      2,
      1,
      i < 9 ? cream : "a0dfff55",
    );
}
