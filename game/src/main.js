// main.js — boots Lantern Noodles: builds the scene, renders the hotspot
// buttons over it, wires clicks, hover captions and the keyboard, and keeps
// the picture in step with the state on every change.

import { buildScene, syncScene } from './art.js';
import { getState, resetState, setSelectedItem, subscribe } from './state.js';
import { renderInventory } from './inventory.js';
import { handleHotspot, visibleHotspots, checkStoryTriggers } from './puzzles.js';
import { advance } from './dialogue.js';
import { unlockAudio, setMuted, isMuted } from './sound.js';
import { applyShot } from './shots.js';

const scene = document.getElementById('scene');
const hotspotsEl = document.getElementById('hotspots');
const captionEl = document.getElementById('caption');
const statusEl = document.getElementById('status');

function renderHotspots() {
  const s = getState();
  hotspotsEl.innerHTML = '';
  for (const h of visibleHotspots(s)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot';
    btn.dataset.hotspot = h.id;
    btn.style.left = `${h.x}px`;
    btn.style.top = `${h.y}px`;
    btn.style.width = `${h.w}px`;
    btn.style.height = `${h.h}px`;
    btn.setAttribute('aria-label', h.label);
    btn.innerHTML = '<span class="ring"></span><span class="dot"></span><span class="tag"></span>';
    btn.querySelector('.tag').textContent = h.label;
    btn.addEventListener('click', () => {
      unlockAudio();
      handleHotspot(h.id);
    });
    btn.addEventListener('mouseenter', () => {
      captionEl.textContent = captionFor(h.id);
    });
    btn.addEventListener('mouseleave', () => {
      captionEl.textContent = defaultCaption();
    });
    hotspotsEl.appendChild(btn);
  }
}

function captionFor(hotspotId) {
  const s = getState();
  if (s.selectedItem) return `Use ${s.selectedItem} on ${hotspotId}. Click again to put it down.`;
  const labels = {
    lantern: 'The paper lantern — dark, for now.',
    door: 'Rain, and the last bus stop.',
    matches: 'A box of matches.',
    'high-shelf': 'Something plum-red glints up there.',
    stove: 'The cold brick stove.',
    kettle: 'The iron kettle.',
    firewood: 'Split cedar for the fire.',
    stool: 'A sturdy step stool.',
    'shelf-floor': 'The floor under the high shelf.',
    tao: 'Old Tao, forty years a regular.',
    driver: 'Driver Lin, Route 14.',
    token: 'A folded paper lantern.',
  };
  return labels[hotspotId] ?? hotspotId;
}

function defaultCaption() {
  const s = getState();
  if (s.selectedItem) return `Holding ${s.selectedItem} — click a glowing ring to use it, or click the item again to put it down.`;
  return 'Hover a glowing ring to see what it is. Click an item, then click the scene to use it.';
}

function renderAll() {
  const s = getState();
  syncScene(scene, s);
  renderHotspots();
  renderInventory();
  captionEl.textContent = defaultCaption();
  statusEl.textContent = `Lantern ${s.flags.lanternLit ? 'lit' : 'dark'}, stove ${s.flags.stoveLit ? 'lit' : 'cold'}, ` +
    `broth ${s.flags.brothReady ? 'boiling' : 'not ready'}, driver ${s.flags.driverPresent ? 'here' : 'away'}.`;
}

function boot() {
  buildScene(scene);
  subscribe(renderAll);
  renderAll();

  document.getElementById('dialogue').addEventListener('click', () => {
    unlockAudio();
    advance();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      const tag = document.activeElement?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT') return;
      event.preventDefault();
      unlockAudio();
      advance();
    }
    if (event.key === 'Escape') setSelectedItem(null);
  });

  const soundBtn = document.getElementById('sound-toggle');
  soundBtn.addEventListener('click', () => {
    unlockAudio();
    setMuted(!isMuted());
    soundBtn.setAttribute('aria-pressed', String(isMuted()));
    soundBtn.textContent = isMuted() ? '♪ muted' : '♪ sound';
  });

  const restart = () => {
    resetState();
    document.getElementById('ending').hidden = true;
    const line = document.getElementById('line');
    const speaker = document.getElementById('speaker');
    speaker.textContent = 'A-Mei';
    line.textContent = 'Rain on the awning. One last night behind this counter — then I lock the door for good.';
    document.getElementById('next-hint').hidden = true;
    checkStoryTriggers();
  };
  document.getElementById('reset-button').addEventListener('click', restart);
  document.getElementById('again-button').addEventListener('click', restart);

  // Screenshot states (?shot=start|talk|puzzle|end) for the maker's own shots.
  applyShot(new URLSearchParams(window.location.search).get('shot'));
}

boot();
