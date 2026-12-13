# byelberawi lab

Original educational tools, content and demonstration projects by **Mohammed Elberawi**.

[About Mohammed](https://byelberawi-lab.vercel.app/about) · [Live portfolio](https://byelberawi-lab.vercel.app) · [Three videos](https://byelberawi-lab.vercel.app/videos.html) · [Post/carousel layouts](https://byelberawi-lab.vercel.app/layouts.html)

**بساعدك ترتّب الطريق من أول زيارة لحد متابعة العميل.** مواقع، حملات، وأتمتة تبدأ بسؤال واضح وتجربة قابلة للقياس.

## What is included / الموجود

- Bilingual Arabic/English portfolio and three interactive demos: lead follow-up, campaign funnel maths, automation prioritisation.
- 36 original Egyptian Arabic Q&A drafts, each with a suggested reel, carousel or post format.
- Four descriptive Codex skills in `skills/`, with reusable JavaScript helpers.
- A local SQLite enquiry backend and an optional Supabase/Vercel deployment path.
- Original GitHub repository explainers, scripts and source notes in `content/`.

All projects are **demonstrations**, not client commissions. Metrics are synthetic teaching examples. No testimonials, revenue results or claimed time savings are invented.

## Run locally

Requires Node **22.13+** (tested with Node 24). No npm dependencies.

```powershell
npm test
npm run build
$env:ADMIN_TOKEN = 'replace-with-a-long-random-private-value'
npm start
```

Open `http://127.0.0.1:4173`. The local home-page contact form writes to private `data/leads.sqlite` before it offers a WhatsApp draft. `GET /api/leads` and status updates require a bearer admin token. Never put this token in browser code.

The `/demos/leadflow` teaching tool uses **only the visitor's local browser storage**. Its sample entries do not reach the owner. Use fictional data. The visitor can clear these entries with the demo button.

## Public deployment and real enquiries

`npm run build` creates `dist/`; `vercel.json` configures the site and API functions. Without a cloud database, the public home page offers **direct WhatsApp** and clearly says the owner's private storage is not active. It does not pretend to save enquiries.

To activate cloud storage, apply `database/schema.sql` to a Supabase project, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as **server-only** environment variables. Redeploy and test a real save, failed save and duplicate request. Keep RLS enabled; do not give anonymous browsers read access. `api/config.mjs` exposes readiness, never credentials. Production deployment needs its own operational monitoring, retention policy and abuse controls appropriate to traffic. The cloud inbox UI is not included: retrieve data privately through Supabase.

Opening a WhatsApp draft never sends it automatically. Public contact: [WhatsApp](https://wa.me/201041255110).

## Skills

Copy a desired skill directory into your Codex skills directory, then start a fresh Codex session. Read the skill before use. The collection is MIT licensed; third-party projects have their own licences.

| Skill | Purpose |
|---|---|
| `create-question-led-content` | Original questions, answers and suitable content formats |
| `build-whatsapp-leadflow` | Persist an enquiry before opening WhatsApp |
| `audit-campaign-funnel` | Validate cohorts and calculate campaign metrics |
| `prioritize-business-automation` | Assess task workload, stability and error impact |

Scripts are helpers, not autonomous permission to access accounts, publish posts or message people.

## Content and evidence

Run `node scripts/build-content.mjs` to export the 36 pieces. Drafts require an editorial check before publication. Popularity snapshots are dated total stars, **not proof of recent viral growth**. All scripts and visual explanations here are original. Third-party names identify the projects being discussed and do not imply endorsement.

See [source and originality notes](docs/references-and-originality.md) and [the 90-day operating plan](docs/content-plan.ar.md).

## Video assets

Three original portrait MP4 explainers are in `public/media/`, with separate English SRT files. Open `/videos.html` to preview/download them. Narration is generated Egyptian Arabic using an existing ElevenLabs voice, not the owner's voice. English subtitles use measured word timestamps grouped by spoken sentence. The diagrams are original illustrations, not recordings of third-party software. Visual sampling and stream checks were performed; a listening review of pronunciation remains outstanding.

One post and five carousel slide PNGs are in `public/layouts/`, with a downloadable ZIP. The selected palette is black/orange/cream and the supplied typeface is Najwa Arabic. Individual layouts remain reviewable. Edit `content/templates.json`, render with `node scripts/render-brand-artwork.mjs`, then package with `py scripts/render-layouts.py`. See [brand and font notes](docs/brand-design.md). Font binaries are excluded from Git and downloadable packs; website builds need the licensed local WOFF2 resource.

Editable scripts, translations, timing and manifests are in `content/videos/`. Re-rendering requires the existing narration files in `artifacts/videos/`, Python packages from `scripts/requirements-media.txt` and FFmpeg. The render script makes no generation API calls and does not purchase services. Narration originals are local artifacts, not included in the Git repository.

Copyright © 2026 Mohammed Elberawi. MIT for original code and skill files.
