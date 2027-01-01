# lct-website

Company website for **LCT (Logic Creative Technologies)** at https://lct-eg.com. Static site built with Astro, hosted on Vercel.

The design was approved on 2026-12-01 and lives in `design/` as the reference (not part of the built site). The build follows `PLAN.md` and `CLAUDE.md`.

## Run it

Needs Node.js 22.

```
npm install        # also installs the git hooks (secret scan before commit and push)
npm run dev        # local site at http://localhost:4321
npm test           # unit tests
npm run build      # type check + static build into dist/
npm run check:dist # checks the built site: CSP-safe HTML, SEO tags, no Draft note
npm run preview    # serve dist/ locally
npm run scan:secrets
```

## Environment variables

None. The site has no server, no API keys and no secrets. If one is ever needed, it goes in Vercel's environment settings, never in the repo (`.env*` is git-ignored).

## Safety checks

| Where | What runs |
|---|---|
| Before every commit (git hook) | Secret scan (secretlint) |
| Before every push (git hook) | Secret scan and tests |
| Every pull request and push to `main` (GitHub Actions, `.github/workflows/ci.yml`) | Secret scan of files and of the full git history (gitleaks), dependency audit, tests, type check, build |
| Weekly (Dependabot) | Dependency and GitHub Actions updates |

## Deploy

Vercel builds `main` automatically once the project is connected (PLAN.md section 11). Pull requests get preview URLs. Roll back from the Vercel dashboard (Deployments, then Promote a previous one).

## Repo map

| Path | Contents |
|---|---|
| `src/` | The site: `i18n/` strings, `layouts/`, `components/`, `pages/` (English) and `pages/ar/` (Arabic), `styles/`, `assets/images/` |
| `public/` | Favicons, OG images, `robots.txt` and other files served as-is |
| `src/lib/seo.ts`, `src/lib/llms.ts`, `src/i18n/faq.ts`, `src/i18n/appFaq.ts` | Structured data (JSON-LD) for every page, `/llms.txt`, `/llms-full.txt` and `/expenses-tracker/llms.txt` for AI assistants, and the common questions on Services and Expenses Tracker |
| `scripts/` | One-off helpers: `extract-design.py` (copy from the design), `make-og.mjs` (renders `public/og-*.png`; run `node scripts/make-og.mjs` after changing the tagline) |
| `tests/` | Unit tests (Vitest) |
| `design/` | Approved design: pages, screenshots, images, fonts |
| `brand/` | Logos, favicon set, design tokens |
| `PLAN.md` | Build plan and the Apple/Google verification checklist |
| `DECISIONS.md` | What we chose and why |
| `TODO.md` | Pre-launch list |
