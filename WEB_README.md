# Settle: plain HTML and CSS versions of the design directions

Each direction has a `web/` folder with standalone pages that render in any browser, with no Claude viewer needed.
The original Claude Design canvas files (`*.dc.html`, `canvas.json`) are untouched.

| Direction | Open this |
|---|---|
| A · Luminous Dawn | `A-luminous-dawn/web/index.html` |
| B · Moonlit Sanctuary | `B-moonlit-sanctuary/web/index.html` |
| C · Botanical Stillness | `C-botanical-stillness/web/index.html` |

## How to open

- Double-click an `index.html` (works straight from disk; all links are relative), or
- serve the repo and browse: `python3 -m http.server 8000`, then visit `http://localhost:8000/A-luminous-dawn/web/`.
- GitHub Pages: enable Pages for this repo (branch `main`, folder `/`). The pages are then at
  `https://<user>.github.io/claude.settle/A-luminous-dawn/web/` (and the same for B and C).

Only external dependency: the Google Fonts `<link>` in each page (Cormorant Garamond, Figtree, Noto Arabic faces). Without a connection the pages fall back to system fonts.

## Layout of each `web/` folder

- `index.html`: gallery of all screens for that direction.
- one `.html` per board: `home`, `mobile`, `breathe`, `guide`, `onboarding`, `library`, `learn`, `growth`, `circles`, `experts`, `settings`, `companion`, `night`, `safety`, `direction`, `home-ar` and `mobile-ar` (Arabic, right to left), plus `fallback` in A and C. (A and B have a mobile Arabic page; C has only the desktop Arabic home.)
- `css/<direction>.css`: shared stylesheet (theme variables plus every rule common to most screens); `css/<screen>.css`: rules that belong to that screen only; `css/gallery.css` for the index.
- `js/settle.js`: small shared script; `js/<screen>-states.js`: optional per-screen data for the interactive screens.

Mobile boards are 390 x 844 designs. On a wide browser window they are shown as a centred phone-sized column; on a phone they fill the screen.

## What is static and what is interactive

The pages are faithful renders of each board as it appears on the canvas (including its placeholders and bracketed notes). Everything works without JavaScript; with it:

Interactive
- Appearance settings (Settings and Direction pages): colour presets, text size and reduce motion, applied through CSS variables and remembered in `localStorage` across pages.
- Chips, switches, radio groups and tabs toggle their pressed/checked state.
- Breathe: A and C start, pause, resume and end, with a countdown and the 3/5/10 minute choice; B pauses, resumes, stops and restarts.
- Companion: A and C answer starter chips and typed messages with the same keyword-based sample replies as the design; B switches between Listen, Reflect, Practise, Learn and Plan and shows the reply card for each starter.

Static (render of the board's default state only)
- Onboarding steps, Guide and memory consent flows, Settings text fields and the language switcher, booking and library filters, the custom accent colour picker, Night mode and Safety interactions. The language chips do not translate the page; the Arabic pages are separate boards.
- Panels that were opened by script on the canvas (for example Companion's "Change my approach" sheet in B) appear exactly as the board rendered them.

Generated from the canvas render, so the HTML is machine-produced markup: class names and inline styles come from the design files.
