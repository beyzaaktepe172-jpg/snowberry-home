import { c, use, r, box, star, glow, gold, cream, ink, red, wood } from "./art";

const snow = "f6f4ff",
  ice = "add4ef",
  night = "172044",
  green = "17604c";
function disc(x: number, y: number, radius: number, color: string) {
  for (let i = -radius; i <= radius; i++) {
    const d = Math.floor(Math.sqrt(radius ** 2 - i * i));
    r(x - d, y + i, 2 * d + 1, 1, color);
  }
}
function sky(top: string, bottom: string, t: number) {
  r(0, 0, 92, 56, top);
  for (let i = 0; i < 16; i++)
    r(0, 10 + i * 2, 92, 2, bottom + (i * 14 + 16).toString(16));
  for (let i = 0; i < 28; i++) r((i * 37) % 91, (i * 13) % 30, 1, 1, cream);
  star(18, 10, 1 + Math.round(Math.sin(t * 2)), cream);
  r(0, 41, 92, 15, ice);
  for (let i = 0; i < 92; i++) r(i, 43 + Math.sin(i / 9) * 2, 1, 16, snow);
}
function fir(x: number, y: number, h: number, color = green) {
  r(x - 1, y - 6, 3, 7, wood);
  for (let j = 0; j < h; j++) {
    const w = Math.floor(j * 0.34 * (0.76 + (j % 7) * 0.05));
    r(x - w, y - h + j, w * 2 + 1, 1, color);
    if (j % 7 === 6) {
      r(x - w, y - h + j, w + 1, 1, ice);
      r(x + 1, y - h + j, w, 1, "7eacc6");
    }
  }
}
function lamp(x: number, y: number) {
  r(x, y, 2, 15, ink);
  box(x - 2, y - 5, 6, 7, cream);
  r(x - 3, y - 6, 8, 2, ink);
  r(x, y - 8, 2, 3, ink);
  glow(x, y - 2, 10, 0.66);
}
function pane(x: number, y: number) {
  box(x, y, 7, 9, gold);
  r(x + 3, y, 1, 9, wood);
  r(x, y + 4, 7, 1, wood);
  r(x - 1, y + 9, 9, 2, snow);
  glow(x + 3, y + 4, 8, 0.29);
}
function roof(x: number, y: number, size: number, color: string) {
  for (let i = 0; i <= size; i++) {
    const w = Math.round(i * 1.35);
    r(x - w, y + i, w * 2 + 1, 1, color);
    for (let s of [-1, 1]) r(x + s * w - 2, y + i, 5, 2, snow);
  }
}
function smoke(x: number, y: number, t: number) {
  for (let i = 0; i < 6; i++) {
    const a = (i * 3 + t * 6) % 18;
    disc(x + a * 0.53 + Math.sin(a * 0.5), y - a, 1 + (a >> 2), "ffefeb65");
  }
}
function parcel(x: number, y: number, w: number, col: string) {
  box(x, y, w, w - 2, col);
  box(x - 1, y, w + 2, 4, col);
  r(x + (w >> 1) - 1, y, 3, w - 3, gold);
  star(x + (w >> 1), y - 1, 3, gold);
}
function heart(x: number, y: number, s: number, col: string) {
  disc(x - s + 1, y, s, col);
  disc(x + s - 1, y, s, col);
  for (let j = 0; j < 2 * s; j++)
    r(x - 2 * s + j + 1, y + j, 4 * s - 2 * j - 1, 1, col);
}
function town(t: number) {
  for (let j = 0; j < 9; j++) {
    const x = j * 11,
      h = (j * 7) % 17;
    r(x, h + 13, 10, 29, night);
    r(x, h + 12, 10, 2, ice);
    for (let k = 0; k < 8; k++)
      r(
        x + 2 + (k % 2) * 4,
        h + 16 + (k >> 1) * 5,
        2,
        2,
        (j + k + Math.floor(t)) % 4 ? gold : "456290",
      );
  }
}
function mansion(t: number, lights: boolean) {
  box(21, 21, 51, 25, lights ? "496685" : "a2423a");
  r(59, 10, 6, 12, wood);
  smoke(62, 10, t);
  for (let j = 0; j < 10; j++)
    r(24 - j, 14 + j, 45 + 2 * j, 1, j < 3 ? snow : "4a354e");
  roof(46, 7, 16, lights ? "224659" : "883639");
  pane(43, 14);
  for (const x of [25, 34, 52, 61]) pane(x, 27);
  box(41, 30, 10, 16, green);
  disc(46, 34, 3, red);
  star(46, 34, 1);
  for (let j = 0; j < 3; j++)
    r(40 - j * 2, 45 + j * 2, 13 + j * 4, 2, j === 1 ? "6981ac" : snow);
  fir(10, 46, 31);
  fir(83, 48, 37);
  if (lights) {
    for (let i = 0; i < 62; i++) {
      const x = 16 + (i % 31) * 2,
        y = i < 31 ? 23 : 40;
      const col = ["ff494b", "fbee67", "6ff3de", "ff8eca"][
        (i + Math.floor(t * 5)) % 4
      ];
      r(x, y, 2, 2, col);
      if (i % 3 === 0) glow(x, y, 5, 0.68);
    }
    // An overloaded station wagon rolls past the light display.
    const car = 25 + Math.round(Math.sin(t * 1.4) * 17);
    box(car, 40, 39, 11, "29605b");
    box(car + 3, 33, 27, 10, "387779");
    for (let w = 0; w < 3; w++) r(car + 5 + w * 8, 35, 7, 5, ice);
    r(car + 2, 44, 33, 3, "b97947");
    for (let d of [7, 31]) {
      disc(car + d, 50, 4, ink);
      disc(car + d, 50, 2, ice);
    }
    star(car + 38, 44, 2, gold);
    r(car - 9, 28, 48, 2, wood);
    for (let k = 0; k < 42; k++) {
      const h = Math.floor(k * 0.14) + ((k % 6) >> 1);
      r(car + 36 - k, 28 - h, 1, h * 2 + 1, k % 7 < 3 ? "197855" : "125441");
      r(car + 36 - k, 27 - h, 1, 2, snow);
    }
    for (let d of [6, 22]) r(car + d, 22, 2, 12, red);
  } else {
    lamp(17, 37);
    lamp(74, 37);
    glow(46, 34, 14, 0.28 + 0.21 * Math.sin(t * 3));
    const x = 104 - ((t * 24) % 132);
    r(x, 4, 12, 2, ice);
    r(x + 6, 2, 3, 6, snow);
    r(x + 11, 2, 2, 3, red);
  }
}
type Film = [string, (t: number) => void];
const films: Film[] = [
  [
    "Home Alone",
    (t) => {
      sky("171d4c", "914066", t);
      disc(75, 9, 6, cream);
      mansion(t, false);
    },
  ],
  [
    "How the Grinch Stole Christmas",
    (t) => {
      sky("104449", "71d589", t);
      disc(69, 13, 10, "fff7b6");
      for (let j = 0; j < 3; j++) {
        const x = 17 + j * 22,
          y = 25 + (j % 2) * 6;
        box(x - 7, y, 15, 17, ["af3966", "427378", "d57a31"][j]);
        roof(x, y - 12, 13, ["e93a50", "982356", "e14445"][j]);
        pane(x - 3, y + 3);
      }
      for (let i = 0; i < 30; i++) {
        let x = 78 + Math.sin(i / 9 + t * 1.6) * 4,
          w = i >> 2;
        r(x - w, 14 + i, w * 2 + 1, 1, "75b92d");
        if (i % 5 === 0) r(x - w, 14 + i, w * 2 + 1, 1, green);
      }
      heart(
        78 + Math.sin(t * 1.6) * 4,
        11,
        2 + Math.round(Math.sin(t * 4)),
        "f13451",
      );
      for (let x of [5, 66]) {
        r(x, 31, 3, 17, snow);
        for (let j = 0; j < 4; j++) r(x, 32 + j * 4, 3, 2, red);
      }
    },
  ],
  [
    "Elf",
    (t) => {
      sky("113d48", "50be9b", t);
      town(t);
      r(0, 40, 92, 17, "bf4343");
      r(0, 43, 92, 3, cream);
      for (let j = 0; j < 4; j++)
        parcel(
          ((j * 30 + Math.floor(t * 15)) % 120) - 16,
          35,
          15,
          ["398f75", "f26b50", "5798c7", "bc417a"][j],
        );
      for (let i = 0; i < 22; i++) {
        const w = i * 0.65,
          x = 44 + Math.sin(i / 8 + t * 2) * 4;
        r(x - w, 10 + i, Math.round(w * 2 + 1), 1, green);
        if (i > 15) r(x - w, 10 + i, Math.round(w * 2), 1, gold);
      }
      disc(44 + Math.sin(t * 2) * 4, 9, 4, "ffda69");
      star(44 + Math.sin(t * 2) * 4, 8, 2);
      for (let j = 0; j < 8; j++) r(30 + j * 4, 31, 4, 2 + (j % 2) * 3, red);
    },
  ],
  [
    "The Polar Express",
    (t) => {
      sky("101b42", "3863ab", t);
      disc(70, 12, 8, snow);
      for (let i = 0; i < 8; i++)
        fir(i * 14, 41, 14 + ((i * 7) % 18), "223258");
      r(0, 44, 92, 2, ink);
      for (let i = 0; i < 16; i++)
        r(i * 6 - (Math.floor(t * 24) % 6), 46, 4, 2, wood);
      const x = 49 + Math.sin(t * 1.3) * 21;
      for (let i = 1; i < 5; i++) {
        const a = x - i * 25;
        box(a, 28, 26, 13, "8b2947");
        r(a, 27, 26, 2, ice);
        for (let j = 0; j < 4; j++) r(a + 3 + j * 5, 31, 3, 5, gold);
        for (let j of [4, 21]) disc(a + j, 42, 2, ink);
      }
      box(x, 24, 13, 17, night);
      pane(x + 2, 26);
      box(x + 11, 30, 17, 11, "33405a");
      r(x + 20, 23, 5, 9, ink);
      r(x + 19, 22, 7, 3, ink);
      smoke(x + 21, 22, t * 2);
      for (let j of [5, 14, 23]) {
        disc(x + j, 41, 4, ink);
        r(x + j + Math.cos(t * 7) * 2, 41 + Math.sin(t * 7) * 2, 2, 2, cream);
      }
      star(x + 28, 33, 3);
      glow(x + 29, 33, 15, 0.82);
    },
  ],
  [
    "Klaus",
    (t) => {
      sky("385579", "ff9665", t);
      fir(9, 46, 34);
      fir(79, 48, 41);
      r(28, 27, 5, 22, wood);
      box(16, 23, 27, 16, "b73b3e");
      r(16, 21, 27, 4, snow);
      r(19, 28, 19, 3, ink);
      r(39, 12, 2, 16, ink);
      r(40, 13, 8, 6, red);
      const u = (t * 0.41) % 1,
        x = 63 - 39 * u,
        y = 12 + 15 * u + Math.sin(u * 6) * 5;
      box(x, y, 18, 12, cream);
      for (let i = 0; i < 8; i++) {
        r(x + 1 + i, y + 2 + i * 0.66, 1, 1, wood);
        r(x + 16 - i, y + 2 + i * 0.66, 1, 1, wood);
      }
      disc(x + 9, y + 7, 2, red);
      parcel(47, 37, 14, "418178");
    },
  ],
  [
    "Jingle All the Way",
    (t) => {
      sky("4e295e", "ed7847", t);
      town(t);
      r(0, 41, 92, 15, "3a3051");
      for (let i = 0; i < 9; i++)
        r(i * 14 - (Math.floor(t * 52) % 14), 51, 8, 1, gold);
      const x = 22 + Math.sin(t * 2) * 17;
      box(x, 31, 47, 15, "de3441");
      box(x + 7, 20, 25, 14, red);
      r(x + 10, 22, 18, 8, ice);
      r(x + 17, 22, 3, 9, ink);
      for (let i of [10, 36]) {
        disc(x + i, 45, 5, ink);
        disc(x + i, 45, 2, ice);
      }
      parcel(x + 11, 10, 12, "389779");
      star(x + 46, 38, 2);
      glow(x + 48, 37, 10, 0.7);
      for (let i = 0; i < 3; i++) r(x - 8 - i * 4, 33 + i * 4, 6, 1, cream);
    },
  ],
  [
    "The Christmas Chronicles",
    (t) => {
      sky("192053", "623999", t);
      disc(65, 16, 12, "ffefba");
      town(t);
      const x = ((t * 22) % 124) - 16,
        y = 10 + Math.sin(t * 2) * 4;
      for (let j = 0; j < 18; j++)
        star(x - j * 3, y + Math.sin(j * 0.5 - t * 4) * 3, j % 3 ? 0 : 1, gold);
      parcel(x, y - 3, 11, red);
      r(x - 4, y + 4, 21, 4, "b62346");
      r(x - 2, y + 10, 23, 2, gold);
      r(x + 18, y + 7, 3, 4, gold);
      for (let j = 0; j < 4; j++) r(x + 4 + j * 8, y + 7, 1, 4, gold);
    },
  ],
  [
    "National Lampoon's Christmas Vacation",
    (t) => {
      sky("26144e", "774576", t);
      mansion(t, true);
    },
  ],
  [
    "The Holiday",
    (t) => {
      sky("6e6498", "ffac82", t);
      fir(19, 43, 26);
      fir(78, 45, 34);
      fir(86, 47, 23);
      box(24, 26, 42, 20, "e9b787");
      r(55, 11, 6, 17, wood);
      smoke(58, 11, t);
      roof(45, 10, 18, "62465b");
      pane(42, 18);
      pane(28, 31);
      pane(55, 31);
      box(40, 33, 11, 14, "3b8191");
      disc(45, 37, 3, green);
      for (let i = 0; i < 10; i++) r(42 + i / 2, 46 + i, 8 + i, 1, "dbad98");
      lamp(69, 35);
      heart(47 + Math.sin(t) * 2, 8 + Math.sin(t * 2), 2, red);
    },
  ],
  [
    "Love Actually",
    (t) => {
      sky("67244c", "ed6d77", t);
      town(t);
      r(0, 41, 92, 16, "4e244a");
      for (let i = 0; i < 14; i++)
        r(i * 7 + Math.sin(t * 4 + i) * 2, 43 + (i % 4) * 3, 5, 1, "e76e79");
      const y = 21 + Math.sin(t * 2) * 3;
      r(44, y + 8, 2, 16, cream);
      heart(45, y, 10, "a71e3c");
      heart(45, y - 1, 9, "f43251");
      r(45, y - 9, 3, 24, cream);
      r(30, y, 31, 3, cream);
      star(46, y, 4, gold);
      star(36, y - 5, 2, snow);
      lamp(12, 32);
      lamp(77, 32);
    },
  ],
  [
    "A Christmas Carol",
    (t) => {
      sky("162735", "3b8a91", t);
      for (let i of [1, 17, 60, 76]) {
        box(i, 25, 15, 22, night);
        roof(i + 7, 17, 9, night);
        pane(i + 4, 30);
      }
      box(32, 13, 28, 37, "64495d");
      roof(46, 1, 11, night);
      disc(46, 23, 13, ink);
      disc(46, 23, 11, "fbdb90");
      for (let i = 0; i < 12; i++)
        r(
          46 + 9 * Math.sin((i * Math.PI) / 6),
          23 - 9 * Math.cos((i * Math.PI) / 6),
          1,
          2,
          ink,
        );
      for (let i = 0; i < 9; i++)
        r(46 + i * Math.sin(t * 1.4), 23 - i * Math.cos(t * 1.4), 2, 2, ink);
      r(45, 17, 2, 7, ink);
      star(46, 23, 1, red);
      lamp(24, 35);
      lamp(68, 35);
      glow(46, 23, 18, 0.23 + 0.12 * Math.sin(t * 3));
    },
  ],
];
export const programs = films.map(([name]) => name);
export function drawFilm(target: HTMLCanvasElement, index: number, ms: number) {
  const old = c;
  use(target.getContext("2d")!);
  films[index][1](ms / 1000);
  for (let i = 0; i < 38; i++)
    r(
      (i * 31 + Math.floor(ms / 180)) % 92,
      (i * 19 + Math.floor(ms / (55 + (i % 5) * 20))) % 56,
      1,
      1,
      "ffffffbb",
    );
  use(old);
}
export function screen() {
  const el = document.createElement("canvas");
  el.width = 92;
  el.height = 56;
  return el;
}
