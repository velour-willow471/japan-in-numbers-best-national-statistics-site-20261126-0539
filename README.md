# japan-in-numbers-best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/velour-willow471/japan-in-numbers-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/velour-willow471/japan-in-numbers-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Japan in Numbers — the key statistics of Japan in one place: population, economy, trade and daily life, with every figure sourced and dated. An entry for make.fun's [“Make the best national statistics site” bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

The site covers Japan with real 2024 figures: 123.80 million people (Statistics Bureau of Japan), $4.03 trillion GDP (World Bank), 2.5% unemployment, 2.7% inflation, 84.0 years life expectancy, and all 47 prefectures in a sortable, searchable table — plus population, GDP, unemployment, inflation, trade and age-structure charts, a sources & methods page, and a one-click CSV download of the key figures.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser or on a phone. The site is plain static files under `app/` — no build step, no network requests, nothing fetched from another origin. Charts are hand-drawn SVG from the figures in `app/data.js`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `output/dossier.json` with the vendored make.fun library. Two runs write byte-identical output.

## Layout

- `app/index.html` — the shell: header, navigation, footer
- `app/main.js` — the hash router (`#/`, `#/population`, `#/economy`, `#/society`, `#/sources`)
- `app/views.js` — the five pages and their controls (sortable prefecture table, search, chart toggles, CSV download)
- `app/data.js` — every figure, with its source and year
- `app/charts.js` — hand-rolled SVG line, bar, horizontal-bar and donut charts
- `app/style.css` — the site's design system
- `screenshots/` — real renders of the site in a browser (desktop and phone)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
