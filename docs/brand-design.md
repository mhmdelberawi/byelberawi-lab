# Selected brand direction — 13 December 2026

User-selected colours: black, orange and cream for text. Latest font instruction: use the supplied **Najwa Arabic / نجوى** package. This supersedes The Year of Handicrafts and Myriad Arabic. Only Regular OTF, TTF and WOFF2 were supplied. Weight stays Regular; hierarchy comes from scale and spacing.

Tokens live in `content/brand-tokens.json`. The website, post/carousel PNGs and rendered video visuals share the palette. Black provides the background, cream the copy, and orange the emphasis and primary actions. Small action labels use black on orange for contrast.

Arabic name: **محمد البراوي**. English brand name: **Mohammed Elberawi**. Collection: **byelberawi**. Never reintroduce the earlier misspelling.

## Font and shaping

Najwa Arabic: copyright © 2026 Harf Type; designer metadata Abdulamlik Jassim. The supplied font metadata permits personal and commercial use and prohibits redistribution or resale. Font binaries are kept in local ignored artifacts and excluded from Git, skill ZIPs and layout downloads. The supplied WOFF2 is used for website typography. Font copyright remains with its owners; it is not covered by this repository's MIT licence.

Najwa has OpenType shaping and no legacy Arabic presentation-form mapping. Canvas rendering uses the browser's shaping engine with logical Unicode. It does not reverse the text into unsupported glyphs, preserving connected Arabic and mixed Arabic/Latin labels.

Run `py scripts/prepare-najwa-font.py` with the supplied local font files, then `node scripts/render-brand-artwork.mjs`, `py scripts/render-layouts.py` and `py scripts/render-repo-videos.py`. The artwork renderer uses the installed motion-design-video helper and an isolated headless browser for deterministic graphics. It does not operate personal browser tabs. Visual revisions reuse narration rather than generating it again.

The palette and font follow the user's instruction. Individual layouts remain reviewable; this does not imply approval of every creative.
