# Snowberry Home

A single-house Christmas game built with Phaser 3, TypeScript and Vite. All artwork is drawn in code on a 480 × 300 pixel canvas.

![House preview](preview.png)

## Play locally

Install Node.js 22 or newer with npm. From this folder run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite, normally http://localhost:5173/. On Windows PowerShell you can use npm.cmd in place of npm.

Move with WASD or the arrow keys. Walk up to the fireplace or left to the Christmas tree and press E when prompted. Press E again to reverse the switch. Explore the other rooms for short interactions. Reloading resets the house. A keyboard is required.

## Verify

Run `npm run build` to type-check and produce the static site in dist/.

With the development server running on port 5173 and Google Chrome installed, run `npm test` in another terminal. Playwright launches headless Chrome, captures preview.png and checks animation, keyboard movement, collisions, both switches and resizing.

## Extend

- src/main.ts registers furniture with floor footprints, drawing callbacks and optional interactions. The player collides at the feet. Objects draw in order of their lower edge.
- src/art.ts supplies pixel drawing helpers and reusable furnishings.
- src/house.ts draws the rooms, windows, tree, fire and lights.
- src/player.ts animates the character. src/title.ts contains the pixel lettering.
