require('./register-typescript.cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const {
  alternativeTimes, bookingTimes, createBookingService, endTime, findFreeTable,
  isTableFree, normalizePhone, slotStart, tables, validateBooking, validateSlot,
} = require('../src/services/booking.ts');

const now = new Date(2027, 0, 1, 10);
const slot = { date: '2027-01-08', time: '19:00', guests: 4 };
const input = { ...slot, name: '  Demo mehmon  ', phone: '+998 (90) 123-45-67' };
const makeService = () => createBookingService(() => now);

function occupied(tableId = 'table-1', status = 'confirmed', changes = {}) {
  return { id: 'existing', reference: 'demo', customer: { id: 'demo', name: 'Demo', phone: '+998901234567' },
    ...slot, tableId, status, ...changes };
}

test('smallest adequate table and number tie-break', () => {
  for (const [guests, number] of [[1, 1], [2, 1], [3, 3], [4, 3], [5, 5], [6, 5]]) {
    assert.equal(findFreeTable({ ...slot, guests }, [], now).number, number);
  }
  assert.equal(findFreeTable({ ...slot, guests: 2 }, [occupied()], now).number, 2);
});

test('guest counts must be integers from 1 to 6', () => {
  for (const guests of [0, -1, 2.5, 7, NaN, Infinity]) {
    assert.ok(validateSlot({ ...slot, guests }, now).guests);
    assert.equal(findFreeTable({ ...slot, guests }, [], now), undefined);
  }
});

test('dates are genuine calendar days, including leap-year rules', () => {
  for (const date of ['', '2027-2-01', '2027-02-29', '2027-02-30', '2027-13-01', '2027-00-01', '2027-04-31']) {
    assert.equal(slotStart(date, '19:00'), undefined, date);
  }
  assert.ok(slotStart('2028-02-29', '19:00'));
});

test('21 half-hour slots, opening/closing boundaries', () => {
  assert.equal(bookingTimes.length, 21);
  assert.equal(bookingTimes[0], '11:00');
  assert.equal(bookingTimes.at(-1), '21:00');
  assert.equal(endTime('21:00'), '23:00');
  for (const time of ['10:30', '21:30', '19:15', '', '99:99']) assert.ok(validateSlot({ ...slot, time }, now).time);
});

test('start must be strictly in the future; table-only booking needs no 2h notice', () => {
  const current = new Date(2027, 0, 8, 19);
  assert.ok(validateSlot(slot, current).time);
  assert.ok(validateSlot({ ...slot, date: '2027-01-07' }, current).time);
  assert.deepEqual(validateSlot({ ...slot, time: '19:30' }, current), {});
});

test('half-open intervals reject overlaps and allow adjacent bookings', () => {
  for (const time of ['18:30', '19:00', '19:30', '20:30']) {
    assert.equal(isTableFree('table-1', { ...slot, time }, [occupied()]), false, time);
  }
  for (const time of ['17:00', '21:00']) assert.equal(isTableFree('table-1', { ...slot, time }, [occupied()]), true, time);
});

test('requested blocks; cancelled, other dates and other tables do not', () => {
  assert.equal(isTableFree('table-1', slot, [occupied('table-1', 'requested')]), false);
  assert.equal(isTableFree('table-1', slot, [occupied('table-1', 'cancelled')]), true);
  assert.equal(isTableFree('table-2', slot, [occupied()]), true);
  assert.equal(isTableFree('table-1', slot, [occupied('table-1', 'confirmed', { date: '2027-01-09' })]), true);
});

test('customer validation and phone normalization', () => {
  assert.equal(normalizePhone(input.phone), '+998901234567');
  assert.deepEqual(validateBooking(input, now), {});
  assert.ok(validateBooking({ ...input, name: '  ' }, now).name);
  for (const phone of ['', '901234567', '+998123', '+9989012345678', '+99890abc4567', '++998901234567']) {
    assert.ok(validateBooking({ ...input, phone }, now).phone, phone);
  }
});

test('confirmation stores normalized complete data, distinct references and duplicate protection', () => {
  const service = makeService();
  const first = service.confirm(input, 'first-form');
  assert.equal(first.ok, true);
  assert.equal(first.booking.customer.name, 'Demo mehmon');
  assert.equal(first.booking.customer.phone, '+998901234567');
  assert.equal(first.booking.tableId, 'table-3');
  assert.equal(first.booking.status, 'confirmed');
  assert.deepEqual(service.confirm(input, 'first-form'), first);
  assert.equal(service.list().length, 1);
  const second = service.confirm(input, 'second-form');
  assert.equal(second.ok, true);
  assert.notEqual(second.booking.reference, first.booking.reference);
  assert.equal(second.booking.tableId, 'table-4');
  service.list()[0].customer.name = 'changed';
  assert.equal(service.list()[0].customer.name, 'Demo mehmon');
});

test('invalid confirmation creates no partial record and can be corrected', () => {
  const service = makeService();
  assert.equal(service.confirm({ ...input, name: '' }, 'form').ok, false);
  assert.equal(service.list().length, 0);
  assert.equal(service.confirm(input, 'form').ok, true);
});

test('confirmation rechecks capacity/availability after a prior check', () => {
  const service = makeService();
  const six = { ...input, guests: 6 };
  assert.equal(service.check(six).table.number, 5);
  assert.equal(service.confirm(six, 'other-form').ok, true);
  const result = service.confirm(six, 'original-form');
  assert.equal(result.ok, true);
  assert.equal(result.booking.tableId, 'table-6');
  const failed = service.confirm(six, 'third-form');
  assert.equal(failed.ok, false);
  assert.equal(failed.unavailable, true);
  assert.equal(service.list().length, 2);
});

test('nearest same-day alternatives are free, capacity-valid and sorted', () => {
  const records = tables.filter(t => t.seats >= 4).map(t => occupied(t.id));
  assert.deepEqual(alternativeTimes(slot, records, now), ['17:00', '21:00', '16:30']);
  const later = new Date(2027, 0, 8, 18, 45);
  assert.deepEqual(alternativeTimes(slot, records, later), ['21:00']);
});

test('all slots occupied yields no alternatives and no false confirmation', () => {
  const service = makeService();
  let id = 0;
  for (const time of ['11:00', '13:00', '15:00', '17:00', '19:00', '21:00']) {
    for (let i = 0; i < 2; i++) assert.equal(service.confirm({ ...input, guests: 6, time }, `fill-${++id}`).ok, true);
  }
  const result = service.check({ ...slot, guests: 6 });
  assert.equal(result.table, undefined);
  assert.deepEqual(result.alternatives, []);
  assert.equal(service.confirm({ ...input, guests: 6 }, 'last').ok, false);
  assert.equal(service.list().length, 12);
});

test('time advancing between availability and confirmation invalidates the slot', () => {
  let current = new Date(2027, 0, 8, 18, 59);
  const service = createBookingService(() => current);
  assert.ok(service.check(slot).table);
  current = new Date(2027, 0, 8, 19);
  const result = service.confirm(input, 'late');
  assert.equal(result.ok, false);
  assert.ok(result.errors.time);
  assert.equal(service.list().length, 0);
});
