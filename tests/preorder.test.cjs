require('./register-typescript.cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createBookingService } = require('../src/services/booking.ts');
const { canPreOrder, priceSelection, preparePreOrder } = require('../src/services/preorder.ts');
const { menuCatalog } = require('../src/data/catalog.ts');

const arrival = new Date(2027, 0, 8, 19);
const deadline = new Date(2027, 0, 8, 17);
const input = { date: '2027-01-08', time: '19:00', guests: 4, name: 'Demo', phone: '+998901234567' };
const dishes = [{ menuItemId: 'palov', quantity: 1 }, { menuItemId: 'achchiq-chuchuk', quantity: 2 }];

test('approved menu values remain unchanged after separating image data', () => {
  assert.deepEqual(menuCatalog.map(d => [d.id, d.priceUZS, d.preparationMinutes]), [
    ['palov', 45000, 60], ['lagmon', 40000, 30], ['somsa', 12000, 25],
    ['achchiq-chuchuk', 20000, 10], ['suzma', 15000, 5], ['kok-choy', 8000, 5],
  ]);
});

test('lab order has correct line totals, trusted prices and 85000 total', () => {
  const priced = priceSelection(dishes.map(row => ({ ...row, unitPriceUZS: 1 })));
  assert.equal(priced.error, undefined);
  assert.equal(priced.totalUZS, 85000);
  assert.deepEqual(priced.items.map(i => i.subtotalUZS), [45000, 40000]);
  assert.deepEqual(priced.items.map(i => i.unitPriceUZS), [45000, 20000]);
});

test('empty selection has zero total and no order', () => {
  assert.deepEqual(priceSelection([]), { items: [], totalUZS: 0 });
  assert.deepEqual(preparePreOrder('b', [], arrival, deadline), {});
});

test('unknown IDs, repeated rows and invalid quantities are rejected', () => {
  const invalid = [
    [{ menuItemId: 'unknown', quantity: 1 }], [dishes[0], dishes[0]],
    ...[0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1].map(quantity => [{ menuItemId: 'palov', quantity }]),
  ];
  for (const selection of invalid) assert.ok(priceSelection(selection).error);
});

test('unsafe line subtotals and accumulated totals are rejected', () => {
  assert.ok(priceSelection([{ menuItemId: 'palov', quantity: Number.MAX_SAFE_INTEGER }]).error);
  const huge = [
    { menuItemId: 'palov', quantity: Math.floor(Number.MAX_SAFE_INTEGER / 45000) },
    { menuItemId: 'achchiq-chuchuk', quantity: Math.floor(Number.MAX_SAFE_INTEGER / 20000) },
  ];
  assert.ok(priceSelection(huge).error);
});

test('deadline permits exactly two hours and rejects a millisecond later', () => {
  assert.equal(canPreOrder(arrival, deadline), true);
  assert.equal(canPreOrder(arrival, new Date(deadline.getTime() + 1)), false);
  assert.equal(canPreOrder(new Date('invalid'), deadline), false);
  assert.ok(preparePreOrder('b', dishes, arrival, new Date(deadline.getTime() + 1)).error);
});

test('parallel cooking begins at 1800 and is independent of quantities', () => {
  const first = preparePreOrder('b', dishes, arrival, deadline).order;
  const larger = preparePreOrder('c', dishes.map(row => ({ ...row, quantity: 10 })), arrival, deadline).order;
  assert.equal(new Date(first.cookingStart).getHours(), 18);
  assert.equal(new Date(first.cookingStart).getMinutes(), 0);
  assert.equal(first.cookingStart, larger.cookingStart);
  const tea = preparePreOrder('d', [{ menuItemId: 'kok-choy', quantity: 1 }], arrival, deadline).order;
  assert.equal(tea.cookingStart, new Date(arrival.getTime() - 5 * 60000).toISOString());
});

test('successful confirmation creates one linked order and local kitchen ticket', () => {
  const service = createBookingService(() => deadline);
  const result = service.confirm(input, 'lab', dishes);
  assert.equal(result.ok, true);
  const booking = result.booking;
  assert.equal(booking.preOrder.bookingId, booking.id);
  assert.equal(booking.preOrder.items.length, 2);
  assert.equal(booking.preOrder.totalUZS, 85000);
  assert.equal(booking.kitchenTicket.bookingReference, booking.reference);
  assert.equal(booking.kitchenTicket.arrival, arrival.toISOString());
  assert.equal(booking.kitchenTicket.cookingStart, new Date(2027, 0, 8, 18).toISOString());
  assert.deepEqual(booking.kitchenTicket.items.map(i => [i.name, i.quantity]), [['Palov', 1], ['Achchiq-chuchuk', 2]]);
});

test('table-only confirmation within two hours creates no order or ticket', () => {
  const service = createBookingService(() => new Date(2027, 0, 8, 18, 30));
  const result = service.confirm(input, 'plain');
  assert.equal(result.ok, true);
  assert.equal(result.booking.preOrder, undefined);
  assert.equal(result.booking.kitchenTicket, undefined);
});

test('deadline expiring after entry creates no partial booking and preserves caller selection', () => {
  let clock = new Date(deadline.getTime() - 1000);
  const service = createBookingService(() => clock);
  assert.equal(canPreOrder(arrival, clock), true);
  assert.ok(service.check(input).table);
  const draft = dishes.map(row => ({ ...row }));
  clock = new Date(deadline.getTime() + 1);
  const result = service.confirm(input, 'late', draft);
  assert.equal(result.ok, false);
  assert.ok(result.errors.preOrder);
  assert.deepEqual(draft, dishes);
  assert.equal(service.list().length, 0);
  assert.equal(service.confirm(input, 'late', []).ok, true);
});

test('invalid selections fail atomically and do not consume a submission', () => {
  const service = createBookingService(() => deadline);
  assert.equal(service.confirm(input, 'fix', [{ menuItemId: 'unknown', quantity: 1 }]).ok, false);
  assert.equal(service.list().length, 0);
  assert.equal(service.confirm(input, 'fix', dishes).ok, true);
  assert.equal(service.list().length, 1);
});

test('occupied capacity is rechecked and failed pre-order does not add records', () => {
  const service = createBookingService(() => deadline);
  const six = { ...input, guests: 6 };
  assert.ok(service.check(six).table);
  service.confirm(six, 'other-1'); service.confirm(six, 'other-2');
  const result = service.confirm(six, 'blocked', dishes);
  assert.equal(result.ok, false);
  assert.equal(result.unavailable, true);
  assert.equal(service.list().length, 2);
  assert.ok(service.list().every(b => !b.preOrder && !b.kitchenTicket));
});

test('duplicate submission has only one order and returned nested values are defensive', () => {
  const service = createBookingService(() => deadline);
  const draft = dishes.map(row => ({ ...row }));
  const first = service.confirm(input, 'one', draft);
  const reference = first.booking.reference;
  draft[0].quantity = 999;
  first.booking.preOrder.items[0].quantity = 888;
  first.booking.preOrder.totalUZS = 0;
  first.booking.kitchenTicket.items[0].name = 'changed';
  const copy = service.list()[0];
  copy.preOrder.items[0].name = 'another';
  copy.kitchenTicket.items.length = 0;
  const repeated = service.confirm(input, 'one', []);
  assert.equal(repeated.booking.reference, reference);
  assert.equal(repeated.booking.preOrder.totalUZS, 85000);
  assert.equal(repeated.booking.preOrder.items[0].quantity, 1);
  assert.equal(repeated.booking.preOrder.items[0].name, 'Palov');
  assert.equal(repeated.booking.kitchenTicket.items.length, 2);
  assert.equal(repeated.booking.kitchenTicket.items[0].name, 'Palov');
  assert.equal(service.list().length, 1);
});
