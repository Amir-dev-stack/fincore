// Official Statistics Poland, Regions of Poland 2024 and 2025 tourism tables (2023–2024).
// Values are published per 1,000 residents; null remains unavailable.
export const v2TourismMetadata = Object.freeze({
  periods: Object.freeze(['2023', '2024']),
  sourceUrl: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5499/6/19/1/regiony_polski_2025.pdf',
  archiveUrl: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5499/6/18/1/regiony_polski_2024.pdf',
  retrievedAt: '2026-12-06',
  provider: 'Statistics Poland',
  license: 'Official public statistics; retain source attribution',
  metrics: Object.freeze({
    bedPlacesPer1000: Object.freeze({label: 'Bed places per 1,000 residents', unit: 'places / 1,000 residents'}),
    nightsPer1000: Object.freeze({label: 'Nights spent per 1,000 residents', unit: 'nights / 1,000 residents'}),
    touristsPer1000: Object.freeze({label: 'Tourists accommodated per 1,000 residents', unit: 'tourists / 1,000 residents'})
  })
});

export const v2Tourism = Object.freeze([
  Object.freeze({regionId: 'POL', period: '2023', metric: 'bedPlacesPer1000', value: 21.0, status: 'actual'}),
  Object.freeze({regionId: 'POL', period: '2023', metric: 'nightsPer1000', value: 2461.6, status: 'actual'}),
  Object.freeze({regionId: 'POL', period: '2023', metric: 'touristsPer1000', value: 961.3, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2023', metric: 'bedPlacesPer1000', value: 46.2, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2023', metric: 'nightsPer1000', value: 4231.3, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2023', metric: 'touristsPer1000', value: 1469.1, status: 'actual'}),
  Object.freeze({regionId: 'POL', period: '2024', metric: 'bedPlacesPer1000', value: 22.3, status: 'actual'}),
  Object.freeze({regionId: 'POL', period: '2024', metric: 'nightsPer1000', value: 2599.6, status: 'actual'}),
  Object.freeze({regionId: 'POL', period: '2024', metric: 'touristsPer1000', value: 1034.1, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2024', metric: 'bedPlacesPer1000', value: 49.1, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2024', metric: 'nightsPer1000', value: 4625.1, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2024', metric: 'touristsPer1000', value: 1620.2, status: 'actual'})
]);
