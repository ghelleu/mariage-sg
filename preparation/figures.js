/* Préparation S&G · les figures (largeur d'affichage 340 px) */
(function (G) {
'use strict';
var D = G.D, C = D.C, W = D.W, WT = D.WT;
var ln = D.ln, pl = D.pl, pa = D.pa, cr = D.cr, el = D.el, rc = D.rc, tx = D.tx, svg = D.svg, dim = D.dim, chain = D.chain, lead = D.lead, loupe = D.loupe, tag = D.tag, arrowL = D.arrowL;
var deg = Math.PI / 180;

/* ---------- plans de l'Orangerie ---------- */
/* plan du dîner, d'après le Figma « plan masse - V5 », cadre 4_Dîner (1 unité = 1 cm) */
var DINER = { A: 590, B: 1864, T: [[140, 170, '8'], [140, 510, '7'], [140, 1382, '4'], [140, 1672, '3'], [450, 170, '6'], [450, 510, '5'], [450, 1382, '2'], [450, 1672, '1']] };
function planTables(mode) {
  var keep = { A: D.ROOM.A, B: D.ROOM.B };
  D.ROOM.A = DINER.A; D.ROOM.B = DINER.B;
  var R = new D.RoomPlan(78, 44, 0.30), s = R.draw(), x1 = R.p(D.ROOM.A, 0)[0], y1 = R.p(0, D.ROOM.B)[1];
  DINER.T.forEach(function (t) {
    var p = R.p(t[0], t[1]);
    if (mode === 'nums') {
      s += cr(p[0], p[1], 21, { f: C.white });
      s += tx(p[0], p[1] + 5.5, t[2], { a: 'middle', size: 15, wt: 700, c: C.acc, sans: true });
    } else {
      s += cr(p[0], p[1], 85 * R.s, { c: C.ink, w: WT, d: '2 3' });
      s += cr(p[0], p[1], 4, { f: C.dim, c: 'none' });
      s += tx(p[0] + 9, p[1] - 7, t[2], { size: 8, wt: 700, c: C.acc });
    }
  });
  if (mode !== 'nums') {
    [170, 510, 1382, 1672].forEach(function (b) { var p = R.p(450, b); s += ln(p[0] + 5, p[1], x1 + 34, p[1], { c: C.dim, w: WT, d: '1 3' }); });
    [140, 450].forEach(function (a) { var p = R.p(a, 1672); s += ln(p[0], p[1] + 5, p[0], y1 + 22, { c: C.dim, w: WT, d: '1 3' }); });
    var B = [0, 170, 510, 1382, 1672, 1864].map(function (b) { return R.p(D.ROOM.A, b); });
    s += chain(B, ['1,70', '3,40', '8,72', '2,90', '1,92'], -38, { textSide: 1 });
    var A = [0, 140, 450, 590].map(function (a) { return R.p(a, D.ROOM.B); });
    s += chain(A, ['1,40', '3,10', '1,40'], 24);
    s += cr(84, y1 + 52, 4, { f: C.dim, c: 'none' }) + tx(94, y1 + 55, 'Centre de la table au dîner', { size: 8 });
    s += tx(84, y1 + 68, 'Cotes en mètres, mesurées au sol depuis les murs', { size: 7.5, c: C.dim });
  }
  D.ROOM.A = keep.A; D.ROOM.B = keep.B;
  return svg(340, mode === 'nums' ? y1 + 24 : y1 + 78, s, R.defs);
}

function rotAB(a, b, ac, pv, th) {
  var c = Math.cos(th * deg), sn = Math.sin(th * deg);
  return [ac + (a - ac) * c + (b - pv) * sn, pv - (a - ac) * sn + (b - pv) * c];
}
function planCeremonie(hl) {
  var R = new D.RoomPlan(78, 44, 0.30), s = R.draw(), dimOp = function (k) { return hl && hl !== k ? 0.3 : 1; };
  var P = function (a, b) { return R.p(a, b); };
  // tables rangées sur les côtés
  var TC = [[140, 160], [140, 380], [450, 160], [450, 380], [140, 1500], [140, 1720], [450, 1500], [450, 1720]];
  TC.forEach(function (t) {
    var p = P(t[0], t[1]); s += cr(p[0], p[1], 82 * R.s, { f: hl === 'tables' ? C.accT : C.white, c: hl === 'tables' ? C.acc : C.ink, w: hl === 'tables' ? W : WT, op: hl && hl !== 'tables' ? 0.35 : 1 });
    if (hl === 'tables') s += cr(p[0], p[1], 1.8, { f: C.ink, c: 'none' });
  });
  var on = function (k) { return hl === k; };
  // tapis
  var a = P(0, 760), b = P(290, 1120);
  s += rc(a[0], a[1], b[0] - a[0], b[1] - a[1], { f: on('tapis') ? C.accT : C.tint, c: on('tapis') ? C.acc : C.ink, op: dimOp('tapis') });
  // banquette
  a = P(40, 860); b = P(102, 1020);
  s += rc(a[0], a[1], b[0] - a[0], b[1] - a[1], { f: on('banquette') ? C.acc : C.white, c: on('banquette') ? C.acc : C.ink, r: 2, op: dimOp('banquette') });
  // bancs
  var benches = '';
  [320, 400, 480, 560].forEach(function (ac) {
    [[522, 694, 864, 6], [694, 864, 864, 6], [1016, 1186, 1016, -6], [1186, 1358, 1016, -6]].forEach(function (bb) {
      var pts = [[ac - 16, bb[0]], [ac + 16, bb[0]], [ac + 16, bb[1]], [ac - 16, bb[1]]].map(function (q) { var r = rotAB(q[0], q[1], ac, bb[2], bb[3]); return P(r[0], r[1]); });
      benches += pl(pts, { close: true, f: on('bancs') ? C.accT : C.white, c: on('bancs') ? C.acc : C.ink });
    });
  });
  s += '<g opacity="' + dimOp('bancs') + '">' + benches + '</g>';
  var x1 = R.p(D.ROOM.A, 0)[0], y1 = R.p(0, D.ROOM.B)[1];
  if (hl === 'tapis') {
    var t = P(170, 1070); s += tag(t[0], t[1] + 4, 'Tapis', { a: 'middle' });
    var ta = P(290, 760), tb = P(290, 1120); s += dim(ta[0], ta[1], tb[0], tb[1], '3,60', -14, { textSide: 1 });
    var tc = P(0, 1120), td = P(290, 1120); s += dim(tc[0], tc[1], td[0], td[1], '2,90', 14);
  }
  if (hl === 'tables') {
    [[0, 1], [1880, -1]].forEach(function (e) { var p = P(295, e[0] + e[1] * 40); s += arrowL(p[0], p[1] + e[1] * 30, p[0], p[1], { c: C.acc, w: 1.6 }); });
    s += tx(170, y1 + 44, 'Tables tassées au maximum vers les deux bouts de la salle', { a: 'middle', size: 8.5, c: C.acc, wt: 700 });
    var At = [0, 140, 450, 590].map(function (a) { return P(a, D.ROOM.B); });
    s += chain(At, ['1,40', '3,10', '1,40'], 24);
    [140, 450].forEach(function (a) { var p = P(a, 1720); s += ln(p[0], p[1] + 5, p[0], y1 + 22, { c: C.dim, w: WT, d: '1 3' }); });
  }
  if (hl === 'banquette') { var t2 = P(71, 940); s += lead(t2[0], t2[1], x1 - 30, t2[1] - 70, 'banquette', { c: C.acc, wt: 700 }); }
  if (hl === 'bancs') {
    var ai = P(440, 940); s += tx(ai[0], ai[1] + 3, 'allée', { a: 'middle', size: 7.5, c: C.acc, wt: 700 });
    s += tag(P(440, 520)[0], P(440, 520)[1] - 50, '2 × 4 rangées', { a: 'middle', f: C.acc });
  }
  return svg(340, hl === 'tables' ? y1 + 56 : y1 + 24, s, R.defs);
}
function rangeeBancs() {
  // une rangée : 2 bancs bout à bout, vue de dessus
  var s = '', x = 30, y = 60, k = 0.8;
  s += rc(x, y, 172 * k, 30 * k * 0.9, { f: C.accT, c: C.acc }) + rc(x + 172 * k, y, 172 * k, 30 * k * 0.9, { f: C.accT, c: C.acc });
  s += dim(x, y, x + 172 * k, y, '1,72', -14) + dim(x + 172 * k, y, x + 344 * k, y, '1,72', -14);
  s += lead(x + 20, y + 12, x + 40, y + 52, 'banc', { c: C.ink });
  s += tx(x + 172 * k, y + 70, 'bout à bout', { a: 'middle', size: 8, c: C.acc, wt: 700 });
  s += arrowL(x + 340 * k + 8, y + 11, x + 340 * k + 32, y + 11, { c: C.ink }) + tx(x + 340 * k + 10, y + 32, 'allée', { size: 7.5 });
  return svg(340, 120, s);
}

/* ---------- table et gommette, iso ---------- */
function isoGommette() {
  var P = D.ISO(150, 100, 0.62), s = '';
  // sol
  s += D.pl([P(-130, -130, 0), P(130, -130, 0), P(130, 130, 0), P(-130, 130, 0)], { close: true, f: C.paper, c: C.ink, w: WT, d: '2 3' });
  // pied
  var a = P(0, 0, 0), b = P(0, 0, 70);
  s += ln(a[0], a[1], b[0], b[1], { w: W }) + D.isoCircle(P, 0, 0, 0, 22, { f: C.white });
  // plateau
  s += D.isoCyl(P, 0, 0, 72, 4, 85, { f: C.white });
  // axe et gommette
  var t = P(0, 0, 76);
  s += ln(t[0], t[1], a[0], a[1], { c: C.dim, w: WT, d: '3 3' });
  s += D.isoCircle(P, 0, 0, 0.1, 4, { f: C.dim, c: 'none' });
  s += lead(t[0], t[1], 250, 30, 'centre de la table', { c: C.dim });
  s += lead(a[0] + 2, a[1] + 1, 250, 226, 'gommette au sol', { c: C.dim, wt: 700 });
  return svg(340, 245, s);
}

/* ---------- nappes ---------- */
function isoNappe() {
  var P = D.ISO(150, 92, 0.55), s = '';
  var top = P(0, 0, 76), bot = P(0, 0, 14);
  // jupe de la nappe
  var rx1 = P.rx(92), ry1 = P.ry(92), rx0 = P.rx(150), ry0 = P.ry(150);
  s += pa('M' + (top[0] - rx1) + ' ' + top[1] + ' Q ' + (bot[0] - rx1 - 6) + ' ' + (bot[1] - 30) + ' ' + (bot[0] - rx1 - 4) + ' ' + bot[1] +
    ' A' + (rx1 + 4) + ' ' + (ry1 + 3) + ' 0 0 0 ' + (bot[0] + rx1 + 4) + ' ' + bot[1] + ' Q ' + (bot[0] + rx1 + 6) + ' ' + (bot[1] - 30) + ' ' + (top[0] + rx1) + ' ' + top[1] + 'Z', { f: C.white });
  [-0.7, -0.35, 0, 0.35, 0.7].forEach(function (k) {
    var x = top[0] + k * rx1; s += ln(x, top[1] + Math.sqrt(1 - k * k) * ry1, x + k * 4, bot[1] + Math.sqrt(1 - k * k) * (ry1 + 3) - 2, { w: WT });
  });
  s += el(top[0], top[1], rx1, ry1, { f: C.white });
  s += lead(top[0] - 20, top[1] - 5, 250, 22, 'nappe Ø 3,05', { wt: 700 });
  s += lead(bot[0] + rx1, bot[1] - 8, 250, 182, 'tombe autour', {});
  return svg(340, 200, s);
}
function planNappes() {
  var s = '', k = 0.36;
  s += cr(90, 92, 152 * k, { f: C.white }) + cr(90, 92, 90 * k, { c: C.ink, w: WT, d: '2 3' }) + tx(90, 95, 'table', { a: 'middle', size: 7.5 });
  s += dim(90 - 152 * k, 92, 90 + 152 * k, 92, 'Ø 3,05', 70);
  s += tag(90, 180, 'les 8 tables', { a: 'middle', f: C.ink });
  s += cr(250, 92, 114 * k, { f: C.white, op: 0.6 }) + cr(250, 92, 30 * k, { c: C.ink, w: WT, d: '2 3', op: 0.6 });
  s += dim(250 - 114 * k, 92, 250 + 114 * k, 92, 'Ø 2,29', 70);
  s += ln(215, 57, 285, 127, { c: C.acc, w: 2 }) + ln(285, 57, 215, 127, { c: C.acc, w: 2 });
  s += tag(250, 180, 'mange-debout', { a: 'middle', f: C.acc });
  return svg(340, 196, s);
}

/* ---------- courses ---------- */
function frigo() {
  var z = ['vendredi midi', 'vendredi soir', 'tartes du brunch', 'samedi matin + midi', 'brunch dimanche', 'dimanche soir', 'lundi matin'];
  var s = '', x = 40, y = 18, w = 110, h = 280;
  s += rc(x, y, w, h, { f: C.white, r: 6 }) + ln(x + w - 10, y + 20, x + w - 10, y + 60, { w: 2 });
  z.forEach(function (n, i) {
    var yy = y + 14 + i * 38;
    s += rc(x + 8, yy, w - 24, 28, { f: i === 0 ? C.accT : C.paper, c: i === 0 ? C.acc : C.ink, w: WT });
    s += rc(x + 14, yy + 9, 22, 10, { f: i === 0 ? C.acc : C.ink, c: 'none' });
    s += lead(x + w - 18, yy + 14, 180, yy + 14, n, { c: i === 0 ? C.acc : C.ink, wt: i === 0 ? 700 : 500 });
  });
  s += tx(x, y + h + 18, '1 étiquette = 1 repas', { size: 8, c: C.ink, wt: 600 });
  return svg(340, 330, s);
}

/* ---------- miroir : plateau + piles ---------- */
function isoPiles() {
  var P = D.ISO(110, 80, 8), s = '';
  s += D.isoCyl(P, 0, 0, 0, 4, 6.5, { f: C.white, top: C.tint });
  var c = P(0, 0, 4);
  s += lead(c[0], c[1] - 6, 60, 20, 'plateau tournant', {});
  var Q = D.ISO(250, 110, 8);
  [-1.6, 0, 1.6].forEach(function (dx) {
    s += D.isoCyl(Q, dx, -dx * 0.2, 0, 4.4, 0.52, { f: C.felt });
    var t = Q(dx, -dx * 0.2, 4.4); s += D.isoCircle(Q, dx, -dx * 0.2, 4.4, 0.25, { f: C.ink, c: 'none' });
  });
  s += tx(250, 150, '× 3 AAA', { a: 'middle', size: 10, wt: 700, c: C.acc });
  s += tx(250, 163, 'paquet duracell', { a: 'middle', size: 7.5 });
  s += arrowL(222, 92, 172, 92, { c: C.acc });
  return svg(340, 180, s);
}
var VIS = [[90, 0], [90, 60], [90, 120], [90, 180], [90, 240], [90, 300]];
function planDos() {
  var k = 6, cx = 140, cy = 118, s = '';
  s += cr(cx, cy, 15 * k, { f: C.glass });
  s += cr(cx, cy, 6.5 * k, { c: C.ink, w: W, d: '4 3' });
  [45, 135, 225, 315].forEach(function (a) { var r = 8.25 * k; s += cr(cx + r * Math.cos(a * deg), cy + r * Math.sin(a * deg), 1.25 * k, { f: C.felt }); });
  // cotes
  s += ln(cx - 90, cy, cx - 90, cy + 108, { c: C.dim, w: WT }) + ln(cx + 90, cy, cx + 90, cy + 108, { c: C.dim, w: WT });
  s += dim(cx - 90, cy + 104, cx + 90, cy + 104, 'Ø 30', 0, { noExt: true });
  s += dim(cx - 39, cy, cx + 39, cy, 'Ø 13', 0, { noExt: true });
  s += loupe(cx + 8.25 * k * 0.707, cy + 8.25 * k * 0.707, 15, 'A');
  s += lead(cx + 39 * Math.cos(-100 * deg), cy + 39 * Math.sin(-100 * deg), 270, 22, 'contour crayon', {});
  s += lead(cx + 8.25 * k * 0.707 + 5, cy - 8.25 * k * 0.707, 270, 48, 'patin × 4', { wt: 700 });
  s += lead(cx + 90 * Math.cos(-15 * deg), cy + 90 * Math.sin(-15 * deg), 270, 76, 'dos du miroir', {});
  s += tx(cx, cy + 128, 'face brillante contre la table', { a: 'middle', size: 8, c: C.acc, wt: 700 });
  return svg(340, 255, s);
}
function detailPatin() {
  var s = '', k = 26, cx = 60, cy = 210;
  // bord du plateau (arc)
  s += pa('M' + (cx + 6.5 * k * Math.cos(-70 * deg)) + ' ' + (cy + 6.5 * k * Math.sin(-70 * deg)) + ' A' + 6.5 * k + ' ' + 6.5 * k + ' 0 0 1 ' + (cx + 6.5 * k * Math.cos(-5 * deg)) + ' ' + (cy + 6.5 * k * Math.sin(-5 * deg)), { c: C.ink, w: W, d: '5 4' });
  var px = cx + 8.25 * k * Math.cos(-38 * deg), py = cy + 8.25 * k * Math.sin(-38 * deg);
  s += cr(px, py, 1.25 * k, { f: C.felt });
  s += lead(px + 22, py - 18, 300, 30, 'patin feutre Ø 2,5', { wt: 700 });
  var tpx = cx + 6.5 * k * Math.cos(-38 * deg), tpy = cy + 6.5 * k * Math.sin(-38 * deg);
  var gx = cx + 7 * k * Math.cos(-38 * deg), gy = cy + 7 * k * Math.sin(-38 * deg);
  s += ln(tpx, tpy, cx + 7.5 * k * Math.cos(-38 * deg), cy + 7.5 * k * Math.sin(-38 * deg), { c: C.acc, w: 1.6 });
  s += lead(gx, gy, 170, 150, 'Petit jeu : ne touche pas', { c: C.acc, wt: 700 });
  s += tx(159, 166, 'Sinon ça frotte et ça ne tourne plus', { a: 'end', size: 7.5, c: C.acc });
  s += lead(cx + 6.5 * k * Math.cos(-12 * deg), cy + 6.5 * k * Math.sin(-12 * deg), 300, 190, 'contour du plateau', {});
  return svg(340, 215, s);
}
function planDessus() {
  var k = 6, cx = 140, cy = 112, s = '', H = D.hatch(C.acc);
  s += cr(cx, cy, 15 * k, { f: C.glass });
  s += cr(cx, cy, 6.5 * k, { f: H.url, c: C.acc, w: WT, d: '3 3' });
  VIS.forEach(function (v) {
    var r = v[0] * 0.12 * k, x = cx + r * Math.cos(v[1] * deg), y = cy + r * Math.sin(v[1] * deg);
    s += cr(x, y, 4.5, { f: C.metal }) + ln(x - 2.6, y, x + 2.6, y, { w: WT }) + ln(x, y - 2.6, x, y + 2.6, { w: WT });
  });
  var v0 = VIS[5], r0 = v0[0] * 0.12 * k;
  s += lead(cx + r0 * Math.cos(v0[1] * deg) + 4, cy + r0 * Math.sin(v0[1] * deg), 270, 60, 'Vis × 6', { wt: 700 });
  s += lead(cx - 10, cy - 20, 270, 30, 'Pas de vis au centre', { c: C.acc, wt: 700 });
  s += ln(cx - 104, cy, cx + 104, cy, { c: C.acc, w: WT, d: '8 3 1 3' });
  s += tx(cx - 104, cy - 4, 'A', { size: 8, c: C.acc, wt: 700 }) + tx(cx + 100, cy - 4, 'A', { size: 8, c: C.acc, wt: 700 });
  s += cr(cx, cy, 10.8 * k, { c: C.dim, w: WT, d: '2 3' });
  s += tx(cx, cy + 112, '6 vis sur un cercle de Ø 22 cm, tous les 60°', { a: 'middle', size: 8, c: C.ink, wt: 600 });
  return svg(340, 236, s, H.def);
}
function coupeMiroir() {
  var s = '', k = 9, x0 = 35, yM = 120, H = D.hatch(C.ink);
  // miroir en coupe
  s += rc(x0, yM, 30 * k, 3.6, { f: H.url });
  // patins
  [8.25 - 1.25, -8.25 - 1.25].forEach(function (a) { s += rc(x0 + (15 + a) * k, yM + 3.6, 2.5 * k, 3.6, { f: C.felt }); });
  // plateau en dessous
  s += rc(x0 + (15 - 6.5) * k, yM + 7.2, 13 * k, 36, { c: C.ink, w: W, d: '4 3' });
  s += ln(x0 - 10, yM + 43.2, x0 + 30 * k + 10, yM + 43.2, { w: W });
  // vis
  [-10.8, 10.8].forEach(function (a) {
    var x = x0 + (15 + a) * k;
    s += pl([[x - 5, yM], [x + 5, yM], [x + 1.8, yM - 3.5], [x - 1.8, yM - 3.5]], { close: true, f: C.metal });
    s += rc(x - 1.8, yM - 54, 3.6, 50.5, { f: C.metal });
    s += pl([[x - 1.8, yM - 54], [x, yM - 60], [x + 1.8, yM - 54]], { f: C.metal });
  });
  s += ln(x0 + 25.8 * k + 3, yM - 60, x0 + 30 * k + 14, yM - 60, { c: C.dim, w: WT, d: '1 3' }) + dim(x0 + 30 * k + 12, yM, x0 + 30 * k + 12, yM - 60, '6 cm', -12);
  s += lead(x0 + 2 * k, yM + 1.5, 20, 180, 'Miroir (coupe)', {});
  s += loupe(x0 + (15 - 10.8) * k, yM - 2, 13, 'B');
  s += lead(x0 + 15 * k, yM + 30, 210, 180, 'plateau (dessous)', {});
  return svg(340, 196, s, H.def);
}
function detailVis() {
  var s = '', x = 150, y = 150, H = D.hatch(C.ink);
  s += rc(20, y, 300, 14, { f: H.url });
  s += pa('M' + (x - 34) + ' ' + y + ' Q ' + x + ' ' + (y - 5) + ' ' + (x + 34) + ' ' + y + 'Z', { f: '#F3E9A8', w: WT });
  s += pl([[x - 30, y - 1], [x + 30, y - 1], [x + 12, y - 22], [x - 12, y - 22]], { close: true, f: C.metal });
  s += rc(x - 12, y - 130, 24, 108, { f: C.metal });
  for (var i = 0; i < 7; i++) s += ln(x - 12, y - 120 + i * 15, x + 12, y - 112 + i * 15, { w: WT });
  s += lead(x + 32, y - 1, 250, 126, 'Une goutte de colle', { wt: 700 });
  s += tx(336, 140, 'Elle ne doit presque pas dépasser', { a: 'end', size: 7.5, c: C.acc });
  s += lead(x + 22, y - 12, 250, 96, 'Tête plate, posée à plat', {});
  s += lead(x - 100, y + 7, 40, 118, 'miroir', {});
  s += lead(x, y - 125, 250, 30, 'pointe en haut', { c: C.acc, wt: 700 });
  return svg(340, 180, s, H.def);
}

/* ---------- bougeoirs ---------- */
function bougeoirElev(x, base, h, o) {
  o = o || {};
  var s = '', top = base - h;
  if (o.pied) s += rc(x - 22, base - 5, 44, 5, { f: o.piedOff ? 'none' : C.metal, d: o.piedOff ? '3 3' : null, c: o.piedOff ? C.acc : C.ink, r: 1 });
  s += rc(x - 3, top + 16, 6, h - 16 - (o.pied ? 5 : 0), { f: C.metal });
  s += rc(x - 8, top, 16, 16, { f: C.metal });
  if (o.bougie) {
    s += rc(x - 5, top - o.bougie, 10, o.bougie + 2, { f: C.wine, c: C.ink });
    s += ln(x, top - o.bougie, x, top - o.bougie - 5, { w: W });
  }
  return s;
}
function elevBougeoir() {
  var s = '', base = 236;
  s += ln(10, base, 330, base, { w: WT });
  // 1. les pièces
  var x = 62;
  s += rc(x - 8, 60, 16, 16, { f: C.metal }) + ln(x, 80, x, 92, { c: C.dim, w: WT, d: '2 2' });
  s += rc(x - 3, 96, 6, 110, { f: C.metal }) + ln(x, 210, x, 220, { c: C.dim, w: WT, d: '2 2' });
  s += rc(x - 22, base - 5, 44, 5, { f: 'none', c: C.acc, d: '3 3', r: 1 });
  s += lead(x + 8, 68, 120, 46, 'Tête', {}) + lead(x + 3, 150, 120, 140, 'Tige', {}) + lead(x + 22, base - 3, 104, base - 26, 'Pied à part', { c: C.acc, wt: 700 });
  s += tx(x, base + 18, '1. Les pièces', { a: 'middle', size: 8, wt: 600 });
  // 2. visser
  x = 210;
  s += bougeoirElev(x, base, 160, {});
  s += pa('M' + (x - 16) + ' ' + (base - 150) + ' a 16 6 0 1 0 32 0', { c: C.acc, w: 1.6 }) + D.arrowL(x + 16, base - 150, x + 12, base - 156, { c: C.acc, w: 1.6 });
  s += tx(x, base + 18, '2. Visser', { a: 'middle', size: 8, wt: 600 });
  // 3. bougie
  x = 296;
  s += bougeoirElev(x, base, 140, { bougie: 70 });
  s += tx(x - 6, base + 18, '3. Bougie', { a: 'middle', size: 8, wt: 600 });
  s += loupe(x, base - 140, 14, 'C');
  return svg(340, 262, s);
}
function detailCoupelle() {
  var s = '', x = 150, y = 110;
  s += rc(x - 40, y, 80, 70, { f: C.metal });
  s += rc(x - 14, y + 70, 28, 60, { f: C.metal });
  s += rc(x - 30, y - 100, 60, 130, { f: C.wine });
  s += pl([[x - 30, y + 10], [x - 30, y + 30], [x + 30, y + 30], [x + 30, y + 10]], { c: C.acc, d: '4 3' });
  s += ln(x - 76, y + 20, x - 36, y + 20, { c: C.acc, w: W, d: '6 3' });
  s += tx(x - 78, y + 24, '✂', { a: 'end', size: 14, c: C.acc });
  s += lead(x + 30, y + 20, 250, y + 30, 'Trop large ?', { c: C.acc, wt: 700 });
  s += tx(261, y + 44, 'Retailler le bas', { size: 8, c: C.acc });
  s += lead(x + 30, y - 50, 250, y - 70, 'Bougie', {});
  s += lead(x + 40, y + 60, 250, y + 80, 'Tête droite', {});
  return svg(340, 250, s);
}
function groupe() {
  var s = '', base = 230, hs = [175, 150, 125, 105, 88, 72], lab = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3'];
  s += ln(10, base, 330, base, { w: WT });
  hs.forEach(function (h, i) { var x = 40 + i * 52; s += bougeoirElev(x, base, h, { bougie: 50 }); s += tx(x, base + 14, lab[i], { a: 'middle', size: 8, wt: 700, c: i < 3 ? C.dim : C.acc }); });
  s += ln(22, base + 22, 162, base + 22, { c: C.dim, w: WT }) + tx(92, base + 34, 'Lot A · 3 tailles', { a: 'middle', size: 7.5, c: C.dim, wt: 600 });
  s += ln(178, base + 22, 318, base + 22, { c: C.acc, w: WT }) + tx(248, base + 34, 'Lot B · 3 tailles', { a: 'middle', size: 7.5, c: C.acc, wt: 600 });
  s += tx(170, 16, '1 groupe = 6 tailles différentes', { a: 'middle', size: 8.5, wt: 700 });
  return svg(340, 276, s);
}

/* ---------- mousse ---------- */
function stipple(cx, cy, r1, r2, n, k) {
  var s = '', seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (var i = 0; i < n; i++) {
    var a = rnd() * 2 * Math.PI, rr = Math.sqrt(r1 * r1 + rnd() * (r2 * r2 - r1 * r1));
    s += cr(cx + rr * Math.cos(a), cy + rr * Math.sin(a) * (k || 1), 1.6, { f: C.greenD, c: 'none' });
  }
  return s;
}
function planMousse() {
  var k = 3.7, cx = 170, cy = 138, s = '';
  s += cr(cx, cy, 33 * k, { f: C.green, c: C.ink }) + stipple(cx, cy, 7 * k, 32 * k, 220) + cr(cx, cy, 6.6 * k, { f: C.paper, c: C.ink });
  s += cr(cx, cy, 6.5 * k, { f: C.white });
  s += cr(cx, cy, 15 * k, { c: C.ink, w: W, d: '4 3' });
  s += chain([[cx - 33 * k, cy], [cx - 15 * k, cy], [cx + 15 * k, cy], [cx + 33 * k, cy]], ['15–20', 'miroir 30', '15–20'], 138);
  s += lead(cx, cy, 250, 52, 'plateau', {});
  s += lead(cx + 15 * k * 0.5, cy - 15 * k * 0.866, 250, 22, 'bord du miroir', {});
  s += lead(cx - 26 * k, cy - 14 * k, 25, 22, 'mousse', { c: C.greenD, wt: 700 });
  return svg(340, 300, s);
}
function coupeMousse() {
  var s = '', k = 4.6, cx = 170, y = 120, H = D.hatch(C.ink);
  s += rc(5, y, 330, 8, { f: H.url });
  // mousse
  var d = 'M' + (cx - 33 * k) + ' ' + y;
  for (var i = 0; i <= 12; i++) { var x = cx - 33 * k + i * (26.5 * k / 12); d += ' Q ' + (x + 3) + ' ' + (y - 16 - (i % 2) * 4) + ' ' + (x + 26.5 * k / 12) + ' ' + y; }
  s += pa(d + 'Z', { f: C.green });
  d = 'M' + (cx + 6.5 * k) + ' ' + y;
  for (i = 0; i <= 12; i++) { x = cx + 6.5 * k + i * (26.5 * k / 12); d += ' Q ' + (x + 3) + ' ' + (y - 16 - (i % 2) * 4) + ' ' + (x + 26.5 * k / 12) + ' ' + y; }
  s += pa(d + 'Z', { f: C.green });
  // plateau + miroir
  s += rc(cx - 6.5 * k, y - 18.4, 13 * k, 18.4, { f: C.white });
  s += rc(cx - 15 * k, y - 21.6, 30 * k, 3.2, { f: C.glass });
  s += dim(cx + 15 * k, y - 22, cx + 33 * k, y - 22, '15–20', -26);
  s += lead(cx - 22 * k, y - 10, 30, 40, 'mousse', { c: C.greenD, wt: 700 });
  s += lead(cx - 11 * k, y - 20, 90, 40, 'miroir', {});
  s += lead(cx, y - 8, 200, 168, 'plateau', {});
  s += lead(cx - 10 * k, y - 4, 40, 168, 'sous le miroir', { c: C.acc, wt: 700 });
  return svg(340, 186, s, H.def);
}

/* ---------- centre de table : éclaté iso ---------- */
function eclate(assembled) {
  var P = D.ISO(150, assembled ? 168 : 322, 1.75), s = '', g = assembled ? [0, 0, 0, 0] : [0, 26, 52, 80];
  var zt = 0, zm = 3 + g[1], zp = 3 + g[2], zmi = 7 + g[2] + (assembled ? 0 : 18), zb = zmi + 0.4 + (assembled ? 0 : 28);
  var axis = function (x, y, za, zb2) { var a = P(x, y, za), b = P(x, y, zb2); return ln(a[0], a[1], b[0], b[1], { c: C.dim, w: WT, d: '2 3' }); };
  // table
  s += D.isoCyl(P, 0, 0, -3, 3, 40, { f: C.white });
  // mousse
  s += D.isoRing(P, 0, 0, zm, 7, 33, { f: C.green, c: C.ink });
  // plateau
  s += D.isoCyl(P, 0, 0, zp, 4, 6.5, { f: '#3A3A3A', top: '#555', c: C.ink });
  if (!assembled) s += axis(0, 0, 0, zb + 40);
  // miroir + vis
  s += D.isoCyl(P, 0, 0, zmi, 0.6, 15, { f: C.glass });
  var vis = VIS.map(function (v) { var r = v[0] * 0.12; return [r * Math.cos(v[1] * deg), r * Math.sin(v[1] * deg)]; });
  vis.sort(function (a, b) { return (a[0] + a[1]) - (b[0] + b[1]); });
  vis.forEach(function (v) { var a = P(v[0], v[1], zmi + 0.6), b = P(v[0], v[1], zmi + 6.6); s += ln(a[0], a[1], b[0], b[1], { w: W }); });
  // bougeoirs + bougies
  var hs = [22, 18, 26, 14, 20, 16];
  vis.forEach(function (v, i) {
    if (!assembled) s += axis(v[0], v[1], zmi + 6.6, zb);
    var h = hs[i], a = P(v[0], v[1], zb), b = P(v[0], v[1], zb + h);
    s += rc(a[0] - 1.3, b[1], 2.6, a[1] - b[1], { f: C.metal, w: WT });
    s += D.isoCircle(P, v[0], v[1], zb + h, 1.9, { f: C.metal, w: WT });
    s += D.isoCyl(P, v[0], v[1], zb + h, 24.5, 1.1, { f: C.wine, w: WT });
  });
  var lx = 262;
  if (!assembled) {
    var b0 = P(0, 15, zb + 30); s += lead(b0[0] + 8, b0[1], lx, 30, 'bougeoirs + bougies', { wt: 700 });
    var m0 = P(15, 0, zmi + 0.3); s += lead(m0[0], m0[1], lx, m0[1] - 18, 'miroir + vis', { wt: 700 });
    var p0 = P(6.5, 0, zp + 2); s += lead(p0[0], p0[1], lx, p0[1] - 4, 'plateau', { wt: 700 });
    var r0 = P(30, 0, zm); s += lead(r0[0], r0[1], lx, r0[1] + 6, 'mousse', { wt: 700, c: C.greenD });
    var t0 = P(40, 0, -1.5); s += lead(t0[0], t0[1], lx, t0[1] + 14, 'table', {});
  } else {
    var c0 = P(0, 15, zb + 30); s += lead(c0[0] + 8, c0[1], lx, 40, 'Résultat', { wt: 700 });
  }
  return svg(340, assembled ? 230 : 380, s);
}

/* ---------- couronne ---------- */
function isoCouronne() {
  var P = D.ISO(170, 96, 0.36), s = '', R0 = 200, H0 = 30, n = 48;
  var pt = function (a, z) { return P(R0 * Math.cos(a), R0 * Math.sin(a), z); };
  // arrière (pointillé), avant (plein)
  for (var i = 0; i < n; i++) {
    var a = i / n * 2 * Math.PI, front = Math.cos(a - Math.PI / 4) > 0, p1 = pt(a, 0), p2 = pt(a, H0);
    s += ln(p1[0], p1[1], p2[0], p2[1], { w: WT, op: front ? 1 : 0.3 });
  }
  [0, 15, 30].forEach(function (z) { s += D.isoCircle(P, 0, 0, z, R0, { w: z === 15 ? WT : W }); });
  [0.2, 1.75, 3.3, 4.85].forEach(function (a, i) { var p = pt(a, 15); s += cr(p[0], p[1], 3, { f: C.acc, c: 'none' }); });
  var j = pt(0.2, 15); s += loupe(j[0], j[1], 11, 'D');
  var h1 = pt(Math.PI * 0.75, 0), h2 = pt(Math.PI * 0.75, H0);
  s += dim(h1[0], h1[1], h2[0], h2[1], '30 cm', -22);
  s += lead(pt(2.6, 30)[0], pt(2.6, 30)[1], 30, 22, 'grille', {});
  s += cr(30, 186, 3, { f: C.acc, c: 'none' }) + tx(40, 189, 'jonction = serflex blanc', { size: 8 });
  return svg(340, 200, s);
}
function planCouronne() {
  var s = '', cx = 170, cy = 128, r = 105;
  s += cr(cx, cy, r, { w: 2.2 }) + cr(cx, cy, r - 3, { w: WT });
  for (var i = 0; i < 4; i++) { var a = (20 + i * 90) * deg; s += cr(cx + r * Math.cos(a), cy + r * Math.sin(a), 3.4, { f: C.acc, c: 'none' }); }
  s += dim(cx - r, cy, cx + r, cy, 'Ø 4,00 m', 0, { noExt: true });
  s += ln(cx, cy - 4, cx, cy + 4, { c: C.dim, w: WT });
  s += lead(cx + r * Math.cos(20 * deg), cy + r * Math.sin(20 * deg), 300, 210, 'jonction', { c: C.acc, wt: 700 });
  s += tx(cx, 252, 'au sol', { a: 'middle', size: 8, wt: 600 });
  return svg(340, 262, s);
}
function elevBande() {
  var s = '', x0 = 20, y0 = 40, w = 270, h = 90, m = 15;
  s += rc(x0, y0, w, h, { f: C.white });
  for (var x = x0; x <= x0 + w; x += m) s += ln(x, y0, x, y0 + h, { w: WT });
  for (var y = y0; y <= y0 + h; y += m) s += ln(x0, y, x0 + w, y, { w: WT });
  var jx = x0 + 135;
  s += ln(jx, y0 - 8, jx, y0 + h + 8, { c: C.acc, w: W, d: '5 3' });
  [y0 + 15, y0 + 45, y0 + 75].forEach(function (yy) { s += rc(jx - 5, yy - 3, 10, 6, { f: C.white, c: C.acc, r: 2 }); });
  s += dim(x0 + w, y0, x0 + w, y0 + h, '30 cm', -18);
  s += lead(jx + 5, y0 + 75, 230, y0 + h + 30, '3 serflex par jonction', { c: C.acc, wt: 700 });
  s += lead(x0 + 30, y0 + 30, 40, y0 + h + 30, 'plaque de grille', {});
  return svg(340, 170, s);
}
function detailSerflex() {
  var s = '', y = 110;
  [60, 110, 160].forEach(function (yy) { s += ln(20, yy, 160, yy, { w: 2.4 }); s += ln(140, yy + 4, 320, yy + 4, { w: 2.4 }); });
  s += ln(40, 40, 40, 180, { w: 2.4 }) + ln(300, 44, 300, 184, { w: 2.4 });
  s += el(150, y + 2, 16, 10, { c: C.acc, w: 2.4 }) + ln(166, y + 2, 196, y - 22, { c: C.acc, w: 2.4 });
  s += cr(196, y - 22, 2, { f: C.acc, c: 'none' });
  s += lead(166, y + 2, 250, 60, 'serflex serré', { c: C.acc, wt: 700 });
  s += lead(196, y - 22, 250, 30, 'couper le bout', { c: C.acc });
  s += lead(100, 160, 60, 200, 'plaque 1', {}) + lead(220, 164, 250, 200, 'plaque 2', {});
  return svg(340, 215, s);
}
function branche(x, y, dir, o) {
  // branche de sapin en ligne : tige + aiguilles
  o = o || {};
  var s = '', L = 70, ex = x + dir * L, ey = y + 22;
  s += ln(x, y, ex, ey, { w: W, c: o.c, op: o.op });
  for (var i = 1; i < 8; i++) {
    var t = i / 8, px = x + (ex - x) * t, py = y + (ey - y) * t;
    s += ln(px, py, px + dir * 7, py - 9, { w: WT, c: o.c, op: o.op }) + ln(px, py, px + dir * 7, py + 9, { w: WT, c: o.c, op: o.op });
  }
  return s;
}
function coucheCouronne(n) {
  var s = '', cx = 170, y0 = 30, H = D.hatch(C.ink), old = function (k) { return k < n ? 0.35 : 1; };
  s += rc(cx - 2.5, y0, 5, 160, { f: H.url });
  for (var k = 0; k < 5; k++) { var y = y0 + 8 + k * 30; s += branche(cx, y, -1, { op: old(0), c: n === 0 ? C.ink : C.ink }) + branche(cx, y, 1, { op: old(0) }); }
  if (n >= 1) [[-52, 52], [48, 82], [-40, 120], [56, 140], [-10, 30], [20, 170]].forEach(function (p) {
    s += el(cx + p[0], y0 + p[1], 14, 7, { f: C.green, op: old(1) }) + ln(cx + p[0] - 12, y0 + p[1], cx + p[0] + 12, y0 + p[1], { w: WT, op: old(1) });
  });
  if (n >= 2) [[-62, 70], [60, 110], [-30, 150], [36, 44], [70, 160]].forEach(function (p) {
    s += cr(cx + p[0], y0 + p[1], 8, { f: C.white, op: old(2) }) + pa('M' + (cx + p[0] - 4) + ' ' + (y0 + p[1] - 3) + ' a5 5 0 0 1 4 -3', { w: WT, op: old(2) }) + ln(cx + p[0], y0 + p[1] - 8, cx + p[0], y0 + p[1] - 13, { w: WT, op: old(2) });
  });
  if (n >= 3) s += pa('M' + (cx - 90) + ' ' + (y0 + 40) + ' Q ' + cx + ' ' + (y0 + 100) + ' ' + (cx + 90) + ' ' + (y0 + 60) + ' M' + (cx - 90) + ' ' + (y0 + 130) + ' Q ' + cx + ' ' + (y0 + 90) + ' ' + (cx + 90) + ' ' + (y0 + 150), { w: W, d: '1 4', op: old(3), c: C.ink });
  if (n >= 4) for (var j = 0; j < 10; j++) { var lx = cx - 80 + (j % 5) * 40, ly = y0 + 30 + Math.floor(j / 5) * 90; s += cr(lx, ly, 3.2, { f: '#FFD66B' }) + ln(lx - 6, ly, lx - 9, ly, { w: WT }) + ln(lx + 6, ly, lx + 9, ly, { w: WT }); }
  var labels = ['sapin des 2 côtés', 'lierre · houx · gui', 'boules · fleurs', 'guirlandes brillantes', 'guirlande lumineuse'];
  s += lead(cx + 2.5, y0 + 4, 290, y0 - 12, 'grille', {});
  return svg(340, 206, s, H.def);
}

/* ---------- couronne : montage de la structure (4 étapes) ---------- */
var PAS = 30.75, NP = 41;
function panelIso(P, x, y, ux, uy, w, h, o) {
  o = o || {};
  var q = function (t, z) { return P(x + ux * t, y + uy * t, z); }, s = '', n = o.n || 5;
  s += pl([q(0, 0), q(w, 0), q(w, h), q(0, h)], { close: true, f: o.f || C.white, c: C.ink, w: W, op: o.op });
  for (var i = 1; i < n; i++) {
    var a = q(w * i / n, 0), b = q(w * i / n, h); s += ln(a[0], a[1], b[0], b[1], { w: WT, op: o.op });
    a = q(0, h * i / n); b = q(w, h * i / n); s += ln(a[0], a[1], b[0], b[1], { w: WT, op: o.op });
  }
  return s;
}
function connecteur(px, py, r) { return cr(px, py, r || 2.6, { f: C.ink, c: 'none' }); }

function crKit() {
  var P = D.ISO(56, 150, 2.3), s = '';
  for (var k = 3; k >= 0; k--) s += panelIso(P, 0, -k * 6, 1, 0, 30, 30, { n: 6 });
  var a = P(0, 0, 0), b = P(30, 0, 0), c = P(0, 0, 30);
  s += dim(a[0], a[1], b[0], b[1], '30 cm', 12, { textSide: 1 });
  s += dim(a[0], a[1], c[0], c[1], '30 cm', -12);
  s += tag(100, 222, '× ' + NP + ' panneaux', { a: 'middle' });
  // connecteurs
  var Q = D.ISO(270, 110, 2.4);
  for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) s += D.isoBox(Q, i * 6, j * 6, 0, 3, 3, 3, { f1: '#5A6355', f2: C.ink, f3: '#2E382A', c: C.ink });
  s += tag(272, 222, '× ' + (2 * NP) + ' connecteurs', { a: 'middle' });
  return svg(340, 236, s);
}

function crLigne() {
  var P = D.ISO(22, 58, 1.2), s = '', H = 30, pos = [0, 1, 2, 3, 4, null, NP - 2, NP - 1], x = 0, joints = [];
  var xs = [];
  pos.forEach(function (n) {
    if (n === null) { x += 26; return; }
    xs.push([x, n]); x += PAS;
  });
  xs.forEach(function (e) { s += panelIso(P, e[0], 0, 1, 0, PAS - 0.75, H, { n: 4 }); });
  // connecteurs aux jonctions (entre panneaux qui se touchent)
  xs.forEach(function (e, i) {
    if (i === 0 || xs[i - 1][1] !== e[1] - 1) return;
    var t = P(e[0] - 0.4, 0, H), b = P(e[0] - 0.4, 0, 0);
    s += connecteur(t[0], t[1]) + connecteur(b[0], b[1]);
  });
  // coupure
  var g = xs[4][0] + PAS + 13;
  [-5, 5].forEach(function (d) {
    var p1 = P(g + d - 3, 0, -4), p2 = P(g + d, 0, 12), p3 = P(g + d - 4, 0, 20), p4 = P(g + d, 0, 34);
    s += pl([p1, p2, p3, p4], { w: W });
  });
  var m = P(g, 0, 15); s += tx(m[0] + 2, m[1] + 4, '…', { a: 'middle', size: 12 });
  // numéros
  xs.forEach(function (e) { var c = P(e[0] + PAS / 2, 0, 0); s += tx(c[0], c[1] + 14, e[1] + 1, { a: 'middle', size: 7.5, c: '#6B7468' }); });
  // cote totale
  var A = P(0, 0, H), B = P(x - 0.75, 0, H);
  s += dim(A[0], A[1], B[0], B[1], NP + ' panneaux · 12,60 m', -16);
  var j = P(3 * PAS - 0.4, 0, H);
  s += lead(j[0], j[1], 250, 112, 'Connecteur en haut', {});
  var jb = P(3 * PAS - 0.4, 0, 0);
  s += lead(jb[0], jb[1], 200, 226, 'Connecteur en bas', {});
  return svg(340, 250, s);
}

function crCercle() {
  var P = D.ISO(170, 104, 0.57), s = '', R0 = 200, H = 30, da = 2 * Math.PI / NP, gapC = Math.PI / 4, gap = 2;
  var segs = [];
  for (var i = 0; i < NP; i++) {
    var a0 = gapC + (gap / 2 + i) * da;
    if (i > NP - 1 - gap) break;
    segs.push(a0);
  }
  var pt = function (a, z) { return P(R0 * Math.cos(a), R0 * Math.sin(a), z); };
  segs.sort(function (a, b) { return (Math.cos(a) + Math.sin(a)) - (Math.cos(b) + Math.sin(b)); });
  segs.forEach(function (a0) {
    var a1 = a0 + da * 0.98, front = Math.cos(a0 + da / 2 - Math.PI / 4) > 0;
    s += pl([pt(a0, 0), pt(a1, 0), pt(a1, H), pt(a0, H)], { close: true, f: C.white, w: W });
    var m0 = pt((a0 + a1) / 2, 0), m1 = pt((a0 + a1) / 2, H); s += ln(m0[0], m0[1], m1[0], m1[1], { w: WT });
    if (front) { var t = pt(a0, H), b = pt(a0, 0); s += connecteur(t[0], t[1], 2) + connecteur(b[0], b[1], 2); }
  });
  // flèches de fermeture
  var e1 = gapC - (gap / 2) * da + 2 * Math.PI, e2 = gapC + (gap / 2) * da;
  var A1 = pt(e1 - 0.32, H + 12), A2 = pt(e1 - 0.02, H + 12), B1 = pt(e2 + 0.32, H + 12), B2 = pt(e2 + 0.02, H + 12);
  s += arrowL(A1[0], A1[1], A2[0], A2[1], { c: C.ink, w: 1.6 }) + arrowL(B1[0], B1[1], B2[0], B2[1], { c: C.ink, w: 1.6 });
  var mid = pt(gapC, -4); s += tx(mid[0], mid[1] + 22, 'Relier le dernier au premier', { a: 'middle', size: 8 });
  // diamètre
  var d1 = P(-141.4, 141.4, 0), d2 = P(141.4, -141.4, 0);
  s += dim(d1[0], d1[1], d2[0], d2[1], 'Ø 4,00 m', 0, { noExt: true });
  // loupe sur une jonction avant
  var aj = gapC + (gap / 2 + 5) * da, J = pt(aj, H / 2);
  s += loupe(J[0], J[1], 15, 'A');
  return svg(340, 250, s);
}

function crJonction() {
  var s = '', y0 = 50, y1 = 244, k = (y1 - y0) / 30, xj = 150;
  // panneaux (coupés à gauche et à droite)
  var mesh = function (xa, xb) {
    var t = '';
    for (var x = xa; x <= xb + 0.1; x += 5 * k) t += ln(x, y0, x, y1, { w: WT });
    for (var y = y0; y <= y1 + 0.1; y += 5 * k) t += ln(xa, y, xb, y, { w: WT });
    return t;
  };
  s += mesh(xj - 4 - 3 * 5 * k, xj - 4) + mesh(xj + 4, xj + 4 + 3 * 5 * k);
  s += ln(xj - 4, y0, xj - 4, y1, { w: 2.2 }) + ln(xj + 4, y0, xj + 4, y1, { w: 2.2 });
  s += ln(xj - 4 - 3 * 5 * k, y0, xj - 4, y0, { w: 2.2 }) + ln(xj - 4 - 3 * 5 * k, y1, xj - 4, y1, { w: 2.2 });
  s += ln(xj + 4, y0, xj + 4 + 3 * 5 * k, y0, { w: 2.2 }) + ln(xj + 4, y1, xj + 4 + 3 * 5 * k, y1, { w: 2.2 });
  // connecteurs
  s += rc(xj - 13, y0 - 12, 26, 24, { f: C.ink, r: 4 }) + rc(xj - 13, y1 - 12, 26, 24, { f: C.ink, r: 4 });
  // serflex
  [y0 + 24, y1 - 24].forEach(function (y) {
    s += el(xj, y, 14, 4.5, { c: C.acc, w: 2.4 }) + ln(xj + 13, y + 1, xj + 26, y + 7, { c: C.acc, w: 2.4 });
  });
  s += lead(xj + 13, y0, 272, 18, 'Connecteur', {});
  s += lead(xj + 14, y0 + 24, 272, 72, 'Serflex en haut', { c: C.acc, wt: 700 });
  s += lead(xj + 14, y1 - 24, 272, 222, 'Serflex en bas', { c: C.acc, wt: 700 });
  s += lead(xj + 13, y1, 272, 262, 'Connecteur', {});
  s += tx(xj - 4 - 7.5 * 5 * k / 5 * 1, y1 + 30, 'Panneau 1', { a: 'middle', size: 8 }) + tx(xj + 4 + 1.5 * 5 * k, y1 + 30, 'Panneau 2', { a: 'middle', size: 8 });
  return svg(340, 286, s);
}

function crSerflex() {
  var s = '', yT = 40, yB = 140, steps = [['1. Entourer', 0], ['2. Serrer', 1], ['3. Couper', 2]];
  steps.forEach(function (st, i) {
    var cx = 58 + i * 112;
    s += ln(cx - 5, yT, cx - 5, yB, { w: 2.2 }) + ln(cx + 5, yT, cx + 5, yB, { w: 2.2 });
    var y = 90;
    if (i === 0) s += el(cx, y, 18, 8, { c: C.acc, w: 2.4 }) + ln(cx + 18, y, cx + 40, y - 18, { c: C.acc, w: 2.4 });
    if (i === 1) { s += el(cx, y, 9, 3.5, { c: C.acc, w: 2.4 }) + ln(cx + 9, y, cx + 34, y + 10, { c: C.acc, w: 2.4 }); s += arrowL(cx + 38, y + 12, cx + 50, y + 17, { c: C.ink }); }
    if (i === 2) { s += el(cx, y, 9, 3.5, { c: C.acc, w: 2.4 }) + ln(cx + 9, y, cx + 14, y + 2, { c: C.acc, w: 2.4 }); s += ln(cx + 17, y - 6, cx + 17, y + 10, { c: C.ink, w: WT, d: '2 2' }); s += tx(cx + 22, y + 22, '✂', { size: 11, a: 'start' }); }
    s += tx(cx, yB + 22, st[0], { a: 'middle', size: 8.5, wt: 600 });
  });
  return svg(340, 176, s);
}

/* ---------- numéros de table : élévation ---------- */
function elevPlafond() {
  var s = '', x = 150, fl = 330, ce = 34, H = D.hatch(C.ink);
  s += rc(20, fl, 300, 8, { f: H.url }) + rc(20, ce - 8, 300, 8, { f: H.url });
  s += tx(318, fl + 22, 'sol', { a: 'end', size: 7.5, wt: 600 }) + tx(318, ce - 14, 'plafond', { a: 'end', size: 7.5, wt: 600 });
  // gommette + laser
  s += rc(x - 10, fl - 1.5, 20, 3, { f: C.dim, c: 'none' });
  s += rc(x - 9, fl - 20, 18, 17, { f: C.white, r: 2 }) + cr(x, fl - 20, 2, { f: C.acc, c: 'none' });
  s += ln(x, fl - 22, x, ce + 2, { c: C.acc, w: W, d: '5 4' });
  // agrafes + fil
  s += lead(x + 6, ce + 2, 250, ce + 24, '2 agrafes', { wt: 700 });
  s += ln(x + 4, ce + 2, x + 4, fl - 110, { c: C.ink, w: WT });
  s += cr(x + 4, fl - 100, 9, { f: C.white }) + tx(x + 4, fl - 97, '5', { a: 'middle', size: 9, wt: 700, c: C.acc });
  s += dim(x + 4, fl - 100, x + 4, fl, '1,60 m', -70);
  s += lead(x - 6, fl - 60, 40, fl - 40, 'laser', { c: C.acc, wt: 700 });
  s += lead(x + 4, 170, 40, 150, 'fil de nylon', {});
  s += lead(x + 13, fl - 100, 40, fl - 110, 'médaille', { wt: 700 });
  s += lead(x - 10, fl, 40, fl - 14, 'Point mesuré au sol', { c: C.dim });
  return svg(340, 352, s, H.def);
}
function detailAgrafes() {
  var s = '', H = D.hatch(C.ink), y = 60, x = 170;
  s += rc(20, y - 16, 300, 16, { f: H.url });
  s += ln(x, y, x, 200, { w: W });
  s += pl([[x - 40, y + 2], [x - 40, y + 14], [x - 8, y + 14], [x - 8, y + 2]], { w: 2 });
  s += pl([[x + 8, y + 2], [x + 8, y + 14], [x + 40, y + 14], [x + 40, y + 2]], { w: 2 });
  s += pa('M' + x + ' ' + (y + 6) + ' q -12 6 0 12', { w: W });
  s += lead(x + 40, y + 10, 270, y + 40, '2 agrafes', { wt: 700 });
  s += lead(x, y + 90, 270, y + 100, 'fil de nylon', {});
  s += cr(x, 214, 13, { f: C.white }) + tx(x, 218, '5', { a: 'middle', size: 11, wt: 700, c: C.acc });
  s += cr(x, 197, 3, { w: WT });
  s += lead(x + 13, 214, 270, 214, 'nœud + médaille', { wt: 700 });
  return svg(340, 236, s, H.def);
}

G.FIG = {
  planTables: function () { return planTables('cotes'); }, planNums: function () { return planTables('nums'); }, isoGommette: isoGommette,
  isoNappe: isoNappe, planNappes: planNappes, frigo: frigo,
  isoPiles: isoPiles, planDos: planDos, detailPatin: detailPatin, planDessus: planDessus, coupeMiroir: coupeMiroir, detailVis: detailVis,
  elevBougeoir: elevBougeoir, detailCoupelle: detailCoupelle, groupe: groupe,
  planMousse: planMousse, coupeMousse: coupeMousse,
  eclate: function () { return eclate(false); }, assemble: function () { return eclate(true); },
  isoCouronne: isoCouronne, planCouronne: planCouronne, elevBande: elevBande, detailSerflex: detailSerflex, couche: coucheCouronne,
  crKit: crKit, crLigne: crLigne, crCercle: crCercle, crJonction: crJonction, crSerflex: crSerflex,
  ceremonie: planCeremonie, rangeeBancs: rangeeBancs, elevPlafond: elevPlafond, detailAgrafes: detailAgrafes
};
})(window);
