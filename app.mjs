import {audit, baselinePolicy, findFeasiblePolicies, reserve, simulate} from './model.mjs';
import {adjustments, budgetVariance, challengeMet, challenges, incomeStatement, reconcile} from './analytics.mjs';
import {publicDataDefinitions, publicDataRows, publicDataSnapshot} from './public-data.mjs';
import {answerQuestion, modelCard} from './ai-intelligence.mjs';
import {globalDirectoryMetadata, searchGlobalDirectory} from './global-directory.mjs';
import {normalizeLocale, translate} from './locales.mjs';

const byId = id => document.getElementById(id);
const currency = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0});
const money = cents => currency.format(cents / 100);
const signed = cents => cents > 0 ? '+' + money(cents) : money(cents);
const baseline = simulate();
const performance = budgetVariance();
const statements = incomeStatement();
const percent = new Intl.NumberFormat('en-US', {style: 'percent', maximumFractionDigits: 1});
const reviewed = new Set();
const keys = Object.keys(baselinePolicy);
const storedLocale = (() => { try { return localStorage.getItem('fincore-locale'); } catch { return null; } })();
let currentLocale = normalizeLocale(storedLocale || (navigator.language || '').slice(0, 2));
const t = (key, values = {}) => translate(key, currentLocale, values);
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
  byId('chart').innerHTML = grid.join('') + horizontal(reserve, '#9d5908', '4 4') +
    `<line x1="${x(index)}" x2="${x(index)}" y1="31" y2="221" stroke="#a9b9bf" stroke-dasharray="3 4"/>
    <polyline points="${points(latest.rows)}" fill="none" stroke="#00694f" stroke-width="3"/>
    <polyline points="${points(baseline.rows)}" fill="none" stroke="#65768a" stroke-width="2" stroke-dasharray="5 5"/>
    <circle cx="${x(index)}" cy="${y(row.closing)}" r="5" fill="#00694f" stroke="white" stroke-width="2"/>` +
    latest.rows.map((entry, i) => `<text x="${x(i)}" y="244" fill="#526472" text-anchor="middle" font-size="13">${entry.week}</text>`).join('');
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
      line.textContent = `${t(labelKey)}: ${value == null ? t('public.missing') : value.toFixed(1) + '%'}`;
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
    code.textContent = `ISO ${entry.alpha3} · M49 ${entry.m49} · ${entry.region || 'Region not assigned'}`;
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
  byId('ask-status').textContent = `${t(result.mode === 'grounded' ? 'ask.statusGrounded' : 'ask.statusFallback')} · intent ${classification.label} · model confidence ${Math.round(classification.confidence * 100)}%`;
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
  byId('locale').value = currentLocale;
  for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) element.placeholder = t(element.dataset.i18nPlaceholder);
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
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
  byId('lowdiff').textContent = signed(latest.lowest - baseline.lowest) + ' vs baseline';
  byId('close').textContent = money(latest.closing);
  byId('closediff').textContent = signed(latest.closing - baseline.closing) + ' vs baseline';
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
  byId('audit-summary').textContent = `${flagged.length} flagged records · ${reviewed.size} reviewed`;
  const table = byId('invoices');
  table.replaceChildren();
  for (const invoice of rows) {
    const row = table.insertRow();
    cells(row, [invoice.vendor + ' / ' + invoice.number, money(invoice.amount), invoice.reasons.join(' · ') || 'Clear']);
    row.cells[2].className = invoice.reasons.length ? 'flag' : 'clear';
    const action = row.insertCell();
    if (!invoice.reasons.length) {
      action.textContent = '—';
      continue;
    }
    const button = document.createElement('button');
    const marked = reviewed.has(invoice.id);
    button.textContent = marked ? 'Reviewed' : 'Mark reviewed';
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
  byId('budget-summary').textContent = `Operating profit: ${money(performance.actual)} actual · ${money(performance.plan)} budget · ${signed(performance.variance)} variance`;
  const statementBody = byId('income-statement');
  statementBody.replaceChildren();
  for (const period of statements) {
    const row = statementBody.insertRow();
    const periodHeading = document.createElement('th');
    periodHeading.scope = 'row';
    periodHeading.textContent = period.label;
    row.append(periodHeading);
    cells(row, [
      ...[period.revenue, period.costOfSales, period.grossProfit, period.operatingExpenses, period.operatingProfit].map(money),
      percent.format(period.grossMargin), percent.format(period.operatingMargin)
    ]);
  }
  byId('budget').replaceChildren();
  const adverseDriver = performance.rows.reduce((largest, row) => row.variance < largest.variance ? row : largest);
  byId('budget-driver').textContent = adverseDriver.variance < 0
    ? `Largest adverse driver: ${adverseDriver.label} (${signed(adverseDriver.variance)}).`
    : 'All account variances are favorable or on budget.';
  for (const row of performance.rows) {
    cells(byId('budget').insertRow(), [row.label, money(row.plan), money(row.actual), signed(row.variance)]);
  }
}

function selectedAdjustments() {
  return [...byId('adjustments').querySelectorAll(':checked')].map(input => input.value);
}

function renderReconciliation() {
  const {bank, ledger, difference} = reconcile(selectedAdjustments());
  byId('reconciliation').textContent = `Bank ${money(bank)} · Ledger ${money(ledger)} · ` +
    (difference === 0 ? t('reconciliation.balanced') : t('reconciliation.difference', {difference: signed(difference)}));
}

function exportBrief() {
  const inputs = policy();
  const challenge = challenges[byId('challenge').value];
  const selected = selectedAdjustments();
  const report = {
    notice: 'Synthetic educational simulation. Monetary amounts are USD cents.',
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
    assumptions: 'Collections shift one week earlier. Supplier payments shift one week later under agreed terms. Spending cuts exclude operational impacts. Invoice flags require investigation.',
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

for (const [id, challenge] of Object.entries(challenges)) {
  byId('challenge').add(new Option(challenge.label, id));
}
for (const {week} of baseline.rows) byId('week').add(new Option(String(week), String(week)));
for (const adjustment of adjustments) {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = adjustment.id;
  const side = adjustment.side === 'bank' ? 'Bank' : 'Ledger';
  label.append(input, `${adjustment.label} · ${side} ${signed(adjustment.amount)}`);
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
