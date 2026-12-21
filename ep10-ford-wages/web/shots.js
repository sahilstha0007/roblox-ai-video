// ---------- characters ----------
const FORD = { cols: PAL.blue, hat: 'none' };
const WORKER = { cols: PAL.red, hat: 'none' };
const RIVAL = { cols: PAL.purple, hat: 'none' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const camAt = (t, y = 1020) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z: 1, r: 0 }; };
function streetBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#4aaeea', '#d6f2fd');
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 250, 64, t, 1.1);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + t * 5, 330, 105, 5); drawCloud(ctx, 760 + t * 4, 210, 80, 6); drawCloud(ctx, 1020 + t * 5, 520, 64, 7, .9);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#cbb086'; ctx.fillRect(-700, 1180, 2500, 1500);
  ctx.globalAlpha = .22; ctx.fillStyle = '#8a6d42';
  ctx.fillRect(-700, 1490, 2500, 10); ctx.fillRect(-700, 1800, 2500, 14); ctx.fillRect(-700, 2150, 2500, 18);
  ctx.globalAlpha = 1; line(ctx, -700, 1180, 1800, 1180, 6, 'rgba(60,40,20,.35)');
}
function drawCar(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 14, 230, 26); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  rrect(ctx, -195, -95, 390, 88, 26); fillStroke(ctx, col, 9);
  rrect(ctx, -105, -172, 215, 92, 30); fillStroke(ctx, col, 9);
  rrect(ctx, -82, -152, 78, 58, 14); fillStroke(ctx, '#bfe6f8', 5);
  rrect(ctx, 12, -152, 72, 58, 14); fillStroke(ctx, '#bfe6f8', 5);
  circle(ctx, 168, -52, 14); ctx.fillStyle = '#ffe14d'; ctx.fill();
  for (const wx of [-118, 118]) { circle(ctx, wx, -6, 42); ctx.fillStyle = '#221c22'; ctx.fill(); circle(ctx, wx, -6, 18); ctx.fillStyle = '#d8dde6'; ctx.fill(); }
  ctx.restore();
}
function drawCoin(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#f2c94c', 5);
  circle(ctx, x, y, r * .62); ctx.strokeStyle = 'rgba(146,104,10,.65)'; ctx.lineWidth = 4; ctx.stroke();
}
function popText(ctx, str, x, y, size, at, lt, fill = '#fff') {
  const k = kf(lt, [[at, 0], [at + .18, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  text(ctx, str, 0, 0, size, fill, INK, size / 8, 'Poppins', 700);
  ctx.restore();
}
function factoryBG(ctx, x, yBase, w, h, label) {
  ctx.save(); ctx.translate(x, yBase);
  ctx.fillStyle = '#b8a888'; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(-w / 2, -h, w, h);
  ctx.fillStyle = '#7fb6d9'; for (let i = 0; i < 3; i++) ctx.fillRect(-w / 2 + 24 + i * (w / 3 - 14), -h + 40, w / 3 - 46, 90);
  ctx.strokeRect(-w / 2 + 24 + 0 * (w / 3 - 14), -h + 40, w / 3 - 46, 90);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(-w / 2 - 12, -h - 40, w + 24, 44); ctx.strokeRect(-w / 2 - 12, -h - 40, w + 24, 44);
  text(ctx, label, 0, -h - 52, 38, '#fff', INK, 7, 'Poppins', 700);
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-70, -210, 140, 210); ctx.strokeRect(-70, -210, 140, 210);
  ctx.restore();
}

const SHOTS = [];
// S1 — 1914: Ford doubles pay to $5/day (0–7.36)
SHOTS.push({ start: 0, end: 7.36, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  factoryBG(ctx, 540, 1500, 640, 520, 'FORD · 1914');
  drawStick(ctx, C(FORD, { x: 350, y: 1585, s: 510, arms: { L: [.9, -2.2], R: [2.2, -.5] },
    face: { eyes: 'normal', mouth: 'grin', look: [.7, -.3] } }));
  drawStick(ctx, C(WORKER, { x: 730, y: 1585, s: 510, face: { eyes: 'wide', mouth: 'o', look: [-.7, -.3] } }));
  popText(ctx, '$5 A DAY!', 540, 450, 110, .3, lt, '#ffe14d');
  popText(ctx, 'FROM ~$2', 540, 560, 64, 3.2, lt, '#fff');
} });
// S2 — rivals: suicide! cars roll, workers roll out (7.36–12.55)
SHOTS.push({ start: 7.36, end: 12.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(RIVAL, { x: 280, y: 1585, s: 500, headTilt: .2, face: { eyes: 'half', mouth: 'frown', browAng: -.4, look: [.8, -.2] },
    arms: { L: [1.2, -.5], R: [1.2, -.5] } }));
  const sk = kf(lt, [[.3, 0], [.55, 1, backOut]]);
  if (sk > 0) { ctx.save(); ctx.translate(280, 1140); ctx.scale(sk, sk); ctx.rotate(-.06); rrect(ctx, -200, -58, 400, 116, 16); fillStroke(ctx, '#fbf8f2', 7); text(ctx, 'SUICIDE!', 0, 5, 60, '#e0392f', null, 0, 'Poppins', 700); ctx.restore(); }
  drawCar(ctx, 720, 1525, 1.1, '#2f63c9');
  drawStick(ctx, C(WORKER, { x: 960, y: 1585, s: 430, face: { eyes: 'normal', mouth: 'frown', look: [-1, 0] } }));
  popText(ctx, 'WORKERS ROLLED OUT', 600, 460, 60, 2.2, lt, '#e0392f');
} });
// S3 — revolving door of new hires... then it stops (12.55–18.56)
SHOTS.push({ start: 12.55, end: 18.56, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  factoryBG(ctx, 540, 1500, 560, 480, 'FACTORY');
  const spin = lt < 3.6;
  for (let i = 0; i < 3; i++) {
    const ph = ((lt * (spin ? 1.4 : 0) + i * .7) % 2.1);
    const x = spin ? 300 + ph * 230 : 540;
    ctx.save(); ctx.globalAlpha = spin ? .95 : (i === 1 ? 1 : .25);
    drawStick(ctx, C(WORKER, { x, y: 1595, s: 430, bob: Math.abs(Math.sin(t * 7 + i)) * .015,
      face: { eyes: 'normal', mouth: i === 1 ? 'smile' : 'frown', look: [.6, .1] } }));
    ctx.restore();
  }
  popText(ctx, spin ? 'QUITTING... TRAINING... QUITTING...' : 'THEY STOPPED QUITTING', 540, 450, 58, .2, lt, spin ? '#e0392f' : '#2f9a4a');
} });
// S4 — training costs crash; workers buy cars (18.56–24.62)
SHOTS.push({ start: 18.56, end: 24.62, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // cost bar crashing down (left)
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(120, 700, 360, 300); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(120, 700, 360, 300);
  const drop = easeInOut(clamp((lt - .3) / 2.2));
  ctx.strokeStyle = '#e0392f'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(160, 740); ctx.lineTo(lerp(300, 440, drop), lerp(740, 950, drop * drop)); ctx.stroke();
  text(ctx, 'TRAINING $', 300, 1060, 48, '#221c22', null, 0, 'Poppins', 700);
  // worker buys car (right)
  drawCar(ctx, 790, 1450, 1.05, '#3fa35b');
  drawStick(ctx, C(WORKER, { x: 680, y: 1585, s: 480, arms: { L: [.35, -.15], R: [1.6, -.8] }, face: { eyes: 'wide', mouth: 'grin', look: [.8, -.2] } }));
  const cp = ((lt + .4) % 1.1) / 1.1;
  if (cp < .8) drawCoin(ctx, 720 + cp * 80, 1240 - cp * 60, 24);
  popText(ctx, 'WORKERS BUY CARS', 740, 460, 62, 2.6, lt, '#2f9a4a');
} });
// S5 — sold by the million, to his own builders (24.62–30.40)
SHOTS.push({ start: 24.62, end: 30.4, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  factoryBG(ctx, 300, 1500, 420, 440, 'FACTORY');
  drawStick(ctx, C(FORD, { x: 300, y: 1600, s: 500, face: { eyes: 'happy', mouth: 'grin' }, arms: POSE.handsUp.arms }));
  const cols = ['#e0392f', '#2f63c9', '#f2b52a'];
  cols.forEach((col, i) => { const k = kf(lt, [[.4 + i * .8, 0], [.7 + i * .8, 1, backOut]]); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); drawCar(ctx, 720 + (i % 2) * 190, 1560 - Math.floor(i / 2) * 130, .62, col); ctx.restore(); } });
  popText(ctx, 'NOT KIND.', 720, 450, 72, .3, lt, '#ffe14d');
  popText(ctx, 'BUILDING CUSTOMERS', 720, 545, 58, 1.8, lt, '#ffe14d');
} });
// S6 — the $5 day changed factories (30.40–35.12)
SHOTS.push({ start: 30.4, end: 35.12, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  factoryBG(ctx, 540, 1500, 680, 540, 'THE $5 DAY');
  // flag on factory
  line(ctx, 540, 880, 540, 700, 8, INK);
  path(ctx, [[540, 700], [660, 725], [540, 755]]); fillStroke(ctx, '#e0392f', 5);
  text(ctx, '$5', 590, 738, 44, '#fff', null, 0, 'Poppins', 700);
  drawStick(ctx, C(FORD, { x: 330, y: 1595, s: 480, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(WORKER, { x: 760, y: 1595, s: 480, face: { eyes: 'happy', mouth: 'grin' } }));
  popText(ctx, 'FACTORIES CHANGED', 540, 450, 72, .3, lt, '#ffe14d');
} });
// S7 — finale handshake (35.12–37.3)
SHOTS.push({ start: 35.12, end: 37.3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(FORD, { x: 340, y: 1585, s: 520, bob: Math.sin(t * 4) * .01, arms: { L: [.35, -.15], R: [1.7, -.7] },
    face: { eyes: 'normal', mouth: 'grin', look: [.8, -.2] } }));
  drawStick(ctx, C(WORKER, { x: 740, y: 1585, s: 520, bob: Math.sin(t * 4 + 1) * .01, arms: { L: [1.7, -.7], R: [.35, -.15] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.8, -.2] } }));
  popText(ctx, 'WHAT IF EVERY BOSS', 540, 420, 66, .08, lt, '#ffe14d');
  popText(ctx, 'THOUGHT LIKE THAT?', 540, 505, 66, .55, lt, '#ffe14d');
} });
