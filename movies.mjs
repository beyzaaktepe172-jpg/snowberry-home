import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const expected = [
  "Home Alone",
  "How the Grinch Stole Christmas",
  "Elf",
  "The Polar Express",
  "Klaus",
  "Jingle All the Way",
  "The Christmas Chronicles",
  "National Lampoon's Christmas Vacation",
  "The Holiday",
  "Love Actually",
  "A Christmas Carol",
];
const browser = await chromium.launch({ channel: "chrome" });
try {
  await mkdir("test-results", { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1000, height: 720 },
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e));
  await page.goto("http://localhost:5173");
  await page.waitForFunction(() => window.state);
  const rect = await page.locator("#game > canvas").boundingBox();
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const title = () => page.locator("#catalog strong").textContent();
  await page.mouse.click(
    rect.x + (rect.width * 300) / 480,
    rect.y + (rect.height * 114) / 334,
  );
  await click("Watch TV");
  await page.evaluate(() => {
    window.sheet = document.createElement("canvas");
    sheet.width = 800;
    sheet.height = 792;
  });
  const frames = new Set();
  for (const [i, name] of expected.entries()) {
    assert.equal(await title(), name);
    const art = page.locator("#catalog canvas").nth(1);
    const first = await art.evaluate((el) => el.toDataURL());
    frames.add(first);
    await page.waitForTimeout(260);
    if (!(await art.getAttribute("data-cover")))
      assert.notEqual(first, await art.evaluate((el) => el.toDataURL()));
    await art.evaluate((el, i) => {
      const ctx = window.sheet.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(el, (i % 4) * 200, Math.floor(i / 4) * 264, 192, 256);
    }, i);
    if (i === 0 || i === 7)
      await page.screenshot({ path: "test-results/cinema" + i + ".png" });
    if (i === 7) {
      await page.setViewportSize({ width: 390, height: 680 });
      await page.waitForTimeout(200);
      await page.screenshot({ path: "test-results/cinema-mobile.png" });
      await page.setViewportSize({ width: 1000, height: 720 });
    }
    await click(">");
  }
  await writeFile(
    "test-results/posters.png",
    Buffer.from(
      await page.evaluate(() => window.sheet.toDataURL().split(",")[1]),
      "base64",
    ),
  );
  assert.equal(frames.size, 11);
  assert.equal(await title(), expected[0]);
  await page.keyboard.press("ArrowLeft", { delay: 90 });
  assert.equal(await title(), expected.at(-1));
  await click("Watch together");
  await page.waitForFunction(() => window.state.age > 900);
  const s = await page.evaluate(() => window.state);
  assert.equal(s.channel, 10);
  assert.equal(s.task, "Watch a movie together");
  assert(!s.beyza.walking && s.valid && s.beyza.valid);
  await click("Stand up");
  assert.deepEqual(errors, []);
  console.log(
    "All 11 titles and animations, wraparound and shared playback passed",
  );
} finally {
  await browser.close();
}
