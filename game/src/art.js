// art.js — the painted scene for Lantern Noodles.
// One SVG, drawn in code: a rainy alley door, a paper lantern, a cedar
// counter, a brick stove, a high shelf, and three people who read by
// silhouette. Lighting lives in three overlay layers so the same drawing
// can be dark, lantern-lit, or dawn-lit without swapping art.

const SVGNS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVGNS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null) continue;
    node.setAttribute(key, value);
  }
  for (const child of children) node.appendChild(child);
  return node;
}

function text(x, y, content, attrs = {}) {
  const node = el('text', { x, y, ...attrs });
  node.textContent = content;
  return node;
}

/** Build the whole scene once into the <svg> passed in. */
export function buildScene(svg) {
  svg.appendChild(defs());
  svg.appendChild(backWall());
  svg.appendChild(alleyDoor());
  svg.appendChild(highShelf());
  svg.appendChild(wallDressing());
  svg.appendChild(stove());
  svg.appendChild(counter());
  svg.appendChild(amei());
  svg.appendChild(oldTao());
  svg.appendChild(driverLin());
  svg.appendChild(floorProps());
  svg.appendChild(lighting());
}

function defs() {
  return el('defs', {}, [
    el('linearGradient', { id: 'sky-night', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#0d1626' }),
      el('stop', { offset: '0.7', 'stop-color': '#1b2a41' }),
      el('stop', { offset: '1', 'stop-color': '#2e4463' }),
    ]),
    el('linearGradient', { id: 'sky-dawn', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#e9a97e' }),
      el('stop', { offset: '0.6', 'stop-color': '#f4c89a' }),
      el('stop', { offset: '1', 'stop-color': '#f5ecd7' }),
    ]),
    el('linearGradient', { id: 'wall-wood', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#3a2a1e' }),
      el('stop', { offset: '1', 'stop-color': '#241812' }),
    ]),
    el('linearGradient', { id: 'floor-wood', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#4a3220' }),
      el('stop', { offset: '1', 'stop-color': '#2f1b14' }),
    ]),
    el('linearGradient', { id: 'counter-top', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#8a5a34' }),
      el('stop', { offset: '1', 'stop-color': '#6e3f26' }),
    ]),
    el('radialGradient', { id: 'lantern-glow', cx: '0.5', cy: '0.5', r: '0.5' }, [
      el('stop', { offset: '0', 'stop-color': '#f4a940', 'stop-opacity': '0.55' }),
      el('stop', { offset: '0.6', 'stop-color': '#f4a940', 'stop-opacity': '0.18' }),
      el('stop', { offset: '1', 'stop-color': '#f4a940', 'stop-opacity': '0' }),
    ]),
    el('radialGradient', { id: 'ember-glow', cx: '0.5', cy: '0.5', r: '0.5' }, [
      el('stop', { offset: '0', 'stop-color': '#d96b27', 'stop-opacity': '0.8' }),
      el('stop', { offset: '1', 'stop-color': '#d96b27', 'stop-opacity': '0' }),
    ]),
    el('linearGradient', { id: 'pot-metal', x1: '0', y1: '0', x2: '0', y2: '1' }, [
      el('stop', { offset: '0', 'stop-color': '#5a6068' }),
      el('stop', { offset: '1', 'stop-color': '#2c3138' }),
    ]),
  ]);
}

function backWall() {
  const g = el('g', { id: 'back-wall' });
  g.appendChild(el('rect', { x: 0, y: 0, width: 1280, height: 470, fill: 'url(#wall-wood)' }));
  // vertical plank seams
  for (let x = 80; x < 1280; x += 80) {
    g.appendChild(el('line', { x1: x, y1: 0, x2: x, y2: 470, stroke: '#1c120c', 'stroke-width': 2, opacity: 0.6 }));
  }
  // floor
  g.appendChild(el('rect', { x: 0, y: 470, width: 1280, height: 150, fill: 'url(#floor-wood)' }));
  for (let y = 500; y < 620; y += 30) {
    g.appendChild(el('line', { x1: 0, y1: y, x2: 1280, y2: y, stroke: '#1c120c', 'stroke-width': 1.5, opacity: 0.5 }));
  }
  // warm picture-rail line where the wall meets the counter shadow
  g.appendChild(el('rect', { x: 0, y: 462, width: 1280, height: 8, fill: '#17100b', opacity: 0.7 }));
  return g;
}

function alleyDoor() {
  const g = el('g', { id: 'alley-door' });
  // door frame
  g.appendChild(el('rect', { x: 28, y: 60, width: 220, height: 430, rx: 6, fill: '#3a2a1e', stroke: '#17100b', 'stroke-width': 3 }));
  // night sky pane (swaps to dawn at the ending)
  g.appendChild(el('rect', { id: 'door-sky', x: 44, y: 76, width: 188, height: 330, fill: 'url(#sky-night)' }));
  // far rooftops + a distant neon sign
  g.appendChild(el('path', { d: 'M44 330 L100 280 L150 320 L196 285 L232 320 L232 406 L44 406 Z', fill: '#0a1220' }));
  g.appendChild(el('rect', { x: 150, y: 300, width: 58, height: 16, rx: 3, fill: '#8e2e46', opacity: 0.9 }));
  g.appendChild(text(158, 312, '汤面', { fill: '#f5ecd7', 'font-size': 11, 'font-family': 'serif' }));
  // wet cobbles
  g.appendChild(el('rect', { x: 44, y: 406, width: 188, height: 84, fill: '#16233a' }));
  g.appendChild(el('ellipse', { cx: 110, cy: 440, rx: 52, ry: 8, fill: '#2e4463', opacity: 0.8 }));
  g.appendChild(el('ellipse', { cx: 180, cy: 468, rx: 34, ry: 6, fill: '#2e4463', opacity: 0.6 }));
  // rain streaks
  const rain = el('g', { id: 'rain', stroke: '#88b8c8', 'stroke-width': 1.6, opacity: 0.55 });
  const drops = [[70, 90], [105, 130], [140, 100], [175, 150], [205, 110], [88, 200], [160, 210], [195, 250], [120, 280], [70, 320]];
  drops.forEach(([x, y], i) => {
    const line = el('line', { class: 'rain-line', x1: x, y1: y, x2: x - 6, y2: y + 22 });
    line.style.animationDelay = `${(i % 5) * 0.18}s`;
    rain.appendChild(line);
  });
  g.appendChild(rain);
  // door mullions
  g.appendChild(el('line', { x1: 138, y1: 76, x2: 138, y2: 406, stroke: '#3a2a1e', 'stroke-width': 6 }));
  g.appendChild(el('line', { x1: 44, y1: 240, x2: 232, y2: 240, stroke: '#3a2a1e', 'stroke-width': 6 }));
  // paper lantern hanging under the eaves, left of the door
  const lantern = el('g', { id: 'lantern', transform: 'translate(196 34)' });
  lantern.appendChild(el('line', { x1: 0, y1: -34, x2: 0, y2: 0, stroke: '#17100b', 'stroke-width': 3 }));
  lantern.appendChild(el('ellipse', { id: 'lantern-body', cx: 0, cy: 44, rx: 42, ry: 52, fill: '#b98a5a', stroke: '#8e2e46', 'stroke-width': 3 }));
  for (const dy of [-28, -12, 4, 20, 36]) {
    lantern.appendChild(el('path', { d: `M-38 ${44 + dy * 0.6} Q0 ${44 + dy * 0.6 + 8} 38 ${44 + dy * 0.6}`, stroke: '#8e2e46', 'stroke-width': 2, fill: 'none', opacity: 0.7 }));
  }
  lantern.appendChild(el('rect', { x: -14, y: -8, width: 28, height: 10, fill: '#8e2e46' }));
  lantern.appendChild(el('rect', { x: -14, y: 88, width: 28, height: 10, fill: '#8e2e46' }));
  lantern.appendChild(text(0, 58, '面', { 'text-anchor': 'middle', fill: '#8e2e46', 'font-size': 30, 'font-family': 'serif', 'font-weight': 'bold' }));
  // the flame inside, hidden until lit
  lantern.appendChild(el('ellipse', { id: 'lantern-flame', cx: 0, cy: 44, rx: 16, ry: 26, fill: '#f4a940', opacity: 0 }));
  g.appendChild(lantern);
  return g;
}

function highShelf() {
  const g = el('g', { id: 'high-shelf' });
  g.appendChild(el('rect', { x: 950, y: 196, width: 300, height: 14, fill: '#4a2c17', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M970 210 L960 240 M1230 210 L1240 240', stroke: '#4a2c17', 'stroke-width': 6 }));
  // spice tins
  for (const [x, c] of [[975, '#5a6068'], [1020, '#8e2e46'], [1170, '#5a6068'], [1215, '#2e4463']]) {
    g.appendChild(el('rect', { x, y: 158, width: 34, height: 38, rx: 3, fill: c, stroke: '#17100b', 'stroke-width': 2 }));
    g.appendChild(el('rect', { x: x - 2, y: 152, width: 38, height: 8, rx: 3, fill: '#3a3f46', stroke: '#17100b', 'stroke-width': 1.5 }));
  }
  // the pickled-plum jar — the prize of the high shelf
  const jar = el('g', { id: 'jar-on-shelf' });
  jar.appendChild(el('rect', { x: 1085, y: 138, width: 58, height: 58, rx: 10, fill: '#c9b896', stroke: '#17100b', 'stroke-width': 2 }));
  jar.appendChild(el('rect', { x: 1085, y: 158, width: 58, height: 22, fill: '#8e2e46', opacity: 0.9 }));
  jar.appendChild(el('rect', { x: 1097, y: 128, width: 34, height: 12, rx: 4, fill: '#8e2e46', stroke: '#17100b', 'stroke-width': 2 }));
  jar.appendChild(text(1114, 174, '梅', { 'text-anchor': 'middle', fill: '#f5ecd7', 'font-size': 15, 'font-family': 'serif' }));
  g.appendChild(jar);
  return g;
}

function wallDressing() {
  const g = el('g', { id: 'wall-dressing' });
  // hanging menu slats
  const menu = el('g', { transform: 'translate(430 96)' });
  menu.appendChild(el('rect', { x: 0, y: 0, width: 190, height: 108, rx: 6, fill: '#f5ecd7', stroke: '#6e3f26', 'stroke-width': 3 }));
  menu.appendChild(text(95, 30, 'LANTERN NOODLES', { 'text-anchor': 'middle', fill: '#2f1b14', 'font-size': 16, 'font-family': 'Georgia, serif', 'font-weight': 'bold' }));
  menu.appendChild(el('line', { x1: 16, y1: 40, x2: 174, y2: 40, stroke: '#8e2e46', 'stroke-width': 2 }));
  menu.appendChild(text(20, 64, 'Bone broth noodles', { fill: '#2f1b14', 'font-size': 13 }));
  menu.appendChild(text(20, 86, 'Midnight special — plum', { fill: '#2f1b14', 'font-size': 13 }));
  g.appendChild(menu);
  // wall clock, stopped at five to midnight
  const clock = el('g', { transform: 'translate(700 150)' });
  clock.appendChild(el('circle', { cx: 0, cy: 0, r: 34, fill: '#f5ecd7', stroke: '#2f1b14', 'stroke-width': 4 }));
  clock.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: -20, stroke: '#2f1b14', 'stroke-width': 3 }));
  clock.appendChild(el('line', { x1: 0, y1: 0, x2: -16, y2: 6, stroke: '#2f1b14', 'stroke-width': 3 }));
  clock.appendChild(el('circle', { cx: 0, cy: 0, r: 3, fill: '#8e2e46' }));
  g.appendChild(clock);
  // framed photo of the shop's first night
  const photo = el('g', { transform: 'translate(790 110)' });
  photo.appendChild(el('rect', { x: 0, y: 0, width: 84, height: 64, fill: '#ddd1b8', stroke: '#6e3f26', 'stroke-width': 4 }));
  photo.appendChild(el('rect', { x: 10, y: 10, width: 64, height: 44, fill: '#2e4463' }));
  photo.appendChild(el('circle', { cx: 42, cy: 26, r: 9, fill: '#f4a940' }));
  photo.appendChild(el('path', { d: 'M10 54 L30 34 L46 48 L60 36 L74 54 Z', fill: '#1b2a41' }));
  g.appendChild(photo);
  // paper calendar, last page
  const cal = el('g', { transform: 'translate(300 96)' });
  cal.appendChild(el('rect', { x: 0, y: 0, width: 74, height: 92, rx: 4, fill: '#f5ecd7', stroke: '#6e3f26', 'stroke-width': 3 }));
  cal.appendChild(el('rect', { x: 0, y: 0, width: 74, height: 24, fill: '#8e2e46' }));
  cal.appendChild(text(37, 18, 'DEC', { 'text-anchor': 'middle', fill: '#f5ecd7', 'font-size': 13, 'font-weight': 'bold' }));
  cal.appendChild(text(37, 66, '6', { 'text-anchor': 'middle', fill: '#2f1b14', 'font-size': 34, 'font-family': 'Georgia, serif' }));
  cal.appendChild(text(37, 84, 'last night', { 'text-anchor': 'middle', fill: '#8e2e46', 'font-size': 10 }));
  g.appendChild(cal);
  return g;
}

function stove() {
  const g = el('g', { id: 'stove' });
  // brick hearth
  g.appendChild(el('rect', { x: 960, y: 330, width: 250, height: 140, fill: '#7a4a3a', stroke: '#17100b', 'stroke-width': 3 }));
  for (const y of [360, 390, 420, 450]) {
    g.appendChild(el('line', { x1: 960, y1: y, x2: 1210, y2: y, stroke: '#5a3428', 'stroke-width': 2 }));
  }
  for (const x of [1010, 1085, 1160]) {
    g.appendChild(el('line', { x1: x, y1: 330, x2: x, y2: 470, stroke: '#5a3428', 'stroke-width': 2 }));
  }
  // firebox mouth
  g.appendChild(el('rect', { x: 1000, y: 400, width: 90, height: 70, rx: 4, fill: '#1c0f0a', stroke: '#17100b', 'stroke-width': 2 }));
  // flames, hidden until lit
  const flames = el('g', { id: 'flames', opacity: 0 });
  flames.appendChild(el('path', { class: 'flame', d: 'M1010 468 Q1015 430 1030 420 Q1040 440 1045 468 Z', fill: '#d96b27' }));
  flames.appendChild(el('path', { class: 'flame', d: 'M1035 468 Q1045 425 1058 418 Q1068 442 1072 468 Z', fill: '#f4a940' }));
  flames.appendChild(el('ellipse', { cx: 1045, cy: 468, rx: 46, ry: 10, fill: 'url(#ember-glow)' }));
  g.appendChild(flames);
  // firewood stacked in the firebox mouth (appears once loaded)
  const wood = el('g', { id: 'wood-in-stove', opacity: 0 });
  wood.appendChild(el('rect', { x: 1010, y: 448, width: 66, height: 10, rx: 5, fill: '#6e3f26', transform: 'rotate(-6 1043 453)' }));
  wood.appendChild(el('rect', { x: 1012, y: 458, width: 62, height: 10, rx: 5, fill: '#8a5a34', transform: 'rotate(5 1043 463)' }));
  g.appendChild(wood);
  // broth pot on top
  const pot = el('g', { id: 'broth-pot' });
  pot.appendChild(el('ellipse', { cx: 1105, cy: 322, rx: 78, ry: 12, fill: '#2c3138' }));
  pot.appendChild(el('path', { d: 'M1027 322 L1035 268 L1175 268 L1183 322 Z', fill: 'url(#pot-metal)', stroke: '#17100b', 'stroke-width': 2 }));
  pot.appendChild(el('ellipse', { id: 'broth-surface', cx: 1105, cy: 268, rx: 70, ry: 10, fill: '#4a3220' }));
  pot.appendChild(el('line', { x1: 1027, y1: 296, x2: 1004, y2: 288, stroke: '#5a6068', 'stroke-width': 6 }));
  pot.appendChild(el('line', { x1: 1183, y1: 296, x2: 1206, y2: 288, stroke: '#5a6068', 'stroke-width': 6 }));
  g.appendChild(pot);
  // steam, hidden until the broth boils
  const steam = el('g', { id: 'steam', opacity: 0 });
  for (const [x, delay] of [[1075, 0], [1105, 1.1], [1135, 2.2]]) {
    const puff = el('path', {
      class: 'steam-puff',
      d: `M${x} 262 q-10 -14 0 -28 q10 -14 0 -28`,
      stroke: '#f5ecd7', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.7,
    });
    puff.style.animationDelay = `${delay}s`;
    steam.appendChild(puff);
  }
  g.appendChild(steam);
  return g;
}

function counter() {
  const g = el('g', { id: 'counter' });
  // counter top and front
  g.appendChild(el('rect', { x: 60, y: 452, width: 1180, height: 22, rx: 4, fill: 'url(#counter-top)', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('rect', { x: 60, y: 474, width: 1180, height: 146, fill: '#4a2c17', stroke: '#17100b', 'stroke-width': 2 }));
  for (let x = 200; x < 1240; x += 140) {
    g.appendChild(el('line', { x1: x, y1: 474, x2: x, y2: 620, stroke: '#2f1b14', 'stroke-width': 2, opacity: 0.6 }));
  }
  // bowls lined up on the counter
  for (const [x, fill] of [[330, '#ddd1b8'], [520, '#ddd1b8'], [700, '#8e2e46']]) {
    g.appendChild(el('path', { d: `M${x} 452 L${x + 8} 430 L${x + 52} 430 L${x + 60} 452 Z`, fill, stroke: '#17100b', 'stroke-width': 2 }));
    g.appendChild(el('ellipse', { cx: x + 30, cy: 430, rx: 26, ry: 5, fill: '#f5ecd7' }));
  }
  // chopstick rest + soy bottle
  g.appendChild(el('rect', { x: 760, y: 424, width: 44, height: 10, rx: 3, fill: '#8a5a34', stroke: '#17100b', 'stroke-width': 1.5 }));
  g.appendChild(el('rect', { x: 830, y: 408, width: 20, height: 44, rx: 5, fill: '#2f1b14', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('rect', { x: 834, y: 398, width: 12, height: 12, rx: 3, fill: '#8e2e46' }));
  // cast-iron kettle on the counter
  const kettle = el('g', { id: 'kettle' });
  kettle.appendChild(el('ellipse', { cx: 880, cy: 430, rx: 34, ry: 22, fill: '#2c3138', stroke: '#17100b', 'stroke-width': 2 }));
  kettle.appendChild(el('path', { d: 'M852 420 Q846 392 868 388 L892 388 Q914 392 908 420 Z', fill: '#3a3f46', stroke: '#17100b', 'stroke-width': 2 }));
  kettle.appendChild(el('path', { d: 'M908 404 Q928 398 930 414', stroke: '#3a3f46', 'stroke-width': 5, fill: 'none' }));
  kettle.appendChild(el('circle', { cx: 880, cy: 384, r: 5, fill: '#8e2e46' }));
  g.appendChild(kettle);
  // the folded paper lantern token, left by the driver (hidden)
  const token = el('g', { id: 'token', opacity: 0 });
  token.appendChild(el('path', { d: 'M940 452 L952 428 L972 428 L984 452 Z', fill: '#f4a940', stroke: '#8e2e46', 'stroke-width': 2 }));
  token.appendChild(el('line', { x1: 952, y1: 440, x2: 972, y2: 440, stroke: '#8e2e46', 'stroke-width': 2 }));
  g.appendChild(token);
  return g;
}

function amei() {
  // A-Mei, the shopkeeper, behind the counter: bun, apron, one hand on a ladle.
  const g = el('g', { id: 'amei' });
  // body / apron
  g.appendChild(el('path', { d: 'M600 452 Q596 380 612 348 L668 348 Q684 380 680 452 Z', fill: '#3d5a4a', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M612 348 L668 348 L664 452 L616 452 Z', fill: '#f5ecd7', opacity: 0.9 }));
  g.appendChild(el('rect', { x: 622, y: 360, width: 36, height: 60, rx: 6, fill: '#8e2e46', opacity: 0.85 }));
  // arms
  g.appendChild(el('path', { d: 'M612 360 Q588 400 596 438', stroke: '#3d5a4a', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }));
  g.appendChild(el('path', { d: 'M668 360 Q700 396 712 420', stroke: '#3d5a4a', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }));
  // ladle in her right hand
  g.appendChild(el('line', { x1: 712, y1: 420, x2: 724, y2: 392, stroke: '#5a6068', 'stroke-width': 4 }));
  g.appendChild(el('ellipse', { cx: 726, cy: 388, rx: 9, ry: 6, fill: '#5a6068' }));
  // head + bun
  g.appendChild(el('circle', { cx: 640, cy: 312, r: 30, fill: '#e8b98d', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M610 312 Q608 278 640 274 Q672 278 670 312 Q660 292 640 292 Q620 292 610 312 Z', fill: '#2f1b14' }));
  g.appendChild(el('circle', { cx: 640, cy: 272, r: 12, fill: '#2f1b14' }));
  g.appendChild(el('circle', { cx: 630, cy: 312, r: 3, fill: '#17100b' }));
  g.appendChild(el('circle', { cx: 650, cy: 312, r: 3, fill: '#17100b' }));
  g.appendChild(el('path', { d: 'M632 328 Q640 333 648 328', stroke: '#8e2e46', 'stroke-width': 2, fill: 'none' }));
  // red headband
  g.appendChild(el('path', { d: 'M612 300 Q640 288 668 300 L668 306 Q640 295 612 306 Z', fill: '#8e2e46' }));
  return g;
}

function oldTao() {
  // Old Tao, the regular: wool cap, grey beard, hunched over a teacup.
  const g = el('g', { id: 'tao' });
  // stool he sits on
  g.appendChild(el('rect', { x: 262, y: 540, width: 84, height: 12, rx: 4, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('rect', { x: 272, y: 552, width: 10, height: 68, fill: '#4a2c17' }));
  g.appendChild(el('rect', { x: 326, y: 552, width: 10, height: 68, fill: '#4a2c17' }));
  // hunched body
  g.appendChild(el('path', { d: 'M262 540 Q256 470 288 446 L332 446 Q356 480 350 540 Z', fill: '#5a4a3a', stroke: '#17100b', 'stroke-width': 2 }));
  // arms reaching to the teacup on the counter
  g.appendChild(el('path', { d: 'M340 470 Q372 440 392 436', stroke: '#5a4a3a', 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' }));
  // head + cap + beard
  g.appendChild(el('circle', { cx: 308, cy: 420, r: 27, fill: '#d9a87e', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M281 414 Q284 388 308 386 Q332 388 335 414 Q322 402 308 402 Q294 402 281 414 Z', fill: '#2e4463' }));
  g.appendChild(el('rect', { x: 280, y: 406, width: 56, height: 8, rx: 4, fill: '#1b2a41' }));
  g.appendChild(el('path', { d: 'M292 438 Q308 462 324 438 Q318 452 308 452 Q298 452 292 438 Z', fill: '#ddd1b8' }));
  g.appendChild(el('circle', { cx: 298, cy: 420, r: 2.5, fill: '#17100b' }));
  g.appendChild(el('circle', { cx: 318, cy: 420, r: 2.5, fill: '#17100b' }));
  // his teacup on the counter
  g.appendChild(el('path', { d: 'M392 452 L396 434 L420 434 L424 452 Z', fill: '#ddd1b8', stroke: '#17100b', 'stroke-width': 2 }));
  return g;
}

function driverLin() {
  // Driver Lin, Route 14: flat cap, mustard jacket, scarf. Hidden until he arrives.
  const g = el('g', { id: 'driver', opacity: 0 });
  g.appendChild(el('rect', { x: 896, y: 540, width: 84, height: 12, rx: 4, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('rect', { x: 906, y: 552, width: 10, height: 68, fill: '#4a2c17' }));
  g.appendChild(el('rect', { x: 960, y: 552, width: 10, height: 68, fill: '#4a2c17' }));
  g.appendChild(el('path', { d: 'M900 540 Q894 468 922 444 L966 444 Q992 472 986 540 Z', fill: '#b98a2e', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M922 444 L966 444 L962 470 L926 470 Z', fill: '#8e2e46' }));
  g.appendChild(el('path', { d: 'M906 470 Q880 500 872 452', stroke: '#b98a2e', 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' }));
  g.appendChild(el('circle', { cx: 944, cy: 414, r: 27, fill: '#c98f66', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(el('path', { d: 'M917 408 Q920 384 944 382 Q968 384 971 408 L960 402 Q944 396 928 402 Z', fill: '#2f1b14' }));
  g.appendChild(el('rect', { x: 916, y: 400, width: 56, height: 8, rx: 4, fill: '#2f1b14' }));
  g.appendChild(el('circle', { cx: 934, cy: 414, r: 2.5, fill: '#17100b' }));
  g.appendChild(el('circle', { cx: 954, cy: 414, r: 2.5, fill: '#17100b' }));
  g.appendChild(el('path', { d: 'M936 430 Q944 435 952 430', stroke: '#8e2e46', 'stroke-width': 2, fill: 'none' }));
  // route badge on his jacket
  g.appendChild(el('circle', { cx: 944, cy: 496, r: 13, fill: '#f5ecd7', stroke: '#17100b', 'stroke-width': 2 }));
  g.appendChild(text(944, 501, '14', { 'text-anchor': 'middle', fill: '#2f1b14', 'font-size': 13, 'font-weight': 'bold' }));
  return g;
}

function floorProps() {
  const g = el('g', { id: 'floor-props' });
  // firewood basket, bottom right
  const basket = el('g', { id: 'firewood-basket' });
  basket.appendChild(el('path', { d: 'M1060 620 L1070 552 L1200 552 L1210 620 Z', fill: '#8a6a3a', stroke: '#17100b', 'stroke-width': 2 }));
  basket.appendChild(el('line', { x1: 1064, y1: 586, x2: 1206, y2: 586, stroke: '#6e4a22', 'stroke-width': 3 }));
  for (const [x, rot] of [[1090, -8], [1120, 4], [1150, -3], [1178, 7]]) {
    basket.appendChild(el('rect', { x, y: 528, width: 26, height: 30, rx: 6, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2, transform: `rotate(${rot} ${x + 13} 543)` }));
  }
  g.appendChild(basket);
  // matchbox on the back ledge, right of the stove
  const matches = el('g', { id: 'matchbox' });
  matches.appendChild(el('rect', { x: 1222, y: 300, width: 52, height: 30, rx: 3, fill: '#8e2e46', stroke: '#17100b', 'stroke-width': 2 }));
  matches.appendChild(el('rect', { x: 1222, y: 300, width: 52, height: 12, fill: '#f5ecd7', opacity: 0.9 }));
  matches.appendChild(text(1248, 325, '火柴', { 'text-anchor': 'middle', fill: '#f5ecd7', 'font-size': 11 }));
  g.appendChild(matches);
  // wooden step stool, by the basket — moves under the shelf when placed
  const stool = el('g', { id: 'stool' });
  stool.appendChild(el('rect', { x: 0, y: 0, width: 96, height: 14, rx: 4, fill: '#8a5a34', stroke: '#17100b', 'stroke-width': 2 }));
  stool.appendChild(el('rect', { x: 8, y: 14, width: 12, height: 62, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2 }));
  stool.appendChild(el('rect', { x: 76, y: 14, width: 12, height: 62, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2 }));
  stool.appendChild(el('rect', { x: 4, y: 44, width: 88, height: 10, rx: 3, fill: '#6e3f26', stroke: '#17100b', 'stroke-width': 2 }));
  stool.setAttribute('transform', 'translate(1108 536)');
  g.appendChild(stool);
  return g;
}

function lighting() {
  const g = el('g', { id: 'lighting', 'pointer-events': 'none' });
  // darkness over the whole shop while the lantern is out
  g.appendChild(el('rect', { id: 'layer-darkness', x: 0, y: 0, width: 1280, height: 620, fill: '#070b12', opacity: 0.55 }));
  // warm wash once the lantern burns
  g.appendChild(el('ellipse', { id: 'layer-glow', cx: 300, cy: 200, rx: 700, ry: 420, fill: 'url(#lantern-glow)', opacity: 0 }));
  // dawn wash for the ending
  g.appendChild(el('rect', { id: 'layer-dawn', x: 0, y: 0, width: 1280, height: 620, fill: '#e9a97e', opacity: 0 }));
  return g;
}

/** Re-paint every state-driven element from the current state. */
export function syncScene(svg, state) {
  const f = state.flags;
  const byId = (id) => svg.querySelector(`#${id}`);
  const show = (node, on) => { if (node) node.setAttribute('opacity', on ? 1 : 0); };

  // darkness is a dim veil, not a blackout: the shop must still read in the dark
  const darkness = byId('layer-darkness');
  if (darkness) darkness.setAttribute('opacity', !f.lanternLit && state.phase !== 'dawn' ? 0.55 : 0);
  const glow = byId('layer-glow');
  if (glow) glow.setAttribute('opacity', f.lanternLit ? 0.9 : 0);
  const flame = byId('lantern-flame');
  if (flame) flame.setAttribute('opacity', f.lanternLit ? 0.95 : 0);
  const lanternBody = byId('lantern-body');
  if (lanternBody) lanternBody.setAttribute('fill', f.lanternLit ? '#f4a940' : '#b98a5a');

  show(byId('wood-in-stove'), f.woodLoaded);
  show(byId('flames'), f.stoveLit);
  show(byId('steam'), f.brothReady);
  const broth = byId('broth-surface');
  if (broth) broth.setAttribute('fill', f.plumsAdded ? '#8e2e46' : '#4a3220');

  show(byId('driver'), f.driverPresent);
  show(byId('token'), f.bowlServed);

  const jar = byId('jar-on-shelf');
  if (jar) jar.setAttribute('opacity', f.jarTaken ? 0 : 1);
  const stool = byId('stool');
  if (stool) {
    stool.setAttribute('transform', f.stoolPlaced ? 'translate(1030 392)' : 'translate(1108 536)');
    stool.setAttribute('opacity', state.inventory.includes('stool') ? 0 : 1);
  }
  const basket = byId('firewood-basket');
  if (basket) basket.setAttribute('opacity', state.inventory.includes('firewood') || f.woodLoaded ? 1 : 0.35);

  const dawn = byId('layer-dawn');
  if (dawn) dawn.setAttribute('opacity', state.phase === 'dawn' ? 0.35 : 0);
  const sky = byId('door-sky');
  if (sky) sky.setAttribute('fill', state.phase === 'dawn' ? 'url(#sky-dawn)' : 'url(#sky-night)');
  const rain = byId('rain');
  if (rain) rain.setAttribute('opacity', state.phase === 'dawn' ? 0 : 0.55);
}
