# Spindles United brand guide

Taken from the live site's code (`site.css`, `unslop.css`) and the club's own decisions. If this file and the code disagree, the code is what's live.

## Character
Proud, local, disciplined. Floodlit grass at dusk, red shirts, the matchday programme. Color comes from match photography and the scoreline; everything around them stays quiet.

## Logos
**Use the SVGs in `assets/brand/`.** They come straight from the club's Illustrator file. Don't use PNGs where an SVG works, and don't pull logos from Squarespace's media library.

| Mark | Color | Black | White |
|---|---|---|---|
| **Crest**: round, with club name and 2022. The primary logo | `crest.svg` | `crest-black.svg` | `crest-white.svg` |
| **Badge**: the shield with the head | `badge.svg` | `badge-black.svg` | `badge-white.svg` |
| **Shield** outline, empty | none | `shield-black.svg` | `shield-white.svg` |
| **Head** | `head.svg` (shaded), `head-red.svg` (flat) | `head-black.svg` | `head-white.svg` |
| **Icon**: head with SUFC | `icon-sufc.svg` | `icon-sufc-black.svg` | `icon-sufc-white.svg` |
| **Monogram**: SUFC letters | `monogram-sufc.svg` (red) | `monogram-sufc-black.svg` | `monogram-sufc-white.svg` |
| **Wordmark**, one line | `wordmark.svg` (red) | `wordmark-black.svg` | `wordmark-white.svg` |
| **Wordmark**, stacked | `wordmark-stacked.svg` (red) | `wordmark-stacked-black.svg` | `wordmark-stacked-white.svg` |

- `assets/brand/png/` has a transparent PNG of each, 1600px wide (wordmarks 2400px), only for tools that can't take SVG, such as email and some social or video apps.
- Two marks exist only as PNG: `png/crest-glow.png` (the crest with shadows and glow) and `png/wordmark-fc-white.png` ("Spindles United FC" on one line).
- Default to the full-color crest. The one-color versions are see-through, so use white on dark backgrounds and black on light.
- Where the crest's lettering is too small to read, use the badge.
- The crest's shield border is two greens split down the middle. That's the design, not a mistake.
- Don't redraw, recolor, stretch or approximate a logo. If a version is missing, ask.
- The site's pages and match data load the crest from `assets/brand/crest.svg`. The logo in the Squarespace header is set in Squarespace.

## Type
| Use | Font | Setting |
|---|---|---|
| Headings | Alverata Black | 900, line height about 1.02, tracking -0.01em |
| Subheadings | Alverata Black Italic | 900 italic |
| Body, labels, buttons | Arboria | buttons 700 |

- CSS: `var(--su-display)` and `var(--su-body)`.
- Both are Adobe Fonts, loaded on the site through Squarespace and a Typekit script. There are no font files here; don't add any.
- Font names in design apps: Alverata Black, Alverata Black Italic, Arboria Book, Arboria Medium, Arboria Bold (PostScript: `AlverataBl`, `AlverataBl-Italic`, `Arboria-Book`, `Arboria-Medium`, `Arboria-Bold`).
- For graphics or video made on a computer, activate them in Creative Cloud first: https://fonts.adobe.com/fonts/alverata and https://fonts.adobe.com/fonts/arboria. If they're missing, say so rather than quietly substituting another font.

## Color
| Name | Value | Use |
|---|---|---|
| Spindles red | `#ed2331` | Brand red, `--su-red` |
| Deep red | `#971419` | Dark end of the brand gradient |
| Interface red | `#d21f2b` (hover `#b91a25`) | Accents in the current look |
| Red button | `#d6414b` to `#ce1d29`, top to bottom | Primary buttons |
| Logo red | `#ed2331` | Same as Spindles red |
| Logo dark red | `#b81b21` | Shading, crest rings and lettering |
| Logo green | `#0c7d3f`, dark side `#106d38` | Shield border and the year in the crest. Not an interface color |
| Ink | `#171717` | Text on light |
| Secondary text | `#525252`, `#737373` | |
| Black | `#0d0d0e` | Dark sections |
| Coal | `#19191b` | Dark cards |
| Page | `#fafafa` | Light background |
| Card | `#ffffff`, raised `#f4f4f5` | |

Neutrals are true grays. No cream, beige, brown, taupe or gold. Green and red also mark results; yellow and red mark cards.

## Components
- Primary buttons are the red gradient; secondaries are a light or dark gradient. 12px corners, no drop shadow.
- Cards use 18px corners, small ones 12px, with hairline borders.
- One red for primary actions. Labels in sentence case.
- Scores sit in a dark box with tabular figures.
- Photo headers end on a clean edge, with no fade into white.
- Checkboxes are 20px rounded squares that fill red.

## Tried and turned down
- Red side markers on dropdown menu items: they look AI-made.
- The "uplny.com look" restyle: reverted.
- The red page header design (`header-v2.css`): the photo headers stayed.

## Wording
- The club **plays in Waterford, New York**. Not "based in Cohoes" or "represents Cohoes".
- It represents the area **where the Mohawk meets the Hudson**: Cohoes, Waterford, Troy and the communities around them.
- Cohoes belongs in the history: the club was founded there.
- Rallying line: "Up the Spins".
- News categories: Match Recaps for match reports, Club News for everything else.

## News posts
- The post title is the only large heading. Every section heading in the body is Heading 4, in title case.
- Every section has a photo, straight under its heading.
- Number roundups are a table, not a bullet list: a Code Block with `<table class="su-story-table">`.
- The featured image is a photo no other post or page already uses.

## Photos
- Real club photography only. The join page uses 2026 season photos.
- The women's page uses supporter and matchday scenes, not portraits of the men's players.
