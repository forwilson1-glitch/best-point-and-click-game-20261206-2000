// sound.js — every sound in Lantern Noodles is synthesized with WebAudio:
// filtered noise for rain and a boiling pot, short oscillator blips for
// the door chime, a match strike and a porcelain clink. No audio files,
// no network, and nothing plays until the player first clicks (the
// browser's autoplay rule).

let ctx = null;
let muted = false;
let rainNodes = null;

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  if (rainNodes) {
    rainNodes.gain.gain.value = muted ? 0 : 0.05;
  }
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function unlockAudio() {
  audio();
  startRain();
}

function noiseBuffer(seconds = 1) {
  const ac = audio();
  const buffer = ac.createBuffer(1, ac.sampleRate * seconds, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function startRain() {
  const ac = audio();
  if (!ac || rainNodes) return;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(2);
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  const gain = ac.createGain();
  gain.gain.value = muted ? 0 : 0.05;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
  rainNodes = { src, gain };
}

function blip(freq, dur, type = 'sine', vol = 0.12, when = 0) {
  const ac = audio();
  if (!ac || muted) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playMatchStrike() {
  const ac = audio();
  if (!ac || muted) return;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(0.25);
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 3200;
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.25, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.25);
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
  blip(660, 0.4, 'triangle', 0.05, 0.05);
}

export function playWoodThud() {
  blip(110, 0.18, 'triangle', 0.2);
  blip(70, 0.22, 'sine', 0.18, 0.02);
}

export function playPorcelainClink() {
  blip(1240, 0.3, 'sine', 0.1);
  blip(1860, 0.22, 'sine', 0.06, 0.06);
}

export function playDoorChime() {
  blip(880, 0.5, 'sine', 0.12);
  blip(1318, 0.7, 'sine', 0.1, 0.18);
}

export function playDawnChord() {
  blip(523, 1.4, 'sine', 0.08);
  blip(659, 1.4, 'sine', 0.07, 0.1);
  blip(784, 1.8, 'sine', 0.07, 0.2);
}
