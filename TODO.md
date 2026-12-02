# Pre-launch list

Nothing here may be left open when the site goes live.

- [ ] Privacy policy and Terms of use: replace the text with the lawyer's approved version and remove the "Draft" note, `src/components/DraftNote.astro` and `src/lib/draft.ts` (founder provides the text)
- [ ] GitHub: turn on secret scanning push protection and protect `main` (require CI to pass) in the repo settings (founder signs in)
- [ ] Vercel: Firewall on with defaults; after the first deploy, confirm the security headers from `vercel.json` are served (securityheaders.com) and that `/about` and `/about/` both open
- [ ] DNS: before switching, lower the TTL on the `@` and `www` records; change only those records, never MX, TXT, DKIM or DMARC
- [ ] Uptime check from outside on `/` and `/ar/` (free monitor, alert to info@lct-eg.com)
- [x] Full QA pass before deploy (PLAN.md section 8 and section 12, line by line), 2026-12-02
- [ ] Repeat the QA checks on the live site after deploy: Lighthouse, headers, links, both languages
