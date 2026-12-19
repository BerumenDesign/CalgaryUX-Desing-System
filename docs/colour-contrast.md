# Colour contrast

Contrast ratios for the colour pairings in the design system (WCAG 2.2 AA needs 4.5:1 for body text and 3:1 for large text and interface parts). Ratios are measured with the hex values in `tokens/tokens.css`. The same figures are in the comments next to each token.

The page is aubergine (`#491B49`) with light text. The header is a floating cream pill (`#FFF6E0`) with dark text and a magenta call-to-action button. Content sits on flat, softly rounded tiles and cards (cream, yellow, pink, blue) with dark text, and featured tiles are plum (`#673268`). The tile fill cycles by position, so no meaning is carried by colour. Palette: `#CD187B`, `#A2237C`, `#673268`, `#491B49`, `#2B0F2C`. Every text and background pair:

| Pair | Ratio |
|---|---|
| Page: white on aubergine `#491B49` | 13.67:1 |
| Header: dark ink `#2B0F2C` on the cream pill `#FFF6E0` | 16.16:1 |
| Notch panels (page headers, hero, closing call to action): ink `#2B0F2C` on pink / yellow / blue / cream | 9.11:1 / 11.98:1 / 9.60:1 / 16.16:1; secondary text `#46304A` is 6.18:1 or better; the halftone dots fade out behind the text |
| Page: secondary text `#E3CFE3` on aubergine | 9.31:1 |
| Page: eyebrow labels `#F3C6E6` on aubergine | 9.13:1 |
| Tiles: text `#2B0F2C` on cream `#FFF6E0` / yellow `#F2D477` / pink `#FF9ECB` / blue `#9BC7DC` | 16.16:1 / 11.98:1 / 9.11:1 / 9.60:1 |
| Tiles: secondary text `#46304A` on cream / yellow / pink / blue | 10.95:1 / 8.52:1 / 6.18:1 / 7.09:1 |
| Tiles: eyebrow labels use `#2B0F2C` (uppercase, bold) on every fill | same as primary text |
| Dotted eyebrow pills and secondary buttons: `#F3C6E6` or white on the aubergine page | 9.13:1 / 13.67:1 |
| White on primary buttons and date badges `#CD187B` | 5.23:1 |
| White on button hover `#A2237C` | 6.85:1 |
| White on plum featured tiles and the selected About tab pill `#673268` (the pill is `#CD187B`: 5.23:1) | 9.41:1 |
| Secondary text `#D9C3D9` on plum featured tiles | 5.71:1 |
| Events band: white / text `#E6D2E6` on `#2B0F2C` | 17.4:1 / 12.2:1 |
| Footer pink panel: ink `#2B0F2C` on `#FF9ECB` | 9.11:1 |
| Footer link panel: ink `#2B0F2C` / soft `#46304A` on cream `#FFF6E0` | 16.16:1 / 10.95:1 |
| Footer social pills: white on accent `#CD187B` | 5.23:1 |
| Footer land panel: white / text `#F0E2F0` on plum `#673268` | 9.41:1 / 7.54:1 |
| White on disabled button `#6e6e73` | 5.07:1 |
| Form error `#c4001a` on white | 6.25:1 |
| Form borders `#86868b` on white (non-text, 3:1 needed) | 3.62:1 |
| Chart bars `#A2237C` on white or tile grey (non-text) | above 6.2:1 |

Decoration only, never behind text: orchid `#D270BC` (white on it is 3.10:1) and the magenta-to-orange gradient (white on the orange end is 3.66:1).

Ratios computed with the WCAG 2 relative-luminance formula. Colour is never the only signal: errors also carry a "!" marker and text, cancelled events say "Cancelled".

