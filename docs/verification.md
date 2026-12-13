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

## User-directed brand revision and about page

- Added `/about` in Arabic and English with the user's services, audience, approach, explicit demo context and WhatsApp draft links. No experience length, client work, certification or testimonials were invented.
- Applied user-selected black/orange/cream and the supplied Najwa Arabic Regular webfont. Browser confirmed the loaded font and computed black background/cream text.
- Browser reviewed about-page Arabic and English at 390px and a wide 1440px viewport. At 390px, observed content width was 375px with no horizontal overflow.
- Rendered 24 original artwork frames with browser Arabic shaping, including 18 video scenes, one post and five carousel slides. Najwa has no legacy presentation-form glyph mapping, so browser shaping was used instead of the earlier Pillow text renderer.
- Corrected the Arabic surname to **البراوي** in the site and transcripts. Generated one shared corrected outro, transcribed it for actual timing and reused it in all three narrations. Original audio was kept locally; no voice cloning or portrait animation was used.
- Font binaries are not in Git or downloadable packages; a local licensed font resource is supplied separately during deployment for website use.
