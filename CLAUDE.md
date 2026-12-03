# VEYRA ORBITAL

Launch website for a fictional company selling week-long stays on a private space station in low Earth orbit (first flights 2031). Audience: wealthy, design-conscious travellers. Tone: premium, calm, cinematic.

Deliverables: landing page (hero, scroll-driven journey launch → orbit → station → return, station section, one interactive centrepiece, three tiers, FAQ, footer) and a multi-step "Reserve a seat" flow saved through our own API.

## Structure

npm workspaces monorepo.

```
apps/web   React 19 + TypeScript + Vite + Tailwind v4
apps/api   Node.js + Express 5 + TypeScript + Zod + pg (PostgreSQL)
```

## Commands

```
npm run dev:web             # Vite on :5173, proxies /api to :4000
npm run dev:api             # tsx watch on :4000
npm run build               # build web and api
npm run build -w apps/web   # single workspace
npm run lint -w apps/web
```

API env vars live in `apps/api/.env` (see `.env.example`): `PORT`, `WEB_ORIGIN`, `DATABASE_URL`.

## Design system

Cold minimalism: near-black space, lots of air, thin serif headlines, one warm light accent.

- Tokens live in `apps/web/src/index.css` under `@theme`. Use them (`bg-space`, `text-ink`, `text-muted`, `text-sunrise`, `font-display`, `font-sans`); do not hard-code hex values in components.
- Type: Instrument Serif for headlines, Inter Variable for UI and body. Fonts are self-hosted via `@fontsource`.
- Spacing: 8px base, wide margins, generous vertical rhythm.
- Motion: slow and eased (600-1200ms, expo/quart out), one idea per scene, no bounce.
- The accent colour (`sunrise`) is used sparingly; `glow` even more so.

## Code rules

- TypeScript strict. No `any`; narrow `unknown` instead.
- Keep components small and focused. Animation logic goes in hooks (`useXxx`), not inline in markup.
- Prefer composition and plain functions over abstractions added "just in case".
- Validate with Zod. The server is the source of truth; client validation is for UX only.
- No new dependencies without a clear reason. No UI kits, no templates.
- Comments explain why, not what.

## Accessibility and performance

- Every animation must respect `prefers-reduced-motion` (no scrub or parallax, instant state change). The CSS base already neutralises transitions; JS-driven animation (GSAP, Framer Motion, R3F) needs its own check.
- Semantic landmarks, visible focus, AA contrast, keyboard-operable controls, labelled form fields with errors tied by `aria-describedby`.
- Fully responsive from 375px to 1920px, mobile first.
- Lazy-load the 3D scene and below-the-fold images. Cap pixel ratio on mobile. Give images explicit dimensions.

## API rules

- Parameterised queries only.
- Errors use one shape: `{ error: { code, message, fields? } }`. Never leak stack traces.
- CORS is locked to `WEB_ORIGIN`. Rate-limit write endpoints. Keep the JSON body limit small.
- Migrations are plain SQL files, applied in order, never edited after being applied.

## Do not

- Do not use bought templates or no-code builders.
- Do not commit `.env` files or secrets.
- Do not add an animation or 3D library without checking its bundle cost on mobile.
