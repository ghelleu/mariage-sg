/* Préparation du mariage S&G · fiches de tâches
   Données des fiches + dessins SVG + interface. Statuts gardés sur le téléphone (localStorage). */
(function () {
'use strict';

/* =========================================================
   1. COULEURS ET OUTILS DE DESSIN
   ========================================================= */
var K = {
  ink: '#20183A', red: '#DA4326', blue: '#2F3BA0', gold: '#A97A24', paper: '#FCF9F1',
  grey: '#B9B4A8', pale: '#ECE6D6', green: '#4F6B2C', green2: '#7E9A4A', green3: '#A7BC6E',
  wine: '#6E0F1A', silver: '#9EA4AB', felt: '#D9C7A3', black: '#2A2A2A', wood: '#C9A46A'
};
var FONT = 'Inter,Arial,sans-serif';
var TS = 1; /* agrandissement du texte, réglé par dessin */

function svg(vb, body) {
  return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" font-family="' + FONT + '" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
}
function T(x, y, s, size, o) {
  o = o || {};
  size = Math.round(size * TS);
  return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + (o.fill || K.ink) + '" text-anchor="' + (o.a || 'middle') + '" font-weight="' + (o.w || 600) + '"' + (o.extra || '') + '>' + s + '</text>';
}
function L(x1, y1, x2, y2, c, w, dash) {
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || K.ink) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
}
function Ci(cx, cy, r, fill, stroke, w, dash) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
}
function R(x, y, w, h, fill, stroke, sw, rx, extra) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
}
/* cote horizontale */
function dimH(x1, x2, y, label, size, c) {
  c = c || K.red; size = size || 52;
  var t = 14, z = size * TS;
  return L(x1, y, x2, y, c, 4) + L(x1, y - t, x1, y + t, c, 4) + L(x2, y - t, x2, y + t, c, 4) +
    R((x1 + x2) / 2 - label.length * z * 0.31 - 10, y - z * 0.62, label.length * z * 0.62 + 20, z * 1.05, K.paper) +
    T((x1 + x2) / 2, y + z * 0.32, label, size, { fill: c, w: 700 });
}
/* cote verticale, texte à gauche ou à droite */
function dimV(x, y1, y2, label, size, side, c) {
  c = c || K.red; size = size || 52;
  var t = 14, tx = side === 'r' ? x + 22 : x - 22;
  return L(x, y1, x, y2, c, 4) + L(x - t, y1, x + t, y1, c, 4) + L(x - t, y2, x + t, y2, c, 4) +
    T(tx, (y1 + y2) / 2 + size * TS * 0.32, label, size, { fill: c, w: 700, a: side === 'r' ? 'start' : 'end' });
}
function arrowHead(x, y, ang, c, s) {
  s = s || 22; c = c || K.red;
  var a1 = ang + 2.6, a2 = ang - 2.6;
  return '<path d="M' + x + ' ' + y + ' L' + (x + s * Math.cos(a1)) + ' ' + (y + s * Math.sin(a1)) + ' L' + (x + s * Math.cos(a2)) + ' ' + (y + s * Math.sin(a2)) + 'Z" fill="' + c + '"/>';
}
function arrow(x1, y1, x2, y2, c, w) {
  var ang = Math.atan2(y2 - y1, x2 - x1);
  return L(x1, y1, x2 - 10 * Math.cos(ang), y2 - 10 * Math.sin(ang), c || K.red, w || 4) + arrowHead(x2, y2, ang, c, 24);
}

/* ---------- l'Orangerie en plan (1 unité = 1 cm, 18,80 × 5,90 m) ---------- */
var RW = 1880, RH = 590;
function room(opts) {
  opts = opts || {};
  var s = '', wall = 16;
  s += R(0, 0, RW, RH, opts.floor || '#F4EEDF');
  // mur côté fenêtres (haut) : fenêtres et grandes portes
  var wins = [120, 360, 600, 1280, 1520, 1760], ww = 150, doorX = 840, doorW = 200;
  var cuts = [];
  wins.forEach(function (c) { cuts.push([c - ww / 2, c + ww / 2]); });
  cuts.push([doorX, doorX + doorW]);
  cuts.sort(function (a, b) { return a[0] - b[0]; });
  var x = 0;
  cuts.forEach(function (c) { s += L(x, 0, c[0], 0, K.ink, wall); x = c[1]; });
  s += L(x, 0, RW, 0, K.ink, wall);
  wins.forEach(function (c) { s += L(c - ww / 2, -5, c + ww / 2, -5, '#8FA3C7', 4) + L(c - ww / 2, 5, c + ww / 2, 5, '#8FA3C7', 4); });
  // grandes portes : deux battants
  s += '<path d="M' + doorX + ' 0 A100 100 0 0 0 ' + (doorX + 100) + ' -100" fill="none" stroke="' + K.ink + '" stroke-width="3" stroke-dasharray="10 8"/>';
  s += '<path d="M' + (doorX + doorW) + ' 0 A100 100 0 0 1 ' + (doorX + 100) + ' -100" fill="none" stroke="' + K.ink + '" stroke-width="3" stroke-dasharray="10 8"/>';
  s += L(doorX + 100, 0, doorX + 100, -100, K.ink, 3) ;
  // mur côté maison (bas) : porte centrale
  s += L(0, RH, 880, RH, K.ink, wall) + L(1000, RH, RW, RH, K.ink, wall);
  // pignons
  s += L(0, 0, 0, RH, K.ink, wall) + L(RW, 0, RW, RH, K.ink, wall);
  if (!opts.noLabels) {
    s += T(940, -140, 'FENÊTRES · GRANDES PORTES', 46, { fill: K.ink, w: 700 });
    s += T(940, RH + 110, 'CÔTÉ MAISON · CUISINE', 46, { fill: K.ink, w: 700 });
    s += T(-40, RH / 2 - 10, 'SALON', 46, { a: 'end', w: 700 }) + arrow(-70, RH / 2 + 50, -260, RH / 2 + 50, K.ink, 6);
  }
  return s;
}
var DOTS = [[250, 140], [590, 140], [1290, 140], [1630, 140], [250, 440], [590, 440], [1290, 440], [1630, 440]];
/* numéros (plan de Guillaume du 29 novembre) : côté fenêtres 8 7 4 3, côté maison 6 5 2 1, depuis le salon */
var NUMS = ['8', '7', '4', '3', '6', '5', '2', '1'];

function figTables() {
  TS = 1.75;
  var s = room();
  DOTS.forEach(function (d) {
    s += Ci(d[0], d[1], 92, 'none', K.grey, 4, '14 10');
    s += Ci(d[0], d[1], 26, K.blue, K.paper, 6);
  });
  // cotes depuis les pignons
  s += dimH(0, 250, -270, '2,50') + dimH(0, 590, -420, '5,90');
  s += dimH(1630, 1880, -270, '2,50') + dimH(1290, 1880, -420, '5,90');
  s += L(250, -270, 250, 140, K.red, 2, '8 10') + L(590, -420, 590, 140, K.red, 2, '8 10');
  s += L(1630, -270, 1630, 140, K.red, 2, '8 10') + L(1290, -420, 1290, 140, K.red, 2, '8 10');
  // cotes depuis les murs longs
  s += dimV(1980, 0, 140, '1,40', 52, 'r') + dimV(1980, 140, 440, '3,00', 52, 'r') + dimV(1980, 440, RH, '1,50', 52, 'r');
  s += L(1630, 140, 1980, 140, K.red, 2, '8 10') + L(1630, 440, 1980, 440, K.red, 2, '8 10');
  // légende
  s += Ci(60, RH + 240, 30, K.blue, K.paper, 5) + T(120, RH + 265, '= gommette · cotes en mètres', 46, { a: 'start', w: 600 });
  return svg('-430 -520 2730 1420', s);
}

function figNumeros() {
  TS = 1.75;
  var s = room();
  DOTS.forEach(function (d, i) {
    s += Ci(d[0], d[1], 110, '#fff', K.ink, 6);
    s += T(d[0], d[1] + 40, NUMS[i], 66, { w: 700, fill: K.red });
  });
  return svg('-430 -260 2420 1000', s);
}

function figPlafond() {
  TS = 1.3;
  // élévation : sol, plafond, laser, fil, médaille à 1,60 m
  var s = '', fl = 900, ce = 60, x = 420;
  s += R(80, fl, 700, 22, K.pale) + L(80, fl, 780, fl, K.ink, 6) + T(760, fl + 70, 'SOL', 40, { a: 'end', fill: K.ink });
  s += L(80, ce, 780, ce, K.ink, 6) + R(80, ce - 22, 700, 22, K.pale) + T(760, ce - 40, 'PLAFOND', 40, { a: 'end' });
  // gommette + mètre laser
  s += R(x - 34, fl - 6, 68, 10, K.blue, null, 0, 5);
  s += R(x - 30, fl - 66, 60, 56, K.ink, null, 0, 8) + Ci(x, fl - 66, 6, K.red);
  s += L(x, fl - 70, x, ce + 8, K.red, 4, '18 12');
  // agrafes
  s += R(x - 20, ce - 2, 14, 12, K.silver, K.ink, 2) + R(x + 6, ce - 2, 14, 12, K.silver, K.ink, 2);
  // fil
  s += L(x + 26, ce + 8, x + 26, fl - 270, '#5A6E8C', 3);
  // médaille
  s += Ci(x + 26, fl - 250, 22, '#fff', K.ink, 4) + T(x + 26, fl - 240, '5', 26, { w: 700, fill: K.red });
  s += Ci(x + 26, fl - 276, 8, 'none', K.ink, 3);
  s += dimV(x + 200, fl - 250, fl, '1,60 m', 48, 'r');
  s += L(x + 50, fl - 250, x + 200, fl - 250, K.red, 2, '8 8');
  // légendes
  s += T(x - 60, fl - 110, 'laser', 34, { a: 'end', fill: K.red });
  s += T(x - 50, ce + 70, '2 agrafes', 34, { a: 'end' });
  s += T(x + 50, fl - 500, 'fil de nylon', 34, { a: 'start', fill: '#5A6E8C' });
  s += T(x - 60, fl + 60, 'gommette', 34, { a: 'end', fill: K.blue });
  return svg('40 -40 900 1040', s);
}

/* ---------- cérémonie ---------- */
function figCeremonie(hl) {
  TS = 1.75;
  var s = room(), on = function (k) { return hl === k ? K.red : K.ink; };
  var dim = function (k) { return hl && hl !== k ? ' opacity="0.35"' : ''; };
  // tables tassées sur les côtés
  [[160, 130], [395, 130], [160, 430], [395, 430], [1485, 130], [1720, 130], [1485, 430], [1720, 430]].forEach(function (p) {
    s += '<g' + (hl ? ' opacity="0.35"' : '') + '>' + Ci(p[0], p[1], 82, '#fff', K.ink, 4) + '</g>';
  });
  // tapis
  s += '<g' + dim('tapis') + '>' + R(760, 22, 360, 250, hl === 'tapis' ? 'rgba(218,67,38,.18)' : '#E9DCC0', on('tapis'), hl === 'tapis' ? 8 : 4, 6) + '</g>';
  // banquette
  s += '<g' + dim('banquette') + '>' + R(860, 46, 160, 62, hl === 'banquette' ? K.red : K.wood, K.ink, 4, 14) + '</g>';
  // bancs : 2 blocs de 4 rangées de 2 bancs (1,72 m)
  var b = '';
  [320, 400, 480, 560].forEach(function (y) {
    b += '<g transform="rotate(6 866 ' + y + ')">' + R(522, y - 16, 168, 32, '#fff', on('bancs'), 4, 6) + R(696, y - 16, 168, 32, '#fff', on('bancs'), 4, 6) + '</g>';
    b += '<g transform="rotate(-6 1014 ' + y + ')">' + R(1016, y - 16, 168, 32, '#fff', on('bancs'), 4, 6) + R(1190, y - 16, 168, 32, '#fff', on('bancs'), 4, 6) + '</g>';
  });
  s += '<g' + dim('bancs') + '>' + b + '</g>';
  // légendes
  if (hl === 'tapis') s += T(940, 215, 'TAPIS', 40, { fill: K.red, w: 700 });
  if (hl === 'banquette') s += T(940, 185, 'BANQUETTE', 30, { fill: K.red, w: 700 });
  if (hl === 'bancs') s += T(940, 470, 'allée', 30, { fill: K.red, w: 700 });
  return svg('-430 -260 2420 1000', s);
}

/* ---------- nappes ---------- */
function figNappes() {
  TS = 1.3;
  var s = '';
  // grande nappe sur table
  s += Ci(330, 330, 300, '#F7F1E4', K.ink, 4) + Ci(330, 330, 180, 'none', K.grey, 4, '14 10');
  s += T(330, 330, 'TABLE', 40, { fill: K.muted || K.grey }) + T(330, 700, 'GRANDE NAPPE · Ø 3,05 m', 40, { w: 700 });
  s += T(330, 750, '→ les 8 tables', 38, { fill: K.red, w: 700 });
  // petite nappe
  s += Ci(900, 330, 225, '#F7F1E4', K.ink, 4, '2 0') + Ci(900, 330, 40, 'none', K.grey, 4, '14 10');
  s += T(900, 700, 'PETITE NAPPE · Ø 2,29 m', 40, { w: 700 }) + T(900, 750, '→ mange-debout (pas ici)', 38, { fill: K.grey, w: 700 });
  s += L(700, 120, 1100, 540, K.red, 10) + L(1100, 120, 700, 540, K.red, 10);
  return svg('0 0 1160 790', s);
}

/* ---------- courses ---------- */
function figFrigo() {
  TS = 1.3;
  var zones = ['Vendredi midi', 'Vendredi soir', 'Tartes du brunch', 'Samedi matin et midi', 'Brunch du dimanche', 'Dimanche soir (raclette)', 'Lundi matin'];
  var s = R(40, 20, 620, 820, '#fff', K.ink, 6, 24);
  zones.forEach(function (z, i) {
    var y = 50 + i * 112;
    s += R(70, y, 560, 92, i === 0 ? 'rgba(218,67,38,.12)' : K.paper, i === 0 ? K.red : K.ink, 3, 10);
    s += R(90, y + 26, 150, 40, K.gold, null, 0, 4) + T(165, y + 54, 'étiquette', 22, { fill: '#fff' });
    s += T(260, y + 58, z, 34, { a: 'start', w: 600 });
  });
  s += T(350, 890, '1 zone par repas · « vendredi midi » sort en premier', 30, { fill: K.red, w: 700 });
  return svg('0 0 700 910', s);
}

/* ---------- centres de table : miroir ---------- */
function figPlateauPiles() {
  TS = 1.3;
  var s = '';
  s += '<ellipse cx="260" cy="250" rx="200" ry="70" fill="' + K.black + '"/>' + R(60, 160, 400, 90, K.black) + '<ellipse cx="260" cy="160" rx="200" ry="70" fill="#444"/>';
  s += T(260, 380, 'plateau tournant', 36, { w: 700 });
  s += T(560, 230, '+', 90, { fill: K.red, w: 700 });
  for (var i = 0; i < 3; i++) {
    var x = 660 + i * 110;
    s += R(x, 110, 70, 230, '#C8A04A', K.ink, 4, 10) + R(x + 22, 96, 26, 16, K.ink, null, 0, 3) + R(x, 260, 70, 80, K.ink, null, 0, 6);
    s += T(x + 35, 230, 'AAA', 24, { fill: K.ink, w: 700 });
  }
  s += T(820, 400, '3 piles AAA', 36, { w: 700 }) + T(820, 444, 'paquet Duracell', 30, { fill: K.red });
  return svg('40 40 1000 430', s);
}
function figDosMiroir() {
  TS = 1.3;
  var cx = 400, cy = 390, s = '';
  s += Ci(cx, cy, 300, '#DDE3E8', K.ink, 6);
  s += Ci(cx, cy, 130, 'none', K.ink, 4, '16 12');
  s += T(cx, cy + 12, 'contour', 34, { fill: K.ink }) + T(cx, cy + 52, 'du plateau', 34, { fill: K.ink });
  [0, 90, 180, 270].forEach(function (a) {
    var r = a * Math.PI / 180, px = cx + 155 * Math.cos(r), py = cy + 155 * Math.sin(r);
    s += Ci(px, py, 25, K.felt, K.ink, 4);
  });
  s += T(cx + 220, cy - 210, 'patin', 34, { a: 'start', fill: K.red, w: 700 }) + arrow(cx + 215, cy - 200, cx + 30, cy - 168, K.red, 4);
  s += T(cx, 750, 'DOS DU MIROIR · Ø 30 cm', 38, { w: 700 });
  s += T(cx, 796, 'face brillante contre la table', 30, { fill: K.red });
  return svg('60 40 700 780', s);
}
var VIS = [[95, 20], [72, 92], [112, 150], [62, 212], [104, 268], [86, 330]];
function figDessusMiroir() {
  TS = 1.3;
  var cx = 400, cy = 390, s = '';
  s += '<defs><radialGradient id="mg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#C9D3DB"/></radialGradient></defs>';
  s += Ci(cx, cy, 300, 'url(#mg)', K.ink, 6);
  s += Ci(cx, cy, 90, 'rgba(218,67,38,.08)', K.red, 3, '10 10') + T(cx, cy + 12, 'pas au', 30, { fill: K.red }) + T(cx, cy + 46, 'centre', 30, { fill: K.red });
  VIS.forEach(function (v) {
    var r = v[1] * Math.PI / 180, px = cx + v[0] * 2.4 * Math.cos(r), py = cy + v[0] * 2.4 * Math.sin(r);
    s += Ci(px, py, 22, K.silver, K.ink, 4) + L(px - 10, py, px + 10, py, K.ink, 3) + L(px, py - 10, px, py + 10, K.ink, 3);
  });
  s += T(cx, 750, 'DESSUS DU MIROIR · 6 vis', 38, { w: 700 });
  s += T(cx, 796, 'bien espacées, un peu au hasard', 30, { fill: K.red });
  return svg('60 40 700 780', s);
}
function figCoupeVis() {
  TS = 1.3;
  var s = '';
  s += R(60, 330, 700, 26, '#C9D3DB', K.ink, 4) + T(780, 352, 'miroir', 32, { a: 'start' });
  s += '<path d="M320 330 Q 350 312 380 330 Z" fill="#E9E2A4" stroke="' + K.ink + '" stroke-width="2"/>';
  s += R(318, 318, 64, 14, K.silver, K.ink, 3, 3);
  s += R(338, 70, 24, 248, K.silver, K.ink, 3) + '<path d="M338 70 L350 30 L362 70 Z" fill="' + K.silver + '" stroke="' + K.ink + '" stroke-width="3"/>';
  for (var y = 90; y < 310; y += 20) s += L(338, y, 362, y + 8, K.ink, 2);
  s += T(420, 110, 'pointe vers le haut', 32, { a: 'start', fill: K.red, w: 700 });
  s += T(420, 300, 'tête collée (super glue)', 32, { a: 'start', w: 700 });
  s += arrow(415, 292, 392, 322, K.ink, 3);
  return svg('40 0 1000 380', s);
}

/* ---------- bougeoirs ---------- */
function bougeoir(x, base, h, opts) {
  opts = opts || {};
  var s = '';
  if (opts.pied) s += '<path d="M' + (x - 44) + ' ' + base + ' L' + (x + 44) + ' ' + base + ' L' + (x + 14) + ' ' + (base - 40) + ' L' + (x - 14) + ' ' + (base - 40) + 'Z" fill="' + (opts.piedOff ? 'none' : K.silver) + '" stroke="' + K.ink + '" stroke-width="3"' + (opts.piedOff ? ' stroke-dasharray="8 8"' : '') + '/>';
  var top = base - h;
  s += R(x - 7, top, 14, h - (opts.pied ? 40 : 0), K.silver, K.ink, 3);
  s += '<path d="M' + (x - 30) + ' ' + top + ' L' + (x + 30) + ' ' + top + ' L' + (x + 16) + ' ' + (top + 26) + ' L' + (x - 16) + ' ' + (top + 26) + 'Z" fill="' + K.silver + '" stroke="' + K.ink + '" stroke-width="3"/>';
  if (opts.bougie) {
    s += R(x - 12, top - 150, 24, 152, K.wine, K.ink, 2, 4) + L(x, top - 150, x, top - 168, K.ink, 3);
    s += '<path d="M' + x + ' ' + (top - 200) + ' C ' + (x + 14) + ' ' + (top - 180) + ' ' + (x + 8) + ' ' + (top - 166) + ' ' + x + ' ' + (top - 166) + ' C ' + (x - 8) + ' ' + (top - 166) + ' ' + (x - 14) + ' ' + (top - 180) + ' ' + x + ' ' + (top - 200) + 'Z" fill="#F2B544"/>';
  }
  return s;
}
function figBougeoirPied() {
  TS = 1.3;
  var s = '';
  s += bougeoir(150, 520, 300, { pied: true });
  s += T(150, 580, 'tel quel', 32);
  s += arrow(260, 360, 380, 360, K.red, 6);
  s += bougeoir(500, 520, 300, { pied: true, piedOff: true });
  s += T(500, 580, 'enlever le pied', 32, { fill: K.red, w: 700 });
  s += L(440, 476, 560, 476, K.red, 4, '10 8') + T(590, 486, '✂', 40, { a: 'start', fill: K.red });
  s += arrow(640, 360, 760, 360, K.red, 6);
  s += bougeoir(880, 480, 260, { bougie: true });
  s += T(880, 580, '+ bougie bordeaux', 32, { w: 700 });
  return svg('60 20 920 590', s);
}
function figGroupes() {
  TS = 1.3;
  var s = '', hs = [330, 280, 230, 190, 160, 130], lab = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3'];
  hs.forEach(function (h, i) {
    var x = 100 + i * 150;
    s += bougeoir(x, 600, h, { bougie: true });
    s += T(x, 650, lab[i], 34, { w: 700, fill: i < 3 ? K.blue : K.red });
  });
  s += T(250, 700, 'lot A : 3 tailles', 30, { fill: K.blue, w: 700 }) + T(700, 700, 'lot B : 3 tailles', 30, { fill: K.red, w: 700 });
  s += T(475, 754, '1 groupe = 6 tailles différentes · 8 groupes', 34, { w: 700 });
  return svg('20 0 920 780', s);
}

/* ---------- mousse ---------- */
function mousseRing(cx, cy, rIn, rOut, seed) {
  var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + ((rIn + rOut) / 2) + '" fill="none" stroke="' + K.green2 + '" stroke-width="' + (rOut - rIn) + '"/>';
  var n = 70, a, r, x, y, rr;
  for (var i = 0; i < n; i++) {
    a = (i / n) * Math.PI * 2 + (seed || 0);
    r = rIn + 10 + ((i * 37) % (rOut - rIn - 20));
    x = cx + r * Math.cos(a); y = cy + r * Math.sin(a); rr = 16 + (i * 13) % 18;
    s += Ci(x, y, rr, i % 3 ? K.green : K.green3, 'none');
  }
  return s;
}
function figMousse() {
  TS = 1.3;
  var cx = 520, cy = 470, s = '';
  s += Ci(cx, cy, 440, '#F7F1E4', K.grey, 3);
  s += mousseRing(cx, cy, 70, 340, 0.2);
  s += Ci(cx, cy, 66, K.black) + T(cx, cy + 10, 'plateau', 26, { fill: '#fff' });
  s += Ci(cx, cy, 150, 'none', K.ink, 5, '18 12');
  s += T(cx, 20, 'pointillé = bord du miroir', 30, { w: 700 });
  s += dimH(cx + 150, cx + 340, cy + 20, '15–20 cm', 32);
  s += T(cx, 960, 'mousse sous le miroir et autour', 30, { w: 700, fill: K.green });
  return svg('60 -30 920 1030', s);
}

/* ---------- assemblage, vue éclatée ---------- */
function figEclate() {
  TS = 1.3;
  var cx = 450, s = '';
  s += L(cx, 40, cx, 1180, K.grey, 2, '10 10');
  // table + nappe
  s += R(60, 1100, 780, 24, '#F7F1E4', K.ink, 4) + T(860, 1120, 'table', 30, { a: 'start' });
  // mousse
  s += '<ellipse cx="' + cx + '" cy="1060" rx="330" ry="34" fill="' + K.green2 + '"/>' + '<ellipse cx="' + cx + '" cy="1060" rx="60" ry="10" fill="#F7F1E4"/>';
  s += T(860, 1070, 'mousse', 30, { a: 'start', fill: K.green, w: 700 });
  // plateau
  s += R(cx - 66, 900, 132, 44, K.black, null, 0, 8) + T(860, 930, 'plateau tournant', 30, { a: 'start', w: 700 });
  // miroir + patins + vis
  s += R(cx - 150, 760, 300, 14, '#C9D3DB', K.ink, 3);
  s += R(cx - 92, 774, 22, 12, K.felt, K.ink, 2) + R(cx + 70, 774, 22, 12, K.felt, K.ink, 2);
  [-110, -60, -10, 40, 80, 120].forEach(function (dx) { s += R(cx + dx - 4, 700, 8, 60, K.silver, K.ink, 2); });
  s += T(860, 772, 'miroir + vis', 30, { a: 'start', w: 700 }) + T(860, 808, '(patins dessous)', 26, { a: 'start', fill: K.grey });
  // bougeoirs sans pied, au-dessus
  [[-110, 230], [-60, 180], [-10, 270], [40, 150], [80, 210], [120, 120]].forEach(function (p) {
    var x = cx + p[0], base = 640;
    s += R(x - 5, base - p[1], 10, p[1], K.silver, K.ink, 2);
    s += '<path d="M' + (x - 18) + ' ' + (base - p[1]) + ' L' + (x + 18) + ' ' + (base - p[1]) + ' L' + (x + 9) + ' ' + (base - p[1] + 16) + ' L' + (x - 9) + ' ' + (base - p[1] + 16) + 'Z" fill="' + K.silver + '" stroke="' + K.ink + '" stroke-width="2"/>';
    s += R(x - 8, base - p[1] - 110, 16, 110, K.wine, null, 0, 3);
  });
  s += T(860, 420, 'bougeoirs', 30, { a: 'start', w: 700 }) + T(860, 456, '+ bougies', 30, { a: 'start', w: 700 });
  return svg('40 120 1080 1060', s);
}

/* ---------- couronne ---------- */
function figCouronnePlan() {
  TS = 1.3;
  var s = '', cx = 520, cy = 470, r = 380;
  s += Ci(cx, cy, r, 'none', K.ink, 16);
  for (var i = 0; i < 12; i++) {
    var a = i * Math.PI / 6, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    s += Ci(x, y, 14, '#fff', K.red, 5);
  }
  s += dimH(cx - r, cx + r, cy, 'Ø 4 m', 54);
  s += Ci(cx + r * Math.cos(-0.5), cy + r * Math.sin(-0.5), 14, '#fff', K.red, 5);
  s += T(cx + 420, 110, 'serflex blanc', 32, { a: 'start', fill: K.red, w: 700 }) + T(cx + 420, 150, 'à chaque jonction', 30, { a: 'start', fill: K.red });
  return svg('60 50 1000 860', s);
}
function figCouronneBande() {
  TS = 1.3;
  var s = '';
  s += R(40, 60, 900, 300, 'none', K.ink, 6);
  for (var x = 40; x <= 940; x += 50) s += L(x, 60, x, 360, K.ink, 2);
  for (var y = 60; y <= 360; y += 50) s += L(40, y, 940, y, K.ink, 2);
  s += L(490, 50, 490, 370, K.red, 6, '14 10') + T(490, 410, 'jonction : serflex', 32, { fill: K.red, w: 700 });
  [110, 210, 310].forEach(function (y) { s += R(478, y - 8, 24, 16, '#fff', K.red, 4, 4); });
  s += dimV(990, 60, 360, '30 cm', 48, 'r');
  return svg('0 20 1200 420', s);
}
function figCouche(n) {
  // coupe de la bande avec les couches 0 à n
  TS = 1.3;
  var cx = 300, b = '';
  b += R(cx - 5, 110, 10, 290, K.ink, null, 0, 2);
  for (var k = 0; k < 5; k++) {
    var y = 130 + k * 56;
    b += '<path d="M' + cx + ' ' + y + ' l-150 50 l20 -24 l-70 14 l150 -60Z" fill="' + K.green + '"/>';
    b += '<path d="M' + cx + ' ' + y + ' l150 50 l-20 -24 l70 14 l-150 -60Z" fill="' + K.green + '"/>';
  }
  if (n >= 1) [[-110, 170], [100, 230], [-90, 300], [110, 350], [0, 118], [-40, 390]].forEach(function (p) { b += '<ellipse cx="' + (cx + p[0]) + '" cy="' + p[1] + '" rx="40" ry="20" fill="' + K.green3 + '" stroke="' + K.green + '" stroke-width="3"/>'; });
  if (n >= 2) [[-130, 220, K.red], [120, 290, K.gold], [-60, 360, K.red], [80, 160, '#fff'], [150, 380, K.red]].forEach(function (p) { b += Ci(cx + p[0], p[1], 24, p[2], K.ink, 3); });
  if (n >= 3) b += '<path d="M' + (cx - 180) + ' 150 Q ' + cx + ' 260 ' + (cx + 180) + ' 190 M' + (cx - 180) + ' 320 Q ' + cx + ' 260 ' + (cx + 180) + ' 360" fill="none" stroke="' + K.gold + '" stroke-width="8"/>';
  if (n >= 4) for (var j = 0; j < 12; j++) b += Ci(cx - 165 + (j % 4) * 110, 140 + Math.floor(j / 4) * 110, 13, '#F2B544', '#B07A12', 3);
  // repère de la grille
  b += T(cx + 16, 96, 'grille', 26, { a: 'start', fill: K.ink });
  return svg('40 60 560 370', b);
}

/* ---------- icônes de matériel (sans photo) ---------- */
var ICON = {
  gommette: '<circle cx="24" cy="24" r="14" fill="#2F3BA0"/>',
  metre: '<rect x="8" y="12" width="26" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M34 30h8v6h-8" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="21" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="3"/>',
  laser: '<rect x="12" y="20" width="22" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M23 18V4" stroke="#DA4326" stroke-width="3" stroke-dasharray="3 3"/>',
  crayon: '<path d="M10 38 L34 14 L38 18 L14 42 L8 42Z" fill="none" stroke="currentColor" stroke-width="3"/>',
  couteau: '<path d="M8 36 L32 12 C38 10 40 14 36 18 L14 40Z" fill="none" stroke="currentColor" stroke-width="3"/>',
  ciseaux: '<circle cx="14" cy="34" r="6" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="34" r="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M18 30 L34 8 M26 30 L14 8" stroke="currentColor" stroke-width="3"/>',
  aspirateur: '<rect x="12" y="14" width="20" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 22 L42 30" stroke="currentColor" stroke-width="3"/>',
  escabeau: '<path d="M16 42 L22 6 L28 42 M18 30h8 M19 20h6 M22 6 L36 42" fill="none" stroke="currentColor" stroke-width="3"/>',
  colle: '<rect x="16" y="16" width="16" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 16 L24 6 L28 16" fill="none" stroke="currentColor" stroke-width="3"/>',
  voiture: '<path d="M6 30 L10 20 L36 20 L42 30 L42 36 L6 36Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="14" cy="37" r="4" fill="currentColor"/><circle cx="34" cy="37" r="4" fill="currentColor"/>',
  sac: '<path d="M10 16h28l-3 24H13Z M17 16a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="3"/>',
  table: '<ellipse cx="24" cy="18" rx="18" ry="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 25v16 M16 42h16" stroke="currentColor" stroke-width="3"/>',
  tapis: '<rect x="6" y="14" width="36" height="22" rx="2" fill="#E9DCC0" stroke="currentColor" stroke-width="3"/>',
  banquette: '<path d="M8 22h32v10H8Z M8 32v8 M40 32v8 M8 22v-8 M40 22v-8" fill="none" stroke="currentColor" stroke-width="3"/>',
  banc: '<path d="M4 22h40 M10 22v14 M38 22v14" stroke="currentColor" stroke-width="4"/>',
  caisse: '<rect x="6" y="14" width="36" height="24" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 22h36 M14 14v24 M24 14v24 M34 14v24" stroke="currentColor" stroke-width="2"/>',
  pince: '<path d="M14 40 L22 22 M34 40 L26 22 M22 22 L24 6 L26 22" fill="none" stroke="currentColor" stroke-width="3"/>',
  sapin: '<path d="M24 4 L38 30 H10Z M24 16 L40 42 H8Z" fill="#4F6B2C"/>',
  feuillage: '<ellipse cx="18" cy="22" rx="10" ry="6" fill="#7E9A4A"/><ellipse cx="30" cy="30" rx="10" ry="6" fill="#4F6B2C"/><circle cx="34" cy="16" r="4" fill="#DA4326"/>',
  boules: '<circle cx="16" cy="28" r="9" fill="#DA4326"/><circle cx="32" cy="22" r="8" fill="#A97A24"/><path d="M16 19v-8 M32 14v-6" stroke="currentColor" stroke-width="2"/>',
  mousse: '<ellipse cx="24" cy="28" rx="18" ry="10" fill="#7E9A4A"/><circle cx="16" cy="26" r="5" fill="#4F6B2C"/><circle cx="30" cy="30" r="5" fill="#4F6B2C"/>',
  ticket: '<rect x="8" y="10" width="32" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 18h20 M14 24h20 M14 30h12" stroke="currentColor" stroke-width="2"/>',
  box: '<rect x="8" y="10" width="32" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="3"/>'
};
function icon(k) { return '<svg viewBox="0 0 48 48">' + (ICON[k] || ICON.box) + '</svg>'; }

/* =========================================================
   2. PRODUITS (photos Amazon)
   ========================================================= */
var P = {
  plateau: 'https://m.media-amazon.com/images/I/512L+Pbx5UL._AC_SL1500_.jpg',
  piles: 'https://m.media-amazon.com/images/I/71tS+IGqrUL._AC_SL1500_.jpg',
  miroir: 'https://m.media-amazon.com/images/I/61Rcsff4v3L._AC_SL1500_.jpg',
  patins: 'https://m.media-amazon.com/images/I/81jrrgWrgcL._AC_SL1500_.jpg',
  vis: 'https://m.media-amazon.com/images/I/41pvU7j++sL._SL1000_.jpg',
  bougeoirsA: 'https://m.media-amazon.com/images/I/61nGQqGdV2L._AC_SL1500_.jpg',
  bougeoirsB: 'https://m.media-amazon.com/images/I/51BvsP9ajWL._AC_SL1280_.jpg',
  bougies: 'https://m.media-amazon.com/images/I/71llUqF37+L._AC_SL1500_.jpg',
  nappe: 'https://m.media-amazon.com/images/I/61tXreOfJML._AC_SL1500_.jpg',
  serflexBlanc: 'https://m.media-amazon.com/images/I/51ORWb3zK2L._AC_SL1200_.jpg',
  serflexVert: 'https://m.media-amazon.com/images/I/71cfiTqI-iL._AC_SL1500_.jpg',
  guirlande: 'https://m.media-amazon.com/images/I/81kQO-XSLnL._AC_SL1500_.jpg',
  nylon: 'https://m.media-amazon.com/images/I/71Z9lpCLu2L._AC_SL1500_.jpg',
  agrafeuse: 'https://m.media-amazon.com/images/I/717ryPQQzrL._AC_SL1500_.jpg',
  medailles: 'https://m.media-amazon.com/images/I/71FcZXSh6CL._AC_SL1500_.jpg'
};

/* =========================================================
   3. LES FICHES
   ========================================================= */
var CHAPS = [
  { k: 'T', t: 'Tables', s: 'Placement, nappes, centres de table' },
  { k: 'C', t: 'Couronne', s: 'La grande couronne de l’Orangerie' },
  { k: 'D', t: 'Déco et divers', s: 'Cérémonie, numéros de table' },
  { k: 'R', t: 'Repas', s: 'Courses et cuisine' }
];

var F = [
  { id: 'R01', ch: 'R', t: 'Récupérer et ranger les courses', when: '10 h', dur: '1 h 30', ppl: '2',
    mat: [{ t: 'Une voiture', i: 'voiture' }, { t: 'Le numéro de commande', i: 'ticket' }],
    steps: [
      { t: 'Aller au magasin et récupérer la commande : une dizaine de sacs.' },
      { t: 'Revenir au château. Tout décharger en cuisine.' },
      { t: 'Trier par repas. Ranger le frais au frigo, le sec en réserve : une zone par repas.', fig: figFrigo, cap: 'Les 7 zones' },
      { t: 'Sortir en premier ce qui sert au déjeuner de vendredi midi.' }
    ] },

  { id: 'T01', ch: 'T', t: 'Placer les tables et marquer leur place', when: '10 h', dur: '1 h', ppl: '2 à 3',
    mat: [{ t: '8 gommettes bleues', i: 'gommette' }, { t: 'Mètre', i: 'metre' }, { t: 'Mètre laser', i: 'laser' }],
    steps: [
      { t: 'Mettre les 8 tables dans l’Orangerie si elles n’y sont pas.', },
      { t: 'Mesurer la place de chaque table pour le dîner, avec les cotes du plan.', fig: figTables, cap: 'Plan de l’Orangerie · centres des tables au dîner' },
      { t: 'Coller une gommette bleue au sol, au centre de chaque table. 8 gommettes.' }
    ],
    note: 'Les tables ne restent pas là : pour la cérémonie, elles sont rangées sur les côtés. Les gommettes servent à les remettre en place pour le dîner.' },

  { id: 'T02', ch: 'T', t: 'Poser les nappes', when: '11 h', dur: '30 min', ppl: '2', after: ['T01'],
    mat: [{ t: '8 grandes nappes rondes', s: 'Ø 3,05 m', img: P.nappe }],
    steps: [
      { t: 'Prendre les grandes nappes. Les petites sont pour les mange-debout.', fig: figNappes, cap: 'Grande ou petite ?' },
      { t: 'Poser une nappe sur chaque table, bien centrée.' }
    ] },

  { id: 'T03', ch: 'T', t: 'Préparer les miroirs', when: 'dès 10 h', dur: '1 h 30', ppl: '1',
    mat: [
      { t: '8 plateaux tournants', img: P.plateau }, { t: 'Piles AAA Duracell', s: '3 par plateau', img: P.piles },
      { t: '8 miroirs ronds', s: 'Ø 30 cm', img: P.miroir }, { t: 'Patins en feutre', s: '4 par miroir', img: P.patins },
      { t: '48 vis', s: '6 par miroir', img: P.vis }, { t: 'Super glue', i: 'colle' }, { t: 'Crayon', i: 'crayon' }
    ],
    steps: [
      { t: 'Mettre 3 piles AAA dans chaque plateau tournant.', fig: figPlateauPiles },
      { t: 'Retourner le miroir : face brillante contre la table. Poser le plateau au centre. Tracer le contour au crayon.' },
      { t: 'Coller 4 patins autour du rond, bien serrés contre le plateau. Enlever le plateau.', fig: figDosMiroir, cap: 'Les patins calent le plateau au centre' },
      { t: 'Retourner le miroir. Coller la tête de 6 vis, pointe en haut, bien espacées, pas au centre.', fig: figDessusMiroir },
      { t: 'Laisser sécher.', fig: figCoupeVis, cap: 'Vue de côté' }
    ] },

  { id: 'T04', ch: 'T', t: 'Préparer les bougeoirs', when: 'dès 10 h', dur: '1 h', ppl: '1',
    mat: [
      { t: 'Bougeoirs argentés, lot A', s: '3 tailles', img: P.bougeoirsA }, { t: 'Bougeoirs argentés, lot B', s: '3 tailles', img: P.bougeoirsB },
      { t: '48 bougies bordeaux', img: P.bougies }, { t: 'Couteau', i: 'couteau' }
    ],
    steps: [
      { t: 'Enlever le pied de chaque bougeoir. Garder la tige et le haut.', fig: figBougeoirPied },
      { t: 'Mettre une bougie bordeaux dans chaque bougeoir. Si elle rentre mal, retailler le bas au couteau.' },
      { t: 'Faire 8 groupes de 6 bougeoirs, tous de tailles différentes : les 3 tailles du lot A et les 3 du lot B.', fig: figGroupes, cap: 'Un groupe par table' }
    ] },

  { id: 'T05', ch: 'T', t: 'Préparer et poser la mousse', when: 'dès 11 h 30', dur: '2 h', ppl: '1', after: ['T02'],
    mat: [{ t: 'Mousse végétale', i: 'mousse' }, { t: 'Ciseaux', i: 'ciseaux' }, { t: 'Petit aspirateur', i: 'aspirateur' }],
    steps: [
      { t: 'Nettoyer la mousse : enlever la terre, aspirer si besoin.' },
      { t: 'Faire une couronne de mousse au centre de la table. Laisser au milieu la place du plateau.', fig: figMousse, cap: 'Vue de dessus' },
      { t: 'Commencer par une seule table pour tester. Couper la mousse si besoin. Puis faire les 7 autres.' }
    ] },

  { id: 'T06', ch: 'T', t: 'Assembler les centres de table', when: 'après T03, T04, T05', dur: '30 min', ppl: '1', after: ['T03', 'T04', 'T05'],
    mat: [{ t: 'Les 8 miroirs préparés', img: P.miroir }, { t: 'Les 8 groupes de bougeoirs', img: P.bougeoirsA }],
    steps: [
      { t: 'Poser un plateau tournant au milieu de chaque couronne de mousse.' },
      { t: 'Poser le miroir dessus : les patins le calent tout seuls.' },
      { t: 'Enfiler un groupe de 6 bougeoirs sur les vis : jamais deux fois la même taille.', fig: figEclate, cap: 'De bas en haut' }
    ] },

  { id: 'C01', ch: 'C', t: 'Monter la structure de la couronne', when: '14 h', dur: '1 h 30', ppl: '2', who: 'Avec Guillaume',
    mat: [{ t: 'Caisse « bibliothèque »', s: 'plaques de grille', i: 'caisse' }, { t: 'Serflex blancs', img: P.serflexBlanc }, { t: 'Pince coupante', i: 'pince' }],
    steps: [
      { t: 'Assembler les plaques de grille en une longue bande de 30 cm de haut.', fig: figCouronneBande },
      { t: 'Courber la bande en cercle de 4 m de diamètre.', fig: figCouronnePlan, cap: 'Vue de dessus' },
      { t: 'Poser un serflex blanc à chaque jonction. Couper les bouts.' },
      { t: 'Laisser la structure au sol.' }
    ] },

  { id: 'C02', ch: 'C', t: 'Habiller la couronne', when: '15 h 30', dur: '2 h', ppl: '2', after: ['C01'],
    mat: [
      { t: 'Grosses branches de sapin', i: 'sapin' }, { t: 'Serflex verts', img: P.serflexVert },
      { t: 'Lierre, houx, gui, petites branches', i: 'feuillage' }, { t: 'Boules et petites fleurs', i: 'boules' },
      { t: 'Grande guirlande lumineuse', s: '23 m', img: P.guirlande }, { t: 'Pince coupante', i: 'pince' }
    ],
    steps: [
      { t: 'Sapin : attacher les branches avec les serflex verts, toutes dans le même sens, tout le tour et des deux côtés. Le métal ne doit plus se voir.', fig: function () { return figCouche(0); }, cap: 'Coupe de la couronne · sapin des deux côtés' },
      { t: 'Feuillage : ajouter le lierre, le houx, le gui et les petites branches par-dessus.', fig: function () { return figCouche(1); } },
      { t: 'Décor : accrocher les boules et les petites fleurs.', fig: function () { return figCouche(2); } },
      { t: 'Ajouter les petites guirlandes brillantes.', fig: function () { return figCouche(3); } },
      { t: 'En dernier : enrouler la guirlande lumineuse tout autour. Brancher pour tester, puis débrancher.', fig: function () { return figCouche(4); } }
    ] },

  { id: 'D01', ch: 'D', t: 'Poser le tapis de la cérémonie', when: '14 h', dur: '15 min', ppl: '2', after: ['T01'],
    mat: [{ t: 'Le tapis', s: 'apporté par Guillaume et Sissi', i: 'tapis' }],
    steps: [
      { t: 'Dérouler le tapis contre les fenêtres, centré devant les deux grandes portes, dans la longueur.', fig: function () { return figCeremonie('tapis'); }, cap: 'Plan de la cérémonie' }
    ] },

  { id: 'D02', ch: 'D', t: 'Installer la banquette en rotin', when: '14 h', dur: '15 min', ppl: '2', after: ['D01'],
    mat: [{ t: 'La banquette en rotin', s: 'dans le salon', i: 'banquette' }],
    steps: [
      { t: 'Aller chercher la banquette en rotin dans le salon.' },
      { t: 'La poser sur le tapis, devant les grandes portes.', fig: function () { return figCeremonie('banquette'); } }
    ] },

  { id: 'D03', ch: 'D', t: 'Installer les 16 bancs', when: '14 h', dur: '1 h 30', ppl: '2',
    mat: [{ t: '16 bancs', s: 'dans la grange', i: 'banc' }],
    steps: [
      { t: 'Aller chercher les 16 bancs dans la grange. Les porter dans l’Orangerie, à deux.' },
      { t: 'Les placer comme sur le plan : 2 blocs de 4 rangées, une allée au centre.', fig: function () { return figCeremonie('bancs'); } }
    ] },

  { id: 'D04', ch: 'D', t: 'Suspendre les numéros de table', when: '11 h', dur: '1 h', ppl: '2', after: ['T01'],
    mat: [
      { t: 'Fil de nylon', img: P.nylon }, { t: 'Agrafeuse', img: P.agrafeuse }, { t: '8 médailles numérotées', img: P.medailles },
      { t: 'Mètre laser', i: 'laser' }, { t: 'Mètre', i: 'metre' }, { t: 'Grand escabeau', i: 'escabeau' }, { t: 'Ciseaux', i: 'ciseaux' }
    ],
    steps: [
      { t: 'Couper 8 fils de nylon de 5 m.' },
      { t: 'Personne 1 : poser le mètre laser sur une gommette bleue et viser le plafond.' },
      { t: 'Personne 2 : sur l’escabeau, agrafer le fil au point du laser. 2 agrafes.', fig: figPlafond, cap: 'Vue de côté' },
      { t: 'Laisser pendre le fil bien droit. Attacher la médaille du bon numéro à 1,60 m du sol. Couper le reste.', fig: figNumeros, cap: 'Le numéro de chaque table' },
      { t: 'Recommencer pour les 8 gommettes.' }
    ] }
];
var BY = {}; F.forEach(function (f) { BY[f.id] = f; });

/* =========================================================
   4. STATUTS (sur ce téléphone)
   ========================================================= */
var KEY = 'prep-mariage-sg-v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
var ST = load();
function status(id) { return (ST[id] && ST[id].s) || 'todo'; }
function setStatus(id, s, who) {
  if (s === 'todo') delete ST[id]; else ST[id] = { s: s, who: who || (ST[id] && ST[id].who) || '', at: Date.now() };
  save(ST); render();
}
function myName() { try { return localStorage.getItem(KEY + '-name') || ''; } catch (e) { return ''; } }
function setMyName(n) { try { localStorage.setItem(KEY + '-name', n); } catch (e) {} }

/* =========================================================
   5. INTERFACE
   ========================================================= */
var I = {
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ppl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.7.2 4.6 1.9 5.3 5"/></svg>',
  dur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/></svg>'
};
var LABEL = { todo: 'À faire', doing: 'En cours', done: 'Terminé' };
var filter = 'all';
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

function pill(id) {
  var s = status(id), w = ST[id] && ST[id].who;
  return '<span class="st st-' + s + '">' + LABEL[s] + (s === 'doing' && w ? ' · ' + esc(w) : '') + '</span>';
}

function renderList() {
  document.body.classList.remove('is-fiche');
  var h = '<div class="filters">';
  [['all', 'Toutes'], ['todo', 'À faire'], ['doing', 'En cours'], ['done', 'Terminées']].forEach(function (f) {
    h += '<button class="chip" data-f="' + f[0] + '" aria-pressed="' + (filter === f[0]) + '">' + f[1] + '</button>';
  });
  h += '</div>';
  CHAPS.forEach(function (c) {
    var list = F.filter(function (f) { return f.ch === c.k && (filter === 'all' || status(f.id) === filter); });
    if (!list.length) return;
    h += '<section class="chap"><div class="chap-h"><div class="chap-l">' + c.k + '</div><div class="chap-t">' + c.t + '<small>' + c.s + '</small></div></div>';
    list.forEach(function (f) {
      h += '<button class="card' + (status(f.id) === 'done' ? ' done' : '') + '" data-go="' + f.id + '">' +
        '<span class="code">' + f.id + '</span><span class="card-b"><span class="card-t">' + esc(f.t) + '</span>' +
        '<span class="meta"><span>' + I.clock + esc(f.when) + '</span><span>' + I.ppl + esc(f.ppl) + '</span><span>' + I.dur + esc(f.dur) + '</span></span></span>' +
        pill(f.id) + '</button>';
    });
    h += '</section>';
  });
  h += '<p class="foot">Prenez une tâche, suivez les étapes, appuyez sur « Terminé ».</p>';
  $('view').innerHTML = h;
  $('act').classList.add('hidden');
}

var FIGS = [];
function figHTML(fn, cap) {
  FIGS.push(fn);
  return '<figure class="fig" data-fig="' + (FIGS.length - 1) + '">' + fn() + (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
}

function renderFiche(id) {
  var f = BY[id]; if (!f) { location.hash = ''; return; }
  document.body.classList.add('is-fiche');
  FIGS = [];
  var h = '<div class="f-head"><span class="f-code"><b>' + f.id + '</b>' + CHAPS.filter(function (c) { return c.k === f.ch; })[0].t + '</span>';
  h += '<h1 class="f-title">' + esc(f.t) + '</h1></div>';
  h += '<div class="facts"><div class="fact">' + I.clock + '<b>' + esc(f.when) + '</b><small>vendredi</small></div>' +
    '<div class="fact">' + I.ppl + '<b>' + esc(f.ppl) + '</b><small>personne' + (f.ppl === '1' ? '' : 's') + '</small></div>' +
    '<div class="fact">' + I.dur + '<b>' + esc(f.dur) + '</b><small>environ</small></div></div>';
  if (f.who) h += '<div class="who">' + esc(f.who) + '</div>';
  h += '<div style="margin-bottom:4px">' + pill(f.id) + '</div>';
  if (f.after && f.after.length) {
    h += '<div class="sec-h">D’abord</div><div class="deps">';
    f.after.forEach(function (d) { h += '<a class="dep" href="#/' + d + '"><span class="dot ' + status(d) + '"></span><b>' + d + '</b>' + esc(BY[d].t) + '</a>'; });
    h += '</div>';
  }
  h += '<div class="sec-h">Matériel</div><div class="mat">';
  f.mat.forEach(function (m) {
    h += '<div class="m"><div class="m-img' + (m.img ? '' : ' ic') + '">' + (m.img ? '<img src="' + m.img + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : icon(m.i)) + '</div><div class="m-t">' + esc(m.t) + (m.s ? '<small>' + esc(m.s) + '</small>' : '') + '</div></div>';
  });
  h += '</div><div class="sec-h">Étapes</div>';
  f.steps.forEach(function (s, i) {
    h += '<div class="step"><div class="n">' + (i + 1) + '</div><p>' + esc(s.t) + '</p>' + (s.fig ? '<div class="fig-wrap" style="grid-column:1/-1">' + figHTML(s.fig, s.cap) + '</div>' : '') + '</div>';
  });
  if (f.note) h += '<div class="note">' + esc(f.note) + '</div>';
  $('view').innerHTML = h;
  window.scrollTo(0, 0);

  var s = status(f.id), a = '';
  if (s === 'todo') a = '<button class="btn btn-p" data-take="' + f.id + '">Je prends cette tâche</button>';
  else if (s === 'doing') a = '<button class="btn btn-s" data-undo="' + f.id + '">Lâcher</button><button class="btn btn-d" data-done="' + f.id + '">Terminé</button>';
  else a = '<button class="btn btn-s" data-reopen="' + f.id + '">Rouvrir la tâche</button>';
  $('actin').innerHTML = a;
  $('act').classList.remove('hidden');
}

function updateProgress() {
  var d = F.filter(function (f) { return status(f.id) === 'done'; }).length;
  $('barfill').style.width = (d / F.length * 100) + '%';
  $('progtxt').textContent = d + ' / ' + F.length + ' terminées';
}

function render() {
  updateProgress();
  var m = location.hash.match(/^#\/([A-Z]\d\d)$/);
  if (m) renderFiche(m[1]); else renderList();
}

/* ---------- événements ---------- */
var pending = null;
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-go],[data-f],[data-take],[data-done],[data-undo],[data-reopen],[data-fig]');
  if (!t) return;
  if (t.dataset.go) { location.hash = '#/' + t.dataset.go; return; }
  if (t.dataset.f) { filter = t.dataset.f; render(); return; }
  if (t.dataset.take) { pending = t.dataset.take; $('dlgname').value = myName(); $('dlg').classList.add('on'); setTimeout(function () { $('dlgname').focus(); }, 50); return; }
  if (t.dataset.done) { setStatus(t.dataset.done, 'done'); return; }
  if (t.dataset.undo) { setStatus(t.dataset.undo, 'todo'); return; }
  if (t.dataset.reopen) { setStatus(t.dataset.reopen, 'todo'); return; }
  if (t.dataset.fig) { $('zoomin').innerHTML = FIGS[+t.dataset.fig](); $('zoom').classList.add('on'); $('zoom').scrollLeft = 0; return; }
});
$('dlgok').addEventListener('click', function () {
  var n = $('dlgname').value.trim(); if (!n) { $('dlgname').focus(); return; }
  setMyName(n); $('dlg').classList.remove('on'); setStatus(pending, 'doing', n);
});
$('dlgno').addEventListener('click', function () { $('dlg').classList.remove('on'); });
$('zoomx').addEventListener('click', function () { $('zoom').classList.remove('on'); });
$('back').addEventListener('click', function () { location.hash = ''; });
window.addEventListener('hashchange', render);
render();
})();
