import {sourceRegistry} from './catalog.mjs';

export const regionalEntities = Object.freeze({
  POL: Object.freeze([
    Object.freeze({id: 'POL', level: 'country', parent: null, labelKey: 'region.poland', sourceId: 'unM49', coverage: 'available'}),
    Object.freeze({id: 'PL-PM', level: 'region', parent: 'POL', labelKey: 'region.pomorskie', sourceId: 'gusBdlQueued', coverage: 'unavailable'}),
    Object.freeze({id: 'PL-GD', level: 'city', parent: 'PL-PM', labelKey: 'region.gdansk', sourceId: 'gusBdlQueued', coverage: 'unavailable'})
  ])
});

export function listRegions(countryCode) { return regionalEntities[countryCode] ?? []; }
export function getRegionalSource(entity) { return sourceRegistry[entity?.sourceId] ?? null; }
