# Veyra Orbital

Launch website for a fictional company selling week-long stays on a private space station in low Earth orbit (first flights 2031). Built as a test task: a cinematic landing page and a multi-step "Reserve a seat" flow that saves to its own API.

- **Live site:** https://veyra-orbital-liart.vercel.app
- **API health check:** https://api-production-029bb81d.up.railway.app/api/health
- **How Claude was used:** [AI_NOTES.md](AI_NOTES.md) and [CLAUDE.md](CLAUDE.md)

Veyra Orbital is not a real company. All missions, prices and dates are illustrative.

## What is in it

**Landing page**
- Hero with a starfield and an Earth limb that rises in the first seconds.
- Scroll-driven journey (launch, orbit, station, return): one pinned GSAP timeline, scrubbed, with an altitude readout.
- 3D Earth you can drag, with places to fly to and a small station on an inclined orbit. No textures: land, ocean, clouds, ice, city lights and atmosphere are generated in a fragment shader.
- Station section (cabins, views, experiences), three mission tiers (no checkout), FAQ, footer.

**Reserve a seat** (`/reserve`)
- Date, cabin, guest details, confirmation. Validated with Zod on the client (for UX) and again on the server (source of truth). Loading, error and success states, field errors tied to inputs with `aria-describedby`.
- Saved through the API into PostgreSQL; the confirmation shows a reference such as `VEY-XXXXXX`.

## Stack

| Part | Tech |
|---|---|
| Web (`apps/web`) | React 19, TypeScript (strict), Vite, Tailwind v4 |
| Motion | Motion (Framer Motion), GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | three.js via React Three Fiber, custom GLSL shaders |
| Forms | react-hook-form + Zod |
| API (`apps/api`) | Node.js, Express 5, TypeScript, Zod, `pg` |
| Database | PostgreSQL (Neon) |
| Hosting | Vercel (web), Railway (API) |

npm workspaces monorepo, no UI kits and no templates.

## Run it locally

You need Node.js and a PostgreSQL database (a free Neon project works).

```bash
npm install

# API: copy the example env and fill in your own values
cp apps/api/.env.example apps/api/.env
npm run migrate -w apps/api

npm run dev:api    # http://localhost:4000
npm run dev:web    # http://localhost:5173, proxies /api to :4000
```

`apps/api/.env`:

| Variable | Meaning |
|---|---|
| `PORT` | API port, defaults to 4000 |
| `WEB_ORIGIN` | The one origin allowed by CORS, e.g. `http://localhost:5173` |
| `DATABASE_URL` | PostgreSQL connection string |

The web app reads `VITE_API_URL` at build time. Leave it empty locally (the dev server proxies `/api`); set it to the API's public URL when deploying.

Other commands:

```bash
npm run build                 # build web and api
npm run lint -w apps/web
npm run test -w apps/api      # API tests on Node's built-in runner, no database needed
```

## Project structure

```
apps/
  web/src/
    components/     nav, hero, footer, shared ui (Reveal, SectionHeader, fields)
    features/
      journey/      scenes, one GSAP timeline, SVG visuals per scene
      globe/        shaders, controls hook, orbiting station, section
      station/ missions/ faq/
      reserve/      steps, schema, api client
    lib/            smooth scroll, motion easing, viewport hooks
    index.css       design tokens (@theme)
  api/
    src/            app, errors, rate limit, db, migrate
    src/reservations/   schema (Zod), repository (SQL), router
    migrations/     plain SQL, applied in order
```

## Decisions worth knowing

- **Design tokens, not hex values.** Colours, fonts and the easing curve live in `index.css` under `@theme`; components use `bg-space`, `text-sunrise`, `font-display` and so on.
- **Animation logic lives in hooks and modules**, not in markup (`useGlobeControls`, `buildJourneyTimeline`, `useNearViewport`).
- **The 3D scene is lazy.** three.js (about 245 KB gzipped) is only downloaded when the Earth section is about to scroll into view, falls back to a static render without WebGL, caps the pixel ratio on mobile, and stops rendering while off-screen.
- **Reduced motion is handled in code, not just CSS.** With `prefers-reduced-motion` the journey becomes a static stack of sections (no pin, scrub or parallax), smooth scrolling is off, and the globe renders on demand with no drift.
- **The API is small on purpose.** Parameterised queries only, one error shape (`{ error: { code, message, fields? } }`), CORS locked to `WEB_ORIGIN`, a rate limit on writes, a small JSON body limit, no stack traces in responses.
- **Migrations are plain SQL**, tracked in a `schema_migrations` table, applied in order and never edited after they have been applied.

## Deployment

- **API on Railway**, service root at the repo root. Build: `npm run build --workspace=api`. Pre-deploy: `npm run migrate:prod --workspace=api`. Start: `npm run start --workspace=api`. Health check: `/api/health`. Variables: `DATABASE_URL`, `WEB_ORIGIN`.
- **Web on Vercel**, root directory `apps/web`, Vite preset. Variable: `VITE_API_URL`. `vercel.json` rewrites all routes to `index.html` for the SPA.

## Known limitations

- The Earth is procedural, so continents are not real geography and the place labels are generic.
- The "views" in the station section are gradients, not photography.
- The main bundle is about 190 KB gzipped (React, router, Motion, GSAP, Lenis). Lighthouse mobile performance is moderate under throttling; accessibility, best practices and SEO score 100.
- Tests cover the API only (validation, error shapes, CORS, rate limit); the web app has none yet.
- Reservations are not protected against duplicate submissions.
- The pinned journey has not been tested on iOS Safari.
