# AI CV Headshot (Static Demo Build)

A fully static, frontend-only demo of the AI CV Headshot product flow:
Landing → Upload → Customize → Generate → Result. Built with Next.js App
Router (static export), TypeScript, and Tailwind CSS.

**This build has no backend of any kind.** There is no API route, no
server function, no database, no authentication, and no real AI
integration. "Generate" runs a client-side placeholder (a canvas filter
pass on your own photo, entirely in the browser) so the full UI/UX —
upload, customize, generate, compare, regenerate, edit settings, crop,
download — can be tested and demoed without any backend or API key.

## What changed vs. a real backend version

| | This build | A real version |
|---|---|---|
| "Generate" | `lib/mock-generate.ts` — simulated delay + canvas filter, in the browser | Server route calling an AI image-editing API (e.g. Gemini, Flux Kontext) |
| Photo data | Never leaves the browser | Sent server-side over HTTPS, processed, discarded |
| Config | None required | AI provider API key as a server-side env var |
| Hosting | Static files (any static host) | Needs a Node.js/serverless runtime for the API route |

If a real backend is added later, the only integration point is
`lib/mock-generate.ts`'s `generateMockHeadshot()` — swap its body for a
`fetch()` to a real API and nothing else in the UI needs to change.

## Project structure

```
app/
  page.tsx                 Landing page (static)
  create/page.tsx           Wizard page (static)
  layout.tsx, globals.css
components/
  landing/                  Header, Hero, HowItWorks, UseCases, Footer
  wizard/                   HeadshotWizard (state machine) + each step's UI
  ui/                       Small shadcn-style primitives (Button, Card, Alert, Progress, OptionCard)
lib/
  mock-generate.ts          Client-only placeholder standing in for a real AI call
  constants.ts              Option lists, upload limits, defaults
  types.ts                  Shared TypeScript types
  image-client.ts           File→dataURL, canvas crop-to-ratio, downscale, demo filter, download — all browser-side
  utils.ts                  cn() class helper
next.config.ts              output: "export" (static export) + images.unoptimized
```

There is intentionally no `app/api/`, no `lib/ai/`, no `.env` file, and no
server-only dependency (no `sharp`, no AI SDKs, no rate-limiting/Redis
client) in this build.

> Note: `sharp` still appears in `node_modules`/`package-lock.json` — that's
> an optional dependency bundled by Next.js itself for its server-side Image
> Optimization API. It's never imported by this app's code, is disabled
> entirely by `output: "export"`, and is not part of the static output in
> `out/`.

## How "Generate" works here

1. The uploaded photo is read client-side (`FileReader` → data URL) and
   previewed — never sent anywhere.
2. On "Generate", `lib/mock-generate.ts` waits ~2 seconds (to exercise the
   real loading UI), downscales the image on a `<canvas>`, and applies a
   brightness/contrast/saturation filter with a small random jitter so
   "Regenerate" visibly produces a slightly different result each time.
3. The Result step crops that image to the chosen aspect ratio, again on a
   `<canvas>`, and lets you download it.
4. A "Demo mode" badge appears during generation and on the result so it's
   clear this isn't a real AI transformation yet. The background/clothing/
   expression choices are captured in the UI and passed through to
   `generateMockHeadshot()`, but have no visual effect yet since simulating
   them convincingly requires a real image model.

## Installation & local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000. No environment variables or API keys are
needed anywhere in this build.

## Building the static export

```bash
npm run build
```

This runs `next build` with `output: "export"` set in `next.config.ts`,
which emits a plain static site into `out/` — HTML, CSS, and JS only, no
Next.js server. You can sanity-check the exported output with any static
file server, e.g.:

```bash
npx serve out
```

## Deploying to Vercel

Because this is a static export, Vercel deploys it as a static site (no
serverless functions are created):

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, **Add New Project** → import the repository.
3. Vercel auto-detects Next.js. Leave the framework preset as **Next.js** —
   Vercel automatically recognizes `output: "export"` in `next.config.ts`
   and serves the exported `out/` directory as static files. (Build
   command: `next build`; no output directory override needed.)
4. No environment variables are required.
5. Deploy.

Alternatively, since `out/` is just static files, you can deploy it to
**any** static host (Vercel, Netlify, GitHub Pages, S3 + CloudFront, etc.)
by uploading the contents of `out/` directly — Vercel just happens to also
auto-build it for you from the repo.

## Verifying there's no server/API surface

```bash
# No API routes or middleware:
find app -name "route.ts" -o -name "middleware.ts"   # -> no output

# Static export succeeds and produces only static files:
npm run build
ls out                                                # index.html, create.html, _next/, etc.
```
