// Capability registry for the GIE visualization families. A registry entry
// describes the minimum data shape; renderers must still preserve provenance
// and explicit missingness.
const definitions = [
  ['map-choropleth', 'map', ['geography', 'quantitative']], ['map-bubbles', 'map', ['geography', 'quantitative']], ['map-heatmap', 'map', ['pointGeometry', 'quantitative']], ['map-flow', 'map', ['source', 'target', 'quantitative']],
  ['line', 'trend', ['time', 'quantitative']], ['multi-line', 'trend', ['time', 'series', 'quantitative']], ['area', 'trend', ['time', 'quantitative']], ['stacked-area', 'trend', ['time', 'series', 'quantitative']],
  ['bar', 'comparison', ['category', 'quantitative']], ['grouped-bar', 'comparison', ['category', 'series', 'quantitative']], ['stacked-bar', 'comparison', ['category', 'series', 'quantitative']], ['lollipop', 'comparison', ['category', 'quantitative']], ['waterfall', 'comparison', ['orderedSteps', 'quantitative']], ['combo', 'comparison', ['category', 'quantitative', 'secondaryQuantitative']],
  ['scatter', 'relationship', ['quantitative', 'quantitative']], ['bubble-scatter', 'relationship', ['quantitative', 'quantitative', 'size']], ['correlation-heatmap', 'relationship', ['quantitativeMatrix']], ['boxplot', 'distribution', ['category', 'quantitative']], ['histogram', 'distribution', ['quantitative']], ['density', 'distribution', ['quantitative']],
  ['pie', 'composition', ['category', 'quantitative']], ['donut', 'composition', ['category', 'quantitative']], ['treemap', 'composition', ['hierarchy', 'quantitative']], ['sunburst', 'composition', ['hierarchy', 'quantitative']],
  ['population-pyramid', 'demography', ['age', 'sex', 'quantitative']], ['funnel', 'flow', ['stage', 'quantitative']], ['radar', 'profile', ['category', 'quantitative']], ['gauge', 'kpi', ['singleQuantitative']], ['bullet', 'kpi', ['actual', 'target']],
  ['sankey', 'flow', ['source', 'target', 'quantitative']], ['chord', 'flow', ['source', 'target', 'quantitative']], ['network', 'relationship', ['source', 'target']], ['timeline', 'event', ['time', 'event']], ['calendar-heatmap', 'calendar', ['date', 'quantitative']],
  ['table', 'tabular', []], ['pivot-table', 'tabular', ['dimension', 'quantitative']], ['text', 'narrative', []], ['report', 'narrative', []]
];

export const visualizationRegistry = Object.freeze(definitions.map(([id, family, required]) => Object.freeze({id, family, required: Object.freeze(required)})));

const byId = new Map(visualizationRegistry.map((definition) => [definition.id, definition]));
export function listVisualizationTypes() { return visualizationRegistry; }
export function getVisualization(id) { return byId.get(String(id)) ?? null; }

export function evaluateVisualization(id, shape = {}) {
  const definition = getVisualization(id);
  if (!definition) return Object.freeze({id, supported: false, reason: 'Unknown visualization type.'});
  const missing = definition.required.filter((key) => !shape[key]);
  if (missing.length) return Object.freeze({id: definition.id, family: definition.family, supported: false, missing: Object.freeze(missing), reason: `Requires data shape: ${missing.join(', ')}.`});
  return Object.freeze({id: definition.id, family: definition.family, supported: true, missing: Object.freeze([]), reason: 'Data shape is compatible; preserve source, units, period and missingness.'});
}

export function evaluateAllVisualizations(shape = {}) { return Object.freeze(visualizationRegistry.map((definition) => evaluateVisualization(definition.id, shape))); }
