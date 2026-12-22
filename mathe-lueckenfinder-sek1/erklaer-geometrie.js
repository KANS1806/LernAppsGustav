/* Erklär-Animationen: Zahlen, Brüche, Geometrie, Vektoren. Braucht erklaer.js. */
(function (E) {
  'use strict';
  var def = E.def, Z = E.Z, zahl = Z.zahl, folge = Z.folge, teil = Z.teil, weich = Z.weich, lerp = Z.lerp, PI = Math.PI;
  function oben(s, zeile, kl, x, anker) { return Z.text(x || 10, 18 + 18 * (zeile || 0), s, 'a-marke ' + (kl || ''), anker); }
  function dreh(p, c, w) { var a = w * PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; }   // Bildschirm: positiv = im Uhrzeigersinn
  function rechteck(x, y, b, h, kl) { return '<rect class="' + kl + '" x="' + Z.r(x) + '" y="' + Z.r(y) + '" width="' + Z.r(b) + '" height="' + Z.r(h) + '"/>'; }
  /* Kreissektor mit Spitze (x, y), Radius r, von Winkel a bis b (Grad, mathematisch, y nach oben) */
  function sektor(x, y, r, a, b, kl) { return Z.bogen(x, y, r, a, b, kl, true); }

  /* ================= Vektoren ================= */
  def('V1', {
    titel: 'Einen Punkt im Raum finden', dauer: 12,
    texte: [[0, 'P(3 | 4 | 2): Vom Ursprung aus gehst du zuerst 3 in x₁-Richtung (nach vorn).'],
      [0.33, 'Dann 4 in x₂-Richtung (nach rechts).'],
      [0.62, 'Zum Schluss 2 in x₃-Richtung (nach oben). Der Ortsvektor zeigt vom Ursprung direkt zu P.']],
    bild: function (t) {
      var k = Z.raum({ e: 34, mitte: [120, 190], B: 370, H: 285 }), s = k.achsen([5, 6, 4]);
      var a = weich(teil(t, 0.05, 0.3)), b = weich(teil(t, 0.35, 0.58)), c = weich(teil(t, 0.64, 0.86)), P = [3 * a, 4 * b, 2 * c];
      s += k.linie([0, 0, 0], [3 * a, 0, 0], 'a-linie c4 dick');
      if (b > 0) s += k.linie([3, 0, 0], [3, 4 * b, 0], 'a-linie c3 dick') + k.linie([0, 4 * b, 0], [3, 4 * b, 0], 'a-linie cm gestr duenn') + k.linie([0, 0, 0], [0, 4 * b, 0], 'a-linie cm gestr duenn');
      if (c > 0) s += k.linie([3, 4, 0], [3, 4, 2 * c], 'a-linie c1 dick');
      if (t > 0.88) s += k.pfeil([0, 0, 0], [3, 4, 2], 'a-pfeil c2');
      s += k.punkt(P, t > 0.86 ? 'P(3 | 4 | 2)' : '', 'c2');
      s += oben('x₁: ' + zahl(3 * a, 1), 0, 'c4') + oben('x₂: ' + zahl(4 * b, 1), 1, 'c3') + oben('x₃: ' + zahl(2 * c, 1), 2, 'c1');
      return k.svg(s, 'Punkt im räumlichen Koordinatensystem');
    }
  });
  def('V2', {
    titel: 'Vektoren addieren: Pfeile aneinanderhängen', dauer: 12,
    texte: [[0, 'Der Vektor a verschiebt um 3 nach rechts und 1 nach oben.'],
      [0.2, 'Der Pfeil von b wird an die Spitze von a gehängt.'],
      [0.42, 'a + b ist der Pfeil vom Anfang von a zur Spitze von b: Die Koordinaten werden addiert, (3 | 1) + (1 | 2) = (4 | 3).'],
      [0.65, 'Andersherum (erst b, dann a) kommst du am selben Punkt an: a + b = b + a. Das gilt genauso für Vektoren im Raum.']],
    bild: function (t) {
      var k = Z.ks({ x: [-1, 6], y: [-1, 4.5], e: 42 }), s = k.achsen(), u = weich(teil(t, 0.2, 0.36)), v = weich(teil(t, 0.66, 0.85));
      s += k.pfeil(0, 0, 3, 1, 'a-pfeil c1') + k.text(1.5, 0.15, 'a', 'a-marke c1', 'middle');
      var bx = lerp(0, 3, u), by = lerp(2.2, 1, u); bx = u > 0 ? lerp(-0.6 + 0.6, 3, u) : 0;
      s += k.pfeil(bx, by - (u > 0 ? 0 : 0), bx + 1, by + 2, 'a-pfeil c3') + k.text(bx + 0.75, by + 0.9, 'b', 'a-marke c3');
      if (t > 0.42) s += k.pfeil(0, 0, 4, 3, 'a-pfeil c2') + k.text(1.8, 1.9, 'a + b', 'a-marke c2', 'end');
      if (v > 0) s += k.pfeil(0, 0, 1 * v, 2 * v, 'a-pfeil c3 blass') + (v > 0.99 ? k.pfeil(1, 2, 4, 3, 'a-pfeil c1 blass') : '');
      return k.svg(s, 'Vektoraddition');
    }
  });
  def('V4', {
    titel: 'Jeder Wert von r liefert einen Punkt der Geraden', dauer: 13,
    texte: [[0, 'g: x = p + r · u. Der Stützvektor p führt zum Punkt P(3 | 0 | 1) auf der Geraden. Der Richtungsvektor u = (−1 | 2 | 1) gibt die Richtung an.'],
      [0.18, 'Für r = 1 gehst du von P einmal u weiter, für r = 2 zweimal. Für negative r gehst du rückwärts.'],
      [0.6, 'Alle Punkte zusammen bilden die Gerade. Für 0 ≤ r ≤ 1 erhältst du nur die Strecke von P bis P + u.']],
    bild: function (t) {
      var k = Z.raum({ e: 32, mitte: [150, 175], B: 360, H: 270 }), s = k.achsen([5, 5, 4]), p = [3, 0, 1], u = [-1, 2, 1];
      var r = folge(t, [[0.12, 0], [0.32, 1], [0.44, 2], [0.62, -1], [0.85, 0.5]]), X = [p[0] + r * u[0], p[1] + r * u[1], p[2] + r * u[2]];
      var lo = Math.min(0, folge(t, [[0.44, 0], [0.62, -1]])), hi = Math.max(r, t > 0.44 ? 2 : r);
      if (t > 0.62) { lo = -1.6; hi = 2.6; }
      s += k.linie([p[0] + lo * u[0], p[1] + lo * u[1], p[2] + lo * u[2]], [p[0] + hi * u[0], p[1] + hi * u[1], p[2] + hi * u[2]], 'a-linie c1 dick');
      s += k.pfeil([0, 0, 0], p, 'a-pfeil cm') + k.pfeil(p, [p[0] + u[0], p[1] + u[1], p[2] + u[2]], 'a-pfeil c3');
      if (Math.abs(r) > 0.05) s += k.pfeil(p, X, 'a-pfeil c2');
      s += k.punkt(p, 'P', 'c0', -8, -6) + k.punkt(X, 'X', 'c2');
      s += oben('r = ' + zahl(r, 1), 0, 'c2') + oben('X(' + zahl(X[0], 1) + ' | ' + zahl(X[1], 1) + ' | ' + zahl(X[2], 1) + ')', 1);
      return k.svg(s, 'Gerade in Parameterform');
    }
  });
  def('L3', {
    titel: 'Eine Ebene wird von zwei Spannvektoren aufgespannt', dauer: 14,
    texte: [[0, 'E: x = p + r · u + s · v. Vom Punkt P aus zeigen die Spannvektoren u und v in zwei verschiedene Richtungen.'],
      [0.15, 'Mit r gehst du in Richtung u, mit s in Richtung v. Jede Kombination von r und s ergibt einen Punkt X der Ebene.'],
      [0.7, 'Alle Punkte zusammen bilden die Ebene. Hier ist nur ein Ausschnitt als Parallelogramm gezeichnet; die Ebene ist unendlich groß.']],
    bild: function (t) {
      var k = Z.raum({ e: 32, mitte: [140, 185], B: 380, H: 275 }), s = k.achsen([5, 6, 4]), p = [2, 1, 1], u = [0, 2, 0.5], v = [-1, 0.5, 1.5];
      function X(r, q) { return [p[0] + r * u[0] + q * v[0], p[1] + r * u[1] + q * v[1], p[2] + r * u[2] + q * v[2]]; }
      var rr = folge(t, [[0.15, 0], [0.3, 1.5], [0.45, 0.5], [0.6, 1]]), ss = folge(t, [[0.2, 0], [0.35, 0.5], [0.5, 1.5], [0.62, 1]]);
      if (t > 0.65) {
        var g = weich(teil(t, 0.65, 0.8)), lo = -0.5 * g, hi = 1 + 0.8 * g;
        s += k.vieleck([X(lo, lo), X(hi, lo), X(hi, hi), X(lo, hi)], 'a-flaeche c1 blass');
        for (var j = Math.ceil(lo * 2) / 2; j <= hi + 1e-9; j += 0.5) s += k.linie(X(j, lo), X(j, hi), 'a-linie c1 duenn blass') + k.linie(X(lo, j), X(hi, j), 'a-linie c1 duenn blass');
      }
      s += k.pfeil(p, X(1, 0), 'a-pfeil c3') + k.pfeil(p, X(0, 1), 'a-pfeil c4');
      s += k.linie(p, X(rr, 0), 'a-linie c3 gestr') + k.linie(X(rr, 0), X(rr, ss), 'a-linie c4 gestr');
      s += k.punkt(p, 'P', 'c0', -8, 14) + k.punkt(X(rr, ss), 'X', 'c2');
      s += oben('r = ' + zahl(rr, 1), 0, 'c3') + oben('s = ' + zahl(ss, 1), 1, 'c4');
      return k.svg(s, 'Ebene in Parameterform');
    }
  });
  def('L2', {
    titel: 'Skalarprodukt und Winkel', dauer: 13,
    texte: [[0, 'a = (4 | 0) bleibt fest, b dreht sich. Es gilt a · b = |a| · |b| · cos(α).'],
      [0.2, 'Ist der Winkel kleiner als 90°, ist das Skalarprodukt positiv.'],
      [0.4, 'Bei genau 90° ist a · b = 0: Die Vektoren sind orthogonal.'],
      [0.55, 'Ist der Winkel größer als 90°, ist das Skalarprodukt negativ.']],
    bild: function (t) {
      var w = folge(t, [[0.05, 20], [0.3, 60], [0.4, 90], [0.52, 90], [0.8, 150]]), a = w * PI / 180, b = [3 * Math.cos(a), 3 * Math.sin(a)], sp = 4 * b[0];
      var k = Z.ks({ x: [-4, 5], y: [-1, 4], e: 38, oben: 36 }), s = k.achsen();
      s += Z.bogen(k.px(0), k.py(0), 30, 0, w, 'a-bogen c4') + k.text(0.95 * Math.cos(a / 2) + 0.05, 0.95 * Math.sin(a / 2), 'α', 'a-text c4');
      if (Math.abs(w - 90) < 0.5) s += Z.rechterWinkel(k.px(0), k.py(0), 0, 14, 'a-rw');
      s += k.pfeil(0, 0, 4, 0, 'a-pfeil c1') + k.text(3.4, 0.25, 'a', 'a-marke c1') + k.pfeil(0, 0, b[0], b[1], 'a-pfeil c2') + k.text(b[0] + 0.15, b[1] + 0.2, 'b', 'a-marke c2');
      s += oben('α = ' + zahl(w, 0) + '°') + oben('a · b = ' + zahl(sp, 2), 1, Math.abs(sp) < 0.01 ? 'c3' : sp > 0 ? 'c1' : 'c4');
      return k.svg(s, 'Zwei Vektoren mit Winkel');
    }
  });

  /* ================= Zahlen und Brüche (Sek I) ================= */
  def('5.2', {
    titel: 'Runden am Zahlenstrahl', dauer: 13,
    texte: [[0, 'Auf Hunderter runden: Welcher Hunderter liegt näher, 3 400 oder 3 500?'],
      [0.1, 'Entscheidend ist die Zehnerziffer, also die Ziffer rechts von der Rundungsstelle. Ist sie 0, 1, 2, 3 oder 4, wird abgerundet.'],
      [0.5, 'Ist sie 5, 6, 7, 8 oder 9, wird aufgerundet. 3 450 liegt genau in der Mitte und wird aufgerundet.']],
    bild: function (t) {
      var z = Math.round(folge(t, [[0.08, 3420], [0.3, 3449], [0.45, 3449], [0.55, 3450], [0.7, 3450], [0.85, 3480]]));
      var k = Z.ks({ x: [3390, 3510], y: [-1, 1.5], ex: 2.8, ey: 40, schritt: 50, ohneY: true, ohneGitter: true, ohneZahlen: true, xName: '', oben: 30 }), s = k.achsen(), auf = z >= 3450, ziel = auf ? 3500 : 3400;
      for (var i = 3400; i <= 3500; i += 10) s += k.strecke(i, -0.12, i, 0.12, 'g-achse');
      s += k.text(3400, -0.65, '3 400', 'a-text', 'middle') + k.text(3450, -0.65, '3 450', 'a-text cm', 'middle') + k.text(3500, -0.65, '3 500', 'a-text', 'middle');
      s += k.pfeil(z, 0.75, ziel, 0.18, 'a-pfeil ' + (auf ? 'c3' : 'c4')) + k.punkt(z, 0, '', 'c2');
      var t1 = String(z), t2 = t1.slice(0, 1) + ' ' + t1.slice(1, 2);
      s += oben(t2 + '<tspan class="c2" style="fill:var(--zwei)">' + t1.slice(2, 3) + '</tspan>' + t1.slice(3) + ' ≈ ' + (ziel === 3400 ? '3 400' : '3 500')) + oben(auf ? 'aufrunden' : 'abrunden', 1, auf ? 'c3' : 'c4');
      return k.svg(s, 'Zahl am Zahlenstrahl wird gerundet');
    }
  });
  def('5.16', {
    titel: 'Was ein Bruch bedeutet', dauer: 13,
    texte: [[0, 'Der Nenner sagt, in wie viele gleich große Teile das Ganze geteilt wird. Hier: 4 Teile, also Viertel.'],
      [0.18, 'Der Zähler sagt, wie viele Teile genommen werden. 3 Teile sind 3/4.'],
      [0.52, 'Das geht auch mit einem Streifen: 8 gleiche Teile (Achtel), davon 5 sind 5/8.']],
    bild: function (t) {
      var s = '', cx = 90, cy = 110, r = 72, i;
      var n1 = t < 0.18 ? 0 : Math.min(3, 1 + Math.floor(teil(t, 0.18, 0.45) * 3));
      for (i = 0; i < 4; i++) s += sektor(cx, cy, r, 90 - i * 90, 90 - (i + 1) * 90, 'a-flaeche ' + (i < n1 ? 'c2' : 'cm blass'));
      s += Z.text(cx, cy + r + 26, n1 + '/4', 'a-marke c2', 'middle');
      if (t > 0.5) {
        var n2 = Math.min(5, Math.floor(teil(t, 0.55, 0.85) * 5.999)), b = 150, x0 = 190, y0 = 92;
        for (i = 0; i < 8; i++) s += rechteck(x0 + i * b / 8 + 1, y0, b / 8 - 2, 36, 'a-flaeche ' + (i < n2 ? 'c1' : 'cm blass'));
        s += Z.text(x0 + b / 2, y0 + 64, n2 + '/8', 'a-marke c1', 'middle');
      }
      return Z.svg(360, 220, s, 'Kreis und Streifen in gleiche Teile geteilt');
    }
  });
  def('6.12', {
    titel: 'Erweitern und Kürzen: gleicher Anteil, feinere Teile', dauer: 13,
    texte: [[0, '2/3: Der Streifen ist in 3 Teile geteilt, 2 sind gefärbt.'],
      [0.18, 'Erweitern mit 2: Jedes Teil wird halbiert. Jetzt sind es 6 Teile, davon 4 gefärbt: 2/3 = 4/6. Die gefärbte Fläche bleibt gleich.'],
      [0.45, 'Erweitern mit 4: 12 Teile, davon 8: 2/3 = 8/12.'],
      [0.72, 'Kürzen ist der umgekehrte Weg: Teile werden zusammengefasst. 8/12 = 4/6 = 2/3.']],
    bild: function (t) {
      var f = Math.round(folge(t, [[0.15, 1], [0.3, 2], [0.45, 2], [0.6, 4], [0.75, 4], [0.85, 2], [0.95, 1]])), n = 3 * f, z = 2 * f, s = '', B = 330, x0 = 15, y0 = 60;
      s += rechteck(x0, y0, B * 2 / 3, 60, 'a-flaeche c2') + rechteck(x0 + B * 2 / 3, y0, B / 3, 60, 'a-flaeche cm blass');
      for (var i = 1; i < n; i++) s += Z.linie(x0 + i * B / n, y0, x0 + i * B / n, y0 + 60, i % f === 0 ? 'a-linie c0' : 'a-linie c0 duenn');
      s += Z.text(x0 + B / 2, y0 + 100, '2/3 = ' + z + '/' + n, 'a-marke c2', 'middle');
      return Z.svg(360, 190, s, 'Bruchstreifen wird feiner unterteilt');
    }
  });
  def('6.14', {
    titel: 'Brüche addieren: erst gleichnamig machen', dauer: 13,
    texte: [[0, '1/2 + 1/3: Halbe und Drittel kann man nicht direkt zusammenzählen, die Teile sind verschieden groß.'],
      [0.2, 'Beide Streifen werden in Sechstel geteilt (der Hauptnenner ist 6): 1/2 = 3/6 und 1/3 = 2/6.'],
      [0.55, 'Jetzt passen die Teile zusammen: 3/6 + 2/6 = 5/6. Die Zähler werden addiert, der Nenner bleibt.']],
    bild: function (t) {
      var s = '', B = 300, x0 = 40, sechs = t >= 0.2, u = weich(teil(t, 0.55, 0.8)), i;
      function streifen(y, teile, n, kl, name) {
        var q = rechteck(x0, y, B, 36, 'a-flaeche cm blass') + rechteck(x0, y, B * teile / n, 36, 'a-flaeche ' + kl);
        for (i = 1; i < (sechs ? 6 : n); i++) q += Z.linie(x0 + i * B / (sechs ? 6 : n), y, x0 + i * B / (sechs ? 6 : n), y + 36, 'a-linie c0 duenn');
        return q + Z.text(x0 - 8, y + 24, name, 'a-marke', 'end');
      }
      s += streifen(20, 1, 2, 'c1', sechs ? '3/6' : '1/2') + streifen(72, 1, 3, 'c2', sechs ? '2/6' : '1/3');
      if (u > 0) {
        s += rechteck(x0, 140, B, 36, 'a-flaeche cm blass') + rechteck(x0, 140, B / 2 * u, 36, 'a-flaeche c1') + rechteck(x0 + B / 2, 140, B / 3 * u, 36, 'a-flaeche c2');
        for (i = 1; i < 6; i++) s += Z.linie(x0 + i * B / 6, 140, x0 + i * B / 6, 176, 'a-linie c0 duenn');
        s += Z.text(x0 - 8, 164, '5/6', 'a-marke', 'end');
      }
      return Z.svg(360, 190, s, 'Bruchstreifen werden addiert');
    }
  });
  def('7.1', {
    titel: 'Brüche multiplizieren: Anteil vom Anteil', dauer: 13,
    texte: [[0, 'Das Quadrat ist das Ganze. Zuerst werden 3/4 davon blau gefärbt (senkrechte Streifen).'],
      [0.25, 'Davon wird 2/3 genommen (waagerechte Streifen, orange).'],
      [0.55, 'Die doppelt gefärbten Felder sind 2/3 von 3/4: 6 von 12 Feldern. Also 2/3 · 3/4 = (2 · 3)/(3 · 4) = 6/12 = 1/2. Zähler mal Zähler, Nenner mal Nenner.']],
    bild: function (t) {
      var a = 192, x0 = 20, y0 = 20, s = '', u = weich(teil(t, 0.05, 0.22)), v = weich(teil(t, 0.28, 0.45)), w = t > 0.55, i, j;
      s += rechteck(x0, y0, a, a, 'a-flaeche cm blass');
      s += rechteck(x0, y0, a * 0.75 * u, a, 'a-flaeche c1');
      if (v > 0) s += rechteck(x0, y0 + a - a * 2 / 3 * v, a, a * 2 / 3 * v, 'a-flaeche c2');
      if (w) for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += rechteck(x0 + i * a / 4 + 3, y0 + a / 3 + j * a / 3 + 3, a / 4 - 6, a / 3 - 6, 'a-flaeche c4');
      for (i = 1; i < 4; i++) s += Z.linie(x0 + i * a / 4, y0, x0 + i * a / 4, y0 + a, 'a-linie c0 duenn');
      if (v > 0) for (i = 1; i < 3; i++) s += Z.linie(x0, y0 + i * a / 3, x0 + a, y0 + i * a / 3, 'a-linie c0 duenn');
      s += Z.text(230, 50, '3/4', 'a-marke c1') + (v > 0 ? Z.text(230, 80, '2/3 von 3/4', 'a-marke c2') : '') + (w ? Z.text(230, 110, '= 6/12 = 1/2', 'a-marke c4') : '');
      return Z.svg(360, 232, s, 'Flächenmodell für die Multiplikation von Brüchen');
    }
  });
  def('7.3', {
    titel: 'Koordinaten in allen vier Quadranten', dauer: 14,
    texte: [[0, 'Ein Punkt P(x | y): Zuerst x (nach rechts oder links), dann y (nach oben oder unten).'],
      [0.25, 'Links von der y-Achse ist x negativ.'],
      [0.5, 'Unterhalb der x-Achse ist y negativ. Die vier Felder heißen Quadranten I bis IV.']],
    bild: function (t) {
      var x = folge(t, [[0.05, 3], [0.2, 3], [0.3, -2], [0.45, -2], [0.55, -3], [0.7, -3], [0.8, 2]]), y = folge(t, [[0.05, 2], [0.2, 2], [0.3, 3], [0.45, 3], [0.55, -2], [0.7, -2], [0.8, -3]]);
      var k = Z.ks({ x: [-6, 6], y: [-4, 4], e: 30 }), s = k.achsen();
      s += k.text(2.6, 3.4, 'I', 'a-marke cm', 'middle') + k.text(-2.6, 3.4, 'II', 'a-marke cm', 'middle') + k.text(-2.6, -3.6, 'III', 'a-marke cm', 'middle') + k.text(2.6, -3.6, 'IV', 'a-marke cm', 'middle');
      s += k.strecke(0, 0, x, 0, 'a-linie c1 dick') + k.strecke(x, 0, x, y, 'a-linie c2 dick') + k.punkt(x, y, 'P(' + zahl(x, 1) + ' | ' + zahl(y, 1) + ')', 'c0', x < 0 ? 'l' : 'r');
      return k.svg(s, 'Punkt wandert durch die Quadranten');
    }
  });
  def('7.4', {
    titel: 'Plus und Minus am Zahlenstrahl', dauer: 15,
    texte: [[0, '−3 + 5: Starte bei −3. Plus heißt: nach rechts gehen. 5 Schritte nach rechts, du landest bei 2.'],
      [0.36, '2 − 6: Minus heißt: nach links gehen. 6 Schritte nach links, du landest bei −4.'],
      [0.7, '−4 − (−3): Eine negative Zahl abziehen ist dasselbe wie ihre Gegenzahl addieren: −4 + 3 = −1.']],
    bild: function (t) {
      var k = Z.ks({ x: [-7, 7], y: [-1, 2.4], ex: 24, ey: 34, schritt: 1, ohneY: true, ohneGitter: true, xName: '', oben: 16 }), s = k.achsen(), auf = [[-3, 5, 0.05, 0.3, '−3 + 5 = 2'], [2, -6, 0.4, 0.65, '2 − 6 = −4'], [-4, 3, 0.74, 0.95, '−4 − (−3) = −4 + 3 = −1']];
      var j = t < 0.36 ? 0 : t < 0.7 ? 1 : 2, a = auf[j], u = weich(teil(t, a[2], a[3])), z = a[0] + a[1] * u;
      for (var i = -7; i <= 7; i++) s += k.strecke(i, -0.12, i, 0.12, 'g-achse');
      s += k.punkt(a[0], 0, '', 'cm');
      if (u > 0.01) s += k.pfeil(a[0], 0.55, z, 0.55, 'a-pfeil ' + (a[1] > 0 ? 'c3' : 'c4'));
      s += k.punkt(z, 0, '', 'c2') + oben(u > 0.99 ? a[4] : a[4].split(' =')[0], 0, 'c2');
      return k.svg(s, 'Rechnen mit negativen Zahlen am Zahlenstrahl');
    }
  });

  /* ================= Flächen und Körper (Sek I) ================= */
  def('6.6', {
    titel: '1 dm² = 100 cm²', dauer: 11,
    texte: [[0, 'Das Quadrat hat die Seitenlänge 1 dm = 10 cm. Sein Flächeninhalt ist 1 dm².'],
      [0.12, 'Es wird mit Quadraten der Seitenlänge 1 cm ausgelegt: 10 in einer Reihe, 10 Reihen.'],
      [0.8, 'Also passen 10 · 10 = 100 cm² hinein. Bei Flächeneinheiten ist die Umrechnungszahl 100, nicht 10.']],
    bild: function (t) {
      var a = 19, x0 = 20, y0 = 16, g = Math.round(lerp(0, 100, teil(t, 0.12, 0.78))), s = rechteck(x0, y0, 10 * a, 10 * a, 'a-flaeche cm blass');
      for (var i = 0; i < g; i++) s += rechteck(x0 + (i % 10) * a + 1, y0 + Math.floor(i / 10) * a + 1, a - 2, a - 2, 'a-flaeche c2');
      s += Z.text(x0 + 5 * a, y0 + 10 * a + 20, '1 dm = 10 cm', 'a-text', 'middle') + Z.text(240, 60, g + ' cm²', 'a-marke c2') + (t > 0.8 ? Z.text(240, 84, '= 1 dm²', 'a-marke') : '');
      return Z.svg(360, 240, s, 'Quadratdezimeter mit Quadratzentimetern ausgelegt');
    }
  });
  def('6.7', {
    titel: 'Flächeninhalt des Rechtecks', dauer: 12,
    texte: [[0, 'Ein Rechteck ist 6 cm lang und 4 cm breit. Wie viele Quadrate mit 1 cm² passen hinein?'],
      [0.1, 'In eine Reihe passen 6 Quadrate. Es gibt 4 Reihen.'],
      [0.8, 'Zusammen 4 · 6 = 24 Quadrate. Also A = a · b = 6 cm · 4 cm = 24 cm².']],
    bild: function (t) {
      var a = 34, x0 = 20, y0 = 20, g = Math.round(lerp(0, 24, teil(t, 0.1, 0.78))), s = rechteck(x0, y0, 6 * a, 4 * a, 'a-flaeche cm blass');
      for (var i = 0; i < g; i++) s += rechteck(x0 + (i % 6) * a + 2, y0 + Math.floor(i / 6) * a + 2, a - 4, a - 4, 'a-flaeche ' + (Math.floor(i / 6) % 2 ? 'c1' : 'c2'));
      s += Z.text(x0 + 3 * a, y0 + 4 * a + 20, 'a = 6 cm', 'a-text', 'middle') + Z.text(x0 + 6 * a + 8, y0 + 2 * a, 'b = 4 cm', 'a-text');
      s += Z.text(x0, y0 + 4 * a + 46, g + ' Quadrate' + (Math.floor(g / 6) >= 1 ? ' = ' + Math.floor(g / 6) + ' Reihen' + (g % 6 ? ' + ' + (g % 6) : '') : ''), 'a-marke c2');
      return Z.svg(320, 230, s, 'Rechteck wird mit Einheitsquadraten ausgelegt');
    }
  });
  function wuerfel(x, y, z, e, x0, y0, kl) {                        // Einheitswürfel im Schrägbild, Tiefe nach hinten rechts
    var q = 0.5 * Math.SQRT1_2;
    function P(a, b, c) { return [x0 + (a + q * b) * e, y0 - (c + q * b) * e]; }
    return Z.vieleck([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], 'a-wuerfel ' + kl) +
      Z.vieleck([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 'a-wuerfel hell ' + kl) +
      Z.vieleck([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 'a-wuerfel dunkel ' + kl);
  }
  def('6.9', {
    titel: 'Volumen des Quaders', dauer: 14,
    texte: [[0, 'Ein Quader ist 4 cm lang, 3 cm breit und 2 cm hoch. Er wird mit Würfeln von 1 cm³ gefüllt.'],
      [0.05, 'In die erste Reihe passen 4 Würfel. 3 Reihen ergeben eine Schicht mit 4 · 3 = 12 Würfeln.'],
      [0.5, 'Es gibt 2 Schichten: 12 · 2 = 24 Würfel. Also V = a · b · c = 4 cm · 3 cm · 2 cm = 24 cm³.']],
    bild: function (t) {
      var e = 40, x0 = 30, y0 = 220, g = Math.round(lerp(0, 24, teil(t, 0.05, 0.85))), s = '', liste = [];
      for (var z = 0; z < 2; z++) for (var y = 0; y < 3; y++) for (var x = 0; x < 4; x++) liste.push([x, y, z]);
      var ord = liste.slice().sort(function (p, q) { return p[2] - q[2] || q[1] - p[1] || p[0] - q[0]; });
      ord.forEach(function (p) { if (liste.indexOf(p) < g) s += wuerfel(p[0], p[1], p[2], e, x0, y0, p[2] ? 'c1' : 'c2'); });
      s += Z.text(10, 18, g + ' Würfel = ' + g + ' cm³', 'a-marke') + (g >= 12 ? Z.text(10, 38, '1 Schicht = 12 Würfel', 'a-marke c2') : '');
      return Z.svg(320, 240, s, 'Quader wird mit Würfeln gefüllt');
    }
  });
  def('8.6', {
    titel: 'Parallelogramm und Dreieck auf das Rechteck zurückführen', dauer: 16,
    texte: [[0, 'Ein Parallelogramm mit Grundseite g und Höhe h.'],
      [0.08, 'Das Dreieck links wird abgeschnitten und rechts wieder angelegt. Es entsteht ein Rechteck mit g und h: A = g · h.'],
      [0.5, 'Ein Dreieck wird gedreht und an sich selbst angelegt: Zwei gleiche Dreiecke ergeben ein Parallelogramm. Also A = g · h : 2.']],
    bild: function (t) {
      var e = 36, x0 = 30, y0 = 200, g = 6, h = 3.5, o = 2, s = '';
      function P(x, y) { return [x0 + x * e, y0 - y * e]; }
      if (t < 0.5) {
        var u = weich(teil(t, 0.12, 0.42));
        s += Z.vieleck([P(o, 0), P(g, 0), P(g + o, h), P(o, h)], 'a-flaeche c1') + Z.vieleck([P(u * g, 0), P(o + u * g, 0), P(o + u * g, h)], 'a-flaeche c2');
        s += Z.linie(P(o, 0)[0], P(o, 0)[1], P(o, h)[0], P(o, h)[1], 'a-linie c4 gestr') + Z.rechterWinkel(P(o, 0)[0], P(o, 0)[1], 0, 9);
        s += Z.text(P(g / 2 + (u > 0.99 ? o / 2 : 0), 0)[0], y0 + 20, 'g', 'a-marke', 'middle') + Z.text(P(o, h / 2)[0] + 6, P(o, h / 2)[1], 'h', 'a-marke c4');
        if (u > 0.99) s += oben('A = g · h', 0, 'c1');
      } else {
        var w = weich(teil(t, 0.55, 0.85)), A = P(0, 0), B = P(g, 0), C = P(o, h), M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
        s += Z.vieleck([A, B, C], 'a-flaeche c1') + Z.vieleck([dreh(A, M, 180 * w), dreh(B, M, 180 * w), dreh(C, M, 180 * w)], 'a-flaeche c2 ' + (w > 0 ? '' : 'blass'));
        s += Z.linie(C[0], C[1], C[0], y0, 'a-linie c4 gestr') + Z.rechterWinkel(C[0], y0, 0, 9) + Z.text((A[0] + B[0]) / 2, y0 + 20, 'g', 'a-marke', 'middle') + Z.text(C[0] + 6, (C[1] + y0) / 2, 'h', 'a-marke c4');
        if (w > 0.99) s += oben('Dreieck: A = g · h : 2', 0, 'c1');
      }
      return Z.svg(360, 230, s, 'Flächen werden umgelegt');
    }
  });
  function koerper(opt) {                                             // Grundfläche wird nach oben geschoben: V = G · h
    return function (t) {
      var H = 110, h = H * weich(teil(t, 0.15, 0.75)), y0 = 226, s = '';
      s += opt.zeichne(y0, h, t);
      s += Z.text(10, 18, 'G = ' + opt.G, 'a-marke c2') + Z.text(10, 38, 'h = ' + zahl(opt.h * h / H, 1) + ' cm', 'a-marke c4') + (t > 0.75 ? Z.text(10, 58, 'V = G · h ' + opt.V, 'a-marke') : '');
      return Z.svg(340, 252, s, 'Grundfläche wird zur Höhe h hochgeschoben');
    };
  }
  def('8.8', {
    titel: 'Prisma: Grundfläche mal Höhe', dauer: 12,
    texte: [[0, 'Die Grundfläche eines Prismas ist ein Vieleck, hier ein Dreieck mit G = 6 cm².'],
      [0.15, 'Schiebt man die Grundfläche gerade nach oben, entsteht das Prisma. Jede Schicht ist genauso groß wie die Grundfläche.'],
      [0.75, 'Deshalb gilt V = G · h. Die Oberfläche ist O = 2 · G + Mantel (alle Seitenrechtecke).']],
    bild: koerper({ G: '6 cm²', h: 5, V: '= 6 cm² · 5 cm = 30 cm³', zeichne: function (y0, h) {
      var A = [140, y0], B = [270, y0], C = [190, y0 - 44], s = '', kl = 'a-flaeche c1 blass';
      function U(p) { return [p[0], p[1] - h]; }
      s += Z.vieleck([A, B, U(B), U(A)], kl) + Z.vieleck([B, C, U(C), U(B)], kl) + Z.linie(A[0], A[1], C[0], C[1], 'a-linie cm gestr') + Z.linie(C[0], C[1], U(C)[0], U(C)[1], 'a-linie cm gestr');
      s += Z.vieleck([A, B, C], 'a-flaeche c2 blass') + Z.vieleck([U(A), U(B), U(C)], 'a-flaeche c2') + Z.linie(B[0] + 14, y0, B[0] + 14, y0 - h, 'a-linie c4 dick');
      return s;
    } })
  });
  def('9.12', {
    titel: 'Zylinder: Grundfläche mal Höhe', dauer: 12,
    texte: [[0, 'Die Grundfläche eines Zylinders ist ein Kreis: G = π · r². Hier ist r = 3 cm, also G ≈ 28,27 cm².'],
      [0.15, 'Die Kreisfläche wird gerade nach oben geschoben. Jede Schicht ist ein gleich großer Kreis.'],
      [0.75, 'Deshalb V = G · h = π · r² · h. Der Mantel ist abgerollt ein Rechteck mit 2πr mal h.']],
    bild: koerper({ G: 'π · 3² ≈ 28,27 cm²', h: 6, V: '≈ 169,6 cm³', zeichne: function (y0, h) {
      var cx = 205, rx = 70, ry = 20, s = '';
      s += Z.vieleck([[cx - rx, y0], [cx - rx, y0 - h], [cx + rx, y0 - h], [cx + rx, y0]], 'a-flaeche c1 blass');
      s += Z.ellipse(cx, y0, rx, ry, 'a-flaeche c2 blass') + Z.ellipse(cx, y0 - h, rx, ry, 'a-flaeche c2') + Z.linie(cx, y0 - h, cx + rx, y0 - h, 'a-linie c0') + Z.text(cx + rx / 2, y0 - h - 5, 'r', 'a-text', 'middle');
      s += Z.linie(cx + rx + 14, y0, cx + rx + 14, y0 - h, 'a-linie c4 dick');
      return s;
    } })
  });
  def('9.13', {
    titel: 'Ein Kegel passt dreimal in den Zylinder', dauer: 16,
    texte: [[0, 'Kegel und Zylinder haben dieselbe Grundfläche und dieselbe Höhe. Der Kegel wird mit Wasser gefüllt.'],
      [0.12, 'Das Wasser wird in den Zylinder gegossen. Dann wird der Kegel wieder gefüllt und umgefüllt.'],
      [0.85, 'Nach drei Kegelfüllungen ist der Zylinder voll. Also V(Kegel) = 1/3 · G · h. Für die Pyramide gilt dasselbe: V = 1/3 · G · h.']],
    bild: function (t) {
      var y0 = 200, H = 150, R = 54, ry = 14, s = '', cx1 = 90, cx2 = 250;
      var phasen = [[0, 0.1], [0.12, 0.3], [0.32, 0.42], [0.44, 0.6], [0.62, 0.72], [0.74, 0.88]], kegel = 0, zyl = 0;
      phasen.forEach(function (p, i) { var u = weich(teil(t, p[0], p[1])); if (i % 2 === 0) { if (t >= p[0]) kegel = u; } else if (t >= p[0]) { kegel = 1 - u; zyl = (Math.floor(i / 2) + u) / 3; } });
      if (t >= 0.88) { kegel = 0; zyl = 1; }
      /* Kegel mit Spitze oben: Füllhöhe so, dass der Anteil kegel des Volumens drin ist */
      var hw = H * (1 - Math.cbrt(1 - kegel)), rw = R * (1 - hw / H);
      if (kegel > 0.001) s += Z.vieleck([[cx1 - R, y0], [cx1 - rw, y0 - hw], [cx1 + rw, y0 - hw], [cx1 + R, y0]], 'a-flaeche c1') + Z.ellipse(cx1, y0 - hw, rw, ry * rw / R, 'a-flaeche c1');
      s += Z.ellipse(cx1, y0, R, ry, 'a-linie c0') + Z.linie(cx1 - R, y0, cx1, y0 - H, 'a-linie c0') + Z.linie(cx1 + R, y0, cx1, y0 - H, 'a-linie c0');
      var hz = H * zyl;
      if (zyl > 0.001) s += Z.vieleck([[cx2 - R, y0], [cx2 - R, y0 - hz], [cx2 + R, y0 - hz], [cx2 + R, y0]], 'a-flaeche c1') + Z.ellipse(cx2, y0 - hz, R, ry, 'a-flaeche c1');
      s += Z.ellipse(cx2, y0, R, ry, 'a-linie c0') + Z.ellipse(cx2, y0 - H, R, ry, 'a-linie c0') + Z.linie(cx2 - R, y0, cx2 - R, y0 - H, 'a-linie c0') + Z.linie(cx2 + R, y0, cx2 + R, y0 - H, 'a-linie c0');
      for (var j = 1; j < 3; j++) s += Z.linie(cx2 - R - 6, y0 - H * j / 3, cx2 - R + 6, y0 - H * j / 3, 'a-linie cm');
      s += Z.text(10, 18, 'Zylinder: ' + zahl(zyl * 3, 1) + ' von 3 Kegelfüllungen', 'a-marke');
      return Z.svg(340, 226, s, 'Kegel wird in einen Zylinder umgefüllt');
    }
  });

  /* ================= Winkel, Kreis, Abbildungen (Sek I) ================= */
  def('6.15', {
    titel: 'Winkelarten', dauer: 16,
    texte: [[0, 'Ein Schenkel dreht sich gegen den Uhrzeigersinn um den Scheitelpunkt S.'],
      [0.02, 'Kleiner als 90°: spitzer Winkel.'], [0.18, 'Genau 90°: rechter Winkel.'], [0.26, 'Zwischen 90° und 180°: stumpfer Winkel.'],
      [0.43, 'Genau 180°: gestreckter Winkel. Die Schenkel bilden eine Gerade.'], [0.52, 'Zwischen 180° und 360°: überstumpfer Winkel.'], [0.9, 'Genau 360°: Vollwinkel.']],
    bild: function (t) {
      var w = folge(t, [[0.02, 20], [0.16, 90], [0.24, 90], [0.4, 180], [0.5, 180], [0.88, 360]]), S = [170, 130], L = 110, a = w * PI / 180, s = '';
      var name = w < 89.5 ? 'spitz' : w < 90.5 ? 'rechter Winkel' : w < 179.5 ? 'stumpf' : w < 180.5 ? 'gestreckt' : w < 359.5 ? 'überstumpf' : 'Vollwinkel';
      s += sektor(S[0], S[1], 38, 0, w, 'a-flaeche c2');
      if (Math.abs(w - 90) < 0.5) s += Z.rechterWinkel(S[0], S[1], 0, 16);
      s += Z.linie(S[0], S[1], S[0] + L, S[1], 'a-linie c0 dick') + Z.linie(S[0], S[1], S[0] + L * Math.cos(a), S[1] - L * Math.sin(a), 'a-linie c1 dick') + Z.kreis(S[0], S[1], 3.5, 'a-voll c0');
      s += Z.text(S[0] - 6, S[1] + 18, 'S', 'a-marke', 'end') + oben('α = ' + zahl(w, 0) + '°') + oben(name, 1, 'c2');
      return Z.svg(340, 260, s, 'Drehender Schenkel zeigt verschiedene Winkelarten');
    }
  });
  def('6.16', {
    titel: 'Radius und Durchmesser', dauer: 11,
    texte: [[0, 'Ein Zirkel wird um den Mittelpunkt M gedreht. Die Zirkelspitze bleibt immer gleich weit von M entfernt: Dieser Abstand ist der Radius r.'],
      [0.6, 'Eine Strecke durch M von Rand zu Rand ist der Durchmesser d. Er ist doppelt so lang wie der Radius: d = 2 · r.']],
    bild: function (t) {
      var M = [170, 125], r = 85, w = 360 * weich(teil(t, 0.05, 0.55)), a = w * PI / 180, s = '';
      if (w > 0.5) s += Z.bogen(M[0], M[1], r, 0, w, 'a-bogen c1 dick');
      if (t < 0.6) s += Z.linie(M[0], M[1], M[0] + r * Math.cos(a), M[1] - r * Math.sin(a), 'a-linie c2 dick') + Z.text(M[0] + r / 2 * Math.cos(a) + 8, M[1] - r / 2 * Math.sin(a) - 6, 'r', 'a-marke c2');
      else s += Z.linie(M[0] - r, M[1], M[0] + r, M[1], 'a-linie c4 dick') + Z.text(M[0] + r / 2, M[1] - 8, 'd = 2r', 'a-marke c4', 'middle') + Z.linie(M[0], M[1], M[0] + r * Math.cos(-0.9), M[1] - r * Math.sin(-0.9), 'a-linie c2 dick') + Z.text(M[0] + 30, M[1] + 42, 'r', 'a-marke c2');
      s += Z.kreis(M[0], M[1], 3.5, 'a-voll c0') + Z.text(M[0] - 8, M[1] + 16, 'M', 'a-marke', 'end');
      return Z.svg(340, 250, s, 'Kreis mit Radius und Durchmesser');
    }
  });
  def('5.11', {
    titel: 'Achsensymmetrie: Falten an der Achse', dauer: 12,
    texte: [[0, 'Links von der Symmetrieachse a ist die Hälfte einer Figur.'],
      [0.1, 'Wird das Blatt an a gefaltet, deckt die Hälfte genau die andere Seite ab.'],
      [0.6, 'Jeder Punkt und sein Bildpunkt sind gleich weit von der Achse entfernt. Ihre Verbindungsstrecke steht senkrecht auf der Achse.']],
    bild: function (t) {
      var ax = 170, c = Math.cos(PI * weich(teil(t, 0.12, 0.55))), s = '';
      var half = [[ax, 30], [ax - 50, 70], [ax - 90, 60], [ax - 70, 120], [ax - 110, 170], [ax - 40, 160], [ax - 30, 210], [ax, 190]];
      var bild = half.map(function (p) { return [ax - (ax - p[0]) * c, p[1]]; });
      s += Z.vieleck(half, 'a-flaeche c1') + Z.vieleck(bild, 'a-flaeche c2 ' + (c > 0 ? 'blass' : ''));
      s += Z.linie(ax, 12, ax, 228, 'a-linie c4 gestr dick') + Z.text(ax + 6, 24, 'a', 'a-marke c4');
      if (t > 0.6) [2, 4].forEach(function (i) { var p = half[i], q = [2 * ax - p[0], p[1]]; s += Z.linie(p[0], p[1], q[0], q[1], 'a-linie c0 gestr') + Z.kreis(p[0], p[1], 3.5, 'a-voll c0') + Z.kreis(q[0], q[1], 3.5, 'a-voll c0') + Z.rechterWinkel(ax, p[1], 0, 8); });
      return Z.svg(340, 236, s, 'Figur wird an einer Achse gespiegelt');
    }
  });
  def('6.17', {
    titel: 'Verschieben, Drehen, Spiegeln', dauer: 18,
    texte: [[0, 'Verschieben: Jeder Punkt des Dreiecks wird um denselben Pfeil verschoben.'],
      [0.34, 'Drehen: Das Dreieck dreht sich um das Drehzentrum Z, hier um 90° gegen den Uhrzeigersinn. Jeder Punkt behält seinen Abstand zu Z.'],
      [0.67, 'Spiegeln: Das Dreieck klappt an der Spiegelachse um. Bei allen drei Abbildungen bleiben Form und Größe gleich.']],
    bild: function (t) {
      var k = Z.ks({ x: [-1, 9], y: [-1, 6.5], e: 32 }), s = k.achsen(), D = [[1, 1], [3, 1], [1.5, 2.8]];
      function vk(p, kl) { return Z.vieleck(p.map(function (q) { return [k.px(q[0]), k.py(q[1])]; }), 'a-flaeche ' + kl); }
      s += vk(D, 'c1');
      if (t < 0.34) {
        var u = weich(teil(t, 0.05, 0.28)), v = [4 * u, 2 * u];
        s += vk(D.map(function (q) { return [q[0] + v[0], q[1] + v[1]]; }), 'c2') + D.map(function (q) { return u > 0.02 ? k.pfeil(q[0], q[1], q[0] + v[0], q[1] + v[1], 'a-pfeil cm') : ''; }).join('');
      } else if (t < 0.67) {
        var w = 90 * weich(teil(t, 0.38, 0.62)), Zp = [4, 3], a = w * PI / 180;
        var R = D.map(function (q) { var x = q[0] - Zp[0], y = q[1] - Zp[1]; return [Zp[0] + x * Math.cos(a) - y * Math.sin(a), Zp[1] + x * Math.sin(a) + y * Math.cos(a)]; });
        s += vk(R, 'c2') + (w > 0.5 ? Z.bogen(k.px(Zp[0]), k.py(Zp[1]), Math.sqrt(5) * k.ex, 243.43, 243.43 + w, 'a-bogen c4') + k.strecke(Zp[0], Zp[1], R[1][0], R[1][1], 'a-linie c4 gestr') + k.strecke(Zp[0], Zp[1], 3, 1, 'a-linie c4 gestr') : '') + k.punkt(Zp[0], Zp[1], 'Z', 'c4');
      } else {
        var c = Math.cos(PI * weich(teil(t, 0.7, 0.92))), ax = 4.5;
        s += k.innen(Z.linie(k.px(ax), k.py(-1), k.px(ax), k.py(7), 'a-linie c4 gestr dick')) + vk(D.map(function (q) { return [ax - (ax - q[0]) * c, q[1]]; }), 'c2');
      }
      return k.svg(s, 'Dreieck wird abgebildet');
    }
  });
  def('7.17', {
    titel: 'Stufenwinkel und Wechselwinkel an Parallelen', dauer: 15,
    texte: [[0, 'Die Geraden g und h sind parallel. Die Gerade s schneidet beide. Bei g entsteht der Winkel α.'],
      [0.12, 'Verschiebt man g entlang von s, bis sie auf h liegt, landet α genau auf β. Stufenwinkel an Parallelen sind gleich groß: α = β.'],
      [0.55, 'β und γ sind Scheitelwinkel, also gleich groß. Damit ist auch α = γ. α und γ heißen Wechselwinkel.']],
    bild: function (t) {
      var yg = 70, yh = 170, d = [0.55, -1], L = Math.sqrt(d[0] * d[0] + d[1] * d[1]), ux = d[0] / L, uy = d[1] / L, s = '';
      var w = Math.atan2(-uy, ux) * 180 / PI;            // Richtung von s nach oben (Grad, mathematisch)
      function xs(y) { return 170 + (y - 120) * (d[0] / d[1]); }
      s += Z.linie(20, yg, 330, yg, 'a-linie c0 dick') + Z.linie(20, yh, 330, yh, 'a-linie c0 dick') + Z.text(325, yg - 8, 'g', 'a-marke', 'end') + Z.text(325, yh - 8, 'h', 'a-marke', 'end');
      s += Z.linie(xs(10), 10, xs(230), 230, 'a-linie c1 dick') + Z.text(xs(20) + 8, 24, 's', 'a-marke c1');
      var u = weich(teil(t, 0.15, 0.45)), y = lerp(yg, yh, u), x = xs(y);
      s += sektor(xs(yh), yh, 30, 0, w, 'a-flaeche c3') + Z.text(xs(yh) + 36, yh - 12, 'β', 'a-marke c3');
      if (t > 0.55) s += sektor(xs(yh), yh, 30, 180, 180 + w, 'a-flaeche c4') + Z.text(xs(yh) - 38, yh + 22, 'γ', 'a-marke c4');
      s += sektor(xs(yg), yg, 30, 0, w, 'a-flaeche c2') + Z.text(xs(yg) + 36, yg - 12, 'α', 'a-marke c2');
      if (u > 0 && u < 1) s += Z.linie(20, y, 330, y, 'a-linie c2 gestr') + sektor(x, y, 30, 0, w, 'a-flaeche c2 blass');
      if (t > 0.7) s += Z.text(10, 238, 'α = β und β = γ, also α = γ', 'a-text');
      return Z.svg(340, 246, s, 'Winkel an geschnittenen Parallelen');
    }
  });
  def('7.18', {
    titel: 'Die Innenwinkel eines Dreiecks ergeben 180°', dauer: 14,
    texte: [[0, 'Ein Dreieck mit den Winkeln α, β und γ.'],
      [0.12, 'Die Winkel α und β werden abgeschnitten und an die Ecke C gelegt (gedreht um die Mitte der Seite).'],
      [0.7, 'Zusammen mit γ bilden sie einen gestreckten Winkel an der Parallelen zu AB. Also α + β + γ = 180°.']],
    bild: function (t) {
      var A = [40, 210], B = [310, 210], C = [200, 50], s = '', r = 34;
      function wi(p, q) { return Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / PI; }
      function keil(P, Q1, Q2, kl, drehM, w) {
        var a1 = wi(P, Q1), a2 = wi(P, Q2), n = 16, pk = [P];
        if (a2 < a1) a2 += 360;
        for (var i = 0; i <= n; i++) { var a = (a1 + (a2 - a1) * i / n) * PI / 180; pk.push([P[0] + r * Math.cos(a), P[1] - r * Math.sin(a)]); }
        if (drehM) pk = pk.map(function (p) { return dreh(p, drehM, w); });
        return Z.vieleck(pk, 'a-flaeche ' + kl);
      }
      s += Z.vieleck([A, B, C], 'a-flaeche cm blass');
      var u = weich(teil(t, 0.15, 0.4)), v = weich(teil(t, 0.42, 0.66)), MAC = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], MBC = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
      if (t > 0.66) s += Z.linie(40, C[1], 330, C[1], 'a-linie c0 gestr');
      s += keil(C, A, B, 'c4', null, 0) + keil(A, B, C, 'c2 blass', null, 0) + keil(B, C, A, 'c1 blass', null, 0);
      s += keil(A, B, C, 'c2', MAC, 180 * u) + keil(B, C, A, 'c1', MBC, -180 * v);
      s += Z.text(A[0] - 6, A[1] + 18, 'A', 'a-marke', 'end') + Z.text(B[0] + 6, B[1] + 18, 'B', 'a-marke') + Z.text(C[0], C[1] - 10, 'C', 'a-marke', 'middle');
      s += oben('α + β + γ = 180°', 0, t > 0.7 ? 'c4' : 'cm');
      return Z.svg(350, 236, s, 'Winkel eines Dreiecks werden an einer Ecke zusammengelegt');
    }
  });
  def(['9.1', '9.2'], {
    titel: 'Zentrische Streckung mit dem Faktor k', dauer: 14,
    texte: [[0, 'Vom Streckzentrum Z aus wird jeder Punkt auf seinem Strahl verschoben: Der Abstand zu Z wird mit k multipliziert.'],
      [0.2, 'k = 2: Das Bild ist doppelt so groß. Alle Seiten werden mit 2 multipliziert, die Winkel bleiben gleich. Original und Bild sind ähnlich.'],
      [0.5, 'k = 0,5: Das Bild wird verkleinert, alle Seiten sind halb so lang.']],
    bild: function (t) {
      var kk = folge(t, [[0.05, 1], [0.25, 2], [0.45, 2], [0.62, 0.5], [0.78, 0.5], [0.92, 1.5]]), Zp = [30, 214], D = [[100, 194], [150, 204], [110, 144]], s = '';
      var Bd = D.map(function (p) { return [Zp[0] + kk * (p[0] - Zp[0]), Zp[1] + kk * (p[1] - Zp[1])]; });
      D.forEach(function (p) { var q = [Zp[0] + 2.4 * (p[0] - Zp[0]), Zp[1] + 2.4 * (p[1] - Zp[1])]; s += Z.linie(Zp[0], Zp[1], q[0], q[1], 'a-linie cm gestr duenn'); });
      s += Z.vieleck(D, 'a-flaeche c1') + Z.vieleck(Bd, 'a-flaeche c2 blass');
      ['A', 'B', 'C'].forEach(function (n, i) { s += Z.text(D[i][0] - 4, D[i][1] + 16, n, 'a-text c1', 'end') + Z.text(Bd[i][0] + 6, Bd[i][1] - 6, n + '′', 'a-text c2'); });
      s += Z.kreis(Zp[0], Zp[1], 4, 'a-voll c0') + Z.text(Zp[0] - 4, Zp[1] + 18, 'Z', 'a-marke');
      var ab = Math.hypot(D[1][0] - D[0][0], D[1][1] - D[0][1]) / 20;
      s += oben('k = ' + zahl(kk, 2), 0, 'c2', 330, 'end') + oben('AB = ' + zahl(ab, 1) + ' cm', 1, 'c1', 330, 'end') + oben('A′B′ = ' + zahl(ab * kk, 1) + ' cm', 2, 'c2', 330, 'end');
      return Z.svg(340, 236, s, 'Dreieck wird zentrisch gestreckt');
    }
  });
  def('9.10', {
    titel: 'Warum a² + b² = c² gilt', dauer: 16,
    texte: [[0, 'Im großen Quadrat mit der Seite a + b liegen vier gleiche rechtwinklige Dreiecke. In der Mitte bleibt das Quadrat über der Hypotenuse: c².'],
      [0.18, 'Jetzt werden die Dreiecke umgelegt. Das große Quadrat und die Dreiecke bleiben gleich groß.'],
      [0.75, 'Übrig bleiben jetzt zwei Quadrate: a² und b². Also gilt a² + b² = c².']],
    bild: function (t) {
      var a = 3, b = 4.2, S = a + b, e = 27, x0 = 20, y0 = 214, s = '';
      function P(p) { return [x0 + p[0] * e, y0 - p[1] * e]; }
      var T = [[[0, 0], [b, 0], [0, a]], [[S, 0], [S, b], [b, 0]], [[S, S], [a, S], [S, b]], [[0, S], [0, a], [a, S]]];
      var ziel = [[a, 0], [a, a], [S, a], [0, S]], start = [[0, 0], [S, 0], [S, S], [0, S]], zeiten = [[0.2, 0.35], [0.33, 0.48], [0.46, 0.61], [0.6, 0.62]];
      var lage = T.map(function (d, i) { var u = weich(teil(t, zeiten[i][0], zeiten[i][1])), dx = (ziel[i][0] - start[i][0]) * u, dy = (ziel[i][1] - start[i][1]) * u; return d.map(function (p) { return [p[0] + dx, p[1] + dy]; }); });
      s += Z.vieleck([P([0, 0]), P([S, 0]), P([S, S]), P([0, S])], 'a-flaeche cm blass');
      if (t < 0.2) s += Z.vieleck([P([b, 0]), P([S, b]), P([a, S]), P([0, a])], 'a-flaeche c2') + Z.text(P([S / 2, S / 2])[0], P([S / 2, S / 2])[1] + 6, 'c²', 'a-marke c2', 'middle');
      if (t > 0.65) s += Z.vieleck([P([0, 0]), P([a, 0]), P([a, a]), P([0, a])], 'a-flaeche c3') + Z.vieleck([P([a, a]), P([S, a]), P([S, S]), P([a, S])], 'a-flaeche c4') +
        Z.text(P([a / 2, a / 2])[0], P([a / 2, a / 2])[1] + 6, 'a²', 'a-marke c3', 'middle') + Z.text(P([a + b / 2, a + b / 2])[0], P([a + b / 2, a + b / 2])[1] + 6, 'b²', 'a-marke c4', 'middle');
      lage.forEach(function (d) { s += Z.vieleck(d.map(P), 'a-flaeche c1'); });
      if (t < 0.2) s += Z.text(P([b / 2, 0])[0], y0 + 16, 'b', 'a-marke', 'middle') + Z.text(P([b + a / 2, 0])[0], y0 + 16, 'a', 'a-marke', 'middle') + Z.text(P([(b + S) / 2, b / 2])[0] - 8, P([(b + S) / 2, b / 2])[1], 'c', 'a-marke', 'end');
      s += Z.text(222, 60, 'große Fläche:', 'a-text') + Z.text(222, 80, '4 Dreiecke + c²', 'a-marke c2') + (t > 0.65 ? Z.text(222, 106, '4 Dreiecke + a² + b²', 'a-marke c3') : '') + (t > 0.75 ? Z.text(222, 140, 'a² + b² = c²', 'a-marke c4') : '');
      return Z.svg(360, 236, s, 'Beweis des Satzes des Pythagoras durch Umlegen');
    }
  });
  def('9.11', {
    titel: 'Kreisfläche: aus Sektoren wird fast ein Rechteck', dauer: 15,
    texte: [[0, 'Ein Kreis mit dem Radius r wird in 16 gleiche Stücke (Sektoren) zerschnitten.'],
      [0.15, 'Die Stücke werden abwechselnd nach oben und unten gedreht und nebeneinandergelegt.'],
      [0.72, 'Es entsteht fast ein Rechteck. Die Länge ist der halbe Umfang π · r, die Höhe ist r. Also A = π · r · r = π · r².']],
    bild: function (t) {
      var n = 16, r = 52, w = 360 / n, Lb = 2 * PI * r / n, C = [80, 74], x0 = 120, yo = 150, s = '';
      var hoehe = r * Math.cos(PI / n);
      s += t < 0.15 ? Z.kreis(C[0], C[1], r, 'a-linie c0') : '';
      for (var i = 0; i < n; i++) {
        var u = weich(teil(t, 0.15 + i * 0.025, 0.45 + i * 0.025)), m0 = (i + 0.5) * w, unten = i % 2 === 0;
        var spitzeZiel = unten ? [x0 + (i / 2) * Lb, yo] : [x0 + ((i - 1) / 2) * Lb + Lb / 2, yo + hoehe];
        var mZiel = unten ? -90 : 90, dm = ((mZiel - m0) % 360 + 540) % 360 - 180;
        var px = lerp(C[0], spitzeZiel[0], u), py = lerp(C[1], spitzeZiel[1], u), m = m0 + dm * u;
        s += sektor(px, py, r, m - w / 2, m + w / 2, 'a-flaeche ' + (i % 2 ? 'c1' : 'c2'));
      }
      if (t > 0.72) s += Z.linie(x0, yo + hoehe + 16, x0 + PI * r, yo + hoehe + 16, 'a-linie c4') + Z.text(x0 + PI * r / 2, yo + hoehe + 32, 'π · r', 'a-marke c4', 'middle') + Z.text(x0 - 8, yo + hoehe / 2 + 5, 'r', 'a-marke c4', 'end');
      if (t > 0.72) s += Z.text(170, 40, 'A = π · r · r = π · r²', 'a-marke');
      return Z.svg(350, 250, s, 'Kreissektoren werden zu einem Rechteck umgelegt');
    }
  });
})(typeof self !== 'undefined' && self.Erklaer ? self.Erklaer : require('./erklaer.js'));
