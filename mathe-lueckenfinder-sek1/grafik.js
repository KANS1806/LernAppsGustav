/* Grafik – zeichnet Funktionsgraphen und Dreiecke als SVG (Text). Farben kommen per CSS-Klassen aus der Seite. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Grafik = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var zaehler = 0;
  function r(x) { return Math.round(x * 100) / 100; }

  /* o = { x:[min,max], y:[min,max], kurven:[{f, kl}], punkte:[{x,y,name,kl,wo}], strecken:[{x1,y1,x2,y2,kl}], flaechen:[{f,g,a,b}], klein, titel,
         xText: Beschriftung der x-Achse an der Gitterlinie i (z. B. Grafik.piText für Vielfache von π/2) } */
  function plot(o) {
    var klein = !!o.klein, e = o.einheit || (klein ? 17 : 34), rand = klein ? 10 : 22;
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];
    var B = (x1 - x0) * e + 2 * rand, H = (y1 - y0) * e + 2 * rand;
    function px(x) { return r(rand + (x - x0) * e); }
    function py(y) { return r(rand + (y1 - y) * e); }
    var id = 'g' + (++zaehler), s = [];
    s.push('<svg class="graf' + (klein ? ' graf-klein' : '') + '" viewBox="0 0 ' + B + ' ' + H + '" role="img" aria-label="' + (o.titel || 'Koordinatensystem mit Graph') + '">');
    s.push('<defs><clipPath id="' + id + '"><rect x="' + px(x0) + '" y="' + py(y1) + '" width="' + r((x1 - x0) * e) + '" height="' + r((y1 - y0) * e) + '"/></clipPath></defs>');
    var i, g = '';
    for (i = Math.ceil(x0); i <= x1; i++) g += 'M' + px(i) + ' ' + py(y0) + 'V' + py(y1);
    for (i = Math.ceil(y0); i <= y1; i++) g += 'M' + px(x0) + ' ' + py(i) + 'H' + px(x1);
    s.push('<path class="g-gitter" d="' + g + '"/>');
    /* Achsen mit Pfeilspitzen */
    var ax = py(0), ay = px(0), p = klein ? 4 : 6;
    s.push('<path class="g-achse" d="M' + px(x0) + ' ' + ax + 'H' + (px(x1) + rand * 0.6) + 'M' + ay + ' ' + py(y0) + 'V' + (py(y1) - rand * 0.6) + '"/>');
    s.push('<path class="g-spitze" d="M' + (px(x1) + rand * 0.6 + p) + ' ' + ax + 'l' + (-p * 1.6) + ' ' + (-p * 0.8) + 'v' + (p * 1.6) + 'zM' + ay + ' ' + (py(y1) - rand * 0.6 - p) + 'l' + (-p * 0.8) + ' ' + (p * 1.6) + 'h' + (p * 1.6) + 'z"/>');
    /* Beschriftung */
    var schritt = klein ? 2 : 1, t = '';
    for (i = Math.ceil(x0); i <= x1; i++) if (i !== 0 && i % schritt === 0 && i < x1 + 0.01)
      t += '<text class="g-zahl" x="' + px(i) + '" y="' + (ax + (klein ? 9 : 14)) + '" text-anchor="middle">' + (o.xText ? o.xText(i) : String(i).replace('-', '−')) + '</text>';
    for (i = Math.ceil(y0); i <= y1; i++) if (i !== 0 && i % schritt === 0)
      t += '<text class="g-zahl" x="' + (ay - (klein ? 3 : 6)) + '" y="' + (py(i) + (klein ? 3 : 4)) + '" text-anchor="end">' + String(i).replace('-', '−') + '</text>';
    if (!klein) t += '<text class="g-achsname" x="' + (px(x1) + rand * 0.5) + '" y="' + (ax - 7) + '" text-anchor="middle">x</text><text class="g-achsname" x="' + (ay + 10) + '" y="' + (py(y1) - rand * 0.35) + '">y</text>';
    s.push(t);
    /* Flächen zwischen f und g (g fehlt: x-Achse) von a bis b */
    (o.flaechen || []).forEach(function (q) {
      var n = 120, oben = '', unten = [], gg = q.g || function () { return 0; };
      for (var j = 0; j <= n; j++) { var x = q.a + (q.b - q.a) * j / n; oben += (j ? 'L' : 'M') + px(x) + ' ' + py(q.f(x)); unten.unshift('L' + px(x) + ' ' + py(gg(x))); }
      s.push('<path class="g-flaeche ' + (q.kl || '') + '" clip-path="url(#' + id + ')" d="' + oben + unten.join('') + 'z"/>');
    });
    /* Kurven */
    (o.kurven || []).forEach(function (k) {
      var d = '', n = klein ? 90 : 220, offen = false;
      for (var j = 0; j <= n; j++) {
        var x = x0 + (x1 - x0) * j / n, y = k.f(x);
        if (!isFinite(y) || y > y1 + 30 || y < y0 - 30) { offen = false; continue; }
        d += (offen ? 'L' : 'M') + px(x) + ' ' + py(y); offen = true;
      }
      s.push('<path class="g-kurve ' + (k.kl || '') + '" clip-path="url(#' + id + ')" d="' + d + '"/>');
    });
    (o.strecken || []).forEach(function (q) {
      s.push('<path class="g-strecke ' + (q.kl || '') + '" clip-path="url(#' + id + ')" d="M' + px(q.x1) + ' ' + py(q.y1) + 'L' + px(q.x2) + ' ' + py(q.y2) + '"/>');
    });
    (o.punkte || []).forEach(function (q) {
      s.push('<circle class="g-punkt ' + (q.kl || '') + '" cx="' + px(q.x) + '" cy="' + py(q.y) + '" r="' + (klein ? 3 : 4.5) + '"/>');
      if (q.name) {
        var dx = q.wo === 'l' ? -9 : 9, dy = q.wo === 'u' ? 17 : -8;
        s.push('<text class="g-name" x="' + (px(q.x) + dx) + '" y="' + (py(q.y) + dy) + '" text-anchor="' + (q.wo === 'l' ? 'end' : 'start') + '">' + q.name + '</text>');
      }
    });
    s.push('</svg>');
    return s.join('');
  }

  /* Rechtwinkliges Dreieck: A links unten (Winkel α), C rechts unten (rechter Winkel), B rechts oben.
     o = { a, b, c: Beschriftungen (Text) oder null, alpha: Beschriftung, hervor: ['a','c'], winkel: Größe von α in Grad } */
  function dreieck(o) {
    var w0 = (o.winkel || 35) * Math.PI / 180, bb, hh;
    if (o.winkel <= 45 || !o.winkel) { bb = 210; hh = Math.max(60, 210 * Math.tan(w0)); } else { hh = 200; bb = Math.max(70, 200 / Math.tan(w0)); }
    var Ax = 40, Ay = 30 + hh, Cx = 40 + bb, Cy = Ay, Bx = Cx, By = 30;
    var hv = o.hervor || [], s = [];
    function kl(n) { return 'd-seite' + (hv.indexOf(n) >= 0 ? ' d-hervor' : ''); }
    s.push('<svg class="graf graf-dreieck" viewBox="0 0 ' + (bb + 150) + ' ' + (hh + 70) + '" role="img" aria-label="Rechtwinkliges Dreieck" style="max-width:' + Math.round((bb + 150) * 1.05) + 'px">');
    s.push('<path class="d-flaeche" d="M' + Ax + ' ' + Ay + 'L' + Cx + ' ' + Cy + 'L' + Bx + ' ' + By + 'z"/>');
    s.push('<path class="' + kl('b') + '" d="M' + Ax + ' ' + Ay + 'L' + Cx + ' ' + Cy + '"/>');
    s.push('<path class="' + kl('a') + '" d="M' + Cx + ' ' + Cy + 'L' + Bx + ' ' + By + '"/>');
    s.push('<path class="' + kl('c') + '" d="M' + Ax + ' ' + Ay + 'L' + Bx + ' ' + By + '"/>');
    s.push('<path class="d-winkel" d="M' + (Cx - 16) + ' ' + Cy + 'v-16h16"/><circle class="d-punktchen" cx="' + (Cx - 7) + '" cy="' + (Cy - 7) + '" r="1.6"/>');
    var w = Math.atan2(hh, bb), rr = w > 0.9 ? 26 : 34;
    s.push('<path class="d-winkel" d="M' + (Ax + rr) + ' ' + Ay + 'A' + rr + ' ' + rr + ' 0 0 0 ' + r(Ax + rr * Math.cos(w)) + ' ' + r(Ay - rr * Math.sin(w)) + '"/>');
    s.push('<text class="d-text d-griech" x="' + r(Ax + (rr + 13) * Math.cos(w / 2)) + '" y="' + r(Ay - (rr + 13) * Math.sin(w / 2) + 5) + '" text-anchor="middle">' + (o.alpha || 'α') + '</text>');
    if (o.b) s.push('<text class="d-text" x="' + (Ax + bb / 2) + '" y="' + (Ay + 22) + '" text-anchor="middle">' + o.b + '</text>');
    if (o.a) s.push('<text class="d-text" x="' + (Cx + 10) + '" y="' + (By + hh / 2 + 5) + '">' + o.a + '</text>');
    if (o.c) s.push('<text class="d-text" x="' + r(Ax + bb / 2 - 14) + '" y="' + r(Ay - hh / 2 - 12) + '" text-anchor="end">' + o.c + '</text>');
    s.push('</svg>');
    return s.join('');
  }

  /* x-Achse in Vielfachen von π/2: Gitterlinie i  ->  i·π/2 */
  function piText(i) {
    var neg = i < 0, k = Math.abs(i), t;
    if (k % 2 === 0) t = (k / 2 === 1 ? '' : k / 2) + 'π'; else t = (k === 1 ? '' : k) + 'π/2';
    return (neg ? '−' : '') + t;
  }
  return { plot: plot, dreieck: dreieck, piText: piText };
});
