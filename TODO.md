# Pre-launch list

Nothing here may be left open when the site goes live.

- [x] Privacy policy and Terms of use: replace the text with the approved version and remove the "Draft" note, `src/components/DraftNote.astro` and `src/lib/draft.ts` (done 2026-12-10; the founder may still have a lawyer review the text, and any change goes in a new PR)
- [x] GitHub: turn on secret scanning push protection and protect `main` (require CI to pass) in the repo settings (founder signs in), 2026-12-02: push protection on, `main` needs a pull request and the `check` job
- [x] Vercel: Firewall on with defaults (done 2026-12-02, plus a rule that blocks `/wp-`, `/.env`, `/.git` probes); after the first deploy, confirm the security headers from `vercel.json` are served (securityheaders.com) and that `/about` and `/about/` both open, 2026-12-05: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and X-Frame-Options verified live on `lct-eg.com`; `/about` and `/about/` both return 200; probe rules return 403
- [x] DNS: before switching, lower the TTL on the `@` and `www` records; change only those records, never MX, TXT, DKIM or DMARC, 2026-12-02: `@` A record and `www` CNAME point to Vercel, both verified
- [x] Uptime check from outside on `/` and `/ar/` (free monitor, alert to info@lct-eg.com), 2026-12-02 (founder)
- [x] Full QA pass before deploy (PLAN.md section 8 and section 12, line by line), 2026-12-02
- [x] Repeat the QA checks on the live site after deploy: Lighthouse, headers, links, both languages, 2026-12-05: full live audit across all 16 EN/AR routes, headers, redirects, anchors and responsive viewports completed
