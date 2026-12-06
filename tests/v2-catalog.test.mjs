import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {availableHistoryCount, catalogMetadata, getCountry, getHistory, getIndicator, getObservation, listContinents, listPeriods, searchCountries, sourceRegistry} from '../v2/src/catalog.mjs';
import {getRegionalInfrastructureObservation, getRegionalObservation, getRegionalSource, getRegionalTourismObservation, listRegions} from '../v2/src/regions.mjs';
import {mapViewBox} from '../v2/src/map.mjs';
import {investorReportPayload, recordsToCsv, reportPayload} from '../v2/src/export.mjs';
import {evaluateAllVisualizations, evaluateVisualization, listVisualizationTypes} from '../v2/src/visualizations.mjs';
import {defaultStudioState, moveStudioWidget, normalizeStudioState, rendererStatus, studioPayload, toggleStudioWidget} from '../v2/src/studio.mjs';

test('V2 catalog preserves the complete country spine and explicit missingness', () => {
  assert.equal(catalogMetadata.countryCount, 248);
  assert.ok(listContinents().includes('Europe'));
  const poland = getCountry('POL');
  assert.equal(poland.name, 'Poland');
  assert.equal(poland.names.pl, 'Polska');
  assert.equal(poland.observations.gdpGrowth.period, '2025');
  assert.equal(poland.observations.gdpPerCapita.period, '2025');
  assert.ok(poland.observations.gdpPerCapita.value > 0);
  assert.equal(getCountry('ALA').observations.gdpGrowth.value, null);
  assert.equal(getIndicator('gdpPerCapita').worldBankCode, 'NY.GDP.PCAP.CD');
  assert.equal(getIndicator('population').worldBankCode, 'SP.POP.TOTL');
  assert.ok(getObservation('POL', 'population', '2025').value > 0);
  assert.equal(getIndicator('lifeExpectancy').worldBankCode, 'SP.DYN.LE00.IN');
  assert.ok(getObservation('POL', 'lifeExpectancy', '2024').value > 0);
  assert.equal(searchCountries('616')[0].code, 'POL');
  assert.deepEqual(listPeriods(), ['2020', '2021', '2022', '2023', '2024', '2025']);
  assert.equal(getHistory('POL', 'gdpGrowth').length, 6);
  assert.equal(getObservation('POL', 'gdpGrowth', '2024').period, '2024');
  assert.equal(getObservation('POL', 'gdpPerCapita', '2025').unit, ' USD / person');
  assert.ok(availableHistoryCount('gdpGrowth', '2024') > 100);
});

test('V2 indicator metadata is source-linked and region gaps are not inferred', () => {
  const definition = getIndicator('unemployment');
  assert.equal(definition.worldBankCode, 'SL.UEM.TOTL.ZS');
  assert.equal(sourceRegistry.worldBank.period, '2025');
  const regions = listRegions('POL');
  assert.deepEqual(regions.map((region) => region.id), ['POL', 'PL-PM', 'PL-GD']);
  assert.equal(regions[1].coverage, 'available');
  assert.equal(getRegionalSource(regions[1]).status, 'actual');
  assert.equal(getRegionalObservation('PL-PM', '2024').value, 2359493);
  assert.equal(getRegionalObservation('PL-GD', '2024').value, 488651);
  assert.equal(getRegionalTourismObservation('POL', 'nightsPer1000').value, 2599.6);
  assert.equal(getRegionalTourismObservation('POL', 'nightsPer1000', '2023').value, 2461.6);
  assert.equal(getRegionalTourismObservation('PL-PM', 'nightsPer1000').value, 4625.1);
  assert.equal(getRegionalTourismObservation('PL-PM', 'touristsPer1000', '2023').value, 1469.1);
  assert.equal(getRegionalTourismObservation('PL-PM', 'nightsPer1000').unit, 'nights / 1,000 residents');
  assert.equal(getRegionalTourismObservation('PL-GD', 'nightsPer1000').value, null);
  assert.equal(sourceRegistry.gusTourism.period, '2023–2024');
  assert.ok(sourceRegistry.gusTourism.archiveUrl.includes('regiony_polski_2024.pdf'));
  assert.equal(getRegionalInfrastructureObservation('POL', 'passengerCarsPer1000').value, 612);
  assert.equal(getRegionalInfrastructureObservation('PL-PM', 'passengerCarsPer1000').value, 584);
  assert.equal(getRegionalInfrastructureObservation('PL-PM', 'passengerCarsPer1000').unit, 'cars / 1,000 residents');
  assert.equal(getRegionalInfrastructureObservation('PL-GD', 'passengerCarsPer1000').value, null);
  assert.equal(sourceRegistry.gusInfrastructure.period, '2024');
});

test('V2 map and exports have deterministic, accessible-safe boundaries', async () => {
  const geometry = JSON.parse(await readFile('v2/data/natural-earth-countries-110m.json', 'utf8'));
  assert.equal(geometry.type, 'FeatureCollection');
  assert.ok(geometry.features.length >= 170);
  assert.match(mapViewBox(1.5), /^120 60 480 240$/);
  const csv = recordsToCsv([{country: '=unsafe', iso3: 'POL', m49: '616', indicator: 'x', value: 1, unit: '%', period: '2025', status: 'actual', source: 'https://example.test'}]);
  assert.match(csv, /'=unsafe/);
  const payload = reportPayload({country: getCountry('POL'), indicator: getIndicator('gdpGrowth'), observation: getCountry('POL').observations.gdpGrowth, source: sourceRegistry.worldBank, locale: 'en', regionalEvidence: getRegionalObservation('PL-PM', '2024'), regionalSource: sourceRegistry.gusBdl});
  assert.equal(payload.schema, 'fincore-v2-country-evidence-v1');
  assert.equal(payload.geography.iso3, 'POL');
  assert.equal(payload.regionalEvidence.observation.value, 2359493);
  const report = investorReportPayload({country: getCountry('POL'), indicators: [getIndicator('gdpGrowth')], periods: ['2020', '2025'], rows: [{indicator: 'gdpGrowth', observations: []}], sources: [sourceRegistry.worldBank], locale: 'en'});
  assert.equal(report.schema, 'fincore-v2-investor-report-v1');
  assert.equal(report.geography.iso3, 'POL');
});

test('V2 visualization registry explains valid and invalid data shapes', () => {
  assert.equal(listVisualizationTypes().length, 38);
  assert.ok(evaluateVisualization('line', {time: true, quantitative: true}).supported);
  const pyramid = evaluateVisualization('population-pyramid', {age: true, quantitative: true});
  assert.equal(pyramid.supported, false);
  assert.deepEqual(pyramid.missing, ['sex']);
  assert.match(pyramid.reason, /sex/);
  const shape = evaluateAllVisualizations({time: true, quantitative: true, category: true});
  assert.ok(shape.find((entry) => entry.id === 'table')?.supported);
  assert.ok(shape.find((entry) => entry.id === 'line')?.supported);
  assert.equal(shape.filter((entry) => entry.supported).length, 14);
});

test('V2 studio state is bounded, reorderable and exportable', () => {
  const defaults = defaultStudioState();
  assert.deepEqual(defaults.map((widget) => widget.visualizationId), ['report', 'table', 'line', 'bar']);
  const normalized = normalizeStudioState([{visualizationId: 'line'}, {visualizationId: 'line'}, {visualizationId: 'not-real'}]);
  assert.deepEqual(normalized.map((widget) => widget.visualizationId), ['line']);
  assert.deepEqual(moveStudioWidget(defaults, 'bar', -1).map((widget) => widget.visualizationId), ['report', 'table', 'bar', 'line']);
  assert.deepEqual(toggleStudioWidget(defaults, 'scatter').at(-1).visualizationId, 'scatter');
  const payload = studioPayload({country: getCountry('POL'), regionId: 'PL-PM', locale: 'en', widgets: defaults});
  assert.equal(payload.schema, 'fincore-v2-studio-layout-v1');
  assert.equal(payload.geography.regionId, 'PL-PM');
  assert.equal(payload.widgets[0].order, 0);
  assert.equal(rendererStatus('line'), 'ready');
  assert.equal(rendererStatus('area'), 'ready');
  assert.equal(rendererStatus('donut'), 'ready');
  assert.equal(rendererStatus('lollipop'), 'ready');
  assert.equal(rendererStatus('histogram'), 'ready');
  assert.equal(rendererStatus('gauge'), 'ready');
  assert.equal(rendererStatus('multi-line'), 'ready');
  assert.equal(rendererStatus('scatter'), 'staged');
});
