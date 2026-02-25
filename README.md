# Pocket Playground 🎮

Portfolio-lab personal web — Retro Tech / Amber CRT aesthetic.
Built with **Astro 4 + TypeScript (strict)** · Pure CSS · Mobile-first.

---

## Node version

**Node 20 LTS** is required (`engines.node >= 20`).

Why 20 and not 18?
- `import.meta.env` handling improved.
- Fetch API stable (no polyfill needed).
- `npm@10` bundled (faster installs).
- Matches Astro 4's recommended baseline.

Check your version: `node -v`
Install/switch via: `nvm use 20` or `fnm use 20`

---

## Quick start (Windows)

```powershell
# 1. Clone / enter the folder
cd pocket-playground

# 2. Install dependencies
npm install

# 3. Dev server (http://localhost:4321)
npm run dev

# 4. Production build
npm run build

# 5. Preview the build
npm run preview

# 6. Type-check
npm run check
```

---

## Project structure

```
pocket-playground/
├── public/
│   ├── assets/         ← images, fonts (keep minimal)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── scenes/     ← per-scene static components
│   ├── islands/        ← interactive Astro islands (client:load / client:idle)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css  ← design tokens, CRT, utilities
│   ├── utils/          ← pure TS helpers
│   └── data/           ← projects, skills JSON/TS (no hardcode in components)
├── astro.config.ts
├── tsconfig.json
└── package.json
```

---

## CSS vs Tailwind decision

**Pure CSS chosen.** Reasons:
1. CRT scanlines, grain (SVG filter), glow effects need custom `@keyframes` and `pseudo-elements` that Tailwind can't express natively.
2. Zero purge overhead — we write exactly what we need.
3. CSS custom properties (`--color-amber`) give us a live design token system the toggle script can mutate at runtime (e.g. CRT intensity).
4. Final CSS bundle: ~8–12kb uncompressed, ~3kb gzip. Tailwind base is ~10kb gzip even after purge.

---

## Phase progress

- [x] **Phase 1** — Init + Retro Tech styles + Layout + 2 dummy scenes
- [ ] Phase 2 — Scene system (6–8 scenes) + soft snap + scroll indicator
- [ ] Phase 3 — Hero portal (interactive orb + DeviceOrientation)
- [ ] Phase 4 — Skills modules (expand) + About cards
- [ ] Phase 5 — Projects deck (swipe island)
- [ ] Phase 6 — Bug squasher + Contact sheet + CRT/Sound toggles + SEO + a11y

---

## Lighthouse targets (mobile)

| Metric          | Target |
|-----------------|--------|
| Performance     | 90+    |
| Accessibility   | 90+    |
| Best Practices  | 95+    |
| SEO             | 95+    |

Run: `npm run build && npm run preview` then open Lighthouse in Chrome DevTools (Mobile preset).
