// ---------- characters ----------
const YOU = { cols: PAL.red, hat: 'none' };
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
function drawCup(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-55, -70], [55, -70], [42, 80], [-42, 80]]); fillStroke(ctx, '#fbf8f2', 8);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(-40, -58, 80, 26);
  ctx.fillStyle = '#e0392f'; ctx.fillRect(-55, -78, 110, 18);
  strokeCurve(ctx, -18, -95, -10, -120, -20, -140, 7, 'rgba(255,255,255,.9)');
  strokeCurve(ctx, 14, -95, 22, -118, 12, -138, 7, 'rgba(255,255,255,.9)');
  ctx.restore();
}
function strokeCurve(ctx, x1, y1, cx, cy, x2, y2, w, col) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
}
function drawHouse(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.fillRect(-90, -70, 180, 140); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(-90, -70, 180, 140);
  ctx.beginPath(); ctx.moveTo(-115, -70); ctx.lineTo(0, -165); ctx.lineTo(115, -70); ctx.closePath(); ctx.fillStyle = '#a9412c'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-26, -6, 52, 76); ctx.strokeRect(-26, -6, 52, 76);
  ctx.restore();
}
function drawBill(ctx, x, y, s, rot = 0, label = 'BILL') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -170, -85, 340, 170, 16); fillStroke(ctx, '#79c25f', 9);
  text(ctx, label, 0, 6, 58, '#1d4d16', null, 0, 'Poppins', 700);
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
function popCard(ctx, x, y, w, h, label, at, lt, col = '#221c22') {
  const k = kf(lt, [[at, 0], [at + .2, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.03);
  rrect(ctx, -w / 2, -h / 2, w, h, 14); fillStroke(ctx, '#fbf8f2', 7);
  text(ctx, label, 0, 5, 38, col, null, 0, 'Poppins', 700);
  ctx.restore();
}
const cupInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1] - .04); c.rotate(-.15); c.scale(2.6, 2.6);
    path(c, [[-.055, -.07], [.055, -.07], [.042, .08], [-.042, .08]]); c.closePath(); fillStroke(c, '#fbf8f2', .008);
    c.fillStyle = '#8a5a34'; c.fillRect(-.04, -.058, .08, .026);
    c.fillStyle = '#e0392f'; c.fillRect(-.055, -.078, .11, .018);
    c.restore();
  }
};

const SHOTS = [];
// S1 — the five-dollar coffee lie (0–4.93)
SHOTS.push({ start: 0, end: 4.93, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 400, y: 1560, s: 560, bob: Math.sin(t * 3) * .012,
    arms: { L: [.9, -2.2], R: [1.5, -.8] }, prop: cupInHand,
    face: { eyes: 'wide', mouth: 'o', look: [.4, -.3] } }));
  drawCup(ctx, 760, 1240, 1.5);
  popText(ctx, '$5 COFFEE', 760, 460, 84, .2, lt, '#ffe14d');
  const xk = kf(lt, [[2.8, 0], [3.0, 1, backOut]]);
  if (xk > 0) { ctx.save(); ctx.translate(760, 1240); ctx.scale(xk, xk); line(ctx, -110, -110, 110, 110, 18, '#e0392f'); line(ctx, 110, -110, -110, 110, 18, '#e0392f'); ctx.restore(); }
  popText(ctx, 'SKIP IT?', 400, 460, 76, 2.8, lt, '#e0392f');
} });
// S2 — $5 a day = $150 a month (4.93–9.40)
SHOTS.push({ start: 4.93, end: 9.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 260, y: 1575, s: 500, arms: { L: [.9, -2.2], R: [1.5, -.8] }, prop: cupInHand,
    face: { eyes: 'normal', mouth: 'smile', look: [.8, -.2] } }));
  // 30 day dots filling a month bar
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(520, 800, 440, 300); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(520, 800, 440, 300);
  const filled = Math.min(30, Math.floor(lt / 3.6 * 30) + 1);
  for (let i = 0; i < 30; i++) {
    const dx = 548 + (i % 6) * 68, dy = 832 + Math.floor(i / 6) * 52;
    circle(ctx, dx, dy, 19); if (i < filled) { ctx.fillStyle = '#f2c94c'; ctx.fill(); } ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  }
  text(ctx, '30 DAYS', 740, 1150, 52, '#221c22', null, 0, 'Poppins', 700);
  popText(ctx, '= $150 / MO', 740, 460, 84, .3, lt, '#2f9a4a');
} });
// S3 — nobody rich from skipping; look at other bills (9.40–13.42)
SHOTS.push({ start: 9.4, end: 13.42, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 300, y: 1575, s: 500, arms: { L: [1.2, -.5], R: [1.2, -.5] },
    face: { eyes: 'normal', mouth: 'smirk', look: [1, 0] } }));
  drawBill(ctx, 640, 1250, .95, -.08, 'RENT');
  drawBill(ctx, 880, 1380, .95, .1, 'CAR');
  drawBill(ctx, 700, 1520, .95, -.04, 'INSURANCE');
  popText(ctx, 'LOOK AT THESE', 540, 450, 80, .3, lt, '#e0392f');
} });
// S4 — the big jumps (13.42–19.20)
SHOTS.push({ start: 13.42, end: 19.2, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const rows = [['RENT', '+$600', '#e0392f', .3], ['CAR', '+$500', '#e0392f', 1.9], ['INSURANCE', '+$100', '#e0392f', 3.5]];
  rows.forEach(([label, amt, col, at], i) => {
    const y = 700 + i * 200;
    popCard(ctx, 300, y, 300, 110, label, at, lt);
    const k = kf(lt, [[at + .3, 0], [at + .8, 1, easeOut]]);
    if (k > 0) {
      const bw = [420, 350, 140][i] * k;
      ctx.fillStyle = col; ctx.fillRect(480, y - 34, bw, 68); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(480, y - 34, bw, 68);
      if (k > .7) text(ctx, amt, 500 + bw * k, y + 5, 54, '#fff', INK, 8, 'Poppins', 700, 'left');
    }
  });
  popText(ctx, 'THE REAL JUMPS', 540, 450, 80, .2, lt, '#ffe14d');
} });
// S5 — coffee is pocket change; can't latte out of rent (19.20–23.76)
SHOTS.push({ start: 19.2, end: 23.76, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // balance: house vs cup
  line(ctx, 180, 1080, 920, 1080, 12, INK); line(ctx, 540, 1080, 540, 1450, 14, INK);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(450, 1450, 180, 34); ctx.strokeRect(450, 1450, 180, 34);
  drawHouse(ctx, 320, 1010, 1.15, '#d9b8a0');
  drawCup(ctx, 770, 1010, 1.1);
  line(ctx, 320, 860, 320, 960, 7, INK); line(ctx, 770, 860, 770, 960, 7, INK);
  drawStick(ctx, C(YOU, { x: 540, y: 1610, s: 510, arms: { L: [1.2, -.5], R: [1.2, -.5] },
    face: { eyes: 'normal', mouth: 'frown', look: [-.8, -.3] } }));
  popText(ctx, 'COFFEE = POCKET CHANGE', 540, 450, 62, .3, lt, '#e0392f');
  popText(ctx, 'RENT IS THE PROBLEM', 540, 540, 62, 2.4, lt, '#e0392f');
} });
// S6 — fix the big bills, coffee stays (23.76–29.50)
SHOTS.push({ start: 23.76, end: 29.5, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const shrink = kf(lt, [[.4, 1], [2.2, .45, easeInOut]]);
  drawHouse(ctx, 300, 1500, 1.5 * shrink, '#d9b8a0');
  drawCup(ctx, 790, 1380, 2.0);
  text(ctx, 'BIG BILLS', 300, 1620, 52, '#e0392f', INK, 8, 'Poppins', 700);
  drawStick(ctx, C(YOU, { x: 540, y: 1600, s: 490, arms: { L: [.35, -.15], R: [2.4, -.4] },
    face: { eyes: 'happy', mouth: 'grin' } }));
  popText(ctx, 'FIX THE BIG BILLS', 540, 450, 76, .3, lt, '#2f9a4a');
} });
// S7 — finale: coffee or rent? (29.50–31.6)
SHOTS.push({ start: 29.5, end: 31.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawHouse(ctx, 280, 1430, 1.15, '#d9b8a0');
  drawCup(ctx, 810, 1360, 1.7);
  drawStick(ctx, C(YOU, { x: 540, y: 1600, s: 520, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [0, -.3] } }));
  popText(ctx, 'COFFEE — OR RENT?', 540, 420, 72, .08, lt, '#ffe14d');
} });
