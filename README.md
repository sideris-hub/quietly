# quietly

> **Developer:** Sofa Sideris · [GitHub](https://github.com/sideris-hub) · [Telegram: @siderisSA](https://t.me/siderisSA) · [More projects](https://sideris-hub.github.io/)

[![A month of moods, each day shaded in pencil](public/cover.png)](https://sideris-hub.github.io/quietly/)

**[Open quietly →](https://sideris-hub.github.io/quietly/)**

A small board for tasks and a calendar for moods. It looks like a markdown file someone has been drawing on. No account and no server: everything stays in your browser.

## Kanban

Three columns: to do, in progress, done. Click the box to move a task on, click the text to change it, or drag the card with a mouse, a finger or the keyboard. A deleted task can be brought back for a few seconds.

| Light | Dark |
|---|---|
| ![Board, light theme](docs/kanban-light.png) | ![Board, dark theme](docs/kanban-dark.png) |

## Mood

Pick one of five faces for the day and leave a note. The harder the day, the denser the pencil, so the whole month reads at a glance without any colour.

| Light | Dark |
|---|---|
| ![Mood calendar, light theme](docs/mood-light.png) | ![Mood calendar, dark theme](docs/mood-dark.png) |

Soft sounds are off until you turn them on.

## Run locally

Requires Node.js 22.18+ and pnpm 9.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build      # static site in dist/, works on any static host
```

## How it works

```
src/App.tsx        header, theme, sound and view switches
src/Board.tsx      the board: cards, drag and drop, undo
src/Calendar.tsx   the day page and the month
src/Pencil.tsx     faces, pencil shading and tally marks, all SVG
src/tasks.ts       moving tasks around, reading saved ones
src/moods.ts       dates, saved months, counting
src/sound.ts       sounds made with Web Audio, no files
src/style.css      all styles and animations
```

React, TypeScript, Vite and dnd-kit. Clearing the browser data clears the board and the moods too.

## License

[MIT](LICENSE). Licenses of the libraries and the font: [licenses.txt](public/licenses.txt).
