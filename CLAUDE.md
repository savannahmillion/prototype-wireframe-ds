# CLAUDE.md — Prototype Wireframe Design System

Read this before building or changing anything here.

## What this is

A deliberately **mid-fidelity** design system for coded prototypes used in
stakeholder reviews and user testing. The goal is that people react to the
**flow and content**, not visual polish. If something starts looking
"finished" (gradients, brand color, shadows, imagery, animation), it is
working against the purpose.

The maintainer iterates on the style as we go, so **ask before making
big stylistic changes** (new colors, new fonts, rounder corners, shadows,
changing the overall feel). Small fixes and new components that follow the
existing patterns are fine.

## Hard rules

1. **Plain HTML + CSS custom properties.** No Tailwind, no Bootstrap, no
   preprocessors, no build step. Must work by opening a file in a browser and
   must drop into any stack (React, Vue, Rails, static HTML…).
2. **No runtime network calls.** Fonts and icons are bundled in `fonts/`.
   Never add a Google Fonts or CDN link.
3. **Grayscale.** The only colors are:
   - `#0000FF` for hyperlinks and the focus ring (nothing else is blue),
   - `#551a8b` purple for visited links,
   - red / yellow / cyan for error / warning / info status only,
   - yellow for the prototype banner.
4. **Accessibility: aim for WCAG AAA, never below AA.**
   - Body text and hints ≥ 7:1. Borders / icons that convey meaning ≥ 3:1.
   - Regular controls are 44px tall (AAA target size). `--sm` is 32px (AA).
   - Every input has a visible `<label>`. Hints and errors are linked with
     `aria-describedby`. Errors use `aria-invalid="true"`, a red border, a
     red left bar and an icon — never color alone.
   - Visible focus ring everywhere (`:focus-visible`, 3px blue).
   - Body line-height ≥ 1.5, line length ≤ ~70ch, no text under 14px.
5. **Every prototype page starts with the prototype banner** (see
   `templates/page.html`).
6. **Use tokens, not raw values.** Components reference semantic tokens
   (`--wf-color-text`, `--wf-space-4`, …). Add a token before hard-coding.

## Files

```
css/wireframe.css          entry point — the only file a prototype links
css/fonts.css              @font-face for bundled fonts
css/tokens.css             ALL design tokens (edit here to restyle)
css/base.css               reset, type hierarchy, links, focus, icons, utilities
css/components/*.css       one file per component family
js/wireframe.js            optional: closes dropdown menus on outside click / Esc
fonts/                     Noto Sans (variable), Noto Sans Mono, Phosphor Icons Regular + Fill (+ licenses)
index.html                 preview page: every component and state, with "Show HTML"
preview/                   CSS/JS for the preview page only (not part of the system)
templates/page.html        starter page: banner + header + main + footer
.claude/skills/wireframe-prototype/   Claude skill that builds prototypes with this kit
```

## Using it in a prototype

```html
<link rel="stylesheet" href="path/to/css/wireframe.css">
<script src="path/to/js/wireframe.js" defer></script>  <!-- optional -->
```

Copy markup from `index.html` (each example has a **Show HTML** toggle) or
from the comment block at the top of each component CSS file.

## Naming conventions

- Prefix everything with `wf-` to avoid collisions in host apps.
- BEM-ish: block `wf-button`, element `wf-search__input`, modifier
  `wf-button--outline`.
- Sizes: `--sm` (32px) · default (44px) · `--lg` (56px, search only so far).
- Fields: put `wf-field--sm`, `wf-field--error`, `wf-field--disabled` on the
  wrapper and the children adapt.
- `is-hover`, `is-active`, `is-focus` are **demo-only** classes for showing
  states statically on the preview page. Don't use them in prototypes.
- Private per-component custom props start with `--_` (e.g. buttons swap
  `--_bg`, `--_fg` per variant). Don't set them from outside the component.
- Icons: `<span class="wf-icon" aria-hidden="true">icon-name</span>`, using
  Phosphor Icons names in kebab-case (phosphoricons.com), Regular weight.
  Filled: add `wf-icon--filled` and suffix the name with `-fill`
  (`house-fill`). Icon-only buttons need a `.wf-sr-only` text label. Only
  Regular and Fill are bundled; `house-bold` etc. will render as text.
  One-letter names can't be ligatures, so the `x` icon is written as its
  codepoint, `&#xE4F6;`.
  Material names from v0.1 map like this:

  | Material | Phosphor | Material | Phosphor |
  |---|---|---|---|
  | search | magnifying-glass | expand_more | caret-down |
  | mail | envelope-simple | menu | list |
  | person | user | settings | gear |
  | calendar_today | calendar-blank | download / upload | download-simple / upload-simple |
  | add | plus | visibility | eye |
  | close | x (write `&#xE4F6;`) | error | warning-circle |
  | delete | trash | warning | warning |
  | edit | pencil-simple | info | info |
  | arrow_forward / arrow_back | arrow-right / arrow-left | check_circle | check-circle |
  | home | house | construction (banner) | barricade |
  | attach_money | currency-dollar | content_copy | copy |
  | share | share-network | | |

## Components

| Component | File | Notes |
|---|---|---|
| Type hierarchy | base.css | `h1–h6` / `.wf-h1–6`, `.wf-display`, `.wf-lead`, `.wf-body-lg/-sm`, `.wf-overline` |
| Buttons | button.css | primary (default), `--secondary`, `--outline`, `--ghost`; `--danger` combines with any; `--sm`; `--icon-only`; `--block` |
| Text input, textarea | form.css | label, hint, error, disabled, readonly, `--sm`; leading/trailing icon via `.wf-input-group` |
| Select | form.css | native `<select class="wf-select">` |
| Checkbox / radio | choice.css | `.wf-choice`, description, error, disabled, `--sm`, `--tile`, inline group |
| Date picker | form.css | native `<input type="date" class="wf-input wf-input--date">`; `.wf-memorable-date` for birthdays |
| Search | search.css | `--sm` (icon-only button), default, `--lg`; optional clear button (`.wf-search__field` + `.wf-search__clear`, needs JS) |
| Dropdown menu | menu.css | `<details class="wf-menu">` disclosure; `--end`, `--sm` |
| Alerts | alert.css | `--error`, `--warning`, `--info`, `--slim` |
| Prototype banner | alert.css | `.wf-prototype-banner`, optional `--sticky` |
| Header + nav | header-footer.css | X-box logo placeholder; `aria-current="page"` marks current link |
| Footer | header-footer.css | link columns + bottom bar |
| Placeholder | base.css | crossed-out box for images/charts/maps |
| Collapse | base.css | `.wf-collapse` + `data-open`; animated show/hide in CSS, toggled by any button with `aria-controls` (JS) |
| Side nav | sidenav.css | sections, headings, badge, parent row with child pages; `--collapsed` icon rail with tooltips (JS for toggle + tooltips) |

## Adding or changing a component

1. Put it in `css/components/<name>.css`, starting with a comment block that
   shows the canonical markup and lists modifiers/states.
2. `@import` it in `css/wireframe.css`.
3. Add a section to `index.html` showing **every** size and state, and a link
   in the sidebar.
4. Check it: no axe-core violations at WCAG 2.2 AAA (see below), keyboard
   works, no horizontal scroll at 390px wide.
5. Update the table above and the changelog in `README.md`.

## Checking accessibility

Open `index.html` and check the color swatches — ratios are computed live
from the tokens. For a full audit, run axe-core with tags
`wcag2a, wcag2aa, wcag2aaa, wcag21aa, wcag22aa, best-practice` against
`index.html` (it passed with 0 violations at v0.1).

## Known decisions / open questions

- Visited links are classic purple `#551a8b` (`--wf-color-link-visited`),
  as of v0.1.1. Nav, footer-heading and menu links keep their own colors.
- Dropdowns: both a native select and an actions menu (confirmed).
- Header nav links are dark text (blue on hover), not blue, so the header
  doesn't read as a wall of links. Footer links are blue.
- The date picker is the native browser control (zero JS, accessible), so the
  calendar popup varies by browser. A custom calendar would need JS.
- Disabled text is #767676 (4.5:1). WCAG exempts disabled controls; hints on
  disabled fields stay full-contrast so people can read why.
- No dark mode, on purpose (wireframes are light).
- Motion: one token, `--wf-duration` (120ms, 0ms under reduced motion). Every
  transition uses it, so reduced motion works everywhere for free. Don't add
  a scale of durations or easings, and keep animation to things that explain
  a change of state (opening, collapsing), never decoration.
- No shadows, including flat offset ones (Savannah, 2026-12-18). Overlays
  get a border instead.
- Search-match highlighting is bold + underline, not yellow; yellow is
  reserved for warnings and the prototype banner (2026-12-18).
- Side nav came from the wp-nav-pitch prototype. Its fancier collapse
  choreography (section dividers shrinking, half-speed fades) stayed there.
