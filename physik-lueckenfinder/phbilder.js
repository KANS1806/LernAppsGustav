/* PhBilder – Skizzen für den Physik-Lückenfinder: Messdiagramm, Schaltplan, Strahl an einer Grenzfläche,
   Hebel, Energieniveauschema. Alle Funktionen liefern SVG-Text; Farben kommen per CSS-Klassen aus der Seite. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PhBilder = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function r(x) { return Math.round(x * 10) / 10; }
  function z(x) { return String(Math.round(x * 1e6) / 1e6).replace('.', ',').replace('-', '−'); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(b, h, inhalt, titel, maxB) {
    return '<svg class="graf skizze" viewBox="0 0 ' + r(b) + ' ' + r(h) + '" role="img" aria-label="' + esc(titel || 'Skizze') + '" style="max-width:' + Math.round(maxB || b) + 'px">' + inhalt + '</svg>';
  }
  function text(x, y, t, o) {
    o = o || {};
    return '<text class="d-text' + (o.kl ? ' ' + o.kl : '') + '" x="' + r(x) + '" y="' + r(y) + '" text-anchor="' + (o.anker || 'middle') + '"' + (o.gr ? ' style="font-size:' + o.gr + 'px"' : '') + '>' + esc(t) + '</text>';
  }
  function linie(x1, y1, x2, y2, kl, extra) { return '<path class="' + (kl || 'd-seite') + '" d="M' + r(x1) + ' ' + r(y1) + 'L' + r(x2) + ' ' + r(y2) + '"' + (extra || '') + '/>'; }

  /* Messdiagramm: o = { x: [0, xmax], y: [ymin, ymax], dx, dy (Gitter), xName, yName,
       linien: [{ punkte: [[x, y], …], kl }], kurven: [{ f, kl }], punkte: [[x, y], …] } */
  function diagramm(o) {
    var B = 380, H = 250, L = 52, R = 22, O = 26, U = 40, w = B - L - R, h = H - O - U;
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];
    function px(x) { return L + (x - x0) / (x1 - x0) * w; }
    function py(y) { return O + (y1 - y) / (y1 - y0) * h; }
    var s = '', i, n;
    n = Math.round((x1 - x0) / o.dx);
    for (i = 0; i <= n; i++) { var xv = x0 + i * o.dx; s += linie(px(xv), py(y0), px(xv), py(y1), 'g-gitter'); s += '<text class="g-zahl" x="' + r(px(xv)) + '" y="' + r(py(y0) + 16) + '" text-anchor="middle">' + z(xv) + '</text>'; }
    n = Math.round((y1 - y0) / o.dy);
    for (i = 0; i <= n; i++) { var yv = y0 + i * o.dy; s += linie(px(x0), py(yv), px(x1), py(yv), 'g-gitter'); s += '<text class="g-zahl" x="' + r(L - 6) + '" y="' + r(py(yv) + 4) + '" text-anchor="end">' + z(yv) + '</text>'; }
    var ya = py(Math.max(y0, Math.min(0, y1)));
    s += '<path class="g-achse" d="M' + L + ' ' + r(ya) + 'H' + (B - 8) + 'M' + L + ' ' + (py(y0)) + 'V' + (O - 12) + '"/>';
    s += '<path class="g-spitze" d="M' + (B - 4) + ' ' + r(ya) + 'l-10 -5v10zM' + L + ' ' + (O - 16) + 'l-5 10h10z"/>';
    s += '<text class="g-achsname" x="' + (B - 6) + '" y="' + r(ya - 8) + '" text-anchor="end">' + esc(o.xName || 'x') + '</text>';
    s += '<text class="g-achsname" x="' + (L + 8) + '" y="' + (O - 10) + '">' + esc(o.yName || 'y') + '</text>';
    (o.linien || []).forEach(function (li) {
      s += '<path class="g-kurve ' + (li.kl || '') + '" fill="none" d="' + li.punkte.map(function (p, k) { return (k ? 'L' : 'M') + r(px(p[0])) + ' ' + r(py(p[1])); }).join('') + '"/>';
    });
    (o.kurven || []).forEach(function (k) {
      var d = '', m = 100;
      for (var j = 0; j <= m; j++) { var xx = x0 + (x1 - x0) * j / m, yy = k.f(xx); if (!isFinite(yy)) continue; yy = Math.max(y0 - (y1 - y0) * 0.05, Math.min(y1 + (y1 - y0) * 0.05, yy)); d += (d ? 'L' : 'M') + r(px(xx)) + ' ' + r(py(yy)); }
      s += '<path class="g-kurve ' + (k.kl || '') + '" fill="none" d="' + d + '"/>';
    });
    (o.punkte || []).forEach(function (p) { s += '<circle class="g-punkt" cx="' + r(px(p[0])) + '" cy="' + r(py(p[1])) + '" r="4"/>'; });
    return svg(B, H, s, o.titel || 'Diagramm', 400);
  }

  /* Schaltplan mit Spannungsquelle und Widerständen: o = { art: 'reihe' | 'parallel', namen: ['R₁', 'R₂'], quelle: 'U' } */
  function bauteil(x, y, name, senkrecht) {
    if (senkrecht) return '<rect class="b-leer" x="' + (x - 9) + '" y="' + (y - 22) + '" width="18" height="44"/>' + text(x + 16, y + 5, name, { anker: 'start', kl: 'd-fett' });
    return '<rect class="b-leer" x="' + (x - 22) + '" y="' + (y - 9) + '" width="44" height="18"/>' + text(x, y - 16, name, { kl: 'd-fett' });
  }
  function schaltung(o) {
    var s = '', B = 340, H = 200, l = 40, rr = 300, ob = 40, un = 170, n = o.namen.length;
    /* Quelle unten in der Mitte */
    s += linie(l, ob, l, un) + linie(l, un, 155, un) + linie(185, un, rr, un) + linie(rr, un, rr, ob);
    s += linie(160, un - 16, 160, un + 16, 'd-seite', ' style="stroke-width:2.5"') + linie(178, un - 9, 178, un + 9, 'd-seite', ' style="stroke-width:5"');
    s += linie(155, un, 160, un) + linie(178, un, 185, un) + text(169, un + 30, o.quelle || 'U', { kl: 'd-fett' });
    if (o.art === 'reihe') {
      s += linie(l, ob, rr, ob);
      var st = (rr - l) / (n + 1);
      o.namen.forEach(function (nm, i) { s += '<rect class="d-weiss" x="' + r(l + st * (i + 1) - 24) + '" y="' + (ob - 4) + '" width="48" height="8" style="fill:var(--surface);stroke:none"/>' + bauteil(l + st * (i + 1), ob, nm); });
    } else {
      var x1 = 110, x2 = 230, abst = 100 / Math.max(1, n - 1);
      s += linie(l, ob, x1, ob) + linie(x2, ob, rr, ob);
      o.namen.forEach(function (nm, i) {
        var y = n === 1 ? ob : 20 + i * Math.min(50, abst);
        s += linie(x1, y, 148, y) + linie(192, y, x2, y) + bauteil(170, y, nm);
      });
      var yl = 20 + (n - 1) * Math.min(50, abst);
      s += linie(x1, 20, x1, yl) + linie(x2, 20, x2, yl);
      s += '<circle class="g-punkt" cx="' + x1 + '" cy="' + ob + '" r="3.5"/><circle class="g-punkt" cx="' + x2 + '" cy="' + ob + '" r="3.5"/>';
      H = Math.max(H, yl + 80);
    }
    return svg(B, H + 22, s, o.titel || 'Schaltplan', 330);
  }

  /* Lichtstrahl an einer Grenzfläche: o = { alpha, beta (null = Totalreflexion), oben, unten, reflex: true } */
  function grenzflaeche(o) {
    var B = 300, H = 240, mx = 150, my = 120, L = 105, s = '';
    s += '<rect x="0" y="' + my + '" width="' + B + '" height="' + (H - my) + '" style="fill:var(--accent-soft)"/>';
    s += linie(0, my, B, my) + linie(mx, 12, mx, H - 12, 'd-hilfe', ' style="stroke-dasharray:6 5"');
    var a = o.alpha * Math.PI / 180;
    s += '<path class="d-hervor-linie" d="M' + r(mx - L * Math.sin(a)) + ' ' + r(my - L * Math.cos(a)) + 'L' + mx + ' ' + my + '"/>';
    if (o.reflex || o.beta === null) s += '<path class="d-hervor-linie" style="stroke-dasharray:' + (o.beta === null ? '0' : '4 4') + '" d="M' + mx + ' ' + my + 'L' + r(mx + L * Math.sin(a)) + ' ' + r(my - L * Math.cos(a)) + '"/>';
    if (o.beta !== null && o.beta !== undefined) { var b = o.beta * Math.PI / 180; s += '<path class="d-hervor-linie" d="M' + mx + ' ' + my + 'L' + r(mx + L * Math.sin(b)) + ' ' + r(my + L * Math.cos(b)) + '"/>'; }
    s += text(10, my - 10, o.oben || 'Luft', { anker: 'start' }) + text(10, my + 22, o.unten || 'Glas', { anker: 'start' }) + text(mx + 6, 24, 'Lot', { anker: 'start' });
    if (o.wName) s += text(mx - 16, my - 40, o.wName, { kl: 'd-fett', anker: 'end' });
    return svg(B, H, s, o.titel || 'Lichtstrahl an einer Grenzfläche', 280);
  }

  /* Hebel: o = { links: [Abstand in Einheiten, Text], rechts: [Abstand, Text], max: Einheiten je Seite } */
  function hebel(o) {
    var B = 360, H = 150, mx = 180, y = 70, e = 150 / o.max, s = '';
    s += '<rect class="b-leer" x="' + (mx - e * o.max - 6) + '" y="' + (y - 5) + '" width="' + (2 * e * o.max + 12) + '" height="10" rx="3"/>';
    s += '<path class="b-voll" d="M' + mx + ' ' + (y + 5) + 'l-14 26h28z"/>';
    for (var i = -o.max; i <= o.max; i++) if (i) s += linie(mx + i * e, y - 5, mx + i * e, y + 5, 'd-hilfe');
    [['links', -1], ['rechts', 1]].forEach(function (k) {
      var d = o[k[0]]; if (!d) return;
      var x = mx + k[1] * d[0] * e;
      s += '<path class="d-hervor-linie" d="M' + r(x) + ' ' + (y - 50) + 'V' + (y - 8) + '"/><path class="b-spitze" d="M' + r(x) + ' ' + (y - 6) + 'l-5 -10h10z"/>';
      s += text(x, y - 56, d[1], { kl: 'd-fett' });
      s += text((x + mx) / 2, y + 30 + (k[1] < 0 ? 0 : 0), d[2] || '', { gr: 13 });
    });
    return svg(B, H, s, o.titel || 'Hebel', 360);
  }

  /* Energieniveauschema: o = { niveaus: [[Energie in eV, Name], …], uebergang: [i, j] (Pfeil von Niveau i nach j) } */
  function niveaus(o) {
    var B = 320, H = 240, O = 20, U = 220, lo = o.niveaus[0][0], hi = o.niveaus[o.niveaus.length - 1][0], s = '';
    function py(E) { return U - (E - lo) / (hi - lo) * (U - O); }
    var ly = o.niveaus.map(function (n) { return py(n[0]); });   // Beschriftungen nicht überlappen lassen
    for (var i = 1; i < ly.length; i++) if (ly[i] > ly[i - 1] - 15) ly[i] = ly[i - 1] - 15;
    var ueber = O - 4 - ly[ly.length - 1];
    if (ueber > 0) ly = ly.map(function (y) { return y + ueber; });
    o.niveaus.forEach(function (n, k) {
      var y = py(n[0]), q = ly[k];
      s += linie(80, y, 230, y, 'd-seite', ' style="stroke-width:2.5"') + text(66, q + 5, z(n[0]) + ' eV', { anker: 'end', gr: 13 }) + text(244, q + 5, n[1], { anker: 'start', gr: 13 });
      if (Math.abs(q - y) > 1) s += linie(68, q, 80, y, 'd-hilfe') + linie(230, y, 242, q, 'd-hilfe');
    });
    if (o.uebergang) {
      var a = py(o.niveaus[o.uebergang[0]][0]), b = py(o.niveaus[o.uebergang[1]][0]), richt = b > a ? -1 : 1;
      s += '<path class="d-hervor-linie" d="M155 ' + r(a) + 'V' + r(b + richt * 10) + '"/><path class="b-spitze" d="M155 ' + r(b) + 'l-5 ' + (richt * 11) + 'h10z"/>';
    }
    return svg(B, H, s, o.titel || 'Energieniveauschema', 320);
  }

  return { diagramm: diagramm, schaltung: schaltung, grenzflaeche: grenzflaeche, hebel: hebel, niveaus: niveaus };
});
