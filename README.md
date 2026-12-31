# Little Universe
`npm install && npm run dev`, then open http://localhost:3000

1. Copy `.env.example` to `.env.local` and fill it in.
2. In the Sheet, add tabs `Briefs` (created_at, ref, submission_id, status, locale, service, goal, name, contact, consent)
   and `Waitlist_Interest` (created_at, interest_id, event, service, locale, visitor_id, contact, consent).
3. Share the Sheet with the service account as Editor.

LINE IDs: `config/site.ts`. Prices: `content/data.ts`.

Not built yet: inner pages, case-study modal, portfolio images and filters, 4-step brief and draft saving, FAQ, /privacy, rate limiting.
