// ---------- characters ----------
const TOURIST = { cols: PAL.yellow, hat: 'none' };
const HOTEL = { cols: PAL.red, hat: 'none' };
const BAKER = { cols: PAL.blue, hat: 'none' };
const FARMER = { cols: PAL.green, hat: 'none' };
const MECH = { cols: PAL.purple, hat: 'none' };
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
function drawBill(ctx, x, y, s, rot = 0, label = '$100') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -170, -85, 340, 170, 16); fillStroke(ctx, '#79c25f', 9);
  circle(ctx, 0, 0, 52); fillStroke(ctx, '#a5dd8a', 6);
  text(ctx, label, 0, 6, 62, '#1d4d16', null, 0, 'Poppins', 700);
  ctx.restore();
}
function drawShop(ctx, x, yBase, w, h, label, col) {
  ctx.save(); ctx.translate(x, yBase);
  ctx.fillStyle = col; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -h, w, h);
  ctx.fillStyle = '#bfe6f8'; ctx.fillRect(-w / 2 + 18, -h + 55, w - 36, h - 110); ctx.strokeRect(-w / 2 + 18, -h + 55, w - 36, h - 110);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(-w / 2 - 10, -h - 34, w + 20, 38); ctx.strokeRect(-w / 2 - 10, -h - 34, w + 20, 38);
  text(ctx, label, 0, -h - 44, 34, '#fff', INK, 6, 'Poppins', 700);
  ctx.restore();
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
const billInHand = () => (c, k, h) => {
  if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(-.5); rrect(c, -.17, -.085, .34, .17, .02); fillStroke(c, '#79c25f', .012); text(c, '$100', -.09, .01, .09, '#1d4d16', null, 0, 'Poppins', 700); c.restore(); }
};

const SHOTS = [];
// S1 — tourist deposits $100 (0–5.81)
SHOTS.push({ start: 0, end: 5.81, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawShop(ctx, 760, 1480, 380, 460, 'HOTEL', '#e8d9b8');
  // desk
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(430, 1380, 330, 26); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(430, 1380, 330, 26);
  ctx.fillRect(455, 1406, 24, 130); ctx.fillRect(712, 1406, 24, 130);
  drawStick(ctx, C(HOTEL, { x: 770, y: 1560, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [-.7, 0] } }));
  drawStick(ctx, C(TOURIST, { x: 330, y: 1560, s: 520, bob: Math.sin(t * 3) * .012,
    arms: { L: [.35, -.15], R: [1.6, -.8] }, prop: lt < 3.4 ? billInHand() : null,
    face: { eyes: 'normal', mouth: 'smile', look: [.7, -.2] } }));
  if (lt > 4.2) drawBill(ctx, 595, 1425, .8, -.08); // bill now on the desk
  popText(ctx, '$100 DEPOSIT', 540, 460, 92, .2, lt, '#ffe14d');
} });
// S2 — broke town, nobody pays (5.81–11.33)
SHOTS.push({ start: 5.81, end: 11.326, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawShop(ctx, 200, 1480, 300, 400, 'BAKERY', '#d9b8a0');
  drawShop(ctx, 880, 1480, 300, 400, 'GARAGE', '#a8bfca');
  drawStick(ctx, C(BAKER, { x: 330, y: 1575, s: 470, headTilt: .15, face: { eyes: 'half', mouth: 'frown', look: [.6, .2] } }));
  drawStick(ctx, C(FARMER, { x: 750, y: 1575, s: 470, face: { eyes: 'half', mouth: 'frown', look: [-.6, .2] }, arms: { L: [1.2, -.5], R: [1.2, -.5] } }));
  for (let i = 0; i < 3; i++) { const a = clamp((lt - 1 - i * .6) * 3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; drawBill(ctx, 250 + i * 290, 1680, .6, -.12 + i * .1, 'DUE'); ctx.restore(); } }
  popText(ctx, 'TOWN BROKE', 540, 450, 88, .3, lt, '#e0392f');
} });
// S3 — bill chain part 1: hotel -> baker -> farmer (11.33–15.98)
function chainShot(ctx, lt, cast, labels, at0) {
  cast.forEach(([ch, x], i) => {
    drawStick(ctx, C(ch, { x, y: 1570, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [i < cast.length - 1 ? .7 : -.7, -.2] }, arms: i === cast.length - 1 ? { L: [.35, -.15], R: [1.6, -.8] } : POSE.idle.arms }));
    popCard(ctx, x, 1120, 210, 84, labels[i], at0 + i * .9, lt);
  });
  const segT = (lt - at0) / .9 / (cast.length - 1), seg = Math.min(cast.length - 2, Math.max(0, Math.floor(segT * 1))) ;
  const frac = lt > at0 ? clamp(((lt - at0) / .9 - seg)) : 0;
  const x0 = cast[Math.max(0, seg)][1] + 120, x1 = cast[Math.min(cast.length - 1, seg + 1)][1] - 80;
  if (lt > at0 && segT < 1.05) drawBill(ctx, lerp(x0, x1, clamp(frac)), 1240 - Math.sin(clamp(frac) * Math.PI) * 60, .75, -.15);
}
SHOTS.push({ start: 11.326, end: 15.98, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  chainShot(ctx, lt, [[HOTEL, 220], [BAKER, 540], [FARMER, 860]], ['HOTEL', 'BAKER', 'FARMER'], .4);
} });
// S4 — bill chain part 2: mechanic -> hotel (15.98–20.23)
SHOTS.push({ start: 15.98, end: 20.226, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  chainShot(ctx, lt, [[FARMER, 220], [MECH, 540], [HOTEL, 860]], ['FARMER', 'MECHANIC', 'HOTEL'], .3);
} });
// S5 — same bill, five doors down (20.23–23.15)
SHOTS.push({ start: 20.226, end: 23.147, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBill(ctx, 540, 980, 2.1, Math.sin(t * 2) * .08);
  sparkle(ctx, 380, 820, 60, .8); sparkle(ctx, 720, 900, 50, .7);
  for (let i = 0; i < 5; i++) { const k = kf(lt, [[.15 + i * .3, 0], [.3 + i * .3, 1, backOut]]); if (k > 0) { ctx.save(); ctx.translate(220 + i * 160, 1400); ctx.scale(k, k); circle(ctx, 0, 0, 34); fillStroke(ctx, '#2f9a4a', 6); text(ctx, '✓', 0, 6, 52, '#fff', null, 0, 'Poppins', 700); ctx.restore(); } }
  popText(ctx, 'ONE BILL · FIVE DOORS', 540, 450, 76, .1, lt, '#ffe14d');
} });
// S6 — tourist takes it back (23.15–28.44)
SHOTS.push({ start: 23.147, end: 28.44, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawShop(ctx, 760, 1480, 380, 460, 'HOTEL', '#e8d9b8');
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(430, 1380, 330, 26); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(430, 1380, 330, 26);
  ctx.fillRect(455, 1406, 24, 130); ctx.fillRect(712, 1406, 24, 130);
  const back = kf(lt, [[3.2, 0], [4.4, 1, easeInOut]]);
  drawStick(ctx, C(HOTEL, { x: 770, y: 1560, s: 500, arms: { L: [1.2, -.5], R: [1.2, -.5] },
    face: { eyes: 'normal', mouth: 'frown', look: [-.7, .2] } }));
  drawStick(ctx, C(TOURIST, { x: 330, y: 1560, s: 520, arms: { L: [.35, -.15], R: [1.6, -.8] }, prop: back > .6 ? billInHand() : null,
    face: { eyes: 'normal', mouth: 'smirk', look: [.7, -.2] } }));
  if (back < .6) drawBill(ctx, lerp(595, 500, back), 1425 - back * 60, .8, -.08);
} });
// S7 — five debts died (28.44–32.39)
SHOTS.push({ start: 28.44, end: 32.39, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const shops = [[160, 'HOTEL'], [380, 'BAKERY'], [600, 'FARM'], [820, 'GARAGE'], [990, 'SHOP']];
  shops.forEach(([x, label], i) => {
    drawShop(ctx, x, 1500, 170, 300, label, ['#e8d9b8', '#d9b8a0', '#b8d9a0', '#a8bfca', '#d9c8e8'][i]);
    const k = kf(lt, [[.3 + i * .45, 0], [.5 + i * .45, 1, backOut]]);
    if (k > 0) { ctx.save(); ctx.translate(x, 1330); ctx.scale(k, k); circle(ctx, 0, 0, 32); fillStroke(ctx, '#2f9a4a', 6); text(ctx, '✓', 0, 6, 48, '#fff', null, 0, 'Poppins', 700); ctx.restore(); }
  });
  text(ctx, 'ONLY A STORY ECONOMISTS TELL', 540, 430, 46, '#fff', INK, 8, 'Poppins', 700);
  popText(ctx, '5 DEBTS · GONE', 540, 570, 84, .3, lt, '#2f9a4a');
} });
// S8 — finale question (32.39–34.9)
SHOTS.push({ start: 32.39, end: 34.9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBill(ctx, 540, 1520, 1.5, -.06);
  drawStick(ctx, C(HOTEL, { x: 300, y: 1585, s: 500, face: { eyes: 'happy', mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(TOURIST, { x: 790, y: 1585, s: 500, face: { eyes: 'normal', mouth: 'grin', look: [-.5, -.2] }, arms: { L: [.35, -.15], R: [2.6, .3] } }));
  popText(ctx, 'WHAT WOULD $100 DO', 540, 420, 68, .08, lt, '#ffe14d');
  popText(ctx, 'IN YOUR TOWN?', 540, 510, 68, .55, lt, '#ffe14d');
} });
