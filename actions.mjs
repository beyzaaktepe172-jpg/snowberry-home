import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const page = await b.newPage({ viewport: { width: 1100, height: 800 } });
  page.setDefaultTimeout(11000);
  page.on("pageerror", (e) => console.error(e));
  await page.goto("http://localhost:5173");
  await page.waitForFunction(() => window.state);
  const bounds = await page.locator("canvas").boundingBox();
  const click = (x, y) =>
    page.mouse.click(
      bounds.x + (x * bounds.width) / 480,
      bounds.y + ((y + 34) * bounds.height) / 334,
    );
  const press = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const idle = () => page.waitForFunction(() => !window.state.task);
  const state = () => page.evaluate(() => window.state);
  await click(416, 122);
  await press("Sleep");
  await page.waitForTimeout(250);
  await page.keyboard.press("Escape");
  await idle();
  for (const [x, y, a] of [
    [411, 123, "Sleep"],
    [232, 222, "Sit"],
    [306, 80, "Watch TV"],
    [427, 250, "Read book"],
    [71, 210, "Sit in chair"],
    [103, 95, "Make hot chocolate"],
    [291, 178, "Pet Prenses"],
    [180, 129, "Open present"],
    [74, 175, "Taste gingerbread"],
    [245, 181, "Sip cocoa"],
  ]) {
    if (a === "Pet Prenses") {
      const { cat } = await state();
      await click(cat.x + 5, cat.y - 7);
    } else await click(x, y);
    await press(a);
    if (a === "Watch TV") {
      await press(">");
      await press("Play");
    }
    await page.waitForFunction(
      (a) => window.state.task === a && window.state.age > 820,
      a,
    );
    const s = await state();
    assert(s.valid);
    if (a === "Pet Prenses") {
      assert(s.purring);
      assert.equal(s.cat.mode, "petting");
      assert.equal(s.x, s.cat.x - 12);
    }
    console.log(a, s.x, s.y);
    if (a === "Watch TV") assert.equal(s.channel, 1);
    if (process.env.CAPTURE) await page.screenshot({ path: a + ".png" });
    if (["Sleep", "Sit", "Watch TV", "Read book", "Sit in chair"].includes(a))
      await press(a === "Sleep" ? "Wake up" : "Stand up");
    await idle();
    if (a === "Open present") assert((await state()).opened);
  }
} finally {
  await b.close();
}
