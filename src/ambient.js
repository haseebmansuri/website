// Ambient sound made in the browser (no audio files): a breeze, crickets, a low drone for the
// cave and a soft murmur for the courtyard. It starts only after the visitor presses Sound,
// and changes with the place they are in. Everything stays quiet.

let ctx = null;
let master = null;
let layers = null;
let enabled = false;
let place = 0;
const listeners = new Set();

const PLACES = [
  { wind: 0.5, crickets: 1, drone: 0, murmur: 0 }, // garden
  { wind: 0.1, crickets: 0, drone: 1, murmur: 0 }, // inside the Gufa
  { wind: 0.3, crickets: 0.5, drone: 0, murmur: 1 }, // courtyard
];

function noiseBuffer(c) {
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function build() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const noise = noiseBuffer(ctx);
  const make = () => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    s.start();
    return s;
  };
  const lfo = (freq, depth, target) => {
    const o = ctx.createOscillator();
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = depth;
    o.connect(g);
    g.connect(target);
    o.start();
  };

  // breeze
  const windGain = ctx.createGain();
  windGain.gain.value = 0;
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = "bandpass";
  windFilter.frequency.value = 420;
  windFilter.Q.value = 0.6;
  make().connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(master);
  lfo(0.09, 120, windFilter.frequency);

  // crickets: a high tone chopped fast, phrased slowly
  const crickGain = ctx.createGain();
  crickGain.gain.value = 0;
  const crick = ctx.createOscillator();
  crick.frequency.value = 4300;
  const chop = ctx.createGain();
  chop.gain.value = 0.02;
  crick.connect(chop);
  chop.connect(crickGain);
  lfo(12, 0.02, chop.gain);
  lfo(0.33, 0.015, chop.gain);
  crick.start();
  crickGain.connect(master);

  // cave drone
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0;
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = "lowpass";
  droneFilter.frequency.value = 220;
  [55, 82.4, 110.3].forEach((f) => {
    const o = ctx.createOscillator();
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = f === 55 ? 0.5 : 0.25;
    o.connect(g);
    g.connect(droneFilter);
    o.start();
  });
  droneFilter.connect(droneGain);
  droneGain.connect(master);
  lfo(0.05, 60, droneFilter.frequency);

  // courtyard murmur
  const murGain = ctx.createGain();
  murGain.gain.value = 0;
  const murFilter = ctx.createBiquadFilter();
  murFilter.type = "bandpass";
  murFilter.frequency.value = 700;
  murFilter.Q.value = 1.1;
  make().connect(murFilter);
  murFilter.connect(murGain);
  murGain.connect(master);
  lfo(0.27, 180, murFilter.frequency);

  layers = { wind: windGain, crickets: crickGain, drone: droneGain, murmur: murGain };
  return true;
}

function apply() {
  if (!ctx || !layers) return;
  const p = PLACES[place];
  const t = ctx.currentTime;
  const level = { wind: 0.05, crickets: 0.45, drone: 0.2, murmur: 0.035 };
  Object.keys(layers).forEach((k) => layers[k].gain.setTargetAtTime(p[k] * level[k], t, 0.8));
}

export function isSoundOn() {
  return enabled;
}

export function onSoundChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function toggleSound() {
  if (!ctx && !build()) return false;
  enabled = !enabled;
  if (ctx.state === "suspended") ctx.resume();
  master.gain.setTargetAtTime(enabled ? 1 : 0, ctx.currentTime, 0.5);
  if (enabled) apply();
  listeners.forEach((fn) => fn(enabled));
  return enabled;
}

// 0 garden, 1 inside the Gufa, 2 courtyard
export function setPlace(next) {
  if (next === place) return;
  place = next;
  if (enabled) apply();
}

// A soft two-note chime when you sit down.
export function chime() {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  [660, 990].forEach((f, i) => {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t + i * 0.08);
    g.gain.linearRampToValueAtTime(0.07, t + i * 0.08 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 1.8);
    o.connect(g);
    g.connect(master);
    o.start(t + i * 0.08);
    o.stop(t + i * 0.08 + 1.9);
  });
}
