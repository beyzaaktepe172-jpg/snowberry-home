import {
  r,
  box,
  bevel,
  ink,
  wood,
  oak,
  cream,
  gold,
  red,
  pine,
  star,
  glow,
  lamp,
  plant,
  rug,
  books,
} from "./art";
export function shell() {
  let seed = 77;
  function rand(n: number) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed * n) / 2147483647);
  }
  for (let i = 0; i < 320; i++) r(rand(480), rand(300), 1, 1, "ffffff60");
  box(7, 36, 466, 258, "130f20");
  bevel(10, 38, 460, 252, wood);
  for (let y = 105; y < 282; y += 10) {
    r(17, y, 446, 10, "8c4234");
    for (let x = 17 - rand(47); x < 463; x += 48) {
      let a = Math.max(17, x),
        w = Math.min(x + 47, 463) - a;
      if (w <= 0) continue;
      r(a, y, w, 9, ["be6943", "c57449", "cf7949", "bc633e"][rand(4)]);
      r(a, y, w, 1, "e89455");
      for (let j = 0; j < 6; j++) {
        let l = rand(w);
        r(
          a + l,
          y + 2 + rand(6),
          Math.min(w - l, rand(15)),
          1,
          j % 2 ? "ffbd674d" : "80352238",
        );
      }
    }
  }
  for (let [x, w, color] of [
    [17, 117, "659181"],
    [134, 206, "b35742"],
    [340, 123, "587579"],
  ] as const) {
    r(x, 44, w, 61, color);
    for (let i = x + 4; i < x + w - 3; i += 8) {
      r(i, 44, 2, 46, "411c362c");
      for (let j = 52; j < 90; j += 12) star(i, j, 1, "ffdf8744");
    }
    for (let i = x; i < x + w; i += 6) box(i, 88, 7, 17, wood, "632e29");
    bevel(x, 86, w, 5);
    bevel(x, 101, w, 6, wood);
  }
  bevel(10, 37, 460, 10, wood);
  r(17, 107, 446, 10, "56152942");
  rug(144, 147, 190, 113, "a6313b", "702533");
  rug(31, 130, 88, 94, "31716a", pine);
  rug(357, 169, 91, 91, "507e77", "2a4e54");
}
export function hearth(t: number, on: boolean) {
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 50; i++) {
      let u = (i + 6 * (j % 2)) % 12;
      r(215 + i, 47 + j * 6, 1, 6, "743434");
      if (u)
        r(
          215 + i,
          47 + j * 6,
          1,
          5,
          ["ab503d", "cb6849", "995042"][(j + Math.floor(i / 12)) % 3],
        );
    }
  bevel(207, 109, 66, 8, "995043");
  box(222, 84, 36, 28, "231927");
  for (let i = 0; i < 4; i++) bevel(225 + 7 * i, 104, 9, 7, wood);
  if (on) {
    for (let i = 0; i < 24; i++) {
      let h = Math.round(
        10 + 5 * Math.sin(i * 0.7 + t / 142) + 3 * Math.cos(i * 0.4 - t / 90),
      );
      r(228 + i, 107 - h, 1, h, "fa5721");
      r(228 + i, 108 - Math.floor(h * 0.68), 1, Math.floor(h * 0.68), gold);
      r(228 + i, 108 - Math.ceil(h * 0.34), 1, Math.ceil(h * 0.34), cream);
    }
    glow(240, 106, 39, 0.44);
  }
  bevel(209, 76, 62, 8);
  for (let i = 0; i < 32; i++) {
    let x = 240 + Math.round(Math.cos(i * 0.196) * 10),
      y = 61 + Math.round(Math.sin(i * 0.196) * 9);
    r(x - 3, y - 3, 7, 7, pine);
    r(x - 2, y - 3, 4, 4, "49844b");
    if (i % 4 == 0) r(x, y, 2, 2, gold);
  }
  r(233, 67, 14, 5, red);
  r(238, 68, 4, 4, gold);
  for (let x of [214, 260]) {
    r(x, 66, 4, 10, cream);
    star(x + 2, 64);
    glow(x, 65, 15, 0.6);
    box(x, 82, 7, 13, red);
    box(x - 4, 91, 11, 6, red);
    r(x - 1, 82, 9, 4, cream);
  }
}
export function tree(t: number, on: boolean) {
  r(167, 109, 12, 24, wood);
  for (let j = 5; j >= 0; j--) {
    for (let i = 0; i < 26; i++) {
      let w = 2 + j * 3 + Math.floor(i * 0.64),
        y = 30 + j * 14 + i;
      for (let k = -w; k <= w; k++) {
        let v = i + (Math.floor(Math.abs(k) * 0.55) % 5);
        r(
          173 + k,
          y - Math.floor(Math.abs(k) * 0.23),
          1,
          1,
          v > 24
            ? "123435"
            : v > 20
              ? "175045"
              : (k + i * 2) % 9 < 2
                ? "357753"
                : "276648",
        );
      }
    }
    for (let i = -1 - j; i <= 1 + j; i++) {
      let x = 173 + i * 5,
        y = 49 + j * 14 - Math.floor(Math.abs(i) * 1.25);
      box(
        x - 2,
        y - 2,
        5,
        5,
        [red, gold, "2993bf", "e23732", "d379a2"][(i + j * 3 + 10) % 5],
      );
      r(x - 1, y - 1, 1, 1, cream);
      r(x, y - 3, 1, 1, gold);
      if (on) {
        let a = x + 2,
          b = y - 4;
        star(a, b, 1, i % 2 ? "ffe55f" : "fff4d2");
        glow(a, b, 8, 0.39 + 0.27 * Math.sin(t / 410 + i));
      }
    }
  }
  for (let k = -5; k <= 5; k++) {
    let v = 5 - Math.abs(k);
    r(173 - v, 29 + k, 1 + v * 2, 1, gold);
  }
  star(173, 29, 9, gold);
  star(173, 29, 4, cream);
  if (on) glow(173, 29, 20, 0.6);
  for (let [x, y, w, color] of [
    [147, 123, 16, red],
    [181, 121, 17, "db8034"],
    [160, 127, 13, "358d87"],
    [191, 130, 12, red],
  ] as const) {
    bevel(x, y, w, 12, color);
    box(x - 1, y, w + 2, 4, color);
    r(x + 6, y, 3, 11, gold);
    star(x + 7, y - 1, 3, gold);
  }
}
export function kitchen() {
  for (let x of [21, 59, 97]) {
    bevel(x, 91, 36, 27, "488173", "91ad77", pine);
    for (let a of [x + 2, x + 18]) {
      box(a, 98, 16, 17, "518678", pine);
      box(a + 3, 104, 10, 9, "437465", "305852");
      r(a + 4, 105, 8, 1, "91ad77");
      r(a + 7, 101, 3, 2, gold);
    }
    bevel(x - 1, 84, 38, 14, "e7ad73", cream);
  }
  box(65, 86, 24, 9, "7ca6ac");
  r(75, 79, 3, 10, ink);
  r(76, 79, 7, 3, cream);
  bevel(23, 52, 33, 26);
  box(26, 55, 27, 18, wood);
  for (let i = 0; i < 4; i++) {
    let x = 28 + i * 6;
    box(x, 61 - (i % 2) * 3, 6, 11 + (i % 2) * 3, i % 2 ? cream : red);
    r(x, 60 - (i % 2) * 3, 5, 2, gold);
  }
  box(99, 96, 32, 22, "454053");
  box(103, 103, 24, 12, ink);
  for (let i = 0; i < 4; i++) {
    r(103 + i * 7, 98, 3, 3, cream);
    box(102 + (i % 2) * 14, 85 + (i >> 1) * 5, 11, 5, "635761");
  }
  bevel(105, 76, 17, 15, red);
  r(102, 80, 23, 3, ink);
  r(111, 73, 5, 3, ink);
  bevel(96, 51, 37, 6);
  for (let x of [101, 111, 121]) {
    r(x, 56, 2, 10, ink);
    box(x - 3, 63, 9, 10, "bc714b");
  }
  plant(39, 93);
}
export function table(x: number, y: number, w: number) {
  for (let a of [x + 3, x + w - 10]) bevel(a, y + 16, 7, 15, wood);
  bevel(x, y, w, 23);
  for (let i = 0; i < 3; i++) r(x + 2, y + 5 + i * 6, w - 4, 1, "9a4b36");
  r(x + 15, y + 1, 14, 21, red);
  r(x + 17, y + 1, 1, 21, cream);
  box(x + 12, y + 9, 20, 7, cream);
  bevel(x + 14, y + 5, 16, 9, "db883e");
  for (let j = 0; j < 4; j++) {
    r(x + 4 + j * 3, y + 15 + (j % 2), 2, 1, wood);
    r(x + 15 + j * 4, y + 19, 2, 1, cream);
  }
  for (let i = 0; i < 3; i++) r(x + 17 + i * 4, y + 6, 2, 4, cream);
  box(x + 36, y + 10, 7, 6, cream);
  box(x + 32, y + 7, 8, 10, cream);
  r(x + 33, y + 8, 6, 2, wood);
}
export function sofa() {
  for (let x of [194, 277]) bevel(x, 242, 8, 10, wood);
  bevel(192, 210, 94, 36, "882135", "dd4743", "621f32");
  for (let x of [195, 225, 255]) {
    bevel(x, 208, 30, 23, "b62e3f", "ef5a4d", "992138");
    bevel(x, 229, 30, 13, "d84145", "fa745a", "a42639");
    for (let a of [x + 7, x + 21]) {
      r(a, 216, 3, 3, "841c38");
      r(a, 219, 3, 1, "ea6758");
      r(a, 234, 6, 1, "fb6f55");
    }
  }
  for (let x of [187, 277]) bevel(x, 222, 14, 23, "c03842", "fc6952", "862336");
  for (let x of [201, 260]) {
    bevel(x, 216, 16, 15, "f5be7c", cream, "d4814d");
    for (let i = -4; i <= 4; i++) {
      r(x + 8 + i, 223 + Math.abs(i), 1, 1, red);
      r(x + 8 + i, 223 - Math.abs(i), 1, 1, red);
    }
    star(x + 8, 223, 5, red);
    star(x + 8, 223, 2, cream);
  }
}
export function bed() {
  bevel(388, 86, 63, 83, wood);
  bevel(385, 79, 69, 32);
  for (let x = 395; x < 447; x += 5) {
    r(x, 83, 1, 11, wood);
    r(x + 1, 84, 1, 8, "df864e");
  }
  for (let x of [385, 446]) bevel(x, 76, 8, 40);
  for (let x of [394, 420]) bevel(x, 94, 25, 18, cream, "fff6de", "dda573");
  bevel(389, 110, 62, 48, red, "ff7958", "86273a");
  for (let i = 0; i < 6; i++) {
    r(390 + i * 10, 112, 4, 41, "83233988");
    r(390, 112 + i * 7, 60, 3, "82213577");
    r(390 + i * 10, 112, 1, 41, "ffda8577");
  }
  bevel(387, 108, 66, 10, cream, "fff1dd", "ea995c");
  bevel(386, 149, 68, 16);
  for (let x of [390, 410, 430]) {
    box(x, 152, 19, 9, oak, wood);
    star(x + 9, 156, 2, gold);
  }
  for (let i = 0; i < 5; i++) star(395 + i * 12, 131, 3, cream);
}
export function shelf() {
  books(293, 68, 37);
  plant(312, 67);
}
export function stand(x: number, y: number) {
  bevel(x, y, 26, 25);
  bevel(x - 1, y - 3, 28, 10);
  box(x + 3, y + 9, 20, 11, oak, wood);
  r(x + 11, y + 12, 4, 3, gold);
  lamp(x + 13, y + 2);
}
export function garland(t: number) {
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 55; i++) {
      let x = 20 + j * 55 + i,
        y = 42 + Math.round(8 * Math.sin((i * Math.PI) / 55));
      r(x, y, 1, 4, pine);
      r(x, y + (i % 3), 1, 2, "52824a");
      if (i % 11 == 5) {
        r(x - 1, y + 3, 3, 4, i % 2 ? gold : "ff6050");
        r(x, y + 4, 1, 2, cream);
        glow(x, y + 5, 9, 0.38 + 0.19 * Math.sin(t / 560 + j + i));
      }
    }
}
