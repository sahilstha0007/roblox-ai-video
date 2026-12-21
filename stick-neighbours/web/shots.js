// ---------- characters ----------
const TOM = { cols: PAL.red, hat: 'none' };
const BEN = { cols: PAL.blue, hat: 'none' };
const STRANGER = { cols: PAL.yellow, hat: 'none' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const camAt = (t, y = 1020) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z: 1, r: 0 }; };

// street background: sky, sun, clouds, warm pavement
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

// ---------- props ----------
function drawBill(ctx, x, y, s, rot = 0, label = '$10K') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -170, -85, 340, 170, 16); fillStroke(ctx, '#79c25f', 9);
  circle(ctx, 0, 0, 52); fillStroke(ctx, '#a5dd8a', 6);
  text(ctx, label, 0, 6, 62, '#1d4d16', null, 0, 'Poppins', 700);
  ctx.restore();
}
function fillStyleSafe(ctx, col) { ctx.fillStyle = col; ctx.fill(); }
function drawCar(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 14, 230, 26); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  rrect(ctx, -195, -95, 390, 88, 26); fillStroke(ctx, col, 9);
  rrect(ctx, -105, -172, 215, 92, 30); fillStroke(ctx, col, 9);
  rrect(ctx, -82, -152, 78, 58, 14); fillStroke(ctx, '#bfe6f8', 5);
  rrect(ctx, 12, -152, 72, 58, 14); fillStroke(ctx, '#bfe6f8', 5);
  circle(ctx, 168, -52, 14); fillStyleSafe(ctx, '#ffe14d');
  for (const wx of [-118, 118]) { circle(ctx, wx, -6, 42); ctx.fillStyle = '#221c22'; ctx.fill(); circle(ctx, wx, -6, 18); ctx.fillStyle = '#d8dde6'; ctx.fill(); }
  ctx.restore();
}
function drawJar(ctx, x, yBase, s, fillP) {
  ctx.save(); ctx.translate(x, yBase); ctx.scale(s, s);
  const w = 150, h = 215;
  rrect(ctx, -w, -h, w * 2, h, 26); ctx.fillStyle = 'rgba(220,245,255,.45)'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); rrect(ctx, -w, -h, w * 2, h, 26); ctx.clip();
  ctx.fillStyle = '#e8b73a'; ctx.fillRect(-w, -h * fillP, w * 2, h * fillP);
  ctx.fillStyle = 'rgba(255,230,150,.8)';
  const R = rng(9); for (let i = 0; i < 26; i++) { circle(ctx, -w + 14 + R() * (w * 2 - 28), -h * fillP + 10 + R() * h * fillP * .8, 13); ctx.fill(); }
  ctx.restore();
  rrect(ctx, -w * .62, -h - 26, w * 1.24, 30, 10); fillStroke(ctx, '#c0392f', 6);
  ctx.restore();
}
function drawCoin(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#f2c94c', 5);
  circle(ctx, x, y, r * .62); ctx.strokeStyle = 'rgba(146,104,10,.65)'; ctx.lineWidth = 4; ctx.stroke();
}
function drawSign(ctx, x, y, w, h, label, col = '#e0392f') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.07);
  rrect(ctx, -w / 2, -h / 2, w, h, 12); fillStroke(ctx, '#fbf8f2', 7);
  text(ctx, label, 0, 4, h * .42, col, null, 0, 'Poppins', 700);
  ctx.restore();
}
function downChart(ctx, x, y, w, h, p) {
  ctx.strokeStyle = '#e0392f'; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const pts = [[x, y + h * .15], [x + w * .35, y + h * .3], [x + w * .62, y + h * .62], [x + w, y + h]];
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) {
    const seg = p * 3 - (i - 1); if (seg <= 0) break;
    ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], Math.min(1, seg)), lerp(pts[i - 1][1], pts[i][1], Math.min(1, seg)));
    if (seg < 1) break;
  }
  ctx.stroke();
  if (p >= 1) { const [ex, ey] = pts[3]; path(ctx, [[ex - 52, ey - 6], [ex + 4, ey + 2], [ex - 14, ey - 44]]); fillStroke(ctx, '#e0392f', 0); }
}
const phoneInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1] - .07); c.rotate(-.25);
    rrect(c, -.075, -.145, .15, .29, .025); fillStroke(c, '#221c22', .014);
    rrect(c, -.058, -.118, .116, .235, .014); fillStroke(c, '#fbf8f2', .006);
    path(c, [[-.045, 0], [-.015, -.06], [.01, -.03], [.045, -.1]]); c.strokeStyle = '#2f9a4a'; c.lineWidth = .013; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
    c.restore();
  }
};
const paperInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1]); c.rotate(.2);
    rrect(c, -.11, -.15, .22, .30, .015); fillStroke(c, '#fbf8f2', .01);
    for (let i = 0; i < 3; i++) line(c, -.075, -.07 + i * .07, .075, -.07 + i * .07, .012, '#8fa5b0');
    line(c, -.075, .12, .02, .12, .016, '#e0392f');
    c.restore();
  }
};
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

const SHOTS = [];
// S1 — same car, same day (0–2.63)
SHOTS.push({ start: 0, end: 2.63, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 270, 1505, .95, '#e0392f'); drawCar(ctx, 810, 1505, .95, '#2f63c9');
  drawStick(ctx, C(TOM, { x: 270, y: 1560, s: 480, bob: Math.sin(t * 3) * .012, face: { eyes: 'normal', mouth: 'smile' } }));
  drawStick(ctx, C(BEN, { x: 810, y: 1560, s: 480, bob: Math.sin(t * 2.4 + 1) * .01, face: { eyes: 'normal', mouth: 'smile' } }));
  popText(ctx, 'SAME CAR · SAME DAY', 540, 450, 82, .15, lt, '#ffe14d');
} });
// S2 — Tom drives, ignores the bill (2.63–6.50)
SHOTS.push({ start: 2.629, end: 6.502, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  for (let i = 0; i < 4; i++) { const sy = 1180 + i * 85; const off = (t * 340 + i * 170) % 420; line(ctx, 1010 - off, sy, 1150 - off, sy, 10, 'rgba(255,255,255,.65)'); }
  drawCar(ctx, 705, 1506, 1.45, '#e0392f');
  const ignore = lt > 2.2;
  drawStick(ctx, C(TOM, { x: 255, y: 1560, s: 500, bob: Math.abs(Math.sin(t * 5)) * .015,
    arms: ignore ? { L: [.35, -.15], R: [1.5, -.7] } : { L: [.4, -.2], R: [2.4, -.4] }, prop: ignore ? paperInHand : null,
    face: ignore ? { eyes: 'normal', look: [1, -.3], mouth: 'smirk' } : { eyes: 'wide', mouth: 'grin', look: [.8, -.2] } }));
  if (ignore) { const k = kf(lt, [[2.25, 0], [2.5, 1, backOut]]); ctx.save(); ctx.translate(255, 430); ctx.scale(k, k); text(ctx, 'IGNORE', 0, 0, 64, '#e0392f', INK, 9, 'Poppins', 700); ctx.restore(); }
} });
// S3 — Ben rents his car out (6.50–11.33)
SHOTS.push({ start: 6.502, end: 11.326, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 690, 1506, 1.35, '#2f63c9');
  drawSign(ctx, 690, 1245, 250, 86, 'FOR RENT');
  const walk = kf(lt, [[0, -260], [1.6, 0]], x => x);
  drawStick(ctx, C(STRANGER, { x: 560 + walk, y: 1575, s: 430, face: { eyes: 'normal', mouth: 'smile', look: [-.8, 0] },
    arms: { L: [.3, -.1], R: [1.5, -.7] } }));
  drawStick(ctx, C(BEN, { x: 250, y: 1560, s: 520, arms: { L: [.9, -2.2], R: [1.5, -.8] }, prop: phoneInHand,
    face: { eyes: 'normal', mouth: 'grin', look: [.7, -.2] } }));
  const cp = (lt % 1.1) / 1.1;
  if (lt > 2 && cp < .8) drawCoin(ctx, 430 + cp * 220, 1150 + cp * 230, 27);
  popText(ctx, 'RENTAL APP', 300, 460, 80, .25, lt, '#ffe14d');
} });
// S4 — Tom pays for everything (11.33–14.14)
SHOTS.push({ start: 11.326, end: 14.136, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(TOM, { x: 430, y: 1560, s: 540, lean: lt > 1.4 ? .08 : 0,
    face: { eyes: 'normal', mouth: lt > 1.4 ? 'frown' : 'smile', browAng: lt > 1.4 ? -.3 : 0, look: [.4, .3] } }));
  for (let i = 0; i < 3; i++) { const a = clamp((lt - .3 - i * .55) * 3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; drawBill(ctx, 700 + (i % 2) * 40, 1660 + i * 62, .85, -.1 + i * .12, 'BILL'); ctx.restore(); } }
  popText(ctx, 'HE PAID IT ALL', 540, 450, 84, .3, lt, '#e0392f');
} });
// S5 — cars lose value fast (14.14–17.43)
SHOTS.push({ start: 14.136, end: 17.426, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(240, 560, 600, 430); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(240, 560, 600, 430);
  downChart(ctx, 300, 620, 480, 310, easeOut(clamp(lt / 2.2)));
  drawCar(ctx, 540, 1525, 1.5, '#7a4bc4');
  drawStick(ctx, C(TOM, { x: 185, y: 1585, s: 400, face: { eyes: 'normal', mouth: 'frown', look: [1, -.4] } }));
  drawStick(ctx, C(BEN, { x: 900, y: 1585, s: 400, face: { eyes: 'normal', mouth: 'frown', look: [-1, -.4] } }));
  popText(ctx, 'VALUE DROPS', 540, 460, 80, .2, lt, '#e0392f');
} });
// S6 — Ben's costs, covered by renters (17.43–22.12)
SHOTS.push({ start: 17.426, end: 22.119, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  text(ctx, 'EXAMPLE ONLY · NOT FINANCIAL ADVICE', 540, 395, 40, '#fff', INK, 7, 'Poppins', 700);
  drawStick(ctx, C(BEN, { x: 300, y: 1560, s: 500, arms: { L: [.9, -2.2], R: [1.6, -.9] },
    face: { eyes: 'normal', mouth: 'smile', look: [.7, -.2] } }));
  popCard(ctx, 300, 640, 260, 96, 'INSURANCE', .3, lt);
  popCard(ctx, 300, 770, 260, 96, 'REPAIRS', 1.0, lt);
  popCard(ctx, 300, 900, 260, 96, 'CLEANING', 1.7, lt);
  drawJar(ctx, 830, 1570, 1.0, .35 + lt * .09);
  const cp = ((lt + .4) % .9) / .9;
  if (lt > 2.5 && cp < .8) drawCoin(ctx, 520 + cp * 250, 1140 + cp * 220, 28);
  popText(ctx, 'RENTERS PAID', 790, 460, 72, 2.55, lt, '#2f9a4a');
} });
// S7 — Ben buys more cars (22.12–24.43)
SHOTS.push({ start: 22.119, end: 24.431, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 270, 1510, 1.0, '#2f63c9');
  for (let i = 0; i < 2; i++) {
    const at = .25 + i * .75; const k = kf(lt, [[at, 0], [at + .25, 1, backOut]]);
    if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); drawCar(ctx, 600 + i * 290, 1525, .62 * (0.6 + 0.4 * k), i ? '#f2b52a' : '#3fa35b'); ctx.restore(); sparkle(ctx, 600 + i * 290, 1280, 44 * k, clamp(k)); }
  }
  drawStick(ctx, C(BEN, { x: 285, y: 1575, s: 500, arms: POSE.handsUp.arms, bob: Math.abs(Math.sin(t * 5)) * .012,
    face: { eyes: 'wide', mouth: 'grin' } }));
  popText(ctx, 'CAR 2 · CAR 3', 540, 460, 80, .2, lt, '#ffe14d');
} });
// S8 — three years later: one tired car vs four (24.43–28.41)
SHOTS.push({ start: 24.431, end: 28.412, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 270, 1515, 1.0, '#e0392f');
  puff(ctx, 430, 1330, 95, t, '#cfd8dc', 4, .9); puff(ctx, 380, 1250, 125, t, '#cfd8dc', 6, .7);
  drawStick(ctx, C(TOM, { x: 270, y: 1585, s: 470, headTilt: .15, face: { eyes: 'half', mouth: 'frown', look: [-.6, .3] } }));
  divider(ctx);
  drawStick(ctx, C(BEN, { x: 800, y: 1585, s: 470, face: { eyes: 'happy', mouth: 'grin' }, arms: POSE.hips.arms }));
  const cols = ['#2f63c9', '#f2b52a', '#3fa35b', '#7a4bc4'];
  cols.forEach((col, i) => { const k = kf(lt, [[.4 + i * .35, 0], [.6 + i * .35, 1, backOut]]); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); drawCar(ctx, 615 + i * 125, 1640, .34, col); ctx.restore(); } });
  popText(ctx, '3 YEARS LATER', 540, 450, 92, .1, lt, '#ffe14d');
} });
// S9 — same car, same street, same day (28.41–30.65)
SHOTS.push({ start: 28.412, end: 30.646, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 270, 1505, .95, '#e0392f'); drawCar(ctx, 810, 1505, .95, '#2f63c9');
  drawStick(ctx, C(TOM, { x: 270, y: 1560, s: 480, face: { eyes: 'normal', mouth: 'frown', look: [.6, 0] } }));
  drawStick(ctx, C(BEN, { x: 810, y: 1560, s: 480, face: { eyes: 'normal', mouth: 'smile', look: [-.6, 0] } }));
  popText(ctx, 'SAME CAR · SAME STREET', 540, 430, 64, .1, lt, '#ffe14d');
  popText(ctx, 'SAME DAY', 540, 520, 64, .8, lt, '#ffe14d');
} });
// S10 — one is a bill, one is a business (30.65–32.85)
SHOTS.push({ start: 30.646, end: 32.853, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 540, 1520, 1.65, '#e8a13a');
  divider(ctx, 540);
  drawSign(ctx, 325, 1180, 280, 100, 'BILL', '#e0392f');
  drawSign(ctx, 765, 1180, 330, 100, 'BUSINESS', '#2f9a4a');
  const cp = (lt % .8) / .8;
  if (lt > .9 && cp < .8) drawCoin(ctx, 640 + cp * 220, 1080 + cp * 180, 27);
  popText(ctx, 'ONE IS A BILL.', 540, 450, 84, .1, lt, '#e0392f');
  popText(ctx, 'ONE IS A BUSINESS.', 540, 450, 72, 1.0, lt, '#2f9a4a');
} });
// S11 — which neighbour are you? (32.85–34.60)
SHOTS.push({ start: 32.853, end: 34.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.6, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(TOM, { x: 340, y: 1560, s: 530, bob: Math.sin(t * 4) * .01,
    arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(BEN, { x: 740, y: 1560, s: 530, bob: Math.sin(t * 4 + 1) * .01,
    arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'WHICH NEIGHBOUR ARE YOU?', 540, 420, 62, .08, lt, '#ffe14d');
} });
