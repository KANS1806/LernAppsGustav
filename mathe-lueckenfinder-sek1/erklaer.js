/* Erklär-Animationen für die Kurzübersicht („Darum geht es“).
   Eine Animation ist eine Funktion bild(t, Z) für 0 ≤ t ≤ 1, die SVG-Text liefert. Abspielen läuft t von 0 bis 1,
   der Schieberegler stellt t von Hand ein. Die Texte unter dem Bild wechseln nach Abschnitten.

     Erklaer.def(['G8', '9.4'], {
       titel: 'Steigung am Steigungsdreieck',   // kurze Überschrift, auch Bildbeschreibung
       dauer: 9,                                // Sekunden für t = 0 … 1
       start: 0,                                // Bild beim Öffnen (Standard 0)
       texte: [[0, 'Text ab t = 0'], [0.4, 'Text ab t = 0,4']],
       bild: function (t, Z) { var k = Z.ks({ x: [-1, 5], y: [-1, 4] }); return k.svg(k.kurve(…)); }
     });

   Die Seite ruft Erklaer.html(nr) beim Aufbau der Themenseite und danach Erklaer.starte(element).
   Dieselben Dateien liegen in beiden Apps (Oberstufe und Sek I); die Nummern der Themen sind verschieden. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Erklaer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ANIM = {};
  function def(nrn, o) { [].concat(nrn).forEach(function (n) { (ANIM[n] = ANIM[n] || []).push(o); }); }

  /* ---------- Rechnen ---------- */
  function r(x) { return Math.round(x * 100) / 100; }
  function klemm(x, a, b) { return Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x)); }
  function teil(t, a, b) { return klemm((t - a) / (b - a)); }                 // Fortschritt im Abschnitt a … b
  function weich(u) { u = klemm(u); return u * u * (3 - 2 * u); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  /* Verlauf durch Stützwerte: folge(t, [[0, 1], [0.3, 2], [0.6, 2], [0.8, 0.5]]) – weich zwischen den Werten */
  function folge(t, st) {
    if (t <= st[0][0]) return st[0][1];
    for (var i = 1; i < st.length; i++) if (t <= st[i][0]) return lerp(st[i - 1][1], st[i][1], weich((t - st[i - 1][0]) / (st[i][0] - st[i - 1][0])));
    return st[st.length - 1][1];
  }
  function zahl(x, st) {                                                        // 1,5  −2  (Fließtext und SVG)
    var f = Math.pow(10, st === undefined ? 2 : st), w = Math.round(x * f) / f;
    if (w === 0) w = 0;
    if (Math.abs(w) >= 10000) return (w < 0 ? '−' : '') + String(Math.abs(w)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return String(w).replace('.', ',').replace('-', '−');
  }
  function vz(x, st) { return (x < 0 ? ' − ' : ' + ') + zahl(Math.abs(x), st); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /* Pseudozufall mit festem Startwert: dieselbe Animation sieht jedes Mal gleich aus */
  function zufall(start) { var s = start >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- SVG-Bausteine (Koordinaten in Pixeln) ---------- */
  function pfad(pk, kl, extra) { return pk ? '<path class="' + kl + '" d="' + pk + '"' + (extra || '') + '/>' : ''; }
  function linie(x1, y1, x2, y2, kl) { return '<path class="' + (kl || 'a-linie') + '" d="M' + r(x1) + ' ' + r(y1) + 'L' + r(x2) + ' ' + r(y2) + '"/>'; }
  function vieleck(p, kl, offen) { return '<path class="' + (kl || 'a-flaeche') + '" d="' + p.map(function (q, i) { return (i ? 'L' : 'M') + r(q[0]) + ' ' + r(q[1]); }).join('') + (offen ? '' : 'z') + '"/>'; }
  function kreis(x, y, rad, kl) { return '<circle class="' + (kl || 'a-linie') + '" cx="' + r(x) + '" cy="' + r(y) + '" r="' + r(rad) + '"/>'; }
  function ellipse(x, y, rx, ry, kl) { return '<ellipse class="' + (kl || 'a-linie') + '" cx="' + r(x) + '" cy="' + r(y) + '" rx="' + r(Math.abs(rx)) + '" ry="' + r(Math.abs(ry)) + '"/>'; }
  function text(x, y, s, kl, anker) { return '<text class="' + (kl || 'a-text') + '" x="' + r(x) + '" y="' + r(y) + '"' + (anker ? ' text-anchor="' + anker + '"' : '') + '>' + String(s).replace(/ {2,}/g, '\u2003') + '</text>'; }
  function pfeil(x1, y1, x2, y2, kl, spitze) {                               // Strecke mit Spitze am Ende
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1, p = spitze || 8, ux = dx / l, uy = dy / l;
    var bx = x2 - ux * p, by = y2 - uy * p;
    return linie(x1, y1, bx + ux * 1, by + uy * 1, (kl || 'a-pfeil')) +
      '<path class="' + (kl || 'a-pfeil') + ' spitze" d="M' + r(x2) + ' ' + r(y2) + 'L' + r(bx - uy * p * 0.5) + ' ' + r(by + ux * p * 0.5) + 'L' + r(bx + uy * p * 0.5) + ' ' + r(by - ux * p * 0.5) + 'z"/>';
  }
  /* Winkelbogen um (x, y) von Richtung w1 bis w2 (Grad, mathematisch positiv, y nach oben) */
  function bogen(x, y, rad, w1, w2, kl, gefuellt) {
    var n = Math.max(4, Math.ceil(Math.abs(w2 - w1) / 6)), d = gefuellt ? 'M' + r(x) + ' ' + r(y) : '';
    for (var i = 0; i <= n; i++) { var w = (w1 + (w2 - w1) * i / n) * Math.PI / 180; d += (i || gefuellt ? 'L' : 'M') + r(x + rad * Math.cos(w)) + ' ' + r(y - rad * Math.sin(w)); }
    return '<path class="' + (kl || 'a-bogen') + '" d="' + d + (gefuellt ? 'z' : '') + '"/>';
  }
  function rechterWinkel(x, y, w, gr, kl) {                                   // kleines Quadrat, w = Richtung des einen Schenkels (Grad)
    var a = w * Math.PI / 180, b = a + Math.PI / 2, s = gr || 9;
    var p1 = [x + s * Math.cos(a), y - s * Math.sin(a)], p3 = [x + s * Math.cos(b), y - s * Math.sin(b)];
    return vieleck([p1, [p1[0] + s * Math.cos(b), p1[1] - s * Math.sin(b)], p3], kl || 'a-rw', true);
  }
  function svg(B, H, inhalt, titel) {
    return '<svg class="a-svg" viewBox="0 0 ' + r(B) + ' ' + r(H) + '" style="max-width:' + Math.round(B * 1.3) + 'px" role="img" aria-label="' + esc(titel || 'Animation') + '">' + inhalt + '</svg>';
  }
  /* Knopf/Wert-Kasten oben in der Grafik: „m = 2“ */
  function marke(x, y, s, kl) { return text(x, y, s, 'a-marke ' + (kl || ''), 'start'); }

  /* ---------- Koordinatensystem ----------
     o = { x:[min,max], y:[min,max], e: Pixel je Einheit (oder ex/ey), links/oben: Versatz in der Grafik, schritt / schrittY: Beschriftung,
           xMarken: [[wert, 'Text'], …] statt Zahlen, ohneGitter, ohneZahlen, xName, yName } */
  function ks(o) {
    var ex = o.ex || o.e || 34, ey = o.ey || o.e || 34, rand = o.rand === undefined ? 22 : o.rand;
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], L = (o.links || 0) + rand, O = (o.oben || 0) + rand;
    var W = (x1 - x0) * ex, Hh = (y1 - y0) * ey;
    var k = { B: W + 2 * rand + (o.links || 0), H: Hh + 2 * rand + (o.oben || 0), ex: ex, ey: ey };
    function px(x) { return L + (x - x0) * ex; }
    function py(y) { return O + (y1 - y) * ey; }
    k.px = px; k.py = py;
    k.innen = function (inh) { return '<svg x="' + r(L) + '" y="' + r(O) + '" width="' + r(W) + '" height="' + r(Hh) + '" viewBox="' + r(L) + ' ' + r(O) + ' ' + r(W) + ' ' + r(Hh) + '" overflow="hidden">' + inh + '</svg>'; };
    k.achsen = function () {
      var s = '', i, sx = o.schritt || 1, sy = o.schrittY || sx, gx = o.gitter || sx, gy = o.gitterY || o.gitter || sy, g = '';
      if (!o.ohneGitter) {
        for (i = Math.ceil(x0 / gx - 1e-9) * gx; i <= x1 + 1e-9; i += gx) g += 'M' + r(px(i)) + ' ' + r(py(y0)) + 'V' + r(py(y1));
        for (i = Math.ceil(y0 / gy - 1e-9) * gy; i <= y1 + 1e-9; i += gy) g += 'M' + r(px(x0)) + ' ' + r(py(i)) + 'H' + r(px(x1));
        s += '<path class="g-gitter" d="' + g + '"/>';
      }
      var ax = py(klemm(0, y0, y1)), ay = px(klemm(0, x0, x1)), p = 6;
      s += '<path class="g-achse" d="M' + r(px(x0)) + ' ' + r(ax) + 'H' + r(px(x1) + rand * 0.6) + (o.ohneY ? '' : 'M' + r(ay) + ' ' + r(py(y0)) + 'V' + r(py(y1) - rand * 0.6)) + '"/>';
      s += '<path class="g-spitze" d="M' + r(px(x1) + rand * 0.6 + p) + ' ' + r(ax) + 'l' + (-p * 1.6) + ' ' + (-p * 0.8) + 'v' + (p * 1.6) + 'z' +
        (o.ohneY ? '' : 'M' + r(ay) + ' ' + r(py(y1) - rand * 0.6 - p) + 'l' + (-p * 0.8) + ' ' + (p * 1.6) + 'h' + (p * 1.6) + 'z') + '"/>';
      if (!o.ohneZahlen) {
        if (o.xMarken) o.xMarken.forEach(function (q) { s += text(px(q[0]), ax + 15, q[1], 'g-zahl', 'middle') + linie(px(q[0]), ax - 3, px(q[0]), ax + 3, 'g-achse'); });
        else for (i = Math.ceil(x0 / sx - 1e-9) * sx; i <= x1 + 1e-9; i += sx) if (Math.abs(i) > 1e-9) s += text(px(i), ax + 15, zahl(i), 'g-zahl', 'middle');
        if (!o.ohneY) for (i = Math.ceil(y0 / sy - 1e-9) * sy; i <= y1 + 1e-9; i += sy) if (Math.abs(i) > 1e-9) s += text(ay - 6, py(i) + 4, zahl(i), 'g-zahl', 'end');
      }
      s += text(px(x1) + rand * 0.45, ax - 8, o.xName === undefined ? 'x' : o.xName, 'g-achsname', 'middle');
      if (!o.ohneY) s += text(ay + 9, py(y1) - rand * 0.3, o.yName === undefined ? 'y' : o.yName, 'g-achsname');
      return s;
    };
    /* Graph von f zwischen a und b (Standard: ganze Breite) */
    k.pfadF = function (f, a, b, n) {
      a = a === undefined ? x0 : a; b = b === undefined ? x1 : b; n = n || 160;
      var d = '', offen = false, gr = (y1 - y0) * 3;
      for (var j = 0; j <= n; j++) {
        var x = a + (b - a) * j / n, y = f(x);
        if (!isFinite(y) || y > y1 + gr || y < y0 - gr) { offen = false; continue; }
        d += (offen ? 'L' : 'M') + r(px(x)) + ' ' + r(py(y)); offen = true;
      }
      return d;
    };
    k.kurve = function (f, kl, a, b, n) { return k.innen(pfad(k.pfadF(f, a, b, n), 'g-kurve ' + (kl || ''))); };
    k.flaeche = function (f, g, a, b, kl) {
      if (b - a <= 1e-9) return '';
      var n = 100, oben = '', unten = [], gg = g || function () { return 0; };
      for (var j = 0; j <= n; j++) { var x = a + (b - a) * j / n; oben += (j ? 'L' : 'M') + r(px(x)) + ' ' + r(py(klemm(f(x), y0 - 5, y1 + 5))); unten.unshift('L' + r(px(x)) + ' ' + r(py(klemm(gg(x), y0 - 5, y1 + 5)))); }
      return k.innen('<path class="g-flaeche ' + (kl || '') + '" d="' + oben + unten.join('') + 'z"/>');
    };
    k.punkt = function (x, y, name, kl, wo) {
      var s = '<circle class="g-punkt ' + (kl || '') + '" cx="' + r(px(x)) + '" cy="' + r(py(y)) + '" r="4.5"/>';
      if (name) {
        var dx = wo === 'l' ? -9 : wo === 'm' ? 0 : 9, dy = wo === 'u' ? 18 : -9;
        s += text(px(x) + dx, py(y) + dy, name, 'g-name', wo === 'l' ? 'end' : wo === 'm' ? 'middle' : 'start');
      }
      return s;
    };
    k.strecke = function (xa, ya, xb, yb, kl) { return linie(px(xa), py(ya), px(xb), py(yb), kl || 'g-strecke'); };
    k.gerade = function (m, x0g, y0g, kl) { return k.innen(linie(px(x0 - 1), py(y0g + m * (x0 - 1 - x0g)), px(x1 + 1), py(y0g + m * (x1 + 1 - x0g)), kl || 'g-kurve k2')); };
    k.pfeil = function (xa, ya, xb, yb, kl) { return pfeil(px(xa), py(ya), px(xb), py(yb), kl); };
    k.text = function (x, y, s, kl, anker) { return text(px(x), py(y), s, kl, anker); };
    k.svg = function (inh, titel) { return svg(k.B, k.H, inh, titel); };
    return k;
  }

  /* ---------- Schrägbild (Raum) ----------
     x1 nach vorn links (halbe Länge, 45°), x2 nach rechts, x3 nach oben – wie im Schulbuch. */
  function raum(o) {
    var e = o.e || 30, mx = o.mitte ? o.mitte[0] : 120, my = o.mitte ? o.mitte[1] : 140, q = 0.5 * Math.SQRT1_2;
    var k = { B: o.B || 300, H: o.H || 260 };
    k.p = function (v) { return [mx + e * (v[1] - q * v[0]), my - e * (v[2] - q * v[0])]; };
    k.achsen = function (l) {
      l = l || [5, 5, 4];
      var s = '', n = ['x₁', 'x₂', 'x₃'];
      for (var i = 0; i < 3; i++) {
        var a = [0, 0, 0], b = [0, 0, 0]; a[i] = i === 0 ? -0.5 : -0.5; b[i] = l[i];
        var A = k.p(a), Bp = k.p(b);
        s += pfeil(A[0], A[1], Bp[0], Bp[1], 'g-achse', 7);
        var c = [0, 0, 0]; c[i] = l[i] + 0.45; var C = k.p(c);
        s += text(C[0], C[1] + 5, n[i], 'g-achsname', 'middle');
        for (var j = 1; j < l[i]; j++) { var u = [0, 0, 0]; u[i] = j; var U = k.p(u); s += linie(U[0] - (i ? 3 : 2), U[1] + (i === 2 ? 0 : i ? 3 : -2), U[0] + (i ? 3 : 2), U[1] - (i === 2 ? 0 : i ? 3 : -2), 'g-achse duenn'); }
      }
      return s;
    };
    k.linie = function (a, b, kl) { var A = k.p(a), Bp = k.p(b); return linie(A[0], A[1], Bp[0], Bp[1], kl); };
    k.pfeil = function (a, b, kl) { var A = k.p(a), Bp = k.p(b); return pfeil(A[0], A[1], Bp[0], Bp[1], kl); };
    k.punkt = function (v, name, kl, dx, dy) {
      var P = k.p(v);
      return '<circle class="g-punkt ' + (kl || '') + '" cx="' + r(P[0]) + '" cy="' + r(P[1]) + '" r="4.5"/>' + (name ? text(P[0] + (dx === undefined ? 8 : dx), P[1] + (dy === undefined ? -8 : dy), name, 'g-name', dx < 0 ? 'end' : 'start') : '');
    };
    k.vieleck = function (pk, kl) { return vieleck(pk.map(k.p), kl); };
    k.svg = function (inh, titel) { return svg(k.B, k.H, inh, titel); };
    return k;
  }

  var Z = { ks: ks, raum: raum, svg: svg, linie: linie, vieleck: vieleck, kreis: kreis, ellipse: ellipse, text: text, pfeil: pfeil, bogen: bogen,
    rechterWinkel: rechterWinkel, pfad: pfad, marke: marke, zahl: zahl, vz: vz, teil: teil, weich: weich, lerp: lerp, folge: folge, klemm: klemm, r: r, zufall: zufall };

  /* ---------- Einbau in die Seite ---------- */
  function html(nr) {
    var l = ANIM[nr];
    if (!l) return '';
    return l.map(function (a, i) {
      return '<figure class="anim" data-anim="' + esc(nr) + '" data-i="' + i + '"><h3>Animation: ' + esc(a.titel) + '</h3>' +
        '<div class="anim-bild"></div><figcaption class="anim-text" aria-live="polite"></figcaption>' +
        '<div class="anim-steuer"><button type="button" class="knopf voll anim-los">' + LOS + '</button>' +
        '<input type="range" class="anim-regler" min="0" max="1000" step="1" value="0" aria-label="Animation vor- und zurückspulen"></div></figure>';
    }).join('');
  }
  var LOS = '<span aria-hidden="true">▶</span> Abspielen', HALT = '<span aria-hidden="true">❚❚</span> Anhalten', NOCH = '<span aria-hidden="true">↻</span> Nochmal';
  function textBei(a, t) { var s = ''; (a.texte || []).forEach(function (x) { if (t >= x[0] - 1e-9) s = x[1]; }); return s; }
  function bild(a, t) {
    try { return a.bild(klemm(t), Z); } catch (e) { if (typeof console !== 'undefined') console.error('Animation', a.titel, e); return ''; }
  }
  function starte(wurzel) {
    var figs = (wurzel || document).querySelectorAll('figure.anim');
    Array.prototype.forEach.call(figs, function (fig) {
      if (fig.__anim) return;
      var a = ANIM[fig.getAttribute('data-anim')][+fig.getAttribute('data-i')], st = { t: a.start || 0, laeuft: false, zuletzt: 0, text: null };
      fig.__anim = st;
      var platz = fig.querySelector('.anim-bild'), unter = fig.querySelector('.anim-text'), los = fig.querySelector('.anim-los'), regler = fig.querySelector('.anim-regler');
      function zeige() {
        platz.innerHTML = bild(a, st.t);
        var s = textBei(a, st.t);
        if (s !== st.text) { unter.innerHTML = s; st.text = s; }
        regler.value = String(Math.round(st.t * 1000));
        los.innerHTML = st.laeuft ? HALT : st.t >= 1 ? NOCH : LOS;
      }
      function schritt(jetzt) {
        if (!st.laeuft) return;
        if (!document.body.contains(fig)) { st.laeuft = false; return; }
        var dt = Math.min(0.1, (jetzt - st.zuletzt) / 1000); st.zuletzt = jetzt;
        st.t = Math.min(1, st.t + dt / (a.dauer || 8));
        if (st.t >= 1) st.laeuft = false;
        zeige();
        if (st.laeuft) requestAnimationFrame(schritt);
      }
      los.addEventListener('click', function () {
        if (st.laeuft) { st.laeuft = false; zeige(); return; }
        if (st.t >= 1) st.t = 0;
        st.laeuft = true; st.zuletzt = performance.now(); zeige(); requestAnimationFrame(schritt);
      });
      regler.addEventListener('input', function () { st.laeuft = false; st.t = +regler.value / 1000; zeige(); });
      zeige();
    });
  }

  return { def: def, html: html, starte: starte, ANIM: ANIM, Z: Z, textBei: textBei, bild: bild };
});
