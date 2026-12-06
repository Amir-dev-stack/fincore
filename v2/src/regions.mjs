import {sourceRegistry} from './catalog.mjs';
import {v2Population, v2PopulationMetadata} from '../data/gus-bdl-population.mjs';

export const regionalEntities = Object.freeze({
  POL: Object.freeze([
    Object.freeze({id: 'POL', level: 'country', parent: null, labelKey: 'region.poland', sourceId: 'gusBdl', bdlId: '000000000000', coverage: 'available'}),
    Object.freeze({id: 'PL-PM', level: 'region', parent: 'POL', labelKey: 'region.pomorskie', sourceId: 'gusBdl', bdlId: '042200000000', coverage: 'available'}),
    Object.freeze({id: 'PL-GD', level: 'city', parent: 'PL-PM', labelKey: 'region.gdansk', sourceId: 'gusBdl', bdlId: '042214361011', coverage: 'available'})
  ])
});

export function listRegions(countryCode) { return regionalEntities[countryCode] ?? []; }
export function getRegionalSource(entity) { return sourceRegistry[entity?.sourceId] ?? null; }
export function listRegionalPeriods() { return v2PopulationMetadata.periods; }
export function getRegionalObservation(regionId, period = '2025') {
  const record = v2Population.find((entry) => entry.regionId === regionId && entry.period === String(period));
  return Object.freeze({value: record?.value ?? null, unit: v2PopulationMetadata.variable.unit, period: String(period), frequency: v2PopulationMetadata.variable.frequency, status: record?.value === null || record?.value === undefined ? 'unavailable' : 'actual', sourceId: 'gusBdl', variableId: v2PopulationMetadata.variable.id, attributeId: record?.attributeId ?? null});
}
export function getRegionalHistory(regionId) { return v2PopulationMetadata.periods.map((period) => getRegionalObservation(regionId, period)); }
