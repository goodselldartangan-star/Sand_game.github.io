import test from 'node:test';
import assert from 'node:assert/strict';
import { createBloodCore, GAME_STATE_FIELDS } from '../src/blood-core.mjs';

function makeFakeBloodExports() {
  const memory = new WebAssembly.Memory({ initial: 1 });
  const view = (pointer) => new DataView(memory.buffer, pointer, 20);
  const read = (pointer) => Object.fromEntries(GAME_STATE_FIELDS.map((field, index) => [field, view(pointer).getUint32(index * 4, true)]));
  const write = (pointer, state) => GAME_STATE_FIELDS.forEach((field, index) => view(pointer).setUint32(index * 4, state[field] >>> 0, true));
  return {
    memory,
    sand_init(pointer) { write(pointer, { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 }); },
    sand_validate(pointer) {
      const s = read(pointer);
      s.capacity = Math.max(1, s.capacity);
      s.grains = Math.min(s.grains, s.capacity);
      s.tool_level = Math.min(1, s.tool_level);
      write(pointer, s);
    },
    sand_collect(pointer) {
      const s = read(pointer);
      const amount = Math.min(s.capacity - s.grains, s.tool_level ? 2 : 1);
      if (amount <= 0) return 0;
      s.grains += amount; s.removed += amount; write(pointer, s); return amount;
    },
    sand_sell(pointer) {
      const s = read(pointer); const sold = s.grains;
      s.cash += sold; s.grains = 0; write(pointer, s); return sold;
    },
    sand_upgrade_cost(capacity) { return capacity <= 1 ? 1 : capacity; },
    sand_next_capacity(capacity) { return capacity <= 1 ? 5 : (capacity <= 2147483647 ? capacity * 2 : capacity); },
    sand_upgrade_capacity(pointer) {
      const s = read(pointer); const cost = s.capacity <= 1 ? 1 : s.capacity;
      if (s.cash < cost) return 0;
      const next = s.capacity <= 1 ? 5 : (s.capacity <= 2147483647 ? s.capacity * 2 : s.capacity);
      if (next === s.capacity) return 0;
      s.cash -= cost; s.capacity = next; write(pointer, s); return next;
    },
    sand_shovel_cost() { return 5; },
    sand_buy_shovel(pointer) {
      const s = read(pointer); if (s.tool_level || s.cash < 5) return 0;
      s.cash -= 5; s.tool_level = 1; write(pointer, s); return 1;
    },
  };
}

test('Blood adapter marshals the five-field state record and initializes it', () => {
  const core = createBloodCore(makeFakeBloodExports());
  const state = { grains: 99, capacity: 99, cash: 99, removed: 99, tool_level: 99 };
  core.initialize(state);
  assert.deepEqual(state, { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 });
  assert.equal(core.stateBytes, 20);
});

test('Blood adapter delegates collect, full-bag rejection, and sale', () => {
  const core = createBloodCore(makeFakeBloodExports());
  const state = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
  assert.equal(core.collect(state), 1);
  assert.equal(core.collect(state), 0);
  assert.equal(state.grains, 1);
  assert.equal(core.sell(state), 1);
  assert.equal(state.grains, 0);
  assert.equal(state.cash, 1);
});

test('Blood adapter delegates capacity and shovel progression', () => {
  const core = createBloodCore(makeFakeBloodExports());
  const state = { grains: 0, capacity: 1, cash: 1, removed: 0, tool_level: 0 };
  assert.equal(core.upgradeCost(1), 1);
  assert.equal(core.nextCapacity(1), 5);
  assert.equal(core.upgradeCapacity(state), 5);
  state.cash = 5;
  assert.equal(core.shovelCost(), 5);
  assert.equal(core.buyShovel(state), 1);
  assert.equal(core.collect(state), 2);
  assert.equal(state.grains, 2);
  assert.equal(state.removed, 2);
});

test('Blood adapter refuses incomplete export tables', () => {
  assert.throws(() => createBloodCore({ memory: new WebAssembly.Memory({ initial: 1 }) }), /export missing/);
});
