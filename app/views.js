// views.js — the site's pages and their controls. A tiny hash router: every
// page is reached by a link, and every control on a page does what it says.

import {
  HEADLINE, POPULATION_SERIES, AGE_STRUCTURE_2024, ISLAND_SHARE_2024,
  GDP_GROWTH, SECTORS_2024, INFLATION, UNEMPLOYMENT, POVERTY, HDI_SERIES,
  TRADE_2024, PEOPLE, RELEASES, PROVINCES, totalPopulationThousands,
  density, formatNumber, formatPopThousands,
} from './data.js';
import { barChart, lineChart, hbarChart, donutChart, PALETTE } from './charts.js';

const ROUTES = {
  '': { title: 'Overview', render: renderHome },
  population: { title: 'Population', render: renderPopulation },
  economy: { title: 'Economy', render: renderEconomy },
  people: { title: 'People', render: renderPeople },
  regions: { title: 'Regions', render: renderRegions },
  method: { title: 'Sources & method', render: renderMethod },
};

export function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

export function render() {
  const route = currentRoute();
  const main = document.getElementById('page');
  main.innerHTML = ROUTES[route].render();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = `${ROUTES[route].title} — AngkaNusa · Indonesia in Numbers`;
  bindPage(route);
  window.scrollTo(0, 0);
}

function sourceLine(source, year) {
  return `<p class="source">Source: ${source}, ${year}</p>`;
}

function kpiCard(item) {
  return `<article class="kpi">
    <p class="kpi-label">${item.label}</p>
    <p class="kpi-value">${item.value}<span class="kpi-unit"> ${item.unit}</span></p>
    <p class="kpi-note">${item.note} · ${item.source} ${item.year}</p>
  </article>`;
}

function chartCard(title, subtitle, chartHtml, source, controls = '') {
  return `<section class="card chart-card">
    <div class="card-head"><div><h3>${title}</h3><p>${subtitle}</p></div>${controls}</div>
    <div class="chart">${chartHtml}</div>
    ${sourceLine(source, '')}
  </section>`;
}

// ---- Home ----

function renderHome() {
  const kpis = HEADLINE.map(kpiCard).join('');
  const popLine = lineChart(
    POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.pop })),
    { unit: 'm' },
  );
  const gdpBars = barChart(
    GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.growth })),
    { unit: '%', highlightIndex: 1 },
  );
  const releases = RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-topic">${r.topic}</span><span>${r.title}</span></li>`).join('');
  const islandDonut = donutChart(
    ISLAND_SHARE_2024.map((s, i) => ({ label: s.island, value: s.share, color: PALETTE[i % PALETTE.length] })),
    { centre: 'Java 55.9%' },
  );
  const islandLegend = ISLAND_SHARE_2024.map((s, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${s.island} — ${s.share}%</li>`).join('');
  return `
  <section class="hero">
    <p class="eyebrow">Badan Pusat Statistik · Official figures, plainly explained</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">281.6 million people, 38 provinces, one fast-growing economy. Every figure below comes from an official release, with its source and year beside it — no estimates dressed up as facts.</p>
    <div class="hero-links">
      <a class="btn" href="#/population">Explore the population</a>
      <a class="btn ghost" href="#/economy">See the economy</a>
      <a class="btn ghost" href="#/regions">Browse all 38 provinces</a>
    </div>
  </section>
  <section class="kpi-grid" aria-label="Headline indicators">${kpis}</section>
  <div class="two-col">
    ${chartCard('Population, 2010–2024', 'People living in Indonesia, millions', popLine, 'BPS')}
    ${chartCard('Economic growth, 2019–2024', 'Real GDP growth, % per year. 2020 is the pandemic year.', gdpBars, 'BPS')}
  </div>
  <div class="two-col">
    <section class="card">
      <div class="card-head"><div><h3>Where people live</h3><p>Share of the population by island group, 2024</p></div></div>
      <div class="donut-wrap">${islandDonut}<ul class="legend">${islandLegend}</ul></div>
      ${sourceLine('BPS', '2024')}
    </section>
    <section class="card">
      <div class="card-head"><div><h3>Latest releases</h3><p>What the statistics office published most recently</p></div></div>
      <ul class="releases">${releases}</ul>
      <p><a href="#/method">How every figure is sourced →</a></p>
    </section>
  </div>`;
}

// ---- Population ----

let popRange = 'all';

function renderPopulation() {
  const series = popRange === 'recent'
    ? POPULATION_SERIES.filter((p) => p.year >= 2020)
    : POPULATION_SERIES;
  const chart = lineChart(series.map((p) => ({ label: String(p.year), value: p.pop })), { unit: 'm' });
  const controls = `<div class="toggle" role="group" aria-label="Year range">
    <button type="button" data-range="all" class="${popRange === 'all' ? 'on' : ''}">2010–2024</button>
    <button type="button" data-range="recent" class="${popRange === 'recent' ? 'on' : ''}">Since 2020</button>
  </div>`;
  const ageDonut = donutChart(
    AGE_STRUCTURE_2024.map((a, i) => ({ label: a.group, value: a.share, color: PALETTE[i % PALETTE.length] })),
    { centre: '30.7 yrs' },
  );
  const ageLegend = AGE_STRUCTURE_2024.map((a, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${a.group} — ${a.share}%</li>`).join('');
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const topBars = hbarChart(topProvinces.map((p) => ({ label: p.name, value: p.pop, display: formatPopThousands(p.pop) })));
  return `
  <header class="page-head"><p class="eyebrow">Population</p><h1>281.6 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. The population grew by about 1.0% a year between the 2020 census and 2024, and more than half of everyone lives on Java.</p></header>
  <section class="kpi-grid" aria-label="Population indicators">
    ${kpiCard({ label: 'Population, 2024', value: 281.6, unit: 'million', note: 'Mid-year projection', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: '2020 census', value: 270.2, unit: 'million', note: 'Counted, September 2020', source: 'BPS', year: 2020 })}
    ${kpiCard({ label: 'Median age', value: 30.7, unit: 'years', note: 'Half the population is younger', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Population density', value: 148, unit: 'per km²', note: 'Java: about 1,171 per km²', source: 'BPS', year: 2024 })}
  </section>
  ${chartCard('Population growth', 'Millions of people. Switch the range to zoom into the census years.', chart, 'BPS, 2010–2024', controls)}
  <div class="two-col">
    <section class="card">
      <div class="card-head"><div><h3>Age structure</h3><p>Share of the population by age group, 2024</p></div></div>
      <div class="donut-wrap">${ageDonut}<ul class="legend">${ageLegend}</ul></div>
      <p>Seven in ten Indonesians are of working age (15–64). The median age of 30.7 years makes Indonesia younger than China (39) and the United States (38).</p>
      ${sourceLine('BPS', '2024')}
    </section>
    <section class="card">
      <div class="card-head"><div><h3>Most populous provinces</h3><p>Mid-2024 projection, thousands of people</p></div></div>
      <div class="chart">${topBars}</div>
      <p>West Java alone holds 49.9 million people — more than Spain. <a href="#/regions">See all 38 provinces →</a></p>
      ${sourceLine('BPS', '2024')}
    </section>
  </div>`;
}

// ---- Economy ----

let gdpMode = 'growth';
let currency = 'idr';
const USD_RATE = 15840; // Rp per US$, 2024 average, Bank Indonesia

function renderEconomy() {
  const points = gdpMode === 'growth'
    ? GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.growth }))
    : GDP_GROWTH.map((g) => ({
      label: String(g.year),
      value: currency === 'idr' ? g.nominal : Math.round((g.nominal * 1e12) / USD_RATE / 1e9),
    }));
  const chart = gdpMode === 'growth'
    ? barChart(points, { unit: '%', highlightIndex: 1 })
    : barChart(points, { unit: currency === 'idr' ? ' Rp tn' : ' US$ bn' });
  const modeControls = `<div class="toggle" role="group" aria-label="GDP view">
    <button type="button" data-gdp="growth" class="${gdpMode === 'growth' ? 'on' : ''}">Growth %</button>
    <button type="button" data-gdp="nominal" class="${gdpMode === 'nominal' ? 'on' : ''}">Size</button>
  </div>`;
  const curControls = gdpMode === 'nominal' ? `<div class="toggle" role="group" aria-label="Currency">
    <button type="button" data-cur="idr" class="${currency === 'idr' ? 'on' : ''}">Rupiah</button>
    <button type="button" data-cur="usd" class="${currency === 'usd' ? 'on' : ''}">US dollars</button>
  </div>` : '';
  const sectors = hbarChart(SECTORS_2024.map((s) => ({ label: s.sector, value: s.share, display: `${s.share}%` })));
  const inflationLine = lineChart(INFLATION.map((x) => ({ label: String(x.year), value: x.value })), { unit: '%', color: '#d97706' });
  return `
  <header class="page-head"><p class="eyebrow">Economy</p><h1>A US$1.4 trillion economy</h1>
  <p class="lede">Indonesia's economy grew 5.03% in 2024, its nominal GDP reaching Rp 22,139 trillion. Manufacturing is the largest sector; trade with the world ran a US$31.0 billion surplus.</p></header>
  <section class="kpi-grid" aria-label="Economy indicators">
    ${kpiCard({ label: 'GDP, 2024', value: 22139, unit: 'Rp trillion', note: 'About US$1,398 billion', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'GDP per person', value: 4.96, unit: 'US$ thousand', note: 'Rp 78.62 million', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Exports, 2024', value: 264.7, unit: 'US$ billion', note: 'Imports US$233.7 billion', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Trade balance', value: 31.0, unit: 'US$ billion surplus', note: 'Fifth straight annual surplus', source: 'BPS', year: 2024 })}
  </section>
  ${chartCard('Gross domestic product', gdpMode === 'growth' ? 'Real growth, % per year' : (currency === 'idr' ? 'Nominal GDP, Rp trillion' : `Nominal GDP, US$ billion at Rp ${USD_RATE.toLocaleString('en-US')} per US$`), chart, 'BPS', `${modeControls}${curControls}`)}
  <div class="two-col">
    <section class="card">
      <div class="card-head"><div><h3>What the economy makes</h3><p>Share of GDP by sector, 2024</p></div></div>
      <div class="chart">${sectors}</div>
      ${sourceLine('BPS', '2024')}
    </section>
    ${chartCard('Inflation', 'Consumer prices, December year on year, %', inflationLine, 'BPS')}
  </div>
  <section class="card"><div class="card-head"><div><h3>Trade in 2024</h3><p>Goods exports and imports, US$ billion</p></div></div>
  <p>Exports of US$264.7 billion against imports of US$233.7 billion left a surplus of US$31.0 billion. ${TRADE_2024.note}</p>
  ${sourceLine('BPS', '2024')}</section>`;
}

// ---- People ----

function renderPeople() {
  const hdiLine = lineChart(HDI_SERIES.map((x) => ({ label: String(x.year), value: x.value })), { unit: '' });
  const povLine = lineChart(POVERTY.map((x) => ({ label: x.label, value: x.value })), { unit: '%', color: '#0e7490' });
  const jobLine = lineChart(UNEMPLOYMENT.map((x) => ({ label: String(x.year), value: x.value })), { unit: '%', color: '#d97706' });
  const rows = PEOPLE.map((p) => `<tr><td>${p.indicator}</td><td><strong>${p.value}</strong></td><td>${p.year}</td><td>${p.source}</td></tr>`).join('');
  return `
  <header class="page-head"><p class="eyebrow">People</p><h1>Living standards, rising</h1>
  <p class="lede">The Human Development Index reached 75.02 in 2024, poverty fell to its lowest rate on record at 8.57%, and open unemployment dropped to 4.76% — the lowest since 2019.</p></header>
  <section class="kpi-grid" aria-label="People indicators">
    ${kpiCard({ label: 'Human Development Index', value: 75.02, unit: '', note: 'Up from 71.92 in 2019', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Life expectancy', value: 74.2, unit: 'years', note: 'At birth, 2024', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Poverty rate', value: 8.57, unit: '%', note: '24.06 million people', source: 'BPS', year: 2024 })}
    ${kpiCard({ label: 'Gini ratio', value: 0.381, unit: '', note: 'September 2024', source: 'BPS', year: 2024 })}
  </section>
  <div class="two-col">
    ${chartCard('Human Development Index', 'Composite of health, education and income, 2019–2024', hdiLine, 'BPS')}
    ${chartCard('Poverty rate', 'Share of people below the poverty line, %', povLine, 'BPS, March and September rounds')}
  </div>
  <div class="two-col">
    ${chartCard('Unemployment', 'Open unemployment rate, August, %', jobLine, 'BPS')}
    <section class="card">
      <div class="card-head"><div><h3>People, in figures</h3><p>Health, education and daily life</p></div></div>
      <table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table>
    </section>
  </div>`;
}

// ---- Regions ----

let regionQuery = '';
let regionSort = { key: 'pop', dir: -1 };
let selectedProvince = null;

function sortedProvinces() {
  const q = regionQuery.trim().toLowerCase();
  const list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const { key, dir } = regionSort;
  return [...list].sort((a, b) => {
    const av = key === 'density' ? density(a) : key === 'name' ? a.name : a[key];
    const bv = key === 'density' ? density(b) : key === 'name' ? b.name : b[key];
    if (typeof av === 'string') return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });
}

function renderRegions() {
  const rows = sortedProvinces();
  const total = totalPopulationThousands();
  const arrow = (key) => (regionSort.key === key ? (regionSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const body = rows.map((p) => `<tr data-province="${p.name}" class="${selectedProvince === p.name ? 'selected' : ''}">
    <td>${p.name}</td><td class="num">${formatPopThousands(p.pop)}</td>
    <td class="num">${formatNumber(p.area)} km²</td><td class="num">${formatNumber(Math.round(density(p)))} /km²</td></tr>`).join('');
  const detail = selectedProvince
    ? (() => {
      const p = PROVINCES.find((x) => x.name === selectedProvince);
      const share = ((p.pop / total) * 100).toFixed(1);
      const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.name === p.name) + 1;
      return `<section class="card detail" aria-live="polite">
        <h3>${p.name}</h3>
        <dl>
          <div><dt>Population (2024)</dt><dd>${formatPopThousands(p.pop)} — ${share}% of Indonesia, rank #${rank} of 38</dd></div>
          <div><dt>Land area</dt><dd>${formatNumber(p.area)} km²</dd></div>
          <div><dt>Density</dt><dd>${formatNumber(Math.round(density(p)))} people per km² (national average: 148)</dd></div>
        </dl>
        <p class="source">Source: BPS, mid-2024 projection; area: BPS.</p>
      </section>`;
    })()
    : `<section class="card detail"><h3>Pick a province</h3><p>Click any row in the table to see that province's population, area and density here.</p></section>`;
  return `
  <header class="page-head"><p class="eyebrow">Regions</p><h1>All 38 provinces</h1>
  <p class="lede">From West Java's 49.9 million people to North Kalimantan's 727 thousand. Search, sort by any column, or click a row for the detail. The 38 provinces together hold ${(total / 1000).toFixed(1)} million people.</p></header>
  <div class="region-tools">
    <label class="search">Search a province
      <input id="region-search" type="search" placeholder="e.g. Papua, Java, Bali…" value="${regionQuery.replace(/"/g, '&quot;')}" autocomplete="off">
    </label>
    <button type="button" class="btn" id="download-csv">Download this table (CSV)</button>
  </div>
  <div class="regions-layout">
    <div class="table-wrap">
      <table class="data-table provinces">
        <thead><tr>
          <th><button type="button" data-sort="name">Province${arrow('name')}</button></th>
          <th><button type="button" data-sort="pop">Population${arrow('pop')}</button></th>
          <th><button type="button" data-sort="area">Area${arrow('area')}</button></th>
          <th><button type="button" data-sort="density">Density${arrow('density')}</button></th>
        </tr></thead>
        <tbody>${body || '<tr><td colspan="4">No province matches that search.</td></tr>'}</tbody>
      </table>
      <p class="source">Source: BPS, mid-2024 projections (rounded to the nearest thousand); densities computed from BPS land areas.</p>
    </div>
    ${detail}
  </div>`;
}

function downloadProvincesCsv() {
  const lines = ['Province,Population (people),Area (km2),Density (people per km2)'];
  for (const p of sortedProvinces()) {
    lines.push(`"${p.name}",${p.pop * 1000},${p.area},${Math.round(density(p))}`);
  }
  const blob = new Blob([`${lines.join('\n')}\n`], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-provinces-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ---- Method ----

function renderMethod() {
  return `
  <header class="page-head"><p class="eyebrow">Sources &amp; method</p><h1>Where every number comes from</h1>
  <p class="lede">AngkaNusa is an independent explainer, not a government site. Every figure on it is taken from an official release, and this page names the release, the year and the caveats.</p></header>
  <section class="card">
    <h3>Sources</h3>
    <ul class="sources">
      <li><strong>Badan Pusat Statistik (BPS)</strong> — population, GDP, inflation, unemployment, poverty, Human Development Index, life expectancy, trade, tourism and provincial figures. The national statistics office of Indonesia. Figures are the latest release available as of November 2026.</li>
      <li><strong>Bank Indonesia</strong> — the rupiah–US dollar reference rate used to convert nominal GDP (Rp 15,840 per US$, 2024 average).</li>
      <li><strong>APJII (Indonesian Internet Service Providers Association)</strong> — internet users, 2024 survey: 221.56 million users, 79.5% of the population.</li>
    </ul>
  </section>
  <section class="card">
    <h3>How the figures are handled</h3>
    <ul class="sources">
      <li>Province populations are BPS mid-2024 projections, rounded to the nearest thousand; their sum is 281.5 million, within rounding of the national projection of 281.6 million.</li>
      <li>Densities are computed here from population divided by BPS land area, and rounded to whole people per km².</li>
      <li>Growth, inflation and unemployment are year-on-year rates; poverty is measured in March and September rounds each year.</li>
      <li>Life expectancy uses the BPS series as revised in 2022; earlier years are not shown, so the series is not mixed across methods.</li>
      <li>Nothing on this site is fetched from the network: all data, charts and styles ship with the page, and the site works offline.</li>
    </ul>
  </section>
  <section class="card">
    <h3>About AngkaNusa</h3>
    <p>AngkaNusa — "angka" is Indonesian for "number", "nusa" for "island" — was built as an original statistics explainer for the make.fun national statistics bounty. It is not affiliated with BPS or any government body. If a figure here disagrees with a newer BPS release, the BPS release is right.</p>
    <p>Built with plain HTML, CSS and JavaScript. No trackers, no cookies, no network requests.</p>
  </section>`;
}

// ---- Page bindings ----

function rerender() {
  render();
}

function bindPage(route) {
  if (route === 'population') {
    document.querySelectorAll('[data-range]').forEach((btn) => {
      btn.addEventListener('click', () => { popRange = btn.dataset.range; rerender(); });
    });
  }
  if (route === 'economy') {
    document.querySelectorAll('[data-gdp]').forEach((btn) => {
      btn.addEventListener('click', () => { gdpMode = btn.dataset.gdp; rerender(); });
    });
    document.querySelectorAll('[data-cur]').forEach((btn) => {
      btn.addEventListener('click', () => { currency = btn.dataset.cur; rerender(); });
    });
  }
  if (route === 'regions') {
    const search = document.getElementById('region-search');
    search.addEventListener('input', () => {
      regionQuery = search.value;
      const main = document.getElementById('page');
      const pos = search.selectionStart;
      render();
      const next = document.getElementById('region-search');
      next.focus();
      next.setSelectionRange(pos, pos);
    });
    document.querySelectorAll('[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (regionSort.key === key) regionSort.dir *= -1;
        else regionSort = { key, dir: key === 'name' ? 1 : -1 };
        rerender();
      });
    });
    document.querySelectorAll('tr[data-province]').forEach((row) => {
      row.addEventListener('click', () => {
        selectedProvince = row.dataset.province;
        rerender();
      });
    });
    document.getElementById('download-csv').addEventListener('click', downloadProvincesCsv);
  }
}
