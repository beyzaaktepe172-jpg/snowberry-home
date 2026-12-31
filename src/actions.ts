import { Player } from "./player";
import { Point } from "./path";
import {
  box,
  r,
  bevel,
  cream,
  ink,
  red,
  gold,
  wood,
  star,
  glow,
  c,
} from "./art";
export const targets: Record<string, Point> = {
  Sleep: [376, 143],
  Sit: [239, 259],
  "Watch TV": [239, 259],
  "Read book": [239, 259],
  "Sit in chair": [75, 234],
  "Make hot chocolate": [103, 126],

  "Open present": [164, 150],
  "Tree lights": [160, 150],
  Fireplace: [240, 124],
  "Taste gingerbread": [110, 188],
  "Sip cocoa": [256, 210],
};
export const seats = ["Sit", "Read book", "Watch TV", "Sit in chair"];
export const lengths: Record<string, number> = {
  "Make hot chocolate": 4800,
  "Pet Prenses": 3200,
  "Open present": 2600,
  "Tree lights": 850,
  Fireplace: 850,
  "Taste gingerbread": 2250,
  "Sip cocoa": 2450,
};
export function pose(
  p: Player & { skin?: string },
  action: string,
  t: number,
  age: number,
  blend: number,
  seatX?: number,
) {
  let x = Math.round(p.x),
    y = Math.round(p.y);
  const wave = Math.sin(age / 150),
    seated = seats.includes(action),
    sleep = action === "Sleep";
  const watch = action === "Watch TV",
    pet = action === "Pet Prenses",
    gift = action === "Open present";
  const kitchen = action === "Make hot chocolate",
    brew = kitchen && age < 2200;
  const eat = action === "Taste gingerbread",
    sip = action === "Sip cocoa" || (kitchen && !brew);
  if (seated || sleep) {
    const chair = action === "Sit in chair";
    x += Math.round(
      ((seatX ?? (sleep ? 408 : watch ? 251 : chair ? 75 : 239)) - x) * blend,
    );
    y += Math.round(
      ((sleep ? 124 : chair ? 221 : watch ? 237 : 245) - y) * blend -
        6 * Math.sin(blend * Math.PI),
    );
  }
  const crouch = pet || gift ? Math.round(7 * blend) : 0;
  const face =
    watch || brew || action === "Fireplace" || action === "Tree lights"
      ? 2
      : pet || gift
        ? 1
        : 0;
  c.save();
  if (sleep && blend > 0.7) {
    c.beginPath();
    c.rect(370, 68, 92, 43 + (1 - blend) * 90);
    c.clip();
  }
  c.translate(Math.round(x - p.x), Math.round(y - p.y) + crouch);
  p.draw(t, face, seated && blend > 0.55, sleep && blend === 1, !!crouch);
  c.restore();
  if (sleep && blend > 0.7) {
    const h = Math.round(Math.sin(t / 490));
    r(393, 110 + h, 31, 6, cream);
    r(393, 116 + h, 31, 1, "d7a46f");
    if (blend === 1)
      for (let i = 0; i < 2; i++) {
        let a = 421 + i * 7,
          b = 88 - i * 6 - (Math.floor(t / 450) % 4);
        r(a, b, 5, 1, cream);
        r(a, b + 4, 5, 1, cream);
        for (let j = 1; j < 4; j++) r(a + 4 - j, b + j, 1, 1, cream);
      }
  }
  if (action === "Read book" && blend > 0.65) {
    for (let i of [-1, 1]) {
      let a = x + (i < 0 ? -10 : 0);
      box(a, y - 15, 11, 11, "853646");
      r(a + 1, y - 15, 9, 8, cream);
      for (let j = 0; j < 3; j++) r(a + 2, y - 13 + j * 2, 6, 1, wood);
      r(x + i * 9 - 1, y - 10, 3, 4, p.skin ?? "ffbc85");
    }
    const turn = Math.round(
      8 * Math.cos(Math.min(1, (age % 2100) / 700) * Math.PI),
    );
    r(x + Math.min(0, turn), y - 16, Math.abs(turn), 9, "fff5cf");
  }
  if (watch && blend > 0.55) {
    bevel((seatX ?? 251) - 23, 226, 47, 18, "972339", "df4842", "641f32");
    r((seatX ?? 251) - 22, 231, 45, 1, "ce4244");
  }
  if (
    pet ||
    gift ||
    brew ||
    action === "Tree lights" ||
    action === "Fireplace"
  ) {
    let dir = pet || gift || brew ? 1 : -1;
    for (let i = 0; i < 10; i++) {
      let a = x + dir * (7 + i),
        b =
          y -
          14 +
          crouch -
          (pet ? i * 1.4 : gift ? i * 1.55 : i * 1.15) +
          wave * i * 0.28;
      r(a, b, 4, 5, i < 7 ? p.sleeve : (p.skin ?? "ffc48b"));
    }
    if (brew) {
      r(118 + wave * 2, 84, 2, 20, wood);
      box(113, 94, 12, 8, red);
      r(114, 95, 10, 2, wood);
      for (let i = 0; i < 3; i++)
        r(111 + i * 4 + wave, 77 - ((age / 80 + i * 4) % 12), 2, 4, "fff5ceaa");
    }
  }
  if (sip || eat) {
    let progress =
      (age - (kitchen ? 2200 : 0)) / (lengths[action] - (kitchen ? 2200 : 0));
    let a = x + 2,
      b = y - 10 - Math.round(10 * Math.sin(progress * Math.PI) ** 2);
    for (let i = 0; i < 7; i++)
      r(
        x + 8 - i,
        y - 12 + ((b - y + 12) * i) / 6,
        4,
        5,
        i > 4 ? (p.skin ?? "ffbc85") : p.sleeve,
      );
    if (eat) {
      box(a - 4, b, 9 - Math.floor(progress * 6), 6, "dc8638");
      r(a - 2, b + 2, 2, 2, wood);
    } else {
      box(a + 3, b, 6, 6, cream);
      box(a - 5, b - 2, 10, 9, red);
      r(a - 4, b - 1, 8, 2, wood);
      star(a, b + 3, 1);
      for (let j = 0; j < 3; j++)
        r(a + wave + j, b - 5 - j * 3, 2, 2, "fff5dd99");
    }
  }
}
export function present(age: number, opened: boolean) {
  let lift = opened ? 1 : Math.min(1, Math.max(0, (age - 450) / 900));
  bevel(171, 126, 19, 16, "3867b1");
  r(178, 127, 4, 14, gold);
  let x = 170 + Math.round(18 * lift),
    y = 124 + Math.round(12 * lift - 16 * Math.sin(Math.PI * lift));
  box(x, y, 21, 6, "599bdc");
  star(x + 10, y, 4, gold);
  if (lift > 0.5) {
    let b = 125 - Math.round(lift * 11);
    for (let i of [174, 182]) box(i, b, 5, 5, wood);
    box(174, b + 2, 13, 10, "c77a46");
    r(178, b + 7, 5, 4, cream);
    r(180, b + 7, 2, 2, ink);
    for (let i of [177, 183]) r(i, b + 5, 1, 2, ink);
    if (!opened) {
      glow(180, b, 18, 0.45);
      for (let i = 0; i < 6; i++)
        star(166 + i * 6, b - ((age / 45 + i * 7) % 18), 1, gold);
    }
  }
}
