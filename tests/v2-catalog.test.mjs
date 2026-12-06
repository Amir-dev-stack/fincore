import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {availableHistoryCount, catalogMetadata, getCountry, getHistory, getIndicator, getObservation, listContinents, listPeriods, searchCountries, sourceRegistry} from '../v2/src/catalog.mjs';
import {listRegions, getRegionalSource} from '../v2/src/regions.mjs';
import {mapViewBox} from '../v2/src/map.mjs';
import {recordsToCsv, reportPayload} from '../v2/src/export.mjs';

test('V2 catalog preserves the complete country spine and explicit missingness', () => {
  assert.equal(catalogMetadata.countryCount, 248);
  assert.ok(listContinents().includes('Europe'));
  const poland = getCountry('POL');
  assert.equal(poland.name, 'Poland');
  assert.equal(poland.names.pl, 'Polska');
  assert.equal(poland.observations.gdpGrowth.period, '2025');
  assert.equal(getCountry('ALA').observations.gdpGrowth.value, null);
  assert.equal(searchCountries('616')[0].code, 'POL');
  assert.deepEqual(listPeriods(), ['2020', '2021', '2022', '2023', '2024', '2025']);
  assert.equal(getHistory('POL', 'gdpGrowth').length, 6);
  assert.equal(getObservation('POL', 'gdpGrowth', '2024').period, '2024');
  assert.ok(availableHistoryCount('gdpGrowth', '2024') > 100);
});

test('V2 indicator metadata is source-linked and region gaps are not inferred', () => {
  const definition = getIndicator('unemployment');
  assert.equal(definition.worldBankCode, 'SL.UEM.TOTL.ZS');
  assert.equal(sourceRegistry.worldBank.period, '2025');
  const regions = listRegions('POL');
  assert.deepEqual(regions.map((region) => region.id), ['POL', 'PL-PM', 'PL-GD']);
  assert.equal(regions[1].coverage, 'unavailable');
  assert.equal(getRegionalSource(regions[1]).status, 'queued');
});

test('V2 map and exports have deterministic, accessible-safe boundaries', async () => {
  const geometry = JSON.parse(await readFile('v2/data/natural-earth-countries-110m.json', 'utf8'));
  assert.equal(geometry.type, 'FeatureCollection');
  assert.ok(geometry.features.length >= 170);
  assert.match(mapViewBox(1.5), /^120 60 480 240$/);
  const csv = recordsToCsv([{country: '=unsafe', iso3: 'POL', m49: '616', indicator: 'x', value: 1, unit: '%', period: '2025', status: 'actual', source: 'https://example.test'}]);
  assert.match(csv, /'=unsafe/);
  const payload = reportPayload({country: getCountry('POL'), indicator: getIndicator('gdpGrowth'), observation: getCountry('POL').observations.gdpGrowth, source: sourceRegistry.worldBank, locale: 'en'});
  assert.equal(payload.schema, 'fincore-v2-country-evidence-v1');
  assert.equal(payload.geography.iso3, 'POL');
});
