# Calgary UX design system

The shared look of Calgary UX: colours, type, spacing, tile styles, buttons and brand images. The [Calgary UX website](https://calgaryux.com) uses it, and so can posts, slides, posters and other marketing material.

Open the **gallery** to see everything on one page:

```bash
npm run gallery
```

Then visit <http://localhost:4400/gallery/>. (It needs an internet connection for the fonts.)

## What is in here

| Folder | What it holds |
|---|---|
| `tokens/` | `tokens.css` is the source for every colour, font, size, space, radius and motion value. `tokens.json` is generated from it for design tools. |
| `css/` | Plain CSS: `base.css` (reset, canvas, type, utilities) and `components.css` (buttons, tiles, Notebook, Tape, Post-it, polaroid, notch panel, callout, sticker). Import `css/index.css` to get all of it. |
| `assets/` | `brand/` (mark and white wordmark as SVG, mark as 512px PNG), `decor/` (tape, maple sticker, UX Camp logo), `icons/` (arrows, MIT licensed from Iconoir). |
| `gallery/` | A single page that shows every token and component. |
| `docs/` | [Colour contrast](docs/colour-contrast.md): the tested text and background pairings. |

## Use it

### In a website

```bash
npm install github:BerumenDesign/CalgaryUX-Desing-System#v0.1.0
```

```css
@import '@calgaryux/design-system/css/index.css';
```

Load the fonts too (see below). The CSS refers to its images with relative paths, so keep `assets/` beside `css/`. Update by changing the tag in `package.json` to the new release.

Without npm, copy the `css/`, `tokens/` and `assets/` folders into your project and link `css/index.css`.

### In Figma, slides or other design tools

Import `tokens/tokens.json` with a design-token plugin such as Tokens Studio or Variables Import. Every token has a `$value`, a `$type`, a note on where to use it, and the matching CSS name (`$css`). Responsive values (page margin, section gap, tile padding) are under `responsive`.

### In print and marketing material

- **Colours:** use the hex values in `tokens/tokens.json`. CMYK and Pantone values are not defined yet. Ask the printer for a proof on the aubergine, pink, yellow and blue before a large run.
- **Logos:** `assets/brand/calgary-ux-logo-white.svg` is the white wordmark for dark backgrounds, and `calgary-ux-mark.svg` is the mark. These are redrawn from the official wordmark paths. Use the original files from the organizers for print if you have them.
- **Decoration:** the orchid colour and the magenta-to-orange gradient are decoration only. Never put text on them.

## Fonts

Fonts are not bundled. All three are free and open source (SIL Open Font License).

| Role | Font | Get it |
|---|---|---|
| Titles | Geologica, weight 800 for headings | [Google Fonts](https://fonts.google.com/specimen/Geologica) or `@fontsource-variable/geologica` |
| Text | Inter | [Google Fonts](https://fonts.google.com/specimen/Inter) or `@fontsource-variable/inter` |
| Handwriting | Caveat, short labels only | [Google Fonts](https://fonts.google.com/specimen/Caveat) or `@fontsource-variable/caveat` |

## Rules that keep it accessible

- Text on the aubergine canvas is white, `--ink-soft` or `--accent-strong` (all 9:1 or better). Text on tiles is `--ink`.
- Do not put white text on orchid or the gradient.
- Buttons are at least 48px tall. Keep that for any button.
- Notebook tiles are for tiles that are not links. A tile with a link on the whole tile uses a flat fill.

## Change the design system

1. Edit `tokens/tokens.css` or the files in `css/`.
2. If you changed a token, run `npm run tokens` to update `tokens.json`.
3. Run `npm test`. It checks that `tokens.json` matches, that every file the CSS refers to exists, and that the CSS and docs have no em dashes.
4. Open the gallery and check the change by eye.
5. Open a pull request. When it is merged, tag a release (`v0.2.0`) so sites can choose when to update.

## Licence

No licence has been chosen yet, so all rights are reserved. The Calgary UX name, logo and the UX Camp logo belong to their organizers. `assets/icons` is Iconoir (MIT, see `assets/icons/LICENSE-iconoir`).
