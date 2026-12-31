import {
  r,
  box,
  bevel,
  c,
  glow,
  cream,
  wood,
  ink,
  star,
  gold,
  pine,
  red,
} from "./art";
import { drawFilm, screen } from "./movies";
const tvFrame = screen();
export function tv(t: number, channel: number) {
  bevel(278, 96, 54, 22, wood);
  for (let x of [281, 306]) {
    box(x, 102, 23, 13, "673335");
    r(x + 9, 105, 5, 2, gold);
  }
  r(297, 91, 16, 7, ink);
  bevel(278, 59, 54, 37, "292134", "624052", "1c1728");
  drawFilm(tvFrame, channel, t);
  c.drawImage(tvFrame, 282, 63, 46, 28);
  r(324, 93, 2, 1, "76efa6");
}
export function skyline(x: number, w: number, t: number) {
  bevel(x - 4, 13, w + 8, 87, wood);
  c.save();
  c.beginPath();
  c.rect(x, 17, w, 77);
  c.clip();
  for (let j = 0; j < 77; j++)
    r(
      x,
      17 + j,
      w,
      1,
      ["16183d", "222353", "343374", "50518b"][Math.floor(j / 20)],
    );
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 9; j++) {
      let a = x + j * 15 - i * 7,
        b = 24 + ((j * 31 + x) % 33) + 23 * i;
      r(a, b, 14, 72, i ? "1c203f" : "303568");
      r(a, b, 3, 72, "444879");
      r(a, b, 14, 2, "b4cef9");
      r(a + 7, b - 5, 1, 5, ink);
      for (let k = 0; k < 27; k++)
        r(
          a + 3 + (k % 3) * 4,
          b + 5 + Math.floor(k / 3) * 6,
          2,
          3,
          ["ffcf7e", "575d94", "91acf1", "272849", "ffefaf"][
            (k * k + j + Math.floor(k / 4)) % 5
          ],
        );
    }
  for (let j = 0; j < w; j++)
    r(
      x + ((j * 37 + Math.floor(t / 240)) % w),
      17 + ((j * 13 + Math.floor(t / (48 + (j % 9) * 8))) % 76),
      j % 9 ? 1 : 2,
      j % 9 ? 1 : 2,
      "edf8ff",
    );
  for (let i = 0; i < w; i += 28) {
    r(x + i, 17, 3, 77, ink);
    r(x + i + 2, 17, 1, 77, wood);
  }
  r(x, 38, w, 3, ink);
  r(x, 91, w, 4, "badaff");
  c.restore();
  for (let i = 0; i < 77; i++)
    for (let d of [-1, 1]) {
      let n = 4 + Math.floor(Math.abs(i - 54) / 4),
        a = d < 0 ? x - 2 : x + w - n + 2;
      r(a, i + 17, n, 1, "651d39");
      r(a + 1, i + 17, 2, 1, "bd4249");
      r(a + n - 3, i + 17, 2, 1, "932337");
      if (i === 54) r(a - 1, i + 17, n + 2, 3, gold);
    }
  bevel(x - 6, 94, w + 12, 6);
}
export function wall(t: number) {
  box(7, 2, 466, 42, "170f20");
  bevel(10, 4, 460, 42, wood);
  r(17, 7, 446, 40, "763840");
  for (let i = 19; i < 463; i += 7) {
    r(i, 7, 1, 40, "532942");
    star(i + 3, 27, 1, "c37253");
  }
  for (let [x, w] of [
    [49, 53],
    [143, 66],
    [274, 59],
    [350, 109],
  ])
    skyline(x, w, t);
  bevel(211, 8, 58, 40, "904438");
  for (let [x, y] of [
    [218, 14],
    [237, 21],
    [252, 12],
    [22, 18],
    [111, 19],
  ]) {
    bevel(x, y, 15, 21, wood);
    box(x + 2, y + 2, 11, 16, "354370");
    star(x + 8, y + 6, 1, gold);
    for (let j = 0; j < 6; j++) r(x + 7 - (j >> 1), y + 9 + j, 1 + j, 1, pine);
    r(x + 3, y + 15, 9, 2, cream);
  }
  bevel(10, 3, 460, 8, wood);
}
export function chair() {
  for (let x of [63, 82]) bevel(x, 215, 5, 11, wood);
  bevel(61, 191, 28, 29, wood);
  bevel(64, 193, 22, 18, pine, "81ab76");
  bevel(62, 208, 26, 11, "467961");
  for (let x of [59, 86]) bevel(x, 202, 6, 15);
}
export function mood(t: number, fire: boolean, lights: boolean) {
  c.save();
  c.beginPath();
  c.rect(10, 5, 460, 285);
  c.clip();
  r(10, 5, 460, 285, "100d281a");
  c.globalCompositeOperation = "screen";
  for (let [x, y] of [
    [161, 214],
    [368, 79],
    [110, 82],
    [215, 65],
    [261, 65],
  ])
    glow(x, y, 58, 0.3);
  if (fire) {
    glow(240, 111, 99, 0.22 + 0.07 * Math.sin(t / 131));
    glow(239, 145, 71, 0.14);
  }
  if (lights) glow(172, 97, 79, 0.14);
  c.restore();
}

export function details(t: number) {
  for (let [x, y] of [
    [329, 99],
    [447, 223],
    [26, 223],
    [60, 223],
    [209, 76],
    [269, 76],
  ]) {
    r(x - 3, y - 2, 7, 2, wood);
    r(x - 1, y - 10, 4, 8, cream);
    r(x + 1, y - 8, 2, 6, gold);
    r(x, y - 14, 2, 4, "ff871e");
    star(x + Math.sin(t / 169 + x), y - 12, 1, "fffcd2");
    glow(x, y - 12, 16, 0.61);
  }
  for (let i = 0; i < 58; i++) {
    let x = 211 + i,
      y = 77 + Math.round(4 * Math.sin(i * 0.163)) + (i % 2);
    r(x, y, 1, 5, pine);
    r(x, y + 2, 1, 2, "638e36");
    if (i % 6 === 1) {
      star(x, y + 3, 2, i % 4 === 1 ? red : gold);
      r(x, y + 2, 1, 1, cream);
      glow(x, y + 3, 6, 0.26);
    }
  }
  for (let x of [190, 239, 287])
    for (let y of [167, 201]) {
      if (y === 167 && x !== 190) continue;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        for (let j = 1; j <= 10; j++) {
          const u = x + j * Math.cos(a),
            v = y + j * Math.sin(a);
          r(u, v, 1, 1, "ffc97c");
          if (j === 6 || j === 8)
            for (let s of [-1, 1])
              for (let l = 1; l < 4; l++)
                r(
                  u + l * Math.cos(a + s * 0.85),
                  v + l * Math.sin(a + s * 0.85),
                  1,
                  1,
                  "e39959",
                );
        }
      }
      star(x, y, 2, cream);
    }
}
