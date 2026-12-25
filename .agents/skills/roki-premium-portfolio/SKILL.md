---
name: roki-premium-portfolio
description: "Design, content authenticity, and engineering standards for ROKI's digital identity — an independent Web3 researcher, crypto analyst, content creator, and ecosystem contributor portfolio."
---

# ROKI — Premium Editorial Web3 Portfolio Skill

## 1. Core Identity & Positioning

- **Name**: ROKI (`0x524F4B49`)
- **Positioning**: Web3 Content Creator · Crypto Researcher · Ecosystem Contributor · Independent Crypto Analyst
- **Philosophy**: *"Researching Narratives. Analyzing Markets. Exploring Web3."*
- **Signature**: *"Signal over noise."*
- **Tone**: Analytical, curious, independent, thoughtful, critical, technologically aware, focused on long-term innovation.

### Strict Non-Fabrication Policy (Mandatory)
- **NEVER** portray ROKI as a professional trader, financial advisor, blockchain developer, project founder, or official project ambassador.
- **NEVER** fabricate follower counts, trading profits, investment returns, institutional employment, partnerships, funding, rankings, rewards, or unverified statistics.
- Clearly separate **Verified Context / Protocol Facts** from **Independent Analysis / Personal Thesis** in every research entry.
- Use editable, structured data modules (`data/portfolio-data.js`) so ROKI can add or update dispatches, research notes, and direct X status links cleanly without touching layout code.

## 2. Visual & Editorial Design Language ("The Sovereign Monograph")

- **Aesthetic**: Premium Dark Editorial + Futuristic Minimalism.
- **Color Architecture**:
  - Obsidian Paper (`--bg-canvas: #0A0A0C`)
  - Elevated Sheet (`--bg-surface: #111215`, `--bg-elevated: #17181D`)
  - Hairline Structural Rules (`--border-subtle: rgba(243, 239, 230, 0.09)`, `--border-strong: rgba(243, 239, 230, 0.20)`)
  - Primary Editorial Ink (`--ink-primary: #F3EFE6`)
  - Secondary Analytical Copy (`--ink-secondary: #A3A098`)
  - Muted Metadata Ink (`--ink-muted: #6E6C66`)
  - Signal Brass Accent (`--accent-signal: #C9A96E`) — reserved strictly for focal markers, active indices, and primary calls-to-action.
  - Verdigris Verification Accent (`--accent-verified: #6FA08C`) — reserved strictly for verified facts and on-chain credentials.
- **Anti-Patterns (Strictly Forbidden)**:
  - No generic crypto templates, neon glows, rainbow gradients, 3D coins, or generic blockchain illustrations.
  - No heavy glassmorphism, bubbly pill-card overload, or fake SaaS dashboard widgets.
  - No generic circular profile-photo hero layouts.

## 3. Typography & Rhythm

- **Display / Editorial Statements**: High-contrast editorial serif (`Instrument Serif`) paired with crisp geometric humanist sans (`Plus Jakarta Sans`) for structural headings and body prose.
- **Technical / Archival Metadata**: Monospace (`JetBrains Mono`) for section indices (`01`–`05`), dates, categories, hex identifiers, and verification tags.
- Apply `text-wrap: balance` selectively on headings (`h1`–`h3`) and `text-wrap: pretty` on editorial prose paragraphs (`p`, `li`).
- Maintain comfortable reading measure (`60ch`–`68ch`) and high WCAG AA/AAA contrast (`>= 4.5:1` for body text, `>= 3:1` for UI boundaries).

## 4. Engineering, Accessibility & Performance Standards

- **GitHub Pages Ready**: Use relative asset paths (`./assets/...`, `./styles/...`, `./scripts/...`) so the site resolves identically under `https://urroki.github.io/ROKI/` and local subpath servers.
- **Semantic Landmarks**: Single `<header>`, `<nav aria-label="Primary">`, single `<main id="main-content">`, semantic `<section>`/`<article>` with sequential `<h1>`–`<h3>` hierarchy, `<search>` for archive filtering, native `<dialog closedby="any">` (with light-dismiss JS fallback) for deep-dive research dossiers and mobile navigation drawer, and single `<footer>`.
- **Motion & Interaction**: Compositor-only transitions (`transform`, `opacity`), gated behind `@media (prefers-reduced-motion: no-preference)`.
- **Zero Unnecessary Dependencies**: Vanilla semantic HTML5, modular modern CSS, and lightweight ES Modules.
