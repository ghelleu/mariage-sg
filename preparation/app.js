/* Préparation S&G · fiches et interface. Statuts partagés via le Google Sheet (onglet 13_Statuts) quand SYNC est renseigné. */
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
  chaise: '<path d="M14 6v36M34 6v36M14 24h20M14 8h20M14 16h20"/>',
  serrecable: '<rect x="18" y="20" width="12" height="10" fill="#13200F"/><path d="M21 20c-6-14 12-14 6 0M21 30v14M27 30v14"/>',
  mousqueton: '<path d="M18 12a6 6 0 0112 0v24a6 6 0 01-12 0z"/><path d="M18 16l4 18"/>',
  panneau: '<rect x="12" y="6" width="24" height="34"/><path d="M6 44h36"/>',
  carton: '<rect x="8" y="12" width="32" height="22"/><path d="M14 20h20M14 26h12"/>',
  trombone: '<path d="M20 40V12a5 5 0 0110 0v24a3 3 0 01-6 0V16"/>',
  bougie: '<rect x="20" y="16" width="8" height="26"/><path d="M24 16V8"/>',
  pot: '<path d="M10 20h28l-4 22H14z"/><path d="M24 20V4M24 12l-8-6M24 10l8-5"/>',
  neon: '<rect x="8" y="18" width="32" height="12" rx="6"/><path d="M24 18V4"/>',
  guirlande: '<path d="M4 16q20 18 40 0"/><circle cx="12" cy="22" r="3"/><circle cx="24" cy="25" r="3"/><circle cx="36" cy="22" r="3"/>',
  voilage: '<path d="M6 8h36M10 8c-2 12 2 24-2 36M22 8c-2 12 2 24-2 36M34 8c-2 12 2 24-2 36"/>',
  telephone: '<rect x="15" y="4" width="18" height="40" rx="3"/><path d="M21 38h6"/>',
  sono: '<rect x="12" y="4" width="24" height="40"/><circle cx="24" cy="30" r="7"/><circle cx="24" cy="14" r="3"/>',
  chausson: '<path d="M6 32c0-8 8-12 16-12h8c8 0 12 6 12 12v4H6z"/>',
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
  { k: 'D', t: 'Déco et divers', s: 'Cérémonie, murs, salons' },
  { k: 'S', t: 'Sono', s: 'Concept Son' },
  { k: 'A', t: 'Accueil', s: 'Chambres et arrivées' },
  { k: 'R', t: 'Repas', s: 'Courses et cuisine' },
  { k: 'E', t: 'Cérémonie', s: 'Répétition et enfants' },
];
var cer = function (k) { return function () { return FIG.ceremonie(k); }; };
var seg = function (n) { return function () { return FIG.crSegment(n); }; };

var F = [
  { id: 'T01', ch: 'T', t: 'Placer les tables en mode cérémonie', when: 'Vendredi', dur: '1 h', ppl: '2–3',
    mat: [{ t: 'Mètre', i: 'metre' }, { t: 'Mètre laser', i: 'laser' }],
    steps: [
      { t: 'Mettre les 8 tables dans l’Orangerie si elles n’y sont pas.' },
      { t: 'Les pousser vers les deux bouts de la salle, tassées au maximum : 4 côté salon, 4 à l’autre bout. Le centre reste libre pour la cérémonie. Le centre des tables est à 1,40 m de chaque long mur.', v: [['Plan', cer('tables')]] }
    ]
  },

  { id: 'T02', ch: 'T', t: 'Poser les nappes', when: 'Vendredi', dur: '30 min', ppl: '2', after: ['T01'],
    mat: [{ t: '8 grandes nappes', s: 'Ø 3,05 m', img: P.nappe }],
    steps: [
      { t: 'Prendre les grandes nappes. Les petites sont pour les mange-debout.', v: [['Plan', FIG.planNappes]] },
      { t: 'Poser une nappe sur chaque table, bien centrée.', v: [['Iso', FIG.isoNappe]] }
    ] },

  { id: 'T03', ch: 'T', t: 'Préparer les miroirs des centres de table', when: 'Vendredi', dur: '1 h 30', ppl: '1',
    mat: [
      { t: '8 plateaux tournants', img: P.plateau }, { t: 'Piles AAA Duracell', s: '3 par plateau', img: P.piles },
      { t: '8 miroirs ronds', s: 'Ø 30 cm, fragiles', img: P.miroir }, { t: 'Patins feutre', s: '4 par miroir', img: P.patins },
      { t: '48 vis tête plate', s: '6 par miroir', img: P.vis }, { t: 'Super glue', i: 'colle' }, { t: 'Crayon', i: 'crayon' }
    ],
    steps: [
      { t: 'Mettre 3 piles AAA dans chaque plateau tournant.', v: [['Iso', FIG.isoPiles]] },
      { t: 'Poser le miroir sur une surface propre, face brillante dessous. Poser le plateau au centre. Tracer le contour au crayon.' },
      { t: 'Coller 4 patins autour du contour, en laissant un petit jeu : ils ne doivent pas toucher le plateau, sinon ça frotte et ça ne tourne plus. Enlever le plateau.', v: [['Plan', FIG.planDos], ['Détail A', FIG.detailPatin]] },
      { t: 'Retourner le miroir. Coller 6 vis tête plate, pointe en haut, sur un cercle de Ø 22 cm : une tous les 60°.', v: [['Plan', FIG.planDessus], ['Coupe A-A', FIG.coupeMiroir]] },
      { t: 'Une petite goutte de colle par vis, pas plus : elle ne doit presque pas dépasser.', v: [['Détail B', FIG.detailVis]] },
      { t: 'Laisser sécher.' }
    ],
    note: 'Les miroirs sont fragiles. Les tenir par les bords et ne pas toucher la face brillante.' },

  { id: 'T04', ch: 'T', t: 'Préparer les bougeoirs', when: 'Vendredi', dur: '1 h', ppl: '1',
    mat: [
      { t: 'Bougeoirs lot A', s: '3 tailles', img: P.bougeoirsA }, { t: 'Bougeoirs lot B', s: '3 tailles', img: P.bougeoirsB },
      { t: '48 bougies bordeaux', img: P.bougies }, { t: 'Couteau', i: 'couteau' }
    ],
    steps: [
      { t: 'Sortir les pièces de chaque bougeoir. Le pied ne sert pas : le mettre de côté.', v: [['Élévation', FIG.elevBougeoir]] },
      { t: 'Visser la tête sur la tige.' },
      { t: 'Mettre une bougie bordeaux dans chaque tête. Si elle rentre mal, retailler le bas au couteau.', v: [['Détail C', FIG.detailCoupelle]] },
      { t: 'Faire 8 groupes de 6 bougeoirs, tous de tailles différentes : les 3 tailles du lot A et les 3 du lot B.', v: [['Élévation', FIG.groupe]] }
    ] },

  { id: 'T05', ch: 'T', t: 'Préparer et poser la mousse', when: 'Vendredi', dur: '2 h', ppl: '1', after: ['T02'],
    mat: [{ t: 'Mousse végétale', i: 'mousse' }, { t: 'Ciseaux', i: 'ciseaux' }, { t: 'Petit aspirateur', i: 'aspirateur' }],
    steps: [
      { t: 'Nettoyer la mousse : enlever la terre, aspirer si besoin.' },
      { t: 'Faire une couronne de mousse au centre de la table. Laisser au milieu la place du plateau.', v: [['Plan', FIG.planMousse], ['Coupe', FIG.coupeMousse]] },
      { t: 'Commencer par une seule table pour tester. Couper la mousse si besoin. Puis faire les 7 autres.' }
    ] },

  { id: 'T06', ch: 'T', t: 'Monter les centres de table et les cacher sous les tables', when: 'Vendredi', dur: '30 min', ppl: '1', after: ['T02', 'T03', 'T04'],
    mat: [{ t: 'Les 8 miroirs préparés', img: P.miroir }, { t: 'Les 8 plateaux tournants', img: P.plateau }, { t: 'Les 8 groupes de bougeoirs', s: 'avec leurs bougies', img: P.bougeoirsA }],
    steps: [
      { t: 'Poser le miroir sur le plateau tournant : les patins le calent tout seuls.' },
      { t: 'Enfiler les 6 bougeoirs, avec leurs bougies, sur les vis du miroir : jamais deux fois la même taille.', v: [['Éclaté', FIG.eclate], ['Monté', FIG.assemble]] },
      { t: 'Poser le centre de table monté sous sa table, au centre.', v: [['Élévation', FIG.t6Sous]] },
      { t: 'Vérifier que rien ne se voit : la nappe doit tout cacher.' }
    ],
    note: 'C’est une surprise. Samedi, Emna n’aura qu’à les sortir et les poser sur les tables.' },

  { id: 'T07', ch: 'T', t: 'Poser les serviettes et les menus', when: 'Vendredi', dur: '', ppl: '', after: ['T02', 'D18'],
    mat: [{ t: 'Les serviettes', i: 'carton' }, { t: 'Un steamer', i: 'box' }, { t: 'Les menus avec les prénoms', s: 'faits en D18', i: 'carton' }],
    steps: [
      { t: 'Passer un coup de steamer sur les serviettes.' },
      { t: 'Plier chaque serviette en 3 dans la longueur : un rectangle très allongé.', v: [['Plier', FIG.t7Plier]] },
      { t: 'Poser la serviette : 2 tiers sur la table, 1 tiers qui tombe.', v: [['Coupe', FIG.t7Coupe], ['Plan', FIG.t7Plan]] },
      { t: 'Poser le menu sur la serviette.' }
    ],
    note: 'Pignol dresse les tables. Nous posons seulement les nappes (T02), les serviettes et les menus.' },

  { id: 'C01', ch: 'C', t: 'Monter la structure de la couronne', when: 'Vendredi', dur: '1 h', ppl: '2', who: 'Avec Guillaume',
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

  { id: 'C02', ch: 'C', t: 'Habiller la couronne', when: 'Vendredi', dur: '2 h', ppl: '2', after: ['C01'],
    mat: [
      { t: 'Grosses branches de sapin', i: 'sapin' }, { t: 'Serflex verts', img: P.serflexVert },
      { t: 'Lierre, houx, gui', s: 'petites branches', i: 'feuillage' }, { t: 'Boules et fleurs', i: 'boules' },
      { t: 'Guirlande lumineuse', s: '23 m', img: P.guirlande }, { t: 'Pince coupante', i: 'pince' }
    ],
    steps: [
      { t: 'Sapin : attacher les branches avec les serflex verts, toutes dans le même sens, tout le tour et des deux côtés. Le métal ne doit plus se voir.', v: [['Iso · un segment', seg(0)]] },
      { t: 'Feuillage : ajouter le lierre, le houx, le gui et les petites branches par-dessus.', v: [['Iso · un segment', seg(1)]] },
      { t: 'Décor : accrocher les boules et les petites fleurs.', v: [['Iso · un segment', seg(2)]] },
      { t: 'Ajouter les petites guirlandes brillantes.', v: [['Iso · un segment', seg(3)]] },
      { t: 'En dernier : enrouler la guirlande lumineuse tout autour. Brancher pour tester, puis débrancher.', v: [['Iso · un segment', seg(4)]] }
    ] },

  { id: 'C03', ch: 'C', t: 'Lever et fixer la couronne au plafond', when: 'Vendredi', dur: '', ppl: '', after: ['C02'],
    mat: [
      { t: 'Fil de nylon', s: '16 × 5 m', img: P.nylon }, { t: 'Serre-câbles nylon', s: 'fournis avec le fil', i: 'serrecable' },
      { t: '1 mousqueton', i: 'mousqueton' }, { t: 'Ciseaux', i: 'ciseaux' }
    ],
    steps: [
      { t: 'Couper 16 fils de nylon de 5 m.', v: [['Les fils', FIG.c3Fils]] },
      { t: 'Plier chaque fil en 2. Le passer en boucle sur le haut de la structure. 16 points, bien espacés tout autour.', v: [['Iso', FIG.c3Iso], ['Détail A', FIG.c3Pli]] },
      { t: 'Au bout de chaque brin, faire une petite boucle avec un serre-câble. 32 boucles en tout.', v: [['Une boucle', FIG.c3Boucle]] },
      { t: 'Réunir les 32 boucles dans le mousqueton central.', v: [['Détail B', FIG.c3Mousqueton]] },
      { t: 'Accrocher le mousqueton au palan : fiche C04.' }
    ] },

  { id: 'C05', ch: 'C', t: 'Fabriquer la rallonge de la guirlande de la couronne', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'La bobine de câble', s: 'environ 30 m' }, { t: '1 prise mâle' }, { t: '1 prise femelle' }, { t: 'Les wagos' }, { t: 'Pince à dénuder' }, { t: 'Tournevis' }],
    steps: [
      { t: 'Tout est débranché pendant le montage.' },
      { t: 'Monter une prise mâle à un bout du câble, une prise femelle à l’autre bout. Le fil vert-jaune, s’il y en a un, va sur la borne de terre.', v: [['La rallonge', FIG.c5Rallonge]] },
      { t: 'Brancher la guirlande de la couronne sur la prise femelle.' },
      { t: 'Faire courir le câble le long de la couronne, dans la suspente, le long de la poutre, puis le faire redescendre jusqu’à la multiprise.', v: [['Le trajet', FIG.c5Trajet]] }
    ],
    note: 'Travail électrique : à confier à quelqu’un qui sait câbler une prise.' },

  { id: 'D01', ch: 'D', t: 'Poser le tapis de la cérémonie', when: 'Vendredi', dur: '15 min', ppl: '2', after: ['T01'],
    mat: [{ t: 'Le tapis', s: '2,90 × 3,60 m, apporté par G. et S.', i: 'tapis' }],
    steps: [
      { t: 'Dérouler le tapis contre le mur des fenêtres, devant les deux grandes portes. Le grand côté (3,60 m) le long du mur.', v: [['Plan', cer('tapis')]] }
    ] },

  { id: 'D02', ch: 'D', t: 'Installer la banquette en rotin', when: 'Vendredi', dur: '15 min', ppl: '2', after: ['D01'],
    mat: [{ t: 'La banquette', s: 'dans le salon, celle-ci', img: 'img/banquette.jpg' }],
    steps: [
      { t: 'Aller chercher la banquette dans le salon : celle de la photo.' },
      { t: 'La poser sur le tapis, devant les grandes portes.', v: [['Plan', cer('banquette')]] }
    ] },

  { id: 'D03', ch: 'D', t: 'Installer les 16 bancs', when: 'Vendredi', dur: '1 h 30', ppl: '2',
    mat: [{ t: '16 bancs', s: 'dans la grange', i: 'banc' }, { t: '8 chaises pliantes en métal', s: 'si besoin', i: 'chaise' }],
    steps: [
      { t: 'Aller chercher les 16 bancs dans la grange. Les porter dans l’Orangerie, à deux.' },
      { t: 'Les placer comme sur le plan : 2 blocs de 4 rangées, une allée au centre. 2 bancs bout à bout par rangée.', v: [['Plan', cer('bancs')], ['Rangée', FIG.rangeeBancs]] },
      { t: 'Si besoin, ajouter des chaises pliantes en métal. 8 au total.' }
    ] },

  { id: 'D04', ch: 'D', t: 'Suspendre les numéros de table', when: 'Vendredi', dur: '1 h', ppl: '2', after: ['T01'],
    mat: [
      { t: 'Fil de nylon', img: P.nylon }, { t: 'Agrafeuse', img: P.agrafeuse }, { t: '8 médailles', s: 'numérotées', img: P.medailles },
      { t: 'Mètre laser', i: 'laser' }, { t: 'Mètre', i: 'metre' }, { t: 'Grand escabeau', i: 'escabeau' }, { t: 'Ciseaux', i: 'ciseaux' }
    ],
    steps: [
      { t: 'Couper 8 fils de nylon de 5 m.' },
      { t: 'Mesurer au sol la place du centre de chaque table au dîner, avec les cotes du plan.', v: [['Plan', FIG.planTables]] },
      { t: 'Personne 1 : poser le mètre laser sur ce point et viser le plafond.' },
      { t: 'Personne 2 : sur l’escabeau, agrafer le fil au point du laser. 2 agrafes.', v: [['Élévation', FIG.elevPlafond]] },
      { t: 'Laisser pendre le fil bien droit. Attacher la médaille du bon numéro à 1,60 m du sol. Couper le reste.', v: [['Plan', FIG.planNums]] },
      { t: 'Recommencer pour les 8 tables.' }
    ] },

  { id: 'D05', ch: 'D', t: 'Accrocher les panneaux muraux', when: 'Vendredi', dur: '2 h', ppl: '2',
    mat: [{ t: '8 panneaux', s: '1,00 × 1,40 m' }, { t: 'Fil de nylon', s: '8 m par panneau', img: P.nylon }, { t: 'Agrafeuse', img: P.agrafeuse }, { t: 'Mètre' }, { t: 'Grand escabeau' }],
    steps: [
      { t: 'Les 8 panneaux vont sur le long mur côté maison : 4 de chaque côté de la porte. Faire glisser le dessin pour tout voir.', v: [['Élévation du mur', FIG.d5Elev]] },
      { t: 'Couper un fil de nylon de 8 m par panneau.' },
      { t: 'Agrafer un bout du fil au plafond. Mesurer 1 m. Agrafer l’autre bout. Le fil fait un grand arceau qui pend.', v: [['Élévation', FIG.d5Fix]] },
      { t: 'Poser le panneau sur l’arceau.' },
      { t: 'Pincer le milieu du fil pour régler la hauteur : le bas du panneau à 1,20 m du sol.' }
    ],
    note: 'Ordre des panneaux : à confirmer avec Guillaume.' },

  { id: 'D07', ch: 'D', t: 'Coller les noms des chambres', when: 'Vendredi', dur: '1 h 30', ppl: '',
    mat: [{ t: 'Cartons des noms de chambre' }],
    steps: [
      { t: 'Repérer sur le plan à qui est chaque chambre. Toucher le plan pour l’ouvrir en grand.', v: [['Plan · aile gauche', FIG.d7Gauche], ['Plan · aile droite', FIG.d7Droite]],
        pv: [['Aile gauche · haut', FIG.d7P1], ['Aile gauche · bas', FIG.d7P2], ['Aile droite · haut', FIG.d7P3], ['Aile droite · bas', FIG.d7P4], ['Hors du plan, en bas à droite', FIG.d7P5]], pages: 2, pt: 'Repérer sur le plan à qui est chaque chambre.' },
      { t: 'Coller chaque carton sur la porte de sa chambre.' }
    ] },

  { id: 'D16', ch: 'D', t: 'Attacher les étiquettes et les pampilles sur les clés', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: '60 vieilles clés' }, { t: 'Les petites étiquettes' }, { t: 'Les pampilles' }],
    steps: [
      { t: 'Sur chacune des 60 vieilles clés, attacher une petite étiquette et une pampille.' }
    ] },

  { id: 'D18', ch: 'D', t: 'Joindre les prénoms aux menus', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Les menus', s: '10 × 21 cm', i: 'carton' }, { t: 'Les cartons des prénoms', s: '6,4 × 4 cm', i: 'carton' }, { t: 'Trombones', i: 'trombone' }],
    steps: [
      { t: 'Poser le carton du prénom en bas à droite du menu, comme sur le dessin.', v: [['Face', FIG.d18Menu]] },
      { t: 'Attacher les deux avec un trombone.' }
    ] },

  { id: 'D09', ch: 'D', t: 'Bougies et photophores', when: 'Vendredi', dur: '2 h', ppl: '',
    mat: [{ t: 'Bougies blanches', s: 'en chandelles' }, { t: 'Bougeoirs Amazon' }],
    steps: [
      { t: 'Mettre une bougie blanche dans chaque bougeoir.' },
      { t: 'En poser sur les tables du vin d’honneur et sur les cheminées.' },
      { t: 'Répartir les autres un peu partout dans les salons.' }
    ] },

  { id: 'D20', ch: 'D', t: 'Décorer la rambarde de l’escalier', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Branches de sapin', i: 'sapin' }, { t: 'Boules de Noël', i: 'boules' }],
    steps: [
      { t: 'Attacher des branches de sapin le long de la rambarde.' },
      { t: 'Ajouter des boules de Noël.' }
    ] },

  { id: 'D10', ch: 'D', t: 'Compositions de l’entrée', when: 'Vendredi', dur: '3 h', ppl: '',
    mat: [{ t: 'Grands pots', i: 'pot' }, { t: 'Gravier', s: 'de la cour du château', i: 'pot' }],
    steps: [
      { t: 'Remplir les pots avec le gravier de la cour du château.' },
      { t: 'Piquer les éléments dans le gravier : de grandes compositions style ikebana. Le gravier les tient debout.' }
    ] },

  { id: 'D11', ch: 'D', t: 'Installer les néons de la cérémonie', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Les tubes Astera', s: 'dans leurs caisses', img: 'https://media.astera-led.com/wp-content/uploads/FP1_TitanTube_V2-400x400.png' }, { t: 'Fil de nylon', img: P.nylon }, { t: 'Ciseaux', i: 'ciseaux' }],
    steps: [
      { t: 'Suspendre chaque tube à une applique de l’Orangerie avec un fil de nylon. Tous à la même hauteur.', v: [['Face', FIG.d11Face]] },
      { t: 'Le tube reste bien vertical, presque contre le mur. Son pied en trépied touche le mur et le cale : il ne tourne pas.', v: [['Coupe', FIG.d11Coupe]] }
    ] },

  { id: 'D12', ch: 'D', t: 'Poser les mini guirlandes à piles', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Mini guirlandes lumineuses à piles', i: 'guirlande' }],
    steps: [
      { t: 'Poser les mini guirlandes sur les tables du vin d’honneur.' },
      { t: 'Si besoin, en mettre aussi sur la mousse des centres de table.' }
    ] },

  { id: 'D13', ch: 'D', t: 'Poser le voilage champagne', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: '2 voilages champagne', s: '0,90 m de large' }, { t: 'Fil de nylon', img: P.nylon }, { t: 'Mètre' }],
    steps: [
      { t: 'Tendre un fil de nylon en travers de la salle, à 5,20 m du mur du salon.', v: [['Plan', FIG.d13Plan]] },
      { t: 'Accrocher les 2 voilages sur le fil : 1,45 m depuis le mur des fenêtres, 0,90 m de voilage, 1,00 m d’écart, 0,90 m de voilage.', v: [['Face', FIG.d13Face]] },
      { t: 'Ils doivent pouvoir tomber facilement : à la fin de la cérémonie, on tire dessus.' }
    ] },

  { id: 'D21', ch: 'D', t: 'Réception des mange-debout', when: 'Vendredi', dur: '', ppl: '',
    mat: [],
    steps: [{ t: 'Réception des mange-debout' }],
    note: 'Détails à compléter.' },

  { id: 'D22', ch: 'D', t: 'Installer les tables buffet et bar, avec le nappage', when: 'Vendredi', dur: '', ppl: '',
    mat: [],
    steps: [{ t: 'Installation tables buffet et bar + nappage' }],
    note: 'Détails à compléter.' },

  { id: 'S05', ch: 'S', t: 'Récupérer la sono chez Concept Son', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Le matériel doit être au château avant 14h, pour l’installation du son.',
    mat: [{ t: 'Une voiture assez grande', i: 'voiture' }, { t: 'Le bon de location', i: 'ticket' }, { t: 'Un téléphone', s: 'pour filmer', i: 'telephone' }],
    steps: [
      { t: 'Confirmer l’adresse et l’heure de retrait avec Sébastien de Concept Son' },
      { t: 'Partir avec une voiture assez grande pour le matériel' },
      { t: 'Vérifier le matériel contre le bon de location avant de partir' },
      { t: 'Écouter les explications. Les filmer si besoin.' },
      { t: 'Déposer le matériel au château, à l’emplacement du son' }
    ] },

  { id: 'S01', ch: 'S', t: 'Monter la sono', when: 'Vendredi', dur: '2 h 30', ppl: '2', after: ['S05'],
    mat: [{ t: 'La sono de Concept Son', i: 'sono' }],
    steps: [
      { t: 'Monter la sono en suivant les explications de Concept Son, ou la vidéo.' }
    ] },

  { id: 'A01', ch: 'A', t: 'Poser les chaussons dans les chambres', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Chaussons d’hôtel', i: 'chausson' }, { t: 'La répartition des chambres', i: 'ticket' }],
    steps: [
      { t: 'Les chambres sont déjà prêtes.' },
      { t: 'Poser des chaussons d’hôtel sur chaque lit, selon la répartition des chambres.' }
    ] },

  { id: 'A02', ch: 'A', t: 'Accueil des arrivants', when: 'Vendredi', dur: '4 h 45', ppl: '',
    mat: [{ t: 'La répartition des chambres', i: 'ticket' }],
    steps: [
      { t: 'Pas de clés : chacun trouve sa chambre seul.' },
      { t: 'Si besoin, accompagner quelqu’un jusqu’à sa chambre.' }
    ] },

  { id: 'R01', ch: 'R', t: 'Livraison et rangement', when: 'Vendredi', dur: '1 h 30', ppl: '2',
    intro: 'La commande arrive au nom de Sissi entre 8h30 et 9h30. Elle contient trois lots : courses normales, brunch, alcool fort. L’équipe doit avoir la liste du brunch imprimée sous les yeux pour isoler ces produits dès le déchargement.',
    mat: [{ t: 'La liste du brunch', s: 'imprimée', i: 'ticket' }, { t: 'Le bon de livraison', i: 'ticket' }, { t: 'Étiquette « BRUNCH — NE PAS TOUCHER »', i: 'carton' }],
    steps: [
      { t: 'Être au château à 8h30 et réceptionner au nom de Sissi' },
      { t: 'Vérifier la commande contre le bon de livraison et signaler les manquants' },
      { t: 'Courses normales : ranger dans les frigos et placards de la cuisine' },
      { t: 'Brunch : isoler dans un frigo ou une étagère dédiée, étiquetée « BRUNCH — NE PAS TOUCHER »' },
      { t: 'Alcool fort : ranger dans la cuisine' },
      { t: 'Produits de salle de bain : répartir dans les chambres des invités' }
    ] },

  { id: 'R17', ch: 'R', t: 'Courses à Montagnat', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Fromage et charcuterie sont pour le brunch : ils rejoignent la zone brunch au retour. Le pain couvre trois repas : vendredi midi, vendredi soir et samedi matin.',
    mat: [{ t: 'Une voiture', i: 'voiture' }],
    steps: [
      { t: 'Fromages, pour le brunch : Le Fromager Fabien Picard, 290 route de Certines, 01250 Montagnat. 06 24 83 66 25. 9h30–13h30 et 14h30–19h (à confirmer).' },
      { t: 'Charcuterie, pour le brunch : La.Boucherie, chemin des Métrillots, 01250 Montagnat. 04 74 23 29 21.' },
      { t: 'Pain, pour vendredi midi, vendredi soir et samedi matin : Boulangerie NÖL, 67 chemin du Moulin de Noirefontaine, 01250 Montagnat. 04 74 32 00 34. 6h–19h30.' }
    ] },

  { id: 'R18', ch: 'R', t: 'Caviste à Bourg-en-Bresse', when: 'Vendredi', dur: '', ppl: '',
    intro: 'La Cave du Grumeur, 37 rue Charles Robin (centre-ville), 04 74 45 26 99. Le caviste est prévenu de notre venue vendredi. Fermé de 12h30 à 14h.',
    mat: [{ t: 'Une voiture', i: 'voiture' }],
    steps: [
      { t: 'Sélectionner 18 bouteilles de vin blanc' },
      { t: 'Prévoir au moins 3 références : sur certaines, il n’a que 6 bouteilles en stock' },
      { t: 'Acheter la bouteille de cognac' }
    ],
    note: 'Si les horaires collent, cette équipe peut enchaîner avec le drive de 15h45, dans la même ville (R19).' },

  { id: 'R19', ch: 'R', t: 'Drive et huîtres, Leclerc Bourg-en-Bresse', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Retrait du drive de boissons soft à 15h45, puis achat des huîtres au rayon marée du même Leclerc. Le drive contient des glaçons : on ne traîne pas et on rentre directement au château.',
    mat: [{ t: 'Une voiture assez grande', s: 'pour les packs', i: 'voiture' }, { t: 'Nom et numéro de la commande drive', i: 'ticket' }],
    steps: [
      { t: 'Avoir le nom et le numéro de la commande drive' },
      { t: 'Partir avec une voiture assez grande pour les packs' },
      { t: 'Acheter les huîtres au rayon marée' },
      { t: 'Au retour : glaçons au congélateur en premier, softs en réserve, huîtres au frais' }
    ] },

  { id: 'A05', ch: 'A', t: 'État des lieux du château, à l’arrivée', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Première mission de la journée, avant la livraison et toute installation. Il protège la caution : tout ce qui n’est pas noté à l’entrée pourra nous être reproché à la sortie.',
    mat: [{ t: 'Un téléphone', s: 'pour les photos', i: 'telephone' }],
    steps: [
      { t: 'Faire le tour avec le propriétaire ou son représentant' },
      { t: 'Photographier chaque pièce utilisée, chambres comprises' },
      { t: 'Noter les dégâts déjà présents (murs, sols, mobilier, vaisselle)' },
      { t: 'Vérifier cuisine, frigos et placards disponibles pour la livraison' },
      { t: 'Récupérer les clés et noter les consignes (chauffage, alarme, poubelles, horaires)' },
      { t: 'Faire signer l’état des lieux et en garder une copie' }
    ] },

  { id: 'A06', ch: 'A', t: 'Récupérer Analyn à la gare', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Une voiture', i: 'voiture' }],
    steps: [
      { t: 'Confirmer la gare et l’heure d’arrivée de son train' }
    ] },

  { id: 'A07', ch: 'A', t: 'Repérage avec Ron et Guillaume Blot', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Ron et Guillaume Blot passent au château pour un repérage. Une personne les accueille et leur fait faire le tour.',
    mat: [],
    steps: [
      { t: 'Confirmer leur heure de venue au château' },
      { t: 'Désigner qui les accueille et qui fait le tour avec eux (je suggère Guillaume avec Ron sur le son et Sissi avec Guillaume sur les photos)' }
    ] },

  { id: 'R20', ch: 'R', t: 'Récupérer les plateaux de charcuterie', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Une voiture', i: 'voiture' }],
    steps: [
      { t: 'Aller chercher les plateaux de charcuterie.' },
      { t: 'Les ramener au château.' }
    ],
    note: 'Lieu et horaire : à confirmer avec Guillaume.' },

  { id: 'R21', ch: 'R', t: 'Remplir les fioles de calva', when: 'Vendredi', dur: '', ppl: '',
    mat: [{ t: 'Une cinquantaine de petites fioles' }, { t: 'Le calva' }],
    steps: [
      { t: 'Remplir chaque fiole de calva.' },
      { t: 'Les garder de côté, toutes ensemble.' }
    ] },

  { id: 'R22', ch: 'R', t: 'Préparer les caisses du bar sous la table du bar', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Le bar est tenu par Pignol, on ne s’en occupe pas. On prépare seulement les caisses d’alcools et de softs pour après : samedi soir, quand le traiteur part, il suffit de les sortir sur la table.',
    mat: [{ t: 'Des caisses' }, { t: 'Gin', s: '3 bouteilles' }, { t: 'Vodka', s: '2 bouteilles' }, { t: 'Whisky', s: '2 bouteilles' }, { t: 'Rhum ambré', s: '1 bouteille' }, { t: 'Rhum blanc', s: '1 bouteille' }, { t: 'Cognac', s: '1 bouteille' }, { t: 'Tonic', s: '10 bouteilles de 1 L' }, { t: 'Cola', s: '8 bouteilles de 1,5 L' }, { t: 'Jus d’orange', s: '4 bouteilles de 1 L' }, { t: 'Eau gazeuse', s: '6 bouteilles de 1 L' }, { t: 'Eau plate', s: '8 bouteilles de 1,5 L' }, { t: 'Jus de citron', s: '2 bouteilles de 1 L' }, { t: 'Ginger beer', s: '6 bouteilles de 20 cl' }, { t: 'Sirop de sucre', s: '1 bouteille' }, { t: 'Grenadine', s: '1 bouteille' }],
    steps: [
      { t: 'Prendre dans les courses les alcools et les softs de la liste.' },
      { t: 'Les ranger dans les caisses.' },
      { t: 'Cacher les caisses sous la table du bar.' }
    ] },

  { id: 'R23', ch: 'R', t: 'Installer le coin des bons alcools', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Un petit coin salon pour se poser et prendre un très bon whisky. Ces alcools ne servent pas aux cocktails.',
    mat: [{ t: 'Une petite desserte' }, { t: '4 ou 5 très bonnes bouteilles', s: 'whisky et autres' }, { t: 'Quelques verres' }],
    steps: [
      { t: 'Trouver un endroit dans un des salons.' },
      { t: 'Y installer la petite desserte.' },
      { t: 'Poser dessus les 4 ou 5 bouteilles et les verres.' }
    ] },

  { id: 'E01', ch: 'E', t: 'Répétition de la cérémonie', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Répétition avec Camille et David, les officiants, sur le lieu de la cérémonie de samedi.',
    mat: [],
    steps: [
      { t: 'Caler l’heure avec Camille et David' },
      { t: 'Avoir Emna avec nous à ce moment-là' },
      { t: 'Faire un passage complet : entrées, prises de parole, remise des alliances, sortie' }
    ] },

  { id: 'E02', ch: 'E', t: 'Brief des enfants', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Un brief court au groupe d’enfants.',
    mat: [],
    steps: [
      { t: 'Expliquer leur rôle et quand ils entrent' },
      { t: 'Désigner un adulte référent pour Ozzy pendant la cérémonie' }
    ] },

  { id: 'E03', ch: 'E', t: 'Remplir les sachets de pétales rouges', when: 'Vendredi', dur: '', ppl: '',
    intro: 'Les invités lancent les pétales pendant la cérémonie.',
    mat: [{ t: 'Les sachets' }, { t: 'Les pétales rouges' }],
    steps: [
      { t: 'Remplir chaque sachet de pétales rouges.' },
      { t: 'Les garder ensemble, prêts pour la cérémonie.' }
    ] }
];
var BY = {}; F.forEach(function (f) { BY[f.id] = f; });
window.PREP = { F: F, CHAPS: CHAPS, IC: IC };
if (!document.getElementById('view')) return;

/* ---------- statuts ---------- */
var KEY = 'prep-mariage-sg-v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
var ST = load();
function status(id) { return (ST[id] && ST[id].s) || 'todo'; }
function setStatus(id, s, who) {
  if (s === 'todo') delete ST[id]; else ST[id] = { s: s, who: who || (ST[id] && ST[id].who) || '', at: Date.now() };
  save(); render();
  push(id, s, (ST[id] && ST[id].who) || '');
}

/* ---------- synchronisation entre tous les téléphones (Google Sheet, onglet 13_Statuts) ---------- */
var SYNC = 'https://script.google.com/macros/s/AKfycbwsjzx6wvqJ6dHCDlH0xHNJVgBGh_w-tc_H0NLpFiqDlySC_WVvs9YYs3E4JLQvcmlZ/exec';
var syncOK = false, lastJSON = '';
function apply(data) {
  if (!data || data.error) return;
  var next = {};
  Object.keys(data).forEach(function (k) { if (data[k].s && data[k].s !== 'todo') next[k] = { s: data[k].s, who: data[k].who || '', at: data[k].t || 0 }; });
  var j = JSON.stringify(next);
  syncOK = true;
  if (j === lastJSON) return;
  lastJSON = j; ST = next; save();
  if (!document.querySelector('.dlg.on')) render();
}
function pull() {
  if (!SYNC) return;
  fetch(SYNC + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(apply).catch(function () { syncOK = false; });
}
function push(id, s, who) {
  if (!SYNC) return;
  fetch(SYNC, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ id: id, s: s, who: who }) })
    .then(function (r) { return r.json(); }).then(apply).catch(function () { syncOK = false; setTimeout(function () { push(id, s, who); }, 5000); });
}
if (SYNC) {
  pull();
  setInterval(function () { if (!document.hidden) pull(); }, 8000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) pull(); });
}
function myName() { try { return localStorage.getItem(KEY + '-name') || ''; } catch (e) { return ''; } }
function setMyName(n) { try { localStorage.setItem(KEY + '-name', n); } catch (e) {} }

/* ---------- rendu ---------- */
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
var filter = 'all';
function meta(f) { return [f.ppl ? esc(f.ppl) + ' pers.' : '', esc(f.dur)].filter(Boolean).join(' — '); }
function nDone() { return F.filter(function (f) { return status(f.id) === 'done'; }).length; }

var MODEK = KEY + '-mode';
var mode = (function () { try { return localStorage.getItem(MODEK) || 'list'; } catch (e) { return 'list'; } })();
function topbar() {
  return '<nav class="tog"><button data-m="list" aria-pressed="' + (mode === 'list') + '">Liste</button><button data-m="grid" aria-pressed="' + (mode === 'grid') + '">Grille</button><span class="ring">' + nDone() + '/' + F.length + '</span></nav>';
}
function renderList() {
  document.body.classList.toggle('gridmode', mode === 'grid');
  if (mode === 'grid') { renderGrid(); return; }
  var h = topbar();
  h += '<header class="head"><h1 class="title"><span class="u">Préparation</span><br><span class="u">Montplaisant</span></h1></header>';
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
  h += '<p class="foot">' + (SYNC ? 'Statuts partagés entre tous les téléphones, mis à jour toutes les 8 secondes.' : 'Les statuts sont gardés sur ce téléphone.') + '</p>';
  $('view').innerHTML = h;
  $('act').classList.add('hidden');
}
function renderGrid() {
  var order = [];
  CHAPS.forEach(function (c) { F.forEach(function (f) { if (f.ch === c.k) order.push(f); }); });
  var h = topbar() + '<div class="grid" id="grid">';
  order.forEach(function (f) {
    var s = status(f.id);
    h += '<button class="cell ' + s + '" data-go="' + f.id + '" aria-label="' + esc(f.t) + '">' + f.id + '</button>';
  });
  h += '</div>';
  $('view').innerHTML = h;
  $('act').classList.add('hidden');
  fitGrid();
}
function fitGrid() {
  var g = $('grid'); if (!g) return;
  var n = g.children.length, W = g.clientWidth, H = window.innerHeight - g.getBoundingClientRect().top - 16;
  var best = 1, bs = 0;
  for (var c = 1; c <= n; c++) { var r = Math.ceil(n / c), sz = Math.min(W / c, H / r); if (sz > bs) { bs = sz; best = c; } }
  var rows = Math.ceil(n / best);
  g.style.gridTemplateColumns = 'repeat(' + best + ',1fr)';
  g.style.gridTemplateRows = 'repeat(' + rows + ',1fr)';
  g.style.height = H + 'px';
  g.style.fontSize = Math.max(14, Math.min(34, Math.min(W / best, H / rows) * 0.3)) + 'px';
}
window.addEventListener('resize', function () { if (mode === 'grid' && !location.hash) fitGrid(); });

function renderFiche(id) {
  document.body.classList.remove('gridmode');
  var f = BY[id]; if (!f) { location.hash = ''; return; }
  var s = status(f.id), w = ST[f.id] && ST[f.id].who, chap = CHAPS.filter(function (c) { return c.k === f.ch; })[0];
  var h = '<header class="head"><span class="code"><span class="cid">' + f.id + '</span>' + chap.t +
    (s === 'doing' ? ' <span class="pill doing">En cours' + (w ? ', ' + esc(w) : '') + '</span>' : s === 'done' ? ' <span class="pill done">Fait</span>' : '') +
    '</span><button class="ring" id="back" aria-label="Retour">←</button></header>';
  h += '<div class="fhead"><h1 class="ftitle"><span class="u">' + esc(f.t) + '</span></h1></div>';
  h += '<div class="facts"><div class="fact"><small>Équipe</small><b>' + (f.ppl ? esc(f.ppl) + ' pers.' : '—') + '</b></div><div class="fact"><small>Durée</small><b>' + (f.dur ? esc(f.dur) : '—') + '</b></div></div>';
  if (f.intro) h += '<p class="intro">' + esc(f.intro) + '</p>';
  if (f.who) h += '<div class="sec"><span>' + esc(f.who) + '</span></div>';
  if (f.after && f.after.length) {
    h += '<div class="sec"><span>D’abord</span><span>' + f.after.length + '</span></div><div class="items">';
    f.after.forEach(function (d) { h += '<a class="dep" href="#/' + d + '"><span class="idx">' + d + '</span><span class="t">' + esc(BY[d].t) + '</span><span class="st ' + status(d) + '"></span></a>'; });
    h += '</div>';
  }
  if (f.mat.length) h += '<div class="sec"><span>Matériel</span><span>' + f.mat.length + '</span></div><div class="items">';
  f.mat.forEach(function (m) {
    h += '<div class="mat' + (m.img || m.i ? '' : ' nothumb') + '">' + (m.img || m.i ? '<div class="thumb">' + (m.img ? '<img src="' + m.img + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : icon(m.i)) + '</div>' : '') + '<div class="t">' + esc(m.t) + (m.s ? '<small>' + esc(m.s) + '</small>' : '') + '</div></div>';
  });
  h += (f.mat.length ? '</div>' : '') + '<div class="sec"><span>Étapes</span><span>' + f.steps.length + '</span></div><div class="items">';
  var first = true;
  f.steps.forEach(function (st, i) {
    h += '<div class="step"><div class="sh"><span class="num">' + (i < 9 ? '0' : '') + (i + 1) + '</span><p>' + esc(st.t) + '</p></div>';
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
  var t = e.target.closest('[data-go],[data-f],[data-m],[data-take],[data-done],[data-undo]');
  if (!t) return;
  var d = t.dataset;
  if (d.go) { location.hash = '#/' + d.go; return; }
  if (d.f) { filter = d.f; render(); return; }
  if (d.m) { mode = d.m; try { localStorage.setItem(MODEK, mode); } catch (e) {} render(); return; }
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
