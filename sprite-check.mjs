import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:5173");
  const result = await page.evaluate(async () => {
    const { Beyza } = await import("/src/beyza.ts");
    const { use } = await import(
      performance
        .getEntriesByType("resource")
        .find((e) => new URL(e.name).pathname === "/src/art.ts").name
    );
    const { navigatorFor } = await import("/src/path.ts");
    const nav = navigatorFor(() => true);
    const b = new Beyza(nav, nav);
    const tile = document.createElement("canvas");
    tile.width = 32;
    tile.height = 44;
    const ctx = tile.getContext("2d", { willReadFrequently: true });
    const sheet = document.createElement("canvas");
    sheet.width = 32 * 9 * 4;
    sheet.height = 44 * 4 * 4;
    const out = sheet.getContext("2d");
    out.imageSmoothingEnabled = false;
    const checks = [];
    for (const [face, dx, dy] of [
      [0, 0, 1],
      [1, 1, 0],
      [2, 0, -1],
      [3, -1, 0],
    ]) {
      const ref = [];
      for (let i = 0; i <= 64; i++) {
        b.x = 16 + (i % 5) * 0.09;
        b.y = 40 + (i % 6) * 0.07;
        b.face = face;
        b.phase = (i * Math.PI) / 32;
        b.moving = i > 0;
        use(ctx);
        ctx.clearRect(0, 0, 32, 44);
        b.draw(i ? i * 65 : 1618);
        const pixels = ctx.getImageData(0, 0, 32, 44).data;
        const top = Math.floor(pixels.findIndex((v) => v !== 0) / 128);
        if (top < 0) throw Error("Missing sprite");
        const head = [
          ...ctx.getImageData(6, top, 21, 17).data,
          ...ctx.getImageData(11, top + 17, 11, 2).data,
        ];
        if (!i) ref.push(...head);
        else if (!head.every((v, j) => v === ref[j]))
          throw Error("Head changed " + face + " frame " + i);
        if (!i || i % 8 === 1) {
          const x = (i ? 1 + (i - 1) / 8 : 0) * 128;
          out.fillStyle = i ? "#99715a" : "#597575";
          out.fillRect(x, face * 176, 128, 176);
          out.drawImage(tile, x, face * 176, 128, 176);
        }
      }
      b.x = 240;
      b.y = 190;
      b.go("Window", [240 + dx * 60, 190 + dy * 60]);
      while (b.route.length) {
        b.update(16, {}, {}, "", false, false);
        if (b.face !== face) throw Error("Wrong direction");
      }
      checks.push(face);
    }
    b.x = 300;
    b.y = 220;
    b.face = 3;
    b.go("Window", [200, 120]);
    while (b.route.length) {
      b.update(16, {}, {}, "", false, false);
      if (b.face !== 3) throw Error("Diagonal flicker");
    }
    return { checks, data: sheet.toDataURL() };
  });
  await mkdir("test-results", { recursive: true });
  await writeFile(
    "test-results/beyza-frames.png",
    Buffer.from(result.data.split(",")[1], "base64"),
  );
  console.log(
    "Matching idle and walking heads in all directions, stable diagonal",
    result.checks,
  );
} finally {
  await browser.close();
}
