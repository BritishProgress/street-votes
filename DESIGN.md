# Centre for British Progress — Microsite Design System

Distilled from britishprogress.org. This is the reference for building sites that read as unambiguously CBP: same typographic voice, same palette, same blueprint‑grid visual language.

---

## 1. Brand basics

- **Organisation name:** Centre for British Progress (spell out in full). Avoid "CBP" on first use. X handle: `@BritishProgress`.
- **Tone of the design:** Technical / architectural / "blueprint". Engineering drawings, pencil‑line illustrations, tight grids, generous beige paper. Understated, confident, not busy.
- **The three visual motifs you will use constantly:**
  1. A beige **engineering grid** made of hairline cells.
  2. **Plus (+) crosses** in teal or light blue, dropped onto grid intersections.
  3. **Blueprint / line‑drawing illustrations** — wind turbines, buildings, planes, passport gates — rendered white‑on‑green or black‑on‑beige.

---

## 2. Colour system

All values taken from the live stylesheet (brand colours annotated).

### 2.1 Primary surfaces

| Token              | Hex       | Notes                                                             |
| ------------------ | --------- | ----------------------------------------------------------------- |
| `paper`            | `#FFFBEA` | **Main page background (beige).** Use this everywhere by default. |
| `paper-alt`        | `#FFFDF4` | Slightly lighter card background on hover / highlight.            |
| `paper-cream`      | `#F9F1D8` | Button / input fill ("cream on dark"). Brand `#FDF9E9` is close.  |
| `paper-border`     | `#F3EED8` | Hairline borders for grid cells and cards. **Critical token.**    |
| `paper-border-alt` | `#EBE2CC` | Secondary hairline (used on some SVG edges).                      |

### 2.2 Ink (text / strokes)

| Token         | Hex       | Notes                                                       |
| ------------- | --------- | ----------------------------------------------------------- |
| `ink`         | `#293131` | Charcoal — logo, body text on beige, footer bg. Brand C.    |
| `ink-muted`   | `#4E6464` | Body paragraphs inside cards, secondary text.               |
| `ink-soft`    | `#6A9393` | Tag labels, cross markers, inline meta.                     |
| `ink-border`  | `#8EB2B2` | Pill / tag borders. Always paired with `ink-soft` text.     |

### 2.3 Greens (primary accent — "British progress green")

| Token          | Hex       | Notes                                                     |
| -------------- | --------- | --------------------------------------------------------- |
| `green-dark`   | `#0A4938` | Brand Dark Green. Hero bg, buttons, contact band.         |
| `green-darker` | `#07140A` | Button hover.                                             |
| `green-mid`    | `#3A8D5D` | Accent/border green. Card outlines on dark backgrounds, grid lines. |
| `green-hover`  | `#226B4B` | Secondary hover state.                                    |
| `green-neon`   | `#81F494` | Brand Bright Green. Use sparingly — for callout dots/highlights only. |

### 2.4 Blues (UK Day One / secondary theme)

| Token       | Hex       | Notes                                                                 |
| ----------- | --------- | --------------------------------------------------------------------- |
| `blue-dark` | `#083D77` | Brand Dark Blue. UK Day One section background.                       |
| `blue-mid`  | `#298EF9` | Link / interactive accent (rare).                                     |
| `blue-soft` | `#80B7F4` | Brand Light Blue. Decorative crosses on blue backgrounds.             |
| `blue-xsoft`| `#9CC4FA` | Cross marker stroke on navy sections.                                 |

### 2.5 Warm accents (use very sparingly)

| Token       | Hex       | Notes                                                           |
| ----------- | --------- | --------------------------------------------------------------- |
| `orange`    | `#FE9F1C` | **Link underline, focus, selection.** Never as a large fill.    |
| `red-light` | `#FAC2C2` | Data / chart accent.                                            |
| `red-deep`  | `#B3063E` | Error / alert; also OK as a chart accent.                       |

### 2.6 Colour rules

- Default page: `paper` (#FFFBEA) with `ink` (#293131) text.
- Hero / feature panels: invert to `green-dark` or `blue-dark` with `paper-alt` text.
- **Links are never coloured.** Text colour stays the same; only the underline uses `orange` (`text-decoration-color: #FE9F1C`, `text-underline-offset: 2px`, `text-decoration-thickness: 1px`). On hover in nav, add `border-bottom: 1px solid #FF9F1C`.
- `::selection { background-color: #FE9F1C; }` — keep this, it is part of the brand.
- Do **not** introduce new primary colours. Extra hues come from the reds / neon green within the defined palette.

---

## 3. Typography

### 3.1 Families

```css
--font-sans: "Inter", Arial, "Helvetica Neue", Helvetica, sans-serif;      /* body, headings */
--font-display: "Inter Tight", sans-serif;                                  /* logo only */
--font-serif: "Merriweather", Georgia, serif;                               /* long-form editorial body (Merriweather Light, per brand) */
--font-mono: "Roboto Mono", ui-monospace, monospace;                        /* stats, tabular numerals, code */
```

Load from Google Fonts:

- Inter: weights 300, 400, 500, 600, 700 (plus 200 for display)
- Inter Tight: weight 550 (optical sizing auto) — used ONLY for the wordmark
- Merriweather: weight 300 (Light) for long-form
- Roboto Mono: weight 400 for numerals and small metadata

Use `font-stretch: 120%` on the main hero title to match the "wide Inter" look.

### 3.2 Base

```css
html  { font-size: 18px; line-height: 32px; background: #FFFBEA; -webkit-font-smoothing: antialiased; }
body  { font-family: var(--font-sans); color: #293131; margin: 0; }

@media (max-width: 1024px) {
  body { font-size: 15px; line-height: 24px; }
}
```

### 3.3 Type scale

CBP heavily uses `clamp()` to keep type fluid. Copy these directly.

| Use                       | Example                  | Size                                       | Weight | LH   | Letter-spacing | Colour     |
| ------------------------- | ------------------------ | ------------------------------------------ | ------ | ---- | -------------- | ---------- |
| Display / hero title      | "Shaping an era…"        | `clamp(2.375rem, 1.7714rem + 2.4762vw, 4rem)` | 200    | 125% | -2%            | `#FFFDF4` on green |
| Logo wordmark             | "Centre for British Progress" | `clamp(1rem, .8143rem + .7619vw, 1.5rem)` | 550    | 1    | normal         | `#293131`  |
| H1 (generic)              | Page titles              | 64/70, 42/42 @1024, 38/38 @768, 32/32 @400 | 700    | —    | —              | `#293131`  |
| Section eyebrow ("Spotlight Research") | —            | `clamp(1rem, .8rem + 1vw, 1.625rem)`       | 300    | 100% | normal         | `#0A4938`  |
| Large card h3             | "The next big lever…"    | `clamp(1.375rem, 1.2357rem + .5714vw, 1.75rem)` | 300 | 120% | 0             | `#4E6464`  |
| Card h3                   | Research titles          | `clamp(.75rem, .6107rem + .5714vw, 1.125rem)` | 300  | 120% | 0             | `#4E6464`  |
| Small sub-title           | Collapsible headings     | `clamp(.875rem, .7821rem + .381vw, 1.125rem)` | 300  | 120% | 0             | `#293131`  |
| Body / long-form          | Paragraphs               | 18/32 (15/24 ≤1024)                        | 400    | 32px | normal         | `#293131`  |
| Meta (date / author)      | "25 Apr 2026 · Anna…"    | 14px                                       | 300    | 120% | 2%             | `#4E6464`  |
| Content-type badge        | "BRIEFING"               | `clamp(.5rem, .4071rem + .381vw, .75rem)`  | 300    | 1    | 10%            | `#6A9393`  |
| Tag pill                  | "ENERGY"                 | `clamp(.5rem, .4071rem + .381vw, .75rem)`  | 300    | 1    | 5%             | `#6A9393`  |
| Contact heading           | "RESEARCH UPDATES"       | `clamp(.5rem, .3607rem + .5714vw, .875rem)`| 700    | 105% | 3%             | `#0A4938`  |
| Button label              | "SUBSCRIBE"              | 14px (`clamp(.5625rem, …, .875rem)`)       | 600–700| 100% | 5%             | `#F9F1D8`  |
| Footer                    | "© 2026 CENTRE FOR…"     | `clamp(.5rem, .4071rem + .381vw, .75rem)`  | 300    | 120% | 10%            | `#FFFBEA` on `#293131` |

### 3.4 Headings — style rules

- **Weight defaults low.** 300 is the workhorse for display and card titles. 200 for the main hero. 700 only for nav-like UPPERCASE micro-labels (buttons, contact headings, footer).
- Uppercase + large letter-spacing (3%–10%) is the signature treatment for all micro labels — tags, badges, buttons, contact headings, footer.
- Never uppercase body paragraphs or main h1/h2.
- Never use italics.
- `font-weight: 200` paired with `font-stretch: 120%` and `letter-spacing: -2%` reproduces the "wide, thin, confident" display look.

### 3.5 Links

```css
a {
  color: currentColor;              /* text colour stays */
  text-decoration-color: #FE9F1C;   /* orange underline */
  text-underline-offset: 2px;
  text-decoration-thickness: 1px;
}
a:focus  { opacity: .8; outline: none; }
a:active { opacity: .7; outline: none; }
::selection { background-color: #FE9F1C; }
```

Nav links have **no underline**; the hover state is a 1px orange `border-bottom`.

---

## 4. Layout & grid

The whole site is built on a shared column grid. Use the same variables.

```css
:root {
  --column-quantity: 54;
  --mobile-column-quantity: 24;
  --grid-rows-quantity: 2;           /* set per section */
  --column-width: calc(100vw / var(--column-quantity));
}
@media (max-width: 768px) {
  :root { --column-width: calc(100vw / var(--mobile-column-quantity)); }
}
```

### 4.1 Page width & gutters

- Full-bleed; no max-width wrapper on hero/contact/UK Day One bands.
- Inner content padded in column units, e.g. `padding: 0 calc(var(--column-width) * 3);` for major sections.
- Header padding: `26.5px 45px` on desktop (`14px` on mobile, `height: 50px`).
- Footer padding: `29px calc(var(--column-width) * 2)`.

### 4.2 The blueprint grid (the defining visual)

Every content band is visually sitting on a ruled grid of hairline cells.

```css
.research-grid,
.research-grid-overlay,
.contact-grid,
.overview-grid {
  display: grid;
  grid-template-columns: repeat(var(--column-quantity), minmax(0, 1fr));
  grid-template-rows: repeat(var(--grid-rows-quantity), minmax(0, 1fr));
  border: .5px solid #F3EED8;
}
.grid-cell {
  border: .5px solid #F3EED8;       /* that's the whole look */
  min-height: var(--grid-cell-height);
  min-width:  var(--grid-cell-width);
}
```

On green/navy sections, swap the border to `#3A8D5D` (green) or keep `#F3EED8` depending on mood.

### 4.3 Plus-cross markers

The `+` symbols sitting at intersections are absolutely positioned SVG backgrounds, sized to ~110% of a cell and translated -51%/-53% so they centre on the line crossings.

```css
.basic-cross {
  position: absolute;
  width:  calc(var(--column-width) * 1.1);
  height: calc(var(--column-width) * 1.1);
  transform: translate(calc(var(--column-width) * -.51), calc(var(--column-width) * -.53));
  background: no-repeat center / 100% 100%
    url("data:image/svg+xml,%3Csvg viewBox='0 0 25 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 25.89V.89M0 12.89L25 12.89' stroke='%236A9393' stroke-width='2'/%3E%3C/svg%3E");
}
.blue-cross {                        /* for navy sections */
  background-image:
    url("data:image/svg+xml,%3Csvg viewBox='0 0 26 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12.5 25.64V.64M.5 12.64L25.5 12.64' stroke='%239CC4FA' stroke-width='2'/%3E%3C/svg%3E");
}
```

Place crosses at the four outer corners of a section and at the internal sub-grid corners (e.g. top-left, top-right, and one mid-row). Never use more than a handful per band — they are punctuation, not texture.

### 4.4 Grid lines (hero)

Inside the hero we draw extra long green lines that fade to transparent — like construction lines on a drawing.

```css
.grid-line                { position: absolute; background-color: #3A8D5D; z-index: 1; opacity: .8; }
.grid-line.horizontal     { width: 50%; height: 2px; top: calc(var(--row-index) * (100% / 33)); right: 100%;
                            background: linear-gradient(90deg, #3A8D5D, #3A8D5D 80%, transparent); }
.grid-line.vertical       { opacity: var(--line-opacity); /* individual vertical rulers */ }
```

---

## 5. Components

### 5.1 Header / nav

- Sticky (`position: sticky; top: 0; z-index: 500`), height 80px, bg `#FFFBEA`, border-bottom `1px solid #293131`.
- Layout: `display: flex; justify-content: space-between; align-items: center; padding: 26.5px 45px;`.
- Logo on left: 40×40 SVG wordmark-glyph (see §7) + `<h1>Centre for British Progress</h1>` in Inter Tight 550, 18px gap.
- Right side: `<ul>` of links in Inter 300, 16px, colour `#0A4938`, gap 25px. Hover = 1px orange bottom border. Final item is a Search link that expands to reveal a slim input.
- Mobile: shrink header to 50px, hide desktop nav, show a 15×15 three-line burger (`.burger-menu div { width:15px; height:1px; background:#0A4938; }`).

### 5.2 Hero

```
┌──────────────────────────────────────────────────────────┐
│  [small image-card floating over grid] +                 │
│                                                          │
│                          ╔══════ blueprint illustration ═╗│
│                          ║                               ║│
│  +                       ║        (inverted, mix-blend:  ║│
│  ┌─ text-card ────────┐  ║         color-dodge)          ║│
│  │ Shaping an era of  │  ║                               ║│
│  │ British progress   │  ╚═══════════════════════════════╝│
│  └────────────────────┘                                   │
└──────────────────────────────────────────────────────────┘
```

- `section.hero`: `position: relative; aspect-ratio: 60/33; background: #0A4938;`.
- `.hero-grid-layer`: `position: absolute; inset: 0; display: grid; grid-template-columns: repeat(60, 1fr); grid-template-rows: repeat(33, 1fr);`.
- `.hero-half-bc`: a 50%-wide right column in the same green, layered on top to hide the right half of the grid — creates the "blueprint on the left, solid on the right" split.
- `.main-background-image img`: a line-drawing PNG/WebP, `object-fit: contain; filter: invert(1) brightness(.8); mix-blend-mode: color-dodge;` so it glows as neon-green lines.
- `.image-card`: small cream frame with a 2px solid `#3A8D5D` border, holds a secondary illustration. `z-index: 10`. Positioned inside the grid at columns 18–28, rows 4–12.
- `.text-card`: `border: 2px solid #3A8D5D; background: #0A4938; z-index: 10;` — holds `.main-title`. Position at columns 3–28, rows 22–29.
- `.main-title`: see type scale. Animates in from opacity 0.
- `.cross-hero-image` / `.cross-hero-text`: two over-sized SVG crosses (stroke `rgba(248,240,212,.7)`) placed at the top-left of the image-card and text-card, giving an "architectural drawing annotation" feel.

Mobile hero (≤768px): height 525px, aspect-ratio 24/33, hide the image-card and right half; keep the text-card and a single cross.

### 5.3 Research / card grid

The body of the home page and `/research`.

- Wrapped in a 54-column grid bleed band.
- Each card (`.research-card`) is a beige panel sitting inside the grid:
  ```css
  .research-card {
    background: #FFFBEA;
    border: .5px solid #F3EED8;
    padding: 15px;
    display: flex; flex-direction: column;
    cursor: pointer;
    transition: background-color .2s ease-in-out;
  }
  .research-card:hover,
  .research-card.highlighted-card:hover,
  .research-card.large-card:hover { background: #FFFFFF; }
  .research-card.highlighted-card { background: #FFFDF4; }
  ```
- Content order inside a card:
  1. **Content-type badge** — `.research-content-type`: 1px solid `#8EB2B2`, text `#6A9393`, uppercase, letter-spacing 10%, small (`.5rem`–`.75rem` clamp).
  2. Optional illustration (engraved black-on-beige line art; see §6.1). Applied styles: `mix-blend-mode: color-dodge` on green bg, or plain on beige.
  3. `<h3>` title — weight 300, line-height 120%.
  4. Short description (`-webkit-line-clamp: 3–8`).
  5. `.research-bottom`: author avatar + name + date (14px / 300 / 2% letter-spacing) on the left, tag pill(s) on the right.
  6. Tag pill (`.research-tags`): 1px solid `#8EB2B2`, uppercase, tiny.
- Card sizes: "large-card" spans ~half the row and carries a bigger title (clamp up to 1.75rem) and a 50% image. Standard card is ~1/4 of the row with a contained thumbnail (max-height 240px).
- Four decorative `+` crosses pinned to the four outer corners of the grid band (see §4.3).
- No rounded corners anywhere. No shadows.

### 5.4 Overview / "Who we are" strip

- Full-bleed band on `paper`, bordered top & bottom by `.5px #F3EED8`.
- Single large card with a 300-weight heading and a paragraph that reads like an abstract.
- Often followed by a **section-divider**: a 2-row tall beige band whose only content is four `+` crosses at the corners — purely a visual pause.

### 5.5 UK Day One band

- `section.ukdayone { background: #083D77; }` — full-bleed navy.
- 54-col grid inside with 20 rows.
- Left column: a big **D-shape SVG** decorative motif (`.d-shape-img`) — white line drawing of the letter "D" hanging off the left edge.
- Right column: `.ukdayone-description` — `<h2>` clamp(1rem, .6286rem + 1.5238vw, 2rem) weight 200 and a paragraph. Use Merriweather Light here if you want the editorial feel (brand allows).
- Cross markers use the blue-cross variant (`#9CC4FA`).
- Content logo (`.ukdayone-content-logo`): small glyph + "UK Day One" text, paper colour.

### 5.6 Contact / newsletter band

- `section.contact-section { background: #0A4938; color: #FFFFFF; }` — full-bleed dark green.
- Two-column grid: left = newsletter card (`#FFFBEA` bg, dark-green heading), right = contact card (`#0A4938` bg with green-mid `#3A8D5D` hairline border).
- Newsletter heading: `.contact-heading` — **700, uppercase, 3% letter-spacing, colour `#0A4938`**.
- Substack/email input: unstyled text-field, underline only, 14.9px Inter 200, colour `#293131`.
- Submit button: `.main-button` / `.submit-button` — see §5.7.
- Cross markers use green-mid on this band.

### 5.7 Buttons

Primary (the only button pattern you need):

```css
.main-button {
  display: inline-flex; align-items: center;
  height: 30px;                   /* 40-44px on large CTAs */
  padding: 0 25px;
  background: #0A4938;
  color: #F9F1D8;
  border: 1px solid transparent;  /* no rounded corners */
  font-family: var(--font-sans);
  font-size: clamp(.5625rem, .4464rem + .4762vw, .875rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 5%;
  line-height: 1;
  cursor: pointer;
  transition: background-color .2s ease-in-out;
}
.main-button:hover { background: #07140A; }
a.main-button      { padding: 10px 25px; text-decoration: none; align-self: center; }
```

On green/navy backgrounds, optionally flip to the outlined variant:

```css
.main-button.outline {
  background: transparent;
  color: #F9F1D8;
  border: 1px solid #3A8D5D;
}
.main-button.outline:hover { background: #07140A; }
```

### 5.8 Pills & badges

```css
.pill {
  display: inline-flex; align-items: center;
  padding: 6px 10px;
  border: 1px solid #8EB2B2;
  color: #6A9393;
  font-size: clamp(.5rem, .4071rem + .381vw, .75rem);
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 10%;               /* 5% for tag variant */
}
```

### 5.9 Forms

- `input[type="email"|"text"]`: no border-radius, no box-shadow. Usually a bare underline `border-bottom: 1px solid #293131` on beige bg. Font Inter 200 14.9px.
- Labels use the `.contact-heading` micro-type treatment.

### 5.10 Footer

```css
footer {
  display: flex; justify-content: space-between; align-items: center;
  background: #293131;
  color: #FFFBEA;
  padding: 29px calc(var(--column-width) * 2);
  font-size: clamp(.5rem, .4071rem + .381vw, .75rem);
  font-weight: 300;
  line-height: 120%;
  letter-spacing: 10%;
  text-transform: uppercase;
  max-height: 80px;
}
.footer-right { display: flex; align-items: center; gap: 92px; }
```

Mobile: `flex-direction: column; gap: 16px; text-align: center; padding: 20px 16px;`.

---

## 6. Imagery & illustration

### 6.1 Two illustration styles — use only these

1. **Engraving / etched line-art (on beige).** Black or very dark-green 1-pixel strokes on `#FFFBEA`. Looks like a Victorian encyclopaedia plate. Used inside research cards. Apply `mix-blend-mode: color-dodge` if it ever sits on a green panel.
2. **Blueprint line-drawing (on dark green / navy).** White/green lines on `#0A4938` or `#083D77`, often with `filter: invert(1) brightness(.8); mix-blend-mode: color-dodge;` so the drawing reads as faint neon on the ruled grid.

Do **not** use photographs in hero or research cards. Photographs are acceptable only for team/person portraits, square crop, 1px `#F3EED8` border, no rounded corners.

### 6.2 Generation prompt (for AI illustration)

> Blueprint-style black and white line drawing, technical drafting aesthetic, clean 1px strokes, no fills, centred subject, white background, engineering annotations optional.

### 6.3 SVG decorations

- `basic-cross` and `blue-cross` (see §4.3).
- `cross-hero-image` / `cross-hero-text`: oversized crosses with semi-transparent cream strokes.
- `d-shape-img`: decorative "D" outline for UK Day One.
- Wordmark star (§7) — scale freely.
- Small 13×12 `X` icon and 19×18 magnifier — both stroke `#0A4938`, 1px. Keep these dimensions; do not import Material/Lucide.

### 6.4 Photography

Team portraits only. Square crop, soft light, neutral background. Placed inside a cell-bordered card on `paper` with padding 25px.

---

## 7. Logo

SVG wordmark star (used at 40×40 in the header, next to the "Centre for British Progress" text):

```html
<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd"
    d="M86.3961 120.713L79.1208 113.371L91.5521 101.037L101.573 104.516L86.4431 120.717L99.4969 199.66L114.45 114.452L199.676 99.487L114.44 85.3721L113.384 79.3576L113.344 79.0837L113.337 79.0911L99.5039 0.3125L85.4118 85.4109L0.328125 99.4801L79.1342 113.309L15.6108 176.861L28.5154 178.639L86.3961 120.713ZM183.277 23.7559L130.672 76.4024L122.954 69.4697L171.414 20.9881L183.277 23.7559Z"
    fill="#283131"/>
</svg>
```

Colour variants:

- On beige → fill `#293131`.
- On dark-green → fill `#FFFBEA` or `#F9F1D8`.
- Never distort, never place on a photographic background, never add a drop-shadow.

---

## 8. Motion

Keep motion subtle — this is a think tank, not an ad.

- Cards: `transition: background-color .2s ease-in-out` on hover.
- Links / nav items: `transition: opacity .3s ease-in-out; border-bottom .15s ease`.
- Hero main-title: fade in from `opacity: 0` over ~0.5s.
- Images: `transition: opacity .5s ease-in-out`.
- No parallax. No page transitions.
- Respect `@media (prefers-reduced-motion: reduce)` by disabling fades.

---

## 9. Breakpoints

```css
@media (max-width: 1702px) { /* shrink card copy */ }
@media (max-width: 1480px) { /* shrink descriptions */ }
@media (max-width: 1302px) { /* card internal layout compacts */ }
@media (max-width: 1150px) { /* overview titles shrink */ }
@media (max-width: 1024px) { /* body 15/24, h1 42/42, logo 17px */ }
@media (max-width: 990px)  { /* footer gap collapses */ }
@media (max-width: 768px)  { /* MOBILE — switch to 24-col, 50px header, stacked nav, hero 525px */ }
@media (max-width: 640px)  { /* consent modal, item-newsletter single col */ }
@media (max-width: 490px)  { /* header auto-height */ }
@media (max-width: 400px)  { /* h1 32/32 */ }
```

At ≤768 always:

- Swap `--column-quantity` from 54 to 24.
- Hide `.image-card`, `.cross-hero-image`, `.hero-half-bc`.
- Stack the hero with the illustration peeking from the right 40%.
- Replace desktop nav with a burger-menu overlay (`bg: #FFFDF4; padding: 12px;`).
- Contact/newsletter cards move to a single column.

---

## 10. Starter CSS token file

Drop this at the top of a new site to inherit the whole look:

```css
:root {
  /* surfaces */
  --paper:            #FFFBEA;
  --paper-alt:        #FFFDF4;
  --paper-cream:      #F9F1D8;
  --paper-border:     #F3EED8;
  --paper-border-alt: #EBE2CC;

  /* ink */
  --ink:         #293131;
  --ink-muted:   #4E6464;
  --ink-soft:    #6A9393;
  --ink-border:  #8EB2B2;

  /* green */
  --green-dark:   #0A4938;
  --green-darker: #07140A;
  --green-mid:    #3A8D5D;
  --green-hover:  #226B4B;
  --green-neon:   #81F494;

  /* blue */
  --blue-dark:  #083D77;
  --blue-mid:   #298EF9;
  --blue-soft:  #80B7F4;
  --blue-xsoft: #9CC4FA;

  /* warm */
  --orange:    #FE9F1C;
  --red-light: #FAC2C2;
  --red-deep:  #B3063E;

  /* type */
  --font-sans:    "Inter", Arial, "Helvetica Neue", Helvetica, sans-serif;
  --font-display: "Inter Tight", sans-serif;
  --font-serif:   "Merriweather", Georgia, serif;
  --font-mono:    "Roboto Mono", ui-monospace, monospace;

  /* grid */
  --column-quantity: 54;
  --mobile-column-quantity: 24;
  --column-width: calc(100vw / var(--column-quantity));
}
@media (max-width: 768px) {
  :root { --column-width: calc(100vw / var(--mobile-column-quantity)); }
}

* { box-sizing: border-box; }
html { font-size: 18px; line-height: 32px; background: var(--paper); -webkit-font-smoothing: antialiased; }
body { margin: 0; font-family: var(--font-sans); color: var(--ink); }
@media (max-width: 1024px) { body { font-size: 15px; line-height: 24px; } }

a { color: currentColor; text-decoration-color: var(--orange); text-underline-offset: 2px; text-decoration-thickness: 1px; }
a:focus  { opacity: .8; outline: none; }
a:active { opacity: .7; outline: none; }
::selection { background: var(--orange); }
```

---

## 11. Do / don't checklist

Do:

- Sit everything on the 54-col grid with hairline `#F3EED8` cells.
- Drop `+` crosses at outer corners of each content band.
- Keep corners sharp (border-radius: 0 everywhere).
- Use weight 200–300 for display & headings; 600–700 only for small uppercase labels.
- Underline links in orange, never colour their text.
- Prefer two illustration styles: engraved on beige, blueprint on dark.

Don't:

- Rounded corners. Drop shadows. Gradients (except the hero grid-line fade and a near-flat `linear-gradient(69deg, rgb(255 251 234/0) 80%, #54545408 120%)` atop the hero).
- Photographs in the hero or research cards.
- Multi-colour headings. Heading-level font-weight 400 body weight.
- `text-transform: uppercase` on body paragraphs.
- A second sans-serif. Inter + Inter Tight (+ Merriweather for long-form) is the whole stack.
- Introducing new brand colours beyond the palette above.

---

## 12. Quick sanity-check recipe for a new CBP microsite

1. Set `html { background: #FFFBEA }` and `body { font-family: Inter; font-size: 18px; line-height: 32px; color: #293131 }`.
2. Drop in the sticky 80px header with the wordmark SVG and Inter Tight 550 title.
3. Build a hero as a dark-green panel with a 60×33 absolute grid, a blueprint illustration with `filter: invert(1) brightness(.8); mix-blend-mode: color-dodge;`, and a text-card bordered `2px solid #3A8D5D`.
4. Section-divide with a beige strip that only contains `+` crosses at the four corners.
5. Put content cards inside a 54-col grid bordered by `.5px solid #F3EED8`, corners pinned by `+` crosses.
6. Close with the dark-green contact band + charcoal uppercase footer.

If all six feel right, the page will read as unmistakably CBP.
