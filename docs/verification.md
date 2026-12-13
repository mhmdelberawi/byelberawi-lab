# Verification record — 13 December 2026

- Node 24 test runner: six meaningful tests covering enquiry validation, WhatsApp URL encoding, campaign cohorts/zero denominators, automation routes, persistence after restart/idempotency, protected HTTP inbox and unavailable cloud storage.
- `npm run build`: exports 36 pieces (13 reel drafts, 12 carousel drafts, 11 post drafts) and the bilingual static site.
- Four skill packages passed the skill creator's `quick_validate.py`; installed locally and packaged as ZIP files.
- Browser exercised the sample lead form and observed the browser-only save, enquiry reference and WhatsApp draft link; no message sent.
- Browser observed campaign outputs and invalid nested-cohort rejection; observed automation switch from bounded trial to human-reviewed when error impact changed.
- Content topic/format filter returned four automation carousels out of 36. English navigation and primary home-page content rendered.
- Responsive browser inspection at 390px exposed a honeypot positioning overflow. Fixed it and removed a duplicate contact field ID. Final browser checks on home and content pages reported content width 375px within the 390px viewport, with zero duplicate IDs on home.
- Three portrait video exports inspected: MarkItDown 39.60s, Playwright 39.36s, n8n 42.48s. All 1080×1920, 25fps, with audio. Sparse sampled frames confirmed legible diagrams and English captions. The model could not perceive the audio payload; no listening-quality claim is made. Transcription matches the intended narration; human pronunciation review remains outstanding.

The public cloud persistence integration is **not configured**. An authenticated Supabase connection is required before enabling it. Public preview contact therefore opens WhatsApp directly and explicitly explains this limitation. The local SQLite backend is functional. No social publishing, ad campaign or subscription purchase is included in this verification.

Published repository: https://github.com/mhmdelberawi/byelberawi-lab on `codex/byelberawi-lab`. Portfolio: https://byelberawi-lab.vercel.app. Vercel project `byelberawi-lab`, team `mohamed-elberawi`. Connector project creation returned 403; an already-authenticated Vercel CLI deployed successfully to the same team. The project URL was checked without authentication and `/api/config` correctly returned `persistent:false`. The portfolio is publicly deployed; social posts have not been published.
