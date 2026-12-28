# quietly

> **Developer:** Sofa Sideris · [GitHub](https://github.com/sideris-hub) · [Telegram: @siderisSA](https://t.me/siderisSA) · [More projects](https://sideris-hub.github.io/)

a minimal tool for tasks and moods. no noise, no clutter.

---

## what it does

**kanban** — three columns (to do / in progress / done). click a card to edit it inline, drag it to move between columns, click the trash icon to delete.

**mood tracker** — a full-month calendar. click any day to log how you felt and leave a short note. navigate between months with ← →.

everything is stored locally in your browser. no accounts, no servers, no tracking.

---

## design

- monospace font (IBM Plex Mono) — feels like markdown
- muted warm palette — no bright colors, just greys and beiges
- light and dark theme — toggle with the sun/moon switch in the top right
- soft spring animations — cards pop in, drag with inertia, transitions breathe

---

## stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 6](https://vitejs.dev)
- [@dnd-kit](https://dndkit.com) — drag and drop
- [Motion](https://motion.dev) — animations
- `localStorage` — persistence

---

## run locally

```sh
git clone https://github.com/sideris-hub/quetly.git
cd quetly
npm install
npm run dev
```

open [http://localhost:5173](http://localhost:5173)

---

## build

```sh
npm run build
```

output goes to `dist/` — deploy anywhere.

---

## license

mit
# quetly
