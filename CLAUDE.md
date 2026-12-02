# CLAUDE.md: lct-website

Company website for LCT (Logic Creative Technologies), https://lct-eg.com. The full plan is in `PLAN.md`; follow it.

## Rules
- The approved design is `design/pages/*.html` (seven pages) with `design/pages/lct.css` and the screenshots in `design/screenshots/`. Match layout, spacing, icons and copy. Do not rewrite copy or add sections; if something must change, say what and why. If a page or state is missing from the design, ask the founder instead of inventing it (the phone menu and 404 are described in `PLAN.md`).
- English is the default (`/`), Arabic is under `/ar/`. Every string exists in both. Arabic is Modern Standard Arabic and must look designed for RTL. Logical CSS properties only.
- Brand tokens only (`brand/lct-tokens.css`): Ink #14213D, Paper #F7F8FA, Signal #E8590C (square and small marks), Signal Deep #B8470A (orange text on light grounds), Slate #5B6577, Rule #D9DEE7. Fonts: IBM Plex Sans and IBM Plex Sans Arabic. Sharp corners.
- Never use Saloony's colours, fonts or logo in LCT's interface. The only Saloony visual is the real app photo.
- Legal name exactly: "LCT for digital solutions" / «ال سى تى للحلول الرقمية». Contact is by email only (`info@lct-eg.com`): no phone, WhatsApp, form or social links.
- Static only: no server, no database, no forms that send, no analytics, no cookies, no secrets.
- Never ask the founder for passwords or verification codes; he signs in to GitHub, Vercel and Namecheap himself.
- DNS: change only the website records Vercel shows. Never touch MX, TXT, DKIM or DMARC.
- The repo is `LCT-Company/lct-website` (public). `design/` is the reference, not part of the site; do not delete it.
- Do not edit anything inside `D:\New folder\LCT\`; it is read-only for you.
- Talk to the founder in Egyptian Arabic. Keep code, commits and docs in English.

## Engineering checks
- Follow the founder's build-fundamentals rules: plan first, small commits with clear messages, a branch and pull request per step, no secrets anywhere.
- Before every push: `npm run scan:secrets` and `npm test` (the git hooks run them). CI must pass before merge.
- Record decisions in `DECISIONS.md` and anything deferred in `TODO.md`. Nothing in `TODO.md` may be open at launch.
