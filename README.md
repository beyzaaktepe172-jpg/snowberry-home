# Snowberry Home

A single-house Christmas game built with Phaser 3, TypeScript and Vite. All artwork is drawn in code on a 480 × 334 pixel canvas.

![House preview](preview.png)

## Play locally

Install Node.js 22 or newer with npm. From this folder run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite, normally http://localhost:5173/. On Windows PowerShell you can use npm.cmd in place of npm.

Move with WASD or the arrow keys. Walk up to the fireplace or left to the Christmas tree and press E when prompted. Press E again to reverse the switch. Click interactive furniture to choose an action. The character walks there automatically. Select Watch TV on the sofa or television. Browse eleven animated Christmas illustrations with the left and right arrows. Choose Play to watch alone or Watch together to invite Beyza. Home Alone is selected at launch. Click the presents to unwrap a gift. Click the kitchen counter for hot chocolate, or the bookcases to read on the sofa.

Use Wake up, Stand up or Cancel to exit. E, Escape and movement keys also interrupt actions. Short actions finish automatically. Reloading resets the house, including the opened gift.

## Optional cover images

Place a supplied PNG, JPG, JPEG or WebP file in `src/covers/` using the exact movie title as the filename, for example `Home Alone.jpg`. Vite loads the cover in the carousel at its original aspect ratio. Movies without a supplied cover retain their animated poster. The TV uses the original widescreen animation in either case.

## Life with Beyza

Click Beyza or press E beside her to hug, sit together or choose a movie. The sofa also offers shared activities. Beyza explores on her own between visits. She shares the room with Prenses and leaves the stove or cat free for your turn.

## Verify

Run `npm run build` to type-check and produce the static site in dist/.

With the development server running on port 5173 and Google Chrome installed, run `npm test` in another terminal. Playwright launches headless Chrome, captures preview.png and checks animation, keyboard movement, collisions, both switches, resizing, menu actions, automatic routes, cancellation and the television carousel.

Run `node movies.mjs` to verify carousel titles, previews, wraparound and shared playback. Run `node companion.mjs` with the same server to check shared actions and Beyza’s routine.

## Extend

- src/main.ts registers furniture with floor footprints, drawing callbacks and optional interactions. The player collides at the feet. Objects draw in order of their lower edge.
- src/art.ts supplies pixel drawing helpers and reusable furnishings.
- src/house.ts and src/winter.ts draw the rooms, windows, TV, cat and decorations.
- src/path.ts finds routes around furniture. src/actions.ts defines interaction destinations, timed poses and props.
- src/player.ts animates the character. src/title.ts contains the pixel lettering.
