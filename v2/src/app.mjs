import {catalogMetadata, getCountry, getHistory, getIndicator, getObservation, listContinents, listIndicators, listPeriods, rankCountries, searchCountries, sourceRegistry} from './catalog.mjs';
import {getRegionalHistory, getRegionalInfrastructureHistory, getRegionalInfrastructureObservation, getRegionalObservation, getRegionalTourismHistory, getRegionalTourismObservation, listRegions, getRegionalSource} from './regions.mjs';
import {loadWorldGeometry, loadWorldPlaces, renderWorldMap, setMapZoom} from './map.mjs';
import {renderChart, renderProfile, renderReport, renderTable, renderText} from './views.mjs';
import {downloadText, investorReportPayload, recordsToCsv, reportPayload} from './export.mjs';
import {normalizeLocale, translate} from './i18n.mjs';
import {defaultStudioState, moveStudioWidget, normalizeStudioState, renderStudio, studioPayload, toggleStudioWidget} from './studio.mjs';
import {domainForIndicator, evidenceForDomain, indicatorsForDomain, listDomains, taxonomyCoverage} from './taxonomy.mjs';

const savedLocale = typeof localStorage === 'undefined' ? '' : localStorage.getItem('fincore-v2-locale');
const browserLocale = typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('pl') ? 'pl' : 'en';
let savedStudio = [];
try { savedStudio = typeof localStorage === 'undefined' ? [] : JSON.parse(localStorage.getItem('fincore-v2-studio') || 'null'); } catch { savedStudio = []; }
const state = {locale: normalizeLocale(savedLocale || browserLocale), query: '', continent: '', selectedCode: 'POL', selectedIndicator: 'gdpGrowth', period: catalogMetadata.observationPeriod, selectedRegionId: 'POL', view: 'map', comparisonCodes: [], mapZoom: 1, geometry: null, places: null, studioWidgets: normalizeStudioState(savedStudio)};
const $ = (id) => document.getElementById(id);
const t = (key, values = {}) => translate(key, state.locale, values);
const number = (value) => value === null || value === undefined ? '—' : new Intl.NumberFormat(state.locale === 'pl' ? 'pl-PL' : 'en-US', {maximumFractionDigits: 2}).format(value);

function setText(id, key, values) { const element = $(id); if (element) element.textContent = t(key, values); }
function selectedCountry() { return getCountry(state.selectedCode) ?? getCountry('POL'); }
function selectedIndicator() { return getIndicator(state.selectedIndicator) ?? getIndicator('gdpGrowth'); }
function selectedRegion() { return listRegions(state.selectedCode).find((region) => region.id === state.selectedRegionId) ?? listRegions(state.selectedCode)[0] ?? {id: state.selectedCode, coverage: 'available', sourceId: 'unM49'}; }
function countryLabel(country) { return country.names[state.locale] ?? country.name; }
function regionalSource(region) { const source = getRegionalSource(region); return source ? {...source, url: region?.bdlId ? source.url.replace('{bdlId}', region.bdlId) : source.url} : null; }
function taxonomyEvidence(evidenceId, countryCode, regionId, period) {
  if (evidenceId === 'directoryClassification') return {value: getCountry(countryCode)?.m49 ?? null};
  if (evidenceId === 'geometry') return {value: state.geometry?.features?.some((feature) => String(feature.properties?.ISO_A3 || feature.properties?.ADM0_A3 || feature.properties?.SU_A3 || '').toUpperCase() === String(countryCode).toUpperCase()) ? true : null};
  if (evidenceId === 'capital') return {value: state.places?.features?.find((feature) => Number(feature.properties?.adm0cap) === 1 && String(feature.properties?.adm0_a3 || '').toUpperCase() === String(countryCode).toUpperCase())?.properties?.name ?? null};
  if (evidenceId === 'regionalPopulation') return getRegionalObservation(regionId, period);
  if (evidenceId === 'tourismBeds') return getRegionalTourismObservation(regionId, 'bedPlacesPer1000', period);
  if (evidenceId === 'tourismNights') return getRegionalTourismObservation(regionId, 'nightsPer1000', period);
  if (evidenceId === 'tourismTourists') return getRegionalTourismObservation(regionId, 'touristsPer1000', period);
  if (evidenceId === 'infrastructureCars') return getRegionalInfrastructureObservation(regionId, 'passengerCarsPer1000', period);
  return null;
}

function applyLocale() {
  document.documentElement.lang = state.locale;
  document.title = t('page.title');
  for (const button of document.querySelectorAll('[data-locale]')) { button.setAttribute('aria-pressed', String(button.dataset.locale === state.locale)); }
  setText('brand-kicker', 'brand.kicker'); setText('brand-name', 'brand.name'); setText('brand-sub', 'brand.sub'); setText('hero-eyebrow', 'hero.eyebrow'); setText('hero-title', 'hero.title'); setText('hero-body', 'hero.body'); setText('hero-badge', 'hero.badge');
  setText('explorer-heading', 'section.explorer'); setText('map-heading', 'section.map'); setText('profile-heading', 'section.profile'); setText('view-heading', 'section.view'); setText('compare-heading', 'section.compare'); setText('ranking-heading', 'ranking.title'); setText('ranking-intro', 'ranking.intro'); setText('studio-heading', 'studio.title'); setText('source-heading', 'source.title'); setText('taxonomy-heading', 'taxonomy.title'); setText('taxonomy-intro', 'taxonomy.intro'); setText('notice-v2', 'notice.v2'); setText('notice-cfo', 'notice.cfo');
  for (const link of document.querySelectorAll('[data-nav]')) link.textContent = t(`nav.${link.dataset.nav}`);
  const labels = {search: 'control.search', continent: 'control.continent', country: 'control.country', region: 'control.region', indicator: 'control.indicator', period: 'control.period'}; for (const [id, key] of Object.entries(labels)) { const label = document.querySelector(`label[for="${id}"]`); if (label) label.textContent = t(key); }
  setText('map-hint', 'view.mapHint'); setText('source-body', 'source.body'); setText('footer-source', 'footer.source'); setText('footer-rollback', 'footer.rollback');
  $('locale-en').textContent = 'EN'; $('locale-pl').textContent = 'PL';
  $('view-map').textContent = t('control.map'); $('view-chart').textContent = t('control.chart'); $('view-table').textContent = t('control.table'); $('view-text').textContent = t('control.text'); $('view-report').textContent = t('control.report'); $('add-peer').textContent = t('control.compare'); $('export-csv').textContent = t('control.exportCsv'); $('export-json').textContent = t('control.exportJson'); $('export-report').textContent = t('control.exportReport'); $('zoom-in').textContent = '+'; $('zoom-out').textContent = '−'; $('zoom-in').setAttribute('aria-label', t('control.zoomIn')); $('zoom-out').setAttribute('aria-label', t('control.zoomOut')); $('reset-map').textContent = t('control.reset');
  renderControls(); render();
}

function renderControls() {
  const continent = $('continent'); const current = continent.value; continent.replaceChildren(); continent.append(new Option(t('control.allContinents'), '')); for (const value of listContinents()) continent.append(new Option(value, value)); continent.value = listContinents().includes(current) ? current : state.continent; state.continent = continent.value;
  const indicators = $('indicator'); const previous = indicators.value || state.selectedIndicator; indicators.replaceChildren(); for (const definition of listIndicators()) indicators.append(new Option(t(definition.labelKey), definition.id)); indicators.value = previous; state.selectedIndicator = indicators.value;
  const period = $('period'); const previousPeriod = period.value || state.period; period.replaceChildren(); for (const value of [...listPeriods()].reverse()) period.append(new Option(value, value)); period.value = listPeriods().includes(previousPeriod) ? previousPeriod : state.period; state.period = period.value;
  const compare = $('compare-country'); const compareValue = compare.value; compare.replaceChildren(); compare.append(new Option(state.locale === 'pl' ? 'Wybierz kraj…' : 'Choose a country…', '')); for (const country of searchCountries('', '')) compare.append(new Option(`${countryLabel(country)} · ${country.code}`, country.code)); compare.value = compareValue;
  const region = $('region'); const previousRegion = state.selectedRegionId; region.replaceChildren(); for (const entity of listRegions(state.selectedCode)) region.append(new Option(t(entity.labelKey), entity.id)); region.value = listRegions(state.selectedCode).some((entity) => entity.id === previousRegion) ? previousRegion : state.selectedCode; state.selectedRegionId = region.value; renderTaxonomy();
}

function renderCountryResults() {
  const list = $('country-results'); list.replaceChildren(); const results = searchCountries(state.query, state.continent).slice(0, 60); $('result-count').textContent = `${results.length} / ${catalogMetadata.countryCount}`;
  for (const country of results) { const item = document.createElement('li'); const button = document.createElement('button'); button.type = 'button'; button.className = country.code === state.selectedCode ? 'country-result selected' : 'country-result'; button.textContent = `${countryLabel(country)} · ${country.code}`; button.addEventListener('click', () => { state.selectedCode = country.code; state.selectedRegionId = country.code; renderControls(); render(); }); item.append(button); list.append(item); }
}

function renderTaxonomy() {
  const container = $('taxonomy-tree'); if (!container) return;
  container.replaceChildren();
  const indicators = listIndicators(); const selected = selectedIndicator();
  $('taxonomy-count').textContent = `${listDomains().length} ${state.locale === 'pl' ? 'domen' : 'domains'}`;
  for (const domain of listDomains()) {
    const details = document.createElement('details'); details.className = `taxonomy-domain ${domain.status}`; details.open = domain.id === domainForIndicator(selected.id)?.id;
    const summary = document.createElement('summary'); summary.textContent = domain.label[state.locale] ?? domain.label.en;
    const badge = document.createElement('span'); badge.className = `taxonomy-status ${domain.status}`; badge.textContent = t(`taxonomy.${domain.status}`); summary.append(' ', badge); details.append(summary);
    const regionId = selectedRegion().id;
    const coverage = taxonomyCoverage(domain.id, {indicators, countryCode: state.selectedCode, period: state.period, getObservation, getEvidence: (evidenceId, countryCode, period) => taxonomyEvidence(evidenceId, countryCode, regionId, period)});
    const status = document.createElement('p'); status.className = 'taxonomy-coverage'; status.textContent = coverage.total ? t(domain.evidenceIds.length ? 'taxonomy.recordsAvailable' : 'taxonomy.available', {available: coverage.available, total: coverage.total}) : t(`taxonomy.${domain.status}`); details.append(status);
    const domainIndicators = indicatorsForDomain(domain.id, indicators);
    if (domainIndicators.length) {
      const list = document.createElement('ul'); list.className = 'taxonomy-indicators';
      for (const indicator of domainIndicators) { const item = document.createElement('li'); const button = document.createElement('button'); button.type = 'button'; button.className = `taxonomy-indicator${indicator.id === selected.id ? ' selected' : ''}`; button.setAttribute('aria-label', t('taxonomy.select', {label: t(indicator.labelKey)})); button.setAttribute('aria-pressed', String(indicator.id === selected.id)); button.textContent = t(indicator.labelKey); button.addEventListener('click', () => { state.selectedIndicator = indicator.id; renderControls(); render(); }); item.append(button); list.append(item); }
      details.append(list);
    }
    const domainEvidence = evidenceForDomain(domain.id);
    if (domainEvidence.length) {
      const evidenceList = document.createElement('ul'); evidenceList.className = 'taxonomy-evidence';
      for (const evidence of domainEvidence) {
        const record = coverage.records.find((entry) => entry.evidenceId === evidence.id); const item = document.createElement('li'); const label = document.createElement('span'); label.textContent = t(evidence.labelKey); const availability = document.createElement('span'); availability.className = record?.available ? 'taxonomy-evidence-available' : 'taxonomy-evidence-unavailable'; availability.textContent = record?.available ? t('taxonomy.evidenceAvailable') : t('taxonomy.evidenceUnavailable'); item.append(label, ' · ', availability); evidenceList.append(item);
      }
      details.append(evidenceList);
    }
    container.append(details);
  }
}

function renderRankings() {
  const list = $('ranking-list'); if (!list) return;
  list.replaceChildren();
  const indicator = selectedIndicator(); const rows = rankCountries(indicator.id, state.period, {limit: 10});
  if (!rows.length) { const empty = document.createElement('li'); empty.textContent = t('ranking.empty'); list.append(empty); return; }
  for (const [index, row] of rows.entries()) { const item = document.createElement('li'); item.className = row.country.code === state.selectedCode ? 'selected' : ''; item.setAttribute('aria-label', `${index + 1}. ${countryLabel(row.country)} · ${number(row.observation.value)}${indicator.unit}`); const rank = document.createElement('span'); rank.className = 'ranking-position'; rank.textContent = String(index + 1).padStart(2, '0'); const name = document.createElement('span'); name.className = 'ranking-name'; name.textContent = countryLabel(row.country); const value = document.createElement('strong'); value.className = 'ranking-value'; value.textContent = `${number(row.observation.value)}${indicator.unit}`; item.append(rank, name, value); list.append(item); }
}

function renderProfileAndViews() {
  const country = selectedCountry(); const indicator = selectedIndicator(); const observation = getObservation(country.code, indicator.id, state.period); const region = selectedRegion(); const source = sourceRegistry[indicator.sourceId] ?? sourceRegistry.worldBank;
  const regionObservation = region.id === country.code ? observation : {value: null, period: state.period, frequency: indicator.frequency, status: 'unavailable', sourceId: region.sourceId};
  const regionalObservation = getRegionalObservation(region.id, state.period);
  renderProfile($('profile'), {country, indicator, observation: regionObservation, regionalObservation, region, locale: state.locale, t});
  const comparison = [country, ...state.comparisonCodes.map(getCountry).filter(Boolean).filter((peer) => peer.code !== country.code)];
  $('view-map-panel').hidden = state.view !== 'map'; $('view-chart-panel').hidden = state.view !== 'chart'; $('view-table-panel').hidden = state.view !== 'table'; $('view-text-panel').hidden = state.view !== 'text'; $('view-report-panel').hidden = state.view !== 'report';
  const regionSource = regionalSource(region);
  const regionalHistory = getRegionalHistory(region.id); const hasRegionalEvidence = regionalHistory.some((observation) => observation.value !== null); const regionalEvidenceSource = regionSource?.id === 'gus-bdl' ? regionSource : sourceRegistry.gusBdl; const tourism = Object.fromEntries(['bedPlacesPer1000', 'nightsPer1000', 'touristsPer1000'].map((metric) => [metric, getRegionalTourismHistory(region.id, metric)])); const hasTourismEvidence = Object.values(tourism).some((history) => history.some((observation) => observation.value !== null)); const infrastructure = {passengerCarsPer1000: getRegionalInfrastructureHistory(region.id, 'passengerCarsPer1000')}; const hasInfrastructureEvidence = Object.values(infrastructure).some((history) => history.some((observation) => observation.value !== null)); const reportSources = [sourceRegistry.worldBank, hasRegionalEvidence ? regionalEvidenceSource : null, hasTourismEvidence ? sourceRegistry.gusTourism : null, hasInfrastructureEvidence ? sourceRegistry.gusInfrastructure : null].filter(Boolean);
  if (state.view === 'chart') renderChart($('view-chart-panel'), comparison, indicator, state.locale, t, {period: state.period, observations: (entry) => getObservation(entry.code, indicator.id, state.period), history: getHistory(country.code, indicator.id)}); if (state.view === 'table') renderTable($('view-table-panel'), comparison, indicator, state.locale, t, {period: state.period, observationFor: (entry) => getObservation(entry.code, indicator.id, state.period)}); if (state.view === 'text') renderText($('view-text-panel'), country, indicator, regionObservation, region.id === country.code ? source : regionSource, state.locale, t); if (state.view === 'report') renderReport($('view-report-panel'), country, listIndicators(), state.locale, t, {historyFor: (definition) => getHistory(country.code, definition.id), regionalHistory, tourism, infrastructure, sources: reportSources});
  const sourceLink = $('source-link'); sourceLink.href = (region.id === country.code ? source : regionSource).url; sourceLink.textContent = (region.id === country.code ? source : regionSource).title;
  $('profile-updated').textContent = t('profile.updated', {period: state.period, retrieved: catalogMetadata.historyRetrievedAt});
  const periodCoverage = comparison.length ? comparison.filter((entry) => getObservation(entry.code, indicator.id, state.period)?.value !== null).length : 0;
  $('coverage-summary').textContent = t('status.coverage', {available: periodCoverage, missing: comparison.length - periodCoverage});
  $('selection-summary').textContent = t('status.selected', {name: countryLabel(country)});
  $('region-status').textContent = region.coverage === 'unavailable' || regionalObservation.value === null ? t('status.noData') : t('status.available');
  const comparisonList = $('comparison-list'); comparisonList.replaceChildren(); if (comparison.length === 1) comparisonList.append(document.createTextNode(t('comparison.empty'))); else for (const peer of comparison.slice(1)) { const row = document.createElement('li'); const peerObservation = getObservation(peer.code, indicator.id, state.period); row.textContent = `${countryLabel(peer)} · ${number(peerObservation.value)}${peerObservation.value === null ? '' : indicator.unit}`; const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'inline-button'; remove.textContent = t('comparison.remove'); remove.addEventListener('click', () => { state.comparisonCodes = state.comparisonCodes.filter((code) => code !== peer.code); render(); }); row.append(' ', remove); comparisonList.append(row); }
  renderRankings();
}

function renderMap() {
  if (!state.geometry) { $('map-status').textContent = 'Loading geometry…'; return; }
  const summary = renderWorldMap($('world-map'), state.geometry, searchCountries('', ''), {selectedCode: state.selectedCode, indicatorId: state.selectedIndicator, period: state.period, getObservation, locale: state.locale, onSelect: (code) => { if (getCountry(code)) { state.selectedCode = code; state.selectedRegionId = code; renderControls(); render(); } }});
  $('map-status').textContent = t('status.map', {matched: summary.matched, total: summary.total}); setMapZoom($('world-map'), state.mapZoom);
}

function persistStudio() { if (typeof localStorage !== 'undefined') localStorage.setItem('fincore-v2-studio', JSON.stringify(state.studioWidgets)); }
function renderStudioPanel() {
  const country = selectedCountry(); const indicator = selectedIndicator(); const comparison = [country, ...state.comparisonCodes.map(getCountry).filter(Boolean).filter((peer) => peer.code !== country.code)];
  renderStudio($('studio-panel'), {widgets: state.studioWidgets, shape: {time: true, quantitative: true, category: true, series: true, singleQuantitative: true}, preview: {locale: state.locale, country, indicator, history: getHistory(country.code, indicator.id), series: comparison.map((entry) => ({code: entry.code, label: countryLabel(entry), history: getHistory(entry.code, indicator.id)})), comparison: comparison.map((entry) => ({code: entry.code, label: countryLabel(entry), value: getObservation(entry.code, indicator.id, state.period)?.value ?? null})), kpiValue: getObservation(country.code, indicator.id, state.period)?.value ?? null, kpiLabel: t(indicator.labelKey), kpiPeriod: state.period, reportRows: listIndicators().map((definition) => ({label: t(definition.labelKey), value: getHistory(country.code, definition.id).at(-1)?.value ?? null}))}, t, onAdd: (visualizationId) => { state.studioWidgets = toggleStudioWidget(state.studioWidgets, visualizationId); persistStudio(); renderStudioPanel(); }, onMove: (visualizationId, direction) => { state.studioWidgets = moveStudioWidget(state.studioWidgets, visualizationId, direction); persistStudio(); renderStudioPanel(); }, onRemove: (visualizationId) => { state.studioWidgets = toggleStudioWidget(state.studioWidgets, visualizationId); persistStudio(); renderStudioPanel(); }, onReset: () => { state.studioWidgets = defaultStudioState(); persistStudio(); renderStudioPanel(); }, onExport: () => { const payload = studioPayload({country: selectedCountry(), regionId: selectedRegion().id, locale: state.locale, widgets: state.studioWidgets}); downloadText(document, `fincore-v2-${selectedCountry().code}-studio-layout.json`, JSON.stringify(payload, null, 2), 'application/json'); }});
}

function render() { renderCountryResults(); renderMap(); renderTaxonomy(); renderProfileAndViews(); renderStudioPanel(); }

function wire() {
  $('search').addEventListener('input', (event) => { state.query = event.target.value; renderCountryResults(); });
  $('continent').addEventListener('change', (event) => { state.continent = event.target.value; renderCountryResults(); });
  $('indicator').addEventListener('change', (event) => { state.selectedIndicator = event.target.value; render(); });
  $('period').addEventListener('change', (event) => { state.period = event.target.value; render(); });
  $('region').addEventListener('change', (event) => { state.selectedRegionId = event.target.value; render(); });
  for (const button of document.querySelectorAll('[data-view]')) button.addEventListener('click', () => { state.view = button.dataset.view; for (const candidate of document.querySelectorAll('[data-view]')) candidate.setAttribute('aria-pressed', String(candidate === button)); render(); });
  $('add-peer').addEventListener('click', () => { const code = $('compare-country').value; if (code && code !== state.selectedCode && !state.comparisonCodes.includes(code)) state.comparisonCodes.push(code); $('compare-country').value = ''; render(); });
  $('zoom-in').addEventListener('click', () => { state.mapZoom = Math.min(3, state.mapZoom + 0.25); renderMap(); }); $('zoom-out').addEventListener('click', () => { state.mapZoom = Math.max(1, state.mapZoom - 0.25); renderMap(); }); $('reset-map').addEventListener('click', () => { state.mapZoom = 1; renderMap(); });
  $('export-csv').addEventListener('click', () => { const country = selectedCountry(); const indicator = selectedIndicator(); const rows = [country, ...state.comparisonCodes.map(getCountry).filter(Boolean)].map((entry) => { const observation = getObservation(entry.code, indicator.id, state.period); return {country: countryLabel(entry), iso3: entry.code, m49: entry.m49, indicator: indicator.worldBankCode, value: observation.value, unit: observation.unit, period: observation.period, status: observation.status, source: sourceRegistry[indicator.sourceId].url}; }); downloadText(document, `fincore-v2-${country.code}-${indicator.id}.csv`, recordsToCsv(rows), 'text/csv;charset=utf-8'); });
  $('export-json').addEventListener('click', () => { const country = selectedCountry(); const indicator = selectedIndicator(); const region = selectedRegion(); const observation = region.id === country.code ? getObservation(country.code, indicator.id, state.period) : {value: null, period: state.period, frequency: indicator.frequency, status: 'unavailable', sourceId: region.sourceId}; const payload = reportPayload({country, indicator, observation, source: region.id === country.code ? sourceRegistry[indicator.sourceId] : regionalSource(region), locale: state.locale, regionId: region.id, regionalEvidence: region.id === country.code ? null : getRegionalObservation(region.id, state.period), regionalSource: region.id === country.code ? null : regionalSource(region)}); downloadText(document, `fincore-v2-${country.code}-${indicator.id}.json`, JSON.stringify(payload, null, 2), 'application/json'); });
  $('export-report').addEventListener('click', () => { const country = selectedCountry(); const region = selectedRegion(); const regionSource = regionalSource(region); const rows = listIndicators().map((definition) => ({indicator: definition.id, observations: getHistory(country.code, definition.id)})); const regionalHistory = getRegionalHistory(region.id); const hasRegionalEvidence = regionalHistory.some((observation) => observation.value !== null); if (hasRegionalEvidence) rows.push({indicator: 'population', observations: regionalHistory}); const tourism = Object.fromEntries(['bedPlacesPer1000', 'nightsPer1000', 'touristsPer1000'].map((metric) => [metric, getRegionalTourismHistory(region.id, metric)])); const hasTourismEvidence = Object.values(tourism).some((history) => history.some((observation) => observation.value !== null)); for (const [metric, observations] of Object.entries(tourism)) if (observations.some((observation) => observation.value !== null)) rows.push({indicator: `tourism:${metric}`, observations}); const infrastructure = {passengerCarsPer1000: getRegionalInfrastructureHistory(region.id, 'passengerCarsPer1000')}; const hasInfrastructureEvidence = Object.values(infrastructure).some((history) => history.some((observation) => observation.value !== null)); for (const [metric, observations] of Object.entries(infrastructure)) if (observations.some((observation) => observation.value !== null)) rows.push({indicator: `infrastructure:${metric}`, observations}); const regionalEvidenceSource = regionSource?.id === 'gus-bdl' ? regionSource : sourceRegistry.gusBdl; const reportSources = [sourceRegistry.worldBank, hasRegionalEvidence ? regionalEvidenceSource : null, hasTourismEvidence ? sourceRegistry.gusTourism : null, hasInfrastructureEvidence ? sourceRegistry.gusInfrastructure : null].filter(Boolean); const payload = investorReportPayload({country, indicators: listIndicators(), periods: catalogMetadata.historyPeriods, rows, sources: reportSources, locale: state.locale, regionId: region.id}); downloadText(document, `fincore-v2-${country.code}-investor-report.json`, JSON.stringify(payload, null, 2), 'application/json'); });
  for (const button of document.querySelectorAll('[data-locale]')) button.addEventListener('click', () => { state.locale = normalizeLocale(button.dataset.locale); localStorage.setItem('fincore-v2-locale', state.locale); applyLocale(); });
}

async function init() { applyLocale(); wire(); try { [state.geometry, state.places] = await Promise.all([loadWorldGeometry(), loadWorldPlaces()]); render(); } catch (error) { $('map-status').textContent = error.message; } }
init();
