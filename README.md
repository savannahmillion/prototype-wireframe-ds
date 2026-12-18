# Prototype Wireframe Design System

A deliberately mid-fidelity design system for coded prototypes. Grayscale,
plain and accessible, so stakeholders and test participants give feedback on
the flow instead of the polish.

- **Stack agnostic:** plain HTML + CSS custom properties. No framework, no build step.
- **Offline:** Noto Sans and Phosphor Icons are bundled in `fonts/`.
- **Accessible:** targets WCAG 2.2 AAA, with AA as the floor.

**Live preview:** <https://savannahmillion.github.io/prototype-wireframe-ds/>
(published from `main` by GitHub Pages)

## Quick start

1. Open `index.html` in a browser to see every component and state.
2. Copy `templates/page.html` to start a new prototype page.
3. Link the stylesheet (and the optional script):

```html
<link rel="stylesheet" href="css/wireframe.css">
<script src="js/wireframe.js" defer></script>
```

Restyle by editing `css/tokens.css`. Details and conventions for
contributors (human or Claude) are in [`CLAUDE.md`](CLAUDE.md).

## Build prototypes with Claude

The repository includes a Claude skill, `wireframe-prototype`, that turns a
description of a flow into linked HTML pages made with this kit.

- **Claude Code, in this repository:** it is picked up automatically. Ask for
  a prototype, or type `/wireframe-prototype`.
- **Claude Code, in any project:** copy `.claude/skills/wireframe-prototype`
  to `~/.claude/skills/`. The skill downloads the kit when it needs it.
- **claude.ai:** run `.claude/skills/wireframe-prototype/scripts/package-skill.sh`
  and upload the zip it creates under **Customize > Skills**. Code execution
  must be turned on. The kit is bundled inside, so re-upload after kit changes.

Each prototype is a self-contained folder that works offline.

## Licenses

The design system's own code (CSS, JS, HTML, docs) is released under the
MIT License; see [`LICENSE`](LICENSE). Bundled third-party assets keep their
own licenses:

- Noto Sans, Noto Sans Mono: SIL Open Font License 1.1 (`fonts/noto-sans*/LICENSE.txt`)
- Phosphor Icons: MIT License (`fonts/phosphor/LICENSE.txt`)
- Patterns borrow from the U.S. Web Design System (public domain).

## Changelog

### Unreleased
- Added the `wireframe-prototype` Claude skill.

### v0.2 — 2026-12-11
- Icons switched from Material Symbols to Phosphor Icons (Regular, plus Fill for `.wf-icon--filled`).
  Same `.wf-icon` ligature markup, new names (see the mapping in `CLAUDE.md`). Icon fonts drop from 3.8 MB to 280 KB.

### v0.1.1 — 2026-11-19
- Visited links are now purple (#551a8b).
- Alert icons line up with the alert heading.

### v0.1 — 2026-11-19
- Tokens: grayscale palette, link/focus blue, error/warning/info, type scale, 4px spacing, control sizes.
- Components: type hierarchy, buttons, text inputs, textarea, select, checkboxes, radios,
  date picker, memorable date, search, dropdown menu, alerts, prototype banner, header,
  footer, placeholder.
- Preview page with live contrast ratios and copyable markup.
