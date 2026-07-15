# מה הקשר? — Hebrew Connections Game

A polished, RTL Hebrew word-connections game (10 hand-written adult-difficulty boards) built with React, Vite, and Tailwind CSS.

## Run locally

Double-click **`Start Connections Game.bat`**, or from a terminal:

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/` — no server-side code required.

## Deploy

- **Netlify / Vercel**: point the project at this folder. Build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: run `npm run build`, then publish the contents of `dist/` to the `gh-pages` branch (e.g. via the `gh-pages` npm package or a GitHub Action).

## Project structure

- `src/data/boards.js` — all 10 boards and category color themes
- `src/App.jsx` — game state and logic (selection, guessing, hints, lives, win/loss)
- `src/components/` — presentational pieces (tiles, solved rows, modal, confetti, level select)
