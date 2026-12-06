import {getVisualization, visualizationRegistry} from './visualizations.mjs';

const defaultWidgets = Object.freeze([
  Object.freeze({id: 'widget-report', visualizationId: 'report'}),
  Object.freeze({id: 'widget-table', visualizationId: 'table'}),
  Object.freeze({id: 'widget-line', visualizationId: 'line'}),
  Object.freeze({id: 'widget-bar', visualizationId: 'bar'})
]);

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

function labelFor(id) { return id.replaceAll('-', ' ').replace(/\b\w/g, (character) => character.toUpperCase()); }
function node(document, tag, text = '') { const element = document.createElement(tag); if (text) element.textContent = text; return element; }

export function renderStudio(container, {widgets = [], shape = {}, t, onAdd, onMove, onRemove, onReset, onExport} = {}) {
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
    const remove = node(container.ownerDocument, 'button', t('studio.remove')); remove.type = 'button'; remove.addEventListener('click', () => onRemove?.(widget.visualizationId)); actions.append(up, down, remove); item.append(title, hint, actions); list.append(item);
  }
  container.append(heading, intro, controls, summary, list);
}
