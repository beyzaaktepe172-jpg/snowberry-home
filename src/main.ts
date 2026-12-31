import { cabin, visitor } from "./sky";
import { Beyza, hug, sit, movie, together, embrace } from "./beyza";
import { walk } from "./path";
import { Surprise } from "./surprise";
import Phaser from "phaser";
import { use, c, r, box, bevel, plant, books, cream, star, gold } from "./art";
import * as house from "./house";
import { title } from "./title";
import { Player } from "./player";
import { navigatorFor, Point } from "./path";
import { pose, present, targets, lengths, seats } from "./actions";
import { details, wall, mood, tv, chair } from "./winter";

import { poster, drawPoster } from "./posters";
import { programs } from "./movies";
import { Prenses, Purr } from "./prenses";
const cat = new Prenses(),
  purr = new Purr();
const p = new Player();
let fire = true,
  lights = true,
  time = 0,
  opened = false,
  channel = 0;
let task = "",
  age = 0,
  route: Point[] = [],
  leaving = false,
  blend = 0,
  changed = false;
const menu = document.querySelector("#menu") as HTMLElement,
  stop = document.querySelector("#stop") as HTMLButtonElement;
type Item = {
  x: number;
  y: number;
  w: number;
  h: number;
  draw: () => void;
  top: number;
  actions: string[];
  footprint?: [number, number, number, number, number];
};
const items: Item[] = [];
function add(
  x: number,
  y: number,
  w: number,
  h: number,
  draw: () => void,
  top = y,
  ...actions: string[]
) {
  const item: Item = { x, y, w, h, draw, top, actions };
  items.push(item);
  return item;
}
add(20, 100, 114, 18, house.kitchen, 52, "Make hot chocolate");
add(207, 102, 66, 15, () => house.hearth(time, fire), 47, "Fireplace");
add(
  146,
  116,
  57,
  26,
  () => {
    house.tree(time, lights);
    present(task === "Open present" && !route.length ? age : 0, opened);
  },
  28,
  "Tree lights",
  "Open present",
);
add(278, 100, 54, 18, () => tv(time, channel), 59, "Watch TV");
add(386, 101, 68, 66, house.bed, 76, "Sleep");
add(354, 103, 26, 20, () => house.stand(354, 98)).footprint = [
  358, 111, 18, 12, 4,
];
add(
  49,
  175,
  52,
  20,
  () => house.table(49, 164, 52),
  164,
  "Taste gingerbread",
).footprint = [52, 177, 46, 18, 4];
add(61, 211, 28, 15, chair, 196, "Sit in chair").footprint = [
  63, 213, 24, 13, 4,
];
add(
  214,
  183,
  52,
  18,
  () => house.table(214, 170, 52),
  170,
  "Sip cocoa",
).footprint = [217, 183, 46, 18, 4];
add(
  187,
  230,
  104,
  22,
  house.sofa,
  208,
  "Sit",
  "Watch TV",
  "Read book",
).footprint = [190, 233, 98, 19, 4];
const petItem = add(282, 161, 32, 23, () => cat.draw(time), 159, "Pet Prenses");
add(149, 236, 26, 20, () => house.stand(149, 231)).footprint = [
  153, 244, 18, 12, 3,
];
for (let x of [21, 401])
  add(
    x,
    250,
    52,
    23,
    () => {
      books(x, 224, 52);
      plant(x + 25, 223);
    },
    224,
    "Read book",
  );
for (let [x, y] of [
  [113, 252],
  [311, 250],
  [365, 258],
  [449, 202],
])
  add(x - 7, y - 10, 14, 11, () => plant(x, y)).footprint = [
    x - 5,
    y - 6,
    10,
    7,
    4,
  ];
for (let x of [134, 336])
  for (let [y, h] of [
    [104, 43],
    [221, 61],
  ])
    add(x, y, 9, h, () => {
      bevel(x, y - 29, 9, h + 29);
      bevel(x - 2, y + h - 37, 13, 37);
      bevel(x - 3, y + h - 40, 15, 8);
      for (let i = y - 23; i < y + h - 6; i += 7) r(x + 3, i, 2, 4, "eba05488");
    }).footprint = [x, y, 9, h, 4];
function distance(o: Item, x = p.x, y = p.y) {
  return Math.hypot(
    Math.max(o.x - x, 0, x - o.x - o.w),
    Math.max(o.y - y, 0, y - o.y - o.h),
  );
}
function floor(x: number, y: number) {
  return (
    x >= 24 &&
    x <= 456 &&
    y >= 111 &&
    y <= 278 &&
    !items.some((o) => {
      if (o === petItem) return false;
      if (!o.footprint) return distance(o, x, y) < 6;
      const [a, b, w, h, radius] = o.footprint;
      return (
        Math.hypot(
          Math.max(a - x, 0, x - a - w),
          Math.max(b - y, 0, y - b - h),
        ) < radius
      );
    })
  );
}
const freePath = navigatorFor(floor);
function parkedFloor(x: number, y: number) {
  return floor(x, y) && (x < 184 || x > 246 || y < 141 || y > 161);
}
const parkedPath = navigatorFor(parkedFloor);
function clear(x: number, y: number): boolean {
  return surprise.parked ? parkedFloor(x, y) : floor(x, y);
}
const path: typeof freePath = (...args) =>
  (surprise.parked ? parkedPath : freePath)(...args);
const beyza = new Beyza(path, parkedPath);
const surprise: Surprise = new Surprise(p, beyza, cat, purr, (destination) => {
  reset();
  menu.hidden = true;
  route = path(p.x, p.y, destination) ?? [];
});
function label(a: string) {
  if (a === "Tree lights") return lights ? "Tree lights off" : "Tree lights on";
  if (a === "Fireplace") return fire ? "Put out fire" : "Light fire";
  return a;
}
function reset() {
  if (together(task)) beyza.release();
  purr.stop();
  task = "";
  age = blend = 0;
  leaving = changed = false;
  route = [];
  stop.hidden = true;
}
function cancel() {
  if (surprise.active) return;
  if (browsing()) menu.replaceChildren();
  menu.hidden = true;
  if (
    blend > 0 &&
    (seats.includes(task) || task === sit || task === movie || task === "Sleep")
  )
    leaving = true;
  else reset();
}
stop.onclick = cancel;
function begin(a: string) {
  menu.hidden = true;
  const pet = a === "Pet Prenses";
  if (pet) purr.unlock();
  const steps = path(
    p.x,
    p.y,
    together(a)
      ? beyza.join(a, clear)
      : pet
        ? [cat.x - 12, cat.y + 1]
        : targets[a],
  );
  if (!steps) return;
  reset();
  task = a;
  route = steps;
  stop.hidden = false;
  stop.textContent = "Cancel";
}
function button(name: string, fn: () => void) {
  const el = document.createElement("button");
  el.textContent = name;
  el.onclick = fn;
  menu.append(el);
}
function show(o: Item, x: number, y: number) {
  menu.hidden = false;
  menu.replaceChildren();
  const options = o.actions.filter((a) => a !== "Open present" || !opened);
  if (y >= 120 && options.includes("Open present")) options.reverse();
  for (const a of options)
    button(label(a), () => (a === "Watch TV" ? carousel() : begin(a)));
  if (o.actions.includes("Sit")) {
    button(sit, () => begin(sit));
    button(movie, () => carousel(movie));
  }
  button("Close", () => (menu.hidden = true));
  menu.style.left = Math.min(78, Math.max(22, x / 4.8)) + "%";
  menu.style.top = Math.max(24, Math.min(74, (y + 34) / 3.34)) + "%";
}
const previews = [poster(), poster(), poster()];
let choice = 0;
const catalog = document.createElement("section");
catalog.id = "catalog";
const browsing = () => !menu.hidden && menu.contains(catalog);
function cycle(d: number) {
  choice = (choice + d + programs.length) % programs.length;
  catalog.querySelector("strong")!.textContent = programs[choice];
  previews.forEach((canvas, i) => {
    const index = (choice + i - 1 + programs.length) % programs.length;
    canvas.setAttribute("aria-label", programs[index]);
    drawPoster(canvas, index, time);
  });
  if (d)
    catalog.querySelector(".strip")!.animate(
      [
        { transform: "translateX(" + d * 10 + "%)", opacity: 0.65 },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 180 },
    );
}
function carousel(action = "Watch TV") {
  choice = channel;
  menu.replaceChildren(catalog);
  menu.style.left = menu.style.top = "50%";
  catalog.innerHTML =
    '<header>Christmas Cinema</header><div class="strip"></div><strong aria-live="polite"></strong><div class="controls"></div>';
  const strip = catalog.querySelector(".strip")!,
    controls = catalog.querySelector(".controls")!;
  function control(parent: Element, text: string, fn: () => void) {
    const el = document.createElement("button");
    el.textContent = text;
    el.onclick = fn;
    parent.append(el);
  }
  control(strip, "<", () => cycle(-1));
  strip.append(...previews);
  control(strip, ">", () => cycle(1));
  function play(a: string) {
    channel = choice;
    menu.replaceChildren();
    begin(a);
  }
  control(controls, "Play", () => play(action));
  if (action !== movie) control(controls, "Watch together", () => play(movie));
  control(controls, "Close", () => {
    menu.hidden = true;
    menu.replaceChildren();
  });
  cycle(0);
}
function companionMenu() {
  menu.hidden = false;
  menu.replaceChildren();
  button(hug, () => begin(hug));
  button(sit, () => begin(sit));
  button(movie, () => carousel(movie));
  button("Close", () => (menu.hidden = true));
  menu.style.left = Math.min(68, Math.max(32, beyza.x / 4.8)) + "%";
  menu.style.top = Math.min(70, (beyza.screenY + 18) / 3.34) + "%";
}
function hit(x: number, y: number) {
  return [...items]
    .reverse()
    .find(
      (o) =>
        o.actions.length &&
        x >= o.x &&
        x <= o.x + o.w &&
        y >= o.top &&
        y <= o.y + o.h,
    );
}
function advance(dt: number) {
  if (route.length) {
    walk(p, route, dt);
    return;
  }
  if (together(task) && beyza.route.length) return;
  if (!age && task === "Pet Prenses") purr.play();
  if (!age && together(task))
    beyza.say(
      task === hug
        ? "I love you, Oğuzhan."
        : task === sit
          ? "Right here, beside me."
          : "My favourite movie date.",
    );
  age += dt;
  blend = Math.max(0, Math.min(1, blend + ((leaving ? -1 : 1) * dt) / 580));
  if (leaving) {
    if (!blend) reset();
    return;
  }
  if (!changed && age >= 420) {
    if (task === "Tree lights") lights = !lights;
    if (task === "Fireplace") fire = !fire;
    changed = true;
  }
  if (age >= (task === hug ? 3200 : lengths[task])) {
    if (task === "Open present") opened = true;
    reset();
  } else if (blend === 1)
    stop.textContent =
      task === "Sleep"
        ? "Wake up"
        : seats.includes(task) || task === sit || task === movie
          ? "Stand up"
          : "Cancel";
}
class Home extends Phaser.Scene {
  interact = false;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  texture!: Phaser.Textures.CanvasTexture;
  base = document.createElement("canvas");
  create() {
    this.keys = this.input.keyboard!.addKeys(
      "W,A,S,D,UP,DOWN,LEFT,RIGHT,E,ESC",
    ) as typeof this.keys;
    this.input.keyboard!.on("keydown-ESC", cancel);
    this.input.keyboard!.on("keydown-E", (event: KeyboardEvent) => {
      if (!event.repeat) this.interact = true;
    });
    this.base.width = 480;
    this.base.height = 334;
    use(this.base.getContext("2d")!);
    c.translate(0, 34);
    house.shell();
    c.translate(0, -34);
    title();
    this.texture = this.textures.createCanvas("home", 480, 334)!;
    this.add.image(0, 0, "home").setOrigin(0);
    const canvas = this.game.canvas;
    function pointer(e: PointerEvent) {
      let b = canvas.getBoundingClientRect(),
        x = ((e.clientX - b.left) * 480) / b.width,
        y = ((e.clientY - b.top) * 334) / b.height - 34;
      return { x, y, o: hit(x, y) };
    }
    canvas.onpointermove = (e) => {
      const { o, x, y } = pointer(e);
      canvas.style.cursor = o || beyza.hit(x, y) ? "pointer" : "default";
    };
    canvas.onpointerdown = (e) => {
      const { x, y, o } = pointer(e);
      if (surprise.active) return;
      if (!task && surprise.hit(x, y)) {
        surprise.start();
        return;
      }
      if (task) {
        cancel();
        return;
      }
      if (beyza.hit(x, y)) companionMenu();
      else if (o) show(o, x, y);
      else menu.hidden = true;
    };
  }
  update(t: number, delta: number) {
    time = t;
    const dt = Math.min(delta, 50);
    const down = (a: string, b: string) =>
      Number(this.keys[a].isDown || this.keys[b].isDown);
    let dx = down("D", "RIGHT") - down("A", "LEFT"),
      dy = down("S", "DOWN") - down("W", "UP");
    if (browsing()) {
      if (Phaser.Input.Keyboard.JustDown(this.keys.LEFT)) cycle(-1);
      if (Phaser.Input.Keyboard.JustDown(this.keys.RIGHT)) cycle(1);
      dx = dy = 0;
      previews.forEach((el, i) =>
        drawPoster(el, (choice + i - 1 + programs.length) % programs.length, t),
      );
    }
    p.moving = false;
    beyza.update(
      surprise.phase === "approach" ? dt * 0.18 : dt,
      p,
      cat,
      task,
      surprise.active,
      !menu.hidden,
    );
    const closeToBeyza = Math.hypot(p.x - beyza.x, p.y - beyza.y) < 21;
    cat.update(
      dt,
      !menu.hidden ||
        task === "Pet Prenses" ||
        beyza.playing ||
        surprise.phase === "nuzzle",
      (task === "Pet Prenses" && !route.length) ||
        (beyza.playing && !beyza.route.length),
    );
    petItem.x = cat.x - 7;
    petItem.y = cat.y - 22;
    petItem.top = cat.y - 24;
    const near =
      distance(petItem) < 18
        ? petItem
        : items
            .filter((o) => o.actions.length && distance(o) < 25)
            .sort((a, b) => distance(a) - distance(b))[0];
    const e = this.interact;
    this.interact = false;
    if (!task && menu.hidden && e && surprise.ready) surprise.resume();
    else if (!task && menu.hidden && e && surprise.nearby) surprise.start();
    if (surprise.active) {
      if (surprise.cinematic) {
        if (e) surprise.next();
        surprise.update(dt);
      } else if (route.length) advance(dt);
      else surprise.arrive();
    } else {
      if (dx || dy || (e && (task || !menu.hidden))) cancel();
      else if (e && closeToBeyza) companionMenu();
      else if (e && near) {
        if (near.actions[0] === "Watch TV") {
          menu.hidden = false;
          carousel();
        } else begin(near.actions[0]);
      }
      if (task) advance(dt);
      else if (dx || dy) {
        p.moving = true;
        p.face = dy > 0 ? 0 : dy < 0 ? 2 : dx > 0 ? 1 : 3;
        let speed = (dt * 0.084) / Math.hypot(dx, dy);
        p.phase += dt * 0.018;
        for (let i = 0; i < 3; i++) {
          let x = p.x + (dx * speed) / 3,
            y = p.y + (dy * speed) / 3;
          if (clear(x, p.y)) p.x = x;
          if (clear(p.x, y)) p.y = y;
        }
      }
    }
    use(this.texture.context);
    c.clearRect(0, 0, 480, 334);
    c.drawImage(this.base, 0, 0);
    c.save();
    c.translate(0, 34);
    wall(t);
    c.save();
    c.translate(0, -36);
    house.garland(t);
    c.restore();
    for (let o of items)
      if (o !== petItem) r(o.x - 2, o.y + 2, o.w + 5, o.h + 2, "31122a77");
    let layers = items
      .filter((o) => o !== petItem || surprise.phase !== "nuzzle")
      .map((o) => ({ z: o.y + o.h, draw: o.draw }));
    if (surprise.parked) {
      layers.push(
        { z: 158, draw: () => cabin(t, 1, false) },
        { z: 159, draw: () => visitor(218, 155, t, false, false, true) },
      );
    }
    surprise.readyPrompt(!task && menu.hidden);
    const active =
      task && !route.length && (!together(task) || !beyza.route.length);
    if (!surprise.cinematic || surprise.phase === "lift") {
      if (active && task === hug)
        layers.push({ z: 301, draw: () => embrace(beyza, p, t, age) });
      else if (active && (task === sit || task === movie))
        layers.push({
          z: 299,
          draw: () =>
            pose(beyza, task === sit ? "Sit" : "Watch TV", t, age, blend, 214),
        });
      else
        layers.push({
          z:
            beyza.sitting || (beyza.playing && !beyza.route.length)
              ? 298
              : beyza.y,
          draw: () => beyza.render(t),
        });
    }
    layers.push({ z: 118.5, draw: () => details(t) });
    layers.push({ z: 229, draw: () => surprise.drawItem() });
    if (!surprise.cinematic && !(active && task === hug))
      layers.push({
        z: active ? 300 : p.y,
        draw: () =>
          active
            ? pose(
                p,
                task === sit ? "Sit" : task === movie ? "Watch TV" : task,
                t,
                age,
                blend,
                task === movie ? 239 : undefined,
              )
            : p.draw(t),
      });
    layers.sort((a, b) => a.z - b.z).forEach((l) => l.draw());
    mood(t, fire, lights);
    if (surprise.cinematic) surprise.draw(t);
    if (!surprise.active && menu.hidden) beyza.bubble(t);
    const prompt = surprise.ready
      ? ""
      : !surprise.active &&
          !surprise.nearby &&
          !task &&
          menu.hidden &&
          closeToBeyza
        ? "[E] Beyza"
        : !surprise.active && !surprise.nearby && !task && menu.hidden && near
          ? "[E] " + label(near.actions[0])
          : "";
    if (prompt && beyza.ttl <= 0) {
      c.font = "bold 10px monospace";
      let w = Math.ceil(c.measureText(prompt).width) + 14,
        x = Math.max(4, Math.min(476 - w, Math.round(p.x - w / 2))),
        y = Math.round(p.y) - 60;
      box(x, y, w, 16, "291c2b", cream);
      c.fillStyle = "#fff0c4";
      c.fillText(prompt, x + 7, y + 11);
    }
    c.restore();
    this.texture.refresh();
    if (import.meta.env.DEV)
      Object.assign(window, {
        state: {
          ...p,
          beyza: {
            x: beyza.x,
            y: beyza.y,
            screenY: beyza.screenY,
            activity: beyza.activity,
            walking: beyza.route.length,
            valid: clear(beyza.x, beyza.y),
          },
          story: surprise.phase,
          storyTime: surprise.age,
          fire,
          lights,
          prompt,
          task,
          age,
          blend,
          opened,
          channel,
          walking: route.length,
          valid: clear(p.x, p.y),
          cat: { ...cat },
          purring: !!purr.source && purr.ctx?.state === "running",
        },
      });
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  width: 480,
  height: 334,
  parent: "game",
  pixelArt: true,
  transparent: true,
  scene: Home,
  scale: { mode: Phaser.Scale.NONE },
  callbacks: {
    postBoot(game) {
      game.canvas.style.width = "100%";
      game.canvas.style.height = "auto";
    },
  },
});
