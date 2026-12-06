const SVG_NS = 'http://www.w3.org/2000/svg';
const WORLD = {width: 720, height: 360};

export async function loadWorldGeometry() {
  const url = new URL('../data/natural-earth-countries-110m.json', import.meta.url);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Geometry request failed: ${response.status}`);
  return response.json();
}

export async function loadWorldPlaces() {
  const url = new URL('../data/natural-earth-places-110m.json', import.meta.url);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Capital asset request failed: ${response.status}`);
  return response.json();
}

function project([longitude, latitude]) {
  return [((Number(longitude) + 180) / 360) * WORLD.width, ((90 - Number(latitude)) / 180) * WORLD.height];
}
function ringPath(ring) { return `${ring.map((coordinate, index) => { const [x, y] = project(coordinate); return `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`; }).join(' ')} Z`; }
function geometryPath(geometry) {
  if (geometry.type === 'Polygon') return geometry.coordinates.map(ringPath).join(' ');
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flatMap((polygon) => polygon.map(ringPath)).join(' ');
  return '';
}
function featureCode(feature) { return String(feature.properties.ISO_A3 || feature.properties.ADM0_A3 || feature.properties.SU_A3 || '').toUpperCase(); }

export function mapViewBox(zoom = 1) {
  const width = WORLD.width / Math.max(1, zoom);
  const height = WORLD.height / Math.max(1, zoom);
  return `${(WORLD.width - width) / 2} ${(WORLD.height - height) / 2} ${width} ${height}`;
}

export function renderWorldMap(svg, geojson, countries, {selectedCode, indicatorId, period, getObservation, locale, onSelect}) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', mapViewBox(1));
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', locale === 'pl' ? 'Interaktywna mapa krajów świata' : 'Interactive world country map');
  const byCode = new Map(countries.map((country) => [country.code, country]));
  let matched = 0;
  for (const feature of geojson.features) {
    const code = featureCode(feature);
    const country = byCode.get(code);
    if (country) matched += 1;
    const path = svg.ownerDocument.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', geometryPath(feature.geometry));
    path.dataset.code = code;
    if (country) { path.setAttribute('tabindex', '0'); path.setAttribute('role', 'button'); }
    path.setAttribute('class', `country-shape${code === selectedCode ? ' selected' : ''}${country ? '' : ' unjoined'}`);
    const observation = country ? (getObservation ? getObservation(code, indicatorId, period) : country.observations[indicatorId]) : null;
    const value = observation?.value;
    path.classList.add(value === null || value === undefined ? 'missing' : value < 0 ? 'negative' : 'available');
    const title = svg.ownerDocument.createElementNS(SVG_NS, 'title');
    const unit = observation?.unit ?? '';
    title.textContent = country ? `${country.names[locale] ?? country.name} · ${value === null || value === undefined ? (locale === 'pl' ? 'brak danych' : 'unavailable') : `${value.toFixed(2)}${unit}`}` : `${feature.properties.NAME} · ${locale === 'pl' ? 'brak dopasowania w katalogu' : 'not joined to the catalog'}`;
    path.append(title);
    if (country) {
      path.setAttribute('aria-label', title.textContent);
      if (code === selectedCode) path.setAttribute('aria-current', 'true');
      path.addEventListener('click', () => onSelect(code));
      path.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(code); } });
    } else {
      path.setAttribute('aria-label', title.textContent);
      path.setAttribute('aria-hidden', 'true');
    }
    svg.append(path);
  }
  return {total: countries.length, matched, featureCount: geojson.features.length};
}

export function setMapZoom(svg, zoom) { svg.setAttribute('viewBox', mapViewBox(zoom)); }
