const countries = ['POL', 'AZE', 'USA'];
const indicators = {
  gdpGrowth: 'NY.GDP.MKTP.KD.ZG',
  inflation: 'FP.CPI.TOTL.ZG',
  unemployment: 'SL.UEM.TOTL.ZS'
};
const period = '2025';

async function readIndicator(indicator) {
  const url = `https://api.worldbank.org/v2/country/${countries.join(';')}/indicator/${indicator}?date=${period}&format=json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`World Bank request failed: ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload) || !Array.isArray(payload[1])) throw new Error('Unexpected World Bank response');
  return Object.fromEntries(payload[1].map(row => [row.countryiso3code, row.value]));
}

const values = Object.fromEntries(await Promise.all(Object.entries(indicators).map(async ([name, indicator]) => [name, await readIndicator(indicator)])));
const records = countries.map(code => ({code, gdpGrowth: values.gdpGrowth[code] ?? null, inflation: values.inflation[code] ?? null, unemployment: values.unemployment[code] ?? null}));
console.log(JSON.stringify({provider: 'World Bank', period, records}, null, 2));
