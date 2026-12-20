require('./register-typescript.cjs');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createBookingService } = require('../src/services/booking.ts');
const { createPersistentBookingStore, decodeBookings, groupBookings, STORAGE_KEY } = require('../src/services/booking-storage.ts');

const now = new Date(2027, 0, 8, 16);
const input = { date: '2027-01-08', time: '19:00', guests: 4, name: 'Demo', phone: '+998901234567' };
const dishes = [{ menuItemId: 'palov', quantity: 1 }, { menuItemId: 'achchiq-chuchuk', quantity: 2 }];

function memory(value = null) {
  return {
    value, writes: 0, reads: 0, failRead: false, failWrite: false,
    async getItem(key) { assert.equal(key, STORAGE_KEY); this.reads++; if (this.failRead) throw Error('read'); return this.value; },
    async setItem(key, text) { assert.equal(key, STORAGE_KEY); this.writes++; if (this.failWrite) throw Error('write'); this.value = text; },
  };
}
function deferred() { let resolve; const promise = new Promise(done => { resolve = done; }); return { promise, resolve }; }
const tick = () => new Promise(done => setImmediate(done));
const makeStore = storage => createPersistentBookingStore(storage, () => now);
function validSnapshot() {
  const core = createBookingService(() => now);
  core.confirm(input, 'stored', dishes);
  return { version: 1, ...core.snapshot() };
}

test('hydration gates writes, deduplicates loading, and treats missing storage as empty', async () => {
  const storage = memory(); const gate = deferred();
  storage.getItem = async () => { storage.reads++; return gate.promise; };
  const store = makeStore(storage);
  const first = store.load(); assert.equal(store.load(), first);
  assert.equal(store.getSnapshot().status, 'loading');
  assert.equal((await store.confirm(input, 'too-early')).ok, false);
  assert.ok(store.check(input).errors.storage);
  assert.equal((await store.cancel('booking-1')).ok, false);
  assert.equal(storage.writes, 0);
  gate.resolve(null); assert.equal(await first, true);
  assert.equal(storage.reads, 1); assert.equal(store.getSnapshot().status, 'ready');
  assert.deepEqual(store.list(), []);
});

test('table-only booking is durable and restored with identical fields', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const result = await store.confirm(input, 'plain'); assert.equal(result.ok, true);
  const restarted = makeStore(storage); assert.equal(await restarted.load(), true);
  assert.deepEqual(restarted.list(), [result.booking]);
  assert.equal(restarted.check(input).table.number, 4);
  assert.equal(result.booking.preOrder, undefined);
});

test('Friday pre-order preserves snapshots, ticket and availability after restart', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const result = await store.confirm(input, 'lab', dishes); assert.equal(result.ok, true);
  const restarted = makeStore(storage); await restarted.load();
  const saved = restarted.list()[0];
  assert.equal(saved.reference, result.booking.reference); assert.equal(saved.preOrder.totalUZS, 85000);
  assert.deepEqual(saved.preOrder.items.map(item => item.quantity), [1, 2]);
  assert.equal(saved.kitchenTicket.cookingStart, new Date(2027, 0, 8, 18).toISOString());
  assert.equal(restarted.check(input).table.number, 4);
});

test('historical dates/deadlines and old consistent price snapshots are restored', async () => {
  const saved = validSnapshot();
  saved.bookings[0].preOrder.items[0].unitPriceUZS = 44000;
  saved.bookings[0].preOrder.items[0].subtotalUZS = 44000;
  saved.bookings[0].preOrder.totalUZS = 84000;
  const storage = memory(JSON.stringify(saved));
  const futureStore = createPersistentBookingStore(storage, () => new Date(2030, 0, 1));
  assert.equal(await futureStore.load(), true);
  assert.equal(futureStore.list()[0].preOrder.totalUZS, 84000);
});

test('new IDs and references after restart cannot collide', async () => {
  const storage = memory(), first = makeStore(storage); await first.load();
  const a = await first.confirm(input, 'a');
  const second = makeStore(storage); await second.load();
  const b = await second.confirm(input, 'b');
  assert.notEqual(a.booking.id, b.booking.id); assert.notEqual(a.booking.reference, b.booking.reference);
  assert.equal(second.list().length, 2);
  const repeated = await second.confirm(input, 'a');
  assert.equal(repeated.booking.id, a.booking.id); assert.equal(second.list().length, 2);
});

test('invalid snapshots remain untouched and block mutation', async () => {
  const mutations = [
    s => { s.version = 2; }, s => { s.nextId = -1; }, s => { s.nextId = 0; },
    s => { s.bookings = {}; }, s => { s.bookings[0].status = ['confirmed']; },
    s => { s.bookings.push(structuredClone(s.bookings[0])); },
    s => { s.bookings[0].tableId = 'unknown'; }, s => { s.bookings[0].guests = 7; },
    s => { s.bookings[0].date = '2027-02-30'; }, s => { s.bookings[0].customer.phone = 'bad'; },
    s => { s.bookings[0].preOrder.totalUZS++; }, s => { s.bookings[0].preOrder.bookingId = 'wrong'; },
    s => { s.bookings[0].kitchenTicket.arrival = 'bad'; }, s => { delete s.bookings[0].kitchenTicket; },
    s => { s.bookings[0].preOrder.items[0].quantity = 1.5; },
    s => { s.bookings[0].preOrder.items.push(structuredClone(s.bookings[0].preOrder.items[0])); },
  ];
  const invalid = ['{broken', ...mutations.map(change => { const state = validSnapshot(); change(state); return JSON.stringify(state); })];
  for (const raw of invalid) {
    const storage = memory(raw), store = makeStore(storage);
    assert.equal(await store.load(), false); assert.equal(store.getSnapshot().status, 'error');
    assert.equal((await store.confirm(input, 'blocked')).ok, false);
    assert.equal((await store.cancel('booking-1')).ok, false);
    assert.equal(storage.writes, 0); assert.equal(storage.value, raw);
  }
});

test('duplicate references, submission IDs and overlapping restored tables are rejected', () => {
  for (const field of ['reference', 'submissionId', 'overlap']) {
    const state = validSnapshot(), original = state.bookings[0];
    const second = structuredClone(original);
    second.id = 'booking-2'; second.reference += '-new'; second.submissionId += '-new';
    second.preOrder.id += '-new'; second.preOrder.bookingId = second.id;
    second.kitchenTicket.bookingReference = second.reference;
    if (field !== 'overlap') second[field] = original[field];
    state.nextId = 2; state.bookings.push(second);
    assert.throws(() => decodeBookings(JSON.stringify(state)));
  }
});

test('read error can be retried without deleting data', async () => {
  const storage = memory(JSON.stringify(validSnapshot())); storage.failRead = true;
  const store = makeStore(storage); assert.equal(await store.load(), false);
  assert.notEqual(store.getSnapshot().error, undefined); assert.equal(storage.writes, 0);
  storage.failRead = false; assert.equal(await store.load(), true);
  assert.equal(store.list().length, 1); assert.equal(storage.writes, 0);
});

test('success is not visible until the write completes', async () => {
  const storage = memory(), gate = deferred(); const save = storage.setItem.bind(storage);
  storage.setItem = async (key, value) => { await gate.promise; await save(key, value); };
  const store = makeStore(storage); await store.load();
  let completed = false;
  const task = store.confirm(input, 'pending').then(result => { completed = true; return result; });
  await tick(); assert.equal(completed, false); assert.equal(store.getSnapshot().busy, true);
  assert.equal(store.list().length, 0); assert.equal(storage.value, null);
  gate.resolve(); assert.equal((await task).ok, true);
  assert.equal(store.list().length, 1); assert.equal(store.getSnapshot().busy, false);
});

test('failed save preserves history and input; retry creates exactly one record', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  await store.confirm(input, 'first'); const before = storage.value;
  storage.failWrite = true; const selected = structuredClone(dishes);
  const failed = await store.confirm(input, 'retry', selected);
  assert.equal(failed.ok, false); assert.ok(failed.errors.storage);
  assert.equal(storage.value, before); assert.equal(store.list().length, 1);
  assert.deepEqual(selected, dishes); assert.equal(store.getSnapshot().status, 'ready');
  storage.failWrite = false; assert.equal((await store.confirm(input, 'retry', selected)).ok, true);
  assert.equal(store.list().length, 2); assert.equal(store.list()[1].id, 'booking-2');
});

test('simultaneous duplicate submission shares one write and immutable captured input', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const form = { ...input }, selection = structuredClone(dishes);
  const first = store.confirm(form, 'same', selection), second = store.confirm(form, 'same', selection);
  assert.equal(first, second); form.name = 'changed'; selection[0].quantity = 99;
  assert.equal((await first).ok, true); await second;
  assert.equal(storage.writes, 1); assert.equal(store.list().length, 1);
  assert.equal(store.list()[0].customer.name, 'Demo'); assert.equal(store.list()[0].preOrder.items[0].quantity, 1);
});

test('queued confirmations use current capacity with no lost updates', async () => {
  const storage = memory(), gate = deferred(); const save = storage.setItem.bind(storage);
  storage.setItem = async (key, value) => { await gate.promise; await save(key, value); };
  const store = makeStore(storage); await store.load(); const six = { ...input, guests: 6 };
  const a = store.confirm(six, 'a'), b = store.confirm(six, 'b'), c = store.confirm(six, 'c');
  await tick(); gate.resolve(); const results = await Promise.all([a, b, c]);
  assert.deepEqual(results.map(r => r.ok), [true, true, false]);
  assert.deepEqual(store.list().map(r => r.tableId), ['table-5', 'table-6']);
  assert.equal(decodeBookings(storage.value).bookings.length, 2);
});

test('queued pre-order deadline is checked when its operation starts', async () => {
  let clock = new Date(2027, 0, 8, 16, 59);
  const storage = memory(), gate = deferred(); const save = storage.setItem.bind(storage);
  storage.setItem = async (key, value) => { await gate.promise; await save(key, value); };
  const store = createPersistentBookingStore(storage, () => clock); await store.load();
  const first = store.confirm({ ...input, time: '21:00' }, 'first');
  const queued = store.confirm(input, 'late', dishes); await tick();
  clock = new Date(2027, 0, 8, 17, 0, 0, 1); gate.resolve();
  assert.equal((await first).ok, true); const rejected = await queued;
  assert.equal(rejected.ok, false); assert.ok(rejected.errors.preOrder); assert.equal(store.list().length, 1);
});

test('cancellation retains history/ticket, frees the table and survives restart', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const created = await store.confirm({ ...input, guests: 6 }, 'one', dishes);
  await store.confirm({ ...input, guests: 6 }, 'two');
  assert.equal(store.check({ ...input, guests: 6 }).table, undefined);
  assert.equal((await store.cancel(created.booking.id)).ok, true);
  const restored = makeStore(storage); await restored.load();
  assert.equal(restored.list()[0].status, 'cancelled');
  assert.equal(restored.list()[0].preOrder.totalUZS, 85000);
  assert.ok(restored.list()[0].kitchenTicket); assert.equal(restored.check({ ...input, guests: 6 }).table.number, 5);
});

test('failed cancellation does not release a table; repeated cancellation is harmless', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const created = await store.confirm({ ...input, guests: 6 }, 'one');
  storage.failWrite = true; const before = storage.value;
  assert.equal((await store.cancel(created.booking.id)).ok, false);
  assert.equal(store.list()[0].status, 'confirmed'); assert.equal(storage.value, before);
  assert.equal(store.check({ ...input, guests: 6 }).table.number, 6);
  storage.failWrite = false; await store.cancel(created.booking.id); const writes = storage.writes;
  await store.cancel(created.booking.id); assert.equal(storage.writes, writes);
  assert.equal((await store.cancel('unknown')).ok, false);
});

test('queued cancellation and confirmation cannot overwrite each other', async () => {
  const storage = memory(), store = makeStore(storage); await store.load();
  const first = await store.confirm(input, 'first');
  const [cancelled, created] = await Promise.all([store.cancel(first.booking.id), store.confirm(input, 'new')]);
  assert.equal(cancelled.ok, true); assert.equal(created.ok, true);
  assert.equal(created.booking.tableId, first.booking.tableId);
  const records = decodeBookings(storage.value).bookings;
  assert.equal(records.length, 2); assert.deepEqual(records.map(b => b.status), ['cancelled', 'confirmed']);
});

test('store list remains defensive and upcoming/history sorting is deterministic', () => {
  const core = createBookingService(() => now);
  const late = core.confirm({ ...input, time: '21:00' }, 'late').booking;
  const early = core.confirm({ ...input, time: '18:00' }, 'early').booking;
  const cancelled = core.confirm({ ...input, date: '2027-01-09' }, 'cancelled').booking;
  core.cancel(cancelled.id);
  const records = core.list(); const grouped = groupBookings(records, new Date(2027, 0, 8, 19));
  assert.deepEqual(grouped.upcoming.map(b => b.id), [late.id]);
  assert.deepEqual(grouped.history.map(b => b.id), [cancelled.id, early.id]);
  grouped.history[0].customer.name = 'changed'; assert.equal(records[2].customer.name, 'Demo');
});
