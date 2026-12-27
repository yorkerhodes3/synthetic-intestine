import assert from 'node:assert/strict';
import { test } from 'node:test';
import receipt from '../review/usage-data.json' with { type: 'json' };

const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);

test('the public receipt reconciles recorded prices and independent breakdowns without the private ledger', () => {
  const { models, rate_groups: groups, days, initiators, totals } = receipt;
  for (const model of models) {
    const prices = groups.filter(group => group.model === model.model);
    assert.equal(sum(prices, 'requests'), model.requests);
    let tokens = 0, nano = 0;
    for (const group of prices) {
      for (const [channel, count] of Object.entries(group.tokens)) {
        tokens += count;
        nano += count * group.nano_per_token[channel];
      }
    }
    assert.equal(tokens, model.tokens);
    assert.equal(nano, model.nano_aiu);
  }
  for (const rows of [models, days, initiators]) {
    assert.equal(sum(rows, 'requests'), totals.requests);
    assert.equal(sum(rows, 'nano_aiu'), totals.nano_aiu);
    assert.equal(sum(rows, 'tokens'), totals.priced_tokens);
    assert.equal(sum(rows, 'duration_ms'), totals.request_ms);
  }
  assert.ok(totals.in_flight_ms > 0 && totals.in_flight_ms <= totals.request_ms);
  assert.ok(days.flatMap(d => d.commits).includes(receipt.release));
});

test('electricity and the two water estimates use model requests, not turns or tokens', () => {
  const { resources, totals } = receipt;
  assert.equal(resources.measured, false);
  assert.equal(sum(resources.providers, 'requests'), totals.requests);
  for (const row of resources.scenarios) {
    const scaled = rate => Number((totals.requests * rate / 1000).toFixed(9));
    assert.equal(row.electricity_kwh, scaled(row.electricity_wh_per_query));
    assert.equal(row.data_center_water_l, scaled(row.data_center_water_ml_per_query));
    assert.equal(row.electricity_water_l_us, scaled(row.electricity_water_ml_per_query_us));
  }
});
