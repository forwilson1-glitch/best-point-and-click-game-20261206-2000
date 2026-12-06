// dialogue.js — every line anyone says in Lantern Noodles, and the
// typewriter box that delivers them. Old Tao remembers: whether the
// lantern is lit, whether he got his tea, whether the driver was served.
// Driver Lin remembers whether the plums went in yet. Re-reading a scene
// after something changed gives you a different line.

import { getState, setFlag } from './state.js';

let queue = [];
let onDone = null;
let typingTimer = null;

const speakerEl = () => document.getElementById('speaker');
const lineEl = () => document.getElementById('line');
const hintEl = () => document.getElementById('next-hint');

/** Show a list of {speaker, text} lines, one click at a time. */
export function showDialogue(lines, done) {
  queue = [...lines];
  onDone = done ?? null;
  advance();
}

/** A single narration line from A-Mei, no queue. */
export function say(text) {
  showDialogue([{ speaker: 'A-Mei', text }]);
}

/** Advance the box: finish the typing line, or move to the next line. */
export function advance() {
  const line = lineEl();
  if (!line) return;
  if (typingTimer !== null) {
    clearInterval(typingTimer);
    typingTimer = null;
    line.textContent = queue[0]?.text ?? line.textContent;
    return;
  }
  if (queue.length === 0) {
    const done = onDone;
    onDone = null;
    if (done) done();
    return;
  }
  const { speaker, text } = queue.shift();
  speakerEl().textContent = speaker;
  hintEl().hidden = queue.length === 0;
  typeLine(text);
}

function typeLine(text) {
  const line = lineEl();
  let i = 0;
  line.textContent = '';
  typingTimer = setInterval(() => {
    i += 2;
    line.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      line.textContent = text;
    }
  }, 18);
}

/** Old Tao's lines, chosen by what he remembers. */
export function taoLines() {
  const s = getState();
  const f = s.flags;

  if (f.bowlServed) {
    return [
      {
        speaker: 'Old Tao',
        text: f.teaServed
          ? 'First you thaw my knuckles with tea, then you pull a midnight miracle out of the high rafters.'
          : 'Look at that driver eat — shoulders dropped two inches in three spoonfuls.',
      },
      { speaker: 'Old Tao', text: 'Tell me again why you are locking this door for good?' },
    ];
  }

  if (!f.talkedTao) {
    return [
      {
        speaker: 'Old Tao',
        text: f.lanternLit
          ? 'Ha — you lit the lantern after all. A dark awning makes the whole alley twice as cold.'
          : 'Closing in the dark, A-Mei? Even a last night deserves a lantern. The matches are on the back ledge.',
      },
    ];
  }

  if (!f.lanternLit) {
    return [{ speaker: 'Old Tao', text: 'Light the paper lantern before the last bus rolls past, or no one will find us.' }];
  }
  if (!f.stoveLit) {
    return [{ speaker: 'Old Tao', text: 'Better light now — though I can still see my breath. Your grandmother’s hearth should not go cold on its final night.' }];
  }
  if (f.teaServed) {
    return [{ speaker: 'Old Tao', text: 'My hands are warm from your tea, kid. Go tend to the late shift.' }];
  }
  return [{ speaker: 'Old Tao', text: 'The stove is humming nicely. If that kettle is hot, an old man would not turn down a cup of tea.' }];
}

/** Driver Lin's lines, by story beat. */
export function driverLines(beat) {
  const s = getState();
  const f = s.flags;

  if (beat === 'arrive') {
    return [
      { speaker: 'Driver Lin', text: 'Saw your lantern from two blocks up. Thought you had already shut down. Any chance of one last Midnight Special?' },
      { speaker: 'A-Mei', text: 'The pickled-plum broth? I have not made that since last winter… the last jar is up on the high shelf.' },
    ];
  }
  if (beat === 'serve') {
    return [
      { speaker: 'Driver Lin', text: 'Best bowl in the city. Here — I folded this at the depot while I waited. A paper lantern, for the shopkeeper who kept the real one burning.' },
      { speaker: 'A-Mei', text: 'He left a little paper lantern on the counter. I should take a proper look at it.' },
    ];
  }
  if (f.plumsAdded) {
    return [{ speaker: 'Driver Lin', text: 'Whoa — tart plum and ginger. That is the exact smell. My whole shift just got worth it.' }];
  }
  return [{ speaker: 'Driver Lin', text: 'No rush, boss. My shift ended ten minutes ago and my shoes are full of puddles. Just smelling that broth is already saving my night.' }];
}

/** One-line inspections for hotspots with no puzzle attached. */
export function inspectLine(hotspotId) {
  const s = getState();
  const f = s.flags;
  switch (hotspotId) {
    case 'door':
      return f.lanternLit
        ? 'Rain, empty street, one bus stop blinking. The lantern light reaches the kerb now.'
        : 'Rain, empty street. Nobody can even tell the shop is open in this dark.';
    case 'lantern':
      return 'The paper lantern my grandmother hung here forty years ago. It just needs a match.';
    case 'high-shelf':
      if (!f.lanternLit) return 'Too dark up there to see anything.';
      if (f.jarTaken) return 'Dusty spice tins, and one empty space where the plum jar sat.';
      return 'Something squat and plum-red glints up there — too high to reach from the floor.';
    case 'stove':
      if (!f.stoveLit) return f.woodLoaded ? 'Dry cedar stacked in the hearth. It just needs a spark.' : 'The hearth is cold. Bone broth needs fire, and fire needs wood.';
      if (!f.brothReady) return 'Flames catching. The pot will take a minute to come to a boil.';
      return f.plumsAdded ? 'Rosy-amber broth, rolling. This is the smell the whole street remembers.' : 'The broth is boiling. It wants the plums now — the midnight special is not special without them.';
    case 'matches':
      return 'A box of matches, right where Grandmother always left it.';
    case 'firewood':
      return 'Split cedar, dry as paper. Enough for one last fire.';
    case 'kettle':
      return f.stoveLit ? 'The kettle is hot. Old Tao would love a cup — he always takes it without sugar.' : 'The kettle is stone cold. It needs the stove lit first.';
    case 'stool':
      return 'A sturdy step stool. It has helped me reach the high shelf since I was small enough to stand on it.';
    case 'shelf-floor':
      return 'The floor right under the high shelf. A stool here would put the jar within reach.';
    default:
      return 'Nothing to do here yet.';
  }
}
