import {evaluateAllVisualizations} from './visualizations.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';
function node(document, tag, text = '') { const element = document.createElement(tag); if (text) element.textContent = text; return element; }
function textNode(document, text) { return document.createTextNode(String(text)); }
function svgNode(document, tag) { return document.createElementNS(SVG_NS, tag); }
function formatValue(value, locale) { return value === null || value === undefined ? '—' : new Intl.NumberFormat(locale === 'pl' ? 'pl-PL' : 'en-US', {maximumFractionDigits: 2}).format(value); }
function unitSuffix(unit = '') { const text = String(unit ?? ''); if (!text || text.startsWith(' ') || /^[%‰°]/.test(text)) return text; return ` ${text}`; }
function metricValue(value, locale, unit = '') { return `${formatValue(value, locale)}${value === null || value === undefined ? '' : unitSuffix(unit)}`; }
function historyUnit(history = []) { return history.find((observation) => observation?.unit)?.unit ?? ''; }
function formatChange(start, latest, locale, unit = '') { if (typeof start !== 'number' || typeof latest !== 'number') return '—'; const delta = latest - start; const pct = start === 0 ? null : (delta / Math.abs(start)) * 100; return `${formatValue(delta, locale)}${unitSuffix(unit)}${pct === null ? '' : ` (${formatValue(pct, locale)}%)`}`; }

export function renderProfile(container, {country, indicator, observation, region, regionalObservation, locale, t}) {
  container.replaceChildren();
  const title = node(container.ownerDocument, 'h3', country.names[locale] ?? country.name);
  const meta = node(container.ownerDocument, 'p', `${country.code} · M49 ${country.m49} · ${country.continent}`);
  meta.className = 'muted';
  container.append(title, meta);
  const grid = node(container.ownerDocument, 'div'); grid.className = 'profile-grid';
  const cards = [
    [t('profile.country'), country.type === 'territory' ? (locale === 'pl' ? 'Terytorium / obszar' : 'Territory / area') : (locale === 'pl' ? 'Kraj / obszar' : 'Country / area')],
    [t('profile.coverage'), `${country.coverage} / ${Object.keys(country.observations).length}`],
    [t('profile.regionState'), region?.id === country.code ? t('profile.national') : region?.coverage === 'unavailable' ? t('profile.regionUnavailable') : t('profile.regionAvailable')],
    [t('profile.source'), observation.value === null ? '—' : t(indicator.labelKey)]
  ];
  for (const [label, value] of cards) { const card = node(container.ownerDocument, 'div'); card.className = 'profile-card'; const small = node(container.ownerDocument, 'span', label); small.className = 'eyebrow'; card.append(small, node(container.ownerDocument, 'strong', value)); grid.append(card); }
  container.append(grid);
  const value = node(container.ownerDocument, 'p'); value.className = 'profile-value'; value.append(textNode(container.ownerDocument, t(indicator.labelKey)), textNode(container.ownerDocument, ` ${formatValue(observation.value, locale)}${observation.value === null ? '' : indicator.unit}`));
  const regional = node(container.ownerDocument, 'p'); regional.className = 'regional-evidence'; const regionalSource = regionalObservation?.sourceId === 'gusBdl' ? ` · ${t('profile.regionalSource')}` : ''; regional.append(node(container.ownerDocument, 'strong', `${t('profile.regionalMetric')}: ${t('regional.population')}`), textNode(container.ownerDocument, ` · ${regionalObservation?.period ?? '—'} · ${formatValue(regionalObservation?.value ?? null, locale)}${regionalObservation?.value === null || regionalObservation?.value === undefined ? '' : ` ${regionalObservation.unit}`}${regionalSource}`));
  container.append(value, regional);
}

export function renderChart(container, countries, indicator, locale, t, {period = '2025', observations = (country) => country.observations[indicator.id], history = []} = {}) {
  container.replaceChildren();
  const heading = node(container.ownerDocument, 'h3', t(indicator.labelKey));
  const hint = node(container.ownerDocument, 'p', `${t('view.chartHint')} · ${period}`); hint.className = 'muted';
  const svg = svgNode(container.ownerDocument, 'svg'); svg.setAttribute('viewBox', '0 0 720 300'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', t(indicator.labelKey));
  const values = countries.map((country) => ({country, value: observations(country)?.value}));
  const available = values.filter((entry) => entry.value !== null && entry.value !== undefined);
  const min = Math.min(0, ...available.map((entry) => entry.value)); const max = Math.max(1, ...available.map((entry) => entry.value)); const range = max - min || 1;
  const axis = svgNode(container.ownerDocument, 'line'); axis.setAttribute('x1', '40'); axis.setAttribute('y1', '250'); axis.setAttribute('x2', '700'); axis.setAttribute('y2', '250'); axis.setAttribute('class', 'chart-axis'); svg.append(axis);
  values.forEach((entry, index) => { const x = 70 + index * Math.max(48, 600 / Math.max(values.length, 1)); const value = entry.value; const bar = svgNode(container.ownerDocument, 'rect'); const height = value === null || value === undefined ? 0 : Math.max(2, ((value - min) / range) * 180); bar.setAttribute('x', String(x)); bar.setAttribute('y', String(245 - height)); bar.setAttribute('width', '30'); bar.setAttribute('height', String(height)); bar.setAttribute('class', value === null || value === undefined ? 'bar missing' : 'bar'); bar.setAttribute('tabindex', '0'); bar.setAttribute('role', 'img'); bar.setAttribute('aria-label', `${entry.country.names[locale] ?? entry.country.name}: ${formatValue(value, locale)}${value === null || value === undefined ? '' : indicator.unit}`); const title = svgNode(container.ownerDocument, 'title'); title.textContent = bar.getAttribute('aria-label'); bar.append(title); svg.append(bar); const label = svgNode(container.ownerDocument, 'text'); label.setAttribute('x', String(x + 15)); label.setAttribute('y', '272'); label.setAttribute('text-anchor', 'middle'); label.setAttribute('class', 'chart-label'); label.textContent = entry.country.code; svg.append(label); });
  container.append(heading, hint, svg);
  const historyHeading = node(container.ownerDocument, 'h4', `${t('control.period')} · ${indicator.labelKey ? t(indicator.labelKey) : ''}`);
  const historyTable = node(container.ownerDocument, 'table'); historyTable.className = 'evidence-table history-table'; historyTable.append(node(container.ownerDocument, 'caption', `${t(indicator.labelKey)} · ${t('control.period')}`));
  const historyHead = node(container.ownerDocument, 'thead'); const historyRow = node(container.ownerDocument, 'tr'); for (const label of [t('control.period'), t(indicator.labelKey), t('profile.source')]) historyRow.append(node(container.ownerDocument, 'th', label)); historyHead.append(historyRow); historyTable.append(historyHead);
  const historyBody = node(container.ownerDocument, 'tbody'); for (const observation of history) { const row = node(container.ownerDocument, 'tr'); for (const cell of [observation.period, metricValue(observation.value, locale, observation.unit ?? indicator.unit), observation.value === null ? t('status.noData') : 'World Bank']) row.append(node(container.ownerDocument, 'td', cell)); historyBody.append(row); } historyTable.append(historyBody); container.append(historyHeading, historyTable);
}

export function renderTable(container, countries, indicator, locale, t, {period = '2025', observationFor = (country) => country.observations[indicator.id]} = {}) {
  container.replaceChildren();
  const heading = node(container.ownerDocument, 'h3', t(indicator.labelKey));
  const hint = node(container.ownerDocument, 'p', t('view.tableHint')); hint.className = 'muted';
  const table = node(container.ownerDocument, 'table'); table.className = 'evidence-table'; table.append(node(container.ownerDocument, 'caption', `${t(indicator.labelKey)} · ${t('control.period')}`));
  const thead = node(container.ownerDocument, 'thead'); const header = node(container.ownerDocument, 'tr');
  for (const label of [t('profile.country'), 'ISO3', 'M49', t(indicator.labelKey), t('control.period'), t('profile.source')]) header.append(node(container.ownerDocument, 'th', label));
  thead.append(header); table.append(thead);
  const body = node(container.ownerDocument, 'tbody');
  for (const country of countries) { const observation = observationFor(country); const row = node(container.ownerDocument, 'tr'); const cells = [country.names[locale] ?? country.name, country.code, country.m49, `${formatValue(observation.value, locale)}${observation.value === null ? '' : indicator.unit}`, period, observation.value === null ? t('status.noData') : 'World Bank']; for (const cell of cells) row.append(node(container.ownerDocument, 'td', cell)); body.append(row); }
  table.append(body); container.append(heading, hint, table);
}

export function renderText(container, country, indicator, observation, source, locale, t) {
  container.replaceChildren();
  const heading = node(container.ownerDocument, 'h3', t(indicator.labelKey));
  const intro = node(container.ownerDocument, 'p', `${country.names[locale] ?? country.name} · ${observation.period} · ${observation.frequency}`);
  const evidence = node(container.ownerDocument, 'p', observation.value === null ? t('status.noData') : `${t(indicator.labelKey)}: ${formatValue(observation.value, locale)}${indicator.unit}.`);
  const definition = node(container.ownerDocument, 'p', indicator.definition); definition.className = 'muted';
  const sourceLine = node(container.ownerDocument, 'p'); sourceLine.className = 'source-line'; sourceLine.append(textNode(container.ownerDocument, source.title + ' · ')); const link = node(container.ownerDocument, 'a', t('source.open')); link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; sourceLine.append(link);
  container.append(heading, intro, evidence, definition, sourceLine);
}

export function renderReport(container, country, indicators, locale, t, {historyFor, regionalHistory = [], tourism = {}, infrastructure = {}, sources = [], regionLabel = ''} = {}) {
  container.replaceChildren();
  const heading = node(container.ownerDocument, 'h3', t('report.title'));
  const intro = node(container.ownerDocument, 'p', `${country.names[locale] ?? country.name} · ${t('report.actual')}`); intro.className = 'muted';
  const table = node(container.ownerDocument, 'table'); table.className = 'evidence-table report-table'; table.append(node(container.ownerDocument, 'caption', t('report.title')));
  const head = node(container.ownerDocument, 'thead'); const headRow = node(container.ownerDocument, 'tr'); for (const label of [t('report.metric'), t('report.start'), t('report.latest'), t('report.change'), t('profile.source')]) headRow.append(node(container.ownerDocument, 'th', label)); head.append(headRow); table.append(head);
  const body = node(container.ownerDocument, 'tbody');
  for (const indicator of indicators) {
    const history = historyFor(indicator) ?? []; const start = history[0]?.value; const latest = history.at(-1)?.value; const row = node(container.ownerDocument, 'tr');
    const unit = historyUnit(history) || indicator.unit;
    for (const cell of [t(indicator.labelKey), metricValue(start, locale, unit), metricValue(latest, locale, unit), formatChange(start, latest, locale, unit), latest === null || latest === undefined ? t('status.noData') : 'World Bank']) row.append(node(container.ownerDocument, 'td', cell));
    body.append(row);
  }
  if (regionalHistory.length && regionalHistory.some((observation) => observation.value !== null)) {
    const start = regionalHistory[0]?.value; const latest = regionalHistory.at(-1)?.value; const row = node(container.ownerDocument, 'tr');
    const unit = historyUnit(regionalHistory);
    for (const cell of [`${t('report.regional')} · ${t('regional.population')}`, metricValue(start, locale, unit), metricValue(latest, locale, unit), formatChange(start, latest, locale, unit), 'Statistics Poland · BDL']) row.append(node(container.ownerDocument, 'td', cell));
    body.append(row);
  }
  const tourismLabels = {bedPlacesPer1000: 'regional.tourismBeds', nightsPer1000: 'regional.tourismNights', touristsPer1000: 'regional.tourismTourists'};
  for (const [metric, labelKey] of Object.entries(tourismLabels)) {
    const history = tourism[metric] ?? []; if (!history.some((observation) => observation.value !== null)) continue;
    const start = history[0]?.value; const latest = history.at(-1)?.value; const row = node(container.ownerDocument, 'tr');
    const unit = historyUnit(history);
    for (const cell of [t(labelKey), metricValue(start, locale, unit), metricValue(latest, locale, unit), formatChange(start, latest, locale, unit), 'Statistics Poland']) row.append(node(container.ownerDocument, 'td', cell));
    body.append(row);
  }
  const infrastructureLabels = {passengerCarsPer1000: 'regional.carsPer1000'};
  for (const [metric, labelKey] of Object.entries(infrastructureLabels)) {
    const history = infrastructure[metric] ?? []; if (!history.some((observation) => observation.value !== null)) continue;
    const start = history[0]?.value; const latest = history.at(-1)?.value; const row = node(container.ownerDocument, 'tr');
    const unit = historyUnit(history);
    for (const cell of [t(labelKey), metricValue(start, locale, unit), metricValue(latest, locale, unit), formatChange(start, latest, locale, unit), 'Statistics Poland']) row.append(node(container.ownerDocument, 'td', cell));
    body.append(row);
  }
  table.append(body);
  const appendixHeading = node(container.ownerDocument, 'h4', t('report.sourceAppendix')); const appendix = node(container.ownerDocument, 'ul'); appendix.className = 'source-appendix';
  for (const source of sources.filter(Boolean)) { const item = node(container.ownerDocument, 'li'); const link = node(container.ownerDocument, 'a', source.title); link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; item.append(link, textNode(container.ownerDocument, ` · ${source.provider} · ${source.period ?? source.retrievedAt ?? ''}`)); if (source.archiveUrl) { const archive = node(container.ownerDocument, 'a', ' archive'); archive.href = source.archiveUrl; archive.target = '_blank'; archive.rel = 'noopener noreferrer'; item.append(archive); } appendix.append(item); }
  const note = node(container.ownerDocument, 'p', `${t('report.coverageNote')}: ${t('status.noData')}`); note.className = 'muted';
  const capabilities = evaluateAllVisualizations({time: true, quantitative: true, category: true, series: indicators.length > 1, singleQuantitative: true}); const supported = capabilities.filter((entry) => entry.supported); const capabilityDetails = node(container.ownerDocument, 'details'); capabilityDetails.className = 'capability-registry'; const summary = node(container.ownerDocument, 'summary', `${t('report.capabilities')} · ${supported.length}/${capabilities.length}`); capabilityDetails.append(summary); const capabilityNote = node(container.ownerDocument, 'p', t('report.capabilityNote')); capabilityDetails.append(capabilityNote); const unsupported = node(container.ownerDocument, 'ul'); for (const entry of capabilities.filter((candidate) => !candidate.supported)) { const item = node(container.ownerDocument, 'li'); item.append(node(container.ownerDocument, 'strong', entry.id), textNode(container.ownerDocument, ` — ${entry.reason}`)); unsupported.append(item); } capabilityDetails.append(unsupported);
  container.append(heading, intro, table, appendixHeading, appendix, note, capabilityDetails);
}
