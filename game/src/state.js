// state.js — the single store for Lantern Noodles.
// Every flag the story cares about lives here; nothing else mutates it
// except through setFlag / inventory helpers, so the scene, the dialogue
// and the puzzles can never disagree about what happened.

export const PHASE = {
  NIGHT: 'night',     // the shop is dark and cold
  WARMING: 'warming', // lantern lit, stove work in progress
  COOKING: 'cooking', // broth boiling, the driver is on his way in
  SERVED: 'served',   // the midnight special is eaten
  DAWN: 'dawn',       // ending
};

export function freshState() {
  return {
    phase: PHASE.NIGHT,
    flags: {
      lanternLit: false,
      woodLoaded: false,
      stoveLit: false,
      brothReady: false,
      stoolPlaced: false,
      jarTaken: false,
      plumsAdded: false,
      bowlServed: false,
      teaServed: false,
      talkedTao: false,
      driverPresent: false,
      tokenTaken: false,
    },
    inventory: ['matches', 'coin'],
    selectedItem: null,
    talkedTaoCount: 0,
    driverTalkCount: 0,
  };
}

let current = freshState();
const listeners = new Set();

export function getState() {
  return current;
}

export function resetState() {
  current = freshState();
  emit();
}

export function setFlag(name, value) {
  if (current.flags[name] === value) return;
  current.flags[name] = value;
  emit();
}

export function setPhase(phase) {
  if (current.phase === phase) return;
  current.phase = phase;
  emit();
}

export function setSelectedItem(itemId) {
  current.selectedItem = itemId;
  emit();
}

/** Re-render after a direct mutation (inventory add/remove). */
export function touch() {
  emit();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  for (const fn of listeners) {
    try {
      fn(current);
    } catch (err) {
      console.error('state listener failed', err);
    }
  }
}
