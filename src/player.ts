import { r, ink, cream, red, wood } from "./art";
export class Player {
  sleeve = "24876c";
  x = 240;
  y = 153;
  face = 0;
  moving = false;
  phase = 0;
  draw(
    t: number,
    face = this.face,
    seated = false,
    sleeping = false,
    kneeling = false,
  ) {
    let x = Math.round(this.x),
      y = Math.round(this.y);
    if (!seated && !sleeping) r(x - 9, y - 2, 18, 4, "391c3277");
    let step = this.moving ? Math.round(Math.sin(this.phase)) : 0;
    for (let s of [-1, 1]) {
      let a = x + s * 4 - 3,
        b = y - Math.max(0, step * s) * 3;
      if (kneeling) {
        r(a - 2, b - 9, 10, 5, ink);
        r(a - 1, b - 8, 8, 3, "444065");
        r(a + 1, b - 6, 6, 1, wood);
        continue;
      }
      if (seated) {
        r(a - 1, b - 10, 8, 7, ink);
        r(a, b - 9, 6, 5, "5c5876");
        r(a, b - 4, 6, 5, ink);
        r(a, b - 3, 5, 2, wood);
        continue;
      }
      r(a, b - 9, 6, 10, ink);
      r(a + 1, b - 8, 4, 5, "43425b");
      r(a + 1, b - 2, 4, 2, wood);
    }
    y -= step ? 1 : Math.round(Math.sin(t / 480) * 0.65);
    r(x - 9, y - 17, 18, 11, ink);
    r(x - 7, y - 17, 14, 10, "207261");
    r(x - 6, y - 10, 12, 2, cream);
    for (let s of [-1, 1]) {
      let a = x + s * 8 - 2,
        b = y - 15 + step * s * 2;
      r(a, b, 5, 8, ink);
      r(a + 1, b, 3, 4, "39957b");
      r(a + 1, b + 4, 3, 3, "f89a70");
    }
    r(x - 8, y - 19, 16, 5, red);
    r(x - 7, y - 18, 14, 1, "ff6251");
    r(x + 3, y - 16, 3, 6, red);
    let d = face === 1 ? 1 : face === 3 ? -1 : 0;
    r(x - 10, y - 29, 20, 12, ink);
    r(x - 8, y - 26, 16, 10, ink);
    if (!seated && !sleeping) r(x - 9, y - 28, 18, 9, "633039");
    r(x - 7, y - 21, 14, 4, "813c31");
    if (face !== 2) {
      let a = x + d * 3;
      r(a - 6, y - 26, 13, 8, "ffbc85");
      r(a - 5, y - 19, 10, 2, "ffce97");
      for (let i of [-1, 1]) {
        r(a + i * 4 - 1, y - 21, 3, 2, "ed8060");
        if (d * i >= 0)
          r(a + i * 3, y - 23, 2, sleeping || t % 3700 < 130 ? 1 : 3, ink);
      }
      r(a - 6, y - 26, 5, 2, wood);
      r(a - 6, y - 25, 2, 3, wood);
    }
    for (let i = 0; i < 9; i++) {
      let w = 6 + (i >> 1),
        a = x - w - 3 + Math.floor(i / 3);
      r(a, y - 37 + i, w * 2 + 2, 1, ink);
      if (i) r(a + 1, y - 37 + i, w * 2, 1, i < 4 ? "ed4e45" : red);
    }
    r(x - 11, y - 31, 22, 6, ink);
    r(x - 10, y - 30, 20, 4, cream);
    r(x - 9, y - 30, 18, 2, "fff7dd");
    r(x - 12, y - 39, 6, 6, ink);
    r(x - 12, y - 38, 5, 4, cream);
  }
}
