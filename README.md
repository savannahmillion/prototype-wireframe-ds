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

## Getting started with this kit and Claude

This repository includes a Claude skill, `wireframe-prototype`. You describe a
flow, and Claude builds linked, clickable HTML pages with this kit.

1. **Get the kit.** Clone the repository:

   ```bash
   git clone https://github.com/savannahmillion/prototype-wireframe-ds.git
   ```

2. **Open the folder in Claude Code.** The skill is picked up automatically.
3. **Describe the flow.** Say who the user is, what they are trying to do, and
   which screens you need. For example:

   > Prototype a flow for a patient booking a clinic visit: choose a location,
   > pick a time, confirm. Include the error when no time is selected.

   You can also start with `/wireframe-prototype`.
4. **Open the result.** Claude creates a folder such as
   `prototypes/clinic-booking/`. Open its `index.html` in a browser.
5. **Refine it.** Ask for changes in plain language, such as "add an empty
   state to the appointments page".
6. **Share it.** Send the whole folder, for example as a zip. Anything merged
   to `main` in this repository is public on the live preview site.

Each prototype keeps its own copy of the kit in a `wireframe/` folder. It works
offline, and it won't change when the kit is restyled.

### Using the skill elsewhere

- **Claude Code, in any project:** copy `.claude/skills/wireframe-prototype`
  to `~/.claude/skills/`. The skill downloads the kit when it needs it.
- **claude.ai:** run `.claude/skills/wireframe-prototype/scripts/package-skill.sh`
  and upload the zip it creates under **Customize > Skills**. Code execution
  must be turned on. The kit is bundled inside, so re-upload after kit changes.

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
- Side navigation (`wf-sidenav`), with a collapsed icon rail and tooltips.
- Ghost button variant (`wf-button--ghost`), mainly for icon-only buttons.
- Search clear button (`wf-search__clear`).
- Collapse utility (`wf-collapse`): animated show/hide in CSS.
- `js/wireframe.js` now also toggles collapses and the side nav, places side nav tooltips and runs the search clear button.
- Fixed: the `x` icon rendered blank. Write it as `&#xE4F6;`.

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
