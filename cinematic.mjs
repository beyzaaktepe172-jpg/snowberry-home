import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 670 } });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e));
  const wait = async (phase) => {
    await page.waitForFunction((phase) => window.state.story === phase, phase);
    console.log(phase);
  };
  const press = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const snapshot = (name) =>
    page.screenshot({ path: "test-results/" + name + ".png" });
  await page.addInitScript(() => {
    const start = AudioBufferSourceNode.prototype.start;
    window.calls = [];
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer)
        window.calls.push({
          duration: this.buffer.duration,
          level: this.buffer.getChannelData(0).some((x) => Math.abs(x) > 0.03),
          running: this.context.state,
        });
      return start.apply(this, args);
    };
  });
  await page.goto("http://localhost:5173");
  await wait("hidden");
  const rect = await page.locator("canvas").boundingBox();
  await page.mouse.click(
    rect.x + (rect.width * 294) / 480,
    rect.y + (rect.height * 258) / 334,
  );
  await wait("lift");
  await wait("arrival");
  await wait("talk");
  const companion = await page.evaluate(() => window.state.beyza);
  assert.equal(companion.activity, "Adventure");
  assert(!companion.walking && companion.valid);
  await page.locator("#surprise.talk:not(.typing)").waitFor();
  assert.equal(
    await page.locator("#surprise p").textContent(),
    "Hello, Oğuzhan! I'm the Doctor.",
  );
  assert.equal(
    await page.locator("#surprise strong").textContent(),
    "The Doctor",
  );
  assert(
    await page.evaluate(async () => {
      await document.fonts.ready;
      return (
        (
          await document.fonts.load(
            '500 22px "Pixelify Sans"',
            "Oğuzhan İıŞşÇçÖöÜü",
          )
        ).length >= 2
      );
    }),
  );
  await snapshot("visitor");
  for (let i = 0; i < 3; i++) await press("Continue");
  await page.locator("#surprise.talk:not(.typing)").waitFor();
  await snapshot("choices");
  await press("Give me a moment.");
  await wait("reply");
  assert.equal(
    await page.locator("#surprise p").textContent(),
    "Of course! Even a time traveller can wait.",
  );
  await wait("hug");
  await page.waitForTimeout(1500);
  assert.equal(
    await page.locator("#surprise p").textContent(),
    "Don't forget to come back to me, my love.",
  );
  await snapshot("farewell");
  await wait("nuzzle");
  await page.waitForFunction(() => window.state.storyTime >= 1900);
  await snapshot("rub");
  assert(
    await page.evaluate(() =>
      window.calls.some(
        (x) =>
          x.duration > 0.75 &&
          x.duration < 0.81 &&
          x.level &&
          x.running === "running",
      ),
    ),
  );
  await wait("later");
  const ready = page.getByRole("button", { name: "I'm ready!", exact: true });
  assert(!(await ready.isVisible()));
  async function move(key, goal, sign) {
    await page.keyboard.down(key);
    await page.waitForFunction(
      ([goal, sign]) => window.state.x * sign >= goal * sign,
      [goal, sign],
    );
    await page.keyboard.up(key);
  }
  await move("d", 366, 1);
  assert(!(await ready.isVisible()));
  const selectAt = async (x, y) =>
    page.mouse.click(
      rect.x + (x * rect.width) / 480,
      rect.y + ((y + 34) * rect.height) / 334,
    );
  const { cat } = await page.evaluate(() => window.state);
  await selectAt(cat.x + 6, cat.y - 6);
  await press("Pet Prenses");
  await page.waitForFunction(() => window.state.purring);
  await page.waitForFunction(() => !window.state.task);
  const friend = await page.evaluate(() => window.state.beyza);
  await selectAt(friend.x, friend.screenY - 19);
  await press("Hug Beyza");
  await page.waitForFunction(
    () => window.state.task === "Hug Beyza" && window.state.age > 450,
  );
  await page.waitForFunction(() => !window.state.task);
  assert.equal(await page.evaluate(() => window.state.story), "later");
  await selectAt(110, 90);
  await press("Make hot chocolate");
  await page.waitForFunction(
    () => window.state.task === "Make hot chocolate" && window.state.age > 300,
  );
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !window.state.task);
  await page.keyboard.down("s");
  await page.waitForFunction(() => window.state.y >= 165);
  await page.keyboard.up("s");
  await move("d", 199, 1);
  await ready.waitFor();
  await snapshot("waiting");
  await press("I'm ready!");
  await wait("regroup");
  await wait("depart");
  await page.waitForTimeout(1050);
  await snapshot("goodbye");
  await page.waitForTimeout(1550);
  await snapshot("boarding");
  await page.waitForFunction(() => window.state.storyTime >= 3500);
  await snapshot("last-passenger");
  await page.waitForFunction(() => window.state.storyTime > 4900);
  const home = await page.evaluate(() => window.state.beyza);
  assert.equal(home.x, companion.x);
  assert.equal(home.y, companion.y);
  await snapshot("staying");
  await wait("stars");
  await page.waitForTimeout(3600);
  await snapshot("dedication");
  assert((await page.locator("#surprise").textContent()).includes("— Beyza"));
  await press("Return home");
  await wait("done");
  await page.reload();
  await wait("hidden");
  for (const [key, axis, goal] of [
    ["d", "x", 299],
    ["s", "y", 220],
  ]) {
    await page.keyboard.down(key);
    await page.waitForFunction(
      ([axis, goal]) => window.state[axis] >= goal,
      [axis, goal],
    );
    await page.keyboard.up(key);
  }
  await page.keyboard.press("e");
  await wait("lift");
  await wait("arrival");
  await wait("talk");
  for (let i = 0; i < 3; i++) await press("Continue");
  await press("Absolutely!");
  await wait("depart");
  await wait("stars");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
