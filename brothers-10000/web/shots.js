// ---------- characters ----------
const JAY = { cols: PAL.red, hat: 'none' };
const SAM = { cols: PAL.blue, hat: 'none' };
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
function fillStyleSafe(ctx, col) { ctx.fillStyle = col; ctx.fill(); }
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
const billInHand = (label = '$10K') => (c, k, h) => {
  if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(-.5); rrect(c, -.17, -.085, .34, .17, .02); fillStroke(c, '#79c25f', .012); text(c, label, -.09, .01, .09, '#1d4d16', null, 0, 'Poppins', 700); c.restore(); }
};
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
    line(c, -.075, .12, .02, .12, .016, '#2f9a4a');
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

const SHOTS = [];
// S1 — hook: two brothers, same $10,000 (0–4.88)
SHOTS.push({ start: 0, end: 4.88, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(JAY, { x: 320, y: 1540, s: 540, bob: Math.sin(t * 3) * .012,
    arms: { L: [.35, -.15], R: [1.7, -.7] }, prop: billInHand(),
    face: { eyes: 'wide', mouth: 'grin', look: [.5, -.2] } }));
  drawStick(ctx, C(SAM, { x: 770, y: 1540, s: 540, bob: Math.sin(t * 2.4 + 1) * .01,
    arms: { L: [.35, -.15], R: [1.7, -.7] }, prop: billInHand(),
    face: { eyes: 'normal', mouth: 'smile', look: [-.4, -.2] } }));
  popText(ctx, '$10,000', 540, 460, 150, .15, lt, '#ffe14d');
  if (lt > 3.1) { const sa = clamp((lt - 3.1) * 3); sparkle(ctx, 320 - 60, 1050, 46 * sa, sa); }
} });
// S2 — Jay and the car (4.88–7.28)
SHOTS.push({ start: 4.88, end: 7.28, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 690, 1506, 1.5, '#e0392f');
  const bounce = Math.abs(Math.sin(t * 6)) * 22;
  drawStick(ctx, C(JAY, { x: 285, y: 1540 - bounce, s: 520,
    arms: lt < 1.1 ? POSE.handsUp.arms : { L: [.4, -.2], R: [2.4, -.4] },
    face: { eyes: 'wide', mouth: 'grin', look: [1, -.2] } }));
  const k = kf(lt, [[.25, 0], [.45, 1, backOut]]);
  if (k > 0) { ctx.save(); ctx.translate(770, 1060); ctx.rotate(.16); ctx.scale(k, k); burst(ctx, 0, 0, 105, 12, '#ffd23a', 8); text(ctx, 'SOLD!', 0, 8, 62, '#e0392f', INK, 9, 'Poppins', 700); ctx.restore(); }
} });
// S3 — Sam and the boring index fund (7.28–11.12)
SHOTS.push({ start: 7.28, end: 11.12, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  ctx.fillStyle = '#a8bfca'; ctx.fillRect(70, 860, 240, 380); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(70, 860, 240, 380);
  ctx.fillStyle = '#d6f2fd'; for (const wy of [920, 1030, 1140]) for (const wx of [110, 190]) { ctx.fillRect(wx, wy, 48, 62); ctx.strokeRect(wx, wy, 48, 62); }
  const told = lt > 2.4;
  drawStick(ctx, C(SAM, { x: 600, y: 1540, s: 560,
    arms: { L: [.9, -2.2], R: [1.5, -.8] }, prop: phoneInHand,
    face: told ? { eyes: 'normal', look: [1, .1], mouth: 'smirk', browOne: -1 } : { eyes: 'normal', look: [.6, -.3], mouth: 'smile' } }));
  popText(ctx, 'INDEX FUND', 600, 500, 92, .3, lt);
  if (told) { const k = kf(lt, [[2.45, 0], [2.65, 1, backOut]]); ctx.save(); ctx.translate(250, 760); ctx.scale(k, k); text(ctx, 'SHHH', 0, 0, 66, '#7a4bc4', INK, 8, 'Poppins', 700); ctx.restore(); }
} });
// S4 — ten years, same everything (11.12–16.24)
SHOTS.push({ start: 11.12, end: 16.24, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 1060); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // apartment block
  ctx.fillStyle = '#e8d9b8'; ctx.fillRect(290, 820, 500, 660); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(290, 820, 500, 660);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(270, 770, 540, 60); ctx.strokeRect(270, 770, 540, 60);
  for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 4; c2++) {
    const wx = 330 + c2 * 118, wy = 880 + r * 200;
    const lit = (r === 1 && c2 === 1) || (r === 1 && c2 === 2);
    ctx.fillStyle = lit ? '#ffe9a3' : '#bcd9e8'; ctx.fillRect(wx, wy, 78, 110); ctx.strokeRect(wx, wy, 78, 110);
    if (lit) { circle(ctx, wx + 39, wy + 48, 21); ctx.fillStyle = '#fffaf0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); }
  }
  drawStick(ctx, C(JAY, { x: 190, y: 1580, s: 380, face: { eyes: 'normal', mouth: 'smile' }, arms: POSE.idle.arms }));
  drawStick(ctx, C(SAM, { x: 905, y: 1580, s: 380, face: { eyes: 'normal', mouth: 'smile' }, arms: POSE.idle.arms }));
  const yr = Math.min(10, 1 + Math.floor(lt / .5));
  const flip = (lt % .5) < .12 ? 1 - (lt % .5) / .12 : 0;
  ctx.save(); ctx.translate(540, 560); ctx.scale(1, 1 - flip * .55);
  rrect(ctx, -210, -78, 420, 156, 16); fillStroke(ctx, '#fbf8f2', 8);
  text(ctx, 'YEAR ' + yr, 0, 8, 92, '#e0392f', INK, 10, 'Poppins', 700);
  ctx.restore();
} });
// S5 — Jay traded up / Sam added a little (16.24–18.96)
SHOTS.push({ start: 16.24, end: 18.96, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  // left: Jay, car swaps bigger halfway
  const big = lt > 1.35;
  drawCar(ctx, 265, 1505, big ? 1.0 : .82, big ? '#f2b52a' : '#e0392f');
  drawStick(ctx, C(JAY, { x: 270, y: 1560, s: 460, face: { eyes: 'normal', mouth: 'smirk', look: [.7, 0] } }));
  for (let i = 0; i < 3; i++) { const a = clamp((lt - .3 - i * .3) * 3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; drawBill(ctx, 140 + i * 95, 1680, .62, -.12 + i * .1, 'BILL'); ctx.restore(); } }
  divider(ctx);
  // right: Sam, monthly coin into jar
  drawStick(ctx, C(SAM, { x: 735, y: 1560, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [-.5, -.2] }, arms: { L: [.35, -.15], R: [1.6, -.9] } }));
  drawJar(ctx, 950, 1565, .72, .25 + lt * .16);
  const cp = (lt % .9) / .9;
  if (cp < .75) drawCoin(ctx, 800 + cp * 190, 1180 + cp * 190, 26);
} });
// S6 — every raise became a payment (18.96–21.28)
SHOTS.push({ start: 18.96, end: 21.28, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(JAY, { x: 275, y: 1560, s: 480, arms: { L: [.35, -.15], R: [1.5, -.7] }, prop: paperInHand,
    face: { eyes: 'wide', mouth: 'grin', look: [.6, -.3] } }));
  drawBill(ctx, 275, 1705, .95, -.06, '-PAYMENT');
  drawBill(ctx, 215, 1765, .8, .14, '-PAYMENT');
  divider(ctx);
  drawStick(ctx, C(SAM, { x: 735, y: 1560, s: 480, face: { eyes: 'normal', mouth: 'smile', look: [-.4, -.2] }, arms: { L: [.35, -.15], R: [1.6, -.9] } }));
  drawJar(ctx, 950, 1565, .78, .45 + lt * .12);
  const cp = ((lt + .45) % .9) / .9;
  if (cp < .75) drawCoin(ctx, 800 + cp * 190, 1180 + cp * 170, 26);
} });
// S7 — Sam kept adding, every month (21.28–24.64)
SHOTS.push({ start: 21.28, end: 24.64, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(SAM, { x: 400, y: 1540, s: 560, arms: { L: [.9, -2.2], R: [1.7, -.8] },
    face: { eyes: 'normal', mouth: 'smile', look: [.7, -.2] } }));
  drawJar(ctx, 830, 1570, 1.05, .55 + lt * .09);
  const cp = (lt % .8) / .8;
  if (cp < .8) drawCoin(ctx, 560 + cp * 230, 1120 + cp * 210, 30);
  const mo = 1 + Math.floor(lt / .3) % 12;
  popText(ctx, 'MONTH ' + mo, 540, 500, 84, .05, lt, '#ffe14d');
} });
// S8 — no lottery, no tip, no drama (24.64–27.28)
SHOTS.push({ start: 24.64, end: 27.28, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  const cards = [[245, 'TICKET'], [540, 'TIP'], [835, 'LUCK']];
  cards.forEach(([cx, label], i) => {
    const at = .25 + i * .75;
    const k = kf(lt, [[at, 0], [at + .2, 1, backOut]]);
    ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); ctx.rotate((i - 1) * .05);
    rrect(ctx, -105, -125, 210, 250, 18); fillStroke(ctx, '#fbf8f2', 8);
    text(ctx, label, 0, -78, 40, '#221c22', null, 0, 'Poppins', 700);
    if (i === 0) { rrect(ctx, -62, -30, 124, 66, 8); ctx.strokeStyle = '#8fa5b0'; ctx.lineWidth = 5; ctx.setLineDash([10, 7]); ctx.stroke(); ctx.setLineDash([]); }
    if (i === 1) { circle(ctx, 0, 5, 36); fillStroke(ctx, '#f2c94c', 7); ctx.fillStyle = '#221c22'; ctx.fillRect(-16, 36, 32, 22); }
    if (i === 2) star5(ctx, 0, 2, 52, lt, '#e0392f');
    ctx.restore();
    const xk = kf(lt, [[at + .55, 0], [at + .72, 1, backOut]]);
    if (xk > 0) { ctx.save(); ctx.translate(cx, 640); ctx.rotate(-.1); ctx.scale(xk, xk); line(ctx, -120, -135, 120, 135, 20, '#e0392f'); line(ctx, 120, -135, -120, 135, 20, '#e0392f'); ctx.restore(); }
  });
  drawStick(ctx, C(SAM, { x: 540, y: 1560, s: 530, arms: POSE.hips.arms,
    face: { eyes: 'normal', mouth: 'smirk', look: [0, -.3], browAng: .25 } }));
} });
// S9 — Jay asks for a loan (27.28–29.84)
SHOTS.push({ start: 27.28, end: 29.84, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(JAY, { x: 400, y: 1560, s: 540, lean: .16, headTilt: .18,
    arms: { L: [1.25, -.55], R: [1.25, -.55] },
    face: { eyes: 'normal', look: [.8, .5], mouth: 'frown', browAng: -.3 } }));
  // empty pockets: flaps turned out at hips
  path(ctx, [[330, 1330], [375, 1362], [338, 1392]]); fillStroke(ctx, '#f6f1e8', 6);
  path(ctx, [[462, 1332], [420, 1364], [456, 1394]]); fillStroke(ctx, '#f6f1e8', 6);
  const k = kf(lt, [[.8, 0], [1.05, 1, backOut]]);
  if (k > 0) {
    ctx.save(); ctx.translate(700, 880); ctx.scale(k, k);
    circle(ctx, 0, 0, 78); fillStroke(ctx, '#fff', 8);
    path(ctx, [[-24, 62], [-8, 118], [30, 66]]); fillStroke(ctx, '#fff', 7);
    text(ctx, '?', 0, 14, 120, '#e0392f', INK, 12, 'Poppins', 700);
    ctx.restore();
  }
  drawStick(ctx, C(SAM, { x: 815, y: 1560, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [-1, .1] }, arms: POSE.idle.arms }));
} });
// S10 — one number (29.84–34.80)
SHOTS.push({ start: 29.84, end: 34.8, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(SAM, { x: 285, y: 1560, s: 520, arms: { L: [.35, -.15], R: [1.5, -.8] }, prop: phoneInHand,
    face: { eyes: 'normal', mouth: lt > 2.7 ? 'grin' : 'smile', look: [.8, -.3] } }));
  // chart panel
  ctx.fillStyle = '#fbf8f2'; ctx.fillRect(480, 600, 560, 660); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(480, 600, 560, 660);
  line(ctx, 545, 620, 545, 1200, 7, '#221c22'); line(ctx, 545, 1200, 1005, 1200, 7, '#221c22');
  const pts = [[565, 1160], [680, 1040], [790, 1105], [905, 860], [1000, 655]];
  const p = kf(lt, [[.25, 0], [2.7, 1]], easeOut);
  ctx.strokeStyle = '#2f9a4a'; ctx.lineWidth = 15; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) {
    const seg = (p * (pts.length - 1)) - (i - 1);
    if (seg <= 0) break;
    const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
    const q = Math.min(1, seg);
    ctx.lineTo(lerp(x1, x2, q), lerp(y1, y2, q));
    if (q < 1) break;
  }
  ctx.stroke();
  if (p >= 1) { circle(ctx, 1000, 655, 20); ctx.fillStyle = '#2f9a4a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); sparkle(ctx, 1000, 640, 66, clamp((lt - 2.7) * 3)); }
  text(ctx, 'EXAMPLE ONLY · NOT FINANCIAL ADVICE', 540, 395, 40, '#fff', INK, 7, 'Poppins', 700);
} });
// S11 — boring beat flashy (34.80–36.24)
SHOTS.push({ start: 34.8, end: 36.24, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t); streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawCar(ctx, 270, 1510, .95, '#e0392f');
  puff(ctx, 430, 1380, 90, t, '#cfd8dc', 4, .9); puff(ctx, 380, 1300, 120, t, '#cfd8dc', 6, .7);
  drawStick(ctx, C(JAY, { x: 270, y: 1580, s: 480, headTilt: .15, face: { eyes: 'half', mouth: 'frown', look: [-.6, .3] } }));
  divider(ctx);
  ctx.fillStyle = '#b8733a'; ctx.fillRect(905, 1440, 90, 120); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(905, 1440, 90, 120);
  drawStick(ctx, C(SAM, { x: 790, y: 1560, s: 480, lean: -.08, face: { eyes: 'happy', mouth: 'grin' }, arms: POSE.idle.arms }));
  popText(ctx, 'BORING BEAT FLASHY', 540, 430, 88, .1, lt, '#ffe14d');
} });
// S12 — which brother are you? (36.24–38.20)
SHOTS.push({ start: 36.24, end: 38.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: kf(lt, [[0, 1], [1.6, 1.07]]), r: 0 };
  streetBG(ctx, t, cam); applyCam(ctx, cam, 1);
  drawStick(ctx, C(JAY, { x: 340, y: 1560, s: 530, bob: Math.sin(t * 4) * .01,
    arms: { L: [2.3, .5], R: [2.3, .5] },
    face: { eyes: 'normal', mouth: 'o', look: [.9, -.2] } }));
  drawStick(ctx, C(SAM, { x: 740, y: 1560, s: 530, bob: Math.sin(t * 4 + 1) * .01,
    arms: { L: [.35, -.15], R: [2.6, .3] },
    face: { eyes: 'normal', mouth: 'grin', look: [-.4, -.2] } }));
  popText(ctx, 'WHICH BROTHER ARE YOU?', 540, 420, 66, .08, lt, '#ffe14d');
} });
