import test from 'node:test';
import assert from 'node:assert/strict';
import {publicDataDefinitions, publicDataRows, publicDataSnapshot} from '../public-data.mjs';

test('public snapshot preserves provenance and missing values', () => {
  const rows = publicDataRows();
  assert.equal(publicDataSnapshot.provider, 'World Bank');
  assert.match(publicDataSnapshot.sourceUrl, /date=2025/);
  assert.equal(publicDataSnapshot.records.length, 248);
  assert.equal(publicDataSnapshot.directoryProvider, 'United Nations Statistics Division');
  assert.equal(publicDataSnapshot.lastUpdated, '2026-11-11');
  assert.equal(publicDataSnapshot.period, '2025');
  assert.equal(rows.length, 3);
  assert.equal(rows.find(row => row.code === 'POL').values.gdpGrowth, 3.5727250346774);
  assert.equal(rows.find(row => row.code === 'USA').values.inflation, null);
  assert.equal(publicDataDefinitions.inflation.indicator, 'FP.CPI.TOTL.ZG');
});
