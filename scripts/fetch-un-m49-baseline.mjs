const sourceUrl = 'https://unstats.un.org/unsd/methodology/m49/overview/';

function clean(value) {
  return value.replace(/<[^>]*>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
    .replace(/&(amp|nbsp|quot|apos|lt|gt);/g, (_, name) => ({amp: '&', nbsp: ' ', quot: '"', apos: "'", lt: '<', gt: '>'})[name])
    .replace(/\s+/g, ' ').trim();
}

const response = await fetch(sourceUrl);
if (!response.ok) throw new Error(`UN M49 request failed: ${response.status}`);
const html = await response.text();
const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)]
  .map(match => [...match[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(cell => clean(cell[1])))
  .filter(cells => cells.length >= 12 && /^[A-Z]{3}$/.test(cells[11]) && /^\d{3}$/.test(cells[9]));
const englishRegions = new Set(['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', '']);
const englishRows = rows.filter(cells => cells[1] === 'World' && englishRegions.has(cells[3]));
const countries = [...new Map(englishRows.map(cells => {
  return [cells[11], {
    name: cells[8],
    m49: cells[9],
    alpha2: cells[10],
    alpha3: cells[11],
    region: cells[3],
    subregion: cells[5]
  }];
})).values()]
  .filter(country => englishRegions.has(country.region))
  .sort((a, b) => a.name.localeCompare(b.name));
if (countries.length < 200) throw new Error(`Unexpected UN M49 baseline size: ${countries.length}`);
console.log(JSON.stringify({provider: 'United Nations Statistics Division', sourceUrl, count: countries.length, countries}, null, 2));
