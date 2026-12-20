import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatTimeInputValue,
  getMinimumPreferredTime,
  getOrderingWindowEnd,
  getPreferredTimeValidationCode,
} from '../shared/orderTiming.js';

for (const orderType of ['pickup', 'delivery']) {
  test(`${orderType}: ritiro o consegna solo nella fascia serale`, () => {
    const now = new Date(2026, 11, 22, 12, 0);
    assert.equal(formatTimeInputValue(getMinimumPreferredTime(orderType, now)), '17:00');
    assert.equal(formatTimeInputValue(getOrderingWindowEnd(now)), '22:00');
    for (const time of ['12:30', '14:00', '16:59', '22:01']) {
      assert.equal(getPreferredTimeValidationCode(time, orderType, now), 'PREFERRED_TIME_OUTSIDE_ORDERING_HOURS');
    }
    for (const time of ['17:00', '22:00']) {
      assert.equal(getPreferredTimeValidationCode(time, orderType, now), '');
    }
  });
}
