export const GAME_STATE_FIELDS = Object.freeze([
  'grains',
  'capacity',
  'cash',
  'removed',
  'tool_level',
]);

const WORD_BYTES = 4;
const STATE_BYTES = GAME_STATE_FIELDS.length * WORD_BYTES;
const REQUIRED_EXPORTS = [
  'memory',
  'sand_init',
  'sand_validate',
  'sand_collect',
  'sand_sell',
  'sand_upgrade_cost',
  'sand_next_capacity',
  'sand_upgrade_capacity',
  'sand_shovel_cost',
  'sand_buy_shovel',
];

function asU32(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return 0;
  return Math.min(0xffffffff, Math.floor(number)) >>> 0;
}

export function createBloodCore(exports) {
  for (const name of REQUIRED_EXPORTS) {
    if (name === 'memory') continue;
    if (typeof exports?.[name] !== 'function') {
      throw new Error(`Blood WebAssembly export missing: ${name}`);
    }
  }
  if (!(exports?.memory instanceof WebAssembly.Memory)) {
    throw new Error('Blood WebAssembly module did not export linear memory.');
  }

  // State is a flat @repr(C) record of five little-endian u32 values.
  // Reserve one fresh page rather than relying on compiler-private data offsets.
  const firstPage = exports.memory.grow(1);
  if (firstPage < 0) throw new Error('Could not reserve Blood game-state memory.');
  const statePointer = firstPage * 65_536;

  function writeState(state) {
    const view = new DataView(exports.memory.buffer);
    GAME_STATE_FIELDS.forEach((field, index) => {
      view.setUint32(statePointer + index * WORD_BYTES, asU32(state[field]), true);
    });
  }

  function readState(state) {
    const view = new DataView(exports.memory.buffer);
    GAME_STATE_FIELDS.forEach((field, index) => {
      state[field] = view.getUint32(statePointer + index * WORD_BYTES, true);
    });
  }

  function transact(name, state) {
    writeState(state);
    const result = exports[name](statePointer);
    readState(state);
    return Number(result ?? 0) >>> 0;
  }

  function query(name, ...args) {
    return Number(exports[name](...args.map(asU32))) >>> 0;
  }

  return Object.freeze({
    stateBytes: STATE_BYTES,
    initialize(state) { transact('sand_init', state); return state; },
    validate(state) { transact('sand_validate', state); return state; },
    collect(state) { return transact('sand_collect', state); },
    sell(state) { return transact('sand_sell', state); },
    upgradeCost(capacity) { return query('sand_upgrade_cost', capacity); },
    nextCapacity(capacity) { return query('sand_next_capacity', capacity); },
    upgradeCapacity(state) { return transact('sand_upgrade_capacity', state); },
    shovelCost() { return query('sand_shovel_cost'); },
    buyShovel(state) { return transact('sand_buy_shovel', state); },
  });
}

export async function loadBloodCore(url = new URL('../wasm/sand_core.wasm', import.meta.url)) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not load Blood core (${response.status}). Run the Blood WebAssembly build workflow.`);
  }
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  return createBloodCore(instance.exports);
}
