---
name: Feito em Portugal
description: Open, evidence-backed database of brands that make their products in Portugal. "Azulejo" system.
colors:
  cobalt: "#1a4c9c"
  plate-cobalt: "#1a4c9c"
  on-cobalt: "#ffffff"
  heading-navy: "#0e2f66"
  limestone: "#f6f4ee"
  surface-white: "#ffffff"
  azulejo-tint: "#e9eef7"
  basalt: "#14161c"
  basalt-soft: "#3e4456"
  basalt-dim: "#727786"
  grout: "#dcd8cd"
  map-fill: "#d6e0f1"
  logo-plate: "#ffffff"
  danger: "#b3261e"
typography:
  display:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.02
  headline:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.02
  title:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.02
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-long:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.12em"
  sentence:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "1.5rem"
    fontWeight: 400
  sentence-wide:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "1.875rem"
    fontWeight: 400
  wordmark-wide:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "1.5rem"
    fontWeight: 400
  origin-heading-wide:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "2.25rem"
    fontWeight: 400
  medallion-initials:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "2.125rem"
    fontWeight: 400
  medallion-initials-wide:
    fontFamily: "Gloock, Georgia, 'Times New Roman', serif"
    fontSize: "3.125rem"
    fontWeight: 400
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "18px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "18": "72px"
  "24": "96px"
  gutter: "16px"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.md}"
    padding: "8px 20px"
    height: "44px"
  button-quiet:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.cobalt}"
    rounded: "{rounded.md}"
    padding: "8px 20px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.azulejo-tint}"
  plate:
    backgroundColor: "{colors.plate-cobalt}"
    textColor: "{colors.on-cobalt}"
    typography: "{typography.headline}"
    rounded: "{rounded.md}"
    padding: "8px 18px 10px"
  filter-option:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.basalt}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "44px"
  filter-option-selected:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  pill-link:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.heading-navy}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  brand-card:
    backgroundColor: "{colors.surface-white}"
    rounded: "{rounded.lg}"
    padding: "10px"
  medallion:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.heading-navy}"
    rounded: "{rounded.sm}"
    size: "40px"
---

# Design System: Feito em Portugal

## Overview

**Creative North Star: "The Street Plate"**

The site reads like Portuguese public signage. The enamel street plate (white Gloock on
cobalt, with an inset white rule) names every listing and landing page, and the rest of
the street supplies the ornament: azulejo tiles stand for categories, and calçada bands
open and close the page. Everything else stays civic and plain. Surfaces are flat and
bordered, state shows as fill and border, and the text is set in the system font. The
ornament is cultural, never decorative noise, and it never carries text.

The density is that of a well-kept directory. Lists come first on a phone, then tiles
once the grid has room. There is one accent, and the trust content has its own mark: a
dashed "stitch" border that echoes the hand-stitched shield in the logo. Light mode is
cobalt on limestone with basalt text. Dark mode is a deep night-blue in which the plates
stay cobalt and everything else lightens.

**Key Characteristics:**
- One accent colour (cobalt). Every interactive or selected thing uses it.
- One display face (Gloock, a single weight), used only for headings, brand names, plates and district labels.
- Flat, bordered surfaces with no resting shadows.
- Cultural ornament (tiles, calçada, stitches) confined to bands, tiles and trust content.
- Light and dark are equal citizens. The system theme wins unless the toggle sets `data-theme`.

## Colors

Cobalt on limestone, basalt text: one cool accent against a warm, chalky ground.

### Primary
- **Cobalt** (`--fep-accent`): links, primary buttons, selected filters, the selected district, the stitched trust borders and the focus ring. In dark mode it lightens to a pale periwinkle (#8eb0ea) so links keep their contrast on the night ground.
- **Plate Cobalt** (`--fep-plate`): the enamel street plate's fill only. It stays deep cobalt (#2456ae) in dark mode, because a plate is always white on blue.
- **Heading Navy** (`--fep-heading`): every Gloock heading and brand name. It sits a step darker than cobalt, so a heading never reads as a link.

### Neutral
- **Limestone** (`--fep-bg`): the page ground. It is warm, never pure white. In dark mode it is #0e1320.
- **Surface White** (`--fep-surface`): cards, inputs, sheets and medallions.
- **Azulejo Tint** (`--fep-surface-2`): the footer, the hover fill of quiet controls, info panels and the background behind category tiles.
- **Basalt** (`--fep-ink`): body text.
- **Basalt Soft** (`--fep-ink-2`): meta, legends, counts and breadcrumbs. Any secondary *text* uses this colour.
- **Basalt Dim** (`--fep-ink-dim`): unfilled price euros and the 3:1 outline of controls. It is never used for running text (4.06:1 on limestone, under AA).
- **Grout** (`--fep-line`): borders, dividers, and the 3–4px grout gap between tiles in the category panel.
- **Map Fill** (`--fep-map-fill`): unselected districts.
- **Logo Plate** (`--fep-logo-plate`): the light ground behind brand logos in both themes, because brands draw their logos for light backgrounds.

### Status
- **Danger** (`--fep-danger`): form error messages only, never decoration or trust. It lightens to a pale coral (#ffb4a9) in dark mode.

### Named Rules
**The One Accent Rule.** Cobalt is the only hue that means "you can act on this" or "this is chosen". There is no secondary accent and there are no semantic greens or reds for trust; danger red is reserved for form errors. The trust level is a shield, not a colour.

**The Plate Stays Blue Rule.** In both themes, plates and logo grounds keep their light-mode colours. They are physical objects and do not invert.

**The Not By Colour Alone Rule.** A selected item is also filled and also carries `aria-pressed` or `aria-current`. An empty filter option switches to a dashed border, not just a paler colour.

## Typography

**Display Font:** Gloock (with Georgia, then Times New Roman)
**Body Font:** the system UI stack (system-ui, -apple-system, Segoe UI, Roboto)

**Character:** Gloock is a high-contrast, slightly condensed serif with the voice of an
engraved sign. Paired with the plain system font, it reads like a municipal plate over a
public notice.

### Hierarchy
- **Display** (400, 40→72px fluid, 1.02): the hero h1 on the home page.
- **Headline** (400, 28→48px fluid, 1.02): page h1s and section h2s. The plate uses 28px on a phone and 40px from 60rem.
- **Title** (400, 22→26px fluid): sub-sections. Brand names on cards are 19–20px Gloock.
- **Body** (400, 16px, 1.5): the default text, and never smaller on inputs (to avoid iOS zoom). Long-form text is 17px, a lead paragraph is 19px, and text stops at 68ch.
- **Small UI** (15px buttons, 14px card descriptions and chips, 13px meta lines).
- **Label** (700, 12px, 0.12em, uppercase): caps labels, set in the body font. Nothing is smaller than this.
- **Fixed display steps** (Gloock): the sentence search (24px, 30px wide), the header wordmark (24px wide), the "Como sabemos" heading (36px wide), and the medallion initials (34px, 50px wide), each sized to its own box. They are the only literal sizes; everything else uses the ramp.

### Named Rules
**The Single Weight Rule.** Gloock has one weight (400). Never ask it for bold: the browser would synthesise it. For emphasis, use size or the plate.

**The Serif Is For Names Rule.** Gloock appears only on headings, brand names, plates, medallion initials and district labels. Buttons, filters, meta and body text use the system font.

## Layout

The layout is mobile-first from 360px, with a 16px side gutter that grows to 32px from
48rem. The container is 1200px (1320px on the listing page). Spacing is on a 4px base
(4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 72). Touch targets are at least 44px.
Running text stops at 68ch.

The main breakpoint is 60rem. From there the listing gains its always-visible filter
sidebar (below 60rem the filters open in a bottom sheet), plates grow, and the header
shows its full nav. The brand card switches from list row to tile by a container query
on the grid (`brands`, at 36rem), not by viewport. Its view is also a `data-view`
attribute on the wrapper, so the Lista/Painel switch never renames a container.

The calçada appears only as horizontal bands: the hero band (44px on mobile, 64px on
desktop), a 22–24px divider under the listing toolbar, and the footer (72px on mobile,
90–110px on desktop).

## Elevation & Depth

The system is flat. Depth comes from tone (limestone ground, white surface, azulejo-tint
panels) and from 1px borders in grout. A hovered card darkens its border to basalt dim;
it does not lift. Shadows appear only where something floats above the page:

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 12px 24px -16px var(--fep-scrim)`): the open mobile header menu.
- **Dialog** (`box-shadow: 0 20px 48px rgb(14 22 28 / 0.28)`): the modal on the submit page.

A bottom sheet sits over a scrim (`--fep-scrim`, 55% near-black), not on a shadow. The photo viewer uses a deeper one (`--fep-scrim-photo`, 90%) so the page behind drops away.

### Named Rules
**The Flat Plate Rule.** Nothing at rest has a shadow. If something needs to stand out, give it a border, a tint or a plate, not elevation.

## Shapes

Corners are gentle and stepped by role: 4px for tiny tiles, 6px for medallions, pill
links, map cells and category tiles, 8px for buttons, inputs, segmented controls and the
plate on a phone, 12px for cards, the category panel, info panels and the plate from 60rem,
and 18px for stitched trust blocks, the large brand-page medallion and the top corners of
the bottom sheet. Filter options and the sheet's grab bar are full pills (999px).

Two recurring forms carry the identity:
- **The inset rule**: the plate's 1.5px white outline, inset 5px (2px, inset 6px, from 60rem).
- **The stitch**: a 2px dashed cobalt border (`--fep-stitch`) for trust content. A dashed border on a neutral line means something is "not yet": a missing piece of evidence, a landing page that does not exist yet (`.pill--quiet`), an empty filter option, or partial production.

## Components

### Buttons
Plain and civic: a filled rectangle that underlines its label on hover instead of changing colour.
- **Shape:** gently curved (8px), at least 44px high, 8px × 20px padding, 15px / 650 system font.
- **Primary:** a cobalt fill and border with an on-cobalt label.
- **Quiet:** a white surface with a 1.5px cobalt border and cobalt text. On hover the fill turns azulejo tint.
- **Focus:** the global ring, a 3px cobalt outline offset by 2px.

### Filter options and chips
- **Style:** a pill, 44px high, with a 1.5px grout border on white, a basalt label and the count in basalt soft with tabular numbers.
- **Selected:** a cobalt fill and border with an on-cobalt label (the checkbox inside stays the real control).
- **Empty:** a dashed border and a basalt-soft label.
- **Price:** a segmented control of four joined cells. The view switch (Lista/Painel/Mapa) is segmented the same way, with `aria-pressed` and a cobalt fill.
- Active-filter chips scroll sideways on a phone instead of pushing the list down.

### Pill links
Links between landing pages: 40px high, a 6px radius, a grout border on white, a heading-navy label and the count in basalt soft. On hover the border turns cobalt and the fill azulejo tint. Below the landing threshold the pill turns quiet (dashed, transparent).

### Brand card
- **List (default, phones):** a row with a 76px category tile (the azulejo repeated at 38px over azulejo tint) holding a solid medallion, then the Gloock name, a meta line ("category · district"), a two-line description, price as filled plus dim euros, and the trust shield with its label.
- **Tile (grid ≥ 36rem):** the same content, stacked.
- **Medallion:** a white fill, a 2px cobalt border, a 6px radius and Gloock initials. When there is a logo, it sits on the logo plate, at the height it is given, up to 68px wide.
- **Behaviour:** the whole card is one link (a stretched `::after` on the name). On hover the border turns basalt dim and the name underlines; on focus the ring surrounds the whole card.

### Enamel street plate (signature)
The title of every listing and landing page: inline-block, a plate-cobalt fill, white Gloock, and an inset white rule. It also labels the tiles in the category panel. It never changes colour with the theme.

### Trust shield
Three levels (1 Declarado, 2 Com fontes, 3 Verificada), drawn as the logo's shield stitched a third, two thirds, or all the way round. They swap by theme token (`--fep-trust-N`). "Verificada" is level 3, not a separate badge. Trust blocks ("Como sabemos") use the stitch border and an 18px radius.

### District map
An SVG drawn at build time. Districts are filled with map fill and stroked in the page
ground; a selected district is filled cobalt. The country's outline is stitched on top
and ignores the pointer. The map always comes with a district `<select>`, because the
small districts cannot reach 44px and the islands are not drawn.

### Navigation
The header has the shield, the lowercase Gloock wordmark "feito em portugal", the nav
(Marcas, Regiões, Como sabemos, Dados abertos), the PT/EN switch and the theme toggle.
Below 60rem it shows the wordmark, EN and a menu button that opens a panel with the menu
drop shadow. The footer opens with a calçada band, then sits on azulejo tint.

## Do's and Don'ts

### Do:
- **Do** take every colour, size, space and radius from a `--fep-*` token; the older alias names are gone.
- **Do** keep every text on a solid surface (plate, medallion, card). Calçada and tiles are background only.
- **Do** put a new dark value in both dark blocks of `tokens.css` (the media query and `[data-theme='dark']`), identical.
- **Do** mark "not yet" or "partial" with a dashed border, and trust with the cobalt stitch.
- **Do** keep touch targets at 44px or more, inputs at 16px or more, and the focus ring visible (3px cobalt, offset 2px).
- **Do** use basalt soft for secondary text. Basalt dim is only for outlines and unfilled euros.

### Don't:
- **Don't** add a second accent colour, or green/red for trust states.
- **Don't** set Gloock in bold, or use it for buttons, body or UI text.
- **Don't** put a small caps label directly above a heading as a kicker. Facts that would go there belong in the lede or a meta line.
- **Don't** give resting cards or panels a shadow.
- **Don't** use calçada as a page background or put text over it.
- **Don't** theme with a bare `prefers-color-scheme` query or a `<picture>` media source inside a component: it ignores the theme toggle. Swap art through tokens.
- **Don't** invert plates or logo grounds in dark mode.
