// inventory.js — the strip at the bottom of the screen: what A-Mei is
// carrying, drawn as small inline SVG icons, one slot per item.
// Click an item to pick it up in hand; click it again to put it down.

import { getState, setSelectedItem, touch } from './state.js';

export const ITEMS = {
  matches: { name: 'Matches', icon: matchesIcon },
  coin: { name: 'Coin', icon: coinIcon },
  firewood: { name: 'Firewood', icon: firewoodIcon },
  stool: { name: 'Stool', icon: stoolIcon },
  teaCup: { name: 'Hot tea', icon: teaCupIcon },
  plumJar: { name: 'Plum jar', icon: plumJarIcon },
  specialBowl: { name: 'Midnight special', icon: bowlIcon },
  token: { name: 'Paper lantern', icon: tokenIcon },
};

const SLOTS = 6;

export function addItem(id) {
  const s = getState();
  if (!s.inventory.includes(id)) s.inventory.push(id);
  touch();
}

export function removeItem(id) {
  const s = getState();
  const i = s.inventory.indexOf(id);
  if (i >= 0) s.inventory.splice(i, 1);
  if (s.selectedItem === id) setSelectedItem(null);
  else touch();
}

export function renderInventory() {
  const bar = document.getElementById('inventory');
  if (!bar) return;
  const s = getState();
  bar.innerHTML = '';
  for (let i = 0; i < SLOTS; i++) {
    const id = s.inventory[i];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot' + (id ? '' : ' empty') + (s.selectedItem === id ? ' selected' : '');
    if (id) {
      slot.dataset.item = id;
      slot.title = ITEMS[id].name;
      slot.innerHTML = ITEMS[id].icon() + `<span class="slot-name">${ITEMS[id].name}</span>`;
      slot.addEventListener('click', () => {
        setSelectedItem(s.selectedItem === id ? null : id);
      });
    } else {
      slot.disabled = true;
      slot.innerHTML = '<span class="slot-name">—</span>';
    }
    bar.appendChild(slot);
  }
}

function svg(inner, viewBox = '0 0 32 32') {
  return `<svg viewBox="${viewBox}" aria-hidden="true">${inner}</svg>`;
}

function matchesIcon() {
  return svg(
    '<rect x="4" y="12" width="24" height="12" rx="2" fill="#8e2e46"/>' +
    '<rect x="4" y="12" width="24" height="5" fill="#f5ecd7" opacity="0.9"/>' +
    '<rect x="7" y="26" width="3" height="5" fill="#f4a940"/><rect x="14" y="26" width="3" height="5" fill="#f4a940"/>',
  );
}

function coinIcon() {
  return svg(
    '<circle cx="16" cy="16" r="12" fill="#f4a940" stroke="#8a5a34" stroke-width="2"/>' +
    '<circle cx="16" cy="16" r="7" fill="none" stroke="#8a5a34" stroke-width="1.5"/>' +
    '<text x="16" y="20" text-anchor="middle" font-size="11" fill="#8a5a34" font-weight="bold">¥</text>',
  );
}

function firewoodIcon() {
  return svg(
    '<rect x="5" y="12" width="22" height="7" rx="3" fill="#6e3f26" transform="rotate(-8 16 15)"/>' +
    '<rect x="5" y="20" width="22" height="7" rx="3" fill="#8a5a34" transform="rotate(6 16 23)"/>' +
    '<circle cx="8" cy="15" r="3" fill="#f5ecd7" opacity="0.8"/>',
  );
}

function stoolIcon() {
  return svg(
    '<rect x="6" y="7" width="20" height="4" rx="2" fill="#8a5a34"/>' +
    '<rect x="8" y="11" width="3" height="14" fill="#6e3f26"/>' +
    '<rect x="21" y="11" width="3" height="14" fill="#6e3f26"/>' +
    '<rect x="7" y="18" width="18" height="3" fill="#6e3f26"/>',
  );
}

function teaCupIcon() {
  return svg(
    '<path d="M7 14 h16 l-2 10 a4 4 0 0 1 -4 3 h-4 a4 4 0 0 1 -4 -3 z" fill="#ddd1b8"/>' +
    '<path d="M23 16 q5 1 0 6" fill="none" stroke="#ddd1b8" stroke-width="2"/>' +
    '<path d="M12 8 q-2 -3 0 -5 M17 8 q-2 -3 0 -5" stroke="#f5ecd7" stroke-width="2" fill="none"/>',
  );
}

function plumJarIcon() {
  return svg(
    '<rect x="9" y="10" width="14" height="16" rx="4" fill="#c9b896" stroke="#2f1b14" stroke-width="1.5"/>' +
    '<rect x="9" y="15" width="14" height="6" fill="#8e2e46"/>' +
    '<rect x="11" y="6" width="10" height="4" rx="2" fill="#8e2e46"/>' +
    '<text x="16" y="20" text-anchor="middle" font-size="7" fill="#f5ecd7">梅</text>',
  );
}

function bowlIcon() {
  return svg(
    '<path d="M6 15 h20 l-3 9 a5 5 0 0 1 -5 4 h-4 a5 5 0 0 1 -5 -4 z" fill="#ddd1b8"/>' +
    '<ellipse cx="16" cy="15" rx="10" ry="2.5" fill="#8e2e46"/>' +
    '<path d="M11 9 q-2 -3 0 -5 M16 9 q-2 -3 0 -5 M21 9 q-2 -3 0 -5" stroke="#f5ecd7" stroke-width="1.8" fill="none"/>',
  );
}

function tokenIcon() {
  return svg(
    '<path d="M10 26 L13 10 L19 10 L22 26 Z" fill="#f4a940" stroke="#8e2e46" stroke-width="1.5"/>' +
    '<line x1="12" y1="18" x2="20" y2="18" stroke="#8e2e46" stroke-width="1.5"/>' +
    '<circle cx="16" cy="8" r="2" fill="#f4a940"/>',
  );
}
