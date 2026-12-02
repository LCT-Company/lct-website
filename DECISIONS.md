# Decisions

Short log of what we chose and why. Newest first.

| Date | Decision | Why |
|---|---|---|
| 2026-12-02 | Phone menu is a native modal `<dialog>` (Ink, full screen, five pages, email, language) | Focus is trapped and Escape closes it without extra code; focus returns to the menu button |
| 2026-12-02 | Page transitions with Astro's `ClientRouter` (150 ms fade); the language link does a full reload | Smooth navigation; a full reload keeps `lang` and `dir` swaps simple. Reduced motion turns the fade off |
| 2026-12-02 | Footer column titles are `h2` (styled like the design's `h4`), footer links are 44 px tall, the Arabic legal line is 14 px | Accessibility review: heading order, touch targets, minimum Arabic text size |
| 2026-12-02 | Arabic pages fall back to IBM Plex Sans for Latin words | The self-hosted Arabic font has Arabic glyphs only; without this, the email and "English" used a system font |
| 2026-12-02 | Company facts (email, register and tax numbers, year) live in `src/data/company.ts` | One place to change them; no hard-coded values in components |
| 2026-12-02 | Secret scanning with secretlint (git hooks) and gitleaks (CI, full history) | Founder's build rules: scan before every push and block on hits. No secrets exist in this project, the scan keeps it that way |
| 2026-12-02 | The site keeps the design's `.lct` wrapper with `data-l` and `dir` so `lct.css` ports unchanged; each route renders one language only | Matches the approved CSS exactly; no hidden duplicate text in the HTML |
| 2026-12-02 | Arabic screen-reader labels added for menu, close, main nav and home link | The design only had English `aria-label`s; every string must exist in both languages |
| 2026-12-02 | Address has no landmark ("next to the Republican Guard House") anywhere | Founder's decision; one address on every page and for D-U-N-S |
| 2026-12-02 | No link to saloonyapp.com | Saloony's site is not built yet; Saloony stays on Our brands as "Launching 2027" |
| 2026-12-02 | Founder approved seven additions to the design: full-screen Ink phone menu, page transitions, English hero chat on English pages, smaller phone hero, hover on contact cards, OG images, 404 page, and the phone fix for the home "What we do" rows | Review of the approved design (bugs and suggestions) |
| 2026-12-01 | Astro static site on Vercel Hobby, public repo | No server needed; Vercel Hobby cannot deploy private org repos (PLAN.md section 3) |

## Fundamentals that do not apply (static site)

Rate limiting, databases, queues, load balancing and an API gateway do not apply: the site has no endpoints, forms, logins or data. If any of that is added later, these must be designed in first.
