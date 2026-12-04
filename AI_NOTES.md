# AI notes

I used Claude Code for most of the typing and kept the engineering for myself: the rules it works under, how the work is cut into tasks, and a review of everything it produced against those rules. This file shows the prompts that worked, and the places where Claude's output was wrong and had to be corrected.

## The setup that made the prompts short

Before any feature I wrote [CLAUDE.md](CLAUDE.md): the stack, the design tokens, the code rules (strict TypeScript, no `any`, animation logic in hooks, Zod validation), accessibility and performance rules (reduced motion, lazy 3D, pixel ratio cap) and the API rules (parameterised queries, one error shape, locked CORS). Every session reads it, so a prompt only has to say *what* to build, never repeat *how*. It is also the checklist I review against.

## Prompts that worked

These are the patterns I used, with the concrete wording and what each produced. Translated from Ukrainian where they were not in English.

### 1. Ask for a plan, not for code

> Read the brief and the repo. Don't write code yet. Split the backend into small tasks, each one commit: what changes, which files, how I can verify it. Flag anything in the brief you are unsure about, and wait for my approval.

I wanted to see the plan before any code existed, so I could cut or reorder it. Each task had to come with a way to check it. The API ended up as a series of small commits (schema, error shape, repository, router, rate limit, migrations), each easy to review on its own.

### 2. Build a module by analogy

> Add the tests for the reservations module. Follow the structure of `router.ts` and `schema.ts`: same naming, one test per rule, no new dependencies. Use the built-in test runner. Inject the database insert so the HTTP layer runs without a database. Cover validation, the 201 path, the error shapes, CORS and the rate limit.

Pointing at existing files was enough for Claude to copy the conventions. Without "no new dependencies" it would probably have pulled in Jest or Supertest, and I told it where to inject the database myself instead of letting it pick. Result: 14 tests on Node's own runner (`npm run test -w apps/api`) and a small refactor that made the router injectable (`b84a0dc`).

### 3. Scope one section, point at the system

> Build the station section: cabins, views, experiences. Reuse `SectionHeader` and `Reveal`, take cabin data from `content/offers.ts`, use the tokens from `index.css`, and keep it readable at 375px.

Naming the existing components and tokens kept the new section in the same style as the rest of the page.

### 4. Give a symptom, not a guess

> The site lags badly, scrolling is almost impossible from the "Quiet rooms with the widest windows ever built" block.

I described what I saw on the deployed site and didn't guess the cause. Claude found it itself (the render loop, see below).

### 5. Review pass against the rules

> Review the code you wrote against CLAUDE.md. List every violation with file and line before you change anything.

This found the `any` problem below.

## Where Claude got it wrong

- **It broke a rule I had written.** `CLAUDE.md` says "no `any`, narrow `unknown`", but the code had two implicit `any`s: the error handler read `error?.type` on Express's untyped error argument, and the client read `data?.reference` from `response.json()`. Found in review pass 5 and fixed in `718abe5`: the server narrows with a small type guard, and the client parses the response with Zod, so a malformed response becomes a handled error instead of a crash.
- **Validation lived in only one layer.** Lengths and ranges were enforced by the database, but the cabin, tier and mission year were only checked in code. A write from any other path could store a nonsense value. Added migration `002` rather than editing `001`, because applied migrations are never edited (`f3daab5`).
- **A render loop that never stopped.** The 3D Earth kept rendering at full speed after it was scrolled out of view. Fine on a development machine, unusable on the deployed site. The fix pauses the canvas while off-screen and makes the night-light shader cheaper.
- **An optimisation that made things worse.** Lazy-loading the whole scroll journey (GSAP included) improved the first paint but increased blocking time and lowered the Lighthouse score. I measured it, reverted it, and kept only the lazy route for the form.
- **Layout bugs a type checker cannot see.** The fixed nav overlapped content, the journey HUD overflowed at 375px, the station drawing overlapped the text, and `/#station` landed in the wrong place because the pinned section's scroll spacer had not been measured. Each was caught by looking at the page at mobile width.
- **Tooling damage on Windows.** PowerShell edits added byte-order marks and mangled characters in several files, and a regex edit broke `package.json`. After that, edits were exact-string only.

