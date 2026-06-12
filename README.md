# Payora — Turkish Payment Infrastructure Landing

Single-page marketing site for **Payora**, a fictional Turkish payment infrastructure brand (FAST instant payments, TR Karekod, e-Fatura fiscalization, payouts, all-bank coverage). Visual language: soft "clay 3D" illustration style on an Aegean turquoise palette — every illustration is hand-built SVG, no raster assets.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build && npm run preview
```

Append `?nolenis` to the URL to disable smooth scrolling (used by QA scripts for deterministic screenshots).

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` design tokens in `src/styles/index.css`)
- `motion` (Framer Motion v12) — reveals, pinned phone showcase, parallax
- `lenis` — smooth scrolling (unmounted under `prefers-reduced-motion`)
- Hand-rolled typed i18n (TR default, EN dict compile-checked against TR shape) — toggle in the nav

## Notable bits

- `src/components/sections/PhoneShowcase.tsx` — 380vh pinned section; the phone's screen morphs through checkout → QR scan → FAST success as you scroll. Scroll-linked values use stable MotionValues driven by one `useMotionValueEvent` listener (see `src/lib/useStableTransform.ts` for why).
- `src/components/illustrations/` — the clay SVG kit (coins, cards, QR tiles, shields…) plus a deterministic fake TR Karekod (`QRCodeSVG`) with a radial draw-in animation done via CSS `transition-delay` on ~300 rects (one attribute toggle, no per-rect JS).
- `src/components/sections/Fiscalization.tsx` — receipt prints out of a POS slab, scrubbed to scroll.
- All infinite animations (marquees, dash flows, traveling coins, live feed) pause offscreen and under reduced motion.

## QA scripts (`qa/`)

```bash
node qa/shot.mjs <out.png> [scrollY] [w] [h] [waitMs] [full]   # single screenshot
node qa/sections.mjs [width] [ids]                             # per-section captures
node qa/scrub.mjs <0..1> <out.png>                             # scrub the pinned showcase
node qa/interact.mjs                                           # accordion/form/locale/reduced-motion/mobile sweep
```

Requires the dev server on `:5173` (playwright is a devDependency).
