# lct-website: build plan for Claude Code

Build the company website for **LCT** at **lct-eg.com** from the approved design in this repo. Read this whole file and `CLAUDE.md` before you write any code.

## 1. Why the site exists
- Apple (Developer Program, Organization) and Google Play (Organization) check that the company has a live website on a domain in its name before approving the account. The site must be live and look like a real, established company.
- Banks, partners, investors and future B2B clients look the company up here.

## 2. What is in this repo (the design reference)
| Path | What it is |
|---|---|
| `design/lct-website-design.html` | The approved one-page design, English default with an Arabic switch. **Source of truth for layout, spacing, copy (both languages) and section order.** Open it in a browser. |
| `design/screenshots/` | Full-page screenshots of the design at 1440px, English and Arabic. |
| `design/images/` | The four photographs: PNG originals (copy them into `src/assets/images/`) and the WebP copies the design file uses. |
| `design/fonts/` | IBM Plex Sans and IBM Plex Sans Arabic TTFs, used only by the design file. The site loads fonts from `@fontsource` (section 5). |
| `brand/` | Logo SVGs (light, dark), symbol SVGs, favicon set, app icon, and `lct-tokens.css` (the brand design tokens). |

Keep `design/` in the repo as the reference; it is not part of the built site. The full brand kit and brand book live on the founder's laptop in `D:\New folder\LCT\03 - Brand Identity\` (read-only for you).

## 3. Before you start
1. The repo already exists: **`LCT-Company/lct-website`** on GitHub, **public**, with this package as the first commit. Clone it (`gh repo clone LCT-Company/lct-website`) or work in an existing clone. The founder signs in to GitHub himself; never ask for passwords or codes.
2. It is public on purpose: Vercel's free Hobby plan cannot deploy private repositories owned by a GitHub organization, and this site has no secrets.
3. Work on a branch or straight on `main` with small, clear commits. Never edit files inside `D:\New folder\LCT\`.

## 4. Stack
- **Astro** (latest stable), static output, TypeScript. No UI framework, no Tailwind needed; plain CSS with the brand tokens.
- No database, no server, no API routes, no analytics, no cookies, no third-party scripts.
- Hosting: **Vercel**, Hobby (free) plan, connected to `LCT-Company/lct-website`.

## 5. Structure
```
src/
  i18n/en.ts, ar.ts          all strings, copied word for word from the design file
  layouts/Base.astro          <html lang dir>, head, meta, header, footer
  components/                 Header, Hero, Facts, Work, Brands, HowWeWork, Contact, Footer, LangSwitch
  pages/index.astro           English (default)
  pages/privacy.astro, terms.astro
  pages/ar/index.astro, ar/privacy.astro, ar/terms.astro
  assets/images/              office.png, team.png, phone.png, abstract-l.png (originals)
  styles/tokens.css           from brand/lct-tokens.css, plus the page tokens in the design file
public/
  favicon.ico, favicon.svg, apple-touch-icon.png, icon-512.png, og-en.png, og-ar.png, robots.txt
vercel.json
```
- **Languages as routes, not a JS toggle.** `/` is English (`lang="en" dir="ltr"`), `/ar/` is Arabic (`lang="ar" dir="rtl"`). The language switch is a link to the same page in the other language. Every line exists in both languages.
- **RTL done properly:** logical CSS properties only (`margin-inline-start`, `inset-inline-end`, `padding-inline`, `text-align: start`), so the whole layout mirrors. In the design, the How-we-work photo sits on the side opposite the text and its fade points toward the text in both directions; the hero's orange square sits on the outer corner. Numbers, the email and register numbers are wrapped in `<bdi>` so they never reverse.
- **Fonts:** `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-sans-arabic`, weights 400, 500, 600, 700 only, subset to Latin and Arabic, `font-display: swap`, preload the two used for the hero.
- **Images:** Astro `<Image>`/`<Picture>` from the PNG originals to AVIF and WebP with `sizes`; hero image eager and high priority, the rest lazy. Every image has empty `alt=""` (decorative) unless it carries meaning. The Saloony photo (`phone`) is a real photo of the Saloony app and carries meaning: alt "The Saloony app on a phone" on English pages, «تطبيق صالوني على الموبايل» on Arabic pages.

## 6. Page content (in order, copy from the design file exactly)
1. **Header:** logo, nav (Home, About us, Services, Our brands, Contact), language switch, "Start a project" button. Sticky, white with a light blur. On phones: logo, language switch and a menu button opening a full-screen menu.
2. **Hero (Home):** H1 "Smart solutions. Easier life." with the orange cursor square; lead line; "Start a project" and "Explore our services" buttons; a stage with the abstract-L photo, a live "Booking agent" WhatsApp card (messages appear once on load) and a "Content plan" card. Below it, the capability row (six items).
3. **About us:** heading, two paragraphs, the "stays in your name" note; team photo at its native 1168x880 ratio and six facts.
4. **Services:** three rows, each with copy, four items and a visual built in HTML/CSS (no image files): AI agents (flow diagram with moving pulses), Digital marketing and content (content calendar, Sunday to Thursday), Software, websites and apps (browser and phone frames). Then the dark "Consulting and training" strip.
5. **How a project runs:** the Ink section, four numbered steps.
6. **Our brands:** Saloony card (link to https://saloonyapp.com, phone photo at native ratio) and a dashed "More brands in development" card; the line "Saloony is a trademark owned by LCT." Never use Saloony's colours, fonts or logo.
7. **Contact:** big `info@lct-eg.com` mailto link, reply line, "Send an email" button, social icons (LinkedIn, Instagram, Facebook, X: links are placeholders until the accounts exist; hide any that has no URL at launch); address, legal name, Commercial Register and Tax Registration No. **No contact form.**
8. **Footer:** Ink 950; logo, tagline; Company, Legal, Follow us columns; legal line; © 2026; the orange square on the top edge.

Every photo frame uses the image's own aspect ratio (team and phone 1168x880, abstract-L 1344x752 cropped square in the hero), so nothing is stretched or awkwardly cut.

Legal details used on the site (already in the design):
- Legal name: ال سى تى للحلول الرقميه / LCT for Digital Solutions, limited liability company
- Commercial Register No. 314319, Cairo Investment Office
- Tax Registration No. 774-155-094
- Address: 4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem Road, Heliopolis, Cairo, Egypt
- Email: info@lct-eg.com

## 7. Privacy policy and Terms (both languages)
Short, general, plain language, Modern Standard Arabic for the Arabic version. Start each page with a visible note: "Draft. Needs review by the company's lawyer." / «مسودة، تحتاج مراجعة المحامي.»
- **Privacy:** who we are (legal name, address, email); the site sets no cookies and runs no analytics or tracking; the hosting provider (Vercel) keeps standard server logs (IP address, browser, time) for security; emails sent to us are used only to reply; how to contact us; date of last update.
- **Terms:** site owned by LCT for Digital Solutions; content for information only; trademarks (LCT, Saloony) owned by LCT; links to other sites; Egyptian law; contact; date of last update.

## 8. Motion (subtle, purposeful)
- One hero moment: the orange cursor square after the H1 blinks three times (1.06 s cycle, stepped, no fade) and then stays on.
- Hover: buttons step colour and press 1px on click; nav links draw an underline; cards lift 2px; photos zoom 1.02–1.03 inside their frames; the big email draws an orange underline.
- No scroll-triggered fade-ins, no parallax, no carousels.
- `prefers-reduced-motion: reduce` turns every animation and transition off; nothing stays hidden.

## 9. Quality bar
- Looks like a real, established company. **Never:** purple or blue gradients, glowing "tech" effects, brains, circuits, robots or sparkle icons, the stock "hero + three feature cards + testimonials" layout, fake numbers, clients or testimonials.
- Use the brand tokens only; no raw colours or fonts outside the identity. Orange (Signal #E8590C) is for the square and small marks; orange text uses Signal Deep #B8470A on light grounds.
- **Accessibility:** WCAG 2.1 AA contrast; full keyboard use with a visible focus ring (2px Signal); skip link; one H1 per page and ordered headings; 44px touch targets; minimum text 14px Arabic, 13px English; `lang` and `dir` correct on every page.
- **Responsive:** 360px phones to large desktops; check 1440, 1280, 1024, 768, 390 and 360. Nothing may overflow sideways (the current design file is 2px too wide at 390px; fix it). Splits stack text first on phones; buttons full width on phones.
- **Performance:** Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO, on mobile, for `/` and `/ar/`.
- Use the design and frontend skills you have, before and during the build (frontend-design, design-taste-frontend, impeccable, ui-ux-pro-max, senior-frontend, whichever are installed). Run a design critique and an accessibility review on the built pages and fix what they find.

## 10. SEO and sharing
- Title and description per page, per language. EN home: "LCT | Smart solutions. Easier life." AR home: «LCT | حلول ذكية، لحياة أسهل.»
- `<link rel="canonical">`, `hreflang` for `en`, `ar` and `x-default` (→ English).
- Open Graph and Twitter tags; OG images 1200×630 for each language (Ink ground, the LCT logo, the tagline, the orange square), made at build time or as static PNGs.
- Favicon set from `brand/`, `theme-color` #14213D.
- `@astrojs/sitemap`, `robots.txt` pointing to the sitemap.
- JSON-LD `Organization` on the home pages: name "LCT", alternateName "Logic Creative Technologies", legalName "LCT for Digital Solutions", url https://lct-eg.com, logo (absolute URL to the logo PNG), email info@lct-eg.com, address (PostalAddress, Heliopolis, Cairo, EG), foundingDate 2026-10.

## 11. Security (`vercel.json`)
- HTTPS only; `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- `Content-Security-Policy`: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'` (adjust only if the build needs it, and say why).
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: DENY`.
- No secret keys anywhere; no `.env` needed.
- Redirect `www.lct-eg.com` → `lct-eg.com` (Vercel domain settings).

## 12. Deploy and DNS (careful)
1. In Vercel (the founder signs in): import `LCT-Company/lct-website`, framework Astro, deploy, and send the founder the preview URL.
2. Add the domains `lct-eg.com` and `www.lct-eg.com` in Vercel. **Show the founder the exact records Vercel asks for** before he adds them on Namecheap. Usually an A record for `@` and a CNAME for `www`, but use the values Vercel shows.
3. On Namecheap he changes **only** those two records. **Never delete or change MX, TXT (SPF, Google site verification), DKIM or DMARC records.** They run the company email on Google Workspace.
4. Confirm HTTPS is active and `www` redirects to the root.

## 13. Done means
- `/`, `/ar/`, `/privacy`, `/terms`, `/ar/privacy`, `/ar/terms` live on https://lct-eg.com.
- Screenshots at 1440 and 390 for each language, sent to the founder, matching the design file.
- Lighthouse scores and the accessibility review results reported.
- A short `README.md` in the repo: how to run locally, build, and deploy.
- Report back what changed from the design and why, and anything the founder still has to do (DNS, Vercel, email alias `info@`).
