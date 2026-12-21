// ---------- characters ----------
const QUIET = { cols: PAL.blue, hat: 'none' };
const FLASHY = { cols: PAL.red, hat: 'none' };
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
function divider(ctx, x = 540) { line(ctx, x, 430, x, 1620, 12, INK); }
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
function drawHouse(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.fillRect(-90, -70, 180, 140); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(-90, -70, 180, 140);
  ctx.beginPath(); ctx.moveTo(-115, -70); ctx.lineTo(0, -165); ctx.lineTo(115, -70); ctx.closePath(); ctx.fillStyle = '#a9412c'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-26, -6, 52, 76); ctx.strokeRect(-26, -6, 52, 76);
  ctx.restore();
}
function stamp(ctx, x, y, label, at, lt, col = '#2f9a4a') {
  const k = kf(lt, [[at, 0], [at + .15, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.18); ctx.scale(k, k); ctx.globalAlpha = .92;
  rrect(ctx, -150, -52, 300, 104, 14); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke();
  text(ctx, label, 0, 6, 62, col, null, 0, 'Poppins', 700);
  ctx.restore();
}
function popText(ctx, str, x, y, size, at, lt, fill = '#fff') {
  const k = kf(lt, [[at, 0], [at + .18, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  text(ctx, str, 0, 0, size, fill, INK, size / 8, 'Poppins', 700);
  ctx.restore();
}
const watchInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1]); c.rotate(.3);
    circle(c, 0, 0, .085); fillStroke(c, '#f2c94c', .014);
    circle(c, 0, 0, .06); fillStroke(c, '#fbf8f2', .008);
    c.strokeStyle = '#221c22'; c.lineWidth = .01; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -.04); c.moveTo(0, 0); c.lineTo(.03, .01); c.stroke();
    c.restore();
  }
};

const SHOTS = [];
// S1 — richest: old car. brokest: new car. (0–6.89)
SHOTS.push({ start: 0, end: 6.89, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawHouse(ctx, 240, 1400, 1.1, '#d9b8a0'); drawHouse(ctx, 850, 1400, 1.1, '#a8bfca');
  const oldIn = lt > 1.2, newIn = lt > 3.8;
  if (oldIn) { drawCar(ctx, 240, 1510, 1.0, '#8a9299'); drawStick(ctx, C(QUIET, { x: 240, y: 1590, s: 470, face: { eyes: 'normal', mouth: 'smile' } }));
    popText(ctx, 'RICHEST MAN', 240, 460, 58, 1.3, lt, '#ffe14d'); }
  if (newIn) { drawCar(ctx, 850, 1510, 1.15, '#e0392f'); drawStick(ctx, C(FLASHY, { x: 850, y: 1590, s: 470, arms: { L: [.9, -2.2], R: [2.4, -.4] }, face: { eyes: 'wide', mouth: 'grin' } }));
    popText(ctx, 'BROKEST MAN', 850, 460, 58, 3.9, lt, '#e0392f'); }
  divider(ctx);
} });
// S2 — lease eats half, watch costs a car (6.89–10.89)
SHOTS.push({ start: 6.89, end: 10.89, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(FLASHY, { x: 330, y: 1575, s: 520, arms: { L: [.9, -2.2], R: [1.9, -.6] }, prop: lt > 1.8 ? watchInHand : null,
    face: { eyes: 'wide', mouth: 'grin', look: [.8, -.3] } }));
  // paycheck split bar
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(560, 760, 440, 150); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(560, 760, 440, 150);
  ctx.fillStyle = '#e0392f'; ctx.fillRect(560, 760, 220, 150);
  line(ctx, 780, 760, 780, 910, 8, INK);
  text(ctx, 'LEASE', 670, 845, 48, '#fff', INK, 7, 'Poppins', 700);
  text(ctx, 'LIFE', 890, 845, 48, '#221c22', null, 0, 'Poppins', 700);
  text(ctx, 'PAYCHECK', 780, 960, 44, '#221c22', null, 0, 'Poppins', 700);
  if (lt > 1.8) popText(ctx, 'THAT WATCH?!', 790, 460, 76, 1.9, lt, '#f2c94c');
} });
// S3 — everybody knows his name (10.89–13.12)
SHOTS.push({ start: 10.89, end: 13.12, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(FLASHY, { x: 540, y: 1575, s: 540, bob: Math.abs(Math.sin(t * 5)) * .012, arms: POSE.handsUp.arms,
    face: { eyes: 'happy', mouth: 'grin' } }));
  const fans = [[150, PAL.green], [295, PAL.purple], [790, PAL.yellow], [935, PAL.red]];
  fans.forEach(([x, pal], i) => {
    drawStick(ctx, C({ cols: pal, hat: 'none' }, { x, y: 1595, s: 400, bob: Math.abs(Math.sin(t * 6 + i * 1.3)) * .015,
      arms: { L: [2.5, .3], R: [2.5, .3] }, face: { eyes: 'normal', mouth: 'grin', look: [x < 540 ? 1 : -1, -.2] } }));
  });
  popText(ctx, 'EVERYBODY KNOWS HIM', 540, 450, 66, .2, lt, '#ffe14d');
} });
// S4 — paid off, paid off, quiet (13.12–19.02)
SHOTS.push({ start: 13.12, end: 19.02, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 300, 1510, 1.0, '#8a9299');
  drawHouse(ctx, 800, 1420, 1.15, '#d9b8a0');
  drawStick(ctx, C(QUIET, { x: 540, y: 1595, s: 500, face: { eyes: 'happy', mouth: 'smile' }, arms: POSE.idle.arms }));
  stamp(ctx, 300, 1240, 'PAID OFF', .4, lt);
  stamp(ctx, 800, 1240, 'PAID OFF', 2.4, lt);
  popText(ctx, 'JUST QUIET', 540, 460, 80, 4.0, lt, '#ffe14d');
} });
// S5 — owns his mornings / rents his (19.02–24.20)
SHOTS.push({ start: 19.02, end: 24.2, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // sunrise left
  drawSun(ctx, 240, 1050, 70, t, 1.2);
  drawStick(ctx, C(QUIET, { x: 270, y: 1585, s: 500, face: { eyes: 'happy', mouth: 'smile' }, arms: { L: [.4, -.2], R: [.4, -.2] } }));
  popText(ctx, 'OWNS HIS MORNINGS', 270, 460, 54, .2, lt, '#ffe14d');
  divider(ctx);
  // chain to lease paper right
  ctx.strokeStyle = '#221c22'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(810, 1330, 46, 0, TAU); ctx.stroke();
  line(ctx, 770, 1362, 700, 1440, 7, '#221c22'); line(ctx, 850, 1362, 920, 1440, 7, '#221c22');
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(720, 1440, 180, 120); ctx.strokeRect(720, 1440, 180, 120);
  text(ctx, 'LEASE', 810, 1510, 52, '#e0392f', null, 0, 'Poppins', 700);
  drawStick(ctx, C(FLASHY, { x: 810, y: 1600, s: 470, headTilt: .15, face: { eyes: 'half', mouth: 'frown', look: [-.4, .3] } }));
  popText(ctx, 'RENTS HIS', 810, 460, 58, 2.2, lt, '#e0392f');
} });
// S6 — visible wealth is spent wealth (24.20–29.20)
SHOTS.push({ start: 24.2, end: 29.2, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // left: coins draining out of a shiny pile
  drawCar(ctx, 270, 1520, .9, '#e0392f');
  for (let i = 0; i < 3; i++) { const dp = ((lt * .9 + i * .33) % 1); circle(ctx, 270 - 60 + i * 60, 1300 - dp * 180, 20 - dp * 8); ctx.fillStyle = '#f2c94c'; ctx.fill(); ctx.strokeStyle = '#8a6d00'; ctx.lineWidth = 4; ctx.stroke(); }
  drawStick(ctx, C(FLASHY, { x: 270, y: 1600, s: 450, face: { eyes: 'wide', mouth: 'o', look: [.6, -.3] } }));
  divider(ctx);
  // right: quiet assets — small plant growing from jar
  ctx.fillStyle = '#b8733a'; ctx.fillRect(740, 1460, 140, 110); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(740, 1460, 140, 110);
  const grow = clamp(lt / 3);
  ctx.strokeStyle = '#2f9a4a'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(810, 1460); ctx.quadraticCurveTo(810, 1460 - 160 * grow, 810, 1460 - 230 * grow); ctx.stroke();
  ellipse(ctx, 770, 1460 - 200 * grow, 42 * grow + 6, 24 * grow + 4, -.6); ctx.fillStyle = '#3fa35b'; ctx.fill();
  ellipse(ctx, 850, 1460 - 180 * grow, 36 * grow + 5, 20 * grow + 4, .6); ctx.fill();
  drawStick(ctx, C(QUIET, { x: 810, y: 1610, s: 450, face: { eyes: 'happy', mouth: 'smile' } }));
  popText(ctx, 'SPENT WEALTH', 270, 460, 58, .2, lt, '#e0392f');
  popText(ctx, 'GROWING WEALTH', 810, 460, 54, 2.2, lt, '#2f9a4a');
} });
// S7 — which driveway? (29.20–31.0)
SHOTS.push({ start: 29.2, end: 31.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.6, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawHouse(ctx, 270, 1420, 1.15, '#d9b8a0'); drawHouse(ctx, 820, 1420, 1.15, '#a8bfca');
  drawCar(ctx, 270, 1520, .9, '#8a9299'); drawCar(ctx, 820, 1520, 1.0, '#e0392f');
  drawStick(ctx, C(QUIET, { x: 270, y: 1600, s: 470, face: { eyes: 'normal', mouth: 'smile', look: [.6, -.2] } }));
  drawStick(ctx, C(FLASHY, { x: 820, y: 1600, s: 470, face: { eyes: 'normal', mouth: 'smirk', look: [-.6, -.2] } }));
  popText(ctx, 'WHICH DRIVEWAY', 540, 420, 68, .08, lt, '#ffe14d');
  popText(ctx, 'WOULD YOU PICK?', 540, 510, 68, .5, lt, '#ffe14d');
} });
