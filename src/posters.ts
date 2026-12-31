import { c, use, r, box, star, glow, cream, gold, red, ink } from "./art";
import { drawFilm, screen, programs } from "./movies";

const white = "fff7dd",
  black = "161329",
  berry = "ce213c",
  brass = "ca7437";
const scene = screen();
const alphabet: Record<string, number[]> = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [15, 16, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [31, 4, 4, 4, 4, 4, 31],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  "'": [4, 4, 8, 0, 0, 0, 0],
};
function lettering(
  text: string,
  x: number,
  y: number,
  size: number,
  color: string,
  sy = size,
) {
  let start = x - Math.floor(((text.length * 6 - 1) * size) / 2);
  for (const ch of text) {
    alphabet[ch]?.forEach((bits, j) => {
      for (let k = 0; k < 5; k++)
        if (bits & (16 >> k)) r(start + k * size, y + j * sy, size, sy, color);
    });
    start += 6 * size;
  }
}
function disc(x: number, y: number, n: number, color: string) {
  for (let i = -n; i <= n; i++) {
    const w = Math.floor(Math.sqrt(n * n - i * i));
    r(x - w, y + i, 2 * w + 1, 1, color);
  }
}
function line(
  x: number,
  y: number,
  a: number,
  b: number,
  color: string,
  w = 1,
) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(a - x), Math.abs(b - y))));
  for (let i = 0; i <= n; i++)
    r(x + ((a - x) * i) / n, y + ((b - y) * i) / n, w, w, color);
}
function ring(x: number, y: number, n: number, color: string, inside: string) {
  disc(x, y, n, color);
  disc(x, y, n - 2, inside);
}
function heart(x: number, y: number, n: number, color: string) {
  disc(x - n + 1, y, n, color);
  disc(x + n - 1, y, n, color);
  for (let j = 0; j < 2 * n; j++)
    r(x - 2 * n + j + 1, y + j, 4 * n - 1 - 2 * j, 1, color);
}
function portrait(
  x: number,
  y: number,
  hair: string,
  coat: string,
  skin: string,
  long = false,
) {
  disc(x, y + 14, 13, coat);
  disc(x, y - 2, 10, hair);
  if (long) r(x - 10, y - 2, 20, 14, hair);
  r(x - 6, y - 5, 13, 11, skin);
  r(x - 4, y + 5, 9, 3, skin);
  for (let j = 0; j < 6; j++) r(x - 7 + j, y - 6, 2, 6 - j, hair);
  for (const s of [-1, 1]) {
    r(x + s * 3 - 1, y, 2, 2, black);
    r(x + s * 4 - 1, y + 3, 2, 1, "c66558");
  }
  r(x - 1, y + 4, 3, 1, "973844");
  r(x - 6, y + 9, 13, 3, coat);
}
const designs = [
  ["142347", "f75647", "HOME|ALONE"],
  ["124033", "c4ec35", "HOW THE|GRINCH|STOLE|CHRISTMAS"],
  ["0b5449", "ffd86c", "ELF"],
  ["101d45", "ffd281", "THE|POLAR|EXPRESS"],
  ["183751", "ffcc75", "KLAUS"],
  ["742339", "ffe04a", "JINGLE|ALL THE WAY"],
  ["251342", "ffd780", "THE|CHRISTMAS|CHRONICLES"],
  ["20193e", "ff6760", "NATIONAL|LAMPOON'S|CHRISTMAS|VACATION"],
  ["274261", "ffce90", "THE|HOLIDAY"],
  ["681b39", "ff8c8c", "LOVE|ACTUALLY"],
  ["0a313b", "8cf2d6", "A CHRISTMAS|CAROL"],
];
type Sketch = (time: number) => void;
const sketches: Sketch[] = [
  // A pair of swinging paint traps and a slice of late-night pizza.
  (t) => {
    for (const side of [-1, 1]) {
      const x = 48 + side * (28 + Math.sin(t * 3) * 5),
        y = side < 0 ? 88 : 81;
      line(48 + side * 43, 36, x, y - 10, black, 2);
      line(48 + side * 43, 36, x, y - 10, "e0b381");
      for (const k of [-1, 1]) line(x, y - 10, x + k * 9, y + 3, black, 2);
      box(x - 10, y, 21, 24, "b2c4da");
      r(x - 8, y + 2, 3, 19, white);
      r(x + 6, y + 1, 3, 21, "697799");
      r(x - 10, y + 4, 21, 14, side < 0 ? berry : "2762a8");
      r(x - 11, y, 23, 2, white);
      r(x - 10, y + 2, 21, 2, "edf5ff");
      for (const k of [-7, 1, 5]) r(x + k, y + 2, 2, 4 + (k % 3), white);
      star(x, y + 11, 3, white);
    }
    for (let j = 0; j < 25; j++)
      r(34 + (j >> 1), 95 + j, 28 - j, 1, j < 4 ? "c96d37" : "ffcb66");
    for (const [x, y] of [
      [41, 102],
      [53, 103],
      [48, 111],
    ])
      disc(x, y, 3, berry);
    r(45, 94, 5, 5, gold);
  },
  // A stolen bauble, a single antler and a heart that grows.
  (t) => {
    const x = 48 + Math.sin(t * 1.8) * 3;
    for (let i = 0; i < 21; i++)
      r(
        43 + Math.sin(i * 0.36 + t) * 3,
        75 + i,
        9,
        1,
        i % 6 < 3 ? white : berry,
      );
    box(x - 6, 82, 13, 8, brass);
    r(x - 5, 83, 11, 3, gold);
    disc(x, 103, 19, "68143b");
    disc(x, 101, 18, "bd1741");
    disc(x - 3, 98, 14, "eb3650");
    heart(x, 98, 4 + Math.round(2 * Math.sin(t * 2.4)), white);
    star(x - 11, 94, 2);
    for (let j = 0; j < 2; j++) {
      const a = 12 + j * 68;
      line(a, 115, a + 4, 82, brass, 4);
      line(a + 2, 97, a - 5, 90, gold, 3);
      line(a + 4, 91, a + 10, 84, gold, 3);
    }
  },
  // Candy spaghetti and maple syrup.
  (t) => {
    box(66, 89, 21, 29, "a84a21");
    box(70, 81, 13, 9, brass);
    r(69, 80, 15, 4, gold);
    r(68, 96, 17, 15, cream);
    heart(76, 102, 3, berry);
    for (let j = 0; j < 16; j++)
      r(9 + j, 104 + j, 54 - 2 * j, 1, j % 6 < 2 ? "88c7ca" : white);
    for (let i = 0; i < 40; i++)
      for (let j = 0; j < 6; j++)
        r(
          16 + i,
          101 + j - Math.sin(i * 0.65 + j) * 2 - Math.sin(i / 13) * 7,
          2,
          2,
          ["ffc849", "db892e", "ffe59b"][j % 3],
        );
    for (let j = 0; j < 12; j++)
      r(
        17 + ((j * 13) % 37),
        91 + ((j * 7 + Math.floor(t * 8)) % 12),
        3,
        3,
        [berry, "299c79", "fff9e3"][j % 3],
      );
    for (let j = 0; j < 21; j++)
      r(23 - j * 0.43, 96 - j, 5, 1, j % 6 < 3 ? berry : white);
    for (let i = 0; i < 15; i++)
      r(12 + i, 76 - Math.sin(i * 0.22) * 7, 2, 4, i % 6 < 3 ? berry : white);
  },
  // A punched ticket and a silver sleigh bell on a velvet ribbon.
  (t) => {
    box(10, 94, 62, 23, gold);
    box(13, 97, 56, 17, "ffd482", brass);
    lettering("NORTH", 35, 102, 1, "7a3424");
    for (let j = 0; j < 5; j++) disc(17 + j * 8, 111, 1, "6b392f");
    const x = 70 + Math.sin(t * 3) * 3;
    line(50, 87, x, 95, berry, 4);
    line(84, 81, x, 95, "ef405a", 4);
    disc(x, 105, 14, "627597");
    disc(x - 1, 103, 13, "ccdfef");
    disc(x - 4, 99, 7, white);
    r(x - 13, 105, 26, 3, "8b9dac");
    r(x - 13, 104, 25, 1, white);
    disc(x, 110, 3, black);
    r(x - 1, 110, 3, 8, black);
    star(x - 7, 98, 3, "ffffff");
  },
  // A postal worker and a hand-carved rocking horse.
  (t) => {
    portrait(26, 96, "4a2830", "35638f", "dd9068");
    box(13, 78, 27, 12, "28527a");
    r(11, 88, 31, 4, black);
    r(24, 81, 5, 5, gold);
    box(24, 104, 28, 16, white);
    line(25, 105, 38, 114, brass);
    line(38, 114, 50, 105, brass);
    disc(38, 113, 3, red);
    const y = 99 + Math.sin(t * 3) * 2;
    for (let i = -17; i <= 17; i++)
      r(67 + i, y + 16 - i * i * 0.022, 2, 3, "ad5127");
    for (let x of [57, 73]) r(x, y + 2, 4, 13, gold);
    box(54, y - 3, 24, 11, "cd7638");
    box(69, y - 14, 8, 15, "dc8e40");
    box(70, y - 14, 14, 8, gold);
    r(71, y - 17, 3, 5, brass);
    r(75, y - 12, 2, 2, ink);
    r(59, y - 4, 10, 6, berry);
  },
  // Holiday shopping rush: the last boxed, wind-up space toy.
  (t) => {
    box(29, 74, 39, 47, "bf2337");
    box(32, 77, 33, 40, "243055", gold);
    const y = 96 + Math.sin(t * 3) * 2;
    for (const s of [-1, 1]) {
      r(46 + s * 10, y, 5, 11, brass);
      r(46 + s * 5, y + 9, 5, 8, "78adc9");
    }
    box(40, y - 2, 17, 14, "4291c1");
    box(39, y - 14, 19, 14, "88d4db");
    r(42, y - 10, 13, 6, black);
    r(44, y - 9, 3, 3, gold);
    r(50, y - 9, 3, 3, gold);
    star(48, y + 4, 3, white);
    for (let j = 0; j < 2; j++) {
      let x = j ? 67 : 6;
      box(x, 102, 22, 11, "964136");
      r(x + 3, 99, 16, 8, "ffbb89");
    }
    box(22, 105, 53, 13, gold);
    lettering("SOLD OUT", 48, 108, 1, "9a2235");
  },
  // A camcorder records a sleigh crossing the moon.
  (t) => {
    for (const x of [11, 82])
      for (const y of [46, 78]) {
        r(x, y, x < 20 ? 9 : -9, 2, white);
        r(x, y, 2, y < 60 ? 8 : -8, white);
      }
    if (Math.sin(5 * t) > 0) disc(20, 52, 2, "ff2938");
    box(21, 89, 49, 25, "514766");
    box(28, 83, 28, 8, "302f4a");
    box(23, 94, 20, 15, night);
    r(25, 96, 16, 10, "5882af");
    star(32, 100, 3, white);
    for (const [n, col] of [
      [17, black],
      [14, "b2acbb"],
      [12, "324169"],
      [9, "171636"],
      [6, "6752ac"],
    ] as const)
      disc(63, 101, n, col);
    star(59, 97, 3, snow);
    r(26, 113, 8, 5, "242438");
  },
  // Short-circuiting plug and tangled outdoor bulbs.
  (t) => {
    for (let i = 0; i < 88; i++) {
      const y = 105 + Math.sin(i * 0.17) * 7;
      r(i + 3, y, 2, 3, "185344");
      if (i % 10 === 0) {
        const color = ["eb424f", "57edc3", "fed85f"][
          (i + Math.floor(t * 3)) % 3
        ];
        disc(i + 3, y + 5, 3, color);
        glow(i + 3, y + 5, 6, 0.5);
      }
    }
    for (let s of [-1, 1]) {
      const x = 48 + s * 17;
      box(x - 9, 93, 19, 16, "20715b");
      r(x - 7, 95, 14, 2, "4ba37d");
      for (let j of [97, 103]) r(x + (s < 0 ? 9 : -14), j, 6, 2, cream);
    }
    star(48, 101, 3 + Math.floor(2 * Math.sin(t * 8)), gold);
    glow(48, 101, 12, 0.65);
  },
  // House swap: sunset palms and the two brass keys.
  (t) => {
    for (let x of [12, 78]) {
      line(x, 86, x + 5, 57, "3b2b46", 2);
      for (let j = -2; j <= 2; j++)
        for (let i = 0; i < 11; i++)
          r(
            x + 5 + j * i * 0.54,
            57 + Math.sin(i * 0.23) * -5 + Math.abs(j) * i * 0.33,
            2,
            2,
            "233954",
          );
    }
    for (const s of [-1, 1]) {
      const x = 48 + s * 16;
      ring(x, 93, 8, gold, "513348");
      line(x, 99, 48 - s * 12, 117, brass, 4);
      line(x, 99, 48 - s * 12, 117, gold, 2);
      r(48 - s * 11, 112, 3, 7, gold);
      r(48 - s * 6, 109, 3, 7, gold);
    }
    heart(48, 90, 4, berry);
    star(26, 89, 2 + Math.round(Math.sin(t * 3)), white);
  },
  // A wrapped photo album of winter romances.
  (t) => {
    for (let i = 0; i < 4; i++) {
      const x = 6 + i * 21;
      c.save();
      c.beginPath();
      c.rect(x, 84, 20, 31);
      c.clip();
      r(x, 84, 20, 31, ["bc6257", "eecc9f", "8495ac", "589989"][i]);
      portrait(
        x + 10,
        99,
        ["382135", "b55932", "e6bf7a", "472732"][i],
        [red, green, night, brass][i],
        ["f1ab81", "cf815b", "ffbe94", "b86a4b"][i],
        i % 2 === 1,
      );
      c.restore();
    }
    r(5, 110, 86, 5, berry);
    r(45, 83, 6, 39, berry);
    for (const x of [41, 55]) ring(x, 109, 6, "fc4d55", "971830");
    disc(48, 110, 4, berry);
    star(47, 109, 1 + Math.round(Math.sin(t * 3)), white);
  },
  // Dickens's miser, with the three spirits and a candle.
  (t) => {
    portrait(46, 101, "ada5a2", "27334a", "e8b88d");
    box(34, 75, 25, 18, black);
    r(34, 86, 25, 4, "602937");
    r(29, 90, 35, 4, black);
    for (let x of [40, 48]) box(x, 99, 6, 5, cream, ink);
    r(44, 108, 5, 1, ink);
    r(35, 111, 24, 5, "8b3540");
    for (let j = 0; j < 3; j++) {
      const x = [12, 24, 79][j],
        y = 87 + Math.sin(t * 2 + j) * 4 + (j % 2) * 10;
      disc(x, y, 5, "9cfff1");
      for (let i = 0; i < 14; i++)
        r(x - 5 + i * 0.45, y + i, 10 - (i >> 1), 1, "98e4d4aa");
      r(x - 3, y, 2, 2, night);
      r(x + 2, y, 2, 2, night);
    }
    r(67, 105, 5, 15, cream);
    star(69, 102, 2, gold);
    glow(69, 102, 14, 0.65 + 0.15 * Math.sin(t * 8));
  },
];
const green = "1c6561",
  night = "192341",
  snow = "ffffff";
// Optional locally supplied covers use the exact film title as their file name.
const supplied = import.meta.glob<string>("./covers/*.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const covers = programs.map((name) => {
  const file = Object.entries(supplied).find(
    ([key]) =>
      key
        .slice(key.lastIndexOf("/") + 1, key.lastIndexOf("."))
        .toLowerCase() === name.toLowerCase(),
  );
  if (!file) return;
  const img = new Image();
  img.src = file[1];
  return img;
});
export function poster() {
  const el = document.createElement("canvas");
  el.width = 96;
  el.height = 128;
  return el;
}
export function drawPoster(el: HTMLCanvasElement, index: number, ms: number) {
  const img = covers[index];
  if (img?.naturalWidth) {
    if (el.dataset.cover === img.src) return;
    el.width = img.naturalWidth;
    el.height = img.naturalHeight;
    el.getContext("2d")!.drawImage(img, 0, 0);
    el.dataset.cover = img.src;
    return;
  }
  if (el.dataset.cover) {
    delete el.dataset.cover;
    el.width = 96;
    el.height = 128;
  }
  const old = c;
  drawFilm(scene, index, ms);
  use(el.getContext("2d")!);
  const [bg, accent, title] = designs[index];
  r(0, 0, 96, 128, bg);
  const y = index === 1 ? 46 : index === 7 || index === 3 ? 43 : 35;
  c.drawImage(scene, 2, y);
  for (let i = 0; i < 12; i++) {
    const alpha = (255 - i * 22).toString(16).padStart(2, "0");
    r(2, y + i, 92, 1, bg + alpha);
    r(2, y + 55 - i, 92, 1, bg + alpha);
  }
  for (let i = 0; i < 35; i++)
    r(4 + ((i * 19) % 88), 4 + ((i * 47) % 117), 1, 1, "ffffff55");
  sketches[index](ms / 1000);
  const rows = title.split("|");
  const scales = rows.map((word) =>
    index === 2
      ? 4
      : word.length <= 7 &&
          word !== "THE" &&
          word !== "STOLE" &&
          word !== "HOW THE" &&
          index !== 7
        ? 2
        : 1,
  );
  let top = Math.round(
    (y + 7 - scales.reduce((v, s) => v + 7 * s, 0) - 3 * (rows.length - 1)) / 2,
  );
  rows.forEach((word, i) => {
    const size = scales[i];
    const color =
      word.length === Math.max(...rows.map((w) => w.length)) && index !== 1
        ? accent
        : word === "GRINCH"
          ? accent
          : white;
    lettering(word, 49, top + 2, size, black);
    lettering(word, 48, top, size, color);
    top += 7 * size + 3;
  });
  for (const side of [-1, 1]) {
    const x = 48 + side * 37;
    if (index !== 8) star(x, 12, 2, accent);
    r(x + side * 3, 17, 1, 1, white);
    star(x, 117, 1, white);
  }
  for (const x of [2, 93]) {
    r(x, 2, 1, 124, accent);
    for (const h of [2, 125]) star(x, h, 2, white);
  }
  for (const h of [2, 125]) r(3, h, 90, 1, accent);
  use(old);
}
