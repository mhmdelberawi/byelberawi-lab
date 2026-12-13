# Verification record — 13 December 2026

- Node 24 test runner: six meaningful tests covering enquiry validation, WhatsApp URL encoding, campaign cohorts/zero denominators, automation routes, persistence after restart/idempotency, protected HTTP inbox and unavailable cloud storage.
- `npm run build`: exports 36 pieces (13 reel drafts, 12 carousel drafts, 11 post drafts) and the bilingual static site.
- Four skill packages passed the skill creator's `quick_validate.py`; installed locally and packaged as ZIP files.
- Browser exercised the sample lead form and observed the browser-only save, enquiry reference and WhatsApp draft link; no message sent.
- Browser observed campaign outputs and invalid nested-cohort rejection; observed automation switch from bounded trial to human-reviewed when error impact changed.
- Content topic/format filter returned four automation carousels out of 36. English navigation and primary home-page content rendered.
- Responsive browser inspection at 390px exposed a honeypot positioning overflow. Fixed the positioning and removed a duplicate contact field ID. Final viewport check recorded separately when performed.

The public cloud persistence integration is **not configured**. An authenticated Supabase connection is required before enabling it. Public preview contact therefore opens WhatsApp directly and explicitly explains this limitation. The local SQLite backend is functional. No social publishing, ad campaign or subscription purchase is included in this verification.
