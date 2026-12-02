# lct-website: build plan for Claude Code

Build the company website for **LCT** at **https://lct-eg.com** from the approved design in `design/`. The design was approved by the founder on 2026-12-01. Read this whole file and `CLAUDE.md` before you write any code.

## 1. Why the site exists
- **Apple Developer Program and Google Play Console (Organization accounts)** check that the company has a complete, live website on a domain in its name before approving the account. LCT will publish apps there, starting with Saloony. Section 12 is the checklist the site must pass.
- Banks, partners, investors and future business clients look the company up here.

## 2. What is in this repo
| Path | What it is |
|---|---|
| `design/pages/*.html` | **The approved design, one file per page. Source of truth for layout, spacing, copy (English and Arabic), icons and section order.** Open them in a browser; the language button switches English and Arabic. |
| `design/pages/lct.css` | All styles of the design, with the brand tokens. Port them; do not invent new ones. |
| `design/screenshots/<page>-<desktop or phone>-<en or ar>.png` | Full-page screenshots of every page at 1440px and 390px, both languages. Your build must match them. |
| `design/images/` | The three photographs: PNG originals (copy into `src/assets/images/`) and WebP copies the design uses. |
| `design/fonts/` | IBM Plex Sans and IBM Plex Sans Arabic TTFs, used only by the design files. |
| `brand/` | Logo SVGs (light, dark), symbol SVGs, favicon set, app icon, `lct-tokens.css`. |

Keep `design/` in the repo as the reference; it is not part of the built site. The design files are static HTML with a small language-switch script; the real site uses separate routes per language (section 5).

## 3. Before you start
1. The repo is **`LCT-Company/lct-website`** on GitHub, **public**. Vercel's free Hobby plan cannot deploy private repositories owned by a GitHub organization, and this site has no secrets. Clone it (`gh repo clone LCT-Company/lct-website`) or open an existing clone.
2. The founder signs in to GitHub, Vercel and Namecheap himself. Never ask for passwords or verification codes.
3. Work on `main` with small, clear commits. Never edit files inside `D:\New folder\LCT\`.

## 4. Stack
- **Astro** (latest stable), static output, TypeScript. No UI framework, no Tailwind; plain CSS ported from `design/pages/lct.css`.
- No database, no server, no API routes, no analytics, no cookies, no third-party scripts, no contact form.
- Hosting: **Vercel**, Hobby plan, connected to `LCT-Company/lct-website`.

## 5. Pages and routes
Every page exists in English (default) and Arabic. The language button links to the same page in the other language.

| Design file | English | Arabic | Header item |
|---|---|---|---|
| `index.html` | `/` | `/ar/` | Home / الرئيسية |
| `about.html` | `/about` | `/ar/about` | About us / من نحن |
| `services.html` | `/services` | `/ar/services` | Services / خدماتنا |
| `brands.html` | `/brands` | `/ar/brands` | Our brands / علاماتنا |
| `contact.html` | `/contact` | `/ar/contact` | Contact / تواصل معنا |
| `privacy.html` | `/privacy` | `/ar/privacy` | footer only |
| `terms.html` | `/terms` | `/ar/terms` | footer only |

Plus a `404` page in both languages, in the same style (page hero with "Page not found", a link home).

Structure:
```
src/
  i18n/en.ts, ar.ts            every string, copied word for word from design/pages
  layouts/Base.astro            <html lang dir>, head, meta, Header, Footer
  components/                   Header, Footer, LangSwitch, PageHero, Icon, ServiceRow, BrandCard, AgentCard, AdCard,
                                FlowVisual, AdsVisual, WebVisual, Steps, CtaBand, InfoList, LegalDoc
  pages/index.astro, about.astro, services.astro, brands.astro, contact.astro, privacy.astro, terms.astro, 404.astro
  pages/ar/ (the same seven pages and 404)
  assets/images/                team.png, phone.png, abstract-l.png (from design/images)
  styles/                       ported from design/pages/lct.css
public/  favicon.ico, favicon.svg, apple-touch-icon.png, icon-512.png, og-en.png, og-ar.png, robots.txt
vercel.json
```
- **RTL done properly:** logical CSS properties only, as in `lct.css`. Arrows flip in Arabic; numbers, the email and registration numbers sit in `<bdi>`.
- **Header:** sticky, white with blur; the current page is marked (underline and small orange square). On phones: logo, language switch, and a menu button that opens a full-screen menu with the five pages. The design shows the button only; build the menu in the same style (Ink background, large links, close button, focus trapped, Escape closes).
- **Fonts:** `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-sans-arabic`, weights 400, 500, 600, 700, Latin and Arabic subsets, `font-display: swap`.
- **Images:** Astro `<Picture>` from the PNG originals to AVIF and WebP with `sizes`; the hero photo eager, the rest lazy. Every frame keeps the photo's own ratio (1168×880 for team and phone, 1344×752 for abstract-L, cropped square in the home hero), so nothing is stretched. Alt text: team and abstract-L are decorative (`alt=""`); the Saloony photo has alt "The Saloony app on a phone" / «تطبيق صالوني على الموبايل».

## 6. What each page holds (copy everything from the design files)
1. **Home:** hero (H1 with the blinking orange cursor square, lead, "Start a project" and "Explore our services" buttons, stage with the abstract-L photo, a WhatsApp-style booking-agent chat (Ink header, timestamps, read ticks; messages appear once on load) and a sponsored-ad preview for Saloony using the real app photo with a "Book now" button and Meta, TikTok and Google chips); capability row; "We build for clients" with the team photo and three facts (Founded 2026, Head office Cairo, Egypt, First brand Saloony); "What we do" list of four services linking to their anchors on Services; Saloony card and the dashed next-brand card with the trademark line; Ink call-to-action band.
2. **About us:** page hero; who we are with the team photo; two tracks; four principles with icons; **Official details** (legal name, legal form, founded, Commercial Register, Tax Registration No., registered address, email); call-to-action band.
3. **Services:** page hero with jump links; four services with anchors `#ai`, `#marketing`, `#web`, `#consulting`. The three visuals are built in HTML/CSS, never images: the AI flow diagram with moving pulses, the campaigns table with creatives A/B/C (no numbers), the browser and phone frames. Then the consulting strip, the four-step process (Ink), the call-to-action band.
4. **Our brands:** page hero; Saloony feature (facts with Status "In development", the LCT ownership line with the LCT logo, the real app photo); what comes next. **No link to saloonyapp.com for now** (founder's decision, 2026-12-02): the Saloony site is not built yet and the company site must have no empty links when Apple and Google review it. Add the link and a "Visit Saloony" button only when the founder says saloonyapp.com is live.
5. **Contact:** page hero; the big email and "Send an email"; legal name, address and registration numbers; three mailto cards with subjects (New project, Partnership, Question); office block with the map image `design/images/office-map.png` (a static OpenStreetMap image of the exact office location, tinted in brand colours; keep the "© OpenStreetMap contributors" credit on it; no iframe, no cookies), the orange LCT pin at its centre, and "Get directions" linking to https://maps.app.goo.gl/A37PvntYMMDzw6JT6. **Email only: no phone, no WhatsApp, no form, no social links.**
6. **Privacy policy** and **Terms of use:** page hero, table of contents (sticky on desktop), the text. The orange "Draft" note stays until the founder confirms the company's lawyer has approved the text; then remove it. Never launch with the note visible.
7. **Footer (every page):** logo, tagline, Company, Legal and Get in touch columns, the legal line with the exact legal name, Commercial Register and Tax Registration No., ©2026.

Never use Saloony's colours, fonts or logo in LCT's own interface; the only Saloony visual is the real app photo.

## 7. Motion (subtle, purposeful)
- Hero cursor square blinks three times (1.06 s, stepped) and stays on. The agent card's messages appear once on load. The AI flow pulses loop.
- Hover: buttons step colour and press 1px; nav links draw an underline; cards and service rows respond; photos zoom 1.02–1.03 in their frames; the big email draws an orange underline.
- No scroll-triggered fade-ins, no parallax, no carousels. `prefers-reduced-motion: reduce` turns all of it off and nothing stays hidden.

## 8. Quality bar
- Matches the screenshots in `design/screenshots/` at 1440 and 390, both languages.
- Brand tokens only. **Never:** purple or blue gradients, glowing effects, robots, brains, sparkle icons, stock "three feature cards and testimonials" layouts, invented numbers, clients or reviews.
- **Accessibility:** WCAG 2.1 AA; keyboard use with a visible 2px Signal focus ring; skip link; one H1 per page; 44px touch targets; minimum text 14px Arabic, 13px English; correct `lang` and `dir` on every page.
- **Responsive:** 360px to large desktops; check 1440, 1280, 1024, 768, 390, 360. No sideways scroll.
- **Performance:** Lighthouse 95+ (Performance, Accessibility, Best Practices, SEO) on mobile for every page in both languages.
- Use the design and frontend skills you have (frontend-design, design-taste-frontend, impeccable, ui-ux-pro-max, senior-frontend, whichever are installed); run a design critique and an accessibility review on the built pages and fix what they find.

## 9. SEO and sharing
- Title and description per page and language (titles as in the design files, for example "About us | LCT" / «من نحن | LCT»).
- `<link rel="canonical">`, `hreflang` `en`, `ar`, `x-default` (→ English) on every page.
- Open Graph and Twitter tags; OG images 1200×630 for each language (Ink ground, LCT logo, the tagline, the orange square).
- Favicon set from `brand/`, `theme-color` #14213D. `@astrojs/sitemap`, `robots.txt` pointing to it.
- JSON-LD `Organization` on the home pages: name "LCT", alternateName "Logic Creative Technologies", legalName "LCT for digital solutions", url https://lct-eg.com, logo (absolute URL), email info@lct-eg.com, address (PostalAddress: 4 El Obour Buildings, Salah Salem, Heliopolis, Cairo, EG), foundingDate 2026-10. No telephone.

## 10. Security (`vercel.json`)
- HTTPS only; `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- `Content-Security-Policy`: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'` (adjust only if the build needs it, and say why).
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: DENY`.
- No secret keys anywhere; no `.env`.
- `www.lct-eg.com` redirects to `lct-eg.com`.

## 11. Deploy and DNS (careful)
1. In Vercel (the founder signs in): import `LCT-Company/lct-website`, framework Astro, deploy, send the founder the preview URL.
2. Add `lct-eg.com` and `www.lct-eg.com` in Vercel. **Show the founder the exact records Vercel asks for** before he adds them on Namecheap (usually an A record for `@` and a CNAME for `www`; use what Vercel shows).
3. On Namecheap he changes **only** those records. **Never delete or change MX, TXT (SPF, Google site verification), DKIM or DMARC.** They run the company email on Google Workspace.
4. Confirm HTTPS works on both hosts with no browser warnings, and `www` redirects to the root.

## 12. Apple and Google verification checklist (the site must pass all of it)
1. Complete and live: no "coming soon", no "under construction", no broken links, no placeholder text, no draft notes. Check every link on every page in both languages.
2. Legal name written exactly as in the Commercial Register: **LCT for digital solutions** / **ال سى تى للحلول الرقمية**, with Commercial Register No. **314319**. The founder registers D-U-N-S with the same spelling.
3. Address, the same on every page and in D-U-N-S: **4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem, Heliopolis, Cairo, Egypt** / **4 عمارات العبور، مكتب B1، الدور السابع، شقة 5، صلاح سالم، مصر الجديدة، القاهرة، مصر**. No phone number on the site (founder's decision); the phone Apple may call is the one in the D-U-N-S record.
4. Email on the company domain only: `info@lct-eg.com`.
5. Saloony is clearly a product of LCT: the Our brands page and the lines "Saloony is a trademark owned by LCT" and "…which develops and operates the app". The app's seller name will be LCT. No link to saloonyapp.com until that site is live.
6. Privacy and Terms are public at fixed URLs (`/privacy`, `/terms`, and `/ar/…`) and linked in the footer of every page.
7. HTTPS on every host, no security warnings.
8. No statistics, clients, testimonials or reviews that are not real.
9. The site goes live **before** the founder applies for D-U-N-S.

## 13. Done means
- All seven pages plus 404, in both languages, live on https://lct-eg.com.
- Screenshots at 1440 and 390 for every page and language, sent to the founder, matching `design/screenshots/`.
- Lighthouse scores and the accessibility review reported.
- Section 12 checked line by line, with any item that still depends on the founder listed.
- A short `README.md` in the repo: how to run locally, build and deploy.
- Report what changed from the design and why, and what the founder still has to do: create the `info@lct-eg.com` alias, the DNS records, the lawyer's approval of Privacy and Terms, and making sure the address registered in D-U-N-S matches the site.
