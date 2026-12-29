/* Bilder – kleine SVG-Zeichnungen für die Sek I: Zahlenstrahl, Säulendiagramm, Vielecke mit Beschriftung,
   Quader im Schrägbild, Kreis, Winkel, Geradenkreuzung, Boxplot, Baumdiagramm, Bruchteile.
   Alle Funktionen liefern SVG-Text. Farben kommen per CSS-Klassen aus der Seite (d-…, g-…, b-…). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Bilder = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function r(x) { return Math.round(x * 10) / 10; }
  function z(x) { return String(x).replace('.', ',').replace('-', '−'); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(b, h, inhalt, titel, maxB) {
    return '<svg class="graf skizze" viewBox="0 0 ' + r(b) + ' ' + r(h) + '" role="img" aria-label="' + esc(titel || 'Skizze') + '" style="max-width:' + Math.round(maxB || b * 1.1) + 'px">' + inhalt + '</svg>';
  }
  function text(x, y, t, o) {
    o = o || {};
    return '<text class="d-text' + (o.kl ? ' ' + o.kl : '') + '" x="' + r(x) + '" y="' + r(y) + '" text-anchor="' + (o.anker || 'middle') + '"' + (o.gr ? ' style="font-size:' + o.gr + 'px"' : '') + '>' + esc(t) + '</text>';
  }

  /* Zahlenstrahl: o = { von, bis, schritt (Strichabstand), haupt (jeder wievielte Strich beschriftet), zahlen: [Werte mit Beschriftung],
     marken: [{ x, name, kl }], pfeile: [{ x, name }] (Pfeil von oben auf eine Stelle) } */
  function zahlenstrahl(o) {
    var B = 560, rand = 30, n = Math.round((o.bis - o.von) / o.schritt), e = (B - 2 * rand) / n, s = '';
    function px(x) { return rand + (x - o.von) / o.schritt * e; }
    var y = 60;
    s += '<path class="d-seite" d="M' + (rand - 12) + ' ' + y + 'H' + (B - rand + 16) + '"/>';
    s += '<path class="g-spitze" d="M' + (B - rand + 24) + ' ' + y + 'l-11 -5.5v11z"/>';
    var haupt = o.haupt || 1;
    for (var i = 0; i <= n; i++) {
      var gross = i % haupt === 0;
      s += '<path class="d-seite" style="stroke-width:' + (gross ? 2 : 1.2) + '" d="M' + r(px(o.von + i * o.schritt)) + ' ' + (y - (gross ? 9 : 5)) + 'V' + (y + (gross ? 9 : 5)) + '"/>';
    }
    (o.zahlen || []).forEach(function (w) { s += text(px(w), y + 28, typeof w === 'number' ? z(Math.round(w * 1e6) / 1e6) : w, { gr: 15 }); });
    (o.marken || []).forEach(function (m) {
      s += '<circle class="g-punkt ' + (m.kl || '') + '" cx="' + r(px(m.x)) + '" cy="' + y + '" r="5.5"/>';
      if (m.name) s += text(px(m.x), y - 16, m.name, { kl: 'd-fett' });
    });
    (o.pfeile || []).forEach(function (m) {
      s += '<path class="d-hervor-linie" d="M' + r(px(m.x)) + ' ' + (y - 38) + 'V' + (y - 13) + '"/><path class="b-spitze" d="M' + r(px(m.x)) + ' ' + (y - 11) + 'l-5 -9h10z"/>';
      if (m.name) s += text(px(m.x), y - 43, m.name, { kl: 'd-fett' });
    });
    return svg(B, 100, s, o.titel || 'Zahlenstrahl', 560);
  }

  /* Säulendiagramm: o = { daten: [[Beschriftung, Wert], …], max, schritt, einheit (Text an der y-Achse), titel } */
  function saeulen(o) {
    var d = o.daten, max = o.max || Math.max.apply(null, d.map(function (x) { return x[1]; })), st = o.schritt || 1, start = o.start || 0;
    var links = 44, unten = 34, oben = 22, H = 200, sb = Math.min(70, 360 / d.length), B = links + d.length * sb + 20;
    function py(w) { return oben + (H - ((w - start) / (max - start)) * H); }
    var s = '';
    for (var w = start; w <= max + 1e-9; w += st) {
      s += '<path class="g-gitter" d="M' + links + ' ' + r(py(w)) + 'H' + (B - 10) + '"/>';
      s += '<text class="g-zahl" x="' + (links - 6) + '" y="' + r(py(w) + 4) + '" text-anchor="end">' + z(Math.round(w * 1000) / 1000) + '</text>';
    }
    d.forEach(function (x, i) {
      var x0 = links + i * sb + sb * 0.18, b = sb * 0.64;
      s += '<rect class="b-balken" x="' + r(x0) + '" y="' + r(py(x[1])) + '" width="' + r(b) + '" height="' + r(Math.max(0, H + oben - py(x[1]))) + '" rx="2"/>';
      s += '<text class="g-zahl b-name" x="' + r(x0 + b / 2) + '" y="' + (oben + H + 18) + '" text-anchor="middle">' + esc(x[0]) + '</text>';
    });
    s += '<path class="g-achse" d="M' + links + ' ' + (oben - 8) + 'V' + (oben + H) + 'H' + (B - 6) + '"/>';
    if (o.einheit) s += '<text class="g-zahl" x="' + (links + 4) + '" y="' + (oben - 10) + '">' + esc(o.einheit) + '</text>';
    return svg(B, oben + H + unten, s, o.titel || 'Säulendiagramm', Math.max(260, B * 1.1));
  }

  /* Vieleck: o = { punkte: [[x, y], …] in Einheiten (y nach oben), seiten: [Text oder null, …] (Seite i von Punkt i zu i+1),
     ecken: [Name, …], rechte: [Index der Ecke mit rechtem Winkel], hilfen: [[x1,y1,x2,y2,Text]] (gestrichelt), e: Pixel je Einheit } */
  function vieleck(o) {
    var P = o.punkte, xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
    (o.hilfen || []).forEach(function (h) { xs.push(h[0], h[2]); ys.push(h[1], h[3]); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var e = o.e || Math.min(300 / Math.max(1e-9, x1 - x0), 190 / Math.max(1e-9, y1 - y0)), rand = 46, rx = 100;
    function px(x) { return rx + (x - x0) * e; }
    function py(y) { return rand - 8 + (y1 - y) * e; }
    var cx = 0, cy = 0; P.forEach(function (p) { cx += p[0] / P.length; cy += p[1] / P.length; });
    var s = '<path class="d-flaeche" d="' + P.map(function (p, i) { return (i ? 'L' : 'M') + r(px(p[0])) + ' ' + r(py(p[1])); }).join('') + 'z"/>';
    (o.hilfen || []).forEach(function (h) {
      s += '<path class="d-hilfe" d="M' + r(px(h[0])) + ' ' + r(py(h[1])) + 'L' + r(px(h[2])) + ' ' + r(py(h[3])) + '"/>';
      if (h[4]) { var mx = (px(h[0]) + px(h[2])) / 2, my = (py(h[1]) + py(h[3])) / 2; s += text(mx + 8, my + 5, h[4], { anker: 'start', gr: 15 }); }
    });
    P.forEach(function (p, i) {
      var q = P[(i + 1) % P.length], hv = o.hervor && o.hervor.indexOf(i) >= 0;
      s += '<path class="d-seite' + (hv ? ' d-hervor' : '') + '" d="M' + r(px(p[0])) + ' ' + r(py(p[1])) + 'L' + r(px(q[0])) + ' ' + r(py(q[1])) + '"/>';
      var t = o.seiten && o.seiten[i];
      if (t) {
        var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[1] - p[1], ny = -(q[0] - p[0]), l = Math.sqrt(nx * nx + ny * ny) || 1;
        nx /= l; ny /= l;
        if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }       // Normale nach außen
        var tx = px(mx) + nx * 20, ty = py(my) - ny * 20 + 5;
        s += text(tx, ty, t, { anker: Math.abs(nx) > 0.6 ? (nx > 0 ? 'start' : 'end') : 'middle', gr: 15 });
      }
    });
    (o.rechte || []).forEach(function (i) {
      var p = P[i], a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], k = 13 / e;
      function ein(q) { var dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy); return [dx / l * k, dy / l * k]; }
      var u = ein(a), v = ein(b);
      s += '<path class="d-winkel" d="M' + r(px(p[0] + u[0])) + ' ' + r(py(p[1] + u[1])) + 'L' + r(px(p[0] + u[0] + v[0])) + ' ' + r(py(p[1] + u[1] + v[1])) + 'L' + r(px(p[0] + v[0])) + ' ' + r(py(p[1] + v[1])) + '"/>';
    });
    (o.ecken || []).forEach(function (n, i) {
      if (!n) return;
      var p = P[i], dx = p[0] - cx, dy = p[1] - cy, l = Math.sqrt(dx * dx + dy * dy) || 1;
      s += text(px(p[0]) + dx / l * 16, py(p[1]) - dy / l * 16 + 5, n, { kl: 'd-fett', gr: 15 });
    });
    return svg((x1 - x0) * e + 2 * rx, (y1 - y0) * e + 2 * rand - 8, s, o.titel || 'Figur', o.maxB);
  }
  function rechteck(a, b, ta, tb, o) {
    o = o || {}; var k = Math.max(a, b * 1.5);
    return vieleck({ punkte: [[0, 0], [a / k * 6, 0], [a / k * 6, b / k * 6], [0, b / k * 6]], seiten: [ta, tb, null, null], rechte: o.rechte ? [0, 1, 2, 3] : [], titel: o.titel || 'Rechteck' });
  }

  /* Quader im Schrägbild: o = { a (Länge), b (Breite, nach hinten), c (Höhe), ta, tb, tc: Beschriftungen } */
  function quader(o) {
    var k = 150 / Math.max(o.a, o.c, o.b * 0.9), a = o.a * k, c = o.c * k, b = o.b * k * 0.5, d = b * 0.7071, x = 96, y = 30 + d + c;
    var v = [[x, y], [x + a, y], [x + a, y - c], [x, y - c]], h = v.map(function (p) { return [p[0] + d, p[1] - d]; });
    function L(p, q, kl) { return '<path class="' + (kl || 'd-seite') + '" d="M' + r(p[0]) + ' ' + r(p[1]) + 'L' + r(q[0]) + ' ' + r(q[1]) + '"/>'; }
    var s = '<path class="d-flaeche" d="M' + r(v[0][0]) + ' ' + r(v[0][1]) + 'L' + r(v[1][0]) + ' ' + r(v[1][1]) + 'L' + r(h[1][0]) + ' ' + r(h[1][1]) + 'L' + r(h[2][0]) + ' ' + r(h[2][1]) + 'L' + r(h[3][0]) + ' ' + r(h[3][1]) + 'L' + r(v[3][0]) + ' ' + r(v[3][1]) + 'z"/>';
    s += L(h[0], h[1], 'd-hilfe') + L(h[0], h[3], 'd-hilfe') + L(v[0], h[0], 'd-hilfe');
    s += L(v[0], v[1]) + L(v[1], v[2]) + L(v[2], v[3]) + L(v[3], v[0]) + L(v[1], h[1]) + L(v[2], h[2]) + L(v[3], h[3]) + L(h[1], h[2]) + L(h[2], h[3]);
    if (o.ta) s += text(x + a / 2, y + 22, o.ta, { gr: 15 });
    if (o.tb) s += text(x + a + d / 2 + 10, y - d / 2 + 6, o.tb, { anker: 'start', gr: 15 });
    if (o.tc) s += text(x - 8, y - c / 2 + 5, o.tc, { anker: 'end', gr: 15 });
    return svg(a + d + 200, c + d + 70, s, o.titel || "Quader im Schrägbild", 380);
  }

  /* Zwei Quader übereinander, gleich tief und links bündig: o = { a, b, c: unten, a2, c2: oben, ta, tb, tc, ta2, tc2: Beschriftung } */
  function stufenkoerper(o) {
    var k = 150 / Math.max(o.a, o.c + o.c2), d = o.b * k * 0.35355, H = o.c + o.c2, x0 = 80, y0 = 34 + d + H * k;
    function P(u, v, hinten) { return r(x0 + u * k + (hinten ? d : 0)) + ' ' + r(y0 - v * k - (hinten ? d : 0)); }
    var s = '<path class="d-flaeche" d="M' + [P(0, 0), P(o.a, 0), P(o.a, 0, 1), P(o.a, o.c, 1), P(o.a2, o.c, 1), P(o.a2, H, 1), P(0, H, 1), P(0, H)].join('L') + 'z"/>';
    s += '<path class="d-hilfe" d="M' + P(0, o.c) + 'L' + P(o.a2, o.c) + '"/>';
    s += '<path class="d-seite" d="M' + [P(0, 0), P(o.a, 0), P(o.a, o.c), P(o.a2, o.c), P(o.a2, H), P(0, H)].join('L') + 'z' +
      'M' + [P(o.a, 0), P(o.a, 0, 1), P(o.a, o.c, 1), P(o.a2, o.c, 1), P(o.a2, H, 1), P(0, H, 1), P(0, H)].join('L') +
      'M' + P(o.a, o.c) + 'L' + P(o.a, o.c, 1) + 'M' + P(o.a2, o.c) + 'L' + P(o.a2, o.c, 1) + 'M' + P(o.a2, H) + 'L' + P(o.a2, H, 1) + '"/>';
    s += text(x0 + o.a * k / 2, y0 + 22, o.ta, { gr: 15 }) + text(x0 + o.a * k + d / 2 + 10, y0 - d / 2 + 6, o.tb, { anker: 'start', gr: 15 });
    s += text(x0 - 8, y0 - o.c * k / 2 + 5, o.tc, { anker: 'end', gr: 15 }) + text(x0 - 8, y0 - (o.c + o.c2 / 2) * k + 5, o.tc2, { anker: 'end', gr: 15 });
    s += text(x0 + d + o.a2 * k / 2, y0 - H * k - d - 10, o.ta2, { gr: 15 });
    return svg(o.a * k + d + 160, y0 + 34, s, 'Körper aus zwei Quadern im Schrägbild', 360);
  }
  /* Quader als Schrägbild auf Karopapier: o = { a, b, c } in cm; vorne 2 Kästchen je cm, nach hinten 1 Kästchen schräg je cm */
  function karoQuader(o) {
    var e = 18, B = 2 * o.a + o.b + 2, h = 2 * o.c + o.b + 2, g = '', i;
    for (i = 0; i <= B; i++) g += 'M' + i * e + ' 0V' + h * e;
    for (i = 0; i <= h; i++) g += 'M0 ' + i * e + 'H' + B * e;
    function P(u, v, t) { return (1 + u + t) * e + ' ' + (h - 1 - v - t) * e; }
    var a = 2 * o.a, b = o.b, c = 2 * o.c;
    var s = '<path class="d-flaeche" d="M' + [P(0, 0, 0), P(a, 0, 0), P(a, 0, b), P(a, c, b), P(0, c, b), P(0, c, 0)].join('L') + 'z"/><path class="g-gitter karo" d="' + g + '"/>';
    s += '<path class="d-hilfe" d="M' + P(0, 0, 0) + 'L' + P(0, 0, b) + 'L' + P(a, 0, b) + 'M' + P(0, 0, b) + 'L' + P(0, c, b) + '"/>';
    s += '<path class="d-seite" d="M' + [P(0, 0, 0), P(a, 0, 0), P(a, c, 0), P(0, c, 0)].join('L') + 'zM' + [P(a, 0, 0), P(a, 0, b), P(a, c, b), P(0, c, b), P(0, c, 0)].join('L') + 'M' + P(a, c, 0) + 'L' + P(a, c, b) + '"/>';
    return svg(B * e, h * e, s, 'Quader als Schrägbild auf Karopapier', B * e * 1.2);
  }

  /* Zylinder (Seitenansicht schräg): o = { tr: Text am Radius, th: Text an der Höhe } */
  function zylinder(o) {
    var rx = 60, ry = 18, h = 120, x = 90, y = 46;
    var s = '<path class="d-flaeche" d="M' + (x - rx) + ' ' + y + 'V' + (y + h) + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (x + rx) + ' ' + (y + h) + 'V' + y + 'z"/>';
    s += '<ellipse class="d-flaeche d-seite" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/>';
    s += '<path class="d-seite" d="M' + (x - rx) + ' ' + y + 'V' + (y + h) + 'M' + (x + rx) + ' ' + y + 'V' + (y + h) + 'M' + (x - rx) + ' ' + (y + h) + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (x + rx) + ' ' + (y + h) + '"/>';
    s += '<path class="d-hilfe" d="M' + (x - rx) + ' ' + (y + h) + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x + rx) + ' ' + (y + h) + '"/>';
    s += '<path class="d-hervor-linie" d="M' + x + ' ' + y + 'H' + (x + rx) + '"/><circle class="g-punkt" cx="' + x + '" cy="' + y + '" r="3"/>';
    if (o.tr) s += text(x + rx / 2, y - ry - 6, o.tr, { gr: 15 });
    if (o.th) s += text(x + rx + 10, y + h / 2 + 5, o.th, { anker: 'start', gr: 15 });
    return svg(240, h + 2 * ry + 46, s, o.titel || 'Zylinder', 240);
  }
  /* Kegel oder Pyramide (quadratische Grundfläche): o = { art: 'kegel' | 'pyramide', tr / ta: Grundmaß, th: Höhe, ts: Mantellinie oder Seitenhöhe } */
  function spitzkoerper(o) {
    var x = 130, y = 170, h = 130, s = '';
    if (o.art === 'kegel') {
      var rx = 65, ry = 18;
      s += '<path class="d-flaeche" d="M' + (x - rx) + ' ' + y + 'L' + x + ' ' + (y - h) + 'L' + (x + rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x - rx) + ' ' + y + 'z"/>';
      s += '<path class="d-seite" d="M' + (x - rx) + ' ' + y + 'L' + x + ' ' + (y - h) + 'L' + (x + rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x - rx) + ' ' + y + '"/>';
      s += '<path class="d-hilfe" d="M' + (x - rx) + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (x + rx) + ' ' + y + 'M' + x + ' ' + y + 'V' + (y - h) + '"/>';
      s += '<path class="d-hervor-linie" d="M' + x + ' ' + y + 'H' + (x + rx) + '"/>';
      if (o.tr) s += text(x + rx / 2, y + 30, o.tr, { gr: 15 });
      if (o.th) s += text(x - rx * 0.75, y - h / 2 + 10, o.th, { anker: 'end', gr: 15 });
      if (o.ts) s += text(x + rx / 2 + 12, y - h / 2, o.ts, { anker: 'start', gr: 15 });
    } else {
      var a = 120, d = 40, A = [x - a / 2 - d / 3, y], B = [x + a / 2 - d / 3, y], C = [x + a / 2 + d / 3, y - d * 0.7], D = [x - a / 2 + d / 3, y - d * 0.7], M = [x, y - d * 0.35], S = [x, y - h];
      function P(p) { return r(p[0]) + ' ' + r(p[1]); }
      s += '<path class="d-flaeche" d="M' + P(A) + 'L' + P(B) + 'L' + P(C) + 'L' + P(S) + 'z"/>';
      s += '<path class="d-seite" d="M' + P(A) + 'L' + P(B) + 'L' + P(C) + 'M' + P(A) + 'L' + P(S) + 'L' + P(B) + 'M' + P(C) + 'L' + P(S) + '"/>';
      s += '<path class="d-hilfe" d="M' + P(A) + 'L' + P(D) + 'L' + P(C) + 'M' + P(D) + 'L' + P(S) + 'M' + P(M) + 'L' + P(S) + '"/>';
      if (o.ta) s += text((A[0] + B[0]) / 2, y + 24, o.ta, { gr: 15 });
      if (o.th) s += text(x - a / 2 - 2, y - h / 2, o.th, { anker: 'end', gr: 15 });
      if (o.ts) { var hm = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]; s += '<path class="d-hervor-linie" d="M' + P(hm) + 'L' + P(S) + '"/>' + text(hm[0] + 6, (hm[1] + S[1]) / 2 + 12, o.ts, { anker: 'start', gr: 15 }); }
    }
    return svg(280, 205, s, o.titel || (o.art === 'kegel' ? 'Kegel' : 'Pyramide'), 250);
  }

  /* Kreis mit Radius oder Durchmesser: o = { zeige: 'r' | 'd', t: Text, sektor: Winkel in Grad (optional) } */
  function kreis(o) {
    var c = 100, R = 72, s = '';
    if (o.sektor) {
      var w = o.sektor * Math.PI / 180, ex = c + R * Math.cos(-w), ey = c + R * Math.sin(-w);
      s += '<circle class="d-hilfe" cx="' + c + '" cy="' + c + '" r="' + R + '"/>';
      s += '<path class="d-flaeche d-seite" d="M' + c + ' ' + c + 'H' + (c + R) + 'A' + R + ' ' + R + ' 0 ' + (o.sektor > 180 ? 1 : 0) + ' 0 ' + r(ex) + ' ' + r(ey) + 'z"/>';
      s += '<path class="d-winkel" d="M' + (c + 20) + ' ' + c + 'A20 20 0 ' + (o.sektor > 180 ? 1 : 0) + ' 0 ' + r(c + 20 * Math.cos(-w)) + ' ' + r(c + 20 * Math.sin(-w)) + '"/>';
      s += text(c + 34 * Math.cos(-w / 2), c + 34 * Math.sin(-w / 2) + 5, o.sektor + '°', { gr: 13 });
      s += text(c + R / 2, c + 20, o.t || 'r', { gr: 15 });
    } else {
      s += '<circle class="d-flaeche d-seite" cx="' + c + '" cy="' + c + '" r="' + R + '"/><circle class="g-punkt" cx="' + c + '" cy="' + c + '" r="3.5"/>';
      if (o.zeige === 'd') s += '<path class="d-hervor-linie" d="M' + (c - R) + ' ' + c + 'H' + (c + R) + '"/>' + text(c, c - 9, o.t || 'd', { gr: 15 });
      else if (o.zeige === 'r') s += '<path class="d-hervor-linie" d="M' + c + ' ' + c + 'L' + r(c + R * 0.7071) + ' ' + r(c - R * 0.7071) + '"/>' + text(c + R * 0.35 - 8, c - R * 0.35 - 8, o.t || 'r', { anker: 'end', gr: 15 });
    }
    return svg(200, 200, s, o.titel || 'Kreis', 200);
  }

  /* Winkel: o = { grad, name } – Scheitel links unten, erster Schenkel nach rechts */
  function winkel(o) {
    var g = o.grad, w = g * Math.PI / 180, S = [130, 120], L = 105, s = '';
    var ex = S[0] + L * Math.cos(w), ey = S[1] - L * Math.sin(w);
    s += '<path class="d-seite" d="M' + (S[0] + L) + ' ' + S[1] + 'L' + S[0] + ' ' + S[1] + 'L' + r(ex) + ' ' + r(ey) + '"/>';
    if (g === 90) s += '<path class="d-winkel" d="M' + (S[0] + 18) + ' ' + S[1] + 'v-18h-18"/><circle class="d-punktchen" cx="' + (S[0] + 8) + '" cy="' + (S[1] - 8) + '" r="1.8"/>';
    else s += '<path class="d-winkel b-winkelbogen" d="M' + (S[0] + 26) + ' ' + S[1] + 'A26 26 0 ' + (g > 180 ? 1 : 0) + ' 0 ' + r(S[0] + 26 * Math.cos(w)) + ' ' + r(S[1] - 26 * Math.sin(w)) + '"/>';
    if (o.name) s += text(S[0] + 44 * Math.cos(w / 2), S[1] - 44 * Math.sin(w / 2) + 5, o.name, { kl: 'd-griech', gr: 16 });
    return svg(260, 240, s, 'Winkel', 230);
  }

  /* Zwei Parallelen, geschnitten von einer Geraden. o = { winkel: Grad des Schnittwinkels, marken: [{ ort, name }] }
     Orte: 'o1'…'o4' an der oberen Kreuzung, 'u1'…'u4' an der unteren (1 = rechts oben, 2 = links oben, 3 = links unten, 4 = rechts unten). */
  function kreuzung(o) {
    var w = (o.winkel || 60) * Math.PI / 180, K = [[150, 60], [150 - 80 / Math.tan(w), 140]], s = '';
    s += '<path class="d-seite" d="M20 60H300M20 140H300"/>';
    var dx = Math.cos(w), dy = Math.sin(w);
    s += '<path class="d-seite" d="M' + r(K[0][0] + dx * 55) + ' ' + r(60 - dy * 55) + 'L' + r(K[1][0] - dx * 55) + ' ' + r(140 + dy * 55) + '"/>';
    s += text(306, 64, 'g', { anker: 'start', kl: 'd-griech' }) + text(306, 144, 'h', { anker: 'start', kl: 'd-griech' });
    var mitte = { 1: w / 2, 2: (Math.PI + w) / 2, 3: Math.PI + w / 2, 4: (Math.PI + w) / 2 + Math.PI };
    var bogen = { 1: [0, w], 2: [w, Math.PI], 3: [Math.PI, Math.PI + w], 4: [Math.PI + w, 2 * Math.PI] };
    (o.marken || []).forEach(function (m) {
      var k = K[m.ort[0] === 'o' ? 0 : 1], q = +m.ort[1], b = bogen[q], R = 20;
      s += '<path class="d-winkel b-winkelbogen' + (m.kl ? ' ' + m.kl : '') + '" d="M' + r(k[0] + R * Math.cos(b[0])) + ' ' + r(k[1] - R * Math.sin(b[0])) + 'A' + R + ' ' + R + ' 0 0 0 ' + r(k[0] + R * Math.cos(b[1])) + ' ' + r(k[1] - R * Math.sin(b[1])) + '"/>';
      s += text(k[0] + 36 * Math.cos(mitte[q]), k[1] - 36 * Math.sin(mitte[q]) + 5, m.name, { kl: 'd-griech', gr: 15 });
    });
    return svg(330, 205, s, 'Zwei parallele Geraden und eine schneidende Gerade', 330);
  }

  /* Dreieck mit Winkeln: o = { A, B, C: Winkel in Grad (Summe 180), ta, tb, tc: Winkelbeschriftungen, sa, sb, sc: Seitenbeschriftungen } */
  function dreieckW(o) {
    var a = o.A * Math.PI / 180, b = o.B * Math.PI / 180, c = 260;
    var hx = c * Math.tan(b) / (Math.tan(a) + Math.tan(b)), hy = hx * Math.tan(a);
    if (hy > 190) { c = c * 190 / hy; hx = hx * 190 / hy; hy = 190; }
    var A = [80, 30 + hy], B = [80 + c, 30 + hy], C = [80 + hx, 30], s = '';
    s += '<path class="d-flaeche d-seite" d="M' + r(A[0]) + ' ' + r(A[1]) + 'L' + r(B[0]) + ' ' + r(B[1]) + 'L' + r(C[0]) + ' ' + r(C[1]) + 'z"/>';
    function abst(w, t) { var halb = Math.abs(w) / 2, breit = t.length > 2 ? 26 : 6; return Math.min(95, Math.max(40, (breit + 8) / Math.sin(halb) * 0.9)); }
    function bog(P, w1, w2, t) {
      var R = 24, x1 = P[0] + R * Math.cos(w1), y1 = P[1] - R * Math.sin(w1), x2 = P[0] + R * Math.cos(w2), y2 = P[1] - R * Math.sin(w2), m = (w1 + w2) / 2;
      return '<path class="d-winkel b-winkelbogen" d="M' + r(x1) + ' ' + r(y1) + 'A' + R + ' ' + R + ' 0 0 0 ' + r(x2) + ' ' + r(y2) + '"/>' + (t ? text(P[0] + abst(w2 - w1, t) * Math.cos(m), P[1] - abst(w2 - w1, t) * Math.sin(m) + 5, t, { kl: 'd-griech', gr: 13 }) : '');
    }
    var wc1 = Math.atan2(-(B[1] - C[1]), B[0] - C[0]), wc2 = Math.atan2(-(A[1] - C[1]), A[0] - C[0]);
    s += bog(A, 0, a, o.ta) + bog(B, Math.PI - b, Math.PI, o.tb) + bog(C, wc1, wc2, o.tc);
    s += text(A[0] - 8, A[1] + 18, 'A', { kl: 'd-fett' }) + text(B[0] + 8, B[1] + 18, 'B', { kl: 'd-fett' }) + text(C[0], C[1] - 8, 'C', { kl: 'd-fett' });
    if (o.sc) s += text((A[0] + B[0]) / 2, A[1] + 22, o.sc, { gr: 14 });
    if (o.sb) s += text((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2, o.sb, { anker: 'end', gr: 14 });
    if (o.sa) s += text((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2, o.sa, { anker: 'start', gr: 14 });
    return svg(c + 160, hy + 70, s, 'Dreieck', Math.min(420, c + 160));
  }

  /* Boxplot: o = { min, q1, med, q3, max, von, bis, schritt } */
  function boxplot(o) {
    var B = 520, rand = 30, e = (B - 2 * rand) / (o.bis - o.von);
    function px(x) { return r(rand + (x - o.von) * e); }
    var y = 50, s = '';
    s += '<path class="d-seite" d="M' + px(o.min) + ' ' + y + 'H' + px(o.q1) + 'M' + px(o.q3) + ' ' + y + 'H' + px(o.max) + 'M' + px(o.min) + ' ' + (y - 12) + 'v24M' + px(o.max) + ' ' + (y - 12) + 'v24"/>';
    s += '<rect class="d-flaeche d-seite" x="' + px(o.q1) + '" y="' + (y - 22) + '" width="' + r((o.q3 - o.q1) * e) + '" height="44"/>';
    s += '<path class="d-hervor-linie" d="M' + px(o.med) + ' ' + (y - 22) + 'v44"/>';
    var ay = 100, g = '';
    if (o.fein) for (var f = o.von; f <= o.bis + 1e-9; f += o.fein) g += '<path class="g-gitter" d="M' + px(f) + ' 18V' + ay + '"/><path class="g-achse" d="M' + px(f) + ' ' + (ay - 3) + 'v6"/>';
    s = g + s;
    s += '<path class="g-achse" d="M' + (rand - 10) + ' ' + ay + 'H' + (B - rand + 10) + '"/>';
    for (var x = o.von; x <= o.bis + 1e-9; x += o.schritt) s += '<path class="g-achse" d="M' + px(x) + ' ' + (ay - 5) + 'v10"/><text class="g-zahl" x="' + px(x) + '" y="' + (ay + 20) + '" text-anchor="middle">' + z(x) + '</text>';
    return svg(B, 130, s, 'Boxplot', 520);
  }

  /* Baumdiagramm: o = { stufen: [[ast1, ast2, …], …] mit ast = { name, p } – jede Stufe hat dieselben Äste; ohne Zurücklegen: o.p(stufe, pfad, ast) */
  function baum(o) {
    var st = o.stufen, tiefe = st.length, B = 150 + tiefe * 150, blaetter = 1;
    st.forEach(function (x) { blaetter *= x.length; });
    var H = Math.max(140, blaetter * 30 + 20), s = '';
    function knoten(x, y, tief, pfad, hoehe) {
      if (tief === tiefe) return;
      var aeste = st[tief], n = aeste.length;
      aeste.forEach(function (a, i) {
        var ny = y - hoehe / 2 + hoehe * (i + 0.5) / n, nx = x + 150;
        var p = o.p ? o.p(tief, pfad, i) : a.p;
        s += '<path class="d-seite" style="stroke-width:1.6" d="M' + r(x + 6) + ' ' + r(y) + 'L' + r(nx - 16) + ' ' + r(ny) + '"/>';
        s += text((x + nx) / 2 - 4, (y + ny) / 2 + (ny < y ? -6 : 16), p, { gr: 13, kl: 'b-p' });
        s += text(nx - 4, ny + 5, a.name, { kl: 'd-fett', gr: 15 });
        knoten(nx + 8, ny, tief + 1, pfad.concat(i), hoehe / n);
      });
    }
    s += '<circle class="g-punkt" cx="24" cy="' + r(H / 2) + '" r="4"/>';
    knoten(24, H / 2, 0, [], H - 10);
    return svg(B - 100, H, s, 'Baumdiagramm', Math.min(520, B));
  }

  /* Bruchteil: o = { art: 'rechteck' | 'kreis', teile, gefaerbt } */
  function bruchteil(o) {
    var s = '', n = o.teile, k = o.gefaerbt;
    if (o.art === 'kreis') {
      var c = 80, R = 66;
      for (var i = 0; i < n; i++) {
        var w1 = -Math.PI / 2 + 2 * Math.PI * i / n, w2 = -Math.PI / 2 + 2 * Math.PI * (i + 1) / n;
        s += '<path class="' + (i < k ? 'b-voll' : 'b-leer') + '" d="M' + c + ' ' + c + 'L' + r(c + R * Math.cos(w1)) + ' ' + r(c + R * Math.sin(w1)) + 'A' + R + ' ' + R + ' 0 ' + (n === 1 ? 1 : 0) + ' 1 ' + r(c + R * Math.cos(w2)) + ' ' + r(c + R * Math.sin(w2)) + 'z"/>';
      }
      if (n === 1) s = '<circle class="' + (k ? 'b-voll' : 'b-leer') + '" cx="80" cy="80" r="66"/>';
      return svg(160, 160, s, 'Kreis mit ' + k + ' von ' + n + ' Teilen gefärbt', 150);
    }
    var sp = n <= 6 ? n : (n % 2 === 0 ? n / 2 : n), ze = n / sp, b = 240 / sp, h = ze === 1 ? 80 : 50;
    for (var j = 0; j < n; j++) {
      var x = 10 + (j % sp) * b, y = 10 + Math.floor(j / sp) * h;
      s += '<rect class="' + (j < k ? 'b-voll' : 'b-leer') + '" x="' + r(x) + '" y="' + y + '" width="' + r(b) + '" height="' + h + '"/>';
    }
    return svg(260, ze * h + 20, s, 'Rechteck mit ' + k + ' von ' + n + ' Teilen gefärbt', 240);
  }

  /* Uhr: o = { h, min } */
  function uhr(o) {
    var c = 80, R = 66, s = '<circle class="d-flaeche d-seite" cx="80" cy="80" r="66"/>';
    for (var i = 0; i < 12; i++) { var w = i * Math.PI / 6; s += '<path class="d-seite" style="stroke-width:' + (i % 3 ? 1.5 : 3) + '" d="M' + r(c + 58 * Math.sin(w)) + ' ' + r(c - 58 * Math.cos(w)) + 'L' + r(c + 66 * Math.sin(w)) + ' ' + r(c - 66 * Math.cos(w)) + '"/>'; }
    var wm = o.min * Math.PI / 30, wh = ((o.h % 12) + o.min / 60) * Math.PI / 6;
    s += '<path class="d-seite" style="stroke-width:4" d="M80 80L' + r(c + 36 * Math.sin(wh)) + ' ' + r(c - 36 * Math.cos(wh)) + '"/>';
    s += '<path class="d-seite" style="stroke-width:2.5" d="M80 80L' + r(c + 54 * Math.sin(wm)) + ' ' + r(c - 54 * Math.cos(wm)) + '"/><circle class="g-punkt" cx="80" cy="80" r="4"/>';
    return svg(160, 160, s, 'Uhr', 150);
  }

  /* Geodreieck mit zwei Skalen, Scheitel in der Mitte der langen Kante. o = { grad: zweiter Schenkel (gemessen vom ersten aus), links: erster Schenkel liegt links,
     punkte: [{ grad, name }] (Marken am Rand), ohne: nur der Winkel ohne Geodreieck } */
  function geodreieck(o) {
    var x = 210, y = 214, h = 186, R = 126, s = '', i;
    function P(w, l) { w = (o.links ? 180 - w : w) * Math.PI / 180; return [r(x + l * Math.cos(w)), r(y - l * Math.sin(w))]; }
    function strich(w, a, b, d) { return '<path class="d-winkel" style="stroke-width:' + d + '" d="M' + P(w, a).join(' ') + 'L' + P(w, b).join(' ') + '"/>'; }
    if (!o.ohne) {
      s += '<path class="d-flaeche d-winkel b-gross" d="M' + (x - h) + ' ' + y + 'H' + (x + h) + 'L' + x + ' ' + (y - h) + 'z"/>';
      for (i = 0; i <= 180; i += 5) s += strich(i, i % 10 ? R - 5 : R - 9, R, i % 10 ? 1 : 1.6);
      for (i = 0; i <= 180; i += 10) {
        var a = P(i, R - 18), b = P(i, R - 36), hoch = i % 180 ? 4 : -3;
        s += text(a[0], a[1] + hoch, i, { gr: 11 }) + text(b[0], b[1] + hoch, 180 - i, { gr: 10, kl: 'b-p' });
      }
    }
    s += '<path class="d-seite" d="M' + x + ' ' + y + 'L' + P(0, 200).join(' ') + '"/>';
    if (o.grad !== undefined) {
      s += '<path class="d-seite" d="M' + x + ' ' + y + 'L' + P(o.grad, 205).join(' ') + '"/>';
      s += '<path class="d-winkel b-winkelbogen" style="stroke-width:3" d="M' + P(0, 46).join(' ') + 'A46 46 0 0 ' + (o.links ? 1 : 0) + ' ' + P(o.grad, 46).join(' ') + '"/>';
      var t = P(o.grad / 2, 30); s += text(t[0], t[1] + 5, 'α', { kl: 'd-griech', gr: 16 });
    }
    (o.punkte || []).forEach(function (p) { var q = P(p.grad, R + 5), n = P(p.grad, R + 24); s += '<circle class="b-spitze" cx="' + q[0] + '" cy="' + q[1] + '" r="4.5"/>' + text(n[0], n[1] + 5, p.name, { kl: 'd-fett', gr: 17 }); });
    s += '<circle class="g-punkt" cx="' + x + '" cy="' + y + '" r="4"/>' + text(x, y + 20, 'S', { kl: 'd-fett', gr: 15 });
    return svg(420, 242, s, o.ohne ? 'Gezeichneter Winkel' : 'Winkel mit angelegtem Geodreieck', 520);
  }
  /* Zwei Winkel an einer Geraden: o = { grad: rechter Winkel, ta, tb: Beschriftung rechts und links } */
  function nebenwinkel(o) {
    var w = o.grad * Math.PI / 180, x = 150, y = 130, k = 30, ex = r(x + k * Math.cos(w)), ey = r(y - k * Math.sin(w));
    var s = '<path class="d-seite" d="M30 ' + y + 'H270M' + x + ' ' + y + 'L' + r(x + 110 * Math.cos(w)) + ' ' + r(y - 110 * Math.sin(w)) + '"/>';
    s += '<path class="d-winkel" d="M' + (x + k) + ' ' + y + 'A' + k + ' ' + k + ' 0 0 0 ' + ex + ' ' + ey + '"/><path class="d-winkel b-winkelbogen" d="M' + ex + ' ' + ey + 'A' + k + ' ' + k + ' 0 0 0 ' + (x - k) + ' ' + y + '"/>';
    function T(v, t) { return text(x + 62 * Math.cos(v), y - 62 * Math.sin(v) + (Math.sin(v) < 0.35 ? -1 : 5), t, { gr: 15 }); }
    /* sehr kleine Winkel: Beschriftung unter die Gerade */
    s += o.grad < 35 ? text(x + 70, y + 20, o.ta, { gr: 15 }) : T(w / 2, o.ta);
    s += o.grad > 145 ? text(x - 70, y + 20, o.tb, { gr: 15 }) : T((Math.PI + w) / 2, o.tb);
    return svg(300, 160, s, 'Zwei Winkel an einer Geraden', 320);
  }
  /* Kreis auf Karopapier: o = { r: Radius in Kästchen } */
  function karoKreis(o) {
    var e = 20, n = 2 * o.r + 2, c = (o.r + 1) * e, g = '', i;
    for (i = 0; i <= n; i++) g += 'M' + i * e + ' 0V' + n * e + 'M0 ' + i * e + 'H' + n * e;
    return svg(n * e, n * e, '<path class="g-gitter karo" d="' + g + '"/><circle class="d-seite" cx="' + c + '" cy="' + c + '" r="' + o.r * e + '"/><circle class="g-punkt" cx="' + c + '" cy="' + c + '" r="4"/>' + text(c - 9, c + 17, 'M', { kl: 'd-fett', gr: 14 }), 'Kreis auf Karopapier', Math.min(280, n * e * 1.2));
  }

  return { zahlenstrahl: zahlenstrahl, saeulen: saeulen, vieleck: vieleck, rechteck: rechteck, quader: quader, stufenkoerper: stufenkoerper, karoQuader: karoQuader, zylinder: zylinder, spitzkoerper: spitzkoerper,
    kreis: kreis, winkel: winkel, kreuzung: kreuzung, dreieckW: dreieckW, boxplot: boxplot, baum: baum, bruchteil: bruchteil, uhr: uhr, geodreieck: geodreieck, nebenwinkel: nebenwinkel, karoKreis: karoKreis };
});
