// Official Statistics Poland, Statistical Yearbook of Voivodships 2025, transport table (2024).
// The table reports registered passenger cars per 1,000 residents; absent city rows stay unavailable.
export const v2InfrastructureMetadata = Object.freeze({
  periods: Object.freeze(['2024']),
  sourceUrl: 'https://stat.gov.pl/files/gfx/portalinformacyjny/pl/defaultaktualnosci/5515/4/20/1/rocznik_statystyczny_wojewodztw_2025.pdf',
  retrievedAt: '2026-12-06',
  provider: 'Statistics Poland',
  license: 'Official public statistics; retain source attribution',
  metrics: Object.freeze({
    passengerCarsPer1000: Object.freeze({label: 'Registered passenger cars per 1,000 residents', unit: 'cars / 1,000 residents'})
  })
});

export const v2Infrastructure = Object.freeze([
  Object.freeze({regionId: 'POL', period: '2024', metric: 'passengerCarsPer1000', value: 612, status: 'actual'}),
  Object.freeze({regionId: 'PL-PM', period: '2024', metric: 'passengerCarsPer1000', value: 584, status: 'actual'})
]);
