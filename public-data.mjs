// Build-time snapshot from the World Bank Indicators API. This module is
// deliberately separate from the fictional Meridian cash model.
export const publicDataSnapshot = Object.freeze({
  provider: 'World Bank',
  sourceUrl: 'https://api.worldbank.org/v2/country/POL;AZE;USA/indicator/?date=2025&format=json',
  retrievedAt: '2026-12-05',
  lastUpdated: '2026-11-11',
  period: '2025',
  records: Object.freeze([
    Object.freeze({country: 'Azerbaijan', code: 'AZE', gdpGrowth: 1.44985591122698, inflation: 5.62208788068338, unemployment: 5.457}),
    Object.freeze({country: 'Poland', code: 'POL', gdpGrowth: 3.5727250346774, inflation: 3.81419531520146, unemployment: 2.976}),
    Object.freeze({country: 'United States', code: 'USA', gdpGrowth: 2.16138195623856, inflation: null, unemployment: 4.198})
  ])
});

export const publicDataDefinitions = Object.freeze({
  gdpGrowth: Object.freeze({label: 'GDP growth', unit: '% annual', indicator: 'NY.GDP.MKTP.KD.ZG'}),
  inflation: Object.freeze({label: 'Consumer inflation', unit: '% annual', indicator: 'FP.CPI.TOTL.ZG'}),
  unemployment: Object.freeze({label: 'Unemployment', unit: '% labor force', indicator: 'SL.UEM.TOTL.ZS'})
});

export function publicDataRows(snapshot=publicDataSnapshot) {
  if (!snapshot || !Array.isArray(snapshot.records)) throw new TypeError('Invalid public-data snapshot');
  return snapshot.records.map(record => ({
    ...record,
    values: Object.freeze(Object.fromEntries(Object.keys(publicDataDefinitions).map(metric => [metric, record[metric]])))
  }));
}
