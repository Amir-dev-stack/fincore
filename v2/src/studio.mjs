import {getVisualization, visualizationRegistry} from './visualizations.mjs';

const defaultWidgets = Object.freeze([
  Object.freeze({id: 'widget-report', visualizationId: 'report'}),
  Object.freeze({id: 'widget-table', visualizationId: 'table'}),
  Object.freeze({id: 'widget-line', visualizationId: 'line'}),
  Object.freeze({id: 'widget-bar', visualizationId: 'bar'})
]);
const rendererIds = Object.freeze(['area', 'bar', 'donut', 'gauge', 'histogram', 'line', 'lollipop', 'multi-line', 'report', 'table']);

export function defaultStudioState() { return defaultWidgets.map((widget) => ({...widget})); }

export function normalizeStudioState(value) {
  const source = Array.isArray(value) ? value : defaultStudioState();
  const seen = new Set(); const normalized = [];
  for (const candidate of source.slice(0, 12)) {
    const visualizationId = String(candidate?.visualizationId ?? '');
    if (!getVisualization(visualizationId) || seen.has(visualizationId)) continue;
    seen.add(visualizationId); normalized.push({id: `widget-${visualizationId}`, visualizationId});
  }
  return normalized.length ? normalized : defaultStudioState();
}

export function moveStudioWidget(widgets, visualizationId, direction) {
  const current = normalizeStudioState(widgets); const index = current.findIndex((widget) => widget.visualizationId === visualizationId); const target = index + Number(direction);
  if (index < 0 || target < 0 || target >= current.length) return current;
  const next = current.slice(); [next[index], next[target]] = [next[target], next[index]]; return next;
}

export function toggleStudioWidget(widgets, visualizationId) {
  const current = normalizeStudioState(widgets); const id = String(visualizationId);
  if (!getVisualization(id)) return current;
  if (current.some((widget) => widget.visualizationId === id)) return current.filter((widget) => widget.visualizationId !== id).length ? current.filter((widget) => widget.visualizationId !== id) : current;
  if (current.length >= 12) return current;
  return [...current, {id: `widget-${id}`, visualizationId: id}];
}

export function studioPayload({country, regionId = 'POL', locale = 'en', widgets = []}) {
  return {schema: 'fincore-v2-studio-layout-v1', generatedAt: new Date().toISOString(), locale, geography: {iso3: country?.code ?? null, regionId}, widgets: normalizeStudioState(widgets).map((widget, order) => ({...widget, order}))};
}
export function rendererStatus(visualizationId) { return rendererIds.includes(String(visualizationId)) ? 'ready' : 'staged'; }

function labelFor(id) { return id.replaceAll('-', ' ').replace(/\b\w/g, (character) => character.toUpperCase()); }
function node(document, tag, text = '') { const element = document.createElement(tag); if (text) element.textContent = text; return element; }
function formatValue(value, locale) { return value === null || value === undefined ? '—' : new Intl.NumberFormat(locale === 'pl' ? 'pl-PL' : 'en-US', {maximumFractionDigits: 2}).format(value); }
function svgNode(document, tag) { return document.createElementNS('http://www.w3.org/2000/svg', tag); }

function renderPreview(document, widget, preview, t) {
  const box = node(document, 'div'); box.className = 'studio-preview';
  if (rendererStatus(widget.visualizationId) === 'staged') { box.append(node(document, 'small', `${t('studio.rendererStaged')} · ${labelFor(widget.visualizationId)}`)); return box; }
  box.append(node(document, 'small', t('studio.rendererReady')));
  if (widget.visualizationId === 'report') {
    const list = node(document, 'ul'); list.className = 'studio-preview-list';
    for (const row of (preview.reportRows ?? []).slice(0, 3)) { const item = node(document, 'li'); item.append(node(document, 'strong', row.label), document.createTextNode(` · ${formatValue(row.value, preview.locale)}`)); list.append(item); }
    box.append(list); return box;
  }
  if (widget.visualizationId === 'table') {
    const table = node(document, 'table'); table.className = 'studio-preview-table'; const head = node(document, 'thead'); const headRow = node(document, 'tr'); for (const label of [t('profile.country'), t(preview.indicator?.labelKey ?? 'profile.source')]) headRow.append(node(document, 'th', label)); head.append(headRow); table.append(head);
    const body = node(document, 'tbody'); for (const entry of preview.comparison ?? []) { const row = node(document, 'tr'); row.append(node(document, 'td', entry.label), node(document, 'td', formatValue(entry.value, preview.locale))); body.append(row); } table.append(body); box.append(table); return box;
  }
  if (widget.visualizationId === 'bar') {
    const bars = node(document, 'div'); bars.className = 'studio-bars'; const values = (preview.comparison ?? []).map((entry) => entry.value).filter((value) => typeof value === 'number'); const max = Math.max(1, ...values);
    for (const entry of preview.comparison ?? []) { const row = node(document, 'div'); row.className = 'studio-bar-row'; const label = node(document, 'span', entry.code); const track = node(document, 'span'); track.className = 'studio-bar-track'; const fill = node(document, 'span'); fill.className = 'studio-bar-fill'; fill.style.width = `${typeof entry.value === 'number' ? Math.max(3, entry.value / max * 100) : 0}%`; track.append(fill); row.append(label, track, node(document, 'small', formatValue(entry.value, preview.locale))); bars.append(row); } box.append(bars); return box;
  }
  if (widget.visualizationId === 'gauge') {
    const card = node(document, 'div'); card.className = 'studio-kpi'; card.setAttribute('role', 'status');
    card.append(node(document, 'strong', formatValue(preview.kpiValue, preview.locale)), node(document, 'small', `${preview.kpiLabel ?? ''} · ${preview.kpiPeriod ?? ''}`));
    box.append(card); return box;
  }
  if (widget.visualizationId === 'multi-line') {
    const series = (preview.series ?? []).filter((entry) => (entry.history ?? []).some((observation) => typeof observation.value === 'number'));
    if (!series.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const allValues = series.flatMap((entry) => entry.history.map((observation) => observation.value).filter((value) => typeof value === 'number'));
    const min = Math.min(...allValues); const max = Math.max(...allValues); const range = max - min || 1;
    const svg = svgNode(document, 'svg'); svg.className.baseVal = 'studio-multiline'; svg.setAttribute('viewBox', '0 0 420 150'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId));
    series.forEach((entry, seriesIndex) => { const points = entry.history.map((observation, index) => typeof observation.value === 'number' ? `${20 + index * (380 / Math.max(entry.history.length - 1, 1))},${115 - ((observation.value - min) / range) * 90}` : '').filter(Boolean).join(' '); const line = svgNode(document, 'polyline'); line.setAttribute('points', points); line.setAttribute('class', `studio-series studio-series-${seriesIndex % 4}`); svg.append(line); });
    box.append(svg);
    const legend = node(document, 'ul'); legend.className = 'studio-preview-list'; for (const entry of series) legend.append(node(document, 'li', `${entry.label} · ${formatValue(entry.history.at(-1)?.value ?? null, preview.locale)}`)); box.append(legend); return box;
  }
  if (widget.visualizationId === 'area') {
    const observations = (preview.history ?? []).map((entry) => entry.value).filter((value) => typeof value === 'number');
    if (!observations.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const min = Math.min(...observations); const max = Math.max(...observations); const range = max - min || 1;
    const svg = svgNode(document, 'svg'); svg.className.baseVal = 'studio-area'; svg.setAttribute('viewBox', '0 0 420 130'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId));
    const points = (preview.history ?? []).map((entry, index) => typeof entry.value === 'number' ? `${20 + index * (380 / Math.max((preview.history.length - 1), 1))},${110 - ((entry.value - min) / range) * 90}` : '').filter(Boolean);
    if (!points.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const fill = svgNode(document, 'polygon'); fill.setAttribute('points', [`20,110`, ...points, `${20 + (points.length - 1) * (380 / Math.max((preview.history.length - 1), 1))},110`].join(' ')); fill.setAttribute('class', 'studio-area-fill'); svg.append(fill);
    const line = svgNode(document, 'polyline'); line.setAttribute('points', points.join(' ')); line.setAttribute('class', 'studio-area-line'); svg.append(line); box.append(svg); return box;
  }
  if (widget.visualizationId === 'donut') {
    const entries = (preview.comparison ?? []).filter((entry) => typeof entry.value === 'number' && entry.value > 0);
    if (entries.length < 2) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const total = entries.reduce((sum, entry) => sum + entry.value, 0); const circumference = 2 * Math.PI * 42;
    const svg = svgNode(document, 'svg'); svg.className.baseVal = 'studio-donut'; svg.setAttribute('viewBox', '0 0 420 150'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId));
    const background = svgNode(document, 'circle'); background.setAttribute('cx', '70'); background.setAttribute('cy', '70'); background.setAttribute('r', '42'); background.setAttribute('class', 'studio-donut-background'); svg.append(background);
    let offset = 0;
    for (const [index, entry] of entries.entries()) { const segment = svgNode(document, 'circle'); const length = (entry.value / total) * circumference; segment.setAttribute('cx', '70'); segment.setAttribute('cy', '70'); segment.setAttribute('r', '42'); segment.setAttribute('class', `studio-donut-segment studio-series-${index % 4}`); segment.setAttribute('stroke-dasharray', `${length} ${circumference - length}`); segment.setAttribute('stroke-dashoffset', String(-offset)); segment.setAttribute('transform', 'rotate(-90 70 70)'); segment.setAttribute('aria-label', `${entry.label}: ${formatValue(entry.value, preview.locale)}`); svg.append(segment); offset += length; }
    box.append(svg);
    const legend = node(document, 'ul'); legend.className = 'studio-preview-list'; for (const entry of entries) legend.append(node(document, 'li', `${entry.label} · ${formatValue(entry.value, preview.locale)}`)); box.append(legend); return box;
  }
  if (widget.visualizationId === 'lollipop') {
    const entries = (preview.comparison ?? []).filter((entry) => typeof entry.value === 'number');
    if (!entries.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const min = Math.min(0, ...entries.map((entry) => entry.value)); const max = Math.max(0, ...entries.map((entry) => entry.value)); const range = max - min || 1;
    const svg = svgNode(document, 'svg'); svg.className.baseVal = 'studio-lollipop'; svg.setAttribute('viewBox', '0 0 420 160'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId));
    const baseline = svgNode(document, 'line'); const zeroX = 24 + ((0 - min) / range) * 320; baseline.setAttribute('x1', String(zeroX)); baseline.setAttribute('y1', '10'); baseline.setAttribute('x2', String(zeroX)); baseline.setAttribute('y2', String(20 + Math.max(entries.length - 1, 0) * 25)); baseline.setAttribute('class', 'studio-lollipop-baseline'); svg.append(baseline);
    for (const [index, entry] of entries.entries()) { const y = 20 + index * 25; const x = 24 + ((entry.value - min) / range) * 320; const stem = svgNode(document, 'line'); stem.setAttribute('x1', String(zeroX)); stem.setAttribute('y1', String(y)); stem.setAttribute('x2', String(x)); stem.setAttribute('y2', String(y)); stem.setAttribute('class', 'studio-lollipop-stem'); svg.append(stem); const dot = svgNode(document, 'circle'); dot.setAttribute('cx', String(x)); dot.setAttribute('cy', String(y)); dot.setAttribute('r', '5'); dot.setAttribute('class', `studio-lollipop-dot studio-series-${index % 4}`); dot.setAttribute('aria-label', `${entry.label}: ${formatValue(entry.value, preview.locale)}`); svg.append(dot); }
    box.append(svg); return box;
  }
  if (widget.visualizationId === 'histogram') {
    const values = (preview.history ?? []).map((entry) => entry.value).filter((value) => typeof value === 'number');
    if (!values.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
    const min = Math.min(...values); const max = Math.max(...values); const range = max - min; const binCount = Math.min(4, values.length); const step = range === 0 ? 1 : range / binCount; const bins = Array.from({length: binCount}, () => 0);
    for (const value of values) bins[Math.min(binCount - 1, Math.floor((value - min) / step))] += 1;
    const svg = svgNode(document, 'svg'); svg.className.baseVal = 'studio-histogram'; svg.setAttribute('viewBox', '0 0 420 150'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId));
    const maxCount = Math.max(...bins, 1); bins.forEach((count, index) => { const width = 320 / binCount; const bar = svgNode(document, 'rect'); bar.setAttribute('x', String(24 + index * width)); bar.setAttribute('y', String(120 - (count / maxCount) * 90)); bar.setAttribute('width', String(Math.max(4, width - 4))); bar.setAttribute('height', String((count / maxCount) * 90)); bar.setAttribute('class', 'studio-histogram-bar'); bar.setAttribute('aria-label', `${formatValue(min + index * step, preview.locale)}–${formatValue(min + (index + 1) * step, preview.locale)}: ${count}`); svg.append(bar); });
    box.append(svg); return box;
  }
  const svg = svgNode(document, 'svg'); svg.setAttribute('viewBox', '0 0 420 130'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', labelFor(widget.visualizationId)); const observations = (preview.history ?? []).map((entry) => entry.value).filter((value) => typeof value === 'number');
  if (!observations.length) { box.append(node(document, 'small', t('status.noData'))); return box; }
  const min = Math.min(...observations); const max = Math.max(...observations); const range = max - min || 1; const points = (preview.history ?? []).map((entry, index) => typeof entry.value === 'number' ? `${20 + index * (380 / Math.max((preview.history.length - 1), 1))},${110 - ((entry.value - min) / range) * 90}` : '').filter(Boolean).join(' '); const line = svgNode(document, 'polyline'); line.setAttribute('points', points); line.setAttribute('class', 'studio-line'); svg.append(line); box.append(svg); return box;
}

export function renderStudio(container, {widgets = [], shape = {}, preview = {}, t, onAdd, onMove, onRemove, onReset, onExport} = {}) {
  container.replaceChildren();
  const heading = node(container.ownerDocument, 'h3', t('studio.title')); const intro = node(container.ownerDocument, 'p', t('studio.intro')); intro.className = 'muted';
  const controls = node(container.ownerDocument, 'div'); controls.className = 'studio-controls';
  const select = node(container.ownerDocument, 'select'); select.id = 'studio-add-select'; select.setAttribute('aria-label', t('studio.add'));
  for (const definition of visualizationRegistry) { const option = node(container.ownerDocument, 'option', `${labelFor(definition.id)} · ${definition.family}`); option.value = definition.id; option.disabled = widgets.some((widget) => widget.visualizationId === definition.id); select.append(option); }
  const add = node(container.ownerDocument, 'button', t('studio.addButton')); add.type = 'button'; add.id = 'studio-add'; add.addEventListener('click', () => onAdd?.(select.value));
  const reset = node(container.ownerDocument, 'button', t('studio.reset')); reset.type = 'button'; reset.id = 'studio-reset'; reset.addEventListener('click', () => onReset?.());
  const exportButton = node(container.ownerDocument, 'button', t('studio.export')); exportButton.type = 'button'; exportButton.id = 'studio-export'; exportButton.addEventListener('click', () => onExport?.());
  controls.append(select, add, reset, exportButton);
  const summary = node(container.ownerDocument, 'p', `${t('studio.selected')}: ${widgets.length} / 12`); summary.className = 'status';
  const list = node(container.ownerDocument, 'ol'); list.className = 'studio-list';
  for (const [index, widget] of widgets.entries()) {
    const definition = getVisualization(widget.visualizationId); const item = node(container.ownerDocument, 'li'); item.className = 'studio-item';
    const title = node(container.ownerDocument, 'strong', `${labelFor(widget.visualizationId)} · ${definition?.family ?? ''}`); const hint = node(container.ownerDocument, 'small', definition?.required?.length ? `${t('studio.requires')}: ${definition.required.join(', ')}` : t('studio.supported')); hint.className = 'muted';
    const actions = node(container.ownerDocument, 'div'); actions.className = 'studio-item-actions';
    const up = node(container.ownerDocument, 'button', '↑'); up.type = 'button'; up.setAttribute('aria-label', `${t('studio.moveUp')} ${labelFor(widget.visualizationId)}`); up.disabled = index === 0; up.addEventListener('click', () => onMove?.(widget.visualizationId, -1));
    const down = node(container.ownerDocument, 'button', '↓'); down.type = 'button'; down.setAttribute('aria-label', `${t('studio.moveDown')} ${labelFor(widget.visualizationId)}`); down.disabled = index === widgets.length - 1; down.addEventListener('click', () => onMove?.(widget.visualizationId, 1));
    const remove = node(container.ownerDocument, 'button', t('studio.remove')); remove.type = 'button'; remove.addEventListener('click', () => onRemove?.(widget.visualizationId)); actions.append(up, down, remove); item.append(title, hint, actions, renderPreview(container.ownerDocument, widget, preview, t)); list.append(item);
  }
  container.append(heading, intro, controls, summary, list);
}
