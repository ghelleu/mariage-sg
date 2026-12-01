/* Préparation S&G · figures ajoutées (couronne habillée, suspension, murs, menu) */
(function (G) {
'use strict';
var D = G.D, C = D.C, W = D.W, WT = D.WT;
var ln = D.ln, pl = D.pl, pa = D.pa, cr = D.cr, el = D.el, rc = D.rc, tx = D.tx, svg = D.svg, dim = D.dim, chain = D.chain, lead = D.lead, loupe = D.loupe, tag = D.tag, arrowL = D.arrowL;
var deg = Math.PI / 180, YEL = '#FFD66B';

/* ---------- C02 : un segment de couronne, couche par couche (iso) ---------- */
var PAS = 30.75;
function brIso(P, x, z, side, o) {
  // branche de sapin fixée sur la grille : tige + aiguilles, toutes dans le même sens
  var a = P(x, 0, z), b = P(x + 17, side * 10, z - 3), s = '', op = o.op;
  s += ln(a[0], a[1], b[0], b[1], { w: W, op: op });
  for (var i = 1; i < 8; i++) {
    var t = i / 8, px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t;
    s += ln(px, py, px + 5, py - 5, { w: WT, op: op, c: C.greenD }) + ln(px, py, px + 5, py + 5, { w: WT, op: op, c: C.greenD });
  }
  s += el(a[0], a[1], 3.2, 1.8, { c: C.greenD, w: 1.6, op: op });
  return s;
}
function crSegment(n) {
  var P = D.ISO(30, 128, 2.95), s = '', L = 3 * PAS, H = 30;
  var op = function (k) { return k < n ? 0.3 : 1; };
  var pts = [[8, 8], [8, 22], [31, 15], [54, 8], [54, 22], [77, 15]];
  // derrière la grille : sapin côté intérieur
  pts.forEach(function (q) { s += brIso(P, q[0], q[1], -1, { op: op(0) * 0.4 }); });
  // grille (ajourée)
  for (var i = 0; i < 3; i++) {
    var x0 = i * PAS, q = function (t, z) { return P(x0 + t, 0, z); };
    s += pl([q(0, 0), q(PAS - 0.8, 0), q(PAS - 0.8, H), q(0, H)], { close: true, w: W });
    for (var j = 1; j < 5; j++) {
      var a = q((PAS - 0.8) * j / 5, 0), b = q((PAS - 0.8) * j / 5, H); s += ln(a[0], a[1], b[0], b[1], { w: WT });
      a = q(0, H * j / 5); b = q(PAS - 0.8, H * j / 5); s += ln(a[0], a[1], b[0], b[1], { w: WT });
    }
  }
  // devant : sapin côté extérieur
  pts.forEach(function (q) { s += brIso(P, q[0], q[1], 1, { op: op(0) }); });
  // 1. lierre, houx, gui
  if (n >= 1) [[14, 6, 26], [40, 8, 6], [62, 7, 26], [84, 8, 9], [24, 9, 14], [70, 10, 17]].forEach(function (q) {
    var c = P(q[0], q[1], q[2]);
    s += el(c[0], c[1], 9, 4.5, { f: C.green, op: op(1) }) + ln(c[0] - 8, c[1], c[0] + 8, c[1], { w: WT, op: op(1) });
  });
  // 2. boules et fleurs
  if (n >= 2) {
    [[20, 12, 22], [48, 12, 11], [80, 12, 24]].forEach(function (q) {
      var c = P(q[0], q[1], q[2]);
      s += cr(c[0], c[1], 6.5, { f: C.white, op: op(2) }) + pa('M' + (c[0] - 3) + ' ' + (c[1] - 2.5) + ' a4 4 0 0 1 3 -2.5', { w: WT, op: op(2) });
    });
    [[34, 12, 27], [66, 12, 5]].forEach(function (q) {
      var c = P(q[0], q[1], q[2]), f = '';
      for (var k = 0; k < 5; k++) { var a = k * 72 * deg; f += cr(c[0] + 3.6 * Math.cos(a), c[1] + 3.6 * Math.sin(a), 2.6, { f: C.accT, w: WT, op: op(2) }); }
      s += f + cr(c[0], c[1], 1.6, { f: C.ink, c: 'none', op: op(2) });
    });
  }
  // 3. guirlandes brillantes
  if (n >= 3) {
    var d = '';
    for (var t = 0; t <= 24; t++) { var x = t / 24 * L, z = 15 + 9 * Math.sin(t / 24 * 4 * Math.PI), c = P(x, 13, z); d += (t ? ' L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }
    s += pa(d, { w: 2.2, d: '1 3.5', op: op(3) });
  }
  // 4. guirlande lumineuse
  if (n >= 4) {
    var d2 = '', bulbs = '';
    for (var u = 0; u <= 30; u++) {
      var x2 = u / 30 * L, z2 = 15 - 10 * Math.sin(u / 30 * 3 * Math.PI), c2 = P(x2, 15, z2);
      d2 += (u ? ' L' : 'M') + c2[0].toFixed(1) + ' ' + c2[1].toFixed(1);
      if (u % 3 === 1) bulbs += cr(c2[0], c2[1], 3, { f: YEL });
    }
    s += pa(d2, { w: WT }) + bulbs;
  }
  // repères
  var lab = ['Sapin + serflex verts', 'Lierre, houx, gui', 'Boules et fleurs', 'Guirlandes brillantes', 'Guirlande lumineuse'];
  var at = [P(54, 0, 8), P(40, 8, 6), P(48, 12, 11), P(46, 13, 15), P(L - 12, 15, 12)][n];
  s += lead(at[0], at[1], 220, 286, lab[n], { wt: 700 });
  var gl = P(0, 0, H); s += lead(gl[0], gl[1], 20, 22, 'Grille', {});
  if (n === 0) { var sf = P(8, 0, 22); s += lead(sf[0], sf[1], 150, 20, 'Des deux côtés de la grille', { c: C.acc, wt: 700 }); }
  s += tag(76, 300, 'Même chose tout le tour', { a: 'middle' });
  return svg(340, 314, s);
}

/* ---------- C03 : suspension de la couronne ---------- */
function c3Fils() {
  var s = '', x0 = 30, x1 = 310, y = 54;
  s += ln(x0, y, x1, y, { w: W });
  s += dim(x0, y, x1, y, '5,00 m', -16);
  s += tag(170, y + 30, '× 16 fils', { a: 'middle' });
  // plié en deux
  var y2 = 140, xm = 170;
  s += ln(xm - 140, y2, xm, y2, { w: W }) + ln(xm - 140, y2 + 12, xm, y2 + 12, { w: W });
  s += pa('M' + xm + ' ' + y2 + ' a6 6 0 0 1 0 12', { w: W });
  s += dim(xm - 140, y2 + 12, xm + 6, y2 + 12, '2,50 m', 18);
  s += lead(xm + 6, y2 + 6, 250, y2 - 14, 'Plié au milieu', { c: C.acc, wt: 700 });
  s += lead(xm - 140, y2, 40, y2 - 22, '2 brins', {});
  return svg(340, 196, s);
}
function c3Iso() {
  var P = D.ISO(170, 170, 0.55), s = '', R0 = 200, H = 30, Z = 210, n = 16;
  var pt = function (a, z) { return P(R0 * Math.cos(a), R0 * Math.sin(a), z); };
  var top = P(0, 0, H + Z);
  var order = [];
  for (var i = 0; i < n; i++) order.push(i * 2 * Math.PI / n + Math.PI / 16);
  order.sort(function (a, b) { return (Math.cos(a) + Math.sin(a)) - (Math.cos(b) + Math.sin(b)); });
  // anneau
  s += D.isoCircle(P, 0, 0, 0, R0, { w: W }) + D.isoCircle(P, 0, 0, H, R0, { w: W });
  var l1 = pt(Math.PI * 0.75, 0), l2 = pt(Math.PI * 0.75, H), r1 = pt(-Math.PI * 0.25, 0), r2 = pt(-Math.PI * 0.25, H);
  s += ln(l1[0], l1[1], l2[0], l2[1], { w: W }) + ln(r1[0], r1[1], r2[0], r2[1], { w: W });
  // 32 brins
  order.forEach(function (a) {
    var front = Math.cos(a - Math.PI / 4) > 0, p = pt(a, H);
    s += ln(p[0] - 1.2, p[1], top[0] - 0.6, top[1] + 6, { w: WT, op: front ? 1 : 0.45 }) + ln(p[0] + 1.2, p[1], top[0] + 0.6, top[1] + 6, { w: WT, op: front ? 1 : 0.45 });
    s += cr(p[0], p[1], 2.4, { f: C.acc, c: 'none' });
  });
  // mousqueton + palan
  s += el(top[0], top[1], 5, 9, { f: C.white, w: W });
  s += ln(top[0], top[1] - 9, top[0], 14, { w: W }) + arrowL(top[0], 40, top[0], 14, { c: C.ink });
  s += lead(top[0] + 5, top[1], 250, top[1] + 14, 'Mousqueton', { wt: 700 });
  s += lead(top[0], 26, 250, 20, 'Vers le palan', {});
  var A = pt(order[order.length - 1], H); s += loupe(A[0], A[1], 10, 'A');
  var B2 = pt(order[order.length - 5], H); s += lead(B2[0], B2[1], 250, 250, '16 points, espacés pareil', { c: C.acc, wt: 700 });
  return svg(340, 262, s);
}
function c3Pli() {
  // détail A : le fil plié passe en boucle sur le fil du haut de la grille
  var s = '', y0 = 150, xa = 40, xb = 300;
  s += ln(xa, y0, xb, y0, { w: 2.6 });
  for (var x = xa + 10; x < xb; x += 52) s += ln(x, y0, x, y0 + 70, { w: WT });
  s += ln(xa, y0 + 52, xb, y0 + 52, { w: WT });
  var cx = 170;
  s += pa('M' + (cx - 8) + ' 30 L' + (cx - 8) + ' ' + y0 + ' a8 8 0 0 0 16 0 L' + (cx + 8) + ' 30', { c: C.acc, w: 1.8 });
  s += lead(cx + 8, y0 + 6, 250, y0 + 44, 'Boucle sous le fil du haut', { c: C.acc, wt: 700 });
  s += lead(cx + 8, 70, 250, 56, '2 brins vers le haut', {});
  s += lead(xa + 20, y0, 40, y0 - 30, 'Haut de la grille', {});
  return svg(340, 236, s);
}
function c3Boucle() {
  // une petite boucle au bout de chaque brin, fermée par un serre-câble
  var s = '', base = 190, cap = ['1. Faire une boucle', '2. Glisser le serre-câble', '3. Serrer'];
  [60, 170, 280].forEach(function (cx, i) {
    s += ln(cx - 3, base, cx - 3, 80, { w: W, c: C.acc });
    if (i === 0) s += pa('M' + (cx - 3) + ' 80 a10 10 0 1 1 10 6 L' + (cx + 5) + ' 120', { w: W, c: C.acc });
    else {
      s += pa('M' + (cx - 3) + ' 80 a10 10 0 1 1 10 6 L' + (cx + 3) + ' 130', { w: W, c: C.acc });
      var sy = i === 1 ? 140 : 100;
      s += rc(cx - 8, sy - 7, 16, 14, { f: C.ink, r: 2 });
      if (i === 1) s += arrowL(cx + 18, sy + 10, cx + 18, sy - 34, { c: C.ink });
    }
    s += tx(cx, base + 20, cap[i], { a: 'middle', size: 8, wt: 600 });
  });
  s += lead(288, 100, 320, 40, 'Serre-câble', { wt: 700 });
  s += tag(170, 236, '32 petites boucles', { a: 'middle' });
  return svg(340, 250, s);
}
function c3Mousqueton() {
  var s = '', cx = 170, ty = 60, by = 160;
  s += ln(cx, 10, cx, ty - 4, { w: W }) + tx(cx + 8, 24, 'Vers le palan', { size: 8 });
  // mousqueton
  s += pa('M' + (cx - 16) + ' ' + ty + ' a16 16 0 0 1 32 0 L' + (cx + 16) + ' ' + by + ' a16 16 0 0 1 -32 0 Z', { f: 'none', w: 2.4 });
  s += ln(cx - 16, ty + 10, cx - 16, by - 10, { w: 4.5, c: C.paper }) + ln(cx - 16, ty + 10, cx - 13, by - 14, { w: W });
  // boucles enfilées
  for (var i = 0; i < 9; i++) {
    var yy = by + 8 - (i % 3) * 3, xx = cx - 10 + i * 2.5, dx = (i - 4) * 16;
    s += el(xx, yy, 4, 6, { c: C.acc, w: WT });
    s += ln(xx, yy + 6, cx + dx, 260, { c: C.acc, w: WT });
  }
  s += lead(cx + 16, 110, 250, 100, 'Mousqueton', { wt: 700 });
  s += lead(cx + 10, by + 10, 250, 200, 'Les 32 boucles', { c: C.acc, wt: 700 });
  s += tx(cx, 284, 'Vers la couronne', { a: 'middle', size: 8 });
  return svg(340, 296, s);
}

/* ---------- T06 : cacher les centres de table sous la table ---------- */
function t6Sous() {
  var s = '', fl = 230, cx = 170, top = 110, rT = 85 * 0.9, H = D.hatch(C.ink);
  s += rc(10, fl, 320, 7, { f: H.url });
  // table
  s += rc(cx - rT, top, 2 * rT, 6, { f: C.white });
  s += ln(cx - rT + 14, top + 6, cx - rT + 8, fl, { w: W }) + ln(cx + rT - 14, top + 6, cx + rT - 8, fl, { w: W });
  // nappe qui tombe presque au sol
  s += pa('M' + (cx - rT - 2) + ' ' + (top - 2) + ' L' + (cx + rT + 2) + ' ' + (top - 2) + ' L' + (cx + rT + 8) + ' ' + (fl - 10) + ' L' + (cx - rT - 8) + ' ' + (fl - 10) + ' Z', { c: C.ink, w: WT, d: '4 3' });
  // sous la table : le centre de table déjà monté (plateau tournant, miroir, bougeoirs et bougies)
  var mw = 64, my = fl - 9;
  s += rc(cx - 18, fl - 6, 36, 6, { f: '#3A3A3A' });
  s += rc(cx - mw / 2, my - 3, mw, 3, { f: C.glass });
  var hs = [34, 28, 24, 20, 16, 13];
  [-26, -16, -6, 4, 14, 24].forEach(function (d, i) {
    var x = cx + d + 1, h = hs[[0, 3, 1, 4, 2, 5][i]];
    s += rc(x - 1.2, my - 3 - h, 2.4, h, { f: C.metal, w: WT });
    s += rc(x - 3, my - 3 - h - 4, 6, 4, { f: C.metal, w: WT });
    s += rc(x - 2.2, my - 3 - h - 16, 4.4, 12, { f: C.wine, w: WT });
  });
  s += lead(cx + 30, my - 26, 200, fl + 54, 'Centre de table déjà monté', { wt: 700 });
  s += lead(cx - 18, fl - 3, 40, fl + 34, 'Plateau tournant', {});
  s += lead(cx - rT - 5, fl - 60, 60, 86, 'Nappe : cache tout', { c: C.acc, wt: 700 });
  s += tag(cx, 40, 'Sous chaque table, au centre', { a: 'middle' });
  return svg(340, 296, s, H.def);
}

/* ---------- D05 : panneaux muraux (élévation) ---------- */
function d5Elev() {
  var k = 16.5, x0 = 15, fl = 120, s = '', H = D.hatch(C.ink);
  var X = function (m) { return x0 + m * k; }, Y = function (m) { return fl - m * k; };
  s += rc(x0, fl, 18.8 * k, 5, { f: H.url });
  s += ln(x0, Y(3.95), X(18.8), Y(3.95), { w: W, d: '6 3' });
  var pos = 1.10, xs = [];
  for (var i = 0; i < 4; i++) { xs.push(pos); pos += 2; }
  pos = 1.10 + 7 + 0.8 + 1.2 + 0.8;
  for (i = 0; i < 4; i++) { xs.push(pos); pos += 2; }
  xs.forEach(function (m) { s += rc(X(m), Y(2.6), k, 1.4 * k, { f: C.accT, c: C.acc }); });
  // porte
  s += rc(X(8.9), Y(2.4), 1.2 * k, 2.4 * k, { f: C.white }) + ln(X(9.5), Y(2.4), X(9.5), fl, { w: WT });
  s += tx(X(9.5), Y(2.4) - 4, 'porte', { a: 'middle', size: 7 });
  s += chain([[X(0), fl], [X(1.1), fl], [X(8.1), fl], [X(10.9), fl], [X(17.9), fl], [X(18.8), fl]], ['1,10', '4 panneaux', 'détail', '4 panneaux', '0,90'], 22);
  s += loupe(X(9.5), Y(1.4), 30, 'A');
  s += dim(X(0), fl + 46, X(18.8), fl + 46, '18,80', 0, { noExt: true });
  s += lead(X(0.5), Y(3.95), 40, 16, 'Bandeau', {});
  s += lead(X(1.6), Y(2.0), 120, 16, 'Panneau 1,00 × 1,40', { c: C.acc, wt: 700 });
  return svg(340, 186, s, H.def);
}
function d5Detail() {
  var k = 48, x0 = 110, fl = 236, s = '', H = D.hatch(C.ink);
  var Y = function (m) { return fl - m * k; };
  s += rc(20, fl, 300, 7, { f: H.url });
  s += ln(20, Y(3.95), 320, Y(3.95), { w: W, d: '6 3' }) + tx(318, Y(3.95) - 5, 'Bandeau', { a: 'end', size: 7.5 });
  s += rc(x0, Y(2.6), 1.0 * k, 1.4 * k, { f: C.accT, c: C.acc });
  s += chain([[x0 + k, fl], [x0 + k, Y(1.2)], [x0 + k, Y(2.6)], [x0 + k, Y(3.95)]], ['1,20', '1,40', '1,35'], 40);
  s += dim(x0, Y(1.2), x0 + k, Y(1.2), '1,00', 14);
  s += dim(60, fl, 60, Y(3.95), '3,95', 0, { noExt: true });
  return svg(340, 256, s, H.def);
}

function d5Porte() {
  var k = 34, x0 = 18, fl = 190, s = '', H = D.hatch(C.ink);
  var X = function (m) { return x0 + (m - 6.1) * k; }, Y = function (m) { return fl - m * k; };
  s += rc(8, fl, 324, 6, { f: H.url });
  [6.1, 10.9].forEach(function (m) { s += rc(X(m), Y(2.6), k, 1.4 * k, { f: C.accT, c: C.acc }); });
  s += rc(X(8.9), Y(2.4), 1.2 * k, 2.4 * k, { f: C.white }) + ln(X(9.5), Y(2.4), X(9.5), fl, { w: WT });
  s += tx(X(9.5), Y(2.4) - 6, 'Porte', { a: 'middle', size: 8 });
  s += chain([[X(7.1), fl], [X(8.1), fl], [X(8.9), fl], [X(10.1), fl], [X(10.9), fl], [X(11.9), fl]], ['1,00', '0,80', '1,20', '0,80', '1,00'], 20);
  s += dim(X(6.1), Y(2.6), X(7.1), Y(2.6), '1,00', -12);
  return svg(340, 226, s, H.def);
}
/* ---------- D11 : néons accrochés aux appliques ---------- */
function d11Coupe() {
  var s = '', wx = 60, H = D.hatch(C.ink), hy = 60, ny = 150, nh = 90;
  s += rc(wx - 12, 10, 12, 290, { f: H.url });
  // applique existante
  s += pa('M' + wx + ' ' + (hy - 6) + ' L' + (wx + 40) + ' ' + hy + ' L' + wx + ' ' + (hy + 10) + ' Z', { f: C.white });
  s += lead(wx + 30, hy + 2, 250, hy - 20, 'Applique existante', {});
  // fil nylon
  var nx = wx + 34;
  s += ln(nx, hy + 2, nx, ny, { w: WT });
  s += lead(nx, 110, 250, 104, 'Fil de nylon', {});
  // néon : haut accroché, bas calé contre le mur
  s += pl([[nx, ny], [wx + 2, ny + nh]], { w: 7, c: C.ink }) + pl([[nx, ny], [wx + 2, ny + nh]], { w: 4.6, c: C.accT });
  s += cr(wx + 2, ny + nh, 3.5, { f: C.acc, c: 'none' });
  s += lead(wx + 4, ny + nh, 250, ny + nh + 20, 'Bas calé contre le mur', { c: C.acc, wt: 700 });
  s += tx(336, ny + nh + 34, 'Le néon ne tourne pas', { a: 'end', size: 7.5, c: C.acc });
  s += lead((nx + wx) / 2 + 4, ny + nh / 2, 250, ny + 30, 'Néon', { wt: 700 });
  s += tx(wx - 6, 316, 'Mur', { a: 'middle', size: 8 });
  return svg(340, 326, s, H.def);
}
function d11Face() {
  var s = '', y = 80, hy = 34;
  [60, 170, 280].forEach(function (x) {
    s += pa('M' + (x - 12) + ' ' + (hy + 6) + ' L' + (x + 12) + ' ' + (hy + 6) + ' L' + x + ' ' + (hy - 6) + ' Z', { f: C.white });
    s += ln(x, hy + 6, x, y, { w: WT });
    s += rc(x - 30, y, 60, 22, { f: C.accT, c: C.acc, r: 11 });
  });
  s += ln(14, y, 326, y, { c: C.acc, w: WT, d: '6 3' });
  s += tx(170, y + 44, 'Tous à la même hauteur', { a: 'middle', size: 8.5, wt: 700, c: C.acc });
  return svg(340, 136, s);
}

/* ---------- D18 : menu et carton du prénom ---------- */
function d18Menu() {
  var s = '', k = 11.5, x0 = 100, y0 = 34;
  var X = function (c) { return x0 + c * k; }, Y = function (c) { return y0 + c * k; };
  s += rc(X(0), Y(0), 10 * k, 21 * k, { f: C.white });
  for (var i = 0; i < 7; i++) s += ln(X(2), Y(4 + i * 1.6), X(8), Y(4 + i * 1.6), { c: C.dim, w: WT, op: 0.35 });
  s += tx(X(5), Y(2.4), 'Menu', { a: 'middle', size: 9 });
  var nx = 10 - 6.4, ny = 21 - 0.75 - 4;
  s += rc(X(nx), Y(ny), 6.4 * k, 4 * k, { f: C.accT, c: C.acc });
  s += tx(X(nx + 3.2), Y(ny + 2.3), 'Prénom', { a: 'middle', size: 9, wt: 700 });
  s += dim(X(0), Y(0), X(10), Y(0), '10', -10);
  s += dim(X(0), Y(0), X(0), Y(21), '21', 14, { textSide: 1 });
  s += dim(X(nx), Y(21), X(10), Y(21), '6,4', 14);
  s += dim(X(10), Y(ny), X(10), Y(ny + 4), '4', -14);
  s += dim(X(10), Y(ny + 4), X(10), Y(21), '0,75', -14);
  s += lead(X(nx), Y(ny + 1), 40, Y(ny - 2), 'Carton du prénom', { c: C.acc, wt: 700 });
  s += tx(170, Y(21) + 40, 'Cotes en cm', { a: 'middle', size: 7.5 });
  return svg(340, Y(21) + 50, s);
}

var F = G.FIG;
F.crSegment = crSegment; F.c3Fils = c3Fils; F.c3Iso = c3Iso; F.c3Pli = c3Pli; F.c3Boucle = c3Boucle; F.c3Mousqueton = c3Mousqueton;
F.t6Sous = t6Sous; F.d5Elev = d5Elev; F.d5Detail = d5Detail; F.d5Porte = d5Porte; F.d11Coupe = d11Coupe; F.d11Face = d11Face; F.d18Menu = d18Menu;
})(window);
