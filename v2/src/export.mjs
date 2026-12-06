function safeCell(value) {
  const text = String(value ?? '');
  return /^[=+\-@]/.test(text) ? `'${text}` : text;
}
function csvCell(value) { return `"${safeCell(value).replaceAll('"', '""')}"`; }
export function recordsToCsv(rows) {
  const header = ['country', 'iso3', 'm49', 'indicator', 'value', 'unit', 'period', 'status', 'source'];
  return [header, ...rows.map((row) => header.map((key) => row[key] ?? ''))].map((row) => row.map(csvCell).join(',')).join('\r\n');
}
export function reportPayload({country, indicator, observation, source, locale, regionId = 'POL', regionalEvidence = null, regionalSource = null}) {
  const payload = {schema: 'fincore-v2-country-evidence-v1', generatedAt: new Date().toISOString(), locale, geography: {id: country.id, name: country.names[locale] ?? country.name, iso3: country.code, m49: country.m49, regionId}, indicator: {id: indicator.id, labelKey: indicator.labelKey, worldBankCode: indicator.worldBankCode, unit: indicator.unit, frequency: indicator.frequency, definition: indicator.definition}, observation, source};
  if (regionalEvidence) payload.regionalEvidence = {metric: 'population', unit: regionalEvidence.unit, observation: regionalEvidence, source: regionalSource};
  return payload;
}
export function investorReportPayload({country, indicators, periods, rows, sources, locale, regionId = 'POL'}) {
  return {schema: 'fincore-v2-investor-report-v1', generatedAt: new Date().toISOString(), locale, geography: {id: country.id, name: country.names[locale] ?? country.name, iso3: country.code, m49: country.m49, regionId}, periods, indicators: indicators.map((indicator) => ({id: indicator.id, labelKey: indicator.labelKey, unit: indicator.unit, frequency: indicator.frequency, definition: indicator.definition})), rows, sources};
}
export function downloadText(document, filename, text, type) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], {type}));
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
