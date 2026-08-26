# source-to-pay-erp-advisory.com

Independent enterprise advisory microsite for source-to-pay, procurement,
sourcing, supplier, and contract management systems. Static HTML, one shared
stylesheet, content generated from `scripts/` — see `CLAUDE.md` for the full
architecture and content rules, and `HANDOFF.md` for deployment status.

7 pillar pages + homepage + assessment conversion route.
Schema: Article, BreadcrumbList, Organization, FAQPage.

```bash
npm run build   # regenerate all pages from scripts/
npm run dev     # build + serve locally
```

The assessment form posts to `/api/assessment`, which is not yet wired to a
CRM or email service — see `HANDOFF.md` → "Wiring the assessment form".
