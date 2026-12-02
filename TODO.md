# Pre-launch list

Nothing here may be left open when the site goes live.

- [ ] Privacy policy and Terms of use: replace the text with the lawyer's approved version and remove the "Draft" note, `src/components/DraftNote.astro` and `src/lib/draft.ts` (founder provides the text)
- [ ] GitHub: turn on secret scanning push protection and protect `main` (require CI to pass) in the repo settings (founder signs in)
- [ ] Vercel: serve the Arabic 404 (`/ar/404`) for missing pages under `/ar/` (in `vercel.json`, step 7)
- [ ] Vercel: security headers from PLAN.md section 10 in `vercel.json`, Vercel Firewall on with defaults
- [ ] DNS: before switching, lower the TTL on the `@` and `www` records; change only those records, never MX, TXT, DKIM or DMARC
- [ ] Uptime check from outside on `/` and `/ar/` (free monitor, alert to info@lct-eg.com)
- [ ] Full QA pass (PLAN.md section 8 and section 12, line by line)
