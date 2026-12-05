# ansh / case file

Personal site for Ansh Bohara, security researcher and bug-bounty hunter.
Bone paper, ink, one vermilion accent. Fraunces for display, Geist for text.
No boot screen, no terminal, no particles, no custom cursor.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build      # client + SSR + prerender -> ./dist
npm run preview
```

Deploys to Netlify from `main` (`netlify.toml`, publish `dist/`). Security
headers and the CSP are set there and were tested against the production
build. Any static host works. The build is self-contained apart from Google
Fonts.

## Content

Everything you edit lives in `src/data/content.js`.

- `identity`: name, role, location, availability
- `stats`: the four headline numbers. The bounty figure is an aggregate
  (`$5k+`), with no count of paid bounties.
- `findings`: 27 entries with `id` and `title` only. Impact details, targets,
  severities, statuses, and per-program outcomes are deliberately not in this
  repository; they stay in the private records.
- `current`: in-flight surfaces and platforms, with names withheld
- `disclosures`: the published public advisory (ID, package, title, link)
- `capabilities`: aggregate class counts for the technical bars
- `tools`, `platforms`, `method`, `about`
- `writeups`: date, title, link. Titles are stripped of bounty amounts.
- `social`

To add a finding, copy an entry and give it the next `id` and a title. Keep
impact details, targets, severities, statuses, and rewards out of this file.
The capability bars are aggregate counts; adjust them by hand if the mix
changes.

Public open-source advisories are named because they are published. Private
program results are not.

## Design system

`src/index.css` holds every token: paper and ink surfaces, one accent, the 4px spacing scale, the type scale, and the component
styles. Sharp edges, 1px rules, no shadows except the native focus ring.

The record is a titles-only index. The statement is the pinned scroll moment:
words fill as the section scrolls, then fall back to a static, fully lit
sentence on screens under 1024px and under `prefers-reduced-motion`. Section
heads, record titles, and the technical bars also reveal on first view. The
header hides on scroll down and returns on scroll up.

## Motion and effects

- A Canvas 2D halftone field behind the hero and the contact band. Dots grow
  near the pointer, and the loop pauses offscreen or when the tab is hidden.
- A fixed grain overlay, a lagging accent cursor ring, magnetic buttons, a
  scrolling class marquee, scroll reveals, and a subtle ledger tilt.
- A case-flow diagram in the Method section: three inputs, the record node,
  three outcomes, SVG connectors drawn on view, and a Play again button. It
  stacks vertically on mobile.
- The footer name is drawn as a halftone dot wordmark. The dots assemble when
  the footer enters and react to the pointer or a touch.
- On mobile, the halftone reacts to touch, taps leave a ripple, buttons get a
  press state, and the statement fills word by word.
- Everything is progressive: no new dependencies, no WebGL, no external
  assets. The page works without JavaScript. `prefers-reduced-motion` disables
  the cursor, marquee, magnetic, tilt, tap ripple, flow and footer assemble,
  and reveals, and draws the halftone as a static field.

## OG image

`scripts/og.html` is the 1200x630 share card. Render it with a headless
browser:

```bash
chromium --headless --screenshot=public/og.png --window-size=1200,630 \
  file://$PWD/scripts/og.html
```

The page's `og:url` and `og:image` are host-relative right now. Set the
absolute host in `index.html` after the first deploy, or link previews will
not resolve the image.

## Structure

```
index.html            meta, fonts, JSON-LD
src/
  data/content.js     the only content file
  index.css           design tokens and every component
  hooks.js            nav state + statement word fill
  lib.js              date formatting
  components/          Nav, Halftone, Cursor, Magnetic, Marquee, Flow,
                      FooterWordmark, TapRipple
  sections/           Hero, Record, Statement, Focus, Advisories,
                      Technical, Writing, Contact
public/               favicon.svg, og.png
scripts/og.html       share-card source
netlify.toml          CSP, headers, single-page fallback
```
