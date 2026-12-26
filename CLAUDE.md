# Spindles United FC: website

Code for spindlesunited.com, the site of Spindles United FC (Upstate Premier League). GitHub Pages serves this repo and Squarespace loads it through a header code injection. Plain HTML, CSS and JavaScript: no build step, no framework.

**This repo is public.** Never commit staff or player contact details, form submissions, sheet links that aren't already here, or credentials. Private notes go in `CLAUDE.local.md`, which is gitignored.

Before any visual or copy work, read @docs/brand.md. `README.md` covers the data model and page details; its install-status table and changelog are partly out of date, so trust the code.

## Shipping changes
- A push to `main` is live on the club's site within a few minutes.
- More than one Claude session edits this repo. Run `git pull` before starting and again before pushing.
- Small fixes and data updates can go to `main`. Put redesigns, new looks and risky changes on a branch and show Jarron first.
- Stay within what was asked. A sitewide restyle pushed from another session had to be reverted.
- Check changes at phone and desktop widths. Preview with `python3 -m http.server`, then open `preview-<page>.html`.
- Tests: `for t in tests/*.cjs; do node "$t"; done`

## Where things live
| What | Where |
|---|---|
| Loader, home page behavior, short team names (`ABBR`), short hero titles (`SHORT`), hero videos (`HERO_VIDEOS`) | `spindles.js` |
| Page markup | `pages/*.html`, loaded into `<div data-su="name">` |
| Base styles and tokens | `site.css` |
| Current look, loaded over `site.css` | `unslop.css` |
| Schedule and roster | `club-pages.js`, `data/club.json` |
| Stats and player profiles | `record-book.js`, `data/record-book.json` |
| Live stats from the club Google Sheet | `sheet-archive.js` |
| Player awards | `data/accolades.json`, readable list in `docs/season-awards-audit.md` |
| News and article pages | `news.js`, `blog.js` |
| Contact and women's interest forms | `contact.js`, `women.js`; Apps Script source in `forms/` |
| Logos | SVGs in `assets/brand/`; PNG fallbacks in `assets/brand/png/` |
| Store | `store.js`, `store.css`, `store-api.js`; Squarespace cart styling in `native-commerce.*` |

Not in use: `header-v2.css` (only with `?header=new`) and `glass.css` (older look, only with `?unslop=0`). Don't build on them.

## Rules that are easy to miss
- `unslop.css` overrides `site.css`, often with `!important`. If a style change does nothing, look there.
- Scope every selector under a `.su-*` wrapper so Squarespace's own blocks aren't affected.
- A new kind of block needs its class added to `RV_SEL` in `spindles.js` to get the load-in motion. Keep motion off for reduced motion.
- `--su-lap` sets how far the first content row rises over a page's photo header (end of `site.css`). The women's page has none.
- Header, cart and News posts are native Squarespace. Posts can't be created from this repo.
- `/spindles-womens` is unlisted and unannounced. Don't link to it from other pages.
- Never invent stats, scorers, minutes or awards. Missing values stay unknown.
- In `data/accolades.json`, player names must match the record book exactly. Update the counts in `tests/accolades.test.cjs` when awards are added.
- Editing `forms/*.gs` changes nothing live until the script is redeployed in Google Apps Script.
