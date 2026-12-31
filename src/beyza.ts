import { Player } from "./player";
import { walk, type Point, navigatorFor } from "./path";
import { c, box, r, cream, ink, star, red } from "./art";
import { pose, targets } from "./actions";
import type { Prenses } from "./prenses";

export const hug = "Hug Beyza",
  sit = "Sit together",
  movie = "Watch a movie together";
export const together = (a: string) => [hug, sit, movie].includes(a);
const routine = [
  "Read book",
  "Window",
  "Pet Prenses",
  "Make hot chocolate",
  "Watch TV",
  "Bedroom",
  "Sit",
  "Kitchen",
];
const places: Record<string, Point> = {
  Window: [369, 158],
  Bedroom: [391, 214],
  Kitchen: [48, 144],
};
const couch: Point = [214, 259];
const seated = ["Sit", "Read book", "Watch TV"];
const sayings = [
  "I saved you a spot.",
  "I love this little life with you.",
  "You’re my favourite part of winter.",
  "One more chapter, love?",
];
export function heart(x: number, y: number) {
  r(x - 3, y, 3, 2, "ff8292");
  r(x + 1, y, 3, 2, "ff8292");
  for (let j = 0; j < 4; j++) r(x - 3 + j, y + 2 + j, 7 - 2 * j, 1, "ff455e");
  r(x - 2, y + 1, 1, 1, cream);
}
const hair = "1b1112",
  brown = "301d1b",
  shine = "4c2f27";
export class Beyza extends Player {
  x = 363;
  y = 171;
  skin = "f1ac79";
  sleeve = "bd2844";
  route: Point[] = [];
  activity = "Bedroom";
  age = 0;
  index = 0;
  message = "";
  ttl = 0;
  cooldown = 4000;
  constructor(
    private path: ReturnType<typeof navigatorFor>,
    private arrivalPath: ReturnType<typeof navigatorFor>,
  ) {
    super();
  }
  get sitting() {
    return !this.route.length && seated.includes(this.activity);
  }
  get screenY() {
    if (this.activity === movie) return 237;
    if (this.activity === sit) return 245;
    return this.sitting ? (this.activity === "Watch TV" ? 237 : 245) : this.y;
  }
  get playing() {
    return this.activity === "Pet Prenses";
  }
  hit(x: number, y: number) {
    return (
      Math.abs(x - this.x) <= 11 &&
      y >= this.screenY - 36 &&
      y <= this.screenY + 1
    );
  }
  go(a: string, dest: Point) {
    const route =
      a === "Adventure"
        ? (this.arrivalPath(this.x, this.y, dest) ??
          this.path(this.x, this.y, dest))
        : this.path(this.x, this.y, dest);
    if (!route) return false;
    this.activity = a;
    this.age = 0;
    this.route = route;
    this.ttl = 0;
    return true;
  }
  release() {
    this.activity = "Idle";
    this.age = 0;
    this.route = [];
    this.moving = false;
    this.face = 0;
  }
  join(action: string, clear: (x: number, y: number) => boolean): Point {
    if (action !== hug) {
      this.go(action, couch);
      return targets[action === sit ? "Sit" : "Watch TV"];
    }
    // Stand side by side on clear floor, including when approached during a walk.
    const x = Math.round(this.x),
      y = Math.round(this.y);
    for (const dy of [0, 12, -12, 24, -24])
      for (const dx of [0, -18, 9, -27]) {
        const a = x + dx,
          b = y + dy;
        if (
          Array.from({ length: 22 }, (_, i) => clear(a + i, b)).every(
            Boolean,
          ) &&
          this.go(action, [a, b])
        )
          return [a + 21, b];
      }
    this.go(action, [179, 188]);
    return [200, 188];
  }
  say(text: string) {
    this.message = text;
    this.ttl = 2550;
    this.cooldown = 23000;
  }
  update(
    dt: number,
    p: Player,
    cat: Prenses,
    task: string,
    story: boolean,
    paused: boolean,
  ) {
    this.moving = false;
    this.ttl -= dt;
    this.cooldown -= dt;
    if (paused) return;
    if (story && this.activity !== "Adventure") return;
    if (
      (task === "Pet Prenses" && this.playing) ||
      (task === "Make hot chocolate" && this.activity === task)
    )
      this.release();
    if (this.route.length) {
      // Look along the path so fractional diagonal steps cannot flip the sprite.
      const [tx, ty] = this.route[Math.max(0, this.route.length - 7)];
      const dx = tx - this.x,
        dy = ty - this.y,
        previous = this.face;
      const x = this.x,
        y = this.y,
        phase = this.phase;
      walk(this, this.route, dt, story ? 0.105 : 0.058);
      const horizontal = dx > 0 ? 1 : 3,
        vertical = dy > 0 ? 0 : 2;
      const holdX =
        previous === horizontal && Math.abs(dx) * 1.35 >= Math.abs(dy);
      const holdY =
        previous === vertical && Math.abs(dy) * 1.35 >= Math.abs(dx);
      this.face =
        holdX || holdY
          ? previous
          : Math.abs(dx) >= Math.abs(dy)
            ? horizontal
            : vertical;
      const distance = Math.hypot(this.x - x, this.y - y);
      this.phase = phase + (distance * Math.PI) / 16;
      this.moving = distance > 0 && this.route.length > 0;
      return;
    }
    if (story || together(this.activity)) return;
    this.age += dt;
    if (
      !task &&
      this.cooldown <= 0 &&
      Math.hypot(this.x - p.x, this.y - p.y) < 55
    )
      this.say(sayings[this.index % sayings.length]);
    if (
      this.age <
      (this.activity === "Idle"
        ? 1300
        : this.activity === "Make hot chocolate"
          ? 4800
          : this.playing
            ? 3200
            : 5200)
    )
      return;
    let a = routine[this.index++ % routine.length];
    if (task === a && (a === "Make hot chocolate" || a === "Pet Prenses"))
      a = "Window";
    this.go(
      a,
      seated.includes(a)
        ? couch
        : a === "Pet Prenses"
          ? [cat.x - 12, cat.y + 1]
          : (places[a] ?? targets[a]),
    );
  }
  render(t: number) {
    if (this.route.length) {
      this.draw(t);
      return;
    }
    if (
      this.sitting ||
      this.playing ||
      this.activity === "Make hot chocolate"
    ) {
      pose(
        this,
        this.activity,
        t,
        this.age,
        Math.min(1, this.age / 540),
        this.sitting ? 214 : undefined,
      );
      if (this.playing) {
        // Dangle a ribbon just in front of Prenses.
        const wave = Math.sin(this.age / 150);
        for (let i = 0; i < 13; i++)
          r(this.x + 15 + i, this.y - 20 - i * 0.86 + wave * 2, 2, 2, "c68a55");
        for (let i = 0; i < 11; i++)
          r(
            this.x + 27 + Math.sin(this.age / 180 + i * 0.32) * i * 0.44,
            this.y - 31 + i + wave * 2,
            2,
            2,
            i % 4 === 0 ? cream : red,
          );
      }
    } else this.draw(t, this.activity === "Window" ? 2 : 0);
  }
  bubble(t: number) {
    if (this.ttl <= 0) return;
    c.font = "bold 9px monospace";
    const w = Math.ceil(c.measureText(this.message).width) + 12;
    const x = Math.max(6, Math.min(474 - w, Math.round(this.x - w / 2))),
      y = Math.round(this.screenY) - 69;
    box(x, y, w, 15, "352033", cream);
    c.fillStyle = "#fff1d2";
    c.fillText(this.message, x + 6, y + 11);
    heart(this.x + 11, y + 17 + Math.sin(t / 240));
  }
  // The head, fringe and bow share a single integer origin. Only the
  // profile is reflected, so the bow stays pinned to the same lock.
  private head(face: number, blink: boolean) {
    box(-10, -33, 21, 12, hair);
    r(-8, -35, 17, 8, hair);
    r(-5, -36, 11, 1, hair);
    for (const x of [-9, 8]) {
      r(x, -27, 2, 14, brown);
      r(x, -24, 1, 10, shine);
    }
    if (face === 2) {
      r(-8, -28, 17, 17, hair);
      for (const x of [-6, -2, 3, 7]) r(x, -26, 1, 13, brown);
    } else {
      c.save();
      if (face === 3) {
        c.translate(1, 0);
        c.scale(-1, 1);
      }
      const side = face !== 0;
      const left = side ? -3 : -6,
        right = side ? 8 : 6;
      if (side) r(-7, -27, 4, 11, hair);
      r(left, -29, right - left + 1, 11, this.skin);
      r(left + 1, -18, right - left - 1, 1, "d98356");
      r(left - 2, -28, 2, 12, hair);
      r(right + 1, -28, 1, 12, hair);
      for (let x = left; x <= right; x++) {
        const part = side ? 4 : 1;
        r(x, -31, 1, 2 + Math.floor(Math.abs(x - part) * 0.68), hair);
      }
      for (const x of side ? [5] : [-5, 3]) {
        r(x, -24, 2, blink ? 1 : 3, "28141b");
        r(x - 1, -21, 3, 1, "e47960");
      }
      r(side ? 6 : -1, -20, 2, 1, "9f4142");
      c.restore();
    }
    r(-7, -33, 12, 1, shine);
    r(-9, -32, 2, 4, brown);
    r(-9, -31, 4, 4, red);
    r(-4, -31, 4, 4, red);
    r(-6, -30, 3, 2, cream);
  }
  draw(
    t: number,
    face = this.face,
    sitting = false,
    _sleep = false,
    kneel = false,
    waving = false,
  ) {
    c.save();
    c.translate(Math.round(this.x), Math.round(this.y));
    const walking = this.moving && !sitting && !kneel;
    const stride = walking ? Math.sin(this.phase) : 0;
    const side = face === 1 || face === 3;
    const direction = face === 3 ? -1 : 1;
    const reach = side && walking ? direction * Math.round(5 * stride) : 4;
    if (!sitting) r(-9, -2, 18, 4, "34162b65");
    for (const i of [-1, 1]) {
      const x = i * reach - 3;
      const b = kneel
        ? -6
        : walking
          ? -Math.round(
              Math.max(0, i * (side ? Math.cos(this.phase) : stride)) * 3,
            )
          : 0;
      box(x, b - 10, 6, 11, "474060");
      box(x - 1, b - 4, 8, 5, side && walking && i < 0 ? "572b30" : "773938");
      r(x, b - 4, 6, 1, cream);
      if (sitting) r(x, b - 10, 6, 4, "716080");
    }
    const bob = walking
      ? -Math.round(stride * stride)
      : Math.round(Math.sin(t / 515) * 0.7);
    c.translate(0, bob);
    box(-10, -29, 21, 20, hair);
    box(-8, -19, 17, 13, this.sleeve);
    r(-7, -9, 15, 2, cream);
    r(-7, -16, 15, 1, "ff6a58");
    for (const i of [-1, 1]) {
      const y = -17 + Math.round(i * stride * 2);
      const x = i * (8 - (side ? direction * Math.round(stride) : 0));
      if (waving && i < 0) {
        star(-5, -12, 1, cream);
        continue;
      }
      box(x - 2, y, 5, 10, this.sleeve);
      r(x - 1, y + 6, 3, 2, cream);
      r(x - 1, y + 8, 3, 2, this.skin);
      star(i * 5, -12, 1, cream);
    }
    star(0, -13, 2, cream);
    this.head(face, !walking && t % 3900 < 140);
    c.restore();
  }
}
export function embrace(b: Beyza, p: Player, t: number, age: number) {
  const lean = Math.min(1, age / 500, (3200 - age) / 500);
  c.save();
  c.translate(Math.round(1 * lean), 0);
  b.draw(t, 1);
  c.restore();
  c.save();
  c.translate(-Math.round(1 * lean), 0);
  p.draw(t, 3);
  c.restore();
  for (let i = 0; i < Math.round(16 * lean); i++) {
    r(b.x + 4 + i, b.y - 13 - i * 0.18, 3, 4, i > 12 ? b.skin : b.sleeve);
    r(p.x - 5 - i, b.y - 9 - i * 0.21, 3, 4, i > 12 ? "ffc28e" : p.sleeve);
  }
  if (lean > 0.5) heart(b.x + 9, b.y - 43 + Math.sin(t / 200) * 2);
}
