// ---------- characters ----------
const YOU = { cols: PAL.red, hat: 'none' };
const FUTURE = { cols: PAL.blue, hat: 'none' };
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
const paperInHand = (c, k, h) => {
  if (k === 'R') {
    c.save(); c.translate(h[0], h[1]); c.rotate(.2);
    rrect(c, -.11, -.15, .22, .30, .015); fillStroke(c, '#fbf8f2', .01);
    for (let i = 0; i < 3; i++) line(c, -.075, -.07 + i * .07, .075, -.07 + i * .07, .012, '#8fa5b0');
    line(c, -.075, .12, .02, .12, .016, '#2f9a4a');
    c.restore();
  }
};

const SHOTS = [];
// S1 — raise! (0–3.14)
SHOTS.push({ start: 0, end: 3.14, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 360, y: 1560, s: 540, bob: Math.abs(Math.sin(t * 5)) * .012,
    arms: { L: [.35, -.15], R: [1.6, -.8] }, prop: paperInHand,
    face: { eyes: 'wide', mouth: 'grin', look: [.6, -.3] } }));
  drawJar(ctx, 760, 1575, 1.0, .06);
  popText(ctx, 'RAISE!', 640, 450, 100, .15, lt, '#2f9a4a');
} });
// S2 — savings didn't move; same tired evenings (3.14–6.41)
SHOTS.push({ start: 3.14, end: 6.41, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawJar(ctx, 700, 1575, 1.1, .06);
  const yawn = lt > 1.8;
  drawStick(ctx, C(YOU, { x: 340, y: 1575, s: 520, headTilt: yawn ? .2 : 0, lean: yawn ? .1 : 0,
    face: { eyes: yawn ? 'half' : 'normal', mouth: yawn ? 'o' : 'frown', look: [.8, .2] } }));
  // flat line on jar tag
  line(ctx, 640, 1180, 770, 1180, 10, '#e0392f');
  popText(ctx, 'SAVINGS: SAME', 540, 450, 76, .3, lt, '#e0392f');
} });
// S3 — where it went: lease + phone (6.41–11.55)
SHOTS.push({ start: 6.41, end: 11.55, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 250, y: 1575, s: 500, face: { eyes: 'normal', mouth: 'frown', look: [.8, -.2] } }));
  popCard(ctx, 620, 700, 380, 120, 'LEASE +$250', .5, lt, '#e0392f');
  popCard(ctx, 620, 870, 380, 120, 'PHONE +MORE', 3.2, lt, '#e0392f');
  popText(ctx, 'WHERE IT WENT:', 540, 460, 76, .15, lt, '#ffe14d');
} });
// S4 — subscriptions multiplied in the dark (11.55–18.53)
SHOTS.push({ start: 11.55, end: 18.53, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 270, y: 1575, s: 500, face: { eyes: 'wide', mouth: 'o', look: [.9, -.2] },
    arms: { L: [1.4, -.5], R: [1.4, -.5] } }));
  const labels = ['MUSIC', 'STREAM', 'APP', 'GAME', 'CLOUD', 'FITNESS'];
  labels.forEach((lb, i) => {
    const at = .3 + i * .85, k = kf(lt, [[at, 0], [at + .25, 1, backOut]]);
    const x = 560 + (i % 3) * 190, y = 760 + Math.floor(i / 3) * 200;
    if (k > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i % 2 ? -1 : 1) * .08); rrect(ctx, -85, -52, 170, 104, 16); fillStroke(ctx, '#fbf8f2', 7); text(ctx, lb, 0, -6, 36, '#221c22', null, 0, 'Poppins', 700); text(ctx, '$9.99', 0, 34, 32, '#e0392f', null, 0, 'Poppins', 700); ctx.restore(); }
  });
  // dark vignette corner
  ctx.fillStyle = 'rgba(20,16,40,.18)'; ctx.fillRect(480, 600, 600, 500);
  popText(ctx, 'IN THE DARK...', 540, 450, 72, .2, lt, '#ffe14d');
} });
// S5 — nothing left for future you (18.53–26.78)
SHOTS.push({ start: 18.53, end: 26.78, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawJar(ctx, 790, 1575, 1.05, .04);
  drawStick(ctx, C(YOU, { x: 320, y: 1575, s: 510, headTilt: .18, face: { eyes: 'half', mouth: 'frown', look: [.8, .3] } }));
  // future self: faded grey-blue figure fading in at right distance
  const fa = kf(lt, [[2.2, 0], [4.5, .55, easeInOut]]);
  if (fa > 0) { ctx.save(); ctx.globalAlpha = fa; drawStick(ctx, C(FUTURE, { x: 820, y: 1560, s: 440, sil: '#7a8ba8', face: { eyes: 'normal', mouth: 'frown', look: [-.8, .2] } })); ctx.restore(); }
  popText(ctx, 'NOTHING LEFT', 400, 450, 76, .4, lt, '#e0392f');
  popText(ctx, 'FUTURE YOU: $0', 700, 560, 56, 4.2, lt, '#7a8ba8');
} });
// S6 — renting a richer life (26.78–29.57)
SHOTS.push({ start: 26.78, end: 29.57, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(YOU, { x: 540, y: 1575, s: 540, arms: { L: [1.2, -.5], R: [1.2, -.5] },
    face: { eyes: 'normal', mouth: 'frown', look: [0, -.4] } }));
  popText(ctx, "YOU'RE NOT RICHER.", 540, 430, 70, .15, lt, '#e0392f');
  popText(ctx, "YOU'RE RENTING", 540, 520, 64, 1.1, lt, '#ffe14d');
  popText(ctx, 'A RICHER LIFE.', 540, 605, 64, 1.5, lt, '#ffe14d');
} });
// S7 — finale (29.57–31.4)
SHOTS.push({ start: 29.57, end: 31.4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.6, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawJar(ctx, 540, 1590, 1.15, .05);
  drawStick(ctx, C(YOU, { x: 540, y: 1590, s: 520, bob: Math.sin(t * 4) * .01, arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [0, -.2] } }));
  popText(ctx, 'WHERE DID YOUR', 540, 420, 68, .08, lt, '#ffe14d');
  popText(ctx, 'RAISE GO?', 540, 505, 68, .5, lt, '#ffe14d');
} });
