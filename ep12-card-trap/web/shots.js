// ---------- characters ----------
const CASH = { cols: PAL.blue, hat: 'none' };
const CARD = { cols: PAL.red, hat: 'none' };
const STORE = { cols: PAL.purple, hat: 'none' };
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
function drawTV(ctx, x, y, s, old = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -110, 340, 210, 16); fillStroke(ctx, old ? '#5a5e63' : '#221c22', 10);
  ctx.save(); rrect(ctx, -148, -88, 296, 166, 10); ctx.clip();
  ctx.fillStyle = old ? '#9aa5ad' : '#3fa35b'; ctx.fillRect(-148, -88, 296, 166);
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 0, 92, 52, 0, 0, TAU); ctx.stroke();
  line(ctx, 0, -52, 0, 52, 4, 'rgba(255,255,255,.7)'); line(ctx, -92, 0, 92, 0, 4, 'rgba(255,255,255,.7)');
  if (old > 0) { ctx.globalAlpha = old * .8; ctx.fillStyle = '#c9c9c9'; ctx.beginPath(); ctx.ellipse(-60, -50, 80, 34, -.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(70, 30, 66, 28, .3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
  ctx.fillStyle = '#221c22'; ctx.fillRect(-60, 100, 120, 20);
  ctx.beginPath(); ctx.moveTo(-90, 145); ctx.lineTo(0, 118); ctx.lineTo(90, 145); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawCard(ctx, x, y, w, h, label, at, lt, col = '#221c22') {
  const k = kf(lt, [[at, 0], [at + .2, 1, backOut]]);
  if (k <= 0) return 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.03);
  rrect(ctx, -w / 2, -h / 2, w, h, 14); fillStroke(ctx, '#fbf8f2', 7);
  text(ctx, label, 0, 5, 38, col, null, 0, 'Poppins', 700);
  ctx.restore();
  return k;
}
function popText(ctx, str, x, y, size, at, lt, fill = '#fff') {
  const k = kf(lt, [[at, 0], [at + .18, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  text(ctx, str, 0, 0, size, fill, INK, size / 8, 'Poppins', 700);
  ctx.restore();
}
const cardInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1]); c.rotate(-.2);
    rrect(c, -.16, -.1, .32, .2, .02); fillStroke(c, '#2f63c9', .012);
    ctx.fillStyle = '#f2c94c'; c.fillStyle = '#f2c94c'; c.fillRect(-.13, -.06, .26, .035);
    c.restore();
  }
};

const SHOTS = [];
// S1 — same TV (0–5.41)
SHOTS.push({ start: 0, end: 5.41, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawTV(ctx, 540, 1180, 1.5);
  drawStick(ctx, C(CASH, { x: 230, y: 1585, s: 470, face: { eyes: 'normal', mouth: 'smile', look: [.9, -.3] } }));
  drawStick(ctx, C(CARD, { x: 860, y: 1585, s: 470, face: { eyes: 'normal', mouth: 'smile', look: [-.9, -.3] } }));
  popText(ctx, 'SAME TV', 540, 450, 100, .15, lt, '#ffe14d');
  popText(ctx, 'SAME COUCH · SAME SEASON', 540, 560, 52, 2.4, lt, '#fff');
} });
// S2 — cash done / card easy (5.41–8.78)
SHOTS.push({ start: 5.41, end: 8.78, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(CASH, { x: 280, y: 1585, s: 490, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.35, -.15], R: [2.4, -.4] } }));
  const dk = kf(lt, [[.4, 0], [.65, 1, backOut]]);
  if (dk > 0) { ctx.save(); ctx.translate(280, 1150); ctx.scale(dk, dk); ctx.rotate(-.15); rrect(ctx, -130, -48, 260, 96, 14); fillStroke(ctx, '#2f9a4a', 8); text(ctx, 'DONE!', 0, 5, 58, '#2f9a4a', null, 0, 'Poppins', 700); ctx.restore(); }
  divider(ctx);
  drawStick(ctx, C(CARD, { x: 810, y: 1585, s: 490, arms: { L: [.9, -2.2], R: [1.5, -.8] }, prop: cardInHand,
    face: { eyes: 'normal', mouth: 'smirk', look: [-.6, -.3] } }));
  popText(ctx, 'MINIMUM ONLY. EASY.', 540, 450, 64, 1.6, lt, '#ffe14d');
} });
// S3 — painless month one, statements shrink (8.78–15.04)
SHOTS.push({ start: 8.78, end: 15.04, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(CARD, { x: 320, y: 1585, s: 500, face: { eyes: 'happy', mouth: 'grin', look: [.6, -.2] }, arms: POSE.hips.arms }));
  // statement stack, papers shrinking
  for (let i = 0; i < 3; i++) {
    const at = .5 + i * 1.9, sc = 1 - i * .18;
    const k = kf(lt, [[at, 0], [at + .3, 1, backOut]]);
    if (k > 0) { ctx.save(); ctx.translate(700, 1080 + i * 150); ctx.scale(k * sc, k * sc); ctx.rotate((i - 1) * .06); rrect(ctx, -170, -95, 340, 190, 12); fillStroke(ctx, '#fbf8f2', 7); text(ctx, 'STATEMENT', 0, -30, 42, '#221c22', null, 0, 'Poppins', 700); text(ctx, '$' + [899, 840, 790][i], 0, 30, 48, '#e0392f', null, 0, 'Poppins', 700); ctx.restore(); }
  }
  popText(ctx, 'FEELS PAINLESS', 540, 450, 76, .3, lt, '#ffe14d');
} });
// S4 — month 12: balance barely moved; interest eats payment (15.04–21.84)
SHOTS.push({ start: 15.04, end: 21.84, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // balance bar: barely shrinks
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(150, 760, 780, 120); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(150, 760, 780, 120);
  const bw = lerp(740, 690, clamp(lt / 5));
  ctx.fillStyle = '#e0392f'; ctx.fillRect(150, 760, bw, 120);
  text(ctx, 'BALANCE', 540, 740, 52, '#221c22', null, 0, 'Poppins', 700);
  // payment pie: interest red slice grows eating the payment
  const ix = 300, iy = 1180, ir = 150;
  circle(ctx, ix, iy, ir); fillStroke(ctx, '#2f9a4a', 7);
  const grow = lerp(.25, .8, easeOut(clamp((lt - 2.2) / 3)));
  ctx.beginPath(); ctx.moveTo(ix, iy); ctx.arc(ix, iy, ir, -Math.PI / 2, -Math.PI / 2 + grow * TAU); ctx.closePath(); ctx.fillStyle = '#e0392f'; ctx.fill();
  text(ctx, 'INTEREST', ix, iy + ir + 58, 48, '#e0392f', INK, 7, 'Poppins', 700);
  text(ctx, 'PAYMENT', ix + 320, iy + 20, 48, '#2f9a4a', INK, 7, 'Poppins', 700);
  drawStick(ctx, C(CARD, { x: 800, y: 1595, s: 470, face: { eyes: 'normal', mouth: 'frown', look: [-.8, -.3] } }));
  popText(ctx, 'BARELY MOVED', 540, 470, 76, .2, lt, '#e0392f');
} });
// S5 — store loved it; TV aged, bill didn't (21.84–28.39)
SHOTS.push({ start: 21.84, end: 28.39, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(STORE, { x: 250, y: 1585, s: 500, bob: Math.abs(Math.sin(t * 4)) * .012,
    arms: { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: 'happy', mouth: 'grin', look: [.7, -.2] } }));
  popText(ctx, 'STORE LOVED IT', 260, 460, 60, .2, lt, '#e0392f');
  divider(ctx);
  drawTV(ctx, 760, 1250, 1.2, clamp((lt - 2) / 2));
  // bill stack unchanged height right side
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#fbf8f2'; ctx.fillRect(840, 1420 - i * 34, 170, 30); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(840, 1420 - i * 34, 170, 30); }
  text(ctx, 'STILL OWED', 925, 1520, 40, '#221c22', INK, 6, 'Poppins', 700);
} });
// S6 — debt outlived the TV; minimum is the trap (28.39–34.79)
SHOTS.push({ start: 28.39, end: 34.79, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // cash friend: TV under cloth (forgotten), relaxed
  ctx.fillStyle = '#b8a888'; ctx.fillRect(640, 1180, 330, 240); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(640, 1180, 330, 240);
  text(ctx, 'FORGOTTEN TV', 805, 1310, 44, '#221c22', null, 0, 'Poppins', 700);
  drawStick(ctx, C(CASH, { x: 810, y: 1600, s: 470, arms: POSE.hips.arms, face: { eyes: 'happy', mouth: 'smile' } }));
  divider(ctx, 480);
  // card man: tall debt stack
  for (let i = 0; i < 7; i++) { ctx.fillStyle = '#fbf8f2'; ctx.fillRect(150, 1420 - i * 36, 200, 32); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(150, 1420 - i * 36, 200, 32); }
  drawStick(ctx, C(CARD, { x: 250, y: 1610, s: 470, headTilt: .18, face: { eyes: 'half', mouth: 'frown', look: [.4, -.3] } }));
  popText(ctx, 'DEBT OUTLIVED THE TV', 540, 450, 60, .3, lt, '#e0392f');
  popText(ctx, 'MINIMUM = TRAP', 540, 550, 72, 3.2, lt, '#ffe14d');
} });
// S7 — finale (34.79–37.0)
SHOTS.push({ start: 34.79, end: 37.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawTV(ctx, 540, 1330, 1.1);
  drawStick(ctx, C(CASH, { x: 250, y: 1600, s: 480, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(CARD, { x: 830, y: 1600, s: 480, bob: Math.sin(t * 4 + 1) * .01, arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'CASH OR CARD —', 540, 420, 70, .08, lt, '#ffe14d');
  popText(ctx, 'WHICH ARE YOU?', 540, 505, 70, .55, lt, '#ffe14d');
} });
