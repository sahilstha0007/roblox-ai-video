// ---------- characters ----------
const POOR = { cols: PAL.red, hat: 'none' };
const RICH = { cols: PAL.blue, hat: 'none' };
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
function drawBoot(ctx, x, y, s, col, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  // shaft
  rrect(ctx, -34, -150, 68, 150, 14); fillStroke(ctx, col, 8);
  // foot
  rrect(ctx, -34, -42, 150, 42, 16); fillStroke(ctx, col, 8);
  // sole
  ctx.fillStyle = '#221c22'; ctx.fillRect(-38, -10, 158, 12);
  // toe cap shine
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(72, -26, 30, 10, 0, 0, TAU); ctx.fill();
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
const bootInHand = (col) => (c, k, h) => {
  if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.scale(.0016, .0016); c.translate(0, 60); rrect(c, -34, -150, 68, 150, 14); fillStroke(c, col, 9); rrect(c, -34, -42, 150, 42, 16); fillStroke(c, col, 9); c.fillStyle = '#221c22'; c.fillRect(-38, -10, 158, 12); c.restore(); }
};

const SHOTS = [];
// S1 — same boots, 3x price (0–4.65)
SHOTS.push({ start: 0, end: 4.65, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBoot(ctx, 540, 1420, 1.5, '#8a5a34');
  drawStick(ctx, C(POOR, { x: 250, y: 1575, s: 500, face: { eyes: 'normal', mouth: 'frown', look: [.9, .2] } }));
  drawStick(ctx, C(RICH, { x: 830, y: 1575, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [-.9, .2] } }));
  popCard(ctx, 250, 640, 240, 100, '$300', .9, lt, '#e0392f');
  popCard(ctx, 830, 640, 240, 100, '$100', 1.6, lt, '#2f9a4a');
  popText(ctx, 'SAME BOOTS', 540, 430, 92, .2, lt, '#ffe14d');
} });
// S2 — the cheap pair (4.65–6.57)
SHOTS.push({ start: 4.65, end: 6.57, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawBoot(ctx, 540, 1440, 1.7, '#b8733a');
  drawStick(ctx, C(POOR, { x: 540, y: 1595, s: 460, arms: { L: [1.2, -.5], R: [1.2, -.5] }, face: { eyes: 'wide', mouth: 'grin', look: [0, -.3] } }));
  popCard(ctx, 540, 560, 300, 110, 'ONLY $30!', .2, lt, '#2f9a4a');
} });
// S3 — leaks every spring, freezes every winter (6.57–10.39)
SHOTS.push({ start: 6.57, end: 10.39, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // puddle
  ellipse(ctx, 540, 1620, 340, 44); ctx.fillStyle = '#7fb6d9'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  drawBoot(ctx, 470, 1560, 1.35, '#8a5a34');
  // drips from the sole
  for (let i = 0; i < 3; i++) { const dp = ((lt * 1.4 + i * .33) % 1); circle(ctx, 470 - 40 + i * 55, 1560 + dp * 55, 7 - dp * 3); ctx.fillStyle = '#4aaeea'; ctx.fill(); }
  drawStick(ctx, C(POOR, { x: 820, y: 1575, s: 490, headTilt: .15, face: { eyes: 'half', mouth: 'frown', look: [-.6, .4] } }));
  // blue frozen socks accent: small snowflakes
  for (let i = 0; i < 3; i++) star5(ctx, 760 + i * 90, 1150 + i * 40, 26, t * 2, '#bfe6f8');
  popText(ctx, 'LEAKS. FREEZES.', 540, 450, 80, .3, lt, '#2f63c9');
} });
// S4 — $300 of yearly boots vs one $100 pair (10.39–17.13)
SHOTS.push({ start: 10.39, end: 17.13, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // left: yearly boots accumulate
  for (let i = 0; i < 5; i++) {
    const k = kf(lt, [[.3 + i * 1.05, 0], [.5 + i * 1.05, 1, backOut]]);
    if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); drawBoot(ctx, 150 + (i % 2) * 150, 1560 - Math.floor(i / 2) * 120, .62, '#b8733a'); ctx.restore(); }
  }
  drawStick(ctx, C(POOR, { x: 270, y: 1600, s: 440, face: { eyes: 'half', mouth: 'frown', look: [.8, .2] } }));
  popCard(ctx, 270, 610, 280, 100, '10 × $30 = $300', 5.2, lt, '#e0392f');
  divider(ctx);
  // right: one good boot, whole decade
  drawBoot(ctx, 810, 1500, 1.55, '#5a3a22');
  sparkle(ctx, 880, 1180, 52, .8);
  drawStick(ctx, C(RICH, { x: 810, y: 1600, s: 440, face: { eyes: 'normal', mouth: 'smile', look: [-.3, -.2] } }));
  popCard(ctx, 810, 610, 280, 100, '1 × $100 = $100', 1.2, lt, '#2f9a4a');
} });
// S5 — same rain, same street (17.13–22.15)
SHOTS.push({ start: 17.13, end: 22.15, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  for (let i = 0; i < 9; i++) { const rx = 120 + i * 120 + (t * 60 % 40); line(ctx, rx, 1080, rx - 26, 1240, 6, 'rgba(74,174,234,.75)'); }
  ellipse(ctx, 300, 1625, 200, 30); ctx.fillStyle = '#7fb6d9'; ctx.fill();
  ellipse(ctx, 790, 1625, 200, 30); ctx.fillStyle = '#7fb6d9'; ctx.fill();
  const bob1 = Math.abs(Math.sin(t * 6)) * 10, bob2 = Math.abs(Math.sin(t * 6 + 1)) * 10;
  drawStick(ctx, C(POOR, { x: 300, y: 1585 - bob1, s: 500, face: { eyes: 'normal', mouth: 'frown', look: [.4, .3] } }));
  drawStick(ctx, C(RICH, { x: 790, y: 1585 - bob2, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [-.4, .3] } }));
  popText(ctx, 'SAME RAIN · SAME STREET', 540, 450, 64, .2, lt, '#ffe14d');
} });
// S6 — afford to wait vs trapped (22.15–27.28)
SHOTS.push({ start: 22.15, end: 27.28, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // left (poor side is left in S4; keep consistent: trapped pile left)
  for (let i = 0; i < 3; i++) drawBoot(ctx, 170 + i * 110, 1580 - (i === 1 ? 55 : 0), .72, '#b8733a');
  drawStick(ctx, C(POOR, { x: 270, y: 1605, s: 440, headTilt: .18, face: { eyes: 'half', mouth: 'frown', browAng: -.3, look: [.6, .3] } }));
  divider(ctx);
  drawBoot(ctx, 810, 1510, 1.5, '#5a3a22');
  sparkle(ctx, 890, 1200, 55, .85);
  drawCoin(ctx, 700, 1180 + Math.sin(t * 3) * 10, 26);
  drawStick(ctx, C(RICH, { x: 810, y: 1605, s: 440, face: { eyes: 'happy', mouth: 'grin' } }));
  popText(ctx, 'HE COULD WAIT', 810, 460, 64, .3, lt, '#2f9a4a');
  popText(ctx, 'HE COULD NOT', 270, 460, 64, 1.6, lt, '#e0392f');
} });
// S7 — the boots theory (27.28–31.90)
SHOTS.push({ start: 27.28, end: 31.90, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(290, 560, 500, 340); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(290, 560, 500, 340);
  text(ctx, 'THE BOOTS', 540, 680, 72, '#4a2614', null, 0, 'Poppins', 700);
  text(ctx, 'THEORY', 540, 770, 72, '#4a2614', null, 0, 'Poppins', 700);
  line(ctx, 380, 820, 700, 820, 6, '#4a2614');
  text(ctx, '“SAM VIMES”', 540, 880, 44, '#8a5a34', null, 0, 'Poppins', 700);
  drawBoot(ctx, 300, 1500, 1.1, '#8a5a34');
  drawBoot(ctx, 790, 1500, 1.35, '#5a3a22');
  popText(ctx, 'BEING POOR IS EXPENSIVE', 540, 450, 62, .9, lt, '#e0392f');
} });
// S8 — finale (31.90–34.0)
SHOTS.push({ start: 31.90, end: 34.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.8, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(POOR, { x: 340, y: 1560, s: 530, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(RICH, { x: 740, y: 1560, s: 530, bob: Math.sin(t * 4 + 1) * .01, arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'WHAT ARE YOUR $30 BOOTS?', 540, 420, 60, .08, lt, '#ffe14d');
} });
