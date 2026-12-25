# ROKI — Independent Web3 Portfolio

> *"Researching Narratives. Analyzing Markets. Exploring Web3."*  
> **Signal over noise.**

Live site: **https://urroki.github.io/ROKI/**

## Architecture

- `index.html` — Semantic HTML5 editorial document, Open Graph & Twitter Card metadata, `ProfilePage` JSON-LD.
- `styles/` — Modular CSS (`tokens.css`, `layout.css`, `components.css`) with self-hosted WOFF2 typography.
- `scripts/portfolio-data.js` — Single-source-of-truth archive for **Research & Analysis** and **Selected Writing**.
- `scripts/main.js` — Category filtering, native `<dialog>` research dossier & mobile navigation drawer, scroll-spy, and Discord handle copy.
- `assets/` — Custom geometric **Signal Aperture** monogram, wordmark, favicons, self-hosted fonts, and Open Graph card.

## Adding New Research or X Posts

Edit `scripts/portfolio-data.js`:
- Append a new entry to `RESEARCH_ARCHIVE` to add a protocol study (keeping `verifiedFacts` distinct from `keyObservations`).
- Append a new entry to `SELECTED_WRITING` (and set `url` to the direct `https://x.com/rokixzone/status/...` link) to add a thread or post.

## Official Channels

- **X**: [@rokixzone](https://x.com/rokixzone)
- **Telegram**: [@UrRokiX](https://t.me/UrRokiX)
- **Discord**: `urroki`
- **GitHub**: [github.com/urroki](https://github.com/urroki)
