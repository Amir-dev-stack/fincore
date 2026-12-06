// Extensible country-intelligence taxonomy. Domains remain visible even when
// a verified source adapter is not available yet.
const domain = (id, en, pl, status = 'queued', indicatorIds = []) => Object.freeze({id, label: Object.freeze({en, pl}), status, indicatorIds: Object.freeze(indicatorIds)});

export const domainDefinitions = Object.freeze([
  domain('generalGeography', 'General / geography', 'Ogólne / geografia'),
  domain('demography', 'Demography', 'Demografia', 'foundation', ['population', 'lifeExpectancy']),
  domain('macro', 'Macro economy', 'Makroekonomia', 'foundation', ['gdpGrowth', 'inflation', 'unemployment', 'gdpPerCapita']),
  domain('labor', 'Labor market', 'Rynek pracy'),
  domain('companies', 'Companies', 'Firmy'),
  domain('startupsInnovation', 'Startups / innovation', 'Startupy / innowacje'),
  domain('wealthSocial', 'Wealth / social', 'Bogactwo / społeczeństwo'),
  domain('banking', 'Banking', 'Bankowość'),
  domain('financialMarkets', 'Financial markets', 'Rynki finansowe'),
  domain('tax', 'Tax', 'Podatki'),
  domain('accounting', 'Accounting', 'Rachunkowość'),
  domain('lawBusiness', 'Law / business', 'Prawo / biznes'),
  domain('trade', 'Trade', 'Handel'),
  domain('industry', 'Industry', 'Przemysł'),
  domain('realEstate', 'Real estate', 'Nieruchomości'),
  domain('naturalResources', 'Natural resources', 'Zasoby naturalne'),
  domain('energy', 'Energy', 'Energia'),
  domain('technology', 'Technology', 'Technologia'),
  domain('education', 'Education', 'Edukacja'),
  domain('health', 'Health', 'Zdrowie'),
  domain('infrastructure', 'Infrastructure', 'Infrastruktura'),
  domain('tourism', 'Tourism', 'Turystyka'),
  domain('consumer', 'Consumer market', 'Rynek konsumencki'),
  domain('living', 'Living', 'Warunki życia'),
  domain('publicFinance', 'Public finance', 'Finanse publiczne'),
  domain('safetyRisk', 'Safety / risk', 'Bezpieczeństwo / ryzyko'),
  domain('environment', 'Environment', 'Środowisko'),
  domain('politicalInstitutional', 'Political / institutional', 'Polityka / instytucje'),
  domain('regionalStatistics', 'Regional statistics', 'Statystyka regionalna'),
  domain('historicalData', 'Historical data', 'Dane historyczne'),
  domain('forecasts', 'Forecasts', 'Prognozy')
]);

const byId = new Map(domainDefinitions.map((entry) => [entry.id, entry]));
const indicatorDomain = new Map(domainDefinitions.flatMap((entry) => entry.indicatorIds.map((indicatorId) => [indicatorId, entry.id])));

export function listDomains() { return domainDefinitions; }
export function getDomain(id) { return byId.get(id) ?? null; }
export function domainForIndicator(indicatorId) { return byId.get(indicatorDomain.get(indicatorId)) ?? null; }
export function indicatorsForDomain(domainId, indicators) {
  const entry = getDomain(domainId);
  if (!entry) return [];
  const byIndicator = new Map(indicators.map((indicator) => [indicator.id, indicator]));
  return entry.indicatorIds.map((indicatorId) => byIndicator.get(indicatorId)).filter(Boolean);
}

export function taxonomyCoverage(domainId, {indicators = [], countryCode, period, getObservation} = {}) {
  const entry = getDomain(domainId);
  const records = indicatorsForDomain(domainId, indicators).map((indicator) => {
    const observation = typeof getObservation === 'function' ? getObservation(countryCode, indicator.id, period) : null;
    return Object.freeze({indicatorId: indicator.id, value: observation?.value ?? null, available: observation?.value !== null && observation?.value !== undefined});
  });
  return Object.freeze({domainId, status: entry?.status ?? 'queued', available: records.filter((record) => record.available).length, total: records.length, records: Object.freeze(records)});
}
