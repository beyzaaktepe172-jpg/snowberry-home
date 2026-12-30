export let c: CanvasRenderingContext2D;
export function use(ctx: CanvasRenderingContext2D) {
  c = ctx;
  c.imageSmoothingEnabled = false;
}
export const ink = "371e2b",
  wood = "874435",
  oak = "be6840",
  gold = "ffbe52",
  cream = "ffe1ac",
  red = "bf3540",
  pine = "215147";
export function r(x: number, y: number, w: number, h: number, color: string) {
  c.fillStyle = "#" + color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
}
export function box(
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  edge = ink,
) {
  r(x, y, w, h, edge);
  r(x + 1, y + 1, w - 2, h - 2, color);
}
export function bevel(
  x: number,
  y: number,
  w: number,
  h: number,
  color = oak,
  light = "ed9957",
  shade = wood,
) {
  box(x, y, w, h, color);
  r(x + 1, y + 1, w - 2, 1, light);
  r(x + 1, y + h - 3, w - 2, 2, shade);
}
export function glow(x: number, y: number, size: number, strength: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, size);
  g.addColorStop(0, "rgba(255,170,48," + strength + ")");
  g.addColorStop(1, "rgba(255,117,16,0)");
  c.fillStyle = g;
  c.fillRect(x - size, y - size, size * 2, size * 2);
}
export function star(x: number, y: number, s = 2, color = cream) {
  r(x - s, y, 2 * s + 1, 1, color);
  r(x, y - s, 1, 2 * s + 1, color);
}
export function plant(x: number, y: number) {
  bevel(x - 6, y - 10, 12, 11, "b44933");
  bevel(x - 8, y - 12, 16, 5);
  for (let i = -3; i <= 3; i++) {
    let h = 16 - 3 * Math.abs(i);
    for (let j = 0; j < h; j++) {
      let a = x + Math.round((i * j) / 3),
        b = y - 12 - j;
      r(a - 2, b, 5, 2, pine);
      r(a - 1, b, 2, 1, j > h / 2 ? "93b553" : "50824e");
    }
  }
}
export function lamp(x: number, y: number) {
  bevel(x - 6, y - 4, 13, 5);
  r(x - 1, y - 19, 3, 16, ink);
  r(x, y - 19, 1, 16, gold);
  for (let i = 0; i < 12; i++) {
    let d = 6 + (i >> 2);
    r(x - d, y - 27 + i, d * 2 + 1, 1, i == 11 ? wood : gold);
    r(x - d + 2, y - 27 + i, d + 1, 1, cream);
  }
  glow(x, y - 20, 34, 0.54);
}
export function rug(
  x: number,
  y: number,
  w: number,
  h: number,
  a: string,
  b: string,
) {
  for (let i = 0; i < h; i += 3) r(x - 3, y + i, w + 6, 2, "efbb83");
  box(x, y, w, h, a);
  box(x + 3, y + 3, w - 6, h - 6, b, cream);
  box(x + 8, y + 8, w - 16, h - 16, a, cream);
  for (let i = 6; i < w - 4; i += 6)
    for (let j of [5, h - 6]) star(x + i, y + j, 1, gold);
  for (let i = 15; i < w - 11; i += 16)
    for (let j = 15; j < h - 10; j += 14) {
      star(x + i, y + j, 3, b);
      for (let k of [-1, 1])
        for (let l of [-1, 1]) r(x + i + k * 2, y + j + l * 2, 1, 1, cream);
      r(x + i, y + j, 1, 1, gold);
    }
}
export function books(x: number, y: number, w: number) {
  bevel(x, y, w, 49, wood);
  for (let j = 0; j < 3; j++) {
    let b = y + 15 + j * 14;
    r(x + 4, b - 11, w - 8, 12, ink);
    for (let i = 5; i < w - 7; i += 4) {
      let h = 7 + ((i * 7 + j * 3) % 5);
      r(
        x + i,
        b - h,
        3,
        h,
        [red, "489186", oak, "d49543", "865073"][(i + j) % 5],
      );
      r(x + i, b - h + 2, 3, 1, cream);
    }
    bevel(x + 2, b, w - 4, 5);
  }
  bevel(x - 2, y - 2, w + 4, 6);
}
