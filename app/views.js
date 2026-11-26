// Page renderers for Japan in Numbers.
//
// Each page is a function that returns an HTML string for #app. After a
// page is placed in the DOM, its `bind` function wires up that page's
// controls (sorting, filtering, chart toggles, downloads). Every control
// on every page does something real; nothing is a dead button.

import {
  AGE_GROUPS,
  AGEING_SERIES,
  COUNTRY,
  EXPORT_PARTNERS,
  EXPORT_PRODUCTS,
  GDP_SERIES,
  IMPORT_PARTNERS,
  INFLATION_SERIES,
  KEY_INDICATORS,
  POPULATION_SERIES,
  POPULATION_SERIES_SOURCE,
  PREFECTURES,
  PUBLIC_FINANCE,
  SECTORS_EMPLOYMENT,
  SECTORS_EMPLOYMENT_SOURCE,
  SECTORS_GVA,
  SECTORS_GVA_SOURCE,
  SOCIETY,
  SOURCES,
  TRADE,
  TRADE_PARTNERS_SOURCE,
  UNEMPLOYMENT_SERIES,
  VITAL,
} from "./data.js";
import { barChart, donutChart, hbarChart, lineChart, PALETTE } from "./charts.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fmtInt(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function sourceLine(source) {
  return `<p class="source">Source: ${esc(source)}</p>`;
}

function pageHead(title, lede) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p class="lede">${esc(lede)}</p>` +
    `<p class="updated">Latest figures: 2024 · Updated ${esc(COUNTRY.updated)}</p></div>`;
}

function indicatorCard(ind) {
  const down = ind.change < 0;
  const arrow = ind.change === 0 ? "—" : down ? "▼" : "▲";
  return `<article class="card indicator" data-label="${esc(ind.label.toLowerCase())}">
    <h3>${esc(ind.label)}</h3>
    <p class="big">${esc(ind.display)}</p>
    <p class="change ${down ? "down" : "up"}">${arrow} ${esc(ind.changeLabel)}</p>
    <p class="meta">${ind.year} · ${esc(ind.source)}</p>
    <p class="note">${esc(ind.note)}</p>
  </article>`;
}

// ---------------------------------------------------------------- overview

export function renderOverview() {
  const cards = KEY_INDICATORS.map(indicatorCard).join("");
  const popPoints = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  const gdpBars = GDP_SERIES.map((g) => ({ x: String(g.year), y: g.gdp }));
  return pageHead(
    "Japan in Numbers",
    "The key statistics of Japan — population, economy, trade and daily life — in one place, with every figure sourced and dated.",
  ) +
  `<section class="facts-strip" aria-label="Country facts">
    <div><span>Capital</span><strong>${esc(COUNTRY.capital)}</strong></div>
    <div><span>Language</span><strong>${esc(COUNTRY.language)}</strong></div>
    <div><span>Currency</span><strong>${esc(COUNTRY.currency)}</strong></div>
    <div><span>Land area</span><strong>${fmtInt(COUNTRY.landAreaKm2)} km²</strong></div>
    <div><span>Prefectures</span><strong>${COUNTRY.regions}</strong></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Key indicators, 2024</h2>
    <label class="finder">Find an indicator <input id="finder" type="search" placeholder="Try “trade”" aria-label="Find an indicator"></label></div>
    <div class="grid" id="indicator-grid">${cards}</div>
    <p class="hint" id="finder-hint"></p>
  </section>
  <section class="panel two-col">
    <div><h2>Population is shrinking</h2>
      ${lineChart(popPoints, { yLabel: "Population, millions", color: PALETTE.RED, decimals: 2 })}
      <p class="chart-note">Total population, 1 October each year (millions).</p>
      ${sourceLine(POPULATION_SERIES_SOURCE)}
      <p><a class="text-link" href="#/population">See the full population page →</a></p></div>
    <div><h2>GDP, nominal</h2>
      ${barChart(gdpBars, { color: PALETTE.BLUE, decimals: 2 })}
      <p class="chart-note">Gross domestic product, current US$ (trillions). The 2022–24 fall is mostly the yen's depreciation.</p>
      ${sourceLine("World Bank, World Development Indicators")}
      <p><a class="text-link" href="#/economy">See the full economy page →</a></p></div>
  </section>
  <section class="panel">
    <h2>Three things to know</h2>
    <ol class="takeaways">
      <li><strong>Japan lost 550,000 people in a year.</strong> The population fell 0.44% to 123.80 million in 2024 — the largest drop on record — while foreign residents rose to 3.51 million.</li>
      <li><strong>Visitors came back in force.</strong> 36.87 million international visitors arrived in 2024, a record that beat the pre-pandemic peak of 31.88 million (2019).</li>
      <li><strong>Births hit a record low.</strong> The fertility rate fell to 1.15 children per woman in 2024, and nearly 3 in 10 people are now aged 65 or over.</li>
    </ol>
    <p><a class="text-link" href="#/sources">Where every figure comes from →</a></p>
  </section>`;
}

export function bindOverview() {
  const input = document.getElementById("finder");
  const grid = document.getElementById("indicator-grid");
  const hint = document.getElementById("finder-hint");
  if (!input || !grid) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const card of grid.querySelectorAll(".indicator")) {
      const hit = !q || card.dataset.label.includes(q) || card.textContent.toLowerCase().includes(q);
      card.style.display = hit ? "" : "none";
      if (hit) shown += 1;
    }
    hint.textContent = q ? `Showing ${shown} of ${KEY_INDICATORS.length} indicators matching “${input.value.trim()}”.` : "";
  });
}

// ------------------------------------------------------------- population

function prefectureRows(rows) {
  const total = 123802000;
  return rows
    .map((p, i) => {
      const share = ((p.pop / total) * 100).toFixed(1);
      const chg = p.change > 0 ? `+${fmtInt(p.change)}` : fmtInt(p.change);
      return `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td class="num">${fmtInt(p.pop)}</td>` +
        `<td class="num ${p.change >= 0 ? "up" : "down"}">${chg}</td><td class="num">${share}%</td></tr>`;
    })
    .join("");
}

export function renderPopulation() {
  const popPoints = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  const ageingPoints = AGEING_SERIES.map((a) => ({ x: String(a.year), y: a.share }));
  const ageBars = AGE_GROUPS.map((g) => ({
    label: g.label,
    value: g.value,
    display: `${g.value.toFixed(2)}m · ${g.share}%`,
  }));
  const vitalCards = VITAL.map((v) => `<article class="card stat"><h3>${esc(v.label)}</h3><p class="big">${esc(v.value)}</p><p class="meta">${esc(v.unit)}</p><p class="meta">${esc(v.source)}</p></article>`).join("");
  return pageHead(
    "Population",
    "123.80 million people on 1 October 2024, falling by about 550,000 a year. Two prefectures grew; 45 shrank.",
  ) +
  `<section class="panel">
    <div class="panel-head"><h2>Total population, 2015–2024</h2>
    <div class="toggle" role="group" aria-label="Chart range">
      <button type="button" data-range="all" class="active">2015–2024</button>
      <button type="button" data-range="recent">2020–2024</button>
    </div></div>
    <div id="pop-chart">${lineChart(popPoints, { yLabel: "Population, millions", color: PALETTE.RED, decimals: 2 })}</div>
    <p class="chart-note">Total population, 1 October each year (millions). Census years: 2015, 2020.</p>
    ${sourceLine(POPULATION_SERIES_SOURCE)}
  </section>
  <section class="panel two-col">
    <div><h2>Who lives here</h2>
      ${hbarChart(ageBars, { color: PALETTE.BLUE, maxValue: 80 })}
      <p class="chart-note">Population by broad age group, 1 October 2024.</p>
      ${sourceLine("Statistics Bureau of Japan, Population Estimates (1 Oct 2024)")}
      <p>Children (0–14) are 11.3% of the population; people 65 and over are 29.3% — the highest share of older people of any large country.</p></div>
    <div><h2>The country is ageing</h2>
      ${lineChart(ageingPoints, { yLabel: "Share aged 65+, %", color: PALETTE.TEAL, decimals: 1 })}
      <p class="chart-note">Share of the population aged 65 and over (%).</p>
      ${sourceLine("Statistics Bureau of Japan, Population Estimates and Census")}
      <p>In 1990, 1 in 8 people was 65 or over. In 2024 it is almost 1 in 3, and the median age is 49.9 years (United Nations, 2024).</p></div>
  </section>
  <section class="panel"><h2>Vital statistics, 2024</h2><div class="grid">${vitalCards}</div></section>
  <section class="panel">
    <div class="panel-head"><h2>All 47 prefectures, 2024</h2>
    <label class="finder">Search prefectures <input id="pref-search" type="search" placeholder="Try “Hokkaido”" aria-label="Search prefectures"></label></div>
    <p class="chart-note">Click a column heading to sort. Population at 1 October 2024; change on a year earlier. Tokyo and Saitama were the only prefectures to grow.</p>
    <div class="table-wrap"><table id="pref-table">
      <thead><tr>
        <th><button type="button" data-sort="rank">Rank</button></th>
        <th><button type="button" data-sort="name">Prefecture</button></th>
        <th><button type="button" data-sort="pop">Population</button></th>
        <th><button type="button" data-sort="change">Change on 2023</button></th>
        <th><button type="button" data-sort="share">Share of Japan</button></th>
      </tr></thead>
      <tbody id="pref-body">${prefectureRows(PREFECTURES)}</tbody>
    </table></div>
    <p class="hint" id="pref-hint">Showing all 47 prefectures.</p>
    ${sourceLine("Statistics Bureau of Japan, Population Estimates (1 Oct 2024)")}
  </section>`;
}

export function bindPopulation() {
  // Chart range toggle.
  const chartBox = document.getElementById("pop-chart");
  document.querySelectorAll("[data-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-range]").forEach((b) => b.classList.toggle("active", b === btn));
      const series = btn.dataset.range === "recent"
        ? POPULATION_SERIES.filter((p) => p.year >= 2020)
        : POPULATION_SERIES;
      if (chartBox) {
        chartBox.innerHTML = lineChart(series.map((p) => ({ x: String(p.year), y: p.pop })), {
          yLabel: "Population, millions",
          color: PALETTE.RED,
          decimals: 2,
        });
      }
    });
  });

  // Prefecture table: search + sorting.
  const body = document.getElementById("pref-body");
  const search = document.getElementById("pref-search");
  const hint = document.getElementById("pref-hint");
  if (!body) return;
  let rows = PREFECTURES.map((p, i) => ({ ...p, rank: i + 1 }));
  let sortKey = "rank";
  let sortDir = 1;
  const total = 123802000;
  const shareOf = (p) => (p.pop / total) * 100;
  function render() {
    const q = search ? search.value.trim().toLowerCase() : "";
    const filtered = rows.filter((p) => !q || p.name.toLowerCase().includes(q));
    const sorted = [...filtered].sort((a, b) => {
      const av = sortKey === "share" ? shareOf(a) : sortKey === "name" ? a.name : a[sortKey];
      const bv = sortKey === "share" ? shareOf(b) : sortKey === "name" ? b.name : b[sortKey];
      if (av < bv) return -1 * sortDir;
      if (av > bv) return 1 * sortDir;
      return 0;
    });
    body.innerHTML = sorted
      .map((p) => {
        const chg = p.change > 0 ? `+${fmtInt(p.change)}` : fmtInt(p.change);
        return `<tr><td>${p.rank}</td><td>${esc(p.name)}</td><td class="num">${fmtInt(p.pop)}</td>` +
          `<td class="num ${p.change >= 0 ? "up" : "down"}">${chg}</td><td class="num">${shareOf(p).toFixed(1)}%</td></tr>`;
      })
      .join("");
    if (hint) {
      hint.textContent = q
        ? `Showing ${sorted.length} of 47 prefectures matching “${search.value.trim()}”.`
        : `Showing all 47 prefectures, sorted by ${sortKey}${sortDir === -1 ? " (descending)" : ""}.`;
    }
    const labels = { rank: "Rank", name: "Prefecture", pop: "Population", change: "Change on 2023", share: "Share of Japan" };
    document.querySelectorAll("#pref-table th button").forEach((b) => {
      b.classList.toggle("sorted", b.dataset.sort === sortKey);
      b.textContent = b.dataset.sort === sortKey ? `${labels[b.dataset.sort]} ${sortDir === 1 ? "▲" : "▼"}` : labels[b.dataset.sort];
    });
  }
  document.querySelectorAll("#pref-table th button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (sortKey === btn.dataset.sort) sortDir *= -1;
      else { sortKey = btn.dataset.sort; sortDir = sortKey === "name" ? 1 : -1; }
      render();
    });
  });
  if (search) search.addEventListener("input", render);
  render();
}

// ---------------------------------------------------------------- economy

export function renderEconomy() {
  const gdpBars = GDP_SERIES.map((g) => ({ x: String(g.year), y: g.gdp }));
  const unempPoints = UNEMPLOYMENT_SERIES.map((u) => ({ x: String(u.year), y: u.rate }));
  const cpiBars = INFLATION_SERIES.map((c) => ({ x: String(c.year), y: c.rate }));
  const exportBars = EXPORT_PARTNERS.map((p) => ({ label: p.partner, value: p.value, display: `$${p.value.toFixed(1)}B · ${p.share}%` }));
  const importBars = IMPORT_PARTNERS.map((p) => ({ label: p.partner, value: p.value, display: `$${p.value.toFixed(0)}B · ${p.share}%` }));
  const productBars = EXPORT_PRODUCTS.map((p) => ({ label: p.product, value: p.share, display: `${p.share}%` }));
  const financeCards = PUBLIC_FINANCE.map((f) => `<article class="card stat"><h3>${esc(f.label)}</h3><p class="big">${esc(f.value)}</p><p class="meta">${esc(f.unit)}</p><p class="meta">${esc(f.source)}</p><p class="note">${esc(f.note)}</p></article>`).join("");
  return pageHead(
    "Economy",
    "The world's 4th-largest economy: $4.03 trillion in 2024, real growth of just 0.1%, and unemployment at 2.5% — among the lowest in the developed world.",
  ) +
  `<section class="panel">
    <div class="panel-head"><h2>Gross domestic product</h2>
    <div class="toggle" role="group" aria-label="GDP measure">
      <button type="button" data-gdp="nominal" class="active">Nominal, $ trillion</button>
      <button type="button" data-gdp="growth">Real growth, %</button>
    </div></div>
    <div id="gdp-chart">${barChart(gdpBars, { color: PALETTE.BLUE, decimals: 2 })}</div>
    <p class="chart-note" id="gdp-note">Gross domestic product, current US$ (trillions).</p>
    ${sourceLine("World Bank, World Development Indicators")}
  </section>
  <section class="panel two-col">
    <div><h2>What the economy makes</h2>
      ${donutChart(SECTORS_GVA.map((s, i) => ({ label: s.label, value: s.share, color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.AMBER][i] })), { centerValue: "100%", centerLabel: "of value added" })}
      <p class="chart-note">Gross value added by sector, % of GDP, 2024.</p>
      ${sourceLine(SECTORS_GVA_SOURCE)}
      <p>Services dominate at 70.3% of value added; industry is 28.7% and agriculture 1.0%.</p></div>
    <div><h2>Where people work</h2>
      ${donutChart(SECTORS_EMPLOYMENT.map((s, i) => ({ label: s.label, value: s.share, color: [PALETTE.BLUE, PALETTE.TEAL, PALETTE.AMBER][i] })), { centerValue: "69.4m", centerLabel: "in the labour force" })}
      <p class="chart-note">Employment by sector, % of total employment, 2024.</p>
      ${sourceLine(SECTORS_EMPLOYMENT_SOURCE)}
      <p>Almost three quarters of workers are in services; agriculture employs just 2.9%.</p></div>
  </section>
  <section class="panel two-col">
    <div><h2>Unemployment, 2015–2024</h2>
      ${lineChart(unempPoints, { yLabel: "Unemployment, %", color: PALETTE.TEAL, decimals: 1 })}
      <p class="chart-note">Unemployment, % of the labour force.</p>
      ${sourceLine("World Bank / ILOSTAT (modelled ILO estimate)")}
      <p>Unemployment has stayed under 3.5% for a decade — 2.5% in 2024, with youth unemployment at 3.9%.</p></div>
    <div><h2>Inflation, 2015–2024</h2>
      ${barChart(cpiBars, { color: PALETTE.AMBER, decimals: 1 })}
      <p class="chart-note">Consumer-price inflation, annual %.</p>
      ${sourceLine("World Bank, World Development Indicators")}
      <p>After decades near zero, prices rose 2.5% in 2022 and 3.3% in 2023, then eased to 2.7% in 2024.</p></div>
  </section>
  <section class="panel">
    <h2>Trade, 2024</h2>
    <p>Japan exported <strong>$${TRADE.exportsUsdB} billion</strong> of goods and imported <strong>$${TRADE.importsUsdB} billion</strong>, a deficit of <strong>$${Math.abs(TRADE.balanceUsdB)} billion</strong>. Exports of goods and services were ${TRADE.exportsShareGdp}% of GDP.</p>
    <div class="two-col">
      <div><h3>Where exports go</h3>
        ${hbarChart(exportBars, { color: PALETTE.BLUE, maxValue: 150 })}
        <p class="chart-note">Exports by destination, $ billion and share of goods exports.</p></div>
      <div><h3>Where imports come from</h3>
        ${hbarChart(importBars, { color: PALETTE.TEAL, maxValue: 180 })}
        <p class="chart-note">Imports by origin, $ billion and share of goods imports.</p></div>
    </div>
    <h3>What Japan sells</h3>
    ${hbarChart(productBars, { color: PALETTE.AMBER, maxValue: 25 })}
    <p class="chart-note">Largest export product groups, % of goods exports.</p>
    ${sourceLine(TRADE_PARTNERS_SOURCE)}
  </section>
  <section class="panel"><h2>Public finance and industry</h2><div class="grid">${financeCards}</div></section>`;
}

export function bindEconomy() {
  const chartBox = document.getElementById("gdp-chart");
  const note = document.getElementById("gdp-note");
  document.querySelectorAll("[data-gdp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gdp]").forEach((b) => b.classList.toggle("active", b === btn));
      if (!chartBox) return;
      if (btn.dataset.gdp === "growth") {
        chartBox.innerHTML = barChart(GDP_SERIES.map((g) => ({ x: String(g.year), y: g.growth })), { color: PALETTE.TEAL, decimals: 1 });
        if (note) note.textContent = "Real GDP growth, % change on the previous year. The 2020 fall of 4.1% was the pandemic recession.";
      } else {
        chartBox.innerHTML = barChart(GDP_SERIES.map((g) => ({ x: String(g.year), y: g.gdp })), { color: PALETTE.BLUE, decimals: 2 });
        if (note) note.textContent = "Gross domestic product, current US$ (trillions).";
      }
    });
  });
}

// ---------------------------------------------------------------- society

export function renderSociety() {
  const cards = SOCIETY.map((s) => `<article class="card stat"><h3>${esc(s.label)}</h3><p class="big">${esc(s.value)}</p><p class="meta">${esc(s.unit)}</p><p class="meta">${esc(s.source)}</p><p class="note">${esc(s.note)}</p></article>`).join("");
  return pageHead(
    "Society",
    "Long lives, low infant mortality, record visitor numbers — and one of the world's highest R&D intensities. How Japan lives, learns and stays healthy.",
  ) +
  `<section class="panel"><h2>Health, learning, connection</h2><div class="grid">${cards}</div></section>
  <section class="panel">
    <h2>Longevity in context</h2>
    <p>Life expectancy at birth is <strong>84.0 years</strong> (2024) — women 87.1 years, men 81.1 years — among the highest in the world. Infant mortality is <strong>1.8 per 1,000 live births</strong>, and maternal mortality is <strong>3 per 100,000 live births</strong> (2023). Health spending is 10.7% of GDP (2023) under universal health insurance.</p>
    <p>At the same time, the population is ageing fast: 29.3% are 65 or over, and the fertility rate of 1.15 is the lowest on record. The working-age population — 73.73 million people aged 15–64 — supports a growing number of retirees: the total dependency ratio is 71.2 (2024), meaning about 71 children and older people for every 100 people of working age.</p>
    <p><a class="text-link" href="#/population">See the population page →</a></p>
    ${sourceLine("World Bank, World Development Indicators; Statistics Bureau of Japan; CIA World Factbook")}
  </section>
  <section class="panel">
    <h2>Tourism bounced back</h2>
    <p>International visitor arrivals reached <strong>36.87 million in 2024</strong>, beating the previous record of 31.88 million in 2019. Visitors spent on services, shopping and transport across all 47 prefectures — and the weak yen made Japan cheaper for visitors than at any time in decades.</p>
    ${sourceLine("Japan National Tourism Organization, 2024")}
  </section>`;
}

export function bindSociety() {}

// ---------------------------------------------------------------- sources

function csvCell(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function keyIndicatorsCsv() {
  const lines = [["Indicator", "Value", "Unit", "Year", "Source"]];
  for (const ind of KEY_INDICATORS) {
    lines.push([ind.label, ind.display, ind.unit, ind.year, ind.source]);
  }
  lines.push([]);
  lines.push(["Population by year (millions, 1 October)"]);
  lines.push(["Year", "Population"]);
  for (const p of POPULATION_SERIES) lines.push([p.year, p.pop]);
  lines.push([]);
  lines.push(["Prefecture populations, 1 October 2024 (persons)"]);
  lines.push(["Prefecture", "Population", "Change on 2023"]);
  for (const p of PREFECTURES) lines.push([p.name, p.pop, p.change]);
  return lines.map((row) => row.map(csvCell).join(",")).join("\n") + "\n";
}

export function renderSources() {
  const rows = SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.publisher)}</td><td>${esc(s.usedFor)}</td><td>${esc(s.year)}</td></tr>`).join("");
  return pageHead(
    "Sources & methods",
    "Every figure on this site names its source and year. Download the key figures as a CSV, or copy a citation for this site.",
  ) +
  `<section class="panel">
    <h2>Download the data</h2>
    <p>The key indicators, the 2015–2024 population series and all 47 prefecture populations, as one CSV file. It is generated in your browser from the same figures this site shows — nothing is fetched.</p>
    <div class="actions">
      <button type="button" id="download-csv" class="btn">Download key figures (CSV)</button>
      <button type="button" id="copy-citation" class="btn secondary">Copy citation</button>
    </div>
    <p class="hint" id="download-hint"></p>
    <p class="hint">Suggested citation: “Japan in Numbers. Key statistics of Japan, 2024. Sources: Statistics Bureau of Japan; World Bank World Development Indicators; Ministry of Finance, Trade Statistics of Japan. Accessed 26 November 2026.”</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Source</th><th>Publisher</th><th>Used for</th><th>Year</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <section class="panel">
    <h2>Methods and notes</h2>
    <ul class="methods">
      <li><strong>Population</strong> is the Statistics Bureau's estimate at 1 October each year (census counts in 2015 and 2020). The World Bank's mid-year figure for 2024 is 123.98 million; the small difference is the reference date.</li>
      <li><strong>GDP in US dollars</strong> moves with the yen: the 2022–24 fall in dollar terms reflects yen depreciation, not a shrinking economy in yen terms (¥609 trillion in 2024).</li>
      <li><strong>Unemployment</strong> is the ILO modelled estimate published by the World Bank; Japan's own Labour Force Survey puts 2024 at 2.5% on a similar basis.</li>
      <li><strong>Trade</strong> is goods on a customs basis from the Ministry of Finance. Goods and services together: exports $921 billion, imports $958 billion, deficit $37 billion (World Bank, 2024).</li>
      <li><strong>Rounding:</strong> figures are shown as published; shares may not sum to exactly 100% because of rounding.</li>
      <li><strong>Updates:</strong> this site is a snapshot of the latest published figures as of 26 November 2026. The 2025 census results will supersede the 2024 population estimates when published.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About this site</h2>
    <p>Japan in Numbers is an independent guide to Japan's official statistics, built as a single static site that works offline: every page, chart and figure is in its own files, and it makes no network requests. It is not affiliated with the Statistics Bureau of Japan, the World Bank or any other source named here. Charts are drawn from the published figures; the design, text and code are original.</p>
  </section>`;
}

export function bindSources() {
  const dl = document.getElementById("download-csv");
  const copy = document.getElementById("copy-citation");
  const hint = document.getElementById("download-hint");
  if (dl) {
    dl.addEventListener("click", () => {
      const blob = new Blob([keyIndicatorsCsv()], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "japan-key-figures-2024.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (hint) hint.textContent = "Downloaded japan-key-figures-2024.csv — key indicators, population 2015–2024 and all 47 prefectures.";
    });
  }
  if (copy) {
    copy.addEventListener("click", async () => {
      const text = "Japan in Numbers. Key statistics of Japan, 2024. Sources: Statistics Bureau of Japan; World Bank World Development Indicators; Ministry of Finance, Trade Statistics of Japan. Accessed 26 November 2026.";
      try {
        await navigator.clipboard.writeText(text);
        if (hint) hint.textContent = "Citation copied to the clipboard.";
      } catch {
        if (hint) hint.textContent = "Copy failed — clipboard access was refused by the browser.";
      }
    });
  }
}
