import test from 'node:test';
import assert from 'node:assert/strict';
import {getObservation, listIndicators} from '../v2/src/catalog.mjs';
import {domainForIndicator, indicatorsForDomain, listDomains, taxonomyCoverage} from '../v2/src/taxonomy.mjs';

test('V2 taxonomy exposes the complete extensible domain spine and verified indicator assignments', () => {
  assert.equal(listDomains().length, 31);
  assert.equal(domainForIndicator('population').id, 'demography');
  assert.equal(domainForIndicator('gdpGrowth').id, 'macro');
  assert.equal(indicatorsForDomain('demography', listIndicators()).length, 2);
  assert.equal(indicatorsForDomain('companies', listIndicators()).length, 0);
  const coverage = taxonomyCoverage('demography', {indicators: listIndicators(), countryCode: 'POL', period: '2024', getObservation});
  assert.deepEqual(coverage.records.map((record) => record.available), [true, true]);
  assert.equal(taxonomyCoverage('companies', {indicators: listIndicators()}).status, 'queued');
});
