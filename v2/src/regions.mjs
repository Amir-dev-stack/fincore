import {sourceRegistry} from './catalog.mjs';
import {v2Population, v2PopulationMetadata} from '../data/gus-bdl-population.mjs';
import {v2Tourism, v2TourismMetadata} from '../data/gus-bdl-tourism.mjs';
import {v2Infrastructure, v2InfrastructureMetadata} from '../data/gus-infrastructure.mjs';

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
export function getRegionalTourismObservation(regionId, metric, period = '2024') {
  const definition = v2TourismMetadata.metrics[metric]; const record = v2Tourism.find((entry) => entry.regionId === regionId && entry.metric === metric && entry.period === String(period));
  return Object.freeze({value: record?.value ?? null, unit: definition?.unit ?? '', period: String(period), status: record?.value === null || record?.value === undefined ? 'unavailable' : 'actual', sourceId: 'gusTourism', metric});
}
export function getRegionalTourismHistory(regionId, metric) { return v2TourismMetadata.periods.map((period) => getRegionalTourismObservation(regionId, metric, period)); }
export function getRegionalInfrastructureObservation(regionId, metric, period = '2024') {
  const definition = v2InfrastructureMetadata.metrics[metric]; const record = v2Infrastructure.find((entry) => entry.regionId === regionId && entry.metric === metric && entry.period === String(period));
  return Object.freeze({value: record?.value ?? null, unit: definition?.unit ?? '', period: String(period), status: record?.value === null || record?.value === undefined ? 'unavailable' : 'actual', sourceId: 'gusInfrastructure', metric});
}
export function getRegionalInfrastructureHistory(regionId, metric) { return v2InfrastructureMetadata.periods.map((period) => getRegionalInfrastructureObservation(regionId, metric, period)); }
