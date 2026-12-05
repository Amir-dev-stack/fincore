import test from 'node:test';
import assert from 'node:assert/strict';
import {adjustments, budgetVariance, challengeMet, challenges, incomeStatement, reconcile} from '../analytics.mjs';
import {simulate} from '../model.mjs';

test('signed account variances bridge plan to actual operating profit', () => {
  const result = budgetVariance();
  assert.equal(result.plan, 2400000);
  assert.equal(result.actual, 940000);
  assert.equal(result.variance, -1460000);
  assert.deepEqual(result.rows.map(row => row.variance), [-1200000, 150000, -180000, -320000, 90000]);
  assert.equal(result.rows.reduce((sum, row) => sum + row.variance, 0), result.variance);
});

test('statement and ledger adjustments apply to their own sides and close the gap', () => {
  assert.deepEqual(reconcile(), {bank: 4140000, ledger: 4403500, difference: -263500});
  assert.deepEqual(reconcile(['deposit', 'deposit', 'fee']), {bank: 4820000, ledger: 4398500, difference: 421500});
  assert.deepEqual(reconcile(adjustments.map(item => item.id)), {bank: 4400000, ledger: 4400000, difference: 0});
});

test('both challenges are achievable and the spending cap is enforced', () => {
  const full = {collections: 40, cost: 20, deferral: 30};
  const capped = {...full, cost: 14};
  assert.equal(challengeMet(simulate(), {cost: 0}, challenges.reserve), false);
  assert.equal(challengeMet(simulate(full), full, challenges.reserve), true);
  assert.equal(challengeMet(simulate(full), full, challenges.terms), false);
  assert.equal(challengeMet(simulate(capped), capped, challenges.terms), true);
  assert.equal(challengeMet({lowest: 1500000}, capped, challenges.terms), true);
});

test('income statement reconciles both months and ties the latest period to the budget bridge', () => {
  const [prior, budget, actual] = incomeStatement();
  const bridge = budgetVariance();
  assert.equal(prior.operatingProfit, 1340000);
  assert.equal(budget.operatingProfit, bridge.plan);
  assert.equal(actual.operatingProfit, bridge.actual);
  for (const period of [prior, budget, actual]) {
    assert.equal(period.grossProfit, period.revenue - period.costOfSales);
    assert.equal(period.operatingProfit, period.grossProfit - period.operatingExpenses);
    assert.equal(period.operatingMargin, period.operatingProfit / period.revenue);
  }
});
