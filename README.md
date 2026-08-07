# Vincent Kirui — Portfolio

Personal portfolio for **Vincent Kirui**, Full-Stack Developer & AI Solutions Builder based in Nairobi, Kenya.

Built with React 19, TypeScript, Tailwind CSS v4 and Vite, with a Gemini-powered AI assistant running server-side.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then add your GEMINI_API_KEY (optional)
npm run dev                  # http://localhost:3000
```

The AI assistant works **without** an API key — it falls back to answering from
`src/data/portfolioData.ts`. Adding a key upgrades it to live Gemini responses.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Express + Vite dev server on port 3000 (serves the site and `/api/*`) |
| `npm run build` | Full production build: `vite build` → `dist/`, then `build:api` |
| `npm run build:api` | Bundles `api/_src/*.ts` into self-contained `api/*.js` functions |
| `npm run typecheck` | TypeScript type-check (`tsc --noEmit`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Alias of `typecheck` |
| `npm run build:server` | Build + bundle the Express server, for self-hosting instead of Vercel |
| `npm start` | Run the self-hosted server bundle (requires `build:server` first) |

---

## Editing content

**All page content lives in one file: [`src/data/portfolioData.ts`](src/data/portfolioData.ts).**

You do not need to touch any component to add a project, a certification, a job,
or a testimonial. Append an object to the relevant array and it appears.

Sections hide themselves automatically when their array is empty — so leaving
`TESTIMONIALS` empty until you have a genuine quote is safe and intentional.

### Ground rules for this file

1. **Never add anything you cannot back up.** No invented credential IDs, no
   estimated metrics, no projects that don't exist.
2. **A missing link beats a broken link.** Leave `demoUrl` / `githubUrl` off
   entirely and the button simply won't render.
3. **`verifyUrl` must point at a real credential record** — not an organisation's
   homepage. If there's no verifiable record, omit it.

### Outstanding `⚠️ REPLACE ME` items

Search the codebase for `REPLACE ME`. As of this release:

- `PERSONAL_INFO.linkedin` — empty; the LinkedIn button is hidden until set
- `PERSONAL_INFO.twitter` — empty; the X button is hidden until set
- `PERSONAL_INFO.avatarUrl` — confirm the portrait is genuinely a photo of you
- `PROJECTS[].demoUrl` / `.githubUrl` — 5 of 6 projects have no verified links
- `TESTIMONIALS` — empty until a real, named endorsement exists
- `index.html` — set absolute `og:image` / `og:url` once you have your domain

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. Vercel reads [`vercel.json`](vercel.json) — framework, build command and
   output directory are already configured. **No manual settings needed.**
4. Under **Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` — your key from https://aistudio.google.com/apikey
   - `GEMINI_MODEL` *(optional)* — defaults to `gemini-2.5-flash`
5. Deploy.

### How the serverless functions are built

Vercel transpiles `api/*.ts` **without bundling**. Because `package.json` sets
`"type": "module"`, the emitted `.js` is ESM — and Node's ESM resolver does no
extension guessing, so an extensionless import such as `../src/data/portfolioData`
fails at runtime with `ERR_MODULE_NOT_FOUND`.

So the handlers are authored in `api/_src/*.ts` and bundled by `npm run build:api`
into self-contained `api/*.js`. The portfolio data is **inlined** at build time,
leaving no cross-directory imports to resolve. `@google/genai` stays external and
is installed from `dependencies` at runtime.

`src/data/portfolioData.ts` remains the single source of truth — edit it and both
the website and the API pick the change up on the next build.

The generated `api/chat.js` and `api/health.js` **are committed**, so the functions
exist even before the build runs; `buildCommand` regenerates them on every deploy.
After editing `api/_src/`, run `npm run build:api` and commit the result.

`server.ts` is **local development only** and is not used in production.

After the first deploy, update the two `og:` tags in `index.html` to absolute
URLs so LinkedIn and WhatsApp render link previews correctly.

---

## Project structure

```
api/
  _src/                  Handler SOURCE (TypeScript). Underscore = not a route.
  chat.js                Generated bundle — deployed as /api/chat
  health.js              Generated bundle — deployed as /api/health
public/
  images/                Images — served as-is, safe in production builds
  favicon.svg
src/
  components/            17 section + UI components
  data/
    portfolioData.ts     ★ ALL CONTENT LIVES HERE
    assistantContext.ts  AI system prompt, generated from portfolioData
  types.ts               TypeScript interfaces for all content
  App.tsx                Page layout — stacks the sections
  main.tsx               React entry point
  index.css              Tailwind import, fonts, glass/glow utilities
server.ts                Local dev server only
vercel.json              Deployment config
```

### One source of truth for the AI assistant

`src/data/assistantContext.ts` generates the assistant's system prompt directly
from `portfolioData.ts`, and instructs the model to refuse to answer anything not
grounded in it. **The assistant cannot describe a project that isn't on the page.**

If you add a project to `portfolioData.ts`, the assistant knows about it
immediately. There is no second copy of the CV to keep in sync.
