import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1000, height: 700 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e));
  await page.goto("http://localhost:5173");
  await page.waitForFunction(() => window.state);
  const state = () => page.evaluate(() => window.state);
  const wait = (ms) => page.waitForTimeout(ms);
  const hold = async (key, ms) => {
    await page.keyboard.down(key);
    await wait(ms);
    await page.keyboard.up(key);
    await wait(60);
  };
  const frame = () =>
    page.evaluate(() => {
      const ctx = document.querySelector("canvas").getContext("2d");
      return [
        [403, 90, 12, 30],
        [228, 123, 24, 20],
        [150, 110, 48, 42],
        [228, 145, 24, 44],
      ].map((args) => Array.from(ctx.getImageData(...args).data).join());
    });
  await page.screenshot({ path: "preview.png" });
  const first = await frame();
  await wait(820);
  const next = await frame();
  first.forEach((pixels, i) =>
    assert.notEqual(next[i] === pixels, true, "Animation " + i),
  );
  await hold("w", 640);
  let s = await state();
  assert(s.y >= 123 && s.y < 125 && s.face === 2 && !s.moving && s.phase > 0);
  async function toggle(key) {
    for (const expected of [false, true]) {
      await hold("e", 90);
      await page.waitForFunction(() => !window.state.task);
      assert.equal((await state())[key], expected);
    }
  }
  await toggle("fire");
  await page.keyboard.down("ArrowDown");
  await page.waitForFunction(() => window.state.y >= 156);
  await page.keyboard.up("ArrowDown");
  await hold("a", 740);
  assert.equal((await state()).face, 3);
  await toggle("lights");
  // From the tree, walk down between the lamp and sofa, then back
  // through the narrow passage between the lamp and divider.
  async function walkTo(key, axis, target, sign) {
    await page.keyboard.down(key);
    await page.waitForFunction(
      ([axis, target, sign]) => sign * (window.state[axis] - target) >= 0,
      [axis, target, sign],
      { timeout: 3000 },
    );
    await page.keyboard.up(key);
    await wait(50);
    assert((await state()).valid);
  }
  await walkTo("d", "x", 177, 1);
  await walkTo("s", "y", 265, 1);
  await walkTo("a", "x", 150, -1);
  await walkTo("w", "y", 207, -1);
  await walkTo("d", "x", 158, 1);
  await walkTo("w", "y", 161, -1);

  await hold("ArrowLeft", 2450);
  s = await state();
  assert(s.x >= 24 && s.x < 26);
  await hold("d", 5200);
  s = await state();
  assert(s.x > 373 && s.x < 382 && s.face === 1);
  await hold("s", 490);
  assert.equal((await state()).face, 0);
  await page.setViewportSize({ width: 640, height: 360 });
  await wait(150);
  const rect = await page.locator("canvas").boundingBox();
  assert(rect.width <= 640 && rect.height <= 360);
  assert.deepEqual(errors, []);
  console.log(
    "Animation, movement, walls, furniture, room traversal, toggles and resize passed",
  );
} finally {
  await browser.close();
}
