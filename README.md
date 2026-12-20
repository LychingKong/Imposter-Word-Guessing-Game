# Imposter word game

A pass-and-play party game for 3 or more players on one phone. Everyone sees the secret word except the imposters, who only get a hint. Players give one-word clues, vote out loud, and try to catch the faker.

## Project layout

| File | What it is |
| --- | --- |
| `src/template.html` | The whole game: HTML, CSS and JavaScript in one file |
| `src/packs.json` | Word packs: 6 packs × 40 words, each word with a hint for the imposter |
| `build.js` | Puts the word packs into the template and writes `index.html` and `sw.js` |
| `index.html` | The built game. This is what gets served |
| `sw.js` | Service worker that saves the game for offline play. Written by the build |
| `fonts/` | Archivo and Plus Jakarta Sans, with their licences (SIL OFL) |
| `favicon.svg` | Browser tab icon |
| `og-image.png` | 1200×630 link preview image for social shares and chat apps |
| `vercel.json` | Vercel settings: runs the build, serves the folder |

No dependencies and no framework. You only need Node.js to run the build.

## Edit and test locally

1. Change `src/template.html` or `src/packs.json`.
2. Run `npm run build` (or `node build.js`).
3. Open `index.html` in a browser, or run `npx serve .` and open the link on your phone (same Wi-Fi).

Always commit the rebuilt `index.html` and `sw.js` too, so the repo works even without a build step.

## Offline play

Open the game once with internet and wait for the "Download finished" message. After that it opens and refreshes with Wi-Fi off. This needs HTTPS (Vercel provides it) or `localhost`. A phone opening your computer's IP address over plain HTTP won't save the game.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project** and import the repo.
3. Leave Framework Preset as **Other**. `vercel.json` already sets the build command and output folder.
4. Click **Deploy**. You get a link like `imposter-game.vercel.app`.

Every push to `main` redeploys automatically, and every pull request gets its own preview link.

## Add a word pack

Add an object to `src/packs.json`:

```json
{ "id": "sports", "name": "Sports", "category": "Sports",
  "words": [["Football", "Goal"], ["Badminton", "Shuttlecock"]] }
```

Each word is `[secret word, hint for the imposter]`. Keep hints related but vague, and never part of the word itself. Aim for 40 words per pack so repeats are rare.
