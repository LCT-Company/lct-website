# Decisions

Short log of what we chose and why. Newest first.

| Date | Decision | Why |
|---|---|---|
| 2026-12-05 | Arabic contact cards use bilingual email subjects (`مشروع جديد · New project`, etc.); `prefers-reduced-motion` hides the SVG `<animateMotion>` pulses; content chips/pills/TOC labels meet the 13 px EN / 14 px AR floor; Consulting and Saloony titles use semantic `h2`/`h3`; jump links are vertically centred and the tablet menu top matches the 76 px header | Founder decision on Arabic subjects (readable in Arabic, filterable in English); post-launch accessibility and UX audit against PLAN.md sections 7 and 8 |
| 2026-12-05 | Anchor targets have `scroll-margin-top` (96 px desktop, 84 px phones); `Logo.astro` uses the exact `92.98` viewBox from `brand/lct-logo-*.svg`; phone AI flow nodes sit at 2% with a 25% core box; RTL copyright, map credit, tax number and domain stay unsplit and LTR | Post-launch audit: section headings and TOC targets landed behind the sticky header, the 122.98 viewBox pushed the Arabic logo ~20 px off the right margin, "Website chat" touched the AI agent box on 360–390 px phones, and RTL reordered `©` and broke `774-155-094` across lines |
| 2026-12-02 | On phones (600 px and below) the CTA band square is 64 px and the AI agent box is 28% wide with an 8 px corner square | Founder's phone test: the orange squares covered the English CTA headings and the "AI agent" title |
| 2026-12-02 | The team photo on Home and About is replaced by a people-free workspace photo (navy wall, laptop, orange notebook), made with Canva AI and chosen by the founder | Founder feedback: the old photo looked fake and not Egyptian. A real photo of the office can replace it later |
| 2026-12-02 | Header links are Ink at weight 500 (the design had Slate at 400) | Founder feedback on the live site: the links looked faint |
| 2026-12-02 | "Get directions" opens Google Maps in a new tab (`rel="noopener noreferrer"`, screen-reader note in both languages) | Visitors keep the contact page open; founder agreed |
| 2026-12-02 | CSS is inlined into each page; the body and heading font files of the page's language are preloaded; the first photo on About and Our brands loads eagerly | Pre-deploy QA: Lighthouse mobile was 86–98, held back by one render-blocking stylesheet and a lazy first photo. After the change every page scores 95–99 on mobile and 100 on desktop (measured with compression, as Vercel serves it) |
| 2026-12-02 | Security headers and the CSP from PLAN.md section 10 live in `vercel.json`, unchanged; `www.lct-eg.com` redirects to `lct-eg.com` there too | The CSP needed no exceptions: Astro is set to never inline scripts (`assetsInlineLimit: 0`), and a browser test with these headers showed no blocked script, style or font on all 16 pages |
| 2026-12-02 | `npm run check:dist` checks the built site in CI: no inline scripts or event handlers, no files from other sites, a description, OG image and `lang`/`dir` on every page, no Draft note | Catches a change that would break the CSP or SEO before it is merged |
| 2026-12-02 | Missing URLs under `/ar/` show the English 404, whose language button leads to the Arabic 404 | Vercel serves one 404 page for a static site; a second one needs legacy `routes`, which cannot be combined with `headers` and `redirects` |
| 2026-12-02 | Meta descriptions are each page's own lead sentence from the design; OG and Twitter tags on every page; JSON-LD `Organization` on the two home pages (no telephone); sitemap and `robots.txt` | PLAN.md section 9, with no new copy |
| 2026-12-02 | Sitemap URLs have no trailing slash (`/about`), the same as the canonical links; homes are `/` and `/ar/` | One URL per page for search engines |
| 2026-12-02 | The "Draft" note on Privacy and Terms shows only in `npm run dev` and on Vercel preview deployments, never in a production build (`src/lib/draft.ts`, tested) | Founder: build with the current text, but the note must never be visible on the live site. Previews still show the text is waiting for the lawyer |
| 2026-12-02 | 404 page in both languages: page hero with "Page not found", the cursor square and a button home; `noindex` | Not in the design; built as PLAN.md section 5 describes. Copy is new and needs the founder's OK |
| 2026-12-02 | OG images (1200×630, Ink, logo, tagline, orange square) are rendered by `scripts/make-og.mjs` into `public/` and committed | Static files, no build-time service. The tagline is read from `src/i18n`, so re-run the script if it changes |
| 2026-12-02 | Contact cards: on hover or keyboard focus the border turns Ink and the "Write to us" link draws its underline | Founder approved "hover like the service rows"; keyboard users get the same signal |
| 2026-12-02 | Table-of-contents links on Privacy and Terms are 44 px tall; the email inside legal text is kept in one piece (`<bdi>`, no break) | Touch targets; in Arabic the address broke at its hyphen |
| 2026-12-02 | Page strings live in `src/i18n/pages/<page>.<lang>.ts`, extracted from the design with `scripts/extract-design.py` | Copy stays word for word with the design; no retyping. The Arabic table must have every English key (type-checked and tested) |
| 2026-12-02 | Photos go through Astro `<Picture>` (AVIF and WebP, responsive widths); the hero photo loads eagerly with high priority, the rest lazily | Performance target Lighthouse 95+ on mobile |
| 2026-12-02 | Hero WhatsApp chat: Egyptian Arabic on Arabic pages, English on English pages, left to right | Founder approved; visitors who read English understand the example |
| 2026-12-02 | Text links with arrows are 44 px tall; the phone hero photo is 16:9 | Touch targets; founder approved a shorter phone hero |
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
