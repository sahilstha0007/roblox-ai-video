// ---------- characters ----------
const WRITER = { cols: PAL.blue, hat: 'none' };
const NEIGHBOUR = { cols: PAL.red, hat: 'none' };
const SHOPKEEP = { cols: PAL.purple, hat: 'none' };
const NEXTSHOP = { cols: PAL.green, hat: 'none' };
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
function drawNapkin(ctx, x, y, w, h, label, rot = -.06) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 12); fillStroke(ctx, '#fbf8f2', 8);
  text(ctx, label, 0, 6, h * .34, '#221c22', null, 0, 'Poppins', 700);
  ctx.restore();
}
function drawCoconut(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#6b4a2f', 6);
  circle(ctx, x - r * .25, y - r * .3, r * .28); ctx.fillStyle = '#3a2618'; ctx.fill();
}
function popText(ctx, str, x, y, size, at, lt, fill = '#fff') {
  const k = kf(lt, [[at, 0], [at + .18, 1, backOut]]);
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  text(ctx, str, 0, 0, size, fill, INK, size / 8, 'Poppins', 700);
  ctx.restore();
}
const napkinInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1]); c.rotate(-.3);
    rrect(c, -.15, -.1, .3, .2, .02); fillStroke(c, '#fbf8f2', .012);
    text(c, 'IOU', 0, .015, .09, '#221c22', null, 0, 'Poppins', 700);
    c.restore();
  }
};

const SHOTS = [];
// S1 — money is a note: I owe you (0–4.70)
SHOTS.push({ start: 0, end: 4.7, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawNapkin(ctx, 540, 1020, 520, 300, 'I OWE YOU');
  line(ctx, 300, 1120, 780, 1120, 6, '#8fa5b0');
  drawStick(ctx, C(WRITER, { x: 300, y: 1585, s: 500, arms: { L: [.9, -2.2], R: [1.6, -.8] }, prop: napkinInHand,
    face: { eyes: 'normal', mouth: 'smile', look: [.7, -.3] } }));
  drawStick(ctx, C(NEIGHBOUR, { x: 800, y: 1585, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [-.7, -.3] } }));
  popText(ctx, 'MONEY = A NOTE', 540, 450, 80, .2, lt, '#ffe14d');
} });
// S2 — island coconuts (4.70–8.29)
SHOTS.push({ start: 4.7, end: 8.29, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // sand pile + coconuts
  ellipse(ctx, 540, 1560, 380, 70); ctx.fillStyle = '#e8d9a0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  drawCoconut(ctx, 430, 1490, 46); drawCoconut(ctx, 540, 1460, 52); drawCoconut(ctx, 650, 1490, 46); drawCoconut(ctx, 490, 1420, 40);
  const dig = lt < 2.2;
  drawStick(ctx, C(WRITER, { x: 540, y: 1585, s: 500, lean: dig ? .3 + Math.sin(t * 7) * .06 : .1,
    arms: dig ? { L: [1.3, -.6], R: [1.3, -.6] } : POSE.handsUp.arms,
    face: dig ? { eyes: 'normal', mouth: 'teeth', look: [0, .5] } : { eyes: 'happy', mouth: 'grin' } }));
  popText(ctx, 'COCONUTS = MONEY', 540, 450, 76, .3, lt, '#ffe14d');
} });
// S3 — heavy! napkin IOUs pass hand to hand (8.29–16.24)
SHOTS.push({ start: 8.29, end: 16.24, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const cast = [[WRITER, 210], [NEIGHBOUR, 540], [SHOPKEEP, 870]];
  cast.forEach(([ch, x], i) => {
    drawStick(ctx, C(ch, { x, y: 1575, s: 480, face: { eyes: 'normal', mouth: 'smile', look: [i < 2 ? .8 : -.8, -.2] },
      arms: i === 2 ? { L: [.35, -.15], R: [1.6, -.8] } : POSE.idle.arms }));
  });
  // heavy coconut on left, napkin travels right
  drawCoconut(ctx, 210, 1180, 52);
  text(ctx, 'TOO HEAVY!', 210, 1080, 52, '#e0392f', INK, 8, 'Poppins', 700);
  const trav = clamp((lt - 1.2) / 4.5);
  const nx = lerp(300, 790, easeInOut(trav));
  drawNapkin(ctx, nx, 1220 - Math.sin(trav * Math.PI) * 70, 230, 140, 'IOU');
  line(ctx, 300, 1130, 790, 1130, 5, 'rgba(34,28,34,.4)');
  popText(ctx, 'LIGHTER. TRUSTED.', 540, 450, 72, .3, lt, '#ffe14d');
} });
// S4 — napkin -> coins -> notes -> screen number (16.24–22.01)
SHOTS.push({ start: 16.24, end: 22.01, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const stages = [
    () => drawNapkin(ctx, 230, 1180, 240, 150, 'IOU'),
    () => { for (let i = 0; i < 3; i++) { circle(ctx, 460 + (i % 2) * 70, 1130 + Math.floor(i / 2) * 90, 42); fillStroke(ctx, '#f2c94c', 7); } },
    () => { ctx.save(); ctx.translate(700, 1140); ctx.rotate(-.08); rrect(ctx, -110, -62, 220, 124, 12); fillStroke(ctx, '#79c25f', 8); text(ctx, '$', 0, 8, 64, '#1d4d16', null, 0, 'Poppins', 700); ctx.restore(); },
    () => { ctx.fillStyle = '#221c22'; ctx.fillRect(880, 1000, 150, 290); ctx.strokeRect(880, 1000, 150, 290); ctx.fillStyle = '#bfe6f8'; ctx.fillRect(896, 1024, 118, 220); ctx.fillStyle = '#2f9a4a'; ctx.fillRect(920, 1120, 70, 90); },
  ];
  stages.forEach((fn, i) => { const k = kf(lt, [[.2 + i * 1.1, 0], [.45 + i * 1.1, 1, backOut]]); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); fn(); ctx.restore(); } });
  for (let i = 0; i < 3; i++) { const ax = 330 + i * 215; line(ctx, ax, 1180, ax + 50, 1180, 8, INK); path(ctx, [[ax + 34, 1162], [ax + 58, 1180], [ax + 34, 1198]]); fillStroke(ctx, INK, 0); }
  text(ctx, 'A NUMBER ON A SCREEN', 540, 1450, 56, '#221c22', null, 0, 'Poppins', 700);
} });
// S5 — trust circle (22.01–28.77)
SHOTS.push({ start: 22.01, end: 28.77, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const ring = [[540, 1150, WRITER], [330, 1330, NEIGHBOUR], [750, 1330, SHOPKEEP], [540, 1540, NEXTSHOP]];
  ring.forEach(([x, y, ch], i) => {
    drawStick(ctx, C(ch, { x, y, s: 330, bob: Math.sin(t * 2.5 + i * 1.4) * .01,
      face: { eyes: 'normal', mouth: 'smile', look: [0, i === 3 ? -.8 : .3] } }));
  });
  // arms-in circle hint lines
  ctx.strokeStyle = 'rgba(34,28,34,.55)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(540, 1350, 235, 215, 0, 0, TAU); ctx.stroke();
  drawNapkin(ctx, 540, 1350, 260, 160, 'I OWE YOU', Math.sin(t * 1.5) * .05);
  sparkle(ctx, 540, 1180, 55, .8);
  popText(ctx, 'BELIEF = THE SYSTEM', 540, 450, 68, .3, lt, '#ffe14d');
} });
// S6 — until believing stops (28.77–33.07)
SHOTS.push({ start: 28.77, end: 33.07, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const crack = kf(lt, [[.8, 0], [2.2, 1, easeIn]]);
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(240, 1020, 600, 330); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(240, 1020, 600, 330);
  text(ctx, 'I OWE YOU', 540, 1130, 64, '#221c22', null, 0, 'Poppins', 700);
  // zigzag crack
  ctx.beginPath(); ctx.moveTo(540, creep(1020, crack)); const top = 1020, bot = 1350;
  let px = 540, py = top; ctx.moveTo(px, py);
  const segs = 6;
  for (let i = 1; i <= segs; i++) { px = 540 + (i % 2 ? -38 : 38) * crack; py = top + (bot - top) * (i / segs) * crack; ctx.lineTo(px, py); }
  ctx.strokeStyle = '#e0392f'; ctx.lineWidth = 9; ctx.stroke();
  drawStick(ctx, C(WRITER, { x: 300, y: 1585, s: 480, headTilt: .18, face: { eyes: 'wide', mouth: 'o', look: [.8, -.4] } }));
  drawStick(ctx, C(NEIGHBOUR, { x: 790, y: 1585, s: 480, face: { eyes: 'wide', mouth: 'frown', browAng: -.3, look: [-.8, -.4] } }));
  popText(ctx, 'UNTIL BELIEF STOPS', 540, 450, 72, .2, lt, '#e0392f');
  text(ctx, '(ONE STORY — NOT THE ONLY ONE)', 540, 1520, 40, '#221c22', null, 0, 'Poppins', 700);
  function creep(a, b) { return a; }
} });
// S7 — finale (33.07–34.6)
SHOTS.push({ start: 33.07, end: 34.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.4, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawNapkin(ctx, 540, 1330, 420, 250, 'I OWE YOU');
  drawStick(ctx, C(WRITER, { x: 310, y: 1590, s: 490, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(NEIGHBOUR, { x: 770, y: 1590, s: 490, bob: Math.sin(t * 4 + 1) * .01, arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'WHAT DO YOU TRUST', 540, 420, 66, .08, lt, '#ffe14d');
  popText(ctx, 'MONEY ON?', 540, 505, 66, .5, lt, '#ffe14d');
} });
