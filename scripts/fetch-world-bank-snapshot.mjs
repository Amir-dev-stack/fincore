import {globalDirectory} from '../global-directory.mjs';

const indicators = {
  gdpGrowth: 'NY.GDP.MKTP.KD.ZG',
  inflation: 'FP.CPI.TOTL.ZG',
  unemployment: 'SL.UEM.TOTL.ZS'
};
const period = '2025';
const codes = new Set(globalDirectory.map(entry => entry.alpha3));

async function readIndicator(indicator) {
  const values = new Map();
  let page = 1;
  let lastUpdated = null;
  while (true) {
    const url = `https://api.worldbank.org/v2/country/all/indicator/${indicator}?date=${period}&format=json&per_page=300&page=${page}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`World Bank request failed: ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload) || !payload[0] || !Array.isArray(payload[1])) throw new Error('Unexpected World Bank response');
    lastUpdated ||= payload[0].lastupdated || null;
    for (const row of payload[1]) {
      if (codes.has(row.countryiso3code)) values.set(row.countryiso3code, row.value);
    }
    if (page >= Number(payload[0].pages || 1)) break;
    page += 1;
  }
  return {values, lastUpdated};
}

const fetched = Object.fromEntries(await Promise.all(Object.entries(indicators).map(async ([name, indicator]) => [name, await readIndicator(indicator)])));
const records = globalDirectory.map(entry => ({
  country: entry.name,
  code: entry.alpha3,
  m49: entry.m49,
  region: entry.region,
  subregion: entry.subregion,
  gdpGrowth: fetched.gdpGrowth.values.get(entry.alpha3) ?? null,
  inflation: fetched.inflation.values.get(entry.alpha3) ?? null,
  unemployment: fetched.unemployment.values.get(entry.alpha3) ?? null
}));
console.log(JSON.stringify({
  provider: 'World Bank',
  sourceUrl: `https://api.worldbank.org/v2/indicator/{indicator}?date=${period}&format=json&per_page=300`,
  period,
  lastUpdated: Object.values(fetched).map(item => item.lastUpdated).find(Boolean) || null,
  directoryProvider: 'United Nations Statistics Division',
  directorySourceUrl: 'https://unstats.un.org/unsd/methodology/m49/overview/',
  records
}, null, 2));
