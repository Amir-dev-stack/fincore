// Extensible country-intelligence taxonomy. Domains remain visible even when
// a verified source adapter is not available yet.
const domain = (id, en, pl, status = 'queued', indicatorIds = [], evidenceIds = []) => Object.freeze({id, label: Object.freeze({en, pl}), status, indicatorIds: Object.freeze(indicatorIds), evidenceIds: Object.freeze(evidenceIds)});

export const evidenceDefinitions = Object.freeze({
  directoryClassification: Object.freeze({id: 'directoryClassification', labelKey: 'taxonomy.geographyCodes', sourceId: 'unM49'}),
  geometry: Object.freeze({id: 'geometry', labelKey: 'taxonomy.geometry', sourceId: 'naturalEarth'}),
  capital: Object.freeze({id: 'capital', labelKey: 'taxonomy.capital', sourceId: 'naturalEarth'}),
  regionalPopulation: Object.freeze({id: 'regionalPopulation', labelKey: 'regional.population', sourceId: 'gusBdl'}),
  tourismBeds: Object.freeze({id: 'tourismBeds', labelKey: 'regional.tourismBeds', sourceId: 'gusTourism'}),
  tourismNights: Object.freeze({id: 'tourismNights', labelKey: 'regional.tourismNights', sourceId: 'gusTourism'}),
  tourismTourists: Object.freeze({id: 'tourismTourists', labelKey: 'regional.tourismTourists', sourceId: 'gusTourism'}),
  infrastructureCars: Object.freeze({id: 'infrastructureCars', labelKey: 'regional.carsPer1000', sourceId: 'gusInfrastructure'})
});

export const domainDefinitions = Object.freeze([
  domain('generalGeography', 'General / geography', 'Ogólne / geografia', 'foundation', [], ['directoryClassification', 'geometry', 'capital']),
  domain('demography', 'Demography', 'Demografia', 'foundation', ['population', 'populationGrowth', 'lifeExpectancy']),
  domain('macro', 'Macro economy', 'Makroekonomia', 'foundation', ['gdpGrowth', 'inflation', 'unemployment', 'gdpPerCapita']),
  domain('labor', 'Labor market', 'Rynek pracy', 'foundation', ['laborParticipation', 'youthUnemployment']),
  domain('companies', 'Companies', 'Firmy'),
  domain('startupsInnovation', 'Startups / innovation', 'Startupy / innowacje'),
  domain('wealthSocial', 'Wealth / social', 'Bogactwo / społeczeństwo'),
  domain('banking', 'Banking', 'Bankowość'),
  domain('financialMarkets', 'Financial markets', 'Rynki finansowe'),
  domain('tax', 'Tax', 'Podatki'),
  domain('accounting', 'Accounting', 'Rachunkowość'),
  domain('lawBusiness', 'Law / business', 'Prawo / biznes'),
  domain('trade', 'Trade', 'Handel', 'foundation', ['tradePercentGdp']),
  domain('industry', 'Industry', 'Przemysł'),
  domain('realEstate', 'Real estate', 'Nieruchomości'),
  domain('naturalResources', 'Natural resources', 'Zasoby naturalne'),
  domain('energy', 'Energy', 'Energia', 'foundation', ['renewableElectricity']),
  domain('technology', 'Technology', 'Technologia', 'foundation', ['internetUsers']),
  domain('education', 'Education', 'Edukacja', 'foundation', ['educationSpending']),
  domain('health', 'Health', 'Zdrowie', 'foundation', ['healthSpending', 'under5Mortality']),
  domain('infrastructure', 'Infrastructure', 'Infrastruktura', 'foundation', [], ['infrastructureCars']),
  domain('tourism', 'Tourism', 'Turystyka', 'foundation', [], ['tourismBeds', 'tourismNights', 'tourismTourists']),
  domain('consumer', 'Consumer market', 'Rynek konsumencki'),
  domain('living', 'Living', 'Warunki życia'),
  domain('publicFinance', 'Public finance', 'Finanse publiczne', 'foundation', ['governmentDebt']),
  domain('safetyRisk', 'Safety / risk', 'Bezpieczeństwo / ryzyko'),
  domain('environment', 'Environment', 'Środowisko', 'foundation', ['co2PerCapita', 'forestArea']),
  domain('politicalInstitutional', 'Political / institutional', 'Polityka / instytucje'),
  domain('regionalStatistics', 'Regional statistics', 'Statystyka regionalna', 'foundation', [], ['regionalPopulation']),
  domain('historicalData', 'Historical data', 'Dane historyczne', 'foundation', ['gdpGrowth', 'inflation', 'unemployment', 'gdpPerCapita', 'population', 'lifeExpectancy', 'populationGrowth', 'laborParticipation', 'youthUnemployment', 'tradePercentGdp', 'internetUsers', 'educationSpending', 'healthSpending', 'under5Mortality', 'renewableElectricity', 'governmentDebt', 'co2PerCapita', 'forestArea']),
  domain('forecasts', 'Forecasts', 'Prognozy')
]);

const byId = new Map(domainDefinitions.map((entry) => [entry.id, entry]));
const indicatorDomain = new Map();
for (const entry of domainDefinitions) for (const indicatorId of entry.indicatorIds) if (!indicatorDomain.has(indicatorId)) indicatorDomain.set(indicatorId, entry.id);

export function listDomains() { return domainDefinitions; }
export function getDomain(id) { return byId.get(id) ?? null; }
export function domainForIndicator(indicatorId) { return byId.get(indicatorDomain.get(indicatorId)) ?? null; }
export function indicatorsForDomain(domainId, indicators) {
  const entry = getDomain(domainId);
  if (!entry) return [];
  const byIndicator = new Map(indicators.map((indicator) => [indicator.id, indicator]));
  return entry.indicatorIds.map((indicatorId) => byIndicator.get(indicatorId)).filter(Boolean);
}

export function evidenceForDomain(domainId) {
  const entry = getDomain(domainId);
  return (entry?.evidenceIds ?? []).map((evidenceId) => evidenceDefinitions[evidenceId]).filter(Boolean);
}

export function taxonomyCoverage(domainId, {indicators = [], countryCode, period, getObservation, getEvidence} = {}) {
  const entry = getDomain(domainId);
  const indicatorRecords = indicatorsForDomain(domainId, indicators).map((indicator) => {
    const observation = typeof getObservation === 'function' ? getObservation(countryCode, indicator.id, period) : null;
    return Object.freeze({kind: 'indicator', indicatorId: indicator.id, labelKey: indicator.labelKey, value: observation?.value ?? null, available: observation?.value !== null && observation?.value !== undefined});
  });
  const evidenceRecords = evidenceForDomain(domainId).map((evidence) => {
    const observation = typeof getEvidence === 'function' ? getEvidence(evidence.id, countryCode, period) : null;
    return Object.freeze({kind: 'evidence', evidenceId: evidence.id, labelKey: evidence.labelKey, sourceId: evidence.sourceId, value: observation?.value ?? null, available: observation?.value !== null && observation?.value !== undefined});
  });
  const records = [...indicatorRecords, ...evidenceRecords];
  return Object.freeze({domainId, status: entry?.status ?? 'queued', available: records.filter((record) => record.available).length, total: records.length, records: Object.freeze(records)});
}
