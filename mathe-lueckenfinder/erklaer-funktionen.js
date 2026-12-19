/* Erklär-Animationen: Funktionen, Ableitung, Integral (Oberstufe und passende Sek-I-Themen). Braucht erklaer.js. */
(function (E) {
  'use strict';
  var def = E.def, Z = E.Z, zahl = Z.zahl, folge = Z.folge, teil = Z.teil, weich = Z.weich, lerp = Z.lerp, klemm = Z.klemm;
  function abl(f) { return function (x) { return (f(x + 1e-4) - f(x - 1e-4)) / 2e-4; }; }
  var HOCH = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', '-1': '⁻¹', '-2': '⁻²' };
  /* Term als Text: lin(2, 1) -> 2x + 1 */
  function lin(m, b, v) {
    v = v || 'x';
    var s = Math.abs(m) < 0.005 ? '' : (Math.abs(m - 1) < 0.005 ? '' : Math.abs(m + 1) < 0.005 ? '−' : zahl(m)) + v;
    if (Math.abs(b) >= 0.005 || !s) s += s ? Z.vz(b) : zahl(b);
    return s;
  }
  function oben(k, s, zeile, kl) { return Z.text(10, 18 + 18 * (zeile || 0), s, 'a-marke ' + (kl || '')); }

  /* ================= Lineare und quadratische Funktionen ================= */
  def(['G8', '9.4'], {
    titel: 'Steigung und y-Achsenabschnitt', dauer: 14,
    texte: [[0, 'Die Gerade f(x) = m·x + b schneidet die y-Achse bei b. Das Steigungsdreieck zeigt: Gehst du 1 nach rechts, geht es um m nach oben.'],
      [0.3, 'Jetzt ändert sich m. Je größer m ist, desto steiler steigt die Gerade. Bei m = 0 ist sie waagerecht, bei negativem m fällt sie.'],
      [0.72, 'Jetzt ändert sich b. Die Gerade wird nach oben oder unten verschoben. Die Steigung bleibt gleich.']],
    bild: function (t) {
      var m = folge(t, [[0.3, 2], [0.42, 0.5], [0.52, 0], [0.64, -1], [0.72, 0.5]]), b = folge(t, [[0.74, 1], [0.84, 3], [0.94, -2], [1, -2]]);
      var k = Z.ks({ oben: 40, x: [-4, 4], y: [-4, 5] }), f = function (x) { return m * x + b; };
      var s = k.achsen() + k.kurve(f);
      s += k.innen(Z.vieleck([[k.px(1), k.py(f(1))], [k.px(2), k.py(f(1))], [k.px(2), k.py(f(2))]], 'a-flaeche c2'));
      s += k.text(1.5, f(1) - (m >= 0 ? 0.45 : -0.3) , '1', 'a-text c2', 'middle');
      if (Math.abs(m) > 0.08) s += k.text(2.12, (f(1) + f(2)) / 2 - 0.15, 'm = ' + zahl(m, 1), 'a-text c2');
      s += k.punkt(0, b, 'b', 'c1', 'l');
      s += oben(k, 'f(x) = ' + lin(m, b));
      return k.svg(s, 'Gerade mit Steigungsdreieck');
    }
  });

  def(['G9', '10.1'], {
    titel: 'Von der Normalparabel zur Scheitelpunktform', dauer: 15,
    texte: [[0, 'Die Normalparabel y = x² hat ihren Scheitelpunkt im Ursprung.'],
      [0.1, 'f(x) = (x − d)²: Die Parabel wird um d in x-Richtung verschoben. Achtung: Bei (x − 2)² geht es nach rechts.'],
      [0.38, 'f(x) = (x − d)² + e: Mit e wird die Parabel nach oben oder unten verschoben. Der Scheitelpunkt ist S(d | e).'],
      [0.62, 'f(x) = a(x − d)² + e: Bei a > 1 wird die Parabel enger (gestreckt), bei 0 < a < 1 weiter (gestaucht). Bei negativem a ist sie nach unten geöffnet.']],
    bild: function (t) {
      var d = folge(t, [[0.12, 0], [0.3, 2]]), e = folge(t, [[0.4, 0], [0.55, -3], [0.88, -3], [0.97, 3]]), a = folge(t, [[0.64, 1], [0.72, 2], [0.8, 0.5], [0.88, 0.5], [0.97, -1]]);
      var k = Z.ks({ oben: 40, x: [-3, 5], y: [-5, 5] }), f = function (x) { return a * (x - d) * (x - d) + e; };
      var s = k.achsen() + k.kurve(function (x) { return x * x; }, 'cm gestr duenn') + k.kurve(f);
      s += k.punkt(d, e, 'S(' + zahl(d, 1) + ' | ' + zahl(e, 1) + ')', 'c2', a < 0 ? 'u' : 'r');
      var term = (Math.abs(a - 1) < 0.01 ? '' : Math.abs(a + 1) < 0.01 ? '−' : zahl(a, 1)) + (Math.abs(d) < 0.01 ? 'x²' : '(x' + Z.vz(-d, 1) + ')²') + (Math.abs(e) < 0.01 ? '' : Z.vz(e, 1));
      s += oben(k, 'f(x) = ' + term);
      return k.svg(s, 'Parabel wird verschoben und gestreckt');
    }
  });

  def(['10.2'], {
    titel: 'Wie viele Lösungen hat x² + px + q = 0?', dauer: 12,
    texte: [[0, 'Die Lösungen von x² + px + q = 0 sind die Nullstellen der Parabel y = x² + px + q. Hier ist p = −2.'],
      [0.15, 'Schneidet die Parabel die x-Achse zweimal, gibt es zwei Lösungen. Unter der Wurzel der p-q-Formel steht dann eine positive Zahl.'],
      [0.5, 'Berührt der Scheitelpunkt die x-Achse, gibt es genau eine Lösung. Unter der Wurzel steht 0.'],
      [0.7, 'Liegt die Parabel ganz über der x-Achse, gibt es keine Lösung. Unter der Wurzel steht eine negative Zahl.']],
    bild: function (t) {
      var q = folge(t, [[0.1, -3], [0.4, -1.5], [0.55, 1], [0.62, 1], [0.85, 2.5]]), p = -2;
      var k = Z.ks({ oben: 58, x: [-3, 5], y: [-5, 5] }), f = function (x) { return x * x + p * x + q; }, D = p * p / 4 - q;
      var s = k.achsen() + k.kurve(f);
      if (D > 0.004) { var w = Math.sqrt(D); s += k.punkt(1 - w, 0, 'x₁', 'c2', 'l') + k.punkt(1 + w, 0, 'x₂', 'c2'); }
      else if (D > -0.004) s += k.punkt(1, 0, 'x₁', 'c2');
      s += oben(k, 'x² − 2x' + Z.vz(q, 1) + ' = 0') + oben(k, '(p/2)² − q = ' + zahl(D, 2), 1, D > 0.004 ? 'c3' : D > -0.004 ? 'c2' : 'c4');
      s += oben(k, D > 0.004 ? '2 Lösungen' : D > -0.004 ? '1 Lösung' : 'keine Lösung', 2);
      return k.svg(s, 'Parabel mit Nullstellen');
    }
  });

  /* ================= Sinus, Kosinus, Tangens im rechtwinkligen Dreieck ================= */
  def(['G10', '10.3'], {
    titel: 'Seitenverhältnisse im rechtwinkligen Dreieck', dauer: 12,
    texte: [[0, 'Die Hypotenuse liegt gegenüber dem rechten Winkel und ist die längste Seite. Hier ist sie immer 5 cm lang.'],
      [0.15, 'Die Gegenkathete liegt dem Winkel α gegenüber, die Ankathete liegt an α an. Wird α größer, wächst die Gegenkathete und die Ankathete schrumpft.'],
      [0.55, 'Die Verhältnisse hängen nur vom Winkel ab: sin α = Gegenkathete : Hypotenuse, cos α = Ankathete : Hypotenuse, tan α = Gegenkathete : Ankathete.']],
    bild: function (t) {
      var a = folge(t, [[0.15, 30], [0.5, 65], [0.75, 15], [0.95, 45]]), w = a * Math.PI / 180, h = 5, e = 42;
      var ak = h * Math.cos(w), gk = h * Math.sin(w), x0 = 24, y0 = 300;
      var A = [x0, y0], C = [x0 + ak * e, y0], B = [x0 + ak * e, y0 - gk * e], s = '';
      s += Z.vieleck([A, C, B], 'a-flaeche blass');
      s += Z.linie(A[0], A[1], C[0], C[1], 'a-linie c1 dick') + Z.linie(C[0], C[1], B[0], B[1], 'a-linie c2 dick') + Z.linie(A[0], A[1], B[0], B[1], 'a-linie c0 dick');
      s += Z.rechterWinkel(C[0], C[1], 90, 11, 'a-rw') + Z.bogen(A[0], A[1], 34, 0, a, 'a-bogen c4') + Z.text(A[0] + 40 * Math.cos(w / 2) + 2, A[1] - 40 * Math.sin(w / 2) + 5, 'α', 'a-text c4');
      s += Z.text((A[0] + C[0]) / 2, y0 + 18, 'Ankathete ' + zahl(ak, 2), 'a-text c1', 'middle');
      s += Z.text(C[0] + 6, (C[1] + B[1]) / 2, 'Gegenkathete ' + zahl(gk, 2), 'a-text c2');
      var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
      s += '<text class="a-text" text-anchor="middle" transform="translate(' + Z.r(mx - 8 * Math.sin(w)) + ' ' + Z.r(my - 8 * Math.cos(w)) + ') rotate(' + Z.r(-a) + ')">Hypotenuse 5</text>';
      s += Z.text(10, 18, 'α = ' + zahl(a, 0) + '°', 'a-marke');
      s += Z.text(10, 38, 'sin α = ' + zahl(gk, 2) + ' : 5 = ' + zahl(Math.sin(w), 2), 'a-marke c2');
      s += Z.text(10, 58, 'cos α = ' + zahl(ak, 2) + ' : 5 = ' + zahl(Math.cos(w), 2), 'a-marke c1');
      s += Z.text(10, 78, 'tan α = ' + zahl(gk, 2) + ' : ' + zahl(ak, 2) + ' = ' + zahl(Math.tan(w), 2), 'a-marke');
      return Z.svg(370, 324, s, 'Rechtwinkliges Dreieck mit veränderlichem Winkel');
    }
  });

  /* ================= Funktionsklassen ================= */
  def('A1.1', {
    titel: 'Potenzfunktionen f(x) = xⁿ', dauer: 14,
    texte: [[0, 'n = 1 ist eine Gerade. Alle Graphen gehen durch den Punkt (1 | 1).'],
      [0.12, 'Gerade Hochzahl (n = 2, 4): Der Graph ist achsensymmetrisch zur y-Achse und geht durch (−1 | 1). Beide Äste zeigen nach oben.'],
      [0.24, 'Ungerade Hochzahl (n = 3, 5): Der Graph ist punktsymmetrisch zum Ursprung und geht durch (−1 | −1). Links unten, rechts oben.'],
      [0.62, 'Negative Hochzahl: x⁻¹ = 1/x und x⁻² = 1/x². Bei x = 0 ist die Funktion nicht definiert. Für große x nähert sich der Graph der x-Achse.']],
    bild: function (t) {
      var stand = [[0, 1], [0.1, 1], [0.18, 2], [0.28, 3], [0.38, 4], [0.48, 5], [0.58, 5]], n;
      var k = Z.ks({ oben: 40, x: [-3, 3], y: [-3, 3], e: 46 }), f;
      if (t < 0.6) {
        n = folge(t, stand); var lo = Math.floor(n + 1e-9), u = n - lo;
        f = function (x) { return (1 - u) * Math.pow(x, lo) + u * Math.pow(x, lo + 1); };
      } else {
        var v = folge(t, [[0.66, 0], [0.82, 1]]);
        n = v < 0.5 ? -1 : -2;
        f = function (x) { return (1 - v) / x + v / (x * x); };
      }
      var s = k.achsen() + k.innen(Z.pfad(k.pfadF(f, -3, -0.001, 160) + k.pfadF(f, 0.001, 3, 160), 'g-kurve'));
      var ganz = Math.abs(n - Math.round(n)) < 0.02 || t >= 0.6, nn = Math.round(n);
      s += k.punkt(1, 1, '(1 | 1)', 'c2');
      if (ganz) s += k.punkt(-1, nn % 2 === 0 ? 1 : -1, '(−1 | ' + (nn % 2 === 0 ? '1' : '−1') + ')', 'c2', 'l');
      s += oben(k, ganz ? 'f(x) = x' + (HOCH[nn] || (nn === 1 ? '' : nn)) : 'f(x) = x^…');
      if (ganz) s += oben(k, nn > 0 ? (nn % 2 === 0 ? 'gerade Hochzahl' : 'ungerade Hochzahl') : 'negative Hochzahl', 1, 'c2');
      return k.svg(s, 'Graphen von Potenzfunktionen');
    }
  });

  def('A1.3', {
    titel: 'Für große x zählt nur der Summand mit der höchsten Potenz', dauer: 12,
    texte: [[0, 'f(x) = x³ − 4x² + 2 (blau) und g(x) = x³ (orange) sehen in der Nähe des Ursprungs ganz verschieden aus.'],
      [0.2, 'Jetzt wird herausgezoomt. Achte auf die Zahlen an den Achsen.'],
      [0.6, 'Von weitem liegen die Graphen fast aufeinander: Für x → ±∞ verhält sich f wie x³. Also f(x) → +∞ für x → +∞ und f(x) → −∞ für x → −∞.']],
    bild: function (t) {
      var z = Math.pow(40, weich(teil(t, 0.2, 0.85))), X = 5 * z, Y = 12 * z * z * z / (z > 1 ? z * z / 1 : 1);
      Y = 12 * Math.pow(z, 2.6);
      var sx = Math.pow(10, Math.floor(Math.log10(X / 1.5))), sy = Math.pow(10, Math.floor(Math.log10(Y / 1.5)));
      var k = Z.ks({ oben: 40, x: [-X, X], y: [-Y, Y], ex: 30 / z, ey: 120 / Y, schritt: sx * (X / sx > 8 ? 5 : X / sx > 4 ? 2 : 1), schrittY: sy * (Y / sy > 8 ? 5 : Y / sy > 4 ? 2 : 1), ohneGitter: true });
      var f = function (x) { return x * x * x - 4 * x * x + 2; }, g = function (x) { return x * x * x; };
      var s = k.achsen() + k.kurve(g, 'c2', -X, X, 300) + k.kurve(f, '', -X, X, 300);
      return k.svg(s, 'Herauszoomen: zwei Graphen nähern sich an');
    }
  });

  def('A1.4', {
    titel: 'Symmetrie zur y-Achse und zum Ursprung', dauer: 14,
    texte: [[0, 'f(x) = x⁴ − 3x²: Zu jedem Punkt P(x | f(x)) gehört der Spiegelpunkt P′(−x | f(x)) auf der anderen Seite der y-Achse. Es gilt f(−x) = f(x): achsensymmetrisch zur y-Achse.'],
      [0.5, 'g(x) = x³ − 3x: Hier liegt der Partner gegenüber dem Ursprung: P′(−x | −g(x)). Es gilt g(−x) = −g(x): punktsymmetrisch zum Ursprung.']],
    bild: function (t) {
      var zwei = t >= 0.5, u = zwei ? teil(t, 0.52, 0.98) : teil(t, 0.02, 0.48), x = 0.3 + 1.6 * Math.sin(u * Math.PI);
      var f = zwei ? function (v) { return v * v * v - 3 * v; } : function (v) { return v * v * v * v - 3 * v * v; };
      var k = Z.ks({ oben: 40, x: [-3, 3], y: [-3, 3], e: 46 }), y = f(x), s = k.achsen() + k.kurve(f);
      if (zwei) s += k.strecke(x, y, -x, -y, 'g-strecke gestr') + k.punkt(0, 0, '', 'c2');
      else s += k.strecke(x, y, -x, y, 'g-strecke gestr');
      s += k.punkt(x, y, 'P', 'c1') + k.punkt(-x, zwei ? -y : y, 'P′', 'c2', 'l');
      s += oben(k, zwei ? 'g(−' + zahl(x, 1) + ') = ' + zahl(-y, 2) : 'f(−' + zahl(x, 1) + ') = ' + zahl(y, 2)) + oben(k, zwei ? 'g(' + zahl(x, 1) + ') = ' + zahl(y, 2) : 'f(' + zahl(x, 1) + ') = ' + zahl(y, 2), 1);
      return k.svg(s, 'Punkt und Spiegelpunkt am Graphen');
    }
  });

  def('A1.6', {
    titel: 'Einfache, doppelte und dreifache Nullstelle', dauer: 12,
    texte: [[0, 'f(x) = 0,5(x + 2)(x − 1): Bei x = 1 ist eine einfache Nullstelle. Der Graph schneidet die x-Achse, das Vorzeichen wechselt.'],
      [0.33, 'f(x) = 0,5(x + 2)(x − 1)²: doppelte Nullstelle. Der Graph berührt die x-Achse nur und kehrt um. Kein Vorzeichenwechsel.'],
      [0.66, 'f(x) = 0,5(x + 2)(x − 1)³: dreifache Nullstelle. Der Graph schneidet die x-Achse, läuft dort aber ganz flach (Sattelpunkt).']],
    bild: function (t) {
      var v = folge(t, [[0.2, 1], [0.33, 2], [0.53, 2], [0.66, 3]]), lo = Math.min(2, Math.floor(v)), u = v - lo;
      var f = function (x) { return 0.5 * (x + 2) * ((1 - u) * Math.pow(x - 1, lo) + u * Math.pow(x - 1, lo + 1)); };
      var k = Z.ks({ oben: 40, x: [-3, 3], y: [-3, 4], e: 42 }), s = k.achsen() + k.kurve(f) + k.punkt(-2, 0, '', 'c0') + k.punkt(1, 0, Math.abs(u) < 0.03 ? ['', 'einfach', 'doppelt', 'dreifach'][Math.round(v)] : '', 'c2', 'u');
      return k.svg(s, 'Graph mit Nullstelle verschiedener Vielfachheit');
    }
  });

  /* ================= Transformationen ================= */
  function kub(x) { return 0.25 * x * x * x - x; }
  def('A2.1', {
    titel: 'Verschieben: g(x) = f(x − c) + d', dauer: 14,
    texte: [[0, 'Der gestrichelte Graph ist f. Der Punkt P wandert mit.'],
      [0.08, 'f(x − c) mit c = 2: Der Graph rutscht um 2 nach rechts. Das Minus in der Klammer bedeutet rechts.'],
      [0.36, '+ d hinter f(…): Mit d = 1,5 rutscht der Graph um 1,5 nach oben.'],
      [0.62, 'c = −1 heißt f(x + 1): Jetzt liegt der Graph 1 links vom Original. d = −1 verschiebt nach unten.']],
    bild: function (t) {
      var c = folge(t, [[0.1, 0], [0.3, 2], [0.64, 2], [0.8, -1]]), d = folge(t, [[0.38, 0], [0.55, 1.5], [0.82, 1.5], [0.95, -1]]);
      var k = Z.ks({ oben: 40, x: [-4, 5], y: [-3, 4], e: 36 }), g = function (x) { return kub(x - c) + d; };
      var s = k.achsen() + k.kurve(kub, 'cm gestr duenn') + k.kurve(g);
      if (Math.abs(c) > 0.05 || Math.abs(d) > 0.05) s += k.pfeil(-2 / Math.sqrt(3) * 1, kub(-2 / Math.sqrt(3)), -2 / Math.sqrt(3) + c, kub(-2 / Math.sqrt(3)) + d, 'a-pfeil');
      s += k.punkt(-2 / Math.sqrt(3) + c, kub(-2 / Math.sqrt(3)) + d, 'P', 'c2');
      s += oben(k, 'g(x) = f(x' + (Math.abs(c) < 0.01 ? '' : Z.vz(-c, 1)) + ')' + (Math.abs(d) < 0.01 ? '' : Z.vz(d, 1)));
      return k.svg(s, 'Graph wird verschoben');
    }
  });

  def('A2.2', {
    titel: 'Strecken: a · f(x) und f(b · x)', dauer: 16,
    texte: [[0, 'Gestrichelt ist f. Bei a · f(x) wird jeder y-Wert mit a multipliziert. Die Nullstellen bleiben.'],
      [0.1, 'a = 2: doppelt so hoch (gestreckt in y-Richtung). a = 0,5: halb so hoch (gestaucht).'],
      [0.5, 'f(b · x): Jetzt wird in x-Richtung verändert, mit dem Faktor 1/b. Bei b = 2 wird der Graph halb so breit, die Nullstellen rücken zur Mitte.'],
      [0.78, 'b = 0,5: Der Graph wird doppelt so breit. Die y-Werte von Hoch- und Tiefpunkt bleiben gleich.']],
    bild: function (t) {
      var a = folge(t, [[0.1, 1], [0.24, 2], [0.36, 0.5], [0.46, 1]]), b = folge(t, [[0.52, 1], [0.66, 2], [0.78, 2], [0.92, 0.5]]);
      var k = Z.ks({ oben: 40, x: [-5, 5], y: [-3, 3], e: 32 }), g = function (x) { return a * kub(b * x); };
      var s = k.achsen() + k.kurve(kub, 'cm gestr duenn') + k.kurve(g, '', -5, 5, 260);
      s += oben(k, t < 0.5 ? (Math.abs(a - 1) < 0.05 ? 'g(x) = f(x)' : 'g(x) = ' + zahl(a, 1) + ' · f(x)') : 'g(x) = f(' + (Math.abs(b - 1) < 0.05 ? '' : zahl(b, 1)) + 'x)');
      return k.svg(s, 'Graph wird gestreckt');
    }
  });

  def('A2.3', {
    titel: 'Spiegeln an den Achsen', dauer: 13,
    texte: [[0, 'Gestrichelt ist f(x) = 0,25x³ − x + 1.'],
      [0.06, '−f(x): Jeder y-Wert wechselt das Vorzeichen. Der Graph klappt um die x-Achse.'],
      [0.5, 'f(−x): Jedes x wird zu −x. Der Graph klappt um die y-Achse.']],
    bild: function (t) {
      var f = function (x) { return kub(x) + 1; }, k = Z.ks({ oben: 40, x: [-4, 4], y: [-3, 3.5], e: 38 }), s = k.achsen() + k.kurve(f, 'cm gestr duenn'), g, name;
      if (t < 0.5) { var a = Math.cos(Math.PI * weich(teil(t, 0.1, 0.4))); g = function (x) { return a * f(x); }; name = a < -0.99 ? 'g(x) = −f(x)' : Math.abs(a - 1) < 0.05 ? 'g(x) = f(x)' : 'g(x) = ' + zahl(a, 1) + ' · f(x)'; }
      else { var b = Math.cos(Math.PI * weich(teil(t, 0.55, 0.85))); g = function (x) { return f(b * x); }; name = b < -0.99 ? 'g(x) = f(−x)' : 'g(x) = f(' + (Math.abs(b - 1) < 0.05 ? '' : zahl(b, 1)) + 'x)'; }
      s += k.kurve(g, '', -4, 4, 240) + oben(k, name);
      return k.svg(s, 'Graph wird gespiegelt');
    }
  });

  var PI = Math.PI, PIM = [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']];
  def('A2.0', {
    titel: 'Die Sinuskurve entsteht am Einheitskreis', dauer: 12,
    texte: [[0, 'Ein Punkt läuft auf dem Kreis mit Radius 1. Der Winkel x wird im Bogenmaß gemessen: Eine volle Runde ist 2π.'],
      [0.1, 'Die Höhe des Punktes ist sin(x). Trägt man sie über x ab, entsteht die Sinuskurve.'],
      [0.8, 'Nach 2π beginnt alles von vorn: Die Periode ist 2π. Der größte Wert ist 1, der kleinste −1.']],
    bild: function (t) {
      var x = 2 * PI * teil(t, 0.04, 0.9), k = Z.ks({ oben: 40, x: [-2.7, 6.8], y: [-1.4, 1.4], e: 38, xMarken: PIM, ohneGitter: false, gitter: PI / 2, gitterY: 1 });
      var mx = k.px(-1.5), my = k.py(0), R = k.ex, px = mx + R * Math.cos(x), py = my - R * Math.sin(x);
      var s = k.achsen() + Z.kreis(mx, my, R, 'a-linie cm') + Z.linie(mx - R - 4, my, mx + R + 4, my, 'a-linie cm duenn');
      s += Z.bogen(mx, my, 14, 0, x * 180 / PI, 'a-bogen c4') + Z.linie(mx, my, px, py, 'a-linie') + Z.linie(px, my, px, py, 'a-linie c2 dick');
      s += k.kurve(Math.sin, '', 0, x, 120) + Z.linie(px, py, k.px(x), py, 'a-linie cm gestr');
      s += k.strecke(x, 0, x, Math.sin(x), 'a-linie c2 dick') + '<circle class="g-punkt c2" cx="' + Z.r(px) + '" cy="' + Z.r(py) + '" r="4.5"/>' + k.punkt(x, Math.sin(x), '', 'c1');
      s += Z.text(10, 18, 'x = ' + (x < 0.005 ? '0' : zahl(x / PI, 2) + 'π'), 'a-marke') + Z.text(10, 36, 'sin(x) = ' + zahl(Math.sin(x), 2), 'a-marke c2');
      return k.svg(s, 'Einheitskreis und Sinuskurve');
    }
  });

  def('A2.4', {
    titel: 'Die Parameter von f(x) = a · sin(b(x − c)) + d', dauer: 18,
    texte: [[0, 'Gestrichelt ist sin(x). Zuerst ändert sich a: Die Amplitude |a| ist der Abstand vom höchsten Punkt zur Mittellinie.'],
      [0.25, 'Jetzt b = 2: Die Periode wird p = 2π : b = π. Die Kurve schwingt doppelt so schnell.'],
      [0.5, 'c verschiebt in x-Richtung: Bei c = π/4 beginnt die Schwingung π/4 weiter rechts.'],
      [0.72, 'd verschiebt in y-Richtung: Die Mittellinie ist jetzt y = d. Größter Wert d + |a|, kleinster d − |a|.']],
    bild: function (t) {
      var a = folge(t, [[0.03, 1], [0.15, 2]]), b = folge(t, [[0.27, 1], [0.4, 2]]), c = folge(t, [[0.52, 0], [0.64, PI / 4]]), d = folge(t, [[0.74, 0], [0.86, 1]]);
      var k = Z.ks({ oben: 40, x: [-0.5, 6.8], y: [-2.5, 3.5], e: 36, xMarken: PIM, gitter: PI / 2, gitterY: 1 }), f = function (x) { return a * Math.sin(b * (x - c)) + d; };
      var s = k.achsen() + k.kurve(Math.sin, 'cm gestr duenn') + k.innen(Z.linie(k.px(-1), k.py(d), k.px(8), k.py(d), 'a-linie c2 gestr')) + k.kurve(f, '', -0.5, 6.8, 300);
      s += k.strecke(c + PI / (2 * b), d, c + PI / (2 * b), d + a, 'a-linie c4 dick');
      s += oben(k, 'f(x) = ' + zahl(a, 1) + ' · sin(' + zahl(b, 1) + '(x − ' + (c < 0.005 ? '0' : zahl(c / PI, 2) + 'π') + ')) + ' + zahl(d, 1));
      s += oben(k, 'Amplitude ' + zahl(a, 1) + '   Periode ' + (Math.abs(2 / b - 1) < 0.005 ? '' : zahl(2 / b, 2)) + 'π', 1, 'c4');
      return k.svg(s, 'Sinuskurve mit Parametern');
    }
  });

  /* ================= Änderungsrate und Ableitung ================= */
  function parab(x) { return 0.25 * x * x + 0.5; }
  def('A3.1', {
    titel: 'Mittlere Änderungsrate = Steigung der Sekante', dauer: 12,
    texte: [[0, 'Die mittlere Änderungsrate von f auf [a; b] ist (f(b) − f(a)) : (b − a). Das ist die Steigung der Sekante durch A und B.'],
      [0.25, 'Das Steigungsdreieck zeigt Δx = b − a nach rechts und Δy = f(b) − f(a) nach oben.'],
      [0.5, 'Verschiebt man B, ändert sich die mittlere Änderungsrate: Je steiler die Sekante, desto größer der Wert.']],
    bild: function (t) {
      var a = 1, b = folge(t, [[0.45, 4], [0.65, 2.2], [0.85, 5], [1, 4.5]]), f = parab;
      var k = Z.ks({ oben: 40, x: [-1, 6], y: [-1, 8], e: 34 }), m = (f(b) - f(a)) / (b - a);
      var s = k.achsen() + k.kurve(f) + k.gerade(m, a, f(a), 'g-kurve c2 duenn');
      if (t > 0.2) s += k.innen(Z.vieleck([[k.px(a), k.py(f(a))], [k.px(b), k.py(f(a))], [k.px(b), k.py(f(b))]], 'a-flaeche c2 blass')) + k.text((a + b) / 2, f(a) - 0.55, 'Δx = ' + zahl(b - a, 1), 'a-text', 'middle') + k.text(b + 0.12, (f(a) + f(b)) / 2, 'Δy = ' + zahl(f(b) - f(a), 2), 'a-text');
      s += k.punkt(a, f(a), 'A', 'c2', 'l') + k.punkt(b, f(b), 'B', 'c2', 'l');
      s += oben(k, 'f(x) = 0,25x² + 0,5    a = 1, b = ' + zahl(b, 1)) + oben(k, 'Δy : Δx = ' + zahl(m, 2), 1, 'c2');
      return k.svg(s, 'Sekante mit Steigungsdreieck');
    }
  });

  def('A3.2', {
    titel: 'Aus der Sekante wird die Tangente (h → 0)', dauer: 12,
    texte: [[0, 'Sekante durch P(1 | f(1)) und Q(1 + h | f(1 + h)). Ihre Steigung ist der Differenzenquotient (f(1 + h) − f(1)) : h.'],
      [0.2, 'Jetzt wird h immer kleiner. Q rückt an P heran, und die Sekante dreht sich.'],
      [0.75, 'Für h → 0 wird die Sekante zur Tangente. Ihre Steigung ist die Ableitung: f′(1) = 0,5.']],
    bild: function (t) {
      var h = Math.max(0.001, 3 * Math.pow(1 - weich(teil(t, 0.2, 0.8)), 1.6)), f = parab, x0 = 1, m = (f(x0 + h) - f(x0)) / h;
      var k = Z.ks({ oben: 40, x: [-1, 5.5], y: [-1, 7], e: 36 });
      var s = k.achsen() + k.kurve(f) + k.gerade(m, x0, f(x0), 'g-kurve c2 duenn');
      if (h > 0.05) s += k.punkt(x0 + h, f(x0 + h), 'Q', 'c2');
      s += k.punkt(x0, f(x0), 'P', 'c0', 'l');
      s += oben(k, 'h = ' + zahl(h, h < 0.1 ? 3 : 2)) + oben(k, 'Steigung = 0,5 + 0,25h = ' + zahl(m, 3), 1, 'c2');
      return k.svg(s, 'Sekante nähert sich der Tangente');
    }
  });

  /* Zwei Koordinatensysteme untereinander: f oben, f′ unten; die Tangente wandert */
  function graphischAbleiten(f, opt) {
    var fs = abl(f);
    return function (t) {
      var lauf = opt.lauf || [opt.x[0] + 0.05, opt.x[1] - 0.05], x = lerp(lauf[0], lauf[1], teil(t, 0.03, 0.95));
      var k1 = Z.ks({ oben: 40, x: opt.x, y: opt.y1, ex: opt.ex || 44, ey: 28, xMarken: opt.xMarken, gitter: opt.gitter }), k2 = Z.ks({ x: opt.x, y: opt.y2, ex: opt.ex || 44, ey: 28, oben: k1.H + 6, xMarken: opt.xMarken, gitter: opt.gitter, yName: 'y' });
      var m = fs(x), s = k1.achsen() + k1.kurve(f) + k1.gerade(m, x, f(x), 'g-kurve c2 duenn') + k1.punkt(x, f(x), '', 'c2');
      s += k2.achsen() + k2.kurve(fs, 'c4', opt.x[0], x, 160) + k2.punkt(x, m, '', 'c4');
      s += Z.linie(k1.px(x), k1.py(f(x)), k2.px(x), k2.py(m), 'a-linie cm gestr duenn');
      s += Z.text(10, 18, opt.name1, 'a-marke') + Z.text(10, k1.H + 18, opt.name2, 'a-marke c4') + Z.text(10, 36, 'Steigung bei x = ' + zahl(x, 1) + ': ' + zahl(m, 2), 'a-marke c2');
      return Z.svg(k1.B, k2.H, s, 'Graph und Graph der Ableitung');
    };
  }
  def('A3.3', {
    titel: 'Graphisches Ableiten', dauer: 14,
    texte: [[0, 'Oben ist der Graph von f. Die orange Tangente wandert entlang des Graphen. Ihre Steigung wird unten als Punkt eingetragen.'],
      [0.2, 'Wo f steigt, ist die Steigung positiv: Der Graph von f′ liegt über der x-Achse.'],
      [0.33, 'Am Hochpunkt ist die Tangente waagerecht: f′ hat dort eine Nullstelle. Danach fällt f, und f′ ist negativ.'],
      [0.62, 'Am Tiefpunkt wieder f′ = 0. Wo f am steilsten fällt (Wendepunkt), hat f′ seinen Tiefpunkt.']],
    bild: graphischAbleiten(function (x) { return 0.25 * x * x * x - 0.75 * x * x - 0.75 * x + 2.5; }, { x: [-2, 4.5], y1: [-2, 4], y2: [-2.5, 5], lauf: [-1.6, 3.9], name1: 'f', name2: 'f′' })
  });
  def('F4', {
    titel: 'Die Ableitung von sin(x) ist cos(x)', dauer: 13,
    texte: [[0, 'Die Tangente wandert entlang der Sinuskurve. Unten wird ihre Steigung eingetragen.'],
      [0.1, 'Bei x = 0 hat sin die Steigung 1. Bei π/2 ist die Tangente waagerecht: Steigung 0.'],
      [0.5, 'Die Punkte unten bilden genau die Kosinuskurve. Also gilt sin′(x) = cos(x). Ebenso: cos′(x) = −sin(x).']],
    bild: graphischAbleiten(Math.sin, { x: [-0.3, 6.6], y1: [-1.6, 1.6], y2: [-1.6, 1.6], ex: 42, xMarken: PIM, gitter: PI / 2, name1: 'f(x) = sin(x)', name2: 'f′(x) = cos(x)' })
  });

  function fahrt(f, opt) {
    var fs = abl(f), fss = abl(fs);
    return function (t) {
      var lauf = opt.lauf || [opt.x[0] + 0.1, opt.x[1] - 0.1], x = lerp(lauf[0], lauf[1], teil(t, 0.03, 0.95)), m = fs(x);
      var k = Z.ks({ oben: 40, x: opt.x, y: opt.y, e: opt.e || 34 }), s = k.achsen();
      s += opt.zeichne(k, x, m, f, fs, fss);
      return k.svg(s, opt.titel);
    };
  }
  var KUB = function (x) { return 0.25 * x * x * x - 0.75 * x * x - 0.75 * x + 2.5; };
  def('A3.5', {
    titel: 'Die Tangente berührt den Graphen', dauer: 12,
    texte: [[0, 'Die Tangente in P berührt den Graphen und hat dieselbe Steigung wie der Graph in P: m = f′(x₀).'],
      [0.3, 'Gleichung: t(x) = f′(x₀) · (x − x₀) + f(x₀). Wandert P, ändert sich die Tangente.']],
    bild: fahrt(KUB, { x: [-2, 4.5], y: [-2, 5], lauf: [-1.6, 3.9], titel: 'Tangente an einem Graphen', zeichne: function (k, x, m, f) {
      var n = f(x) - m * x;
      return k.kurve(f) + k.gerade(m, x, f(x), 'g-kurve c2') + k.punkt(x, f(x), 'P', 'c2') + oben(k, 'x₀ = ' + zahl(x, 1) + '   f′(x₀) = ' + zahl(m, 2)) + oben(k, 't(x) = ' + lin(m, n), 1, 'c2');
    } })
  });
  def('A3.6', {
    titel: 'Die Normale steht senkrecht auf der Tangente', dauer: 12,
    texte: [[0, 'Die Normale geht durch denselben Punkt P wie die Tangente, steht aber senkrecht auf ihr.'],
      [0.3, 'Ihre Steigung ist −1 : f′(x₀). Das Produkt der beiden Steigungen ist −1.']],
    bild: fahrt(KUB, { x: [-2, 4.5], y: [-2, 5], lauf: [-1.6, 3.9], e: 34, titel: 'Tangente und Normale', zeichne: function (k, x, m, f) {
      var s = k.kurve(f) + k.gerade(m, x, f(x), 'g-kurve c2 duenn');
      if (Math.abs(m) > 0.06) s += k.gerade(-1 / m, x, f(x), 'g-kurve c4');
      else s += k.innen(Z.linie(k.px(x), 0, k.px(x), 999, 'g-kurve c4'));
      s += k.innen(Z.rechterWinkel(k.px(x), k.py(f(x)), Math.atan(m) * 180 / PI, 10, 'a-rw')) + k.punkt(x, f(x), 'P', 'c0');
      return s + oben(k, 'Tangente: m = ' + zahl(m, 2), 0, 'c2') + oben(k, Math.abs(m) > 0.06 ? 'Normale: m = ' + zahl(-1 / m, 2) : 'Normale: senkrecht', 1, 'c4');
    } })
  });
  def('A3.7', {
    titel: 'Steigungswinkel: tan(α) = m', dauer: 11,
    texte: [[0, 'Der Steigungswinkel α ist der Winkel zwischen der x-Achse und der Geraden.'],
      [0.2, 'Aus der Steigung erhältst du ihn mit α = tan⁻¹(m). Steigung 1 bedeutet 45°.'],
      [0.6, 'Bei negativer Steigung ist α negativ: Die Gerade fällt.']],
    bild: function (t) {
      var m = folge(t, [[0.15, 0.3], [0.35, 1], [0.5, 3], [0.62, 3], [0.85, -1]]), a = Math.atan(m) * 180 / PI;
      var k = Z.ks({ oben: 40, x: [-3, 4], y: [-3, 4], e: 40 }), x0 = -1, s = k.achsen() + k.gerade(m, x0, 0, 'g-kurve');
      s += Z.bogen(k.px(x0), k.py(0), 32, 0, a, 'a-bogen c4') + k.punkt(x0, 0, '', 'c0');
      s += k.innen(Z.vieleck([[k.px(x0 + 1), k.py(0)], [k.px(x0 + 2), k.py(0)], [k.px(x0 + 2), k.py(m)]], 'a-flaeche c2 blass'));
      s += oben(k, 'm = ' + zahl(m, 2)) + oben(k, 'α = tan⁻¹(' + zahl(m, 2) + ') ≈ ' + zahl(a, 1) + '°', 1, 'c4');
      return k.svg(s, 'Gerade mit Steigungswinkel');
    }
  });

  /* ================= Funktionsuntersuchung ================= */
  def('A4.2', {
    titel: 'Monotonie und Vorzeichen von f′', dauer: 13,
    texte: [[0, 'Der Punkt wandert über den Graphen. Ist die Steigung f′(x) > 0, steigt der Graph (grün).'],
      [0.3, 'Ist f′(x) < 0, fällt der Graph (rot). Wo f′ das Vorzeichen wechselt, ändert sich das Monotonieverhalten.']],
    bild: fahrt(KUB, { x: [-2, 4.5], y: [-2, 5], lauf: [-1.6, 3.9], titel: 'Steigende und fallende Abschnitte', zeichne: function (k, x, m, f) {
      var s = k.kurve(f, 'cm duenn'), x1 = 1 - Math.sqrt(2), x2 = 1 + Math.sqrt(2), a = -2;
      [[a, x1, 'c3'], [x1, x2, 'c4'], [x2, 4.5, 'c3']].forEach(function (q) { if (x > q[0]) s += k.kurve(f, q[2] + ' dick', q[0], Math.min(x, q[1]), 80); });
      s += k.gerade(m, x, f(x), 'g-kurve c0 duenn gestr') + k.punkt(x, f(x), '', m > 0 ? 'c3' : 'c4');
      return s + oben(k, 'f′(' + zahl(x, 1) + ') = ' + zahl(m, 2), 0, m > 0.005 ? 'c3' : m < -0.005 ? 'c4' : '') + oben(k, m > 0.005 ? 'f steigt' : m < -0.005 ? 'f fällt' : 'waagerechte Tangente', 1);
    } })
  });
  def('A4.3', {
    titel: 'Extrempunkte: f′ = 0 mit Vorzeichenwechsel', dauer: 13,
    texte: [[0, 'An einem Hochpunkt ist die Tangente waagerecht: f′(x) = 0. Davor steigt der Graph, danach fällt er (Vorzeichenwechsel von + nach −).'],
      [0.45, 'Am Tiefpunkt wechselt f′ von − nach +. Zweites Kriterium: f″ < 0 bedeutet Hochpunkt, f″ > 0 Tiefpunkt.']],
    bild: fahrt(KUB, { x: [-2, 4.5], y: [-2, 5], lauf: [-1.6, 3.9], titel: 'Tangente am Hoch- und Tiefpunkt', zeichne: function (k, x, m, f, fs, fss) {
      var x1 = 1 - Math.sqrt(2), x2 = 1 + Math.sqrt(2), s = k.kurve(f) + k.gerade(m, x, f(x), 'g-kurve c2');
      if (x > x1 - 0.05) s += k.punkt(x1, f(x1), 'H', 'c4', 'r');
      if (x > x2 - 0.05) s += k.punkt(x2, f(x2), 'T', 'c3', 'u');
      s += k.punkt(x, f(x), '', 'c2');
      return s + oben(k, 'f′(' + zahl(x, 1) + ') = ' + zahl(m, 2), 0, 'c2') + oben(k, 'f″(' + zahl(x, 1) + ') = ' + zahl(fss(x), 2), 1);
    } })
  });
  def('A4.5', {
    titel: 'Krümmung: Links- und Rechtskurve', dauer: 13,
    texte: [[0, 'Stell dir vor, du fährst mit dem Fahrrad von links nach rechts auf dem Graphen. Hier lenkst du nach rechts: Rechtskurve, f″(x) < 0.'],
      [0.47, 'Im Wendepunkt W wechselt die Krümmung. Dort ist f″(x) = 0 mit Vorzeichenwechsel.'],
      [0.55, 'Jetzt lenkst du nach links: Linkskurve, f″(x) > 0.']],
    bild: fahrt(KUB, { x: [-2, 4.5], y: [-2, 5], lauf: [-1.6, 3.9], titel: 'Krümmung eines Graphen', zeichne: function (k, x, m, f, fs, fss) {
      var w = 1, s = k.kurve(f, 'c4 dick', -2, w, 100) + k.kurve(f, 'c3 dick', w, 4.5, 100);
      if (x > w - 0.05) s += k.punkt(w, f(w), 'W', 'c0', 'r');
      /* Fahrrad als Pfeil in Fahrtrichtung, darüber ein Lenkpfeil */
      var a = Math.atan2(m * k.ey, k.ex), px = k.px(x), py = k.py(f(x)), c = Math.cos(a), sn = Math.sin(a), L = 18;
      s += Z.pfeil(px - c * L, py + sn * L, px + c * L, py - sn * L, 'a-pfeil c0', 9);
      var kr = fss(x), seite = kr > 0 ? 1 : -1;
      if (Math.abs(kr) > 0.03) s += Z.bogen(px, py, 26, a * 180 / PI, a * 180 / PI + seite * 50, 'a-bogen ' + (kr > 0 ? 'c3' : 'c4'));
      return s + oben(k, 'f″(' + zahl(x, 1) + ') = ' + zahl(kr, 2), 0, kr > 0.01 ? 'c3' : kr < -0.01 ? 'c4' : '') + oben(k, kr > 0.01 ? 'Linkskurve' : kr < -0.01 ? 'Rechtskurve' : 'Wendepunkt', 1);
    } })
  });
  def('E2', {
    titel: 'Bei eˣ ist die Steigung gleich dem Funktionswert', dauer: 12,
    texte: [[0, 'Die Tangente wandert entlang von f(x) = eˣ. Das Steigungsdreieck hat die Breite 1.'],
      [0.25, 'Seine Höhe (= Steigung) ist genau so groß wie der Funktionswert (gestrichelt). Das gilt an jeder Stelle: f′(x) = eˣ = f(x).']],
    bild: fahrt(Math.exp, { x: [-3, 2], y: [-1, 7], e: 40, lauf: [-2.8, 0.9], titel: 'Tangente an die e-Funktion', zeichne: function (k, x, m, f) {
      var y = f(x), s = k.kurve(f) + k.gerade(m, x, y, 'g-kurve c2 duenn');
      s += k.innen(Z.vieleck([[k.px(x), k.py(y)], [k.px(x + 1), k.py(y)], [k.px(x + 1), k.py(y + m)]], 'a-flaeche c2 blass'));
      s += k.strecke(x, 0, x, y, 'a-linie c4 gestr dick') + k.strecke(x + 1, y, x + 1, y + m, 'a-linie c2 dick') + k.punkt(x, y, '', 'c2');
      return s + oben(k, 'f(' + zahl(x, 1) + ') = ' + zahl(y, 2), 0, 'c4') + oben(k, 'f′(' + zahl(x, 1) + ') = ' + zahl(m, 2), 1, 'c2');
    } })
  });

  /* ================= Steckbrief, Extremwerte, Scharen ================= */
  def('F1', {
    titel: 'Knickfrei und ruckfrei: ein Gleis verbinden', dauer: 16,
    texte: [[0, 'Ein Gleis kommt auf der x-Achse an und soll ab x = 2 auf der Geraden g(x) = 1,5x − 1 weiterlaufen (grau). Gesucht ist das Verbindungsstück. Unten siehst du f′ (Steigung, blau) und f″ (Krümmung, orange) der ganzen Strecke.'],
      [0.2, 'Mit einer geraden Verbindung entstehen bei x = 0 und x = 2 Knicke: Die Steigung springt. Das ist nicht knickfrei.'],
      [0.45, 'Knickfrei: f(x) = −0,125x³ + 0,75x² erfüllt f(0) = 0, f′(0) = 0, f(2) = 2 und f′(2) = 1,5. Die Steigung springt nicht mehr, aber die Krümmung f″ springt bei x = 0 von 0 auf 1,5. Ein Zug würde dort einen Ruck spüren.'],
      [0.75, 'Ruckfrei: Zusätzlich gilt f″(0) = 0 und f″(2) = 0. Dafür braucht man sechs Bedingungen, also eine Funktion 5. Grades. Jetzt sind Funktionswert, Steigung und Krümmung an beiden Stellen gleich.']],
    bild: function (t) {
      var ph = t < 0.2 ? 0 : t < 0.45 ? 1 : t < 0.75 ? 2 : 3;
      var mitte = [null, { f: function (x) { return x; }, d: function () { return 1; }, dd: function () { return 0; } },
        { f: function (x) { return -0.125 * x * x * x + 0.75 * x * x; }, d: function (x) { return -0.375 * x * x + 1.5 * x; }, dd: function (x) { return -0.75 * x + 1.5; } },
        { f: function (x) { return 0.09375 * Math.pow(x, 5) - 0.5625 * Math.pow(x, 4) + x * x * x; }, d: function (x) { return 0.46875 * Math.pow(x, 4) - 2.25 * x * x * x + 3 * x * x; }, dd: function (x) { return 1.875 * x * x * x - 6.75 * x * x + 6 * x; } }][ph];
      var k1 = Z.ks({ oben: 40, x: [-2, 4], y: [-1, 5], e: 32 }), k2 = Z.ks({ x: [-2, 4], y: [-1, 3], e: 32, oben: k1.H + 6, xName: 'x', yName: '' });
      var s = k1.achsen() + k1.kurve(function () { return 0; }, 'cm', -2, 0) + k1.kurve(function (x) { return 1.5 * x - 1; }, 'cm', 2, 4);
      if (mitte) s += k1.kurve(mitte.f, '', 0, 2, 80);
      s += k1.punkt(0, 0, '', 'c1') + k1.punkt(2, 2, '', 'c1');
      s += oben(k1, ['Zwei Gleisstücke', 'gerade Verbindung: Knicke', 'knickfrei (3. Grad)', 'ruckfrei (5. Grad)'][ph], 0, ph === 3 ? 'c2' : '');
      s += k2.achsen();
      if (mitte) {
        s += k2.kurve(function () { return 0; }, 'c1', -2, 0) + k2.kurve(mitte.d, 'c1', 0, 2, 60) + k2.kurve(function () { return 1.5; }, 'c1', 2, 4);
        s += k2.kurve(function () { return 0; }, 'c2 gestr', -2, 0) + k2.kurve(mitte.dd, 'c2 gestr', 0, 2, 60) + k2.kurve(function () { return 0; }, 'c2 gestr', 2, 4);
        s += k2.text(-1.9, 2.5, 'f′', 'a-text c1') + k2.text(-1.4, 2.5, 'f″', 'a-text c2');
      }
      return Z.svg(Math.max(k1.B, k2.B), k2.H, s, 'Gleisübergang mit Steigung und Krümmung');
    }
  });

  def('F2', {
    titel: 'Extremwertproblem: Welches Rechteck ist am größten?', dauer: 13,
    texte: [[0, 'Ein Rechteck steht auf der x-Achse, die oberen Ecken liegen auf der Parabel f(x) = −0,5x² + 4,5. Die Breite ist 2u.'],
      [0.15, 'Zielfunktion: A(u) = 2u · f(u) = −u³ + 9u. Unten wird A(u) für jedes u eingetragen.'],
      [0.6, 'Das größte Rechteck liegt beim Hochpunkt von A: A′(u) = −3u² + 9 = 0, also u = √3 ≈ 1,73 und A ≈ 10,39.']],
    bild: function (t) {
      var u = folge(t, [[0.05, 0.3], [0.45, 2.9], [0.62, 2.9], [0.85, Math.sqrt(3)]]), f = function (x) { return -0.5 * x * x + 4.5; }, A = function (v) { return 2 * v * f(v); };
      var k1 = Z.ks({ oben: 40, x: [-3.5, 3.5], y: [-0.5, 5], e: 30 }), k2 = Z.ks({ x: [-0.5, 3.4], y: [-1, 12], ex: 54, ey: 9, oben: k1.H + 6, schritt: 1, schrittY: 2, gitterY: 2, xName: 'u', yName: 'A' });
      var s = k1.achsen() + k1.kurve(f) + k1.innen(Z.vieleck([[k1.px(-u), k1.py(0)], [k1.px(u), k1.py(0)], [k1.px(u), k1.py(f(u))], [k1.px(-u), k1.py(f(u))]], 'a-flaeche c2'));
      s += k1.punkt(u, f(u), '', 'c2') + Z.text(10, 36, 'A(u) = ' + zahl(A(u), 2), 'a-marke c2');
      s += k2.achsen() + k2.kurve(A, 'c2', 0, u, 100) + k2.punkt(u, A(u), '', 'c2');
      if (t > 0.6) s += k2.punkt(Math.sqrt(3), A(Math.sqrt(3)), 'H', 'c4', 'r');
      s += Z.text(10, 18, 'u = ' + zahl(u, 2), 'a-marke');
      return Z.svg(Math.max(k1.B, k2.B), k2.H, s, 'Rechteck unter einer Parabel und Graph der Flächenfunktion');
    }
  });

  def('F5', {
    titel: 'Eine Funktionenschar: Für jedes a ein Graph', dauer: 12,
    texte: [[0, 'f_a(x) = x² − a·x: Für jeden Wert von a erhältst du eine eigene Parabel. Der Schieberegler ändert a.'],
      [0.3, 'Die blassen Graphen bleiben stehen. Alle Graphen gehen durch den Ursprung, denn f_a(0) = 0 für jedes a.']],
    bild: function (t) {
      var a = lerp(-3, 3, teil(t, 0.05, 0.95)), k = Z.ks({ oben: 40, x: [-3, 4], y: [-3, 5], e: 36 }), s = k.achsen();
      for (var j = -3; j <= 3; j++) if (j < a - 0.05) s += k.kurve(function (x) { return x * x - j * x; }, 'cm duenn');
      s += k.kurve(function (x) { return x * x - a * x; }) + k.punkt(0, 0, '', 'c2') + oben(k, 'a = ' + zahl(a, 1)) + oben(k, 'f(x) = x²' + (Math.abs(a) < 0.05 ? '' : Z.vz(-a, 1) + 'x'), 1);
      return k.svg(s, 'Graphen einer Funktionenschar');
    }
  });
  def('K2', {
    titel: 'Die Ortskurve der Tiefpunkte', dauer: 13,
    texte: [[0, 'f_a(x) = x² − 2ax: Jede Parabel der Schar hat ihren Tiefpunkt bei T(a | −a²).'],
      [0.15, 'Wird a verändert, wandert T. Seine Spur ist die Ortskurve (orange).'],
      [0.75, 'Rechnung: x = a, also a = x. Einsetzen in y = −a² ergibt die Ortskurve y = −x².']],
    bild: function (t) {
      var a = lerp(-2, 2, teil(t, 0.1, 0.72)), k = Z.ks({ oben: 40, x: [-4, 4], y: [-5, 3], e: 34 }), s = k.achsen();
      var ort = function (x) { return -x * x; };
      s += k.kurve(ort, 'c2 dick', -2, a, 100);
      if (t > 0.74) s += k.kurve(ort, 'c2 gestr');
      s += k.kurve(function (x) { return x * x - 2 * a * x; }) + k.punkt(a, -a * a, 'T', 'c2', 'u');
      s += oben(k, 'a = ' + zahl(a, 1)) + oben(k, 'T(' + zahl(a, 1) + ' | ' + zahl(-a * a, 2) + ')', 1, 'c2');
      if (t > 0.74) s += k.text(-2.9, -3.6, 'y = −x²', 'a-text c2');
      return k.svg(s, 'Ortskurve einer Funktionenschar');
    }
  });

  function umkehr(f, opt) {
    return function (t) {
      var a = lerp(opt.a[0], opt.a[1], teil(t, 0.12, 0.85)), k = Z.ks({ oben: 40, x: opt.x, y: opt.y, e: opt.e || 34 }), s = k.achsen();
      s += k.innen(Z.linie(k.px(-10), k.py(-10), k.px(10), k.py(10), 'a-linie cm gestr')) + k.text(opt.x[1] - 0.3, opt.x[1] - 0.8, 'y = x', 'a-text cm', 'end');
      s += k.kurve(f, '', opt.a[0], opt.a[1] + 3, 160);
      s += k.innen(Z.pfad(pfadUm(k, f, opt.a[0], a), 'g-kurve c2'));
      var y = f(a);
      s += k.strecke(a, y, y, a, 'a-linie cm gestr') + k.punkt(a, y, 'P', 'c1', 'l') + k.punkt(y, a, 'P′', 'c2');
      s += oben(k, 'P(' + zahl(a, 2) + ' | ' + zahl(y, 2) + ')', 0, 'c1') + oben(k, 'P′(' + zahl(y, 2) + ' | ' + zahl(a, 2) + ')', 1, 'c2');
      if (t > 0.86) s += k.text(opt.name2[0], opt.name2[1], opt.name2[2], 'a-text c2');
      return k.svg(s, 'Spiegelung an der Winkelhalbierenden');
    };
  }
  function pfadUm(k, f, a, b) { var d = '', n = 120; for (var j = 0; j <= n; j++) { var x = a + (b - a) * j / n; d += (j ? 'L' : 'M') + Z.r(k.px(f(x))) + ' ' + Z.r(k.py(x)); } return d; }
  def('F6', {
    titel: 'Umkehrfunktion: Spiegeln an y = x', dauer: 12,
    texte: [[0, 'f(x) = x² für x ≥ 0 (blau). Zu jedem Punkt P(x | y) gehört der Punkt P′(y | x): x und y werden vertauscht.'],
      [0.15, 'P′ ist das Spiegelbild von P an der Winkelhalbierenden y = x. Die Spur von P′ ist der Graph der Umkehrfunktion.'],
      [0.86, 'Die Umkehrfunktion von x² (x ≥ 0) ist die Wurzelfunktion √x.']],
    bild: umkehr(function (x) { return x * x; }, { a: [0, 2.2], x: [-1, 5], y: [-1, 5], e: 40, name2: [4.2, 1.6, '√x'] })
  });
  def(['K6', 'K7'], {
    titel: 'ln(x) ist die Umkehrfunktion von eˣ', dauer: 12,
    texte: [[0, 'f(x) = eˣ (blau). Zu jedem Punkt P(x | y) gehört P′(y | x): Spiegelung an der Geraden y = x.'],
      [0.15, 'Die Spur von P′ ist der Graph der Umkehrfunktion. Aus der Asymptote y = 0 von eˣ wird die senkrechte Asymptote x = 0.'],
      [0.86, 'Das ist der natürliche Logarithmus ln(x). Es gilt ln(eˣ) = x und e^(ln x) = x. ln ist nur für x > 0 definiert.']],
    bild: umkehr(Math.exp, { a: [-3, 1.5], x: [-3, 5], y: [-3, 5], e: 36, name2: [3.5, 1.6, 'ln(x)'] })
  });

  /* ================= Integralrechnung ================= */
  def('I3', {
    titel: 'Ober- und Untersumme nähern sich dem Integral', dauer: 15,
    texte: [[0, 'Die Fläche unter f(x) = 0,5x² + 1 von 0 bis 3 wird mit Rechtecken angenähert. Untersumme: Die Rechtecke liegen unter dem Graphen.'],
      [0.12, 'Obersumme (blass): Die Rechtecke ragen über den Graphen. Der wahre Wert liegt dazwischen.'],
      [0.3, 'Mehr und schmalere Rechtecke: Untersumme und Obersumme rücken zusammen.'],
      [0.85, 'Grenzwert: ∫₀³ f(x) dx = F(3) − F(0) = 7,5 mit F(x) = x³/6 + x.']],
    bild: function (t) {
      var f = function (x) { return 0.5 * x * x + 1; }, ns = [2, 4, 8, 16, 32, 64], i = Math.min(5, Math.floor(teil(t, 0.25, 0.9) * 6)), n = t < 0.25 ? 3 : ns[i];
      var k = Z.ks({ oben: 58, x: [-0.5, 3.6], y: [-0.5, 6], e: 42 }), s = k.achsen(), d = 3 / n, U = 0, O = 0, ro = '', ru = '';
      for (var j = 0; j < n; j++) {
        var a = j * d, lo = f(a), hi = f(a + d); U += lo * d; O += hi * d;
        if (t > 0.1) ro += 'M' + Z.r(k.px(a)) + ' ' + Z.r(k.py(0)) + 'V' + Z.r(k.py(hi)) + 'H' + Z.r(k.px(a + d)) + 'V' + Z.r(k.py(0)) + 'z';
        ru += 'M' + Z.r(k.px(a)) + ' ' + Z.r(k.py(0)) + 'V' + Z.r(k.py(lo)) + 'H' + Z.r(k.px(a + d)) + 'V' + Z.r(k.py(0)) + 'z';
      }
      s += Z.pfad(ro, 'a-flaeche c2 blass') + Z.pfad(ru, 'a-flaeche') + k.kurve(f);
      s += oben(k, 'n = ' + n) + oben(k, 'Untersumme ' + zahl(U, 3), 1, 'c1') + (t > 0.1 ? oben(k, 'Obersumme ' + zahl(O, 3), 2, 'c2') : '');
      return k.svg(s, 'Rechtecke unter einem Graphen');
    }
  });

  def('I4', {
    titel: 'Fläche und orientierte Fläche', dauer: 13,
    texte: [[0, 'f(x) = 0,5x³ − 2x hat die Nullstellen −2, 0 und 2. Die Fläche wird von −2 bis 2 überstrichen.'],
      [0.1, 'Über der x-Achse zählt das Integral positiv (blau), unter der x-Achse negativ (orange).'],
      [0.6, 'Hier heben sich beide Teile auf: Das Integral von −2 bis 2 ist 0. Die Fläche aber ist 2 + 2 = 4. Deshalb: von Nullstelle zu Nullstelle einzeln integrieren und Beträge addieren.']],
    bild: function (t) {
      var f = function (x) { return 0.5 * x * x * x - 2 * x; }, F = function (x) { return x * x * x * x / 8 - x * x; };
      var b = lerp(-2, 2, teil(t, 0.08, 0.58)), k = Z.ks({ oben: 40, x: [-3, 3], y: [-2.5, 2.5], e: 46 }), s = k.achsen();
      s += k.flaeche(f, null, -2, Math.min(b, 0), '') + (b > 0 ? k.flaeche(f, null, 0, b, 'c2') : '') + k.kurve(f);
      var I = F(b) - F(-2), A = b <= 0 ? I : (F(0) - F(-2)) + Math.abs(F(b) - F(0));
      s += oben(k, '∫ von −2 bis ' + zahl(b, 1) + ' = ' + zahl(I, 2)) + oben(k, 'Fläche = ' + zahl(A, 2), 1, 'c2');
      return k.svg(s, 'Flächen über und unter der x-Achse');
    }
  });

  def('I5', {
    titel: 'Fläche zwischen zwei Graphen', dauer: 12,
    texte: [[0, 'Gesucht ist die Fläche zwischen f(x) = −x² + 4 und g(x) = x + 2. Zuerst die Schnittstellen bestimmen: f(x) = g(x) ergibt x = −2 und x = 1.'],
      [0.15, 'Die Fläche wird von links nach rechts überstrichen. An jeder Stelle ist die Höhe f(x) − g(x) (oberer minus unterer Graph).'],
      [0.75, 'A = ∫ von −2 bis 1 (f(x) − g(x)) dx = 4,5.']],
    bild: function (t) {
      var f = function (x) { return -x * x + 4; }, g = function (x) { return x + 2; }, b = lerp(-2, 1, teil(t, 0.15, 0.72));
      var k = Z.ks({ oben: 40, x: [-3.5, 2.5], y: [-1, 5], e: 44 }), s = k.achsen() + k.flaeche(f, g, -2, b, 'c2') + k.kurve(f) + k.kurve(g, 'c4');
      s += k.strecke(b, g(b), b, f(b), 'a-linie c2 dick') + k.punkt(-2, 0, '', 'c0') + k.punkt(-2, g(-2), '', 'c0') + k.punkt(1, g(1), '', 'c0');
      var D = function (x) { return -x * x * x / 3 - x * x / 2 + 2 * x; };
      s += k.text(1.7, f(1.7) + 0.3, 'f', 'a-text c1') + k.text(2.1, g(2.1) - 0.5, 'g', 'a-text c4');
      s += oben(k, 'f(' + zahl(b, 1) + ') − g(' + zahl(b, 1) + ') = ' + zahl(f(b) - g(b), 2)) + oben(k, 'Fläche bis hier: ' + zahl(D(b) - D(-2), 2), 1, 'c2');
      return k.svg(s, 'Fläche zwischen zwei Graphen');
    }
  });

  function integralfunktion(f, F, opt) {
    return function (t) {
      var x = lerp(opt.x[0], opt.x[1] - 0.05, teil(t, 0.05, 0.92)), a = opt.x[0];
      var k1 = Z.ks({ oben: 40, x: opt.x, y: opt.y1, ex: opt.ex, ey: opt.ey1, xName: opt.xn, yName: '' }), k2 = Z.ks({ x: opt.x, y: opt.y2, ex: opt.ex, ey: opt.ey2, oben: k1.H + 6, xName: opt.xn, yName: '', schrittY: opt.sy2, gitterY: opt.sy2 });
      var s = k1.achsen() + k1.flaeche(f, null, a, x, '') + k1.kurve(f) + k1.punkt(x, f(x), '', 'c1');
      s += k2.achsen() + k2.kurve(function (v) { return F(v) - F(a) + opt.start; }, 'c2', a, x, 160) + k2.punkt(x, F(x) - F(a) + opt.start, '', 'c2');
      s += Z.linie(k1.px(x), k1.py(0), k2.px(x), k2.py(F(x) - F(a) + opt.start), 'a-linie cm gestr duenn');
      s += Z.text(10, 18, opt.n1, 'a-marke') + Z.text(10, k1.H + 18, opt.n2 + zahl(F(x) - F(a) + opt.start, 1), 'a-marke c2');
      return Z.svg(k1.B, k2.H, s, 'Fläche unter einem Graphen und daraus entstehender Graph');
    };
  }
  def('I6', {
    titel: 'Die Integralfunktion sammelt Fläche', dauer: 14,
    texte: [[0, 'Oben: f(t) = 0,5t² − 2t + 1,5. Unten: I₀(x) = ∫₀ˣ f(t) dt, also die orientierte Fläche von 0 bis x.'],
      [0.15, 'Solange f positiv ist, kommt Fläche dazu: I₀ steigt.'],
      [0.3, 'Ab der Nullstelle von f wird Fläche abgezogen: I₀ fällt. Die Nullstelle von f mit Vorzeichenwechsel ist eine Extremstelle von I₀.'],
      [0.7, 'Es gilt I₀′(x) = f(x): f ist die Steigung von I₀.']],
    bild: integralfunktion(function (x) { return 0.5 * x * x - 2 * x + 1.5; }, function (x) { return x * x * x / 6 - x * x + 1.5 * x; },
      { x: [0, 4.8], y1: [-1, 3.6], y2: [-1, 3], ex: 58, ey1: 28, ey2: 32, sy2: 1, xn: 'x', start: 0, n1: 'f', n2: 'I₀(x) = ' })
  });
  def('I1', {
    titel: 'Vom Zufluss zum Bestand', dauer: 14,
    texte: [[0, 'Oben: Zuflussrate eines Wassertanks in m³ pro Stunde. Unten: Wassermenge im Tank. Am Anfang sind 2 m³ im Tank.'],
      [0.12, 'Fläche über der t-Achse ist Zufluss: Die Wassermenge steigt.'],
      [0.48, 'Ist die Rate negativ, fließt Wasser ab: Die Fläche zählt negativ, die Menge sinkt.'],
      [0.85, 'Endbestand = Anfangsbestand + orientierte Fläche unter der Rate.']],
    bild: integralfunktion(function (x) { return -0.5 * x * x + 2 * x; }, function (x) { return -x * x * x / 6 + x * x; },
      { x: [0, 5.5], y1: [-3, 2.5], y2: [0, 8], ex: 52, ey1: 26, ey2: 20, sy2: 2, xn: 't', start: 2, n1: 'Rate in m³/h', n2: 'Menge in m³: ' })
  });
  def('I2', {
    titel: 'Alle Stammfunktionen unterscheiden sich nur um eine Konstante', dauer: 12,
    texte: [[0, 'f(x) = x² − 1 hat die Stammfunktion F(x) = x³/3 − x + C. Für jedes C ist F′(x) = f(x).'],
      [0.25, 'Ändert sich C, wird der Graph nur nach oben oder unten verschoben. An derselben Stelle x haben alle Graphen dieselbe Steigung (parallele Tangenten).']],
    bild: function (t) {
      var C = folge(t, [[0.05, 0], [0.3, 2], [0.55, -2], [0.75, 1]]), k = Z.ks({ oben: 40, x: [-3, 3], y: [-4, 4], e: 40 }), s = k.achsen(), x0 = 1.5;
      var F = function (x) { return x * x * x / 3 - x; }, m = x0 * x0 - 1;
      [-2, -1, 0, 1, 2].forEach(function (c) { s += k.kurve(function (x) { return F(x) + c; }, 'cm duenn') + k.innen(Z.linie(k.px(x0 - 0.7), k.py(F(x0) + c - 0.7 * m), k.px(x0 + 0.7), k.py(F(x0) + c + 0.7 * m), 'a-linie c2 duenn')); });
      s += k.kurve(function (x) { return F(x) + C; }) + k.gerade(m, x0, F(x0) + C, 'g-kurve c2') + k.punkt(x0, F(x0) + C, '', 'c2');
      s += oben(k, 'F(x) = x³/3 − x' + (Math.abs(C) < 0.05 ? '' : Z.vz(C, 1))) + oben(k, 'F′(1,5) = f(1,5) = 1,25', 1, 'c2');
      return k.svg(s, 'Verschobene Stammfunktionen');
    }
  });

  /* ================= Rotationsvolumen und uneigentliches Integral (LK) ================= */
  def('K3', {
    titel: 'Ein Rotationskörper entsteht', dauer: 18,
    texte: [[0, 'Die Fläche unter f(x) = 0,5x + 1 zwischen x = 0 und x = 4 soll um die x-Achse gedreht werden.'],
      [0.1, 'Die Fläche dreht sich einmal ganz herum. Dabei entsteht ein Körper, hier ein Kegelstumpf.'],
      [0.48, 'Zum Berechnen wird der Körper in dünne Scheiben (Zylinder) zerlegt. Eine Scheibe an der Stelle x hat das Volumen π · f(x)² · Δx.'],
      [0.8, 'Je dünner die Scheiben, desto genauer. Im Grenzfall: V = π ∫₀⁴ (0,5x + 1)² dx = 52π/3 ≈ 54,45.']],
    bild: function (t) {
      var f = function (x) { return 0.5 * x + 1; }, a = 0, b = 4, ex = 52, ey = 34, c = 0.32, L = 34, M = 150;
      function P(x, rr, phi) { return [L + (x + 0.6) * ex + c * rr * ey * Math.sin(phi), M - rr * ey * Math.cos(phi)]; }
      var s = '', phi = 2 * PI * weich(teil(t, 0.1, 0.45)), n = 120, j, d;
      s += Z.pfeil(L - 10, M, L + 5.6 * ex, M, 'g-achse', 7) + Z.text(L + 5.6 * ex + 4, M - 8, 'x', 'g-achsname') + Z.linie(L + 0.6 * ex, M + 3 * ey + 20, L + 0.6 * ex, M - 3.4 * ey, 'g-achse duenn');
      for (j = 1; j <= 4; j++) s += Z.text(L + (j + 0.6) * ex, M + 15, j, 'g-zahl', 'middle');
      if (t < 0.48) {
        /* Mantellinien bis zum aktuellen Winkel, die drehende Fläche, Randellipsen */
        for (j = 1; j <= 12; j++) { var w = j * PI / 6; if (w > phi + 1e-6) break; s += Z.linie(P(a, f(a), w)[0], P(a, f(a), w)[1], P(b, f(b), w)[0], P(b, f(b), w)[1], 'a-linie c1 duenn blass'); }
        [a, b].forEach(function (x) { d = ''; for (var q = 0; q <= 60; q++) { var p = P(x, f(x), phi * q / 60); d += (q ? 'L' : 'M') + Z.r(p[0]) + ' ' + Z.r(p[1]); } s += Z.pfad(d, 'a-linie c1'); });
        var fl = [P(a, 0, 0)]; for (j = 0; j <= n; j++) { var xx = a + (b - a) * j / n; fl.push(P(xx, f(xx), phi)); } fl.push(P(b, 0, 0));
        s += Z.vieleck(fl, 'a-flaeche c2');
        if (phi > 2 * PI - 0.01) s += Z.vieleck([P(a, f(a), 0), P(b, f(b), 0), P(b, f(b), PI), P(a, f(a), PI)], 'a-flaeche c1 blass');
      } else {
        var ns = t < 0.62 ? 4 : t < 0.74 ? 8 : 16, dx = (b - a) / ns, V = 0;
        for (j = 0; j < ns; j++) {
          var x1 = a + j * dx, rr = f(x1 + dx / 2), A1 = P(x1, rr, 0), B1 = P(x1 + dx, rr, 0), A2 = P(x1, rr, PI), cx = (L + (x1 + 0.6) * ex), cx2 = L + (x1 + dx + 0.6) * ex;
          V += PI * rr * rr * dx;
          s += Z.vieleck([A1, B1, [B1[0], M + rr * ey], A2], 'a-flaeche c1 ' + (j === Math.floor(ns / 2) ? '' : 'blass'));
          s += Z.ellipse(cx, M, c * rr * ey, rr * ey, 'a-linie c1 duenn') + (j === ns - 1 ? Z.ellipse(cx2, M, c * rr * ey, rr * ey, 'a-linie c1 duenn') : '');
        }
        var xm = a + Math.floor(ns / 2) * dx + dx / 2;
        s += Z.text(L + (xm + 0.6) * ex, M - f(xm) * ey - 10, 'f(x)', 'a-text c2', 'middle') + Z.linie(L + (xm + 0.6) * ex, M, L + (xm + 0.6) * ex, M - f(xm) * ey, 'a-linie c2 dick');
        s += Z.text(10, 18, ns + ' Scheiben: V ≈ ' + zahl(V, 2), 'a-marke');
      }
      if (t < 0.48 || t > 0.8) { d = ''; for (j = 0; j <= n; j++) { var xk = -0.4 + 5.2 * j / n; var p = P(xk, f(xk), 0); d += (j ? 'L' : 'M') + Z.r(p[0]) + ' ' + Z.r(p[1]); } s += Z.pfad(d, 'g-kurve'); }
      if (t > 0.8) s += Z.text(10, 38, 'exakt: V = 52π/3 ≈ 54,45', 'a-marke c2');
      return Z.svg(360, 300, s, 'Fläche dreht sich um die x-Achse und bildet einen Körper');
    }
  });
  def('K3', {
    titel: 'Uneigentliches Integral: unendlich lange Fläche, endlicher Inhalt', dauer: 13,
    texte: [[0, 'Die Fläche unter f(x) = 1/x² beginnt bei x = 1. Die rechte Grenze b wandert immer weiter nach rechts.'],
      [0.15, 'Es gilt ∫₁ᵇ 1/x² dx = 1 − 1/b. Die Achse wird dabei immer weiter herausgezoomt.'],
      [0.7, 'Für b → ∞ geht 1/b gegen 0. Die Fläche wird nie größer als 1: ∫₁^∞ 1/x² dx = 1.']],
    bild: function (t) {
      var b = Math.pow(200, weich(teil(t, 0.1, 0.9))) * 1.5, X = Math.max(4, b * 1.2), st = X > 120 ? 50 : X > 40 ? 20 : X > 12 ? 5 : 1;
      var f = function (x) { return 1 / (x * x); }, k = Z.ks({ oben: 40, x: [0, X], y: [-0.2, 1.4], ex: 320 / X, ey: 150, schritt: st, ohneGitter: true });
      var s = k.achsen() + k.flaeche(f, null, 1, b, '') + k.kurve(f, '', 0.6, X, 400) + k.strecke(b, 0, b, f(b), 'a-linie c2 dick');
      s += oben(k, 'b = ' + zahl(b, 1)) + oben(k, '1 − 1/b = ' + zahl(1 - 1 / b, 4), 1, 'c2');
      return k.svg(s, 'Fläche unter 1 durch x Quadrat');
    }
  });

  /* ================= Exponentialfunktionen ================= */
  def(['E1', '10.6'], {
    titel: 'Exponentialfunktionen f(x) = bˣ', dauer: 12,
    texte: [[0, 'Alle Graphen von f(x) = bˣ gehen durch (0 | 1), denn b⁰ = 1. Der Graph kommt der x-Achse beliebig nahe, berührt sie aber nie.'],
      [0.1, 'Ist b > 1, wächst die Funktion: Pro Schritt nach rechts wird der Wert mit b multipliziert.'],
      [0.5, 'Bei b = 1 ist der Graph waagerecht. Ist 0 < b < 1, fällt die Funktion: exponentielle Abnahme.']],
    bild: function (t) {
      var b = folge(t, [[0.1, 1.5], [0.25, 2], [0.4, 3], [0.55, 1], [0.7, 0.5], [0.85, 0.7]]), k = Z.ks({ oben: 40, x: [-3, 3], y: [-1, 6], e: 38 }), f = function (x) { return Math.pow(b, x); };
      var s = k.achsen() + k.kurve(f) + k.punkt(0, 1, '(0 | 1)', 'c2', 'l');
      if (b > 1.05 || b < 0.95) s += k.strecke(1, f(1), 2, f(1), 'a-linie c2 gestr') + k.strecke(2, f(1), 2, f(2), 'a-linie c2 dick') + k.punkt(1, f(1), '', 'c0') + k.punkt(2, f(2), '', 'c0') + k.text(2.15, (f(1) + f(2)) / 2, '· ' + zahl(b, 2), 'a-text c2');
      s += oben(k, 'f(x) = ' + zahl(b, 2) + 'ˣ') + oben(k, b > 1.01 ? 'Wachstum' : b < 0.99 ? 'Abnahme' : 'konstant', 1, 'c2');
      return k.svg(s, 'Graph einer Exponentialfunktion');
    }
  });
  def('E4', {
    titel: 'Halbwertszeit', dauer: 13,
    texte: [[0, 'Zerfall: f(t) = 80 · e^(−0,35t). Nach jeder Halbwertszeit ist nur noch die Hälfte da.'],
      [0.15, 'T½ = ln(2) : 0,35 ≈ 1,98. Nach 1,98 sind es 40, nach weiteren 1,98 noch 20, dann 10 …'],
      [0.75, 'Die Halbwertszeit hängt nicht vom Startwert ab. Bei Wachstum heißt das Gegenstück Verdopplungszeit T₂ = ln(2) : k.']],
    bild: function (t) {
      var kk = 0.35, T = Math.log(2) / kk, f = function (x) { return 80 * Math.exp(-kk * x); }, x = lerp(0, 9.5, teil(t, 0.05, 0.85));
      var k = Z.ks({ oben: 40, x: [0, 10], y: [0, 90], ex: 32, ey: 2.6, schritt: 2, schrittY: 20, gitter: 1, gitterY: 10, xName: 't', yName: '' }), s = k.achsen() + k.kurve(f, '', 0, x, 160);
      for (var j = 1; j <= 4; j++) if (x >= j * T) s += k.strecke(0, f(j * T), j * T, f(j * T), 'a-linie c2 gestr') + k.strecke(j * T, 0, j * T, f(j * T), 'a-linie c2 gestr') + k.punkt(j * T, f(j * T), zahl(f(j * T), 0), 'c2');
      s += k.punkt(x, f(x), '', 'c1') + Z.text(k.B - 10, 18, 't = ' + zahl(x, 1) + '   f(t) = ' + zahl(f(x), 1), 'a-marke', 'end');
      return k.svg(s, 'Zerfallskurve mit Halbwertszeiten');
    }
  });

  /* ================= Sek I: Zuordnungen und Wachstum ================= */
  def('7.6', {
    titel: 'Proportional: Quotient bleibt gleich', dauer: 11,
    texte: [[0, 'Ein Kilogramm Äpfel kostet 3 €. Doppelt so viel Äpfel kosten doppelt so viel.'],
      [0.3, 'Alle Punkte liegen auf einer Geraden durch den Ursprung. Der Quotient Preis : Menge ist immer 3.']],
    bild: function (t) {
      var x = lerp(0.5, 5, teil(t, 0.05, 0.9)), k = Z.ks({ oben: 40, links: 6, x: [0, 6], y: [0, 18], ex: 50, ey: 12, schrittY: 3, gitterY: 3, xName: 'kg', yName: '€' }), s = k.achsen();
      for (var j = 1; j <= 5; j++) if (x >= j - 0.01) s += k.punkt(j, 3 * j, '', 'c2');
      s += k.innen(Z.pfad(k.pfadF(function (v) { return 3 * v; }, 0, x, 2), 'g-kurve')) + k.strecke(x, 0, x, 3 * x, 'a-linie cm gestr') + k.strecke(0, 3 * x, x, 3 * x, 'a-linie cm gestr') + k.punkt(x, 3 * x, '', 'c1');
      s += Z.text(60, 18, zahl(x, 1) + ' kg kosten ' + zahl(3 * x, 2) + ' €', 'a-marke') + Z.text(60, 38, zahl(3 * x, 2) + ' : ' + zahl(x, 1) + ' = 3', 'a-marke c2');
      return k.svg(s, 'Graph einer proportionalen Zuordnung');
    }
  });
  def('7.7', {
    titel: 'Antiproportional: Produkt bleibt gleich', dauer: 12,
    texte: [[0, 'Ein Rechteck hat immer den Flächeninhalt 12 cm². Wird die Breite x größer, muss die Höhe y kleiner werden.'],
      [0.25, 'Doppelte Breite heißt halbe Höhe. Das Produkt x · y ist immer 12.'],
      [0.6, 'Die Punkte (x | y) liegen auf einer Kurve, die sich den Achsen nähert (Hyperbel).']],
    bild: function (t) {
      var x = folge(t, [[0.05, 1], [0.25, 2], [0.45, 4], [0.65, 6], [0.85, 1.5]]), y = 12 / x;
      var k = Z.ks({ oben: 40, links: 8, x: [0, 7], y: [0, 13], ex: 46, ey: 20, schrittY: 2, gitterY: 1 }), s = k.achsen();
      s += k.innen(Z.vieleck([[k.px(0), k.py(0)], [k.px(x), k.py(0)], [k.px(x), k.py(y)], [k.px(0), k.py(y)]], 'a-flaeche c2'));
      if (t > 0.55) s += k.kurve(function (v) { return 12 / v; }, '', 0.9, 7, 120);
      s += k.punkt(x, y, '', 'c1') + Z.text(k.B - 10, 18, 'x = ' + zahl(x, 2) + '   y = ' + zahl(y, 2), 'a-marke', 'end') + Z.text(k.B - 10, 38, 'x · y = 12', 'a-marke c2', 'end');
      return k.svg(s, 'Rechtecke mit gleichem Flächeninhalt');
    }
  });
  def('10.5', {
    titel: 'Lineares und exponentielles Wachstum im Vergleich', dauer: 13,
    texte: [[0, 'Zwei Sparpläne mit 100 €: A bekommt jedes Jahr 20 € dazu (linear). B wächst jedes Jahr um 15 % (exponentiell, Faktor 1,15).'],
      [0.3, 'Linear: Jedes Jahr kommt derselbe Betrag dazu. Exponentiell: Jedes Jahr wird mit demselben Faktor multipliziert.'],
      [0.6, 'Am Anfang liegt A vorn. Nach etwa 9 Jahren überholt B, und der Abstand wächst immer schneller.']],
    bild: function (t) {
      var n = lerp(0, 14, teil(t, 0.05, 0.92)), k = Z.ks({ oben: 40, links: 14, x: [0, 15], y: [0, 750], ex: 22, ey: 0.32, schritt: 2, schrittY: 100, gitter: 1, gitterY: 100, xName: 'Jahr', yName: '€' });
      var A = function (x) { return 100 + 20 * x; }, B = function (x) { return 100 * Math.pow(1.15, x); }, s = k.achsen();
      s += k.kurve(A, 'c2', 0, n, 50) + k.kurve(B, '', 0, n, 80);
      for (var j = 0; j <= Math.floor(n); j++) s += k.punkt(j, A(j), '', 'c2') + k.punkt(j, B(j), '', 'c1');
      s += Z.text(60, 18, 'Jahr ' + zahl(Math.floor(n), 0) + ':', 'a-marke') + Z.text(60, 38, 'A ' + zahl(A(Math.floor(n)), 0) + ' €', 'a-marke c2') + Z.text(60, 58, 'B ' + zahl(B(Math.floor(n)), 0) + ' €', 'a-marke c1');
      return k.svg(s, 'Lineares und exponentielles Wachstum');
    }
  });
})(typeof self !== 'undefined' && self.Erklaer ? self.Erklaer : require('./erklaer.js'));
