// ---------- characters ----------
const ANA = { cols: PAL.red, hat: 'none' };
const BEN = { cols: PAL.blue, hat: 'none' };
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
function drawSnowball(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#f4faff', 6);
  ctx.strokeStyle = 'rgba(140,180,210,.8)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x - r * .3, y + r * .2, r * .45, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + r * .35, y - r * .25, r * .3, 0, TAU); ctx.stroke();
}
function drawJar(ctx, x, yBase, s, fillP) {
  ctx.save(); ctx.translate(x, yBase); ctx.scale(s, s);
  const w = 150, h = 215;
  rrect(ctx, -w, -h, w * 2, h, 26); ctx.fillStyle = 'rgba(220,245,255,.45)'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); rrect(ctx, -w, -h, w * 2, h, 26); ctx.clip();
  ctx.fillStyle = '#e8b73a'; ctx.fillRect(-w, -h * fillP, w * 2, h * fillP);
  ctx.restore();
  rrect(ctx, -w * .62, -h - 26, w * 1.24, 30, 10); fillStroke(ctx, '#c0392f', 6);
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

const SHOTS = [];
// S1 — same $200/mo, different start ages (0–6.39)
SHOTS.push({ start: 0, end: 6.39, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(ANA, { x: 300, y: 1575, s: 500, arms: { L: [.35, -.15], R: [1.6, -.8] }, face: { eyes: 'normal', mouth: 'smile', look: [.6, -.2] } }));
  drawStick(ctx, C(BEN, { x: 800, y: 1575, s: 500, arms: { L: [.35, -.15], R: [1.6, -.8] }, face: { eyes: 'normal', mouth: 'smile', look: [-.6, -.2] } }));
  drawJar(ctx, 300, 1690, .72, .3); drawJar(ctx, 800, 1690, .72, .3);
  if (lt > 1.2) { const cp = ((lt - 1.2) % 1.1) / 1.1; if (cp < .8) { drawCoin(ctx, 380 + cp * 40, 1380 + cp * 120, 22); drawCoin(ctx, 880 + cp * 40, 1380 + cp * 120, 22); } }
  popCard(ctx, 300, 640, 240, 100, 'START: 25', 1.2, lt);
  popCard(ctx, 800, 640, 240, 100, 'START: 35', 3.2, lt);
  popText(ctx, 'SAME $200 / MONTH', 540, 450, 72, .15, lt, '#ffe14d');
} });
// S2 — same job, nothing fancy (6.39–12.42)
SHOTS.push({ start: 6.39, end: 12.42, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // workbenches
  for (const bx of [300, 790]) { ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 140, 1440, 280, 24); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(bx - 140, 1440, 280, 24); ctx.fillRect(bx - 120, 1464, 22, 110); ctx.fillRect(bx + 98, 1464, 22, 110); }
  drawStick(ctx, C(ANA, { x: 300, y: 1560, s: 490, lean: .12, face: { eyes: 'normal', mouth: 'smile', look: [.3, .3] },
    arms: { L: [1.3, -.6], R: [1.3, -.6] } }));
  drawStick(ctx, C(BEN, { x: 790, y: 1560, s: 490, lean: .12, face: { eyes: 'normal', mouth: 'smile', look: [.3, .3] },
    arms: { L: [1.3, -.6], R: [1.3, -.6] } }));
  const mo = 1 + Math.floor(lt / .45) % 12;
  popText(ctx, 'MONTH PASSING... ' + mo, 540, 460, 64, .2, lt, '#ffe14d');
  popText(ctx, 'JUST MONTHLY.', 540, 560, 56, 3.4, lt, '#fff');
} });
// S3 — snowballs roll: 40 years vs 30 (12.42–19.20)
SHOTS.push({ start: 12.42, end: 19.2, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // hill slope
  ctx.fillStyle = '#eef6fb'; ctx.beginPath();
  ctx.moveTo(-200, 1250); ctx.quadraticCurveTo(540, 1420, 1300, 1680); ctx.lineTo(1300, 2400); ctx.lineTo(-200, 2400); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,170,210,.7)'; ctx.lineWidth = 6; ctx.stroke();
  const pA = clamp(lt / 5.5), pB = clamp((lt - .8) / 5.5);
  const ax = lerp(180, 820, easeOut(pA)), ay = lerp(1330, 1565, easeOut(pA));
  const bx = lerp(180, 600, easeOut(pB)), by = lerp(1330, 1510, easeOut(pB));
  drawSnowball(ctx, bx, by, lerp(40, 95, pB));
  drawSnowball(ctx, ax, ay, lerp(40, 150, pA));
  text(ctx, 'ANA · 40 YRS', ax, ay - lerp(40, 150, pA) - 34, 52, '#2f63c9', INK, 8, 'Poppins', 700);
  text(ctx, 'BEN · 30 YRS', bx, by - lerp(40, 95, pB) - 30, 46, '#e0392f', INK, 8, 'Poppins', 700);
  for (let i = 0; i < 3; i++) { line(ctx, ax - 190 - i * 40, ay - 30 + i * 26, ax - 120 - i * 40, ay - 18 + i * 26, 7, 'rgba(160,200,230,.8)'); }
} });
// S4 — at 65: boulder vs still-growing (19.20–26.59)
SHOTS.push({ start: 19.2, end: 26.59, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  ctx.fillStyle = '#eef6fb'; ctx.fillRect(-700, 1520, 2500, 900);
  line(ctx, -700, 1520, 1800, 1520, 6, 'rgba(120,170,210,.8)');
  drawSnowball(ctx, 300, 1360, 165);
  // flag 65 on boulder
  line(ctx, 300, 1195, 300, 1060, 8, INK); path(ctx, [[300, 1060], [400, 1085], [300, 1115]]); fillStroke(ctx, '#e0392f', 5);
  text(ctx, '65', 335, 1092, 40, '#fff', null, 0, 'Poppins', 700);
  const growB = .55 + clamp((lt - 2) / 4) * .45;
  drawSnowball(ctx, 760, 1430, 105 * growB + 30);
  drawStick(ctx, C(ANA, { x: 300, y: 1730, s: 430, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(BEN, { x: 760, y: 1730, s: 430, face: { eyes: 'normal', mouth: 'smile' } }));
  popText(ctx, 'STARTED SOONER', 350, 450, 66, .3, lt, '#2f63c9');
  popText(ctx, 'STILL GROWING', 780, 450, 60, 3.4, lt, '#e0392f');
} });
// S5 — time did the lifting (26.59–29.94)
SHOTS.push({ start: 26.59, end: 29.94, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // balance: TIME side sinks lower
  const tilt = lerp(0, .14, easeOut(clamp(lt / 1.8)));
  ctx.save(); ctx.translate(540, 1010); ctx.rotate(tilt);
  line(ctx, -380, 0, 380, 0, 12, INK);
  line(ctx, -380, 0, -380, 80, 6, INK); line(ctx, 380, 0, 380, 80, 6, INK);
  ctx.fillStyle = '#f2c94c'; ctx.fillRect(-455, 80, 150, 100); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-455, 80, 150, 100);
  text(ctx, '$200', -380, 140, 46, '#221c22', null, 0, 'Poppins', 700);
  circle(ctx, 380, 130, 62); fillStroke(ctx, '#fbf8f2', 7);
  text(ctx, 'TIME', 380, 140, 40, '#221c22', null, 0, 'Poppins', 700);
  ctx.restore();
  line(ctx, 540, 1010, 540, 1430, 14, INK);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(450, 1430, 180, 34); ctx.strokeRect(450, 1430, 180, 34);
  text(ctx, 'EXAMPLE · NOT A PROMISE', 540, 1550, 44, '#221c22', null, 0, 'Poppins', 700);
  popText(ctx, 'TIME LIFTED IT', 540, 460, 80, .2, lt, '#ffe14d');
} });
// S6 — finale (29.94–31.8)
SHOTS.push({ start: 29.94, end: 31.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.6, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawSnowball(ctx, 320, 1450, 120);
  drawSnowball(ctx, 790, 1500, 70);
  drawStick(ctx, C(ANA, { x: 320, y: 1630, s: 460, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(BEN, { x: 790, y: 1630, s: 460, bob: Math.sin(t * 4 + 1) * .01, arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'HOW BIG IS YOUR', 540, 420, 68, .08, lt, '#ffe14d');
  popText(ctx, 'SNOWBALL?', 540, 505, 68, .5, lt, '#ffe14d');
} });
