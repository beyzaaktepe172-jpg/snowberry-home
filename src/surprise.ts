import { Prenses, Purr } from "./prenses";
import { Beyza, heart } from "./beyza";
import { c, use, r, star } from "./art";
import { Player } from "./player";
import { sonic, cabin, space, visitor } from "./sky";
import type { Point } from "./path";
const lines = [
  "Hello, Oğuzhan! I'm the Doctor.",
  "There you are. I've been looking everywhere for that screwdriver!",
  "Tell me, have you ever wondered what Christmas looks like on another planet?",
  "There's an entire universe out there, and I've got a spare seat. Fancy an adventure?",
];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const panel = document.createElement("section");
panel.id = "surprise";
panel.hidden = true;
document.querySelector("#game")!.append(panel);
const layer = document.createElement("canvas");
layer.width = 480;
layer.height = 334;
export class Surprise {
  phase = "hidden";
  private delayed = false;
  age = 0;
  line = 0;
  constructor(
    private p: Player,
    private b: Beyza,
    private cat: Prenses,
    private audio: Purr,
    private walk: (destination: Point) => void,
  ) {}
  get active() {
    return !["hidden", "later", "done"].includes(this.phase);
  }
  get parked() {
    return this.phase === "later" || this.phase === "regroup";
  }
  get ready() {
    return (
      this.phase === "later" && Math.hypot(this.p.x - 218, this.p.y - 155) < 28
    );
  }
  readyPrompt(available: boolean) {
    if (this.phase !== "later") return;
    const visible = available && this.ready;
    if (visible && !panel.childElementCount)
      this.button("I'm ready!", () => this.resume());
    panel.hidden = !visible;
  }
  resume() {
    if (!this.ready) return;
    this.go("regroup");
    this.walk([264, 164]);
    this.b.go("Adventure", [295, 164]);
  }
  get cinematic() {
    return (
      this.active &&
      !this.parked &&
      this.phase !== "fetch" &&
      this.phase !== "cross"
    );
  }
  get nearby() {
    return (
      this.phase === "hidden" && Math.hypot(this.p.x - 295, this.p.y - 225) < 15
    );
  }
  hit(x: number, y: number) {
    return (
      this.phase === "hidden" && x >= 288 && x <= 301 && y >= 214 && y <= 229
    );
  }
  drawItem() {
    if (this.phase === "hidden" || this.phase === "fetch") sonic(285, 228);
  }
  go(phase: string) {
    if (phase === "arrival") {
      this.b.release();
      this.b.face = 3;
    }
    if (phase === "later" || phase === "done") this.b.release();
    this.age = 0;
    this.phase = phase;
    panel.replaceChildren();
    panel.hidden = true;
    panel.className = phase;
  }
  start() {
    this.go("fetch");
    this.walk([300, 225]);
  }
  stage() {
    this.go("cross");
    this.walk([264, 164]);
  }
  arrive() {
    if (this.phase === "regroup") {
      if (!this.b.route.length) this.go("depart");
      return;
    }
    this.go(this.phase === "fetch" ? "lift" : "arrival");
  }
  button(text: string, fn: () => void) {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = fn;
    panel.append(b);
    panel.hidden = false;
  }
  private currentLine = "";
  private shown = 0;
  private words = document.createTextNode("");
  private remainder = document.createElement("span");
  private reveal(count: number) {
    const line = this.currentLine;
    this.shown = Math.min(count, line.length);
    this.words.data = line.slice(0, this.shown);
    this.remainder.textContent = line.slice(this.shown);
    panel.classList.toggle("typing", this.shown < line.length);
  }
  private dialogue(name: string, line: string) {
    panel.className = "talk";
    panel.hidden = false;
    this.currentLine = line;
    const speaker = document.createElement("strong");
    speaker.textContent = name;
    const text = document.createElement("p");
    text.setAttribute("aria-label", line);
    text.append(this.words, this.remainder);
    text.onclick = () => this.reveal(line.length);
    panel.append(speaker, text);
    this.reveal(1);
  }
  talk(i: number) {
    this.go("talk");
    this.line = i;
    this.dialogue("The Doctor", lines[i]);
    if (i < lines.length - 1) this.button("Continue", () => this.next());
    else {
      this.button("Absolutely!", () => this.go("depart"));
      this.button("Give me a moment.", () => {
        this.delayed = true;
        this.audio.unlock();
        this.go("reply");
        this.dialogue(
          "The Doctor",
          "Of course! Even a time traveller can wait.",
        );
      });
    }
  }
  next() {
    if (this.phase !== "talk") return;
    if (this.shown < lines[this.line].length)
      this.reveal(lines[this.line].length);
    else if (this.line < lines.length - 1) this.talk(this.line + 1);
  }
  update(dt: number) {
    this.age += dt;
    switch (this.phase) {
      case "talk":
        if (this.shown < lines[this.line].length)
          this.reveal(1 + Math.floor(this.age / 26));
        break;
      case "lift":
        if (this.age > 850) this.stage();
        break;
      case "arrival":
        if (this.age > 850 && this.b.activity !== "Adventure")
          this.b.go("Adventure", [295, 164]);
        if (
          this.age > 5450 &&
          !this.b.route.length &&
          this.b.activity === "Adventure"
        )
          this.talk(0);
        break;
      case "reply":
        if (this.shown < this.currentLine.length)
          this.reveal(1 + Math.floor(this.age / 26));
        if (this.age > 2750) {
          this.go("approach");
          this.b.go("Adventure", [284, 164]);
        }
        break;
      case "approach":
        if (!this.b.route.length) {
          this.go("hug");
          this.dialogue("Beyza", "Don't forget to come back to me, my love.");
        }
        break;
      case "hug":
        if (this.shown < this.currentLine.length)
          this.reveal(1 + Math.floor(this.age / 26));
        if (this.age > 3750) this.go("nuzzle");
        break;
      case "nuzzle":
        if (this.age >= 1390 && this.age - dt < 1390) this.audio.meow();
        if (this.age > 4950) this.go("later");
        break;
      case "depart":
        if (this.age > 8220) {
          this.go("stars");
          for (const line of [
            "To Oğuzhan, my favourite person in every universe.",
            "Happy New Year, my love.",
            "— Beyza",
          ]) {
            const text = document.createElement("p");
            text.textContent = line;
            panel.append(text);
          }
          panel.hidden = false;
        }
        break;
      case "stars":
        if (this.age > 4400 && !panel.querySelector("button")) {
          this.button("Return home", () => this.go("done"));
        }
        break;
    }
  }
  private hug(t: number) {
    const a = this.age,
      lean = clamp(a / 580) * clamp((3750 - a) / 680);
    const sway = Math.round(Math.sin(a / 410) * lean);
    c.save();
    c.translate(sway, 0);
    c.save();
    c.translate(Math.round(lean), 0);
    this.p.draw(t, 1);
    c.restore();
    c.save();
    c.translate(-Math.round(lean), 0);
    this.b.draw(t, 3);
    c.restore();
    for (let i = 0; i < Math.round(16 * lean); i++) {
      r(269 + i, 151 - i * 0.22, 3, 4, i > 12 ? "ffc28e" : this.p.sleeve);
      r(278 - i, 154 - i * 0.16, 3, 4, i > 12 ? this.b.skin : this.b.sleeve);
    }
    for (let i = 0; i < 3; i++) {
      const u = (a - 400 - i * 740) / 1700;
      if (u > 0 && u < 1) {
        c.globalAlpha = Math.sin(Math.PI * u);
        heart(274 + Math.sin(i * 3 + u * 4) * 7, 122 - 21 * u);
      }
    }
    c.restore();
  }
  private nuzzle(t: number) {
    const cat = this.cat,
      a = this.age;
    const u = clamp(a / 1490) * clamp((4950 - a) / 1350);
    const ease = u * u * (3 - 2 * u);
    const rubbing = a > 1490 && a < 3600;
    const x =
      cat.x +
      (260 - cat.x) * ease +
      (rubbing ? Math.sin(((a - 1490) * Math.PI) / 1055) * 5 : 0);
    const y = cat.y + (174 - cat.y) * ease;
    c.save();
    c.translate(Math.round(x - cat.x), Math.round(y - cat.y));
    const mode = cat.mode;
    cat.mode = "walking";
    cat.draw(t, a < 3600 ? -1 : 1, rubbing, a > 1460 && a < 1930);
    cat.mode = mode;
    c.restore();
    if (rubbing) heart(x - 4, 151 - (a - 1490) / 220);
  }
  draw(t: number) {
    const a = this.age,
      p = this.p;
    if (this.phase === "lift") {
      if (a > 480)
        r(10, 4, 460, 286, Math.sin(a / 55) > 0.15 ? "19123878" : "120e2520");
      c.save();
      c.translate(0, Math.round(6 * Math.sin((a / 850) * Math.PI)));
      p.draw(t, 3, false, false, a < 520);
      c.restore();
      sonic(285, 228 - Math.round(25 * clamp(a / 560)));
      if (a > 520) star(295, 192, 3);
      return;
    }
    if (this.phase === "stars") {
      space(a);
      return;
    }
    const arriving = this.phase === "arrival",
      leaving = this.phase === "depart";
    const exit = leaving;
    const close = 4370;
    const u = arriving
      ? clamp((a - 620) / 2900)
      : exit
        ? 1 - clamp((a - close - 650) / 2470)
        : 1;
    const visibility = clamp(
      u + 0.32 * Math.sin(u * Math.PI) * Math.sin(u * 17),
    );
    const doors = arriving
      ? clamp((a - 3500) / 680)
      : exit
        ? 1 - clamp((a - close) / 620)
        : 1;
    if (arriving && a < 720)
      r(10, 4, 460, 286, Math.sin(a / 55) > 0.15 ? "19123878" : "120e2520");
    if (visibility > 0) {
      const main = c;
      use(layer.getContext("2d")!);
      c.clearRect(0, 0, 480, 334);
      c.save();
      c.translate(0, 34);
      cabin(t, doors, exit && a > close);
      c.restore();
      use(main);
      c.save();
      c.globalAlpha = visibility;
      c.drawImage(layer, 0, -34);
      c.restore();
    }
    const out = arriving
      ? clamp((a - 4180) / 1230)
      : exit
        ? 1 - clamp((a - 1900) / 1520)
        : 1;
    // Step clear of the rug while the family says goodbye.
    const aside = !this.delayed
      ? 0
      : this.phase === "reply"
        ? clamp((a - 1500) / 1050)
        : leaving
          ? 1 - clamp(a / 1050)
          : 1;
    if (out > 0) {
      c.save();
      c.globalAlpha = clamp(out * 4);
      visitor(
        215 + 18 * out - 15 * aside,
        149 + 22 * out - 16 * aside,
        t,
        out < 1 || (aside > 0 && aside < 1),
        exit && a > 1900,
        leaving || this.phase === "reply",
      );
      c.restore();
    }
    if (this.phase === "hug") {
      this.hug(t);
      return;
    }
    const follow = leaving ? clamp((a - 2070) / 2100) : 0;
    if (follow < 1) {
      c.save();
      c.globalAlpha = clamp((1 - follow) * 6);
      const walk = follow > 0;
      const x = 264 - 49 * follow,
        y = 164 + 7 * Math.sin(Math.PI * follow) - 15 * follow;
      c.translate(Math.round(x - p.x), Math.round(y - p.y));
      p.moving = walk;
      p.phase = t * 0.021;
      p.draw(
        t,
        (leaving && a < 1820) ||
          this.phase === "approach" ||
          this.phase === "nuzzle"
          ? 1
          : follow > 0.65
            ? 2
            : 3,
      );
      p.moving = false;
      if (!walk && arriving && a < 2400) sonic(p.x - 16, p.y - 12);
      c.restore();
    }
    const b = this.b;
    b.draw(t, b.moving ? b.face : 3, false, false, false, leaving && a < 3800);
    if (this.phase === "nuzzle") this.nuzzle(t);
    if (arriving && a < 830) star(b.x + 9, b.y - 40, 3, "fff8bb");
    if (leaving && a < 3800) {
      const lift = clamp(a / 460) * clamp((3800 - a) / 600);
      const sway = Math.sin(a / 155) * lift;
      const elbowX = b.x - 8 - 3 * lift,
        elbowY = b.y - 15 - 2 * lift;
      const angle = -2.91 * lift + 0.31 * sway;
      r(b.x - 11, elbowY - 1, 5, 4, b.sleeve);
      // Rotate the forearm around a raised elbow, then ease the hand down.
      for (let i = 0; i <= 9; i++) {
        const x = elbowX + Math.sin(angle) * i * 0.83,
          y = elbowY + Math.cos(angle) * i * (0.7 + 0.45 * lift);
        r(x - 2, y - 2, 5, 4, i < 6 ? b.sleeve : i < 8 ? "fff3da" : b.skin);
      }
      if (a > 300 && a < 1900) heart(277, 125 - (a - 300) / 160);
    }
    if (leaving && a > 6770) {
      c.save();
      c.globalAlpha = clamp((a - 6770) / 1450);
      space(a - 8220);
      c.restore();
    }
  }
}
