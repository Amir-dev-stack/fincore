// Synthetic USD amounts in integer cents. The budget period is historical and
// independent of the forward-looking cash forecast.
export const budget = Object.freeze([
  ['Revenue', 240000, 228000, 'revenue'],
  ['Cost of sales', 144000, 142500, 'expense'],
  ['Payroll', 42000, 43800, 'expense'],
  ['Logistics', 18000, 21200, 'expense'],
  ['Other operating costs', 12000, 11100, 'expense']
].map(([label, plan, actual, type]) => Object.freeze({label, plan: plan * 100, actual: actual * 100, type})));

export function budgetVariance() {
  const rows = budget.map(row => ({
    ...row,
    variance: row.type === 'revenue' ? row.actual - row.plan : row.plan - row.actual
  }));
  const plan = rows.reduce((total, row) => total + (row.type === 'revenue' ? row.plan : -row.plan), 0);
  const actual = rows.reduce((total, row) => total + (row.type === 'revenue' ? row.actual : -row.actual), 0);
  return {rows, plan, actual, variance: actual - plan};
}

export const adjustments = Object.freeze([
  {id: 'deposit', label: 'Deposit in transit', side: 'bank', amount: 680000},
  {id: 'payment', label: 'Outstanding payment', side: 'bank', amount: -420000},
  {id: 'fee', label: 'Unposted bank fee', side: 'ledger', amount: -5000},
  {id: 'interest', label: 'Unposted interest', side: 'ledger', amount: 1500}
].map(Object.freeze));

export function reconcile(selected = []) {
  const ids = new Set(selected);
  let bank = 4140000;
  let ledger = 4403500;
  for (const adjustment of adjustments) {
    if (!ids.has(adjustment.id)) continue;
    if (adjustment.side === 'bank') bank += adjustment.amount;
    else ledger += adjustment.amount;
  }
  return {bank, ledger, difference: bank - ledger};
}

export const challenges = Object.freeze({
  reserve: Object.freeze({label: 'Protect the reserve', minimum: 1500000, maxCost: 20}),
  terms: Object.freeze({label: 'Protect the reserve with fewer cuts', minimum: 1500000, maxCost: 14})
});

export function challengeMet(scenario, policy, challenge) {
  return scenario.lowest >= challenge.minimum && policy.cost <= challenge.maxCost;
}
