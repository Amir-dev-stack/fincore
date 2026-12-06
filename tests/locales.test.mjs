import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeLocale, translate} from '../locales.mjs';

test('locale catalog has stable English and Polish keys with interpolation', () => {
  assert.equal(normalizeLocale('pl'), 'pl');
  assert.equal(normalizeLocale('de'), 'en');
  assert.equal(translate('directory.source', 'pl', {count: 248, records: 248}), 'Baza ONZ M49: 248 krajów/obszarów · rekordy Banku Światowego: 248');
  assert.equal(translate('directory.source', 'en', {count: 248, records: 248}), 'UN M49 baseline: 248 countries/areas · World Bank pulse records: 248');
  assert.equal(translate('aria.invoiceTable', 'pl'), 'Tabela przeglądu faktur');
  assert.equal(translate('aria.chart', 'en'), 'Weekly closing cash comparison. Exact values in the table below.');
  assert.equal(translate('export.title', 'pl'), 'Raport decyzji FINCORE');
  assert.match(translate('export.notice', 'pl'), /centach USD/);
  assert.equal(translate('chart.axis.cash', 'pl'), 'Gotówka (USD)');
  assert.match(translate('chart.tooltip', 'en', {week: 1, scenario: '$14,000', baseline: '$14,000'}), /Week 1/);
  assert.equal(translate('skip.main', 'pl'), 'Przejdź do głównej treści');
  assert.equal(translate('plan.disclaimer', 'pl'), 'Przykładowe ograniczenia używają danych syntetycznych i uzgodnionych warunków dostawców. Wyszukiwanie nie oznacza optimum globalnego.');
  assert.equal(translate('directory.iso', 'pl', {code: 'POL'}), 'ISO POL');
  assert.match(translate('ask.statusDetail', 'pl', {status: 'Odpowiedź ugruntowana', intent: 'wskaźnik publiczny', confidence: 92}), /intencja wskaźnik publiczny/);
});
