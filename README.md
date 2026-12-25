# Punchi ⭐

Cute digital punch cards for habits. A Progressive Web App (PWA): install it on your phone's
home screen and it works offline. All data stays on the device (localStorage) — no accounts, no backend.

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install      # download dependencies (like pip install -r requirements.txt)
npm run dev      # start a dev server at http://localhost:5173 (reloads as you edit)
```

Test the real, installable/offline version:

```bash
npm run build    # build into dist/
npm run preview  # serve dist/ at http://localhost:4173
```

Dev-only page with every colorway: http://localhost:5173/?gallery

## Deploying

Pushing to `main` on GitHub runs `.github/workflows/deploy.yml`, which builds the app and publishes it to
GitHub Pages at `https://<your-username>.github.io/<repo-name>/`.
One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

## Where things are

| Path | What |
|------|------|
| `src/App.tsx` | Tabs, which screen is open, completion → celebration |
| `src/lib/useCards.ts` | All card data + actions (add, edit, delete, punch, complete); saves automatically |
| `src/lib/storage.ts` | Saving/loading from localStorage, with versioned migrations |
| `src/components/PunchCard.tsx`, `Hole.tsx` | A card and its punch spots |
| `src/components/form/` | Add/Edit form and its pickers (holes, shape, font, pattern, colors, custom color) |
| `src/data/` | Colorways, patterns (size range + tilt), punch shapes, fonts |
| `vite.config.ts` | Build + PWA settings (manifest, offline caching) |
