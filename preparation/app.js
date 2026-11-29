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
  pince: '<path d="M16 44l6-20M32 44l-6-20M22 24l2-18 2 18"/>',
  sapin: '<path d="M24 4l12 16h-6l10 14H8l10-14h-6z"/><path d="M24 34v10"/>',
  feuillage: '<path d="M8 36C12 18 26 12 40 12 38 26 30 38 8 36z"/><path d="M8 36L30 18"/>',
  boules: '<circle cx="16" cy="30" r="9"/><circle cx="33" cy="25" r="7"/><path d="M16 21v-9M33 18v-8"/>',
  mousse: '<path d="M6 34c2-8 8-10 12-8 2-6 10-8 14-2 6-2 10 4 10 10z"/>',
  box: '<rect x="8" y="10" width="32" height="28"/>'
};
function icon(k) { return '<svg viewBox="0 0 48 48" fill="none" stroke="#141414" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (IC[k] || IC.box) + '</svg>'; }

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
      { t: 'Retourner le miroir. Coller la tête de 6 vis, pointe en haut, bien espacées, pas au centre.', v: [['Plan', FIG.planDessus], ['Coupe a-a', FIG.coupeMiroir], ['Détail B', FIG.detailVis]] },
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

  { id: 'C01', ch: 'C', t: 'Monter la structure de la couronne', when: '14:00', dur: '1 h 30', ppl: '2', who: 'avec Guillaume',
    mat: [{ t: 'Caisse « bibliothèque »', s: 'plaques de grille', i: 'caisse' }, { t: 'Serflex blancs', img: P.serflexBlanc }, { t: 'Pince coupante', i: 'pince' }],
    steps: [
      { t: 'Assembler les plaques de grille en une longue bande de 30 cm de haut.', v: [['Élévation', FIG.elevBande], ['Détail D', FIG.detailSerflex]] },
      { t: 'Courber la bande en cercle de 4 m de diamètre.', v: [['Iso', FIG.isoCouronne], ['Plan', FIG.planCouronne]] },
      { t: 'Poser un serflex blanc à chaque jonction. Couper les bouts.' },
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
var filter = 'all', LBL = { todo: 'À faire', doing: 'En cours', done: 'Fait' };
function pers(p) { return p + ' pers.'; }

function renderList() {
  document.body.classList.remove('is-fiche');
  var done = F.filter(function (f) { return status(f.id) === 'done'; }).length;
  var h = '<section class="hero"><div class="big">' + F.length + '</div><div class="hero-t">tâches à faire<br>avant samedi<small>Montplaisant · vendredi 4 décembre</small></div></section>';
  h += '<p class="intro">Prenez une tâche. Suivez les étapes et les dessins. Appuyez sur « Terminé ».</p>';
  h += '<div class="segs">' + F.map(function (f) { return '<i class="' + status(f.id) + '"></i>'; }).join('') + '</div>';
  h += '<nav class="tabs">';
  [['all', 'Toutes'], ['todo', 'À faire'], ['doing', 'En cours'], ['done', 'Faites']].forEach(function (t) {
    h += '<button class="tab" data-f="' + t[0] + '" aria-pressed="' + (filter === t[0]) + '">' + t[1] + '</button>';
  });
  h += '</nav>';
  CHAPS.forEach(function (c) {
    var all = F.filter(function (f) { return f.ch === c.k; });
    var list = all.filter(function (f) { return filter === 'all' || status(f.id) === filter; });
    if (!list.length) return;
    h += '<section class="chap"><div class="chap-h"><div class="chap-l">' + c.k + '</div><div class="chap-t">' + c.t + '<small>' + c.s + '</small></div><div class="chap-n">' + all.length + ' fiche' + (all.length > 1 ? 's' : '') + '</div></div>';
    list.forEach(function (f) {
      var s = status(f.id), w = ST[f.id] && ST[f.id].who;
      h += '<button class="row ' + s + '" data-go="' + f.id + '"><span class="row-c">' + f.id + '</span><span><span class="row-t">' + esc(f.t) + '</span>' +
        '<span class="row-m" style="display:block">' + esc(f.when) + ' · ' + pers(f.ppl) + ' · ' + esc(f.dur) + (s === 'doing' && w ? ' · ' + esc(w) : '') + '</span></span><span class="box ' + s + '"></span></button>';
    });
    h += '</section>';
  });
  h += '<p class="foot">Les statuts sont gardés sur ce téléphone.</p>';
  $('view').innerHTML = h;
  $('act').classList.add('hidden');
}

var FIGS = [];
function figure(fid, views) {
  var i = FIGS.length; FIGS.push(views);
  var h = '<div class="fig" data-figbox="' + i + '"><div class="fig-h"><span class="fig-n">FIG ' + fid + '</span><span class="views">';
  views.forEach(function (v, k) { h += '<button class="vw" data-fv="' + i + ':' + k + '" aria-pressed="' + (k === 0) + '">' + esc(v[0]) + '</button>'; });
  h += '</span></div><div class="fig-b" id="fb' + i + '">' + views[0][1]() + '</div>';
  h += '<div class="fig-f"><button class="zbtn" data-zoom="' + i + '">⤢ Agrandir</button></div></div>';
  return h;
}

function renderFiche(id) {
  var f = BY[id]; if (!f) { location.hash = ''; return; }
  document.body.classList.add('is-fiche');
  FIGS = [];
  var chap = CHAPS.filter(function (c) { return c.k === f.ch; })[0], s = status(f.id), w = ST[f.id] && ST[f.id].who;
  var h = '<section class="f-top"><span class="chip">' + chap.t + '</span> ' +
    (s === 'doing' ? '<span class="chip dim">En cours' + (w ? ' · ' + esc(w) : '') + '</span>' : s === 'done' ? '<span class="chip ok">Fait</span>' : '') +
    (f.who ? ' <span class="chip acc">' + esc(f.who) + '</span>' : '') +
    '<div class="f-code">' + f.id + '</div><h1 class="f-title">' + esc(f.t) + '</h1></section>';
  h += '<div class="facts"><div class="fact"><span class="mono">Quand</span><b>' + esc(f.when) + '</b></div><div class="fact"><span class="mono">Équipe</span><b>' + pers(f.ppl) + '</b></div><div class="fact"><span class="mono">Durée</span><b>' + esc(f.dur) + '</b></div></div>';
  if (f.after && f.after.length) {
    h += '<section class="sec"><div class="sec-h">D’abord<span>' + f.after.length + '</span></div>';
    f.after.forEach(function (d) { h += '<a class="dep" href="#/' + d + '"><span class="arw">↘</span><span class="mono">' + d + '</span><span>' + esc(BY[d].t) + '</span><span class="box ' + status(d) + '"></span></a>'; });
    h += '</section>';
  }
  h += '<section class="sec"><div class="sec-h">Matériel<span>' + f.mat.length + '</span></div><div class="mat">';
  f.mat.forEach(function (m) {
    h += '<div class="m"><div class="m-i">' + (m.img ? '<img src="' + m.img + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : icon(m.i)) + '</div><div class="m-t">' + esc(m.t) + (m.s ? '<small>' + esc(m.s) + '</small>' : '') + '</div></div>';
  });
  for (var q = 0; q < (3 - f.mat.length % 3) % 3; q++) h += '<div class="m fill"></div>';
  h += '</div></section><section class="sec"><div class="sec-h">Étapes<span>' + f.steps.length + '</span></div>';
  f.steps.forEach(function (st, i) {
    var n = (i + 1 < 10 ? '0' : '') + (i + 1);
    h += '<div class="step"><div class="step-h"><div class="num">' + n + '</div><p>' + esc(st.t) + '</p></div>' + (st.v ? figure(f.id + '.' + (i + 1), st.v) : '') + '</div>';
  });
  h += '</section>';
  if (f.note) h += '<div class="sec-h" style="padding-top:18px">À savoir</div><div class="note">' + esc(f.note) + '</div>';
  h += '<div class="pad"></div>';
  $('view').innerHTML = h;
  window.scrollTo(0, 0);

  var a = '';
  if (s === 'todo') a = '<button class="btn" data-take="' + f.id + '">Je prends cette tâche</button>';
  else if (s === 'doing') a = '<button class="btn ghost" data-undo="' + f.id + '">Lâcher</button><button class="btn ok" data-done="' + f.id + '">Terminé ✓</button>';
  else a = '<button class="btn ghost" style="flex:1" data-undo="' + f.id + '">Rouvrir la tâche</button>';
  $('actin').innerHTML = a;
  $('act').classList.remove('hidden');
}

function render() {
  var d = F.filter(function (f) { return status(f.id) === 'done'; }).length;
  $('prog').textContent = (d < 10 ? '0' : '') + d + '/' + F.length;
  var m = location.hash.match(/^#\/([A-Z]\d\d)$/);
  if (m) renderFiche(m[1]); else renderList();
}

/* ---------- zoom ---------- */
var zl = 200, zf = null;
function zoomSet() { $('zoomin').style.width = zl + '%'; $('zlvl').textContent = zl + ' %'; }

/* ---------- événements ---------- */
var pending = null;
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-go],[data-f],[data-take],[data-done],[data-undo],[data-fv],[data-zoom]');
  if (!t) return;
  var d = t.dataset;
  if (d.go) { location.hash = '#/' + d.go; return; }
  if (d.f) { filter = d.f; render(); return; }
  if (d.take) { pending = d.take; $('dlgname').value = myName(); $('dlg').classList.add('on'); setTimeout(function () { $('dlgname').focus(); }, 60); return; }
  if (d.done) { setStatus(d.done, 'done'); return; }
  if (d.undo) { setStatus(d.undo, 'todo'); return; }
  if (d.fv) {
    var p = d.fv.split(':'), i = +p[0], k = +p[1];
    $('fb' + i).innerHTML = FIGS[i][k][1]();
    t.parentNode.querySelectorAll('.vw').forEach(function (b) { b.setAttribute('aria-pressed', b === t); });
    $('fb' + i).dataset.k = k;
    return;
  }
  if (d.zoom) {
    var j = +d.zoom, kk = +($('fb' + j).dataset.k || 0);
    $('zoomin').innerHTML = FIGS[j][kk][1](); zl = 200; zoomSet(); $('zoom').classList.add('on');
    $('zoomb').scrollTop = 0; $('zoomb').scrollLeft = 0;
  }
});
$('zplus').addEventListener('click', function () { zl = Math.min(400, zl + 50); zoomSet(); });
$('zminus').addEventListener('click', function () { zl = Math.max(100, zl - 50); zoomSet(); });
$('zclose').addEventListener('click', function () { $('zoom').classList.remove('on'); });
$('dlgok').addEventListener('click', function () {
  var n = $('dlgname').value.trim(); if (!n) { $('dlgname').focus(); return; }
  setMyName(n); $('dlg').classList.remove('on'); setStatus(pending, 'doing', n);
});
$('dlgno').addEventListener('click', function () { $('dlg').classList.remove('on'); });
$('back').addEventListener('click', function () { location.hash = ''; });
window.addEventListener('hashchange', render);
render();
})();
