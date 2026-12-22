/* Erklär-Animationen: Daten, Wahrscheinlichkeit, Verteilungen. Braucht erklaer.js. */
(function (E) {
  'use strict';
  var def = E.def, Z = E.Z, zahl = Z.zahl, folge = Z.folge, teil = Z.teil, weich = Z.weich, lerp = Z.lerp;
  function oben(s, zeile, kl, x) { return Z.text(x || 10, 18 + 18 * (zeile || 0), s, 'a-marke ' + (kl || '')); }
  function binom(n, p) {                                   // Liste P(X = k), k = 0 … n
    var l = [], q = 1 - p, v = Math.pow(q, n);
    for (var k = 0; k <= n; k++) { l.push(v); v = q > 0 ? v * (n - k) / (k + 1) * p / q : 0; }
    if (q === 0) l[n] = 1;
    return l;
  }
  /* Histogramm in einem Koordinatensystem: farbe(k) -> Klasse */
  function saeulen(k, w, farbe) {
    var s = '';
    w.forEach(function (v, i) { if (v > 1e-4) s += Z.vieleck([[k.px(i - 0.45), k.py(0)], [k.px(i - 0.45), k.py(v)], [k.px(i + 0.45), k.py(v)], [k.px(i + 0.45), k.py(0)]], 'a-flaeche ' + (farbe ? farbe(i) : '')); });
    return k.innen(s);
  }

  /* ================= Baumdiagramme ================= */
  function baum(opt) {
    return function (t) {
      var R = [22, 150], S1 = [[140, 72], [140, 228]], S2 = [[270, 32], [270, 112], [270, 188], [270, 268]], s = '';
      var wachs = teil(t, 0, 0.16), pf = opt.pfade;
      function ast(a, b, u, kl, txt, hell) {
        var x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u);
        var q = Z.linie(a[0] + 8, a[1], x - (u > 0.99 ? 10 : 0), y, 'a-linie ' + (kl || 'cm'));
        if (u > 0.99) q += Z.text((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (b[1] < a[1] ? -6 : 16), txt, 'a-text ' + (hell ? 'c2' : ''), 'middle');
        return q;
      }
      var aktiv = -1, summe = t >= opt.summeAb;
      for (var j = 0; j < pf.length; j++) if (t >= pf[j].ab) aktiv = j;
      for (var i = 0; i < 2; i++) {
        var an = pf.some(function (p, j) { return (j === aktiv || (summe && p.zaehlt)) && p.weg[0] === i; });
        s += ast(R, S1[i], weich(wachs * 2), an ? 'c2 dick' : 'cm', opt.p1[i], an);
        if (wachs > 0.5) for (var m = 0; m < 2; m++) {
          var nr = i * 2 + m, an2 = pf.some(function (p, j) { return (j === aktiv || (summe && p.zaehlt)) && p.weg[0] === i && p.weg[1] === m; });
          s += ast(S1[i], S2[nr], weich(wachs * 2 - 1), an2 ? 'c2 dick' : 'cm', opt.p2[nr], an2);
        }
      }
      s += Z.kreis(R[0], R[1], 4, 'a-linie c0');
      S1.forEach(function (q, i) { s += Z.text(q[0], q[1] + 5, opt.namen[i], 'a-marke ' + opt.farben[i], 'middle'); });
      if (wachs > 0.99) S2.forEach(function (q, i) {
        s += Z.text(q[0], q[1] + 5, opt.namen[i % 2], 'a-marke ' + opt.farben[i % 2], 'middle');
        var p = pf.filter(function (x) { return x.weg[0] * 2 + x.weg[1] === i; })[0], j = pf.indexOf(p);
        if (p && (j <= aktiv || summe)) s += Z.text(q[0] + 16, q[1] + 5, opt.namen[p.weg[0]] + opt.namen[p.weg[1]] + ': ' + p.rechnung, 'a-text ' + ((j === aktiv && !summe) || (summe && p.zaehlt) ? 'c2' : ''));
      });
      if (summe) s += oben(opt.summe, 0, 'c2');
      return Z.svg(410, 290, s, 'Baumdiagramm');
    };
  }
  def(['S3', '10.7'], {
    titel: 'Pfadregeln am Baumdiagramm', dauer: 16,
    texte: [[0, 'Ein Glücksrad zeigt mit der Wahrscheinlichkeit 0,3 Rot (R) und mit 0,7 Blau (B). Es wird zweimal gedreht.'],
      [0.2, '1. Pfadregel (Produktregel): Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten entlang des Pfades.'],
      [0.78, '2. Pfadregel (Summenregel): Gehören mehrere Pfade zum Ereignis „genau einmal Rot“, werden ihre Wahrscheinlichkeiten addiert.']],
    bild: baum({ namen: ['R', 'B'], farben: ['c4', 'c1'], p1: ['0,3', '0,7'], p2: ['0,3', '0,7', '0,3', '0,7'], summeAb: 0.78, summe: 'P(genau einmal R) = 0,21 + 0,21 = 0,42',
      pfade: [{ weg: [0, 0], ab: 0.2, rechnung: '0,3 · 0,3 = 0,09' }, { weg: [0, 1], ab: 0.34, rechnung: '0,3 · 0,7 = 0,21', zaehlt: true },
        { weg: [1, 0], ab: 0.48, rechnung: '0,7 · 0,3 = 0,21', zaehlt: true }, { weg: [1, 1], ab: 0.62, rechnung: '0,7 · 0,7 = 0,49' }] })
  });
  def('10.8', {
    titel: 'Ziehen ohne Zurücklegen', dauer: 16,
    texte: [[0, 'In einer Urne liegen 3 rote und 2 blaue Kugeln. Es werden zwei Kugeln ohne Zurücklegen gezogen.'],
      [0.2, 'Nach dem ersten Zug liegen nur noch 4 Kugeln in der Urne. Deshalb ändern sich die Wahrscheinlichkeiten auf der zweiten Stufe. Wurde Rot gezogen, sind noch 2 rote von 4 übrig.'],
      [0.78, 'Für „beide gleich“ werden die Pfade RR und BB addiert.']],
    bild: baum({ namen: ['R', 'B'], farben: ['c4', 'c1'], p1: ['3/5', '2/5'], p2: ['2/4', '2/4', '3/4', '1/4'], summeAb: 0.78, summe: 'P(beide gleich) = 6/20 + 2/20 = 8/20 = 0,4',
      pfade: [{ weg: [0, 0], ab: 0.2, rechnung: '3/5 · 2/4 = 6/20', zaehlt: true }, { weg: [0, 1], ab: 0.34, rechnung: '3/5 · 2/4 = 6/20' },
        { weg: [1, 0], ab: 0.48, rechnung: '2/5 · 3/4 = 6/20' }, { weg: [1, 1], ab: 0.62, rechnung: '2/5 · 1/4 = 2/20', zaehlt: true }] })
  });

  /* ================= Binomialverteilung ================= */
  def('S8', {
    titel: 'Binomialverteilung: So wirkt sich p aus', dauer: 13,
    texte: [[0, 'X zählt die Treffer bei n = 10 Versuchen. Die Säule über k zeigt P(X = k).'],
      [0.15, 'Wird die Trefferwahrscheinlichkeit p größer, wandert die Verteilung nach rechts. Die höchste Säule liegt bei μ = n · p oder daneben.'],
      [0.7, 'Bei p = 0,5 ist die Verteilung symmetrisch. Alle Säulen zusammen ergeben immer 1.']],
    bild: function (t) {
      var p = folge(t, [[0.1, 0.2], [0.4, 0.8], [0.7, 0.5]]), n = 10, w = binom(n, p), k = Z.ks({ links: 16, x: [-0.8, 10.8], y: [0, 0.42], ex: 30, ey: 520, schritt: 1, schrittY: 0.1, gitter: 1, gitterY: 0.1, xName: 'k', yName: '', oben: 20 });
      var s = k.achsen() + saeulen(k, w) + k.innen(Z.linie(k.px(n * p), k.py(0), k.px(n * p), k.py(0.42), 'a-linie c2 gestr'));
      s += k.text(n * p, 0.395, 'μ = ' + zahl(n * p, 1), 'a-text c2', 'middle') + oben('n = 10   p = ' + zahl(p, 2));
      return k.svg(s, 'Histogramm einer Binomialverteilung');
    }
  });
  def('S9', {
    titel: 'Kumulierte Wahrscheinlichkeit P(X ≤ k)', dauer: 13,
    texte: [[0, 'n = 20, p = 0,4. P(X ≤ k) ist die Summe aller Säulen von 0 bis k.'],
      [0.1, 'Die Säulen werden nacheinander dazugezählt. Die Summe wächst und nähert sich 1.'],
      [0.85, 'Gegenwahrscheinlichkeit: P(X ≥ 9) = 1 − P(X ≤ 8).']],
    bild: function (t) {
      var n = 20, w = binom(n, 0.4), g = Math.min(n, Math.floor(lerp(-1, 13, teil(t, 0.08, 0.8)))), sum = 0;
      if (t >= 0.85) g = 8;
      for (var i = 0; i <= g; i++) sum += w[i];
      var k = Z.ks({ links: 16, x: [-0.8, 20.8], y: [0, 0.22], ex: 16, ey: 900, schritt: 2, schrittY: 0.05, gitter: 1, gitterY: 0.05, xName: 'k', yName: '', oben: 38 });
      var s = k.achsen() + saeulen(k, w, function (j) { return j <= g ? 'c2' : t >= 0.85 ? 'c1' : 'cm blass'; });
      s += oben(g < 0 ? 'P(X ≤ k)' : 'P(X ≤ ' + g + ') = ' + zahl(sum, 4), 0, 'c2');
      if (t >= 0.85) s += oben('P(X ≥ 9) = 1 − ' + zahl(sum, 4) + ' = ' + zahl(1 - sum, 4), 1, 'c1');
      return k.svg(s, 'Kumulierte Binomialverteilung');
    }
  });
  def('S10', {
    titel: 'Mit wachsendem n wird die Verteilung breiter', dauer: 13,
    texte: [[0, 'p = 0,3. Für n = 10 liegt die Verteilung eng um μ = 3. Der Streifen zeigt μ − σ bis μ + σ.'],
      [0.15, 'Wird n größer, wandert μ = n · p nach rechts. σ = √(n · p · (1 − p)) wächst auch, aber langsamer: Die Verteilung wird breiter und flacher.']],
    bild: function (t) {
      var n = Math.round(folge(t, [[0.12, 10], [0.9, 80]])), p = 0.3, w = binom(n, p), mu = n * p, sg = Math.sqrt(n * p * (1 - p));
      var k = Z.ks({ links: 16, x: [-1, 41], y: [0, 0.3], ex: 8.4, ey: 700, schritt: 5, schrittY: 0.1, gitter: 5, gitterY: 0.05, xName: 'k', yName: '', oben: 20 });
      var s = k.innen(Z.vieleck([[k.px(mu - sg), k.py(0)], [k.px(mu - sg), k.py(0.3)], [k.px(mu + sg), k.py(0.3)], [k.px(mu + sg), k.py(0)]], 'a-flaeche c2 blass')) + k.achsen() + saeulen(k, w);
      s += oben('n = ' + n + '   μ = ' + zahl(mu, 1) + '   σ ≈ ' + zahl(sg, 2), 0, 'c2');
      return k.svg(s, 'Binomialverteilungen mit wachsendem n');
    }
  });
  def('K8', {
    titel: 'Die σ-Regeln am Histogramm', dauer: 14,
    texte: [[0, 'n = 100, p = 0,3: μ = 30 und σ ≈ 4,58. Um μ herum wird ein Intervall gelegt.'],
      [0.12, 'μ ± 1,64σ, also etwa [22,5; 37,5]: Die Säulen darin ergeben zusammen etwa 90 %.'],
      [0.42, 'μ ± 1,96σ: etwa 95 %.'],
      [0.7, 'μ ± 2,58σ: etwa 99 %. Je sicherer die Aussage sein soll, desto breiter wird das Prognoseintervall.']],
    bild: function (t) {
      var n = 100, p = 0.3, w = binom(n, p), mu = 30, sg = Math.sqrt(21), c = t < 0.12 ? 0 : t < 0.42 ? 1.64 : t < 0.7 ? 1.96 : 2.58;
      var a = Math.ceil(mu - c * sg), b = Math.floor(mu + c * sg), sum = 0;
      for (var i = a; i <= b; i++) sum += w[i];
      var k = Z.ks({ links: 16, x: [12, 48], y: [0, 0.1], ex: 9.4, ey: 2400, schritt: 5, schrittY: 0.02, gitter: 5, gitterY: 0.02, xName: 'k', yName: '', oben: 56 });
      var s = k.achsen() + saeulen(k, w, function (j) { return c && j >= a && j <= b ? 'c2' : 'cm blass'; });
      if (c) s += k.innen(Z.linie(k.px(mu - c * sg), k.py(0), k.px(mu - c * sg), k.py(0.095), 'a-linie c2 gestr') + Z.linie(k.px(mu + c * sg), k.py(0), k.px(mu + c * sg), k.py(0.095), 'a-linie c2 gestr'));
      s += oben('μ = 30   σ ≈ 4,58');
      if (c) s += oben('μ ± ' + zahl(c, 2) + 'σ: [' + zahl(mu - c * sg, 1) + '; ' + zahl(mu + c * sg, 1) + ']', 1, 'c2') + oben('P(' + a + ' ≤ X ≤ ' + b + ') ≈ ' + zahl(sum, 3), 2, 'c2');
      return k.svg(s, 'Prognoseintervall im Histogramm');
    }
  });
  def('K9', {
    titel: 'Wie oft trifft ein Konfidenzintervall das wahre p?', dauer: 16,
    texte: [[0, 'Das wahre p = 0,4 ist hier bekannt (senkrechte Linie). Es werden nacheinander 20 Stichproben mit je n = 100 gezogen.'],
      [0.08, 'Aus jeder Stichprobe wird h berechnet und das 95-%-Konfidenzintervall h ± 1,96 · √(h(1 − h)/n) gezeichnet.'],
      [0.6, 'Die meisten Intervalle enthalten p (blau). Manche verfehlen es (rot). Auf lange Sicht enthalten etwa 95 % der Intervalle das wahre p.']],
    bild: function (t) {
      var rnd = Z.zufall(7), N = 20, n = 100, p = 0.4, liste = [];
      for (var i = 0; i < N; i++) { var tr = 0; for (var j = 0; j < n; j++) if (rnd() < p) tr++; liste.push(tr / n); }
      liste[13] = 0.29;                                                        // ein Ausreißer, damit ein Fehltreffer sicher dabei ist
      var g = Math.floor(lerp(0, N, teil(t, 0.06, 0.62)) + 1e-9), k = Z.ks({ links: 16, x: [0.2, 0.6], y: [0, N + 1], ex: 760, ey: 11, schritt: 0.1, gitter: 0.05, ohneY: true, xName: 'p', oben: 20, ohneGitter: false, gitterY: 100 });
      var s = k.achsen() + k.innen(Z.linie(k.px(p), k.py(0), k.px(p), k.py(N + 1), 'a-linie c0 dick')), drin = 0;
      for (i = 0; i < g; i++) {
        var h = liste[i], e = 1.96 * Math.sqrt(h * (1 - h) / n), ok = h - e <= p && p <= h + e; if (ok) drin++;
        s += k.strecke(h - e, N - i, h + e, N - i, 'a-linie dick ' + (ok ? 'c1' : 'c4')) + '<circle class="g-punkt ' + (ok ? 'c1' : 'c4') + '" cx="' + Z.r(k.px(h)) + '" cy="' + Z.r(k.py(N - i)) + '" r="3"/>';
      }
      s += oben(g + ' Intervalle, ' + drin + ' enthalten p = 0,4', 0, 'c1');
      return k.svg(s, 'Konfidenzintervalle aus 20 Stichproben');
    }
  });
  function phi(x, m, s) { return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); }
  def('K10', {
    titel: 'Die Gaußsche Glockenkurve', dauer: 16,
    texte: [[0, 'Für großes n sieht das Histogramm einer Binomialverteilung (hier n = 50, p = 0,5) wie eine Glocke aus. Die Glockenkurve φ mit μ = 25 und σ ≈ 3,54 passt genau darauf.'],
      [0.3, 'Bei einer Normalverteilung gibt μ die Lage des Hochpunkts an. Ändert sich μ, wird die Kurve verschoben.'],
      [0.55, 'σ gibt die Breite an: Kleines σ heißt schmal und hoch, großes σ breit und flach. Die Fläche unter der Kurve ist immer 1.'],
      [0.8, 'Zwischen μ − σ und μ + σ liegen immer etwa 68,3 % der Fläche. Die Wendepunkte liegen genau bei μ ± σ.']],
    bild: function (t) {
      var mu = folge(t, [[0.32, 25], [0.42, 30], [0.5, 22], [0.55, 25]]), sg = folge(t, [[0.57, Math.sqrt(12.5)], [0.66, 2], [0.75, 6], [0.8, 4]]);
      var k = Z.ks({ links: 16, x: [5, 45], y: [0, 0.2], ex: 8.6, ey: 1100, schritt: 5, schrittY: 0.05, gitter: 5, gitterY: 0.05, xName: 'x', yName: '', oben: 38 }), s = k.achsen();
      if (t < 0.3) s += saeulen(k, binom(50, 0.5).map(function (v) { return v * (1 - weich(teil(t, 0.2, 0.3))); }), function () { return 'cm'; });
      if (t >= 0.8) s += k.flaeche(function (x) { return phi(x, mu, sg); }, null, mu - sg, mu + sg, 'c2');
      s += k.kurve(function (x) { return phi(x, mu, sg); }, 'dick', 5, 45, 220);
      if (t >= 0.8) s += k.punkt(mu - sg, phi(mu - sg, mu, sg), '', 'c2') + k.punkt(mu + sg, phi(mu + sg, mu, sg), '', 'c2') + oben('P(μ − σ ≤ X ≤ μ + σ) ≈ 0,683', 1, 'c2');
      s += oben('μ = ' + zahl(mu, 1) + '   σ = ' + zahl(sg, 2));
      return k.svg(s, 'Glockenkurve der Normalverteilung');
    }
  });

  /* ================= Sek I: Daten und Häufigkeiten ================= */
  def(['7.13', '7.14'], {
    titel: 'Relative Häufigkeit auf lange Sicht', dauer: 15,
    texte: [[0, 'Ein Würfel wird immer wieder geworfen. Gezählt wird, wie oft eine Sechs fällt (absolute Häufigkeit).'],
      [0.1, 'Relative Häufigkeit = Anzahl der Sechsen : Anzahl der Würfe. Am Anfang schwankt sie stark.'],
      [0.55, 'Bei vielen Würfen pendelt sie sich bei der Wahrscheinlichkeit 1/6 ≈ 0,167 ein (gestrichelte Linie). Das heißt Gesetz der großen Zahlen.']],
    bild: function (t) {
      var rnd = Z.zufall(42), N = 600, wurf = [], sechs = 0, pfad = '', g = Math.max(1, Math.round(N * Math.pow(teil(t, 0.03, 0.92), 1.6)));
      var k = Z.ks({ links: 16, x: [0, 600], y: [0, 0.5], ex: 0.53, ey: 420, schritt: 100, schrittY: 0.1, gitter: 100, gitterY: 0.1, xName: 'n', yName: '', oben: 38 });
      for (var i = 1; i <= g; i++) { if (rnd() < 1 / 6) sechs++; pfad += (i > 1 ? 'L' : 'M') + Z.r(k.px(i)) + ' ' + Z.r(k.py(sechs / i)); }
      var s = k.achsen() + k.innen(Z.linie(k.px(0), k.py(1 / 6), k.px(600), k.py(1 / 6), 'a-linie c2 gestr')) + k.innen(Z.pfad(pfad, 'g-kurve'));
      s += k.punkt(g, sechs / g, '', 'c1') + oben(g + ' Würfe, ' + sechs + ' Sechsen') + oben('relative Häufigkeit: ' + sechs + ' : ' + g + ' ≈ ' + zahl(sechs / g, 3), 1, 'c1');
      return k.svg(s, 'Relative Häufigkeit der Sechs');
    }
  });
  def('6.18', {
    titel: 'Der Mittelwert gleicht aus', dauer: 11,
    texte: [[0, 'Fünf Kinder haben 2, 7, 4, 8 und 4 Murmeln. Zusammen sind das 25.'],
      [0.2, 'Jetzt wird gerecht verteilt: Wer mehr hat, gibt ab. Wer weniger hat, bekommt dazu.'],
      [0.7, 'Am Ende hat jeder gleich viel: 25 : 5 = 5. Das ist der Mittelwert (arithmetisches Mittel).']],
    bild: function (t) {
      var w = [2, 7, 4, 8, 4], u = weich(teil(t, 0.22, 0.68)), k = Z.ks({ links: 16, x: [0, 5.6], y: [0, 9], ex: 56, ey: 26, ohneZahlen: false, schritt: 100, xName: '', yName: 'Anzahl' }), s = k.achsen();
      w.forEach(function (v, i) {
        var h = lerp(v, 5, u), x = i + 0.6;
        s += k.innen(Z.vieleck([[k.px(x - 0.35), k.py(0)], [k.px(x - 0.35), k.py(h)], [k.px(x + 0.35), k.py(h)], [k.px(x + 0.35), k.py(0)]], 'a-flaeche ' + (v > 5 ? 'c2' : v < 5 ? 'c3' : '')));
        s += k.text(x, h + 0.3, zahl(h, 1), 'a-text', 'middle');
      });
      if (t > 0.2) s += k.innen(Z.linie(k.px(0), k.py(5), k.px(5.6), k.py(5), 'a-linie c4 gestr'));
      s += Z.text(k.B - 10, 18, 'Summe 25', 'a-marke', 'end') + (t > 0.7 ? Z.text(k.B - 10, 38, 'Mittelwert 5', 'a-marke c4', 'end') : '');
      return k.svg(s, 'Säulen werden ausgeglichen');
    }
  });
  def('8.9', {
    titel: 'Vom Datensatz zum Boxplot', dauer: 16,
    texte: [[0, 'Elf Schüler haben ihre Weite beim Weitsprung notiert (in dm).'],
      [0.12, 'Zuerst werden die Werte der Größe nach sortiert.'],
      [0.35, 'Der Median ist der mittlere Wert (der 6. von 11). Er teilt die Daten in eine untere und eine obere Hälfte.'],
      [0.5, 'Das untere Quartil q₁ ist der Median der unteren Hälfte, das obere Quartil q₃ der Median der oberen Hälfte.'],
      [0.68, 'Der Kasten reicht von q₁ bis q₃, die Antennen bis zum Minimum und Maximum. Im Kasten liegt etwa die Hälfte der Daten.']],
    bild: function (t) {
      var roh = [31, 24, 38, 27, 35, 29, 41, 22, 33, 30, 26], sort = roh.slice().sort(function (a, b) { return a - b; });
      var k = Z.ks({ links: 16, x: [20, 43], y: [-2.5, 3.2], ex: 14.4, ey: 30, schritt: 5, gitter: 1, ohneY: true, ohneGitter: true, xName: 'dm' }), s = k.achsen(), u = weich(teil(t, 0.12, 0.32));
      var x0 = 21;
      roh.forEach(function (v, i) {
        var j = sort.indexOf(v), xa = x0 + i * 2, xb = x0 + j * 2, X = k.px(lerp(xa, xb, u)), Y = k.py(2.3);
        var rolle = j === 5 && t > 0.35 ? 'c2' : (j === 2 || j === 8) && t > 0.5 ? 'c4' : (j === 0 || j === 10) && t > 0.68 ? 'c1' : '';
        s += Z.kreis(X, Y, 12, 'a-flaeche ' + rolle) + Z.text(X, Y + 4.5, v, 'a-text', 'middle');
        if (t > 0.35 && rolle) s += Z.linie(X, Y + 13, k.px(v), k.py(0.05), 'a-linie gestr duenn ' + rolle) + k.punkt(v, 0, '', rolle);
      });
      if (t > 0.35) s += k.text(30, -0.9, 'Median 30', 'a-text c2', 'middle');
      if (t > 0.5) s += k.text(26, -1.6, 'q₁ = 26', 'a-text c4', 'middle') + k.text(35, -1.6, 'q₃ = 35', 'a-text c4', 'middle');
      if (t > 0.68) {
        var v = weich(teil(t, 0.68, 0.8)), y1 = k.py(-0.25), y2 = k.py(-1.1) + 0;
        y1 = k.py(0.9); y2 = k.py(-0.1);
        s += Z.vieleck([[k.px(26), y1], [k.px(lerp(26, 35, v)), y1], [k.px(lerp(26, 35, v)), y2], [k.px(26), y2]], 'a-flaeche c4') + Z.linie(k.px(30), y1, k.px(30), y2, 'a-linie c2 dick');
        s += Z.linie(k.px(lerp(26, 22, v)), k.py(0.4), k.px(26), k.py(0.4), 'a-linie c1 dick') + Z.linie(k.px(35), k.py(0.4), k.px(lerp(35, 41, v)), k.py(0.4), 'a-linie c1 dick');
      }
      return k.svg(s, 'Werte werden sortiert und als Boxplot gezeichnet');
    }
  });
  def('7.9', {
    titel: 'Prozent heißt „von Hundert“', dauer: 11,
    texte: [[0, 'Das große Quadrat besteht aus 100 kleinen Kästchen. Ein Kästchen ist 1 % des Ganzen.'],
      [0.15, '25 Kästchen sind 25 von 100, also 25 % = 25/100 = 1/4.'],
      [0.5, '60 % sind 60 von 100 Kästchen, also 60/100 = 3/5 = 0,6.'],
      [0.8, 'Alle 100 Kästchen sind 100 %, das Ganze.']],
    bild: function (t) {
      var p = Math.round(folge(t, [[0.12, 0], [0.32, 25], [0.48, 25], [0.68, 60], [0.82, 60], [0.95, 100]])), s = '', a = 22, x0 = 14, y0 = 14;
      for (var i = 0; i < 100; i++) { var r = Math.floor(i / 10), c = i % 10; s += '<rect class="a-flaeche ' + (i < p ? 'c2' : 'cm blass') + '" x="' + (x0 + c * a) + '" y="' + (y0 + r * a) + '" width="' + (a - 3) + '" height="' + (a - 3) + '" rx="2"/>'; }
      s += Z.text(260, 60, p + ' %', 'a-marke c2') + Z.text(260, 84, p + ' von 100', 'a-text') + Z.text(260, 106, '= ' + zahl(p / 100, 2), 'a-text');
      return Z.svg(350, 250, s, 'Hunderterfeld');
    }
  });
})(typeof self !== 'undefined' && self.Erklaer ? self.Erklaer : require('./erklaer.js'));
