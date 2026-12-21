// ---------- characters ----------
const BANKER = { cols: PAL.red, hat: 'none' };
const ALICE = { cols: PAL.blue, hat: 'none' };
const BOB = { cols: PAL.green, hat: 'none' };
const CAROL = { cols: PAL.purple, hat: 'none' };
const DAVE = { cols: PAL.yellow, hat: 'none' };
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
function drawCoin(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#f2c94c', 5);
  circle(ctx, x, y, r * .62); ctx.strokeStyle = 'rgba(146,104,10,.65)'; ctx.lineWidth = 4; ctx.stroke();
}
function drawBank(ctx, x, yBase, w, h, label = 'BANK') {
  ctx.save(); ctx.translate(x, yBase);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(-w / 2, -h, w, h); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(-w / 2, -h, w, h);
  ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.moveTo(-w / 2 - 24, -h); ctx.lineTo(0, -h - 95); ctx.lineTo(w / 2 + 24, -h); ctx.closePath(); ctx.fill(); ctx.stroke();
  text(ctx, label, 0, -h + 52, 52, '#4a2614', null, 0, 'Poppins', 700);
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-52, -h + 110, 104, h - 110); ctx.strokeRect(-52, -h + 110, 104, h - 110);
  ctx.fillStyle = '#f2c94c'; circle(ctx, 34, -h + 250, 11); ctx.fill();
  for (const px of [-w / 2 + 34, w / 2 - 34]) { ctx.fillStyle = '#d9d2bd'; ctx.fillRect(px - 17, -h + 105, 34, h - 105); ctx.strokeRect(px - 17, -h + 105, 34, h - 105); }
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

const SHOTS = [];
// S1 — ten people, $100 each (0–3.33)
SHOTS.push({ start: 0, end: 3.33, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBank(ctx, 800, 1500, 420, 560);
  const folks = [[ALICE, 170], [BOB, 330], [CAROL, 490]];
  folks.forEach(([ch, x], i) => {
    drawStick(ctx, C(ch, { x, y: 1570, s: 460, bob: Math.sin(t * 3 + i) * .01, face: { eyes: 'normal', mouth: 'smile', look: [.8, -.2] }, arms: { L: [.35, -.15], R: [1.5, -.8] } }));
    const cp = ((lt + i * .35) % 1.1) / 1.1;
    if (cp < .8) drawCoin(ctx, x + 130 * cp + 60, 1180 + cp * 150, 24);
  });
  popText(ctx, '10 × $100', 380, 450, 110, .15, lt, '#ffe14d');
} });
// S2 — bank lent it out (3.33–9.45)
SHOTS.push({ start: 3.33, end: 9.45, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBank(ctx, 270, 1500, 400, 540);
  drawStick(ctx, C(BANKER, { x: 270, y: 1575, s: 480, face: { eyes: 'normal', mouth: 'grin', look: [.8, -.2] }, arms: { L: [.9, -2.2], R: [2.2, -.5] } }));
  popCard(ctx, 640, 640, 280, 105, 'SHOP LOAN', .4, lt);
  popCard(ctx, 640, 790, 280, 105, 'CAR LOAN', 1.4, lt);
  popCard(ctx, 640, 940, 320, 105, 'DREAM LOAN', 2.4, lt);
  for (let i = 0; i < 3; i++) { const cp = ((lt - .5 - i * 1.0) % 1.2) / 1.2; if (lt > .5 + i + .2 && cp > 0 && cp < .8) drawCoin(ctx, 470 + cp * 120, 900 + i * 150 - cp * 120, 22); }
  popText(ctx, 'LENT OUT $900', 660, 450, 76, .2, lt, '#2f9a4a');
} });
// S3 — on paper $1000, in vault $100 (9.45–13.85)
SHOTS.push({ start: 9.45, end: 13.85, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // vault door
  ctx.fillStyle = '#6a6e73'; ctx.fillRect(290, 700, 500, 680); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(290, 700, 500, 680);
  circle(ctx, 540, 1040, 150); ctx.strokeStyle = '#221c22'; ctx.lineWidth = 12; ctx.stroke();
  circle(ctx, 540, 1040, 34); fillStroke(ctx, '#f2c94c', 7);
  const open = kf(lt, [[2.2, 0], [3.1, 1, easeInOut]]);
  ctx.fillStyle = '#3a3d40'; ctx.fillRect(540, 730 + open * 620, 220, 620 * (1 - open) + 30);
  if (open > .3) { ctx.save(); ctx.globalAlpha = open; drawCoin(ctx, 640, 1250, 34); drawCoin(ctx, 700, 1310, 30); drawCoin(ctx, 590, 1320, 28); ctx.restore(); }
  popText(ctx, 'ON PAPER: $1000', 540, 450, 76, .2, lt, '#fff');
  popText(ctx, 'IN VAULT: $100', 540, 560, 76, 2.3, lt, '#e0392f');
} });
// S4 — rumour + growing line (13.85–19.12)
SHOTS.push({ start: 13.85, end: 19.12, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBank(ctx, 880, 1500, 400, 540);
  drawStick(ctx, C(ALICE, { x: 180, y: 1575, s: 440, lean: .12, face: { eyes: 'wide', mouth: 'o', look: [1, 0] }, arms: { L: [.9, -2.2], R: [.9, -2.2] } }));
  drawStick(ctx, C(BOB, { x: 380, y: 1575, s: 440, lean: .1, face: { eyes: 'wide', mouth: 'o', look: [.6, 0] }, arms: { L: [.9, -2.2], R: [.9, -2.2] } }));
  drawStick(ctx, C(CAROL, { x: 570, y: 1575, s: 440, face: { eyes: 'normal', mouth: 'frown', look: [-.8, 0] } }));
  const k = kf(lt, [[1.2, 0], [1.5, 1, backOut]]);
  if (k > 0) { ctx.save(); ctx.translate(300, 1080); ctx.scale(k, k); ctx.rotate(-.08); rrect(ctx, -190, -58, 380, 116, 18); fillStroke(ctx, '#fbf8f2', 7); text(ctx, 'BANK RUN?!', 0, 5, 54, '#e0392f', null, 0, 'Poppins', 700); ctx.restore(); }
  popText(ctx, 'A RUMOUR...', 540, 450, 84, .2, lt, '#e0392f');
} });
// S5 — crowd shouts at the doors (19.12–24.59)
SHOTS.push({ start: 19.12, end: 24.59, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBank(ctx, 540, 1500, 460, 580);
  const crowd = [[ALICE, 150], [BOB, 330], [CAROL, 720], [DAVE, 905]];
  crowd.forEach(([ch, x], i) => {
    drawStick(ctx, C(ch, { x, y: 1585, s: 470, bob: Math.abs(Math.sin(t * 6 + i * 1.7)) * .015,
      arms: { L: [2.5, .3], R: [2.5, .3] }, face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, look: [x < 540 ? 1 : -1, -.2] } }));
    if (i % 2 === 0) { ctx.save(); ctx.translate(x, 1030 + (i % 3) * 14); ctx.rotate((i - 1) * .09); rrect(ctx, -105, -42, 210, 84, 10); fillStroke(ctx, '#fbf8f2', 6); text(ctx, 'OUR MONEY!', 0, 4, 38, '#e0392f', null, 0, 'Poppins', 700); ctx.restore(); }
  });
  drawStick(ctx, C(BANKER, { x: 540, y: 1590, s: 460, face: { eyes: 'wide', mouth: 'frown', browAng: -.35 }, arms: { L: [1.2, -.5], R: [1.2, -.5] } }));
} });
// S6 — doors shut (24.59–28.99)
SHOTS.push({ start: 24.59, end: 28.99, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBank(ctx, 540, 1500, 460, 580);
  const shut = kf(lt, [[.4, 0], [1.4, 1, easeIn]]);
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(488, 1070, 104, 430 * shut + 8); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(488, 1070, 104, 430 * shut + 8);
  const k = kf(lt, [[1.5, 0], [1.8, 1, backOut]]);
  if (k > 0) { ctx.save(); ctx.translate(540, 1240); ctx.scale(k, k); ctx.rotate(-.05); rrect(ctx, -150, -52, 300, 104, 14); fillStroke(ctx, '#e0392f', 8); text(ctx, 'CLOSED', 0, 5, 58, '#fff', null, 0, 'Poppins', 700); ctx.restore(); }
  drawStick(ctx, C(ALICE, { x: 240, y: 1585, s: 470, headTilt: .2, face: { eyes: 'half', mouth: 'frown', look: [.9, -.2] } }));
  drawStick(ctx, C(BOB, { x: 850, y: 1585, s: 470, headTilt: .2, face: { eyes: 'half', mouth: 'frown', look: [-.9, -.2] } }));
  popText(ctx, 'DOORS SHUT', 540, 450, 84, .2, lt, '#e0392f');
} });
// S7 — trust vs cash balance (28.99–30.76)
SHOTS.push({ start: 28.99, end: 30.76, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const tilt = lerp(-.22, .1, easeOut(clamp(lt / 1.2)));
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(tilt);
  line(ctx, -380, 0, 380, 0, 12, INK);
  line(ctx, -380, 0, -380, 90, 6, INK); line(ctx, 380, 0, 380, 90, 6, INK);
  ctx.fillStyle = '#2f63c9'; ctx.fillRect(-460, 90, 160, 110); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-460, 90, 160, 110);
  text(ctx, 'TRUST', -380, 158, 46, '#fff', INK, 7, 'Poppins', 700);
  ctx.fillStyle = '#79c25f'; ctx.fillRect(300, 90, 160, 110); ctx.strokeRect(300, 90, 160, 110);
  text(ctx, 'CASH', 380, 158, 46, '#1d4d16', null, 0, 'Poppins', 700);
  ctx.restore();
  line(ctx, 540, 1000, 540, 1420, 14, INK);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(450, 1420, 180, 34); ctx.strokeRect(450, 1420, 180, 34);
  popText(ctx, 'IT STORES TRUST', 540, 450, 80, .15, lt, '#ffe14d');
} });
// S8 — first or last in line? (30.76–33.0)
SHOTS.push({ start: 30.76, end: 33.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(ALICE, { x: 300, y: 1585, s: 510, lean: .18, bob: Math.abs(Math.sin(t * 7)) * .02,
    arms: { L: [2.5, .3], R: [2.5, .3] }, face: { eyes: 'wide', mouth: 'teeth', look: [1, -.2] } }));
  drawStick(ctx, C(BOB, { x: 780, y: 1585, s: 510, headTilt: .18, face: { eyes: 'half', mouth: 'frown', look: [-.5, .3] } }));
  popText(ctx, 'FIRST IN LINE', 300, 450, 62, .1, lt, '#e0392f');
  popText(ctx, '...OR LAST?', 780, 450, 62, .7, lt, '#221c22');
} });
