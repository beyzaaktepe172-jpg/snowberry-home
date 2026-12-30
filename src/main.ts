import Phaser from "phaser";
import { use, c, r, box, bevel, plant, books, cream } from "./art";
import * as house from "./house";
import { title } from "./title";
import { Player } from "./player";

const p = new Player();
let fire = true,
  lights = true,
  time = 0,
  message = "",
  until = 0;
type Item = {
  x: number;
  y: number;
  w: number;
  h: number;
  draw: () => void;
  label?: () => string;
  act?: () => void;
};
const items: Item[] = [];
function add(
  x: number,
  y: number,
  w: number,
  h: number,
  draw: () => void,
  label?: () => string,
  act?: () => void,
) {
  items.push({ x, y, w, h, draw, label, act });
}
function inspect(text: string) {
  return () => {
    message = text;
    until = time + 2200;
  };
}
add(
  20,
  100,
  114,
  18,
  house.kitchen,
  () => "Check stove",
  inspect("Cinnamon cider is simmering."),
);
add(
  207,
  102,
  66,
  15,
  () => house.hearth(time, fire),
  () => (fire ? "Put out fire" : "Light fire"),
  () => {
    fire = !fire;
  },
);
add(
  146,
  116,
  57,
  26,
  () => house.tree(time, lights),
  () => (lights ? "Tree lights off" : "Tree lights on"),
  () => {
    lights = !lights;
  },
);
add(
  293,
  100,
  37,
  17,
  house.shelf,
  () => "Read",
  inspect("A collection of winter tales."),
);
add(386, 101, 68, 66, house.bed, () => "Rest", inspect("Five more minutes..."));
add(354, 103, 26, 20, () => house.stand(354, 98));
add(
  49,
  175,
  52,
  20,
  () => house.table(49, 164, 52),
  () => "Taste",
  inspect("Fresh gingerbread!"),
);
add(
  214,
  183,
  52,
  18,
  () => house.table(214, 170, 52),
  () => "Sip cocoa",
  inspect("Warm cocoa with marshmallows."),
);
add(
  187,
  230,
  104,
  22,
  house.sofa,
  () => "Relax",
  inspect("The softest seat in the house."),
);
add(149, 236, 26, 20, () => house.stand(149, 231));
add(21, 250, 52, 23, () => {
  books(21, 224, 52);
  plant(45, 223);
});
add(401, 251, 54, 22, () => {
  books(401, 224, 54);
  plant(429, 223);
});
for (let [x, y] of [
  [113, 252],
  [311, 250],
  [365, 258],
  [449, 202],
])
  add(x - 7, y - 10, 14, 11, () => plant(x, y));
for (let x of [134, 336])
  for (let [y, h] of [
    [104, 43],
    [221, 61],
  ])
    add(x, y, 9, h, () => {
      bevel(x, y - 29, 9, h + 29);
      bevel(x - 2, y + h - 37, 13, 37);
      bevel(x - 3, y + h - 40, 15, 8);
    });
function distance(o: Item, x = p.x, y = p.y) {
  return Math.hypot(
    Math.max(o.x - x, 0, x - o.x - o.w),
    Math.max(o.y - y, 0, y - o.y - o.h),
  );
}
function move(x: number, y: number) {
  if (
    x >= 24 &&
    x <= 456 &&
    y >= 111 &&
    y <= 278 &&
    !items.some((o) => distance(o, x, y) < 6)
  ) {
    p.x = x;
    p.y = y;
  }
}
class Home extends Phaser.Scene {
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  texture!: Phaser.Textures.CanvasTexture;
  base = document.createElement("canvas");
  create() {
    this.keys = this.input.keyboard!.addKeys(
      "W,A,S,D,UP,DOWN,LEFT,RIGHT,E",
    ) as typeof this.keys;
    this.base.width = 480;
    this.base.height = 300;
    use(this.base.getContext("2d")!);
    house.shell();
    title();
    this.texture = this.textures.createCanvas("home", 480, 300)!;
    this.add.image(0, 0, "home").setOrigin(0);
  }
  update(t: number, dt: number) {
    time = t;
    const down = (a: string, b: string) =>
      Number(this.keys[a].isDown || this.keys[b].isDown);
    let dx = down("D", "RIGHT") - down("A", "LEFT"),
      dy = down("S", "DOWN") - down("W", "UP");
    p.moving = !!(dx || dy);
    if (p.moving) {
      p.face = dy > 0 ? 0 : dy < 0 ? 2 : dx > 0 ? 1 : 3;
      let speed = (Math.min(dt, 50) * 0.084) / Math.hypot(dx, dy);
      p.phase += dt * 0.018;
      for (let i = 0; i < 3; i++) {
        move(p.x + (dx * speed) / 3, p.y);
        move(p.x, p.y + (dy * speed) / 3);
      }
    }
    const near = items
      .filter((o) => o.label && distance(o) < 25)
      .sort((a, b) => distance(a) - distance(b))[0];
    if (Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      until = 0;
      near?.act?.();
    }
    use(this.texture.context);
    c.clearRect(0, 0, 480, 300);
    c.drawImage(this.base, 0, 0);
    for (let x of [57, 159, 276, 397]) house.windowArt(x, t);
    house.garland(t);
    for (let o of items) r(o.x - 2, o.y + 2, o.w + 5, o.h + 2, "45182a55");
    let layers = items.map((o) => ({ z: o.y + o.h, draw: o.draw }));
    layers.push({ z: p.y, draw: () => p.draw(t) });
    layers.sort((a, b) => a.z - b.z).forEach((l) => l.draw());
    const prompt = t < until ? message : near ? "[E] " + near.label!() : "";
    if (prompt) {
      c.font = "bold 10px monospace";
      let w = Math.ceil(c.measureText(prompt).width) + 14;
      let x = Math.max(4, Math.min(476 - w, Math.round(p.x - w / 2))),
        y = Math.round(p.y) - 60;
      box(x, y, w, 16, "291c2b", cream);
      c.fillStyle = "#fff0c4";
      c.fillText(prompt, x + 7, y + 11);
    }
    this.texture.refresh();
    if (import.meta.env.DEV)
      Object.assign(window, { state: { ...p, fire, lights, prompt } });
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  width: 480,
  height: 300,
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
