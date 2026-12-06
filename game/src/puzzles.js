// puzzles.js — the story's rules. Every hotspot answers one question:
// what does A-Mei do here, with what she is holding?
// Puzzles follow the story, never "combine everything with everything":
// light the lantern, fire the stove, fetch the plum jar, serve the bowl.
// An item used on the wrong thing just gets a gentle refusal.

import { getState, setFlag, setPhase, setSelectedItem, PHASE } from './state.js';
import { addItem, removeItem } from './inventory.js';
import { showDialogue, say, taoLines, driverLines, inspectLine } from './dialogue.js';
import { playMatchStrike, playWoodThud, playPorcelainClink, playDoorChime, playDawnChord } from './sound.js';

/** The hotspot table: rect on the 1280x620 scene, label, when it shows. */
export const HOTSPOTS = [
  { id: 'lantern', x: 150, y: 30, w: 96, h: 170, label: 'Paper lantern' },
  { id: 'door', x: 28, y: 60, w: 220, h: 430, label: 'Rainy alley door' },
  { id: 'matches', x: 1205, y: 285, w: 85, h: 60, label: 'Box of matches' },
  { id: 'high-shelf', x: 950, y: 100, w: 300, h: 110, label: 'High shelf', when: (s) => s.flags.lanternLit },
  { id: 'stove', x: 960, y: 330, w: 250, h: 140, label: 'Brick stove' },
  { id: 'kettle', x: 840, y: 380, w: 90, h: 72, label: 'Iron kettle' },
  { id: 'firewood', x: 1050, y: 520, w: 78, h: 100, label: 'Firewood basket' },
  { id: 'stool', x: 1120, y: 535, w: 88, h: 85, label: 'Wooden stool', when: (s) => !s.flags.stoolPlaced && !s.inventory.includes('stool') },
  { id: 'shelf-floor', x: 1010, y: 380, w: 170, h: 90, label: 'Floor under the shelf', when: (s) => s.inventory.includes('stool') },
  { id: 'tao', x: 240, y: 380, w: 170, h: 170, label: 'Old Tao' },
  { id: 'driver', x: 880, y: 380, w: 170, h: 170, label: 'Driver Lin', when: (s) => s.flags.driverPresent },
  { id: 'token', x: 930, y: 410, w: 70, h: 50, label: 'Folded paper lantern', when: (s) => s.flags.bowlServed && !s.flags.tokenTaken },
];

export function visibleHotspots(state) {
  return HOTSPOTS.filter((h) => !h.when || h.when(state));
}

/** One click on a hotspot, with the item in hand (or none). */
export function handleHotspot(hotspotId) {
  const s = getState();
  const item = s.selectedItem;
  const key = item ? `${item}->${hotspotId}` : hotspotId;

  const rules = {
    'matches->lantern': lightLantern,
    'matches->stove': lightStove,
    'firewood->stove': loadWood,
    'stool->shelf-floor': placeStool,
    'stool->high-shelf': placeStool,
    'plumJar->stove': addPlums,
    'specialBowl->driver': serveBowl,
    'teaCup->tao': serveTea,
    'matches': () => say('I already have the matches in my pocket.'),
    'firewood': takeFirewood,
    'stool': takeStool,
    'lantern': () => {
      if (s.flags.lanternLit) say('The lantern burns warm and steady. The whole shop feels alive again.');
      else say('The paper lantern my grandmother hung here forty years ago. It just needs a match.');
    },
    'high-shelf': reachShelf,
    'stove': () => say(inspectLine('stove')),
    'kettle': pourTea,
    'tao': talkToTao,
    'driver': talkToDriver,
    'token': readToken,
    'door': () => say(inspectLine('door')),
    'shelf-floor': () => say(inspectLine('shelf-floor')),
  };

  const rule = rules[key] ?? rules[hotspotId];
  if (rule) {
    rule();
  } else if (item) {
    say(`The ${item} does not belong there.`);
  } else {
    say(inspectLine(hotspotId));
  }
  if (item) setSelectedItem(null);
  checkStoryTriggers();
}

function lightLantern() {
  const s = getState();
  if (s.flags.lanternLit) {
    say('The lantern is already glowing warm.');
    return;
  }
  playMatchStrike();
  setFlag('lanternLit', true);
  if (s.phase === PHASE.NIGHT) setPhase(PHASE.WARMING);
  say('Amber light spills across the counter — and up there, on the high shelf, something plum-red glints.');
}

function takeFirewood() {
  const s = getState();
  if (s.inventory.includes('firewood')) return;
  playWoodThud();
  addItem('firewood');
  say('Split cedar, dry as paper. Enough for one last fire.');
}

function loadWood() {
  playWoodThud();
  removeItem('firewood');
  setFlag('woodLoaded', true);
  say('Dry cedar stacked in the hearth. It just needs a spark.');
}

function lightStove() {
  const s = getState();
  if (s.flags.stoveLit) {
    say('The fire is already roaring.');
    return;
  }
  if (!s.flags.woodLoaded) {
    say('Nothing in the hearth to burn yet. The firewood basket is by the door — I need wood first.');
    return;
  }
  playMatchStrike();
  setFlag('stoveLit', true);
  say('Flames catch. The pot will take a minute to come to a boil…');
  setTimeout(() => {
    const now = getState();
    if (!now.flags.stoveLit || now.flags.brothReady) return;
    setFlag('brothReady', true);
    say('The bone broth is rolling — fragrant, golden, ready. Now it wants the plums.');
    checkStoryTriggers();
  }, 2500);
}

function pourTea() {
  const s = getState();
  if (!s.flags.stoveLit) {
    say(inspectLine('kettle'));
    return;
  }
  if (s.inventory.includes('teaCup')) {
    say('I already poured a cup. It is getting cold — better give it to Old Tao.');
    return;
  }
  playPorcelainClink();
  addItem('teaCup');
  say('Hot oolong, no sugar — exactly how Old Tao takes it.');
}

function serveTea() {
  removeItem('teaCup');
  setFlag('teaServed', true);
  playPorcelainClink();
  showDialogue([
    { speaker: 'Old Tao', text: 'Oolong, still steaming. You remembered — no sugar.' },
    { speaker: 'Old Tao', text: 'Forty years of rain, and this counter is still the warmest acre in town.' },
  ]);
}

function takeStool() {
  playWoodThud();
  addItem('stool');
  say('A sturdy step stool. It has helped me reach the high shelf since I was small enough to stand on it.');
}

function placeStool() {
  playWoodThud();
  removeItem('stool');
  setFlag('stoolPlaced', true);
  say('Steady enough. Now the high shelf is within reach.');
}

function reachShelf() {
  const s = getState();
  if (s.flags.jarTaken) {
    say('Just dusty spice tins left up there.');
    return;
  }
  if (!s.flags.stoolPlaced) {
    say('Too high to reach from the floor. The wooden stool by the firewood would do it.');
    return;
  }
  playPorcelainClink();
  setFlag('jarTaken', true);
  addItem('plumJar');
  say('Got it — Grandmother’s last jar of pickled plums, still sealed with wax.');
}

function addPlums() {
  const s = getState();
  if (!s.flags.brothReady) {
    say('The broth needs to be boiling before the plums go in.');
    return;
  }
  removeItem('plumJar');
  setFlag('plumsAdded', true);
  playPorcelainClink();
  addItem('specialBowl');
  say('Plums drop in and the broth turns rosy-amber. I ladle out one Midnight Special, steam and all.');
}

function serveBowl() {
  removeItem('specialBowl');
  setFlag('bowlServed', true);
  setPhase(PHASE.SERVED);
  playPorcelainClink();
  showDialogue(driverLines('serve'));
}

function talkToTao() {
  const s = getState();
  showDialogue(taoLines(), () => {
    if (!s.flags.talkedTao) setFlag('talkedTao', true);
    const now = getState();
    setFlag('talkedTao', true);
    now.talkedTaoCount += 1;
  });
}

function talkToDriver() {
  showDialogue(driverLines('talk'));
}

function readToken() {
  setFlag('tokenTaken', true);
  setPhase(PHASE.DAWN);
  playDawnChord();
  const text = document.getElementById('ending-text');
  if (text) {
    text.textContent =
      'On the inside fold it says: “For the late shift — see you tomorrow night.” ' +
      'The rain has stopped. Somewhere past the rooftops, the sky is turning peach. ' +
      'Maybe the shop is not done yet.';
  }
  const ending = document.getElementById('ending');
  if (ending) ending.hidden = false;
}

/** The driver's entrance: lantern lit and broth boiling, and he is not here yet. */
export function checkStoryTriggers() {
  const s = getState();
  if (s.flags.lanternLit && s.flags.brothReady && !s.flags.driverPresent && s.phase !== PHASE.DAWN) {
    setFlag('driverPresent', true);
    if (s.phase === PHASE.WARMING) setPhase(PHASE.COOKING);
    playDoorChime();
    showDialogue(driverLines('arrive'));
  }
}
