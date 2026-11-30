# CLAUDE.md: lct-website

Company website for LCT (Logic Creative Technologies), https://lct-eg.com. The full plan is in `PLAN.md`; follow it.

## Rules
- The approved design is `design/lct-website-design.html`. Match its layout, spacing and copy. Do not rewrite copy; if a line must change, say which and why.
- English is the default (`/`), Arabic is `/ar/`. Every string exists in both. Arabic is Modern Standard Arabic and must look designed for RTL, not translated into an English layout. Use logical CSS properties only.
- Brand tokens only (`brand/lct-tokens.css`): Ink #14213D, Paper #F7F8FA, Signal #E8590C (square and small marks), Signal Deep #B8470A (orange text on light grounds), Slate #5B6577, Rule #D9DEE7. Fonts: IBM Plex Sans and IBM Plex Sans Arabic. Sharp corners.
- Never use Saloony's colours, fonts or logo.
- Static only: no server, no database, no forms that send, no analytics, no cookies, no secrets.
- Never ask the founder for passwords or verification codes; he signs in to GitHub, Vercel and Namecheap himself.
- DNS: change only the website records Vercel shows. Never touch MX, TXT, DKIM or DMARC.
- The repo is `LCT-Company/lct-website` (public). `design/` is the reference, not part of the site; do not delete it.
- Do not edit anything inside `D:\New folder\LCT\`; it is read-only for you.
- Talk to the founder in Egyptian Arabic. Keep code, commits and docs in English.
