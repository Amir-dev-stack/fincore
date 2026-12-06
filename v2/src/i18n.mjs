const catalogs = {
  en: {
    'page.title': 'FINCORE V2 | Global Intelligence Engine',
    'brand.kicker': 'GLOBAL INTELLIGENCE ENGINE', 'brand.name': 'FINCORE', 'brand.sub': 'Evidence before assumptions',
    'nav.explore': 'Explore', 'nav.invest': 'Invest', 'nav.business': 'Business', 'nav.travel': 'Travel', 'nav.risk': 'Risk',
    'hero.eyebrow': 'COUNTRY-FIRST RESEARCH WORKSPACE', 'hero.title': 'See the signal behind a country.', 'hero.body': 'Start with a real country, trace sourced indicators, compare peers and keep every gap visible. V2 is being built in verified slices; synthetic CFO training stays separate.',
    'hero.badge': 'No sign-in · source-linked · EN / PL',
    'section.explorer': 'Country explorer', 'section.map': 'World map', 'section.profile': 'Country profile', 'section.view': 'Evidence view', 'section.compare': 'Peer comparison',
    'control.search': 'Search country, territory or ISO code', 'control.continent': 'Continent', 'control.allContinents': 'All continents', 'control.country': 'Country', 'control.region': 'Region / city', 'control.indicator': 'Indicator', 'control.view': 'View', 'control.period': 'Period',
    'control.map': 'Map', 'control.chart': 'Chart', 'control.table': 'Table', 'control.text': 'Text', 'control.report': 'Report', 'control.compare': 'Add peer', 'control.zoomIn': 'Zoom in', 'control.zoomOut': 'Zoom out', 'control.reset': 'Reset map', 'control.exportCsv': 'Export CSV', 'control.exportJson': 'Export JSON', 'control.exportReport': 'Export report JSON',
    'status.map': '{{matched}} of {{total}} directory entities have a Natural Earth country shape at this map scale.', 'status.coverage': '{{available}} sourced values · {{missing}} unavailable in this snapshot', 'status.noData': 'Unavailable at this geography and period. No national value is substituted.', 'status.available': 'Source-backed', 'status.selected': 'Selected: {{name}}',
    'profile.country': 'Country / territory', 'profile.coverage': 'Indicator coverage', 'profile.source': 'Source record', 'profile.updated': 'Snapshot period {{period}} · retrieved {{retrieved}}', 'profile.regionState': 'Geographic level', 'profile.national': 'National', 'profile.regionAvailable': 'Regional source-backed', 'profile.regionUnavailable': 'Regional adapter queued', 'profile.regionalMetric': 'Regional evidence', 'profile.regionalSource': 'Statistics Poland · BDL',
    'indicator.gdpGrowth': 'GDP growth', 'indicator.inflation': 'Consumer inflation', 'indicator.unemployment': 'Unemployment', 'unit.percent': '%',
    'view.mapHint': 'Select a country shape or use the searchable directory. Shape coverage and data coverage are reported separately.', 'view.chartHint': 'Bars show only sourced observations for the selected period; missing values remain gaps.', 'view.tableHint': 'The table is the accessible alternative to the map and chart.', 'view.textHint': 'Read the evidence, definition and known coverage limits before making a comparison.',
    'comparison.empty': 'Add a peer country to compare the same indicator and period.', 'comparison.same': 'The selected country is already in the comparison.', 'comparison.remove': 'Remove',
    'report.title': 'Investor evidence brief', 'report.intro': 'A compact, source-linked view of verified indicators. Missing values stay visible and are never estimated.', 'report.metric': 'Metric', 'report.start': 'Start', 'report.latest': 'Latest', 'report.change': 'Change', 'report.sourceAppendix': 'Source appendix', 'report.coverageNote': 'Coverage note', 'report.regional': 'Regional context', 'report.actual': 'Actual', 'regional.tourismBeds': 'Bed places / 1,000 residents', 'regional.tourismNights': 'Nights spent / 1,000 residents', 'regional.tourismTourists': 'Tourists accommodated / 1,000 residents',
    'source.title': 'Provenance and limits', 'source.body': 'Country spine: United Nations UN M49. Indicator history: World Bank, 2020–2025. Regional population: Statistics Poland BDL, 2020–2025. Tourism context: Statistics Poland Regions of Poland 2025, 2024 table. Geometry: Natural Earth 110m, CC0. These are versioned observations, not live data; missing is not zero.', 'source.open': 'Open source',
    'region.poland': 'Poland national', 'region.pomorskie': 'Pomorskie region', 'region.gdansk': 'Gdańsk city', 'regional.population': 'Population',
    'notice.v2': 'V2 foundation slice · production deployment is intentionally gated until the coverage and security matrix passes.', 'notice.cfo': 'CFO simulator and accounting tools remain in the archived V1 while the new research architecture is built.',
    'footer.rollback': 'V1 archive and rollback instructions', 'footer.source': 'Source and coverage matrix'
  },
  pl: {
    'page.title': 'FINCORE V2 | Global Intelligence Engine',
    'brand.kicker': 'GLOBAL INTELLIGENCE ENGINE', 'brand.name': 'FINCORE', 'brand.sub': 'Dowody przed założeniami',
    'nav.explore': 'Eksploruj', 'nav.invest': 'Inwestuj', 'nav.business': 'Biznes', 'nav.travel': 'Podróże', 'nav.risk': 'Ryzyko',
    'hero.eyebrow': 'BAZA BADAŃ KRAJÓW', 'hero.title': 'Zobacz sygnały kryjące się za krajem.', 'hero.body': 'Zacznij od rzeczywistego kraju, prześledź wskaźniki ze źródłami, porównaj rynki i zachowaj widoczne braki danych. V2 powstaje w zweryfikowanych etapach; syntetyczny trening CFO pozostaje oddzielny.',
    'hero.badge': 'Bez logowania · źródła · EN / PL',
    'section.explorer': 'Eksplorator krajów', 'section.map': 'Mapa świata', 'section.profile': 'Profil kraju', 'section.view': 'Widok dowodów', 'section.compare': 'Porównanie rynku',
    'control.search': 'Szukaj kraju, terytorium lub kodu ISO', 'control.continent': 'Kontynent', 'control.allContinents': 'Wszystkie kontynenty', 'control.country': 'Kraj', 'control.region': 'Region / miasto', 'control.indicator': 'Wskaźnik', 'control.view': 'Widok', 'control.period': 'Okres',
    'control.map': 'Mapa', 'control.chart': 'Wykres', 'control.table': 'Tabela', 'control.text': 'Tekst', 'control.report': 'Raport', 'control.compare': 'Dodaj kraj', 'control.zoomIn': 'Przybliż', 'control.zoomOut': 'Oddal', 'control.reset': 'Resetuj mapę', 'control.exportCsv': 'Eksportuj CSV', 'control.exportJson': 'Eksportuj JSON', 'control.exportReport': 'Eksportuj raport JSON',
    'status.map': '{{matched}} z {{total}} pozycji katalogu ma kształt Natural Earth w tej skali mapy.', 'status.coverage': '{{available}} wartości ze źródłem · {{missing}} niedostępnych w tej migawce', 'status.noData': 'Brak danych na tym poziomie geograficznym i w tym okresie. Nie podstawiono wartości krajowej.', 'status.available': 'Dane ze źródła', 'status.selected': 'Wybrano: {{name}}',
    'profile.country': 'Kraj / terytorium', 'profile.coverage': 'Pokrycie wskaźnika', 'profile.source': 'Rekord źródłowy', 'profile.updated': 'Okres migawki {{period}} · pobrano {{retrieved}}', 'profile.regionState': 'Poziom geograficzny', 'profile.national': 'Krajowy', 'profile.regionAvailable': 'Dane regionalne ze źródła', 'profile.regionUnavailable': 'Adapter regionalny w kolejce', 'profile.regionalMetric': 'Dowód regionalny', 'profile.regionalSource': 'GUS · Bank Danych Lokalnych',
    'indicator.gdpGrowth': 'Wzrost PKB', 'indicator.inflation': 'Inflacja konsumencka', 'indicator.unemployment': 'Bezrobocie', 'unit.percent': '%',
    'view.mapHint': 'Wybierz kształt kraju albo skorzystaj z wyszukiwarki. Pokrycie geometrii i danych jest raportowane osobno.', 'view.chartHint': 'Słupki pokazują tylko wartości ze źródłem dla wybranego okresu; braki pozostają lukami.', 'view.tableHint': 'Tabela jest dostępną alternatywą dla mapy i wykresu.', 'view.textHint': 'Przeczytaj dowody, definicję i ograniczenia pokrycia przed porównaniem.',
    'comparison.empty': 'Dodaj kraj do porównania tego samego wskaźnika i okresu.', 'comparison.same': 'Wybrany kraj jest już w porównaniu.', 'comparison.remove': 'Usuń',
    'report.title': 'Raport dowodowy dla inwestora', 'report.intro': 'Zwięzły widok zweryfikowanych wskaźników ze źródłami. Braki danych pozostają widoczne i nie są estymowane.', 'report.metric': 'Wskaźnik', 'report.start': 'Początek', 'report.latest': 'Najnowsze', 'report.change': 'Zmiana', 'report.sourceAppendix': 'Aneks źródeł', 'report.coverageNote': 'Uwaga o pokryciu', 'report.regional': 'Kontekst regionalny', 'report.actual': 'Wartość rzeczywista', 'regional.tourismBeds': 'Miejsca noclegowe / 1000 mieszkańców', 'regional.tourismNights': 'Noclegi / 1000 mieszkańców', 'regional.tourismTourists': 'Turyści / 1000 mieszkańców',
    'source.title': 'Pochodzenie danych i ograniczenia', 'source.body': 'Katalog krajów: ONZ M49. Historia wskaźników: Bank Światowy, 2020–2025. Ludność regionalna: GUS BDL, 2020–2025. Kontekst turystyczny: GUS Regiony Polski 2025, tabela za 2024 r. Geometria: Natural Earth 110m, CC0. To wersjonowane obserwacje, nie dane na żywo; brak danych nie oznacza zera.', 'source.open': 'Otwórz źródło',
    'region.poland': 'Polska — poziom krajowy', 'region.pomorskie': 'Województwo pomorskie', 'region.gdansk': 'Gdańsk', 'regional.population': 'Ludność',
    'notice.v2': 'Etap fundamentu V2 · publikacja produkcyjna jest wstrzymana do czasu przejścia macierzy pokrycia i bezpieczeństwa.', 'notice.cfo': 'Symulator CFO i narzędzia księgowe pozostają w archiwalnym V1 podczas budowy nowej architektury badań.',
    'footer.rollback': 'Archiwum V1 i instrukcja wycofania', 'footer.source': 'Macierz źródeł i pokrycia'
  }
};

export const supportedLocales = Object.freeze(['en', 'pl']);
export function normalizeLocale(locale) { return supportedLocales.includes(locale) ? locale : 'en'; }
export function translate(key, locale = 'en', values = {}) {
  const text = catalogs[normalizeLocale(locale)][key] ?? catalogs.en[key] ?? key;
  return text.replace(/\{\{(\w+)\}\}/g, (_, name) => String(values[name] ?? ''));
}
export function localeCatalog(locale = 'en') { return catalogs[normalizeLocale(locale)]; }
