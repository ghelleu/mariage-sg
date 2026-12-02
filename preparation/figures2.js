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
function wide(svgStr, w) { return '<div class="wide">' + svgStr.replace('<svg ', '<svg style="width:' + w + 'px;max-width:none" ') + '</div>'; }
function d5Elev() {
  var k = 37, x0 = 44, fl = 210, s = '', H = D.hatch(C.ink), Wd = x0 + 18.8 * k + 30;
  var X = function (m) { return x0 + m * k; }, Y = function (m) { return fl - m * k; };
  s += rc(x0, fl, 18.8 * k, 6, { f: H.url });
  s += ln(x0, Y(3.95), X(18.8), Y(3.95), { w: W });
  s += tx(X(18.8), Y(3.95) - 6, 'Bandeau', { a: 'end', size: 8 });
  var xs = [1.1, 3.1, 5.1, 7.1, 10.9, 12.9, 14.9, 16.9];
  xs.forEach(function (m) {
    s += rc(X(m), Y(2.6), k, 1.4 * k, { f: C.accT, c: C.acc });
    s += pl([[X(m), Y(3.95)], [X(m) + 6, Y(2.6)]], { w: WT }) + pl([[X(m + 1), Y(3.95)], [X(m + 1) - 6, Y(2.6)]], { w: WT });
  });
  // porte
  s += rc(X(8.9), Y(2.4), 1.2 * k, 2.4 * k, { f: C.white });
  s += tx(X(9.5), Y(1.2) + 3, 'Porte', { a: 'middle', size: 8 });
  // cotes horizontales, toutes au sol
  var pts = [0, 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 8.9, 10.1, 10.9, 11.9, 12.9, 13.9, 14.9, 15.9, 16.9, 17.9, 18.8];
  var lab = ['1,10', '1,00', '1,00', '1,00', '1,00', '1,00', '1,00', '1,00', '0,80', '1,20', '0,80', '1,00', '1,00', '1,00', '1,00', '1,00', '1,00', '1,00', '0,90'];
  s += chain(pts.map(function (m) { return [X(m), fl]; }), lab, 24);
  s += dim(X(0), fl, X(18.8), fl, '18,80', 50);
  // cotes verticales, sur le premier panneau
  s += chain([[X(0) - 10, fl], [X(0) - 10, Y(1.2)], [X(0) - 10, Y(2.6)], [X(0) - 10, Y(3.95)]], ['1,20', '1,40', '1,35'], 0);
  [1.2, 2.6].forEach(function (m) { s += ln(X(0) - 10, Y(m), X(1.1), Y(m), { c: C.dim, w: WT, d: '1 3' }); });
  s += tx(X(0), fl + 82, 'Mur côté maison, vu depuis la salle. Cotes en mètres.', { size: 8 });
  return wide(svg(Wd, 300, s, H.def), Wd);
}
function d5Fix() {
  var s = '', H = D.hatch(C.ink), ce = 40, xa = 120, xb = 220, top = 170, bot = 310;
  s += rc(20, ce - 10, 300, 10, { f: H.url }) + tx(318, ce - 16, 'Plafond', { a: 'end', size: 8 });
  // fil : un arceau entre 2 agrafes à 1 m
  s += pa('M' + xa + ' ' + ce + ' L' + (xa + 10) + ' ' + top + ' L' + (xb - 10) + ' ' + top + ' L' + xb + ' ' + ce, { w: WT });
  [xa, xb].forEach(function (x) { s += rc(x - 4, ce - 1, 8, 3, { f: C.ink }); });
  s += dim(xa, ce, xb, ce, '1,00', 16);
  // panneau posé sur l'arceau
  s += rc(xa, top, xb - xa, bot - top, { f: C.accT, c: C.acc });
  // pincer le milieu
  var mx = (xa + xb) / 2;
  s += pa('M' + (mx - 7) + ' ' + (top - 12) + ' l7 10 l7 -10', { c: C.acc, w: 1.6 });
  s += lead(mx + 7, top - 10, 250, top - 40, 'Pincer le milieu du fil', { c: C.acc, wt: 700 });
  s += tx(336, top - 26, 'pour régler la hauteur', { a: 'end', size: 7.5, c: C.acc });
  s += lead(xa + 4, 110, 40, 100, 'Fil de nylon, 8 m', {});
  s += lead(xb, ce, 260, 76, '2 agrafes', { wt: 700 });
  s += tx(mx, bot - 60, 'Panneau', { a: 'middle', size: 8 });
  return svg(340, 330, s, H.def);
}
/* ---------- D11 : néons accrochés aux appliques ---------- */
function tube(x, ytop, h) {
  // tube Astera vertical, avec son pied en trépied en bas
  var s = rc(x - 4, ytop, 8, h, { f: C.accT, c: C.ink, r: 3 });
  var yb = ytop + h;
  s += ln(x, yb, x - 15, yb + 14, { w: W }) + ln(x, yb, x + 15, yb + 14, { w: W }) + ln(x, yb, x, yb + 16, { w: W });
  return s;
}
function d11Coupe() {
  var s = '', wx = 60, H = D.hatch(C.ink), hy = 56, ny = 120, nh = 150;
  s += rc(wx - 12, 10, 12, 310, { f: H.url });
  // applique existante
  s += pa('M' + wx + ' ' + (hy - 8) + ' L' + (wx + 46) + ' ' + hy + ' L' + wx + ' ' + (hy + 12) + ' Z', { f: C.white });
  s += lead(wx + 30, hy + 2, 250, hy - 22, 'Applique existante', {});
  // fil + tube vertical, presque contre le mur ; le trépied (Ø 20 cm) touche le mur
  var tx0 = wx + 15;
  s += ln(tx0, hy + 4, tx0, ny, { w: WT });
  s += tube(tx0, ny, nh);
  s += ln(tx0, ny - 6, tx0, ny + nh + 22, { c: C.acc, w: WT, d: '4 3' });
  s += lead(tx0, 92, 250, 90, 'Fil de nylon', {});
  s += lead(tx0 + 4, ny + 60, 250, ny + 50, 'Tube Astera, bien vertical', { wt: 700 });
  s += lead(tx0 - 15, ny + nh + 14, 250, ny + nh + 34, 'Le trépied touche le mur', { c: C.acc, wt: 700 });
  s += tx(336, ny + nh + 48, 'Il cale le tube : il ne tourne pas', { a: 'end', size: 7.5, c: C.acc });
  s += dim(tx0 - 15, ny + nh + 24, tx0 + 15, ny + nh + 24, 'Ø 20 cm', 16);
  s += tx(wx - 6, 334, 'Mur', { a: 'middle', size: 8 });
  return svg(340, 344, s, H.def);
}
function d11Face() {
  var s = '', H = D.hatch(C.ink), hy = 40, ty = 100, th = 130;
  s += rc(10, ty + th + 60, 320, 6, { f: H.url }) + tx(318, ty + th + 80, 'Sol', { a: 'end', size: 8 });
  [60, 170, 280].forEach(function (x) {
    s += pa('M' + (x - 14) + ' ' + (hy + 8) + ' L' + (x + 14) + ' ' + (hy + 8) + ' L' + x + ' ' + (hy - 6) + ' Z', { f: C.white });
    s += ln(x, hy + 8, x, ty, { w: WT });
    s += tube(x, ty, th);
  });
  s += ln(14, ty, 326, ty, { c: C.acc, w: WT, d: '6 3' });
  s += tx(115, ty + 18, 'Même hauteur', { a: 'middle', size: 8.5, wt: 700, c: C.acc });
  s += lead(60, hy + 2, 20, 20, 'Appliques', {});
  return svg(340, ty + th + 92, s, H.def);
}
/* ---------- D18 : menu et carton du prénom ---------- */
function d18Menu() {
  var s = '', k = 11.5, x0 = 100, y0 = 34, CR = '#EFE6D6', BL = '#A9C6FA';
  var X = function (c) { return x0 + c * k; }, Y = function (c) { return y0 + c * k; };
  s += rc(X(0), Y(0), 10 * k, 21 * k, { f: C.wine });
  // poisson : corps courbe et queue en haut
  s += pa('M' + X(0) + ' ' + Y(9.6) + ' C' + X(4.6) + ' ' + Y(9.4) + ' ' + X(5.6) + ' ' + Y(5) + ' ' + X(3.6) + ' ' + Y(2.2) +
    ' L' + X(2.4) + ' ' + Y(2.8) + ' C' + X(3.8) + ' ' + Y(5.4) + ' ' + X(2.4) + ' ' + Y(7.6) + ' ' + X(0) + ' ' + Y(7.4) + ' Z', { f: CR, c: 'none' });
  s += pa('M' + X(3.6) + ' ' + Y(2.2) + ' L' + X(4.8) + ' ' + Y(0.4) + ' L' + X(2.2) + ' ' + Y(1.2) + ' Z', { f: CR, c: 'none' });
  // agneau : tête, corps, pattes
  s += el(X(3.9), Y(12.4), 0.8 * k, 0.65 * k, { f: CR, c: 'none' });
  s += el(X(2.3), Y(15), 2.2 * k, 1.5 * k, { f: CR, c: 'none' });
  [1, 1.8, 2.8, 3.6].forEach(function (x) { s += ln(X(x), Y(16), X(x), Y(18.4), { c: CR, w: 3 }); });
  s += tx(X(7.4), Y(7.6), 'Menu', { a: 'middle', size: 13, c: CR, wt: 700 });
  var nx = 10 - 6.4, ny = 21 - 0.75 - 4;
  s += rc(X(nx), Y(ny), 6.4 * k, 4 * k, { f: BL, c: C.ink });
  s += tx(X(nx + 3.2), Y(ny + 2.3), 'Prénom', { a: 'middle', size: 9, wt: 700, c: C.wine });
  s += dim(X(0), Y(0), X(10), Y(0), '10', -10);
  s += dim(X(0), Y(0), X(0), Y(21), '21', 14, { textSide: 1 });
  s += dim(X(nx), Y(21), X(10), Y(21), '6,4', 14);
  s += dim(X(10), Y(ny), X(10), Y(ny + 4), '4', -14);
  s += dim(X(10), Y(ny + 4), X(10), Y(21), '0,75', -14);
  s += lead(X(nx) + 4, Y(20.2), 40, Y(20.2), 'Carton du prénom', { c: C.acc, wt: 700 });
  s += tx(170, Y(21) + 40, 'Cotes en cm', { a: 'middle', size: 7.5 });
  return svg(340, Y(21) + 50, s);
}

/* ---------- T07 : serviettes et menus ---------- */
function t7Plier() {
  var s = '', y = 40, sz = 90, xs = [20, 130, 250];
  // 1. serviette à plat, deux plis
  s += rc(xs[0], y, sz, sz, { f: C.white });
  s += ln(xs[0] + sz / 3, y, xs[0] + sz / 3, y + sz, { c: C.acc, w: WT, d: '4 3' }) + ln(xs[0] + 2 * sz / 3, y, xs[0] + 2 * sz / 3, y + sz, { c: C.acc, w: WT, d: '4 3' });
  ['1/3', '1/3', '1/3'].forEach(function (t, i) { s += tx(xs[0] + sz / 6 + i * sz / 3, y + sz + 14, t, { a: 'middle', size: 8 }); });
  // 2. on rabat un tiers
  s += rc(xs[1], y, 2 * sz / 3, sz, { f: C.white }) + rc(xs[1] + sz / 3, y, sz / 3, sz, { f: C.accT, c: C.ink });
  s += pa('M' + (xs[1] + 2 * sz / 3 + 18) + ' ' + (y + sz / 2) + ' q -10 -22 -26 -4', { c: C.acc, w: 1.6 }) + arrowL(xs[1] + 2 * sz / 3 - 4, y + sz / 2 - 3, xs[1] + 2 * sz / 3 - 8, y + sz / 2 + 2, { c: C.acc, w: 1.6 });
  // 3. rectangle très allongé
  s += rc(xs[2] + 20, y, sz / 3, sz, { f: C.accT });
  var cap = ['1. À plat', '2. Plier un tiers', '3. Puis l’autre'];
  [xs[0] + sz / 2, xs[1] + sz / 3, xs[2] + 20 + sz / 6].forEach(function (x, i) { s += tx(x, y + sz + 34, cap[i], { a: 'middle', size: 8, wt: 600 }); });
  s += tx(xs[2] + 20 + sz / 6, y - 10, 'Rectangle allongé', { a: 'middle', size: 7.5, c: C.acc, wt: 700 });
  return svg(340, 180, s);
}
function t7Coupe() {
  var s = '', ty = 110, ex = 220, H = D.hatch(C.ink);
  // plateau de table et nappe
  s += rc(20, ty, ex - 20, 10, { f: H.url });
  s += pl([[20, ty - 1.5], [ex + 2, ty - 1.5], [ex + 2, 250]], { w: WT });
  // serviette : 2/3 sur la table, 1/3 qui tombe
  var L = 150, on = L * 2 / 3, off = L / 3;
  s += pl([[ex - on, ty - 4], [ex + 4, ty - 4], [ex + 5, ty - 4 + off]], { w: 3.2, c: C.acc });
  // menu posé dessus
  s += rc(ex - on + 20, ty - 9, 60, 3.5, { f: C.white });
  s += dim(ex - on, ty - 4, ex + 4, ty - 4, '2/3 sur la table', -26);
  s += dim(ex + 5, ty - 4, ex + 5, ty - 4 + off, '1/3', 26, { textSide: 1 });
  s += lead(ex - on + 50, ty - 9, 60, 46, 'Menu, posé dessus', {});
  s += lead(ex + 5, ty + 30, 300, 180, 'Serviette', { c: C.acc, wt: 700 });
  s += lead(60, ty + 5, 40, 170, 'Table + nappe', {});
  return svg(340, 266, s, H.def);
}
function t7Plan() {
  var s = '', cx = 170, cy = 360, R = 300;
  s += pa('M' + (cx - 160) + ' ' + (cy - Math.sqrt(R * R - 160 * 160)) + ' A ' + R + ' ' + R + ' 0 0 1 ' + (cx + 160) + ' ' + (cy - Math.sqrt(R * R - 160 * 160)), { w: W });
  var ey = cy - R, w = 40, L = 150, mw = 24, ml = 52, my = ey + 2 * L / 3 - ml - 8;
  s += rc(cx - w / 2, ey - L / 3, w, L, { f: C.accT, c: C.acc });
  s += rc(cx - mw / 2, my, mw, ml, { f: C.white });
  s += rc(cx + mw / 2 - 15, my + ml - 11, 15, 9, { f: C.accT, c: C.acc, w: WT });
  s += lead(cx + mw / 2, my + 14, 250, my + 6, 'Menu', {});
  s += lead(cx + w / 2, ey - L / 6, 250, ey - 40, 'Serviette', { c: C.acc, wt: 700 });
  s += tx(30, ey - 30, 'Côté invité', { size: 8 }) + tx(30, ey + 30, 'Table', { size: 8 });
  s += dim(cx - w / 2, ey - L / 3, cx - w / 2, ey, '1/3', 16);
  s += dim(cx - w / 2, ey, cx - w / 2, ey + 2 * L / 3, '2/3', 16);
  return svg(340, 206, s);
}

/* ---------- C05 : rallonge de la guirlande de la couronne ---------- */
function c5Rallonge() {
  var s = '', y = 60;
  // prise mâle
  s += rc(20, y - 14, 34, 28, { f: C.white, r: 4 }) + ln(8, y - 6, 20, y - 6, { w: 2.4 }) + ln(8, y + 6, 20, y + 6, { w: 2.4 });
  // câble
  s += pa('M54 ' + y + ' C 110 ' + (y - 30) + ' 150 ' + (y + 30) + ' 200 ' + y + ' S 260 ' + (y - 24) + ' 286 ' + y, { w: W });
  // prise femelle
  s += rc(286, y - 16, 36, 32, { f: C.white, r: 4 }) + cr(298, y, 2.5, { f: C.ink, c: 'none' }) + cr(310, y, 2.5, { f: C.ink, c: 'none' });
  s += tx(37, y + 32, 'Prise mâle', { a: 'middle', size: 8, wt: 700 });
  s += tx(304, y + 34, 'Prise femelle', { a: 'middle', size: 8, wt: 700 });
  s += tx(170, y + 36, 'Câble de la bobine, environ 30 m', { a: 'middle', size: 8 });
  return svg(340, 116, s);
}
function c5Trajet() {
  var s = '', H = D.hatch(C.ink), bm = 40, fl = 300;
  s += rc(10, bm - 12, 320, 12, { f: H.url }) + tx(318, bm - 18, 'Poutre', { a: 'end', size: 8 });
  s += rc(10, fl, 320, 6, { f: H.url }) + tx(318, fl + 20, 'Sol', { a: 'end', size: 8 });
  s += rc(300, bm, 12, fl - bm, { f: H.url }) + tx(306, fl + 20, '', {});
  // suspente + couronne
  var cx = 110, cy = 170;
  s += ln(cx, bm, cx, cy - 40, { w: WT }) + ln(cx - 80, cy - 6, cx, cy - 40, { w: WT }) + ln(cx + 80, cy - 6, cx, cy - 40, { w: WT });
  s += el(cx, cy, 82, 14, { f: C.green, c: C.ink }) + el(cx, cy - 6, 82, 14, { f: 'none', c: C.ink, w: WT });
  // trajet du câble
  s += pa('M' + (cx + 60) + ' ' + (cy + 8) + ' C ' + (cx + 82) + ' ' + cy + ' ' + (cx + 40) + ' ' + (cy - 26) + ' ' + (cx + 3) + ' ' + (cy - 40) +
    ' L' + (cx + 3) + ' ' + (bm + 3) + ' L' + 296 + ' ' + (bm + 3) + ' L' + 296 + ' ' + (fl - 22), { c: C.acc, w: 2.2 });
  s += rc(250, fl - 22, 48, 14, { f: C.white }) + tx(274, fl - 30, 'Multiprise', { a: 'middle', size: 8 });
  s += lead(cx + 30, cy + 12, 60, cy + 50, 'Guirlande de la couronne', {});
  s += lead(cx + 3, 100, 60, 84, 'Le câble suit la suspente', { c: C.acc, wt: 700 });
  s += lead(220, bm + 3, 200, 76, 'puis la poutre', { c: C.acc });
  s += lead(296, 200, 250, 180, 'et redescend', { c: C.acc });
  s += tx(20, fl - 10, 'Compter 15 à 20 m de câble', { size: 8.5, wt: 700 });
  return svg(340, 326, s, H.def);
}

/* ---------- D13 : voilages ---------- */
function d13Plan() {
  var R = new D.RoomPlan(70, 30, 0.42), s = R.draw(), P = function (a, b) { return R.p(a, b); };
  var yb = 520;
  var a0 = P(0, yb), a1 = P(D.ROOM.A, yb);
  s += ln(a0[0], a0[1], a1[0], a1[1], { c: C.acc, w: WT, d: '5 3' });
  [[145, 235], [335, 425]].forEach(function (v) {
    var p = P(v[0], yb - 4), q = P(v[1], yb + 4);
    s += rc(p[0], p[1], q[0] - p[0], q[1] - p[1], { f: C.accT, c: C.acc, w: W });
  });
  s += chain([0, 145, 235, 335, 425, 590].map(function (a) { return P(a, yb); }), ['1,45', '0,90', '1,00', '0,90', '1,45'], 36);
  var d0 = P(D.ROOM.A, 0), d1 = P(D.ROOM.A, yb);
  s += dim(d0[0], d0[1], d1[0], d1[1], '5,20', -26, { textSide: 1 });
  var lv = P(190, yb); s += lead(lv[0], lv[1] - 4, 150, 150, 'Voilage', { c: C.acc, wt: 700 });
  var lf = P(520, yb); s += lead(lf[0], lf[1], 200, 210, 'Fil de nylon tendu', { c: C.acc });
  return svg(340, 340, s, R.defs);
}
function d13Face() {
  var s = '', H = D.hatch(C.ink), k = 0.5, x0 = 22, top = 40, fl = 270;
  var X = function (a) { return x0 + a * k; };
  s += rc(x0 - 8, top - 20, 8, fl - top + 26, { f: H.url }) + rc(X(590), top - 20, 8, fl - top + 26, { f: H.url });
  s += rc(x0 - 8, fl, 590 * k + 16, 6, { f: H.url });
  s += ln(x0, top, X(590), top, { c: C.acc, w: WT, d: '5 3' });
  [[145, 235], [335, 425]].forEach(function (v) {
    var xa = X(v[0]), xb = X(v[1]), d = 'M' + xa + ' ' + top;
    for (var i = 0; i <= 6; i++) d += ' L' + (xa + (xb - xa) * i / 6) + ' ' + (i % 2 ? top + 4 : top);
    s += pl([[xa, top], [xb, top], [xb, fl - 14], [xa, fl - 14]], { close: true, f: C.accT, c: C.acc });
    for (var j = 1; j < 6; j++) s += ln(xa + (xb - xa) * j / 6, top + 4, xa + (xb - xa) * j / 6, fl - 18, { c: C.acc, w: WT, op: 0.5 });
  });
  s += chain([0, 145, 235, 335, 425, 590].map(function (a) { return [X(a), fl]; }), ['1,45', '0,90', '1,00', '0,90', '1,45'], 22);
  s += arrowL(X(285), top + 40, X(285), top + 110, { c: C.acc, w: 1.6 });
  s += tx(X(295), top - 8, 'Fil de nylon tendu', { a: 'middle', size: 8, c: C.acc });
  s += tx(X(0) + 2, fl + 50, 'Fin de la cérémonie : on tire sur le fil, les voilages tombent.', { size: 8, c: C.acc, wt: 700 });
  s += tx(X(0) + 2, fl + 66, 'Mur des fenêtres à gauche, vu depuis la salle vers le salon', { size: 7.5 });
  return svg(340, fl + 76, s, H.def);
}

function img(src) { return '<a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="" style="display:block;width:100%;height:auto"></a>'; }
function d7Gauche() { return img('img/chambres_g.jpg'); }
function d7Droite() { return img('img/chambres_d.jpg'); }
function pimg(src) { return '<img src="' + src + '" alt="" style="display:block;width:100%;height:auto">'; }
function d7P1() { return pimg('img/chambres_p1.jpg'); }
function d7P2() { return pimg('img/chambres_p2.jpg'); }
function d7P3() { return pimg('img/chambres_p3.jpg'); }
function d7P4() { return pimg('img/chambres_p4.jpg'); }
function d7P5() { return '<img src="img/chambres_p5.jpg" alt="" style="display:block;width:32%;height:auto">'; }
var F = G.FIG;
F.crSegment = crSegment; F.c3Fils = c3Fils; F.c3Iso = c3Iso; F.c3Pli = c3Pli; F.c3Boucle = c3Boucle; F.c3Mousqueton = c3Mousqueton;
F.t6Sous = t6Sous; F.d5Elev = d5Elev; F.d5Fix = d5Fix; F.d11Coupe = d11Coupe; F.d11Face = d11Face; F.d18Menu = d18Menu; F.d13Plan = d13Plan; F.d13Face = d13Face; F.c5Rallonge = c5Rallonge; F.c5Trajet = c5Trajet; F.d7Gauche = d7Gauche; F.d7Droite = d7Droite; F.d7P1 = d7P1; F.d7P2 = d7P2; F.d7P3 = d7P3; F.d7P4 = d7P4; F.d7P5 = d7P5; F.t7Plier = t7Plier; F.t7Coupe = t7Coupe; F.t7Plan = t7Plan;
})(window);
