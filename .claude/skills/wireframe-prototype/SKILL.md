---
name: wireframe-prototype
description: Build clickable, mid-fidelity HTML prototypes with the Prototype Wireframe Design System (grayscale, accessible, wf- classes). Use when someone asks for a prototype, wireframe, mockup, or clickable flow with the wireframe kit, or for screens to use in stakeholder reviews or user testing.
---

# Wireframe prototype

Turn a description of a flow into a folder of linked HTML pages that opens in
any browser. The pages are mid-fidelity on purpose: reviewers should react to
the flow and content, not the visual polish.

## 1. Understand the flow

You need three things: who the user is, what they are trying to do, and which
screens get them there. If the request covers these, start. If not, ask once,
in one short message. Fill smaller gaps with sensible assumptions and list
them at the end.

## 2. Create the prototype folder

Run the script that sits next to this file:

```bash
bash <this skill's folder>/scripts/new-prototype.sh <destination-folder>
```

It creates a self-contained folder: `index.html` (the starter page), plus the
kit in `wireframe/`. It finds the kit in this repository or bundled with the
skill, and otherwise downloads it from GitHub. It refuses to write to a folder
that already has files in it.

**Every prototype keeps its own copy of the kit.** Never link to the live
GitHub Pages site or to the repository's `css/` folder instead. A copy works
offline, and a prototype that has been shared or tested does not change when
the kit is restyled. To move a prototype to a newer kit, do it only when the
user asks: replace its `wireframe/` folder with a fresh one.

Default destination: `prototypes/<short-name>/` in the current project.
If the current project is the design system's own repository, anything merged
to `main` is published on its public GitHub Pages site. Say so before the
user commits a prototype there.

## 3. Find the markup

Read before writing. Do not invent `wf-` classes from memory.

- `wireframe/reference.html` in the new folder is the kit's preview page: the
  canonical markup for every component, size and state. Search it by section
  id: `banner`, `header`, `footer`, `buttons`, `inputs`, `choices`, `date`,
  `search`, `dropdown`, `alerts`, `collapse`, `sidenav`, `placeholder`, `icons`. Ignore `pv-` classes
  and never copy `is-hover`, `is-active` or `is-focus`; those are demo-only.
- `wireframe/css/tokens.css` lists every token.
- `wireframe/css/base.css` has type classes and layout helpers:
  `wf-container`, `wf-stack`, `wf-cluster`, `wf-lead`, `wf-sr-only`.

## 4. Build the pages

Make one HTML file per screen, starting from `index.html`, and link them with
ordinary `<a href="next-page.html">` links so the flow can be clicked through.

- **Banner first.** Every page starts with the prototype banner, then the skip
  link, header, `<main id="main">` and footer, as in the starter page.
- **Realistic, fictional content.** Write real labels, names and dates, not
  lorem ipsum. Never use real people's data. Use `example.com` addresses and
  555-01xx phone numbers.
- **One primary button per screen.** Use secondary or outline for the rest.
  Use a link styled as a button to navigate and a `<button>` to act.
- **Show the states that matter:** errors, empty results and confirmation, not
  only the happy path.
- **Stay grayscale.** Blue is for links and focus only. Red, yellow and cyan
  are for status only. No shadows, gradients, photos, brand colors or
  animation. Use `.wf-placeholder` for images, charts and maps.
- **Use tokens for layout.** Put page-specific CSS in a `<style>` block using
  `--wf-*` tokens, with a class prefix other than `wf-`. Never edit the copied
  files in `wireframe/`.
- **No network calls.** No CDNs, web fonts or frameworks.
- **Keep JavaScript small:** vanilla, inline, and only where the flow needs it.
- **Accessible:** a visible label on every input, hints and errors linked with
  `aria-describedby`, `aria-invalid="true"` on errors, one `h1` per page,
  headings in order, and a unique `<title>`.
- **Icons** use Phosphor names in kebab-case, such as `magnifying-glass`.
  A wrong name renders as clipped text, so check names you are unsure of.
  The one-letter `x` icon can't work as a ligature: write `&#xE4F6;` instead.

If the kit has no component for something (tables, tabs, modals, progress
steps), build a plain version from semantic HTML and tokens, and tell the user
it is not part of the kit.

## 5. Check it

Open the pages in a browser if you have one. Otherwise check by reading.

- Every link goes to a page that exists, and the flow works start to finish.
- No horizontal scrolling at 390px wide.
- Every icon shows as an icon.
- The flow works with the keyboard alone, with a visible focus ring.
- Every `wf-` class you used exists in `wireframe/css/`.

## 6. Hand it over

Say where `index.html` is, list the screens in order, and note your
assumptions and anything built outside the kit. If you could not open the
pages in a browser, say so.
