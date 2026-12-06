import {globalDirectory, globalDirectoryMetadata} from '../../global-directory.mjs';
import {publicDataSnapshot} from '../../public-data.mjs';
import {v2History, v2HistoryMetadata} from '../data/world-bank-history.mjs';

export const sourceRegistry = Object.freeze({
  unM49: Object.freeze({id: 'un-m49', provider: 'United Nations Statistics Division', title: 'UN M49 country and area baseline', url: globalDirectoryMetadata.sourceUrl, retrievedAt: globalDirectoryMetadata.retrievedAt, license: 'Official public statistical classification; retain source attribution'}),
  worldBank: Object.freeze({id: 'world-bank-indicators', provider: 'World Bank', title: 'World Development Indicators snapshot', url: 'https://data.worldbank.org/', retrievedAt: publicDataSnapshot.retrievedAt, period: publicDataSnapshot.period, license: 'World Bank open data terms; source attribution retained'}),
  naturalEarth: Object.freeze({id: 'natural-earth-110m', provider: 'Natural Earth via CC0 GeoJSON conversion', title: 'Admin-0 country geometry', url: 'https://github.com/martynafford/natural-earth-geojson', retrievedAt: '2026-12-06', license: 'CC0-1.0', boundaryNote: 'De facto boundary representation; not political recognition'}),
  gusBdl: Object.freeze({id: 'gus-bdl', provider: 'Statistics Poland (GUS) Local Data Bank', title: 'Regional population snapshot', url: 'https://bdl.stat.gov.pl/api/v1/data/by-unit/{bdlId}', retrievedAt: '2026-12-06', period: '2020–2025', license: 'Creative Commons BY 4.0 — retain attribution and source link', status: 'actual', note: 'Annual population variable 745231; unit and period are retained in the generated snapshot.'}),
  gusTourism: Object.freeze({id: 'gus-bdl-tourism', provider: 'Statistics Poland', title: 'Regions of Poland 2024–2025 — tourist accommodation tables', url: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5499/6/19/1/regiony_polski_2025.pdf', archiveUrl: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5499/6/18/1/regiony_polski_2024.pdf', retrievedAt: '2026-12-06', period: '2023–2024', license: 'Official public statistics; retain attribution', status: 'actual', note: 'Bed places, nights spent and tourists accommodated per 1,000 residents; Poland and Pomorskie are published for 2023 and 2024, Gdańsk is not included.'}),
  gusInfrastructure: Object.freeze({id: 'gus-infrastructure', provider: 'Statistics Poland', title: 'Statistical Yearbook of Voivodships 2025 — passenger cars table', url: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5515/4/20/1/rocznik_statystyczny_wojewodztw_2025.pdf', retrievedAt: '2026-12-06', period: '2024', license: 'Official public statistics; retain attribution', status: 'actual', note: 'Registered passenger cars per 1,000 residents from the Central Register of Vehicles and Drivers; Poland and Pomorskie are published, Gdańsk is not included.'})
});

export const indicatorDefinitions = Object.freeze([
  Object.freeze({id: 'gdpGrowth', labelKey: 'indicator.gdpGrowth', worldBankCode: 'NY.GDP.MKTP.KD.ZG', unit: '%', frequency: 'annual', definition: 'Annual percentage growth rate of GDP at market prices based on constant local currency.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'inflation', labelKey: 'indicator.inflation', worldBankCode: 'FP.CPI.TOTL.ZG', unit: '%', frequency: 'annual', definition: 'Consumer price index, annual percentage change.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'unemployment', labelKey: 'indicator.unemployment', worldBankCode: 'SL.UEM.TOTL.ZS', unit: '%', frequency: 'annual', definition: 'Unemployment, total percentage of total labor force, modeled ILO estimate.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'gdpPerCapita', labelKey: 'indicator.gdpPerCapita', worldBankCode: 'NY.GDP.PCAP.CD', unit: ' USD / person', frequency: 'annual', definition: 'GDP per capita in current US dollars.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'population', labelKey: 'indicator.population', worldBankCode: 'SP.POP.TOTL', unit: ' persons', frequency: 'annual', definition: 'Total population, based on the de facto definition of population.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'lifeExpectancy', labelKey: 'indicator.lifeExpectancy', worldBankCode: 'SP.DYN.LE00.IN', unit: ' years', frequency: 'annual', definition: 'Life expectancy at birth, total years.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'populationGrowth', labelKey: 'indicator.populationGrowth', worldBankCode: 'SP.POP.GROW', unit: '%', frequency: 'annual', definition: 'Annual population growth rate.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'laborParticipation', labelKey: 'indicator.laborParticipation', worldBankCode: 'SL.TLF.CACT.ZS', unit: '%', frequency: 'annual', definition: 'Labor force participation rate, total (% of total population ages 15+).', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'youthUnemployment', labelKey: 'indicator.youthUnemployment', worldBankCode: 'SL.UEM.1524.ZS', unit: '%', frequency: 'annual', definition: 'Unemployment rate for ages 15–24, modeled ILO estimate.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'tradePercentGdp', labelKey: 'indicator.tradePercentGdp', worldBankCode: 'NE.TRD.GNFS.ZS', unit: '% of GDP', frequency: 'annual', definition: 'Trade in goods and services as a share of GDP.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'internetUsers', labelKey: 'indicator.internetUsers', worldBankCode: 'IT.NET.USER.ZS', unit: '%', frequency: 'annual', definition: 'Individuals using the Internet (% of population).', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'educationSpending', labelKey: 'indicator.educationSpending', worldBankCode: 'SE.XPD.TOTL.GD.ZS', unit: '% of GDP', frequency: 'annual', definition: 'Government expenditure on education as a share of GDP.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'healthSpending', labelKey: 'indicator.healthSpending', worldBankCode: 'SH.XPD.CHEX.GD.ZS', unit: '% of GDP', frequency: 'annual', definition: 'Current health expenditure as a share of GDP.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'under5Mortality', labelKey: 'indicator.under5Mortality', worldBankCode: 'SH.DYN.MORT', unit: ' per 1,000 live births', frequency: 'annual', definition: 'Mortality rate, under-5, per 1,000 live births.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'renewableElectricity', labelKey: 'indicator.renewableElectricity', worldBankCode: 'EG.ELC.RNEW.ZS', unit: '%', frequency: 'annual', definition: 'Renewable electricity output as a share of total electricity output.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'governmentDebt', labelKey: 'indicator.governmentDebt', worldBankCode: 'GC.DOD.TOTL.GD.ZS', unit: '% of GDP', frequency: 'annual', definition: 'Central government debt as a share of GDP.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'co2PerCapita', labelKey: 'indicator.co2PerCapita', worldBankCode: 'EN.GHG.CO2.PC.CE.AR5', unit: ' t CO2e / person', frequency: 'annual', definition: 'Carbon dioxide emissions excluding LULUCF per capita.', sourceId: 'worldBank', status: 'actual'}),
  Object.freeze({id: 'forestArea', labelKey: 'indicator.forestArea', worldBankCode: 'AG.LND.FRST.ZS', unit: '% of land area', frequency: 'annual', definition: 'Forest area as a share of land area.', sourceId: 'worldBank', status: 'actual'})
]);

const definitionsById = new Map(indicatorDefinitions.map((definition) => [definition.id, definition]));
const worldBankByCode = new Map(publicDataSnapshot.records.map((record) => [record.code, record]));
const historyByKey = new Map(v2History.map((record) => [`${record.code}:${record.period}:${record.indicator}`, record]));
const latestHistoryByKey = new Map(v2History.filter((record) => record.period === v2HistoryMetadata.periods.at(-1)).map((record) => [`${record.code}:${record.indicator}`, record]));
const localNames = Object.freeze({POL: Object.freeze({en: 'Poland', pl: 'Polska'}), DEU: Object.freeze({en: 'Germany', pl: 'Niemcy'}), FRA: Object.freeze({en: 'France', pl: 'Francja'}), USA: Object.freeze({en: 'United States', pl: 'Stany Zjednoczone'}), AZE: Object.freeze({en: 'Azerbaijan', pl: 'Azerbejdżan'})});

function makeObservation(record, definition) {
  const value = record?.[definition.id] ?? latestHistoryByKey.get(`${record?.code}:${definition.id}`)?.value ?? null;
  return Object.freeze({value: typeof value === 'number' && Number.isFinite(value) ? value : null, unit: definition.unit, period: publicDataSnapshot.period, frequency: definition.frequency, status: value === null ? 'unavailable' : definition.status, sourceId: definition.sourceId});
}

export const countryCatalog = Object.freeze(globalDirectory.map((entry) => {
  const record = worldBankByCode.get(entry.alpha3);
  const observations = Object.fromEntries(indicatorDefinitions.map((definition) => [definition.id, makeObservation(record ? {...record, code: entry.alpha3} : {code: entry.alpha3}, definition)]));
  return Object.freeze({
    id: `country:${entry.alpha3}`,
    code: entry.alpha3,
    alpha2: entry.alpha2,
    m49: entry.m49,
    name: entry.name,
    names: localNames[entry.alpha3] ?? Object.freeze({en: entry.name, pl: entry.name}),
    type: entry.name === 'Antarctica' ? 'territory' : 'country-or-area',
    continent: entry.region || 'Other',
    subregion: entry.subregion || 'Unassigned',
    observations,
    coverage: Object.values(observations).filter((observation) => observation.value !== null).length
  });
}));

const byCode = new Map(countryCatalog.map((country) => [country.code, country]));
export const catalogMetadata = Object.freeze({countryCount: countryCatalog.length, observationPeriod: publicDataSnapshot.period, historyPeriods: v2HistoryMetadata.periods, historyRetrievedAt: v2HistoryMetadata.retrievedAt, retrievedAt: publicDataSnapshot.retrievedAt, directoryProvider: globalDirectoryMetadata.provider, directorySource: globalDirectoryMetadata.sourceUrl});
export function getCountry(code) { return byCode.get(String(code || '').toUpperCase()) ?? null; }
export function getIndicator(id) { return definitionsById.get(id) ?? null; }
export function searchCountries(query = '', continent = '') {
  const needle = query.trim().toLocaleLowerCase('en-US');
  return countryCatalog.filter((country) => (!continent || country.continent === continent) && (!needle || [country.name, country.code, country.alpha2, country.m49, country.subregion].some((value) => String(value).toLocaleLowerCase('en-US').includes(needle))));
}
export function listContinents() { return [...new Set(countryCatalog.map((country) => country.continent))].filter(Boolean).sort((a, b) => a.localeCompare(b)); }
export function listIndicators() { return indicatorDefinitions; }
export function availableObservationCount(indicatorId) { return countryCatalog.filter((country) => country.observations[indicatorId]?.value !== null).length; }
export function listPeriods() { return v2HistoryMetadata.periods; }
export function getObservation(code, indicatorId, period = publicDataSnapshot.period) {
  const country = getCountry(code); const definition = getIndicator(indicatorId); if (!country || !definition) return null;
  if (String(period) === publicDataSnapshot.period) return country.observations[indicatorId];
  const record = historyByKey.get(`${country.code}:${period}:${indicatorId}`); const value = record?.value ?? null;
  return Object.freeze({value: typeof value === 'number' && Number.isFinite(value) ? value : null, unit: definition.unit, period: String(period), frequency: definition.frequency, status: value === null ? 'unavailable' : definition.status, sourceId: definition.sourceId});
}
export function getHistory(code, indicatorId) { return v2HistoryMetadata.periods.map((period) => getObservation(code, indicatorId, period)); }
export function availableHistoryCount(indicatorId, period) { return v2History.filter((record) => record.indicator === indicatorId && record.period === String(period) && record.value !== null).length; }
export function rankCountries(indicatorId, period = publicDataSnapshot.period, {limit = 10, direction = 'desc'} = {}) {
  const definition = getIndicator(indicatorId); if (!definition) return [];
  const rows = countryCatalog.map((country) => ({country, observation: getObservation(country.code, indicatorId, period)})).filter((row) => typeof row.observation?.value === 'number' && Number.isFinite(row.observation.value));
  rows.sort((left, right) => direction === 'asc' ? left.observation.value - right.observation.value : right.observation.value - left.observation.value || left.country.name.localeCompare(right.country.name));
  const boundedLimit = Math.max(1, Math.min(50, Number(limit) || 10));
  return rows.slice(0, boundedLimit).map((row) => Object.freeze(row));
}
