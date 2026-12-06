import {audit, baselinePolicy, findFeasiblePolicies, reserve, simulate} from './model.mjs';
import {adjustments, budgetVariance, challengeMet, challenges, incomeStatement, reconcile} from './analytics.mjs';
import {publicDataDefinitions, publicDataRows, publicDataSnapshot} from './public-data.mjs';
import {answerQuestion, modelCard} from './ai-intelligence.mjs';
import {globalDirectoryMetadata, searchGlobalDirectory} from './global-directory.mjs';
import {normalizeLocale, translate} from './locales.mjs';

const byId = id => document.getElementById(id);
const reviewed = new Set();
const keys = Object.keys(baselinePolicy);
const storedLocale = (() => { try { return localStorage.getItem('fincore-locale'); } catch { return null; } })();
let currentLocale = normalizeLocale(storedLocale || (navigator.language || '').slice(0, 2));
const t = (key, values = {}) => translate(key, currentLocale, values);
const money = cents => new Intl.NumberFormat(currentLocale === 'pl' ? 'pl-PL' : 'en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0}).format(cents / 100);
const signed = cents => cents > 0 ? '+' + money(cents) : money(cents);
const baseline = simulate();
const performance = budgetVariance();
const statements = incomeStatement();
const percent = value => new Intl.NumberFormat(currentLocale === 'pl' ? 'pl-PL' : 'en-US', {style: 'percent', maximumFractionDigits: 1}).format(value);
const policy = () => Object.fromEntries(keys.map(key => [key, Number(byId(key).value)]));
let latest = baseline;
let latestPlan = null;
let latestAsk = null;

function chart() {
  const values = [...baseline.rows, ...latest.rows].map(row => row.closing);
  const step = Math.max(1000000, Math.ceil((Math.max(reserve, ...values) - Math.min(0, ...values)) / 4000000) * 1000000);
  const min = Math.floor(Math.min(0, ...values) / step) * step;
  const max = Math.ceil(Math.max(reserve, ...values) / step) * step;
  const x = index => 65 + index * 43.5;
  const y = value => 221 - (value - min) / (max - min) * 190;
  const horizontal = (value, color, dash = '') => `<line x1="65" x2="587" y1="${y(value)}" y2="${y(value)}" stroke="${color}" stroke-dasharray="${dash}"/>`;
  const points = rows => rows.map((row, index) => `${x(index)},${y(row.closing)}`).join(' ');
  const grid = [];
  for (let value = min; value <= max; value += step) {
    grid.push(horizontal(value, value === 0 ? '#a9b9bf' : '#dbe5e8'));
    grid.push(`<text x="56" y="${y(value) + 4}" fill="#526472" text-anchor="end" font-size="13">${value / 100000}k</text>`);
  }
  const index = Number(byId('week').value) - 1;
  const row = latest.rows[index];
  const tooltip = t('chart.tooltip', {week: row.week, scenario: money(row.closing), baseline: money(baseline.rows[index].closing)});
  byId('chart').innerHTML = `<title>${t('aria.chart')}</title><desc>${t('chart.description', {reserve: money(reserve)})}</desc>` + grid.join('') + horizontal(reserve, '#9d5908', '4 4') +
    `<line x1="${x(index)}" x2="${x(index)}" y1="31" y2="221" stroke="#a9b9bf" stroke-dasharray="3 4"/>
    <polyline points="${points(latest.rows)}" fill="none" stroke="#00694f" stroke-width="3"/>
    <polyline points="${points(baseline.rows)}" fill="none" stroke="#65768a" stroke-width="2" stroke-dasharray="5 5"/>
    <circle cx="${x(index)}" cy="${y(row.closing)}" r="5" fill="#00694f" stroke="white" stroke-width="2" tabindex="0" aria-label="${tooltip}"><title>${tooltip}</title></circle>` +
    `<text class="axis-label axis-cash" x="14" y="31" fill="#526472" font-size="11" transform="rotate(-90 14 31)">${t('chart.axis.cash')}</text>` +
    latest.rows.map((entry, i) => `<text x="${x(i)}" y="244" fill="#526472" text-anchor="middle" font-size="13">${entry.week}</text>`).join('') +
    `<text class="axis-label axis-week" x="326" y="259" fill="#526472" text-anchor="middle" font-size="11">${t('chart.axis.week')}</text>`;
  byId('week-summary').textContent = t('week.summary', {week: row.week, closing: money(row.closing), baseline: money(baseline.rows[index].closing)});
}

function cells(row, values) {
  for (const value of values) {
    const cell = row.insertCell();
    cell.textContent = value;
  }
}

function renderPublicData() {
  const grid = byId('public-data-grid');
  grid.replaceChildren();
  for (const row of publicDataRows()) {
    const card = document.createElement('article');
    const heading = document.createElement('strong');
    heading.textContent = row.country;
    card.append(heading);
    for (const metric of Object.keys(publicDataDefinitions)) {
      const value = row.values[metric];
      const line = document.createElement('span');
      const labelKey = metric === 'gdpGrowth' ? 'public.gdp' : metric === 'inflation' ? 'public.inflation' : 'public.unemployment';
      const displayed = value == null ? t('public.missing') : `${new Intl.NumberFormat(currentLocale === 'pl' ? 'pl-PL' : 'en-US', {minimumFractionDigits: 1, maximumFractionDigits: 1}).format(value)}%`;
      line.textContent = `${t(labelKey)}: ${displayed}`;
      card.append(line);
    }
    grid.append(card);
  }
  grid.dataset.provider = publicDataSnapshot.provider;
}

function renderDirectory(query = '') {
  const results = searchGlobalDirectory(query, query.trim() ? 20 : 8);
  const observed = new Set(publicDataSnapshot.records
    .filter(record => Object.keys(publicDataDefinitions).some(metric => record[metric] != null))
    .map(record => record.code));
  const list = byId('country-results');
  list.replaceChildren();
  for (const entry of results) {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = entry.name;
    const code = document.createElement('span');
    code.textContent = `${t('directory.iso', {code: entry.alpha3})} · ${t('directory.m49', {code: entry.m49})} · ${entry.region || t('directory.regionUnknown')}`;
    const coverage = document.createElement('span');
    coverage.textContent = observed.has(entry.alpha3) ? t('directory.available') : t('directory.only');
    coverage.className = observed.has(entry.alpha3) ? 'coverage available' : 'coverage';
    item.append(name, code, coverage);
    list.append(item);
  }
  byId('directory-status').textContent = results.length
    ? t('directory.showing', {count: results.length, kind: query.trim() ? t('directory.matching') : t('directory.baseline')})
    : t('directory.noMatch');
  byId('directory-source-count').textContent = t('directory.source', {count: globalDirectoryMetadata.count, records: publicDataSnapshot.records.length});
}

function renderAskResult(result) {
  latestAsk = result;
  const answer = byId('ask-answer');
  answer.hidden = false;
  byId('ask-answer-text').textContent = result.answer;
  const classification = result.classification;
  byId('ask-status').textContent = t('ask.statusDetail', {status: t(result.mode === 'grounded' ? 'ask.statusGrounded' : 'ask.statusFallback'), intent: t('ask.intent.' + classification.label), confidence: Math.round(classification.confidence * 100)});
  byId('ask-method').textContent = t('ask.method', {version: modelCard.version, architecture: modelCard.architecture});
  const evidence = byId('ask-evidence');
  evidence.replaceChildren();
  if (!result.evidence.length) {
    const item = document.createElement('li');
    item.textContent = t('ask.noSource');
    evidence.append(item);
  } else {
    for (const source of result.evidence) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = source.url;
      link.textContent = source.label;
      item.append(link, ` · ${source.claim}`);
      evidence.append(item);
    }
  }
  byId('ask-followups').textContent = result.followUps.length ? t('ask.tryNext', {questions: result.followUps.join(' · ')}) : '';
}

function askFincore() {
  try {
    renderAskResult(answerQuestion({
      question: byId('ask-question').value,
      snapshot: publicDataSnapshot,
      scenario: latest,
      baseline,
      challenge: challenges[byId('challenge').value],
      locale: currentLocale
    }));
  } catch (error) {
    byId('ask-status').textContent = error.message;
  }
}

function applyLocale() {
  document.documentElement.lang = currentLocale;
  document.title = t('page.title');
  byId('locale').value = currentLocale;
  for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) element.placeholder = t(element.dataset.i18nPlaceholder);
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  for (const option of byId('challenge').options) option.textContent = t(option.dataset.i18n);
  for (const label of byId('adjustments').querySelectorAll('[data-adjustment-id]')) {
    const adjustment = adjustments.find(item => item.id === label.dataset.adjustmentId);
    const side = adjustment.side === 'bank' ? t('reconcile.bank') : t('reconcile.ledger');
    label.querySelector('span').textContent = `${t('adjust.' + adjustment.id)} · ${side} ${signed(adjustment.amount)}`;
  }
  renderPublicData();
  renderScenario();
  renderAudit();
  renderBudget();
  renderReconciliation();
  renderDirectory(byId('country-search').value);
  if (latestAsk) askFincore();
}

function renderScenario() {
  const inputs = policy();
  latest = simulate(inputs);
  for (const key of keys) byId(key + '-value').textContent = inputs[key] + '%';
  const challenge = challenges[byId('challenge').value];
  const gap = Math.max(0, reserve - latest.lowest);
  const worst = latest.rows.find(row => row.closing === latest.lowest);
  const goal = challenge.maxCost < 20
    ? t('mission.goalCap', {minimum: money(challenge.minimum), max: challenge.maxCost})
    : t('mission.goal', {minimum: money(challenge.minimum)});
  byId('mission').textContent = (challengeMet(latest, inputs, challenge) ? t('mission.met') : t('mission.open')) + goal;
  byId('low').textContent = money(latest.lowest);
  byId('lowdiff').textContent = t('metric.vsBaseline', {value: signed(latest.lowest - baseline.lowest)});
  byId('close').textContent = money(latest.closing);
  byId('closediff').textContent = t('metric.vsBaseline', {value: signed(latest.closing - baseline.closing)});
  byId('breaches').textContent = latest.breaches;
  byId('deferred').textContent = money(latest.deferred);
  byId('recommendation').textContent = gap
    ? t('risk.gap', {week: worst.week, gap: money(gap)})
    : latest.deferred
      ? t('risk.deferred', {amount: money(latest.deferred)})
      : t('risk.holds');
  if (inputs.cost > challenge.maxCost) {
    const capMessage = t('risk.cap', {points: inputs.cost - challenge.maxCost, max: challenge.maxCost});
    byId('recommendation').textContent = capMessage + ' ' + byId('recommendation').textContent;
  }
  byId('summary').textContent = t('scenario.summary', {savings: money(latest.savings), closing: money(latest.closing - latest.deferred)});
  const forecast = byId('forecast');
  forecast.replaceChildren();
  for (const {week, opening, receipts, suppliers, opex, closing} of latest.rows) {
    cells(forecast.insertRow(), [week, ...[opening, receipts, suppliers, opex, closing].map(money)]);
  }
  chart();
}

function renderAudit() {
  const rows = audit();
  const flagged = rows.filter(row => row.reasons.length);
  byId('audit-summary').textContent = t('controls.summary', {flagged: flagged.length, reviewed: reviewed.size});
  const table = byId('invoices');
  table.replaceChildren();
  for (const invoice of rows) {
    const row = table.insertRow();
    const reasons = invoice.reasons.map(reason => reason === 'Duplicate vendor / invoice reference' ? t('controls.reason.duplicate') : reason === 'Missing purchase order' ? t('controls.reason.po') : reason === 'High-value review threshold' ? t('controls.reason.high') : reason);
    cells(row, [invoice.vendor + ' / ' + invoice.number, money(invoice.amount), reasons.join(' · ') || t('controls.clear')]);
    row.cells[2].className = invoice.reasons.length ? 'flag' : 'clear';
    const action = row.insertCell();
    if (!invoice.reasons.length) {
      action.textContent = t('controls.none');
      continue;
    }
    const button = document.createElement('button');
    const marked = reviewed.has(invoice.id);
    button.textContent = marked ? t('controls.reviewedButton') : t('controls.review');
    button.setAttribute('aria-label', `${button.textContent}: ${invoice.id} ${invoice.vendor}`);
    button.setAttribute('aria-pressed', String(marked));
    button.dataset.id = invoice.id;
    button.addEventListener('click', () => {
      if (marked) reviewed.delete(invoice.id);
      else reviewed.add(invoice.id);
      renderAudit();
      table.querySelector(`[data-id="${invoice.id}"]`).focus();
    });
    action.append(button);
  }
}

function renderBudget() {
  byId('budget-summary').textContent = t('budget.summary', {actual: money(performance.actual), plan: money(performance.plan), variance: signed(performance.variance)});
  const statementBody = byId('income-statement');
  statementBody.replaceChildren();
  for (const period of statements) {
    const row = statementBody.insertRow();
    const periodHeading = document.createElement('th');
    periodHeading.scope = 'row';
    row.append(periodHeading);
    const periodKey = period.label === 'Prior month actual' ? 'statement.prior' : period.label === 'Latest month budget' ? 'statement.budget' : 'statement.actual';
    periodHeading.textContent = t(periodKey);
    cells(row, [
      ...[period.revenue, period.costOfSales, period.grossProfit, period.operatingExpenses, period.operatingProfit].map(money),
      percent(period.grossMargin), percent(period.operatingMargin)
    ]);
  }
  byId('budget').replaceChildren();
  const adverseDriver = performance.rows.reduce((largest, row) => row.variance < largest.variance ? row : largest);
  const budgetLabel = label => label === 'Revenue' ? t('budget.label.revenue') : label === 'Cost of sales' ? t('budget.label.cost') : label === 'Payroll' ? t('budget.label.payroll') : label === 'Logistics' ? t('budget.label.logistics') : t('budget.label.other');
  byId('budget-driver').textContent = adverseDriver.variance < 0
    ? t('budget.driverAdverse', {label: budgetLabel(adverseDriver.label), variance: signed(adverseDriver.variance)})
    : t('budget.driverGood');
  for (const row of performance.rows) {
    cells(byId('budget').insertRow(), [budgetLabel(row.label), money(row.plan), money(row.actual), signed(row.variance)]);
  }
}

function selectedAdjustments() {
  return [...byId('adjustments').querySelectorAll(':checked')].map(input => input.value);
}

function renderReconciliation() {
  const {bank, ledger, difference} = reconcile(selectedAdjustments());
  byId('reconciliation').textContent = `${t('reconcile.bank')} ${money(bank)} · ${t('reconcile.ledger')} ${money(ledger)} · ` +
    (difference === 0 ? t('reconciliation.balanced') : t('reconciliation.difference', {difference: signed(difference)}));
}

function exportBrief() {
  const inputs = policy();
  const challenge = challenges[byId('challenge').value];
  const selected = selectedAdjustments();
  const report = {
    notice: t('export.notice'),
    display: {
      title: t('export.title'),
      locale: currentLocale,
      recommendation: byId('recommendation').textContent,
      assumptions: t('export.assumptions')
    },
    policy: inputs,
    challenge: {...challenge, met: challengeMet(latest, inputs, challenge)},
    baseline,
    scenario: latest,
    budget: performance,
    incomeStatement: statements,
    reconciliation: {adjustments: adjustments.filter(item => selected.includes(item.id)), ...reconcile(selected)},
    invoiceReview: audit(),
    reviewedInvoiceIds: [...reviewed],
    recommendation: byId('recommendation').textContent,
    assumptions: t('export.assumptions'),
    decisionSearch: latestPlan,
    askFincore: latestAsk
  };
  download('fincore-decision-brief.json', JSON.stringify(report, null, 2), 'application/json');
}

function exportForecast() {
  const rows = latest.rows.map(({week, opening, receipts, suppliers, opex, closing}, index) =>
    [week, ...[opening, receipts, suppliers, opex, closing, baseline.rows[index].closing, reserve].map(cents => (cents / 100).toFixed(2))]);
  const columns = ['week', 'opening_usd', 'receipts_usd', 'supplier_payments_usd', 'opex_usd', 'closing_usd', 'baseline_closing_usd', 'reserve_usd'];
  download('fincore-synthetic-forecast.csv', [columns, ...rows].map(row => row.join(',')).join('\r\n') + '\r\n', 'text/csv');
}

function download(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], {type}));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function applyPolicy(inputs) {
  for (const key of keys) byId(key).value = inputs[key];
  renderScenario();
}

for (const [id] of Object.entries(challenges)) {
  const option = new Option('', id);
  option.dataset.i18n = `challenge.${id}`;
  byId('challenge').add(option);
}
for (const {week} of baseline.rows) byId('week').add(new Option(String(week), String(week)));
for (const adjustment of adjustments) {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = adjustment.id;
  label.dataset.adjustmentId = adjustment.id;
  const copy = document.createElement('span');
  label.append(input, copy);
  byId('adjustments').append(label);
}
for (const key of keys) byId(key).addEventListener('input', renderScenario);
byId('challenge').addEventListener('change', renderScenario);
byId('week').addEventListener('change', chart);
byId('adjustments').addEventListener('change', renderReconciliation);
byId('preset').addEventListener('click', () => applyPolicy({collections: 40, cost: challenges[byId('challenge').value].maxCost, deferral: 30}));
byId('find-plan').addEventListener('click', () => {
  const challenge = challenges[byId('challenge').value];
  const plans = findFeasiblePolicies({minimumReserve: challenge.minimum, maxCost: challenge.maxCost});
  latestPlan = plans[0] || null;
  byId('plan-result').textContent = latestPlan
    ? t('plan.found', {collections: latestPlan.policy.collections, cost: latestPlan.policy.cost, deferral: latestPlan.policy.deferral, lowest: money(latestPlan.scenario.lowest), deferred: money(latestPlan.scenario.deferred)})
    : t('plan.none');
});
byId('reset').addEventListener('click', () => applyPolicy(baselinePolicy));
byId('export').addEventListener('click', exportBrief);
byId('csv').addEventListener('click', exportForecast);
byId('ask-submit').addEventListener('click', askFincore);
byId('ask-example').addEventListener('click', () => {
  byId('ask-question').value = 'What is inflation in Poland?';
  askFincore();
});
byId('country-search').addEventListener('input', event => renderDirectory(event.target.value));
byId('locale').addEventListener('change', event => {
  currentLocale = normalizeLocale(event.target.value);
  try { localStorage.setItem('fincore-locale', currentLocale); } catch { /* storage is optional */ }
  applyLocale();
});
renderPublicData();
renderDirectory();
renderScenario();
renderAudit();
renderBudget();
renderReconciliation();
applyLocale();
