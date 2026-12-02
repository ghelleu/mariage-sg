/* Préparation S&G · version papier : un sommaire, puis une page par fiche */
(function () {
'use strict';
var D = window.PREP, F = D.F, CH = D.CHAPS;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« '); }
var BY = {}; F.forEach(function (f) { BY[f.id] = f; });
var order = [];
CH.forEach(function (c) { F.forEach(function (f) { if (f.ch === c.k) order.push(f); }); });
var chapName = {}; CH.forEach(function (c) { chapName[c.k] = c.t; });

var h = '<section class="page cover"><h1>Préparation<br>Montplaisant</h1>';
h += '<p class="sub">Vendredi 4 décembre. ' + order.length + ' fiches. Cocher quand c’est fait.</p><div class="cols">';
CH.forEach(function (c) {
  var l = order.filter(function (f) { return f.ch === c.k; }); if (!l.length) return;
  h += '<div class="grp"><h2>' + esc(c.t) + '</h2>';
  l.forEach(function (f) { h += '<div class="li"><span class="box"></span><span class="code">' + f.id + '</span><span>' + esc(f.t) + '</span></div>'; });
  h += '</div>';
});
h += '</div></section>';

order.forEach(function (f) {
  var multiPage = false, start = h.length;
  h += '<section class="page">';
  h += '<div class="hd"><span class="code">' + f.id + '</span><div><div class="ch">' + esc(chapName[f.ch]) + '</div><h1>' + esc(f.t) + '</h1></div>';
  h += '<div class="sign"><span class="box"></span> Fait<br>Par : ____________</div></div>';
  var facts = [];
  if (f.ppl) facts.push('<span><small>Équipe</small><b>' + esc(f.ppl) + ' pers.</b></span>');
  if (f.dur) facts.push('<span><small>Durée</small><b>' + esc(f.dur) + '</b></span>');
  if (f.after && f.after.length) facts.push('<span><small>D’abord</small><b>' + f.after.join(', ') + '</b></span>');
  if (f.who) facts.push('<span><small>Avec</small><b>' + esc(f.who.replace(/^Avec /, '')) + '</b></span>');
  if (facts.length) h += '<div class="facts">' + facts.join('') + '</div>';
  if (f.intro) h += '<p class="intro">' + esc(f.intro) + '</p>';
  if (f.mat && f.mat.length) {
    h += '<h3>Matériel</h3><div class="mat">';
    f.mat.forEach(function (m) { h += '<div><span class="box"></span><span>' + esc(m.t) + (m.s ? ' <small>· ' + esc(m.s) + '</small>' : '') + '</span></div>'; });
    h += '</div>';
  }
  h += '<h3>Étapes</h3><div class="steps">';
  f.steps.forEach(function (st, i) {
    var V = st.pv || st.v || [];
    if (st.pages) multiPage = true;
    var figs = '', wide = false, n = V.length;
    V.forEach(function (v) {
      var out = v[1]();
      if (/class="wide"/.test(out)) wide = true;
      figs += '<div class="fig"><div class="cap">' + esc(v[0]) + '</div>' + out + '</div>';
    });
    var full = wide || n > 1;
    h += '<div class="st' + (full ? ' full' : '') + '"><p><span class="n">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' + esc(st.pt || st.t) + '</p>' +
      (n > 1 ? '<div style="display:grid;grid-template-columns:repeat(' + (/<img/.test(figs) ? 1 : Math.min(n, 3)) + ',1fr);gap:4mm">' + figs + '</div>' : figs) + '</div>';
  });
  h += '</div>';
  if (f.note) h += '<div class="note">' + esc(f.note) + '</div>';
  h += '</section>';
  if (multiPage) h = h.slice(0, start) + h.slice(start).replace('<section class="page">', '<section class="page multi">');
});
document.getElementById('doc').innerHTML = h;
// ajuster chaque fiche pour qu'elle tienne sur une page A4 (hauteur utile 274 mm)
var LIM = 274 * 96 / 25.4 - 6;
var imgs = [].slice.call(document.images);
Promise.all(imgs.map(function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); })).then(function () {
[].forEach.call(document.querySelectorAll('section.page:not(.multi)'), function (sec) {
  var lv = ['', 'fit1', 'fit2', 'fit3', 'fit4', 'fit5'];
  for (var i = 1; i < lv.length && sec.scrollHeight > LIM; i++) { if (lv[i - 1]) sec.classList.remove(lv[i - 1]); sec.classList.add(lv[i]); }
  if (sec.scrollHeight > LIM) sec.setAttribute('data-over', '1');
  else if (!/fit/.test(sec.className) && sec.querySelector('.fig') && sec.scrollHeight < LIM * 0.62) {
    sec.classList.add('roomy');
    if (sec.scrollHeight > LIM) sec.classList.remove('roomy');
  }
});
document.body.setAttribute('data-ready', '1');
});
})();
