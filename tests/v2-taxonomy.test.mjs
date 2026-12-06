import test from 'node:test';
import assert from 'node:assert/strict';
import {getObservation, listIndicators} from '../v2/src/catalog.mjs';
import {domainForIndicator, evidenceForDomain, indicatorsForDomain, listDomains, taxonomyCoverage} from '../v2/src/taxonomy.mjs';
import {getRegionalInfrastructureObservation, getRegionalObservation, getRegionalTourismObservation} from '../v2/src/regions.mjs';

test('V2 taxonomy exposes the complete extensible domain spine and verified indicator assignments', () => {
  assert.equal(listDomains().length, 31);
  assert.equal(domainForIndicator('population').id, 'demography');
  assert.equal(domainForIndicator('gdpGrowth').id, 'macro');
  assert.equal(indicatorsForDomain('demography', listIndicators()).length, 3);
  assert.equal(indicatorsForDomain('companies', listIndicators()).length, 0);
  const coverage = taxonomyCoverage('demography', {indicators: listIndicators(), countryCode: 'POL', period: '2024', getObservation});
  assert.deepEqual(coverage.records.map((record) => record.available), [true, true, true]);
  assert.equal(taxonomyCoverage('companies', {indicators: listIndicators()}).status, 'queued');
});

test('V2 taxonomy connects source-backed regional evidence to foundation domains', () => {
  assert.equal(evidenceForDomain('generalGeography').length, 3);
  assert.equal(evidenceForDomain('tourism').length, 3);
  assert.equal(evidenceForDomain('infrastructure').length, 1);
  assert.equal(evidenceForDomain('regionalStatistics').length, 1);
  assert.equal(domainForIndicator('population').id, 'demography');
  const geography = taxonomyCoverage('generalGeography', {countryCode: 'POL', getEvidence: (id) => id === 'directoryClassification' ? {value: '616'} : {value: true}});
  assert.equal(geography.available, 3);
  assert.equal(taxonomyCoverage('historicalData', {indicators: listIndicators(), countryCode: 'POL', period: '2024', getObservation}).available, 15);
  const evidence = (id, regionId, period) => {
    if (id === 'regionalPopulation') return getRegionalObservation(regionId, period);
    if (id === 'tourismBeds') return getRegionalTourismObservation(regionId, 'bedPlacesPer1000', period);
    if (id === 'tourismNights') return getRegionalTourismObservation(regionId, 'nightsPer1000', period);
    if (id === 'tourismTourists') return getRegionalTourismObservation(regionId, 'touristsPer1000', period);
    if (id === 'infrastructureCars') return getRegionalInfrastructureObservation(regionId, 'passengerCarsPer1000', period);
    return null;
  };
  assert.equal(taxonomyCoverage('tourism', {countryCode: 'POL', period: '2024', getEvidence: evidence}).available, 3);
  assert.equal(taxonomyCoverage('infrastructure', {countryCode: 'PL-PM', period: '2024', getEvidence: evidence}).available, 1);
  assert.equal(taxonomyCoverage('tourism', {countryCode: 'PL-GD', period: '2024', getEvidence: evidence}).available, 0);
});
