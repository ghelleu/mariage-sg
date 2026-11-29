/* Préparation S&G · moteur de dessin technique
   Toutes les figures sont dessinées en pixels pour une largeur d'affichage de 340.
   Un seul trait (1,2 px, non mis à l'échelle), cotes en bleu, repères en rouge. */
(function (G) {
'use strict';

var C = {
  ink: '#141414', dim: '#2F3BA0', acc: '#D9442A', paper: '#FAF8F3', white: '#FFFFFF',
  tint: '#EEEAE0', tint2: '#E2DCCD', green: '#C5D3A0', greenD: '#8FA35E', wine: '#8A1C2B',
  felt: '#EADBB8', metal: '#E4E7EA', glass: '#EEF2F5', blueT: 'rgba(47,59,160,.10)', accT: 'rgba(217,68,42,.10)'
};
var W = 1.2, WT = 0.7, VE = ' vector-effect="non-scaling-stroke"';
var MONO = "'JetBrains Mono',ui-monospace,Menlo,monospace";
var uid = 0;

function f(n) { return Math.round(n * 100) / 100; }
function st(o) {
  o = o || {};
  var s = ' fill="' + (o.f || 'none') + '"';
  if (o.c !== 'none') s += ' stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || W) + '"' + VE;
  if (o.d) s += ' stroke-dasharray="' + o.d + '"';
  if (o.op) s += ' opacity="' + o.op + '"';
  if (o.rule) s += ' fill-rule="evenodd"';
  return s;
}
function ln(x1, y1, x2, y2, o) { return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '"' + st(o) + '/>'; }
function pl(pts, o) {
  o = o || {};
  var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); }).join(' ') + (o.close ? 'Z' : '');
  return '<path d="' + d + '"' + st(o) + '/>';
}
function pa(d, o) { return '<path d="' + d + '"' + st(o) + '/>'; }
function cr(cx, cy, r, o) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"' + st(o) + '/>'; }
function el(cx, cy, rx, ry, o) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '"' + st(o) + '/>'; }
function rc(x, y, w, h, o) { o = o || {}; return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (o.r || 0) + '"' + st(o) + '/>'; }
function tx(x, y, s, o) {
  o = o || {};
  var size = o.size || 8.5, a = o.a || 'start';
  var tr = o.rot ? ' transform="rotate(' + o.rot + ' ' + f(x) + ' ' + f(y) + ')"' : '';
  var t = o.upper === false ? s : String(s).toUpperCase();
  return '<text x="' + f(x) + '" y="' + f(y) + '" font-family="' + (o.sans ? "'Inter Tight',Inter,Arial,sans-serif" : MONO) + '" font-size="' + size + '" letter-spacing="' + (o.ls === undefined ? 0.3 : o.ls) + '" font-weight="' + (o.wt || 500) + '" fill="' + (o.c || C.ink) + '" text-anchor="' + a + '"' + tr + '>' + t + '</text>';
}
function svg(w, h, body, defs) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">' + (defs ? '<defs>' + defs + '</defs>' : '') + body + '</svg>';
}
function hatch(color) {
  var id = 'h' + (++uid);
  return { id: id, def: '<pattern id="' + id + '" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="' + (color || C.ink) + '" stroke-width="0.6"/></pattern>', url: 'url(#' + id + ')' };
}

/* ---------- cotes ---------- */
function dim(x1, y1, x2, y2, label, off, o) {
  o = o || {};
  var c = o.c || C.dim, dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
  var ux = dx / L, uy = dy / L, nx = -uy, ny = ux, s = '';
  var a1 = [x1 + nx * off, y1 + ny * off], a2 = [x2 + nx * off, y2 + ny * off];
  var sg = off >= 0 ? 1 : -1;
  if (!o.noExt) {
    s += ln(x1 + nx * sg * 2, y1 + ny * sg * 2, a1[0] + nx * sg * 3, a1[1] + ny * sg * 3, { c: c, w: WT });
    s += ln(x2 + nx * sg * 2, y2 + ny * sg * 2, a2[0] + nx * sg * 3, a2[1] + ny * sg * 3, { c: c, w: WT });
  }
  s += ln(a1[0] - ux * 3, a1[1] - uy * 3, a2[0] + ux * 3, a2[1] + uy * 3, { c: c, w: WT });
  // traits obliques
  [a1, a2].forEach(function (p) { s += ln(p[0] - 3 * (ux + nx) * 0.707, p[1] - 3 * (uy + ny) * 0.707, p[0] + 3 * (ux + nx) * 0.707, p[1] + 3 * (uy + ny) * 0.707, { c: c, w: W }); });
  var ang = Math.atan2(uy, ux) * 180 / Math.PI;
  if (ang > 90.5 || ang < -89.5) ang += 180;
  var mx = (a1[0] + a2[0]) / 2, my = (a1[1] + a2[1]) / 2;
  var tsign = o.textSide || -1;
  var rad = ang * Math.PI / 180, tnx = Math.sin(rad), tny = -Math.cos(rad);
  s += tx(mx - tnx * tsign * 3.5 + (tsign > 0 ? -tnx * 7 : 0), my - tny * tsign * 3.5 + (tsign > 0 ? -tny * 7 : 0), label, { c: c, a: 'middle', size: o.size || 8, rot: Math.abs(ang) > 0.5 ? ang : 0, wt: 600 });
  return s;
}
/* cote en chaîne : pts sur une droite, labels entre chaque paire */
function chain(pts, labels, off, o) {
  var s = '';
  for (var i = 0; i < pts.length - 1; i++) s += dim(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], labels[i], off, o);
  return s;
}
/* repère : point, ligne, étiquette */
function lead(x, y, tx2, ty2, label, o) {
  o = o || {};
  var c = o.c || C.ink, right = tx2 >= x, s = '';
  var tw = String(label).length * ((o.size || 8) * 0.6 + 0.3);
  if (right && tx2 + 11 + tw > 336) tx2 = 336 - 11 - tw;
  if (!right && tx2 - 11 - tw < 4) tx2 = 15 + tw;
  if (right && tx2 < x + 6) { right = false; tx2 = Math.max(15 + tw, x - 20); }
  s += cr(x, y, 1.6, { f: c, c: 'none' });
  s += pl([[x, y], [tx2, ty2], [tx2 + (right ? 8 : -8), ty2]], { c: c, w: WT });
  s += tx(tx2 + (right ? 11 : -11), ty2 + 3, label, { a: right ? 'start' : 'end', c: c, size: o.size || 8, wt: o.wt || 500 });
  return s;
}
/* loupe : cercle pointillé et lettre */
function loupe(cx, cy, r, letter) {
  return cr(cx, cy, r, { c: C.acc, w: W, d: '3 3' }) + cr(cx + r * 0.72, cy - r * 0.72, 6.5, { f: C.acc, c: 'none' }) +
    tx(cx + r * 0.72, cy - r * 0.72 + 3, letter, { a: 'middle', c: '#fff', size: 8, wt: 700 });
}
function tag(x, y, s, o) {
  o = o || {};
  var w = s.length * 5.4 + 10;
  return rc(o.a === 'middle' ? x - w / 2 : x, y - 8, w, 12, { f: o.f || C.ink, c: 'none' }) + tx(o.a === 'middle' ? x : x + 5, y + 1.5, s, { c: o.c || '#fff', size: 7.5, wt: 600, a: o.a === 'middle' ? 'middle' : 'start' });
}
function north(x, y, label) { return tx(x, y, label, { size: 7.5, c: C.ink, wt: 600, ls: 1 }); }
function arrowL(x1, y1, x2, y2, o) {
  o = o || {};
  var c = o.c || C.acc, a = Math.atan2(y2 - y1, x2 - x1), h = 6;
  return ln(x1, y1, x2, y2, { c: c, w: o.w || W, d: o.d }) + pl([[x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2, y2], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]], { c: c, w: o.w || W });
}

/* ---------- isométrie ---------- */
function ISO(ox, oy, s) {
  var P = function (x, y, z) { return [ox + (x - y) * 0.8660 * s, oy + (x + y) * 0.5 * s - z * s]; };
  P.s = s;
  P.rx = function (r) { return r * 1.2247 * s; };
  P.ry = function (r) { return r * 0.7071 * s; };
  return P;
}
/* ellipse horizontale (cercle au sol) */
function isoCircle(P, x, y, z, r, o) { var c = P(x, y, z); return el(c[0], c[1], P.rx(r), P.ry(r), o); }
/* anneau horizontal (couronne plate) */
function isoRing(P, x, y, z, r1, r2, o) {
  var c = P(x, y, z), d = '';
  [r2, r1].forEach(function (r) {
    var rx = P.rx(r), ry = P.ry(r);
    d += 'M' + f(c[0] - rx) + ' ' + f(c[1]) + ' a' + f(rx) + ' ' + f(ry) + ' 0 1 0 ' + f(2 * rx) + ' 0 a' + f(rx) + ' ' + f(ry) + ' 0 1 0 ' + f(-2 * rx) + ' 0Z ';
  });
  o = o || {}; o.rule = true;
  return pa(d, o);
}
/* cylindre vertical plein */
function isoCyl(P, x, y, z0, h, r, o) {
  o = o || {};
  var b = P(x, y, z0), t = P(x, y, z0 + h), rx = P.rx(r), ry = P.ry(r), s = '';
  s += pa('M' + f(b[0] - rx) + ' ' + f(t[1]) + ' L' + f(b[0] - rx) + ' ' + f(b[1]) + ' A' + f(rx) + ' ' + f(ry) + ' 0 0 0 ' + f(b[0] + rx) + ' ' + f(b[1]) + ' L' + f(b[0] + rx) + ' ' + f(t[1]) + 'Z', { f: o.side || o.f || C.white, c: o.c, w: o.w });
  s += el(t[0], t[1], rx, ry, { f: o.top || o.f || C.white, c: o.c, w: o.w });
  return s;
}
/* boîte isométrique (x,y,z origine, dimensions a,b,h) */
function isoBox(P, x, y, z, a, b, h, o) {
  o = o || {};
  var p = function (dx, dy, dz) { return P(x + dx, y + dy, z + dz); }, s = '';
  s += pl([p(a, 0, 0), p(a, b, 0), p(a, b, h), p(a, 0, h)], { close: true, f: o.f2 || o.f || C.white, c: o.c });
  s += pl([p(0, b, 0), p(a, b, 0), p(a, b, h), p(0, b, h)], { close: true, f: o.f3 || o.f || C.white, c: o.c });
  s += pl([p(0, 0, h), p(a, 0, h), p(a, b, h), p(0, b, h)], { close: true, f: o.f1 || o.f || C.white, c: o.c });
  return s;
}

/* =========================================================
   L'ORANGERIE EN PLAN (portrait : salon en haut, fenêtres à gauche, maison à droite)
   Coordonnées réelles en cm : a = travers (0 fenêtres → 590 maison), b = longueur (0 salon → 1880)
   ========================================================= */
var ROOM = { A: 590, B: 1880 };
function RoomPlan(ox, oy, s) {
  this.ox = ox; this.oy = oy; this.s = s;
}
RoomPlan.prototype.p = function (a, b) { return [this.ox + a * this.s, this.oy + b * this.s]; };
RoomPlan.prototype.draw = function (opt) {
  opt = opt || {};
  var s = '', t = 5, me = this, P = function (a, b) { return me.p(a, b); };
  var x0 = this.ox, y0 = this.oy, x1 = this.ox + ROOM.A * this.s, y1 = this.oy + ROOM.B * this.s;
  var H = hatch(C.ink);
  this.defs = (this.defs || '') + H.def;
  // murs en poché hachuré
  var wall = function (xa, ya, xb, yb) { return rc(Math.min(xa, xb), Math.min(ya, yb), Math.abs(xb - xa), Math.abs(yb - ya), { f: H.url, c: C.ink, w: W }); };
  // mur des fenêtres (gauche) avec ouvertures
  var wins = [[60, 210], [300, 450], [540, 690], [840, 1040], [1190, 1340], [1430, 1580], [1670, 1820]];
  var yy = 0;
  wins.forEach(function (w) {
    s += wall(x0 - t, y0 + yy * me.s, x0, y0 + w[0] * me.s); yy = w[1];
  });
  s += wall(x0 - t, y0 + yy * me.s, x0, y1 + t);
  wins.forEach(function (w, i) {
    var ya = y0 + w[0] * me.s, yb = y0 + w[1] * me.s;
    if (i === 3) {
      // grandes portes : deux battants
      var r = (yb - ya) / 2;
      s += ln(x0 - t, ya, x0, ya, { w: W }) + ln(x0 - t, yb, x0, yb, { w: W });
      s += pa('M' + f(x0 - t) + ' ' + f(ya) + ' l' + f(-r) + ' 0 A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(x0 - t) + ' ' + f(ya + r), { c: C.ink, w: WT });
      s += pa('M' + f(x0 - t) + ' ' + f(yb) + ' l' + f(-r) + ' 0 A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x0 - t) + ' ' + f(yb - r), { c: C.ink, w: WT });
    } else {
      s += ln(x0 - t, ya, x0 - t, yb, { w: WT }) + ln(x0 - t / 2, ya, x0 - t / 2, yb, { w: WT }) + ln(x0, ya, x0, yb, { w: WT });
    }
  });
  // mur côté maison (droite) avec porte centrale
  s += wall(x1, y0 - t, x1 + t, y0 + 880 * this.s) + wall(x1, y0 + 1000 * this.s, x1 + t, y1 + t);
  // pignons
  s += wall(x0 - t, y0 - t, x1 + t, y0) + wall(x0 - t, y1, x1 + t, y1 + t);
  // ouverture vers le salon (en haut, à droite du pignon)
  // libellés
  if (!opt.noLabels) {
    s += north((x0 + x1) / 2, y0 - 14, '↑ salon').replace('text-anchor="start"', 'text-anchor="middle"');
    s += tx(x0 - 44, (y0 + y1) / 2, 'fenêtres · grandes portes', { a: 'middle', rot: -90, size: 7.5, wt: 600, ls: 1 });
    s += tx(x1 + 15, (y0 + y1) / 2, 'côté maison · cuisine', { a: 'middle', rot: 90, size: 7.5, wt: 600, ls: 1 });
  }
  return s;
};

/* positions des 8 tables au dîner (cm) et numéros */
var TABLES = [[140, 250, '8'], [140, 590, '7'], [140, 1290, '4'], [140, 1630, '3'], [440, 250, '6'], [440, 590, '5'], [440, 1290, '2'], [440, 1630, '1']];

G.D = { C: C, W: W, WT: WT, ln: ln, pl: pl, pa: pa, cr: cr, el: el, rc: rc, tx: tx, svg: svg, hatch: hatch, dim: dim, chain: chain, lead: lead, loupe: loupe, tag: tag, arrowL: arrowL,
  ISO: ISO, isoCircle: isoCircle, isoRing: isoRing, isoCyl: isoCyl, isoBox: isoBox, RoomPlan: RoomPlan, ROOM: ROOM, TABLES: TABLES };
})(window);
