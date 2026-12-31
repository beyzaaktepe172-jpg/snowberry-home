import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1000, height: 760 },
  });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e));
  await page.goto("http://localhost:5173");
  await page.waitForFunction(() => window.state);
  const state = () => page.evaluate(() => window.state);
  const rect = await page.locator("canvas").boundingBox();
  const press = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  for (const a of ["Hug Beyza", "Sit together", "Watch a movie together"]) {
    const b = (await state()).beyza;
    await page.mouse.click(
      rect.x + (rect.width * b.x) / 480,
      rect.y + (rect.height * (b.screenY + 13)) / 334,
    );
    await press(a);
    if (a.startsWith("Watch")) {
      await press(">");
      await press("Play");
    }
    await page.waitForFunction(
      (a) => window.state.task === a && window.state.age > 900,
      a,
    );
    const s = await state();
    assert(s.valid && s.beyza.valid && !s.beyza.walking);
    console.log(a, s.x, s.beyza.x);
    if (process.env.CAPTURE)
      await page.screenshot({ path: "test-results/" + a + ".png" });
    if (!a.startsWith("Hug")) await press("Stand up");
    await page.waitForFunction(() => !window.state.task);
  }
  await page.reload();
  await page.waitForFunction(() => window.state);
  for (const a of [
    "Read book",
    "Window",
    "Pet Prenses",
    "Make hot chocolate",
    "Watch TV",
    "Bedroom",
    "Sit",
    "Kitchen",
  ]) {
    await page.waitForFunction(
      (a) => window.state.beyza.activity === a && !window.state.beyza.walking,
      a,
      { timeout: 18000 },
    );
    const b = (await state()).beyza;
    assert(b.valid);
    console.log(a, b.x, b.y);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
