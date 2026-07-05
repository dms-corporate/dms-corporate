# DMS Limited

The official (unregistered) corporate website of **DMS Limited** — a diversified
professional services group operating across Legal, Site & Land Survey,
Engineering, and Design, with a flagship Mental Spa retreat division based in
Denia, Spain. Five founding partners. Zero external hires. Zero revenue.

This is a static, no-build website: plain HTML, CSS, and a sprinkle of JS. No
framework, no package manager, no compile step. Open a file, it's the site.

## Structure

```
.
├── index.html                 Homepage — mission statement, divisions, stats
├── leadership.html             Executive Leadership Team bios
├── services.html                Service lines (Legal, Survey, Engineering, Design, Mental Spa)
├── investor-relations.html      Share price chart, earnings call, risk factors, dividend policy
├── press.html                  Press releases / newsroom
├── careers.html                 "Not hiring" job listings + culture & benefits
├── contact.html                  Registered office + WhatsApp-as-comms-channel
├── css/style.css                 Shared styling (navy/gold corporate theme)
├── js/main.js                    Buzzword generator + shared interactivity
└── images/                       Static assets (currently empty)
```

Every page is self-contained HTML with its own `<head>`, ticker banner, nav,
and footer — there's no templating layer, so shared elements (nav links,
ticker items, footer) are duplicated across files. When editing something
site-wide (e.g. a new ticker item), update it in all seven `.html` files.

## Running locally

No build step. Either:

- Open any `.html` file directly in a browser, or
- Serve the folder so relative paths behave identically to production:
  ```bash
  npx serve .
  # or
  python -m http.server 8000
  ```

## Editing content

- **Ticker banner** — each page has a `.ticker__track` with duplicated
  `<span>` items (duplicated once for the seamless CSS marquee loop). Add new
  lines to *both* copies, in every page's ticker, to keep them consistent.
- **Leadership bios** — `leadership.html`, one `.exec` card per person.
- **Buzzword generator** — `js/main.js`, the `BUZZ_SUBJECTS` / `BUZZ_MIDDLES`
  / `BUZZ_OBJECTS` arrays feed the button on the homepage.
- **Charts** — the share price and procurement charts on
  `investor-relations.html` are hand-authored inline SVG (no charting
  library).

## Tech stack

- Vanilla HTML5 / CSS3 / JS (no framework, no dependencies)
- Google Fonts: Playfair Display (headings), Inter (body)
- Color system: navy `#0b1f3a`, gold `#c9a227`, cream `#f5f3ee`

## Deployment

Deployed to GitHub Pages via the workflow at
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) — every push to
`main` republishes the site automatically. No build step means the workflow
just uploads the repo root as the Pages artifact.

To enable it on a new repo: **Settings → Pages → Source → GitHub Actions**.

## Legal

Nothing on this site constitutes legal, financial, medical, or relationship
advice, except when Legal insists otherwise, in which case it is binding on
everyone but Legal.
