// shots.js — deterministic states for the maker's screenshots.
// ?shot=start  the shop dark, lantern out, Old Tao waiting
// ?shot=talk   lantern lit, mid-conversation with Old Tao
// ?shot=puzzle stove lit, broth boiling, stool under the shelf, jar in hand
// ?shot=end    the bowl served, dawn breaking, the paper lantern token
// These only ever set the same flags a real playthrough sets; they exist
// so the screenshots are honest renders of the game's own code.

import { getState, setFlag, setPhase, PHASE } from './state.js';
import { addItem } from './inventory.js';
import { showDialogue, say } from './dialogue.js';

function setLine(speaker, text) {
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  const hintEl = document.getElementById('next-hint');
  if (speakerEl) speakerEl.textContent = speaker;
  if (lineEl) lineEl.textContent = text;
  if (hintEl) hintEl.hidden = true;
}

export function applyShot(shot) {
  if (!shot) return;
  const s = getState();

  if (shot === 'start') {
    setLine('A-Mei', 'Rain on the awning. One last night behind this counter — then I lock the door for good.');
    return;
  }

  if (shot === 'talk') {
    setFlag('lanternLit', true);
    setFlag('talkedTao', true);
    setPhase(PHASE.WARMING);
    setLine('Old Tao', 'Ha — you lit the lantern after all. A dark awning makes the whole alley twice as cold.');
    return;
  }

  if (shot === 'puzzle') {
    setFlag('lanternLit', true);
    setFlag('woodLoaded', true);
    setFlag('stoveLit', true);
    setFlag('brothReady', true);
    setFlag('stoolPlaced', true);
    setFlag('driverPresent', true);
    setPhase(PHASE.COOKING);
    if (!s.inventory.includes('plumJar')) addItem('plumJar');
    setLine('A-Mei', 'Got it — Grandmother’s last jar of pickled plums, still sealed with wax.');
    return;
  }

  if (shot === 'end') {
    setFlag('lanternLit', true);
    setFlag('woodLoaded', true);
    setFlag('stoveLit', true);
    setFlag('brothReady', true);
    setFlag('stoolPlaced', true);
    setFlag('jarTaken', true);
    setFlag('plumsAdded', true);
    setFlag('bowlServed', true);
    setFlag('driverPresent', true);
    setFlag('teaServed', true);
    setPhase(PHASE.DAWN);
    if (!s.inventory.includes('token')) addItem('token');
    const text = document.getElementById('ending-text');
    if (text) {
      text.textContent =
        'On the inside fold it says: “For the late shift — see you tomorrow night.” ' +
        'The rain has stopped. Somewhere past the rooftops, the sky is turning peach. ' +
        'Maybe the shop is not done yet.';
    }
    const ending = document.getElementById('ending');
    if (ending) ending.hidden = false;
    setLine('A-Mei', 'The rain has stopped. Somewhere past the rooftops, the sky is turning peach.');
    return;
  }
}
