/* Préparation S&G · fiches et interface. Statuts gardés sur le téléphone (localStorage). */
(function () {
'use strict';
var FIG = window.FIG;

/* ---------- icônes au trait (matériel sans photo) ---------- */
var IC = {
  gommette: '<circle cx="24" cy="24" r="9" fill="#2F3BA0" stroke="none"/><circle cx="24" cy="24" r="15"/>',
  metre: '<rect x="7" y="12" width="26" height="24" rx="4"/><circle cx="20" cy="24" r="5"/><path d="M33 31h9v5h-9"/>',
  laser: '<rect x="13" y="22" width="22" height="18" rx="3"/><circle cx="24" cy="31" r="3"/><path d="M24 20V5" stroke="#D9442A" stroke-dasharray="2 3"/>',
  crayon: '<path d="M10 38l4-12L32 8l8 8-18 18z"/><path d="M14 26l8 8M28 12l8 8"/>',
  couteau: '<path d="M8 38L30 16c6-6 12-2 8 4L16 42z"/><path d="M8 38l6 6"/>',
  ciseaux: '<circle cx="14" cy="35" r="6"/><circle cx="34" cy="35" r="6"/><path d="M18 30L34 6M30 30L14 6"/>',
  aspirateur: '<rect x="10" y="18" width="22" height="20" rx="5"/><circle cx="16" cy="40" r="3"/><circle cx="28" cy="40" r="3"/><path d="M32 24l10-12"/>',
  escabeau: '<path d="M14 44L22 4l8 40M17 32h10M19 20h7M22 4l12 40"/>',
  colle: '<rect x="16" y="18" width="16" height="24" rx="2"/><path d="M20 18l4-12 4 12M16 26h16"/>',
  voiture: '<path d="M6 32l5-11h26l5 11v6H6z"/><circle cx="14" cy="38" r="4"/><circle cx="34" cy="38" r="4"/><path d="M14 21l3-6h14l3 6"/>',
  ticket: '<path d="M8 12h32v8a4 4 0 000 8v8H8v-8a4 4 0 000-8z"/><path d="M16 20h16M16 28h10"/>',
  tapis: '<path d="M6 16h36v16H6z"/><path d="M6 16l-2-3M6 32l-2 3M42 16l2-3M42 32l2 3"/>',
  banquette: '<path d="M8 22h32v10H8zM8 22v-8h32v8M10 32v8M38 32v8"/>',
  banc: '<path d="M4 22h40v4H4zM10 26v14M38 26v14"/>',
  caisse: '<path d="M6 16h36v24H6zM6 24h36M14 16v24M24 16v24M34 16v24"/>',
  connecteur: '<path d="M18 18h12v12H18z" fill="#13200F"/><path d="M24 8v10M24 30v10M8 24h10M30 24h10"/>',
  pince: '<path d="M16 44l6-20M32 44l-6-20M22 24l2-18 2 18"/>',
  sapin: '<path d="M24 4l12 16h-6l10 14H8l10-14h-6z"/><path d="M24 34v10"/>',
  feuillage: '<path d="M8 36C12 18 26 12 40 12 38 26 30 38 8 36z"/><path d="M8 36L30 18"/>',
  boules: '<circle cx="16" cy="30" r="9"/><circle cx="33" cy="25" r="7"/><path d="M16 21v-9M33 18v-8"/>',
  mousse: '<path d="M6 34c2-8 8-10 12-8 2-6 10-8 14-2 6-2 10 4 10 10z"/>',
  box: '<rect x="8" y="10" width="32" height="28"/>'
};
function icon(k) { return '<svg viewBox="0 0 48 48" fill="none" stroke="#13200F" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (IC[k] || IC.box) + '</svg>'; }

/* ---------- photos des produits ---------- */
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
  grille: 'https://static01.galaxus.com/productimages/6/6/6/2/1/8/6/4/6/5/0/4/8/3/0/7/0/9/4/01a0e069-d1ea-7e96-ac09-6f8b25a68766_sea.jpeg',
  serflexVert: 'https://m.media-amazon.com/images/I/71cfiTqI-iL._AC_SL1500_.jpg',
  guirlande: 'https://m.media-amazon.com/images/I/81kQO-XSLnL._AC_SL1500_.jpg',
  nylon: 'https://m.media-amazon.com/images/I/71Z9lpCLu2L._AC_SL1500_.jpg',
  agrafeuse: 'https://m.media-amazon.com/images/I/717ryPQQzrL._AC_SL1500_.jpg',
  medailles: 'https://m.media-amazon.com/images/I/71FcZXSh6CL._AC_SL1500_.jpg'
};

/* ---------- les fiches ---------- */
var CHAPS = [
  { k: 'T', t: 'Tables', s: 'Placement, nappes, centres de table' },
  { k: 'C', t: 'Couronne', s: 'La grande couronne de l’Orangerie' },
  { k: 'D', t: 'Déco et divers', s: 'Cérémonie, numéros de table' },
  { k: 'R', t: 'Repas', s: 'Courses et cuisine' }
];
var cer = function (k) { return function () { return FIG.ceremonie(k); }; };
var couche = function (n) { return function () { return FIG.couche(n); }; };

var F = [
  { id: 'T01', ch: 'T', t: 'Placer les tables et marquer leur place', when: '10:00', dur: '1 h', ppl: '2–3',
    mat: [{ t: '8 gommettes bleues', i: 'gommette' }, { t: 'Mètre', i: 'metre' }, { t: 'Mètre laser', i: 'laser' }],
    steps: [
      { t: 'Mettre les 8 tables dans l’Orangerie si elles n’y sont pas.' },
      { t: 'Mesurer la place de chaque table au dîner, avec les cotes du plan.', v: [['Plan', FIG.planTables], ['Iso', FIG.isoGommette]] },
      { t: 'Coller une gommette bleue au sol, au centre de chaque table. 8 gommettes.' }
    ],
    note: 'Les tables ne restent pas là : pour la cérémonie, elles sont rangées sur les côtés. Les gommettes servent à les remettre en place pour le dîner.' },

  { id: 'T02', ch: 'T', t: 'Poser les nappes', when: '11:00', dur: '30 min', ppl: '2', after: ['T01'],
    mat: [{ t: '8 grandes nappes', s: 'Ø 3,05 m', img: P.nappe }],
    steps: [
      { t: 'Prendre les grandes nappes. Les petites sont pour les mange-debout.', v: [['Plan', FIG.planNappes]] },
      { t: 'Poser une nappe sur chaque table, bien centrée.', v: [['Iso', FIG.isoNappe]] }
    ] },

  { id: 'T03', ch: 'T', t: 'Préparer les miroirs', when: 'dès 10:00', dur: '1 h 30', ppl: '1',
    mat: [
      { t: '8 plateaux tournants', img: P.plateau }, { t: 'Piles AAA Duracell', s: '3 par plateau', img: P.piles },
      { t: '8 miroirs ronds', s: 'Ø 30 cm', img: P.miroir }, { t: 'Patins feutre', s: '4 par miroir', img: P.patins },
      { t: '48 vis M4', s: '6 par miroir', img: P.vis }, { t: 'Super glue', i: 'colle' }, { t: 'Crayon', i: 'crayon' }
    ],
    steps: [
      { t: 'Mettre 3 piles AAA dans chaque plateau tournant.', v: [['Iso', FIG.isoPiles]] },
      { t: 'Retourner le miroir, face brillante contre la table. Poser le plateau au centre. Tracer le contour au crayon.' },
      { t: 'Coller 4 patins autour du contour, serrés contre le plateau. Enlever le plateau.', v: [['Plan', FIG.planDos], ['Détail A', FIG.detailPatin]] },
      { t: 'Retourner le miroir. Coller la tête de 6 vis, pointe en haut, bien espacées, pas au centre.', v: [['Plan', FIG.planDessus], ['Coupe A-A', FIG.coupeMiroir], ['Détail B', FIG.detailVis]] },
      { t: 'Laisser sécher.' }
    ] },

  { id: 'T04', ch: 'T', t: 'Préparer les bougeoirs', when: 'dès 10:00', dur: '1 h', ppl: '1',
    mat: [
      { t: 'Bougeoirs lot A', s: '3 tailles', img: P.bougeoirsA }, { t: 'Bougeoirs lot B', s: '3 tailles', img: P.bougeoirsB },
      { t: '48 bougies bordeaux', img: P.bougies }, { t: 'Couteau', i: 'couteau' }
    ],
    steps: [
      { t: 'Enlever le pied de chaque bougeoir. Garder la tige et le haut.', v: [['Élévation', FIG.elevBougeoir]] },
      { t: 'Mettre une bougie bordeaux dans chaque bougeoir. Si elle rentre mal, retailler le bas au couteau.', v: [['Détail C', FIG.detailCoupelle]] },
      { t: 'Faire 8 groupes de 6 bougeoirs, tous de tailles différentes : les 3 tailles du lot A et les 3 du lot B.', v: [['Élévation', FIG.groupe]] }
    ] },

  { id: 'T05', ch: 'T', t: 'Préparer et poser la mousse', when: 'dès 11:30', dur: '2 h', ppl: '1', after: ['T02'],
    mat: [{ t: 'Mousse végétale', i: 'mousse' }, { t: 'Ciseaux', i: 'ciseaux' }, { t: 'Petit aspirateur', i: 'aspirateur' }],
    steps: [
      { t: 'Nettoyer la mousse : enlever la terre, aspirer si besoin.' },
      { t: 'Faire une couronne de mousse au centre de la table. Laisser au milieu la place du plateau.', v: [['Plan', FIG.planMousse], ['Coupe', FIG.coupeMousse]] },
      { t: 'Commencer par une seule table pour tester. Couper la mousse si besoin. Puis faire les 7 autres.' }
    ] },

  { id: 'T06', ch: 'T', t: 'Assembler les centres de table', when: 'après T03–T05', dur: '30 min', ppl: '1', after: ['T03', 'T04', 'T05'],
    mat: [{ t: 'Les 8 miroirs préparés', img: P.miroir }, { t: 'Les 8 groupes de bougeoirs', img: P.bougeoirsA }],
    steps: [
      { t: 'Poser un plateau tournant au milieu de chaque couronne de mousse.' },
      { t: 'Poser le miroir dessus : les patins le calent tout seuls.' },
      { t: 'Enfiler un groupe de 6 bougeoirs sur les vis : jamais deux fois la même taille.', v: [['Éclaté', FIG.eclate], ['Monté', FIG.assemble]] }
    ] },

  { id: 'C01', ch: 'C', t: 'Monter la structure de la couronne', when: '14:00', dur: '1 h 30', ppl: '2', who: 'Avec Guillaume',
    mat: [
      { t: '41 panneaux de grille', s: 'caisse « bibliothèque »', img: P.grille }, { t: '82 connecteurs', s: 'dans la même caisse', i: 'connecteur' },
      { t: '82 serflex blancs', img: P.serflexBlanc }, { t: 'Pince coupante', i: 'pince' }
    ],
    steps: [
      { t: 'Sortir de la caisse les panneaux de grille et les connecteurs. Compter 41 panneaux et 82 connecteurs.', v: [['Le kit', FIG.crKit]] },
      { t: 'Au sol, assembler les 41 panneaux en une seule ligne droite : un connecteur en haut et un en bas de chaque jonction.', v: [['La ligne', FIG.crLigne]] },
      { t: 'Courber doucement la ligne pour former un cercle. Relier le dernier panneau au premier avec 2 connecteurs.', v: [['Le cercle', FIG.crCercle]] },
      { t: 'À chaque jonction, ajouter 2 serflex : un juste sous le connecteur du haut, un juste au-dessus du connecteur du bas.', v: [['Détail A · une jonction', FIG.crJonction], ['Poser un serflex', FIG.crSerflex]] },
      { t: 'Laisser la structure au sol.' }
    ] },

  { id: 'C02', ch: 'C', t: 'Habiller la couronne', when: '15:30', dur: '2 h', ppl: '2', after: ['C01'],
    mat: [
      { t: 'Grosses branches de sapin', i: 'sapin' }, { t: 'Serflex verts', img: P.serflexVert },
      { t: 'Lierre, houx, gui', s: 'petites branches', i: 'feuillage' }, { t: 'Boules et fleurs', i: 'boules' },
      { t: 'Guirlande lumineuse', s: '23 m', img: P.guirlande }, { t: 'Pince coupante', i: 'pince' }
    ],
    steps: [
      { t: 'Sapin : attacher les branches avec les serflex verts, toutes dans le même sens, tout le tour et des deux côtés. Le métal ne doit plus se voir.', v: [['Coupe', couche(0)]] },
      { t: 'Feuillage : ajouter le lierre, le houx, le gui et les petites branches par-dessus.', v: [['Coupe', couche(1)]] },
      { t: 'Décor : accrocher les boules et les petites fleurs.', v: [['Coupe', couche(2)]] },
      { t: 'Ajouter les petites guirlandes brillantes.', v: [['Coupe', couche(3)]] },
      { t: 'En dernier : enrouler la guirlande lumineuse tout autour. Brancher pour tester, puis débrancher.', v: [['Coupe', couche(4)]] }
    ] },

  { id: 'D01', ch: 'D', t: 'Poser le tapis de la cérémonie', when: '14:00', dur: '15 min', ppl: '2', after: ['T01'],
    mat: [{ t: 'Le tapis', s: 'apporté par G. et S.', i: 'tapis' }],
    steps: [
      { t: 'Dérouler le tapis contre les fenêtres, centré devant les deux grandes portes, dans la longueur.', v: [['Plan', cer('tapis')]] }
    ] },

  { id: 'D02', ch: 'D', t: 'Installer la banquette en rotin', when: '14:00', dur: '15 min', ppl: '2', after: ['D01'],
    mat: [{ t: 'Banquette en rotin', s: 'dans le salon', i: 'banquette' }],
    steps: [
      { t: 'Aller chercher la banquette en rotin dans le salon.' },
      { t: 'La poser sur le tapis, devant les grandes portes.', v: [['Plan', cer('banquette')]] }
    ] },

  { id: 'D03', ch: 'D', t: 'Installer les 16 bancs', when: '14:00', dur: '1 h 30', ppl: '2',
    mat: [{ t: '16 bancs', s: 'dans la grange', i: 'banc' }],
    steps: [
      { t: 'Aller chercher les 16 bancs dans la grange. Les porter dans l’Orangerie, à deux.' },
      { t: 'Les placer comme sur le plan : 2 blocs de 4 rangées, une allée au centre. 2 bancs bout à bout par rangée.', v: [['Plan', cer('bancs')], ['Rangée', FIG.rangeeBancs]] }
    ] },

  { id: 'D04', ch: 'D', t: 'Suspendre les numéros de table', when: '11:00', dur: '1 h', ppl: '2', after: ['T01'],
    mat: [
      { t: 'Fil de nylon', img: P.nylon }, { t: 'Agrafeuse', img: P.agrafeuse }, { t: '8 médailles', s: 'numérotées', img: P.medailles },
      { t: 'Mètre laser', i: 'laser' }, { t: 'Mètre', i: 'metre' }, { t: 'Grand escabeau', i: 'escabeau' }, { t: 'Ciseaux', i: 'ciseaux' }
    ],
    steps: [
      { t: 'Couper 8 fils de nylon de 5 m.' },
      { t: 'Personne 1 : poser le mètre laser sur une gommette bleue et viser le plafond.' },
      { t: 'Personne 2 : sur l’escabeau, agrafer le fil au point du laser. 2 agrafes.', v: [['Élévation', FIG.elevPlafond], ['Détail E', FIG.detailAgrafes]] },
      { t: 'Laisser pendre le fil bien droit. Attacher la médaille du bon numéro à 1,60 m du sol. Couper le reste.', v: [['Plan', FIG.planNums]] },
      { t: 'Recommencer pour les 8 gommettes.' }
    ] },

  { id: 'R01', ch: 'R', t: 'Récupérer et ranger les courses', when: '10:00', dur: '1 h 30', ppl: '2',
    mat: [{ t: 'Une voiture', i: 'voiture' }, { t: 'Numéro de commande', i: 'ticket' }],
    steps: [
      { t: 'Aller au magasin et récupérer la commande : une dizaine de sacs.' },
      { t: 'Revenir au château. Tout décharger en cuisine.' },
      { t: 'Trier par repas. Le frais au frigo, le sec en réserve : une zone par repas.', v: [['Schéma', FIG.frigo]] },
      { t: 'Sortir en premier ce qui sert au déjeuner de vendredi midi.' }
    ] }
];
var BY = {}; F.forEach(function (f) { BY[f.id] = f; });

/* ---------- statuts ---------- */
var KEY = 'prep-mariage-sg-v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
var ST = load();
function status(id) { return (ST[id] && ST[id].s) || 'todo'; }
function setStatus(id, s, who) {
  if (s === 'todo') delete ST[id]; else ST[id] = { s: s, who: who || (ST[id] && ST[id].who) || '', at: Date.now() };
  save(); render();
}
function myName() { try { return localStorage.getItem(KEY + '-name') || ''; } catch (e) { return ''; } }
function setMyName(n) { try { localStorage.setItem(KEY + '-name', n); } catch (e) {} }

/* ---------- rendu ---------- */
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
var filter = 'all';
function meta(f) { return esc(f.when) + ' — ' + esc(f.ppl) + ' pers. — ' + esc(f.dur); }
function nDone() { return F.filter(function (f) { return status(f.id) === 'done'; }).length; }

function renderList() {
  var h = '<header class="head"><h1 class="title"><span class="u">Préparation</span><br><span class="u">Montplaisant</span></h1><span class="ring">' + nDone() + '/' + F.length + '</span></header>';
  h += '<p class="sub">Vendredi 4 décembre. Prenez une tâche, suivez les étapes, validez.</p>';
  h += '<nav class="filters">';
  [['all', 'Toutes'], ['todo', 'À faire'], ['doing', 'En cours'], ['done', 'Faites']].forEach(function (t) {
    h += '<button data-f="' + t[0] + '" aria-pressed="' + (filter === t[0]) + '">' + t[1] + '</button>';
  });
  h += '</nav>';
  CHAPS.forEach(function (c) {
    var list = F.filter(function (f) { return f.ch === c.k && (filter === 'all' || status(f.id) === filter); });
    if (!list.length) return;
    h += '<div class="lab"><b>' + c.t + '</b> — ' + c.s + '</div><div class="list">';
    list.forEach(function (f) {
      var s = status(f.id), w = ST[f.id] && ST[f.id].who;
      h += '<button class="row ' + s + '" data-go="' + f.id + '"><span class="idx">' + f.id + '</span><span><span class="rt">' + esc(f.t) + '</span>' +
        '<span class="rm">' + meta(f) + (s === 'doing' && w ? ' — ' + esc(w) : '') + '</span></span><span class="st ' + s + '"></span></button>';
    });
    h += '</div>';
  });
  h += '<p class="foot">Les statuts sont gardés sur ce téléphone.</p>';
  $('view').innerHTML = h;
  $('act').classList.add('hidden');
}

function renderFiche(id) {
  var f = BY[id]; if (!f) { location.hash = ''; return; }
  var s = status(f.id), w = ST[f.id] && ST[f.id].who, chap = CHAPS.filter(function (c) { return c.k === f.ch; })[0];
  var h = '<header class="head"><span class="code">' + f.id + ' — ' + chap.t +
    (s === 'doing' ? ' <span class="pill doing">En cours' + (w ? ', ' + esc(w) : '') + '</span>' : s === 'done' ? ' <span class="pill done">Fait</span>' : '') +
    '</span><button class="ring" id="back" aria-label="Retour">←</button></header>';
  h += '<div class="fhead"><h1 class="ftitle"><span class="u">' + esc(f.t) + '</span></h1></div>';
  h += '<div class="facts"><div class="fact"><small>Quand</small><b>' + esc(f.when) + '</b></div><div class="fact"><small>Équipe</small><b>' + esc(f.ppl) + ' pers.</b></div><div class="fact"><small>Durée</small><b>' + esc(f.dur) + '</b></div></div>';
  if (f.who) h += '<div class="sec"><span>' + esc(f.who) + '</span></div>';
  if (f.after && f.after.length) {
    h += '<div class="sec"><span>D’abord</span><span>' + f.after.length + '</span></div><div class="items">';
    f.after.forEach(function (d) { h += '<a class="dep" href="#/' + d + '"><span class="idx" style="padding:0">' + d + '</span><span class="t">' + esc(BY[d].t) + '</span><span class="st ' + status(d) + '"></span></a>'; });
    h += '</div>';
  }
  h += '<div class="sec"><span>Matériel</span><span>' + f.mat.length + '</span></div><div class="items">';
  f.mat.forEach(function (m) {
    h += '<div class="mat"><div class="thumb">' + (m.img ? '<img src="' + m.img + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : icon(m.i)) + '</div><div class="t">' + esc(m.t) + (m.s ? '<small>' + esc(m.s) + '</small>' : '') + '</div></div>';
  });
  h += '</div><div class="sec"><span>Étapes</span><span>' + f.steps.length + '</span></div><div class="items">';
  var first = true;
  f.steps.forEach(function (st, i) {
    h += '<div class="step"><div class="sh"><span class="idx">' + (i < 9 ? '0' : '') + (i + 1) + '</span><p>' + esc(st.t) + '</p></div>';
    (st.v || []).forEach(function (v) {
      h += '<div class="view"><div class="vcap"><span>' + esc(v[0]) + '</span>' + (first ? '<span>Doigt appuyé : loupe</span>' : '') + '</div><div class="fz">' + v[1]() + '</div></div>';
      first = false;
    });
    h += '</div>';
  });
  h += '</div>';
  if (f.note) h += '<div class="sec"><span>À savoir</span></div><p class="note">' + esc(f.note) + '</p>';
  h += '<div class="pad"></div>';
  $('view').innerHTML = h;
  window.scrollTo(0, 0);
  $('back').addEventListener('click', function () { location.hash = ''; });

  var a = '';
  if (s === 'todo') a = '<button class="btn" data-take="' + f.id + '"><span>Je prends cette tâche</span><span>→</span></button>';
  else if (s === 'doing') a = '<button class="btn min" data-undo="' + f.id + '">Lâcher</button><button class="btn done" data-done="' + f.id + '"><span>C’est terminé</span><span>✓</span></button>';
  else a = '<button class="btn" data-undo="' + f.id + '"><span>Rouvrir la tâche</span><span>↺</span></button>';
  $('actin').innerHTML = a;
  $('act').classList.remove('hidden');
}

function render() {
  var m = location.hash.match(/^#\/([A-Z]\d\d)$/);
  if (m) renderFiche(m[1]); else renderList();
}

/* ---------- loupe : doigt appuyé sur un dessin ---------- */
var LZ = 2.6, LR = 84, lp = { el: null, t: null, on: false, x: 0, y: 0 };
function loupeShow(el, x, y) {
  var svgEl = el.querySelector('svg'); if (!svgEl) return;
  var r = svgEl.getBoundingClientRect();
  if (!lp.on) { $('loupein').innerHTML = svgEl.outerHTML; lp.on = true; $('loupe').classList.add('on'); }
  var inner = $('loupein'); inner.style.width = (r.width * LZ) + 'px';
  inner.style.left = (LR - (x - r.left) * LZ) + 'px'; inner.style.top = (LR - (y - r.top) * LZ) + 'px';
  var L = $('loupe'); L.style.left = Math.max(4, Math.min(window.innerWidth - 2 * LR - 4, x - LR)) + 'px'; L.style.top = Math.max(4, y - 2 * LR - 36) + 'px';
}
function loupeHide() { lp.on = false; clearTimeout(lp.t); $('loupe').classList.remove('on'); }
document.addEventListener('touchstart', function (e) {
  var el = e.target.closest('.fz'); if (!el) return;
  var t = e.touches[0]; lp.el = el; lp.x = t.clientX; lp.y = t.clientY;
  clearTimeout(lp.t); lp.t = setTimeout(function () { loupeShow(el, lp.x, lp.y); }, 220);
}, { passive: true });
document.addEventListener('touchmove', function (e) {
  if (!lp.el) return;
  var t = e.touches[0];
  if (lp.on) { e.preventDefault(); loupeShow(lp.el, t.clientX, t.clientY); return; }
  if (Math.abs(t.clientX - lp.x) > 8 || Math.abs(t.clientY - lp.y) > 8) { clearTimeout(lp.t); lp.el = null; }
}, { passive: false });
document.addEventListener('touchend', function () { lp.el = null; loupeHide(); });
document.addEventListener('touchcancel', function () { lp.el = null; loupeHide(); });
document.addEventListener('contextmenu', function (e) { if (e.target.closest('.fz')) e.preventDefault(); });
document.addEventListener('mousemove', function (e) {
  if (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return;
  var el = e.target.closest && e.target.closest('.fz');
  if (el) { lp.on && lp.el !== el && loupeHide(); lp.el = el; loupeShow(el, e.clientX, e.clientY); } else if (lp.on) { lp.el = null; loupeHide(); }
});

/* ---------- actions ---------- */
var pending = null;
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-go],[data-f],[data-take],[data-done],[data-undo]');
  if (!t) return;
  var d = t.dataset;
  if (d.go) { location.hash = '#/' + d.go; return; }
  if (d.f) { filter = d.f; render(); return; }
  if (d.take) { pending = d.take; $('dlgname').value = myName(); $('dlg').classList.add('on'); setTimeout(function () { $('dlgname').focus(); }, 60); return; }
  if (d.done) { setStatus(d.done, 'done'); return; }
  if (d.undo) { setStatus(d.undo, 'todo'); return; }
});
$('dlgok').addEventListener('click', function () {
  var n = $('dlgname').value.trim(); if (!n) { $('dlgname').focus(); return; }
  setMyName(n); $('dlg').classList.remove('on'); setStatus(pending, 'doing', n);
});
$('dlgno').addEventListener('click', function () { $('dlg').classList.remove('on'); });
window.addEventListener('hashchange', render);
render();
})();
