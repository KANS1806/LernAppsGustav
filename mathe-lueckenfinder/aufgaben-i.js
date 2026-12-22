/* Aufgaben – Q1, Bereich „Integralrechnung“: I1 bis I7
   Stammfunktionen werden mit art 'stamm' geprüft (+C ist erlaubt). Flächen werden exakt (als Bruch) eingegeben. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, poly = H.poly, summe = H.summe, m = H.m, runde = H.runde,
      Br = H.Br, brTex = H.brTex, loesungen = H.loesungen,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function bruch(o) { o.loesung = brTex(o.loesung); return zahl(o); }           // exakter Wert, gekürzt
  function bw(b) { return b.n / b.d; }
  function bplus(a, b) { return Br(a.n * b.d + b.n * a.d, a.d * b.d); }
  function bminus(a, b) { return bplus(a, Br(-b.n, b.d)); }
  function bmal(a, k) { return Br(a.n * k, a.d); }
  /* Summe mit Bruch-Koeffizienten: [[Br, 'x^2'], …] */
  function bsumme(teile) {
    var s = '';
    teile.forEach(function (t) {
      var b = t[0], rest = t[1]; if (b.n === 0) return;
      var ab = Br(Math.abs(b.n), b.d), c = rest ? (ab.n === ab.d ? '' : brTex(ab)) + rest : brTex(ab);
      s += (b.n < 0 ? '-' : (s ? '+' : '')) + c;
    });
    return s || '0';
  }
  function pw(k, x) { return runde(k.reduce(function (s, c) { return s * x + c; }, 0), 6); }
  /* Stammfunktion eines Polynoms mit ganzen Koeffizienten (höchster zuerst) als Bruch-Koeffizienten */
  function stammK(k) { var n = k.length - 1; return k.map(function (c, i) { return Br(c, n - i + 1); }).concat([Br(0, 1)]); }
  function bpoly(bk, v) { v = v || 'x'; var n = bk.length - 1; return bsumme(bk.map(function (b, i) { var e = n - i; return [b, e === 0 ? '' : v + H.hoch(e)]; })); }
  function bpw(bk, x) { var n = bk.length - 1, s = Br(0, 1); bk.forEach(function (b, i) { s = bplus(s, Br(b.n * Math.pow(x, n - i), b.d)); }); return s; }
  function stamm(o) { o.art = 'stamm'; if (o.variable) o.nachVariable = o.variable; o.bausteine = o.bausteine || ['x', 'hoch2', 'hoch', 'bruch']; return term(o); }
  function integ(a, b, f, v) { return '\\int_{' + a + '}^{' + b + '}' + f + '\\,\\mathrm{d}' + (v || 'x'); }
  function grenzen(F, a, b) { return '\\left[' + F + '\\right]_{' + a + '}^{' + b + '}'; }
  var BAU_T = ['t', 'hoch2', 'hoch', 'bruch'];

  /* ================= I1 Rekonstruktion von Beständen ================= */
  A.thema('I1', {
    kurz: 'Kennst du die <b>Änderungsrate</b> (zum Beispiel Zufluss in Liter pro Minute), dann ist die Änderung des Bestands der <b>orientierte Flächeninhalt</b> unter dem Graphen der Rate. Flächen über der t-Achse zählen positiv (Zufluss), Flächen darunter negativ (Abfluss). Endbestand = Anfangsbestand + Änderung.' + ' Ist die Rate nicht konstant, schätzt du mit Rechtecken ab: Die <b>Untersumme</b> nimmt in jedem Streifen den kleinsten, die <b>Obersumme</b> den größten Wert. Solche Produktsummen schreibt man mit dem <b>Summenzeichen</b>, zum Beispiel ' + m('\\sum_{i=1}^{4}r(i)\\cdot 1=r(1)+r(2)+r(3)+r(4)') + '.',
    beispiel: { aufgabe: 'In ein Becken mit 10 m³ fließen 2 Stunden lang 3 m³ pro Stunde, dann 1 Stunde lang 4 m³ pro Stunde ab. Wie viel Wasser ist danach im Becken?', loesung: m('10+2\\cdot 3+1\\cdot(-4)=12') + ', also 12 m³.' },
    arten: [
      function (st) {                          /* stückweise konstante Rate */
        var r1 = aus([2, 3, 4, 5]), r2 = aus([-3, -2, -1, 1, 2]), t1 = aus([2, 3, 4]), t2 = aus([2, 3, 4]), B0 = aus([5, 10, 20, 30]), T = t1 + t2;
        var bild = Grafik.plot({ x: [0, 8], y: [Math.min(0, r2) - 1, 6], einheit: 30, strecken: [{ x1: 0, y1: r1, x2: t1, y2: r1, kl: 'dick' }, { x1: t1, y1: r2, x2: T, y2: r2, kl: 'dick' }],
          flaechen: [{ f: function () { return r1; }, a: 0, b: t1 }, { f: function () { return r2; }, a: t1, b: T }], titel: 'Zuflussrate in m³ pro Stunde' });
        return aufgabe(st, { text: 'Die Grafik zeigt die Zuflussrate in ein Becken (in m³ pro Stunde, ' + m('t') + ' in Stunden). Zu Beginn sind ' + B0 + ' m³ im Becken. Wie viel Wasser ist nach ' + T + ' Stunden im Becken?', bild: bild,
          schritte: [S('Erster Abschnitt', 'Wie viel m³ ändert sich der Bestand in den ersten ' + t1 + ' Stunden?', wert({ praefix: t1 + '\\cdot ' + r1 + '=', loesung: r1 * t1, einheit: 'm³' })),
                     S('Zweiter Abschnitt', 'Wie viel m³ ändert sich der Bestand danach? Ein Abfluss zählt negativ.', wert({ praefix: '', loesung: r2 * t2, einheit: 'm³' }))],
          ziel: wert({ titel: 'Endbestand berechnen', frage: 'Addiere zum Anfangsbestand.', praefix: 'B(' + T + ')=', loesung: B0 + r1 * t1 + r2 * t2, einheit: 'm³' }),
          tipps: ['Änderung = Rate · Zeit, also die Rechteckfläche.', 'Im zweiten Abschnitt: ' + m(t2 + '\\cdot ' + kl(r2) + '=' + (r2 * t2)) + '.'],
          weg: ['B(' + T + ')=' + B0 + '+' + (r1 * t1) + vz(r2 * t2) + '=' + (B0 + r1 * t1 + r2 * t2) + '\\ \\text{m}^3'] });
      },
      function (st) {                          /* linear fallende Rate: Trapez */
        var a = aus([4, 5, 6]), b = ganz(1, a - 1), T = aus([2, 4, 6]), B0 = aus([5, 10, 20, 50]), d = (a + b) / 2 * T;
        var bild = Grafik.plot({ x: [0, 7], y: [-1, 7], einheit: 30, kurven: [{ f: function (t) { return t <= T + 1e-9 ? a + (b - a) * t / T : NaN; } }],
          flaechen: [{ f: function (t) { return a + (b - a) * t / T; }, a: 0, b: T }], titel: 'Zuflussrate in m³ pro Stunde' });
        return aufgabe(st, { text: 'Die Zuflussrate in einen Tank sinkt in ' + T + ' Stunden gleichmäßig von ' + a + ' auf ' + b + ' m³ pro Stunde. Zu Beginn sind ' + B0 + ' m³ im Tank. Wie viel ist nach ' + T + ' Stunden im Tank?', bild: bild,
          schritte: [S('Mittlere Rate', 'Die Fläche ist ein Trapez. Berechne den Mittelwert der beiden Raten.', wert({ praefix: '\\frac{' + a + '+' + b + '}{2}=', loesung: (a + b) / 2 })),
                     S('Zugeflossene Menge', 'Multipliziere mit der Zeit.', wert({ praefix: '', loesung: d, einheit: 'm³' }))],
          ziel: wert({ titel: 'Endbestand berechnen', frage: 'Addiere zum Anfangsbestand.', praefix: 'B(' + T + ')=', loesung: B0 + d, einheit: 'm³' }),
          tipps: ['Trapezfläche: ' + m('\\frac{a+c}{2}\\cdot h') + '.', 'Zugeflossen: ' + m(dez((a + b) / 2) + '\\cdot ' + T + '=' + dez(d)) + ' m³.'],
          weg: ['\\frac{' + a + '+' + b + '}{2}\\cdot ' + T + '=' + dez(d), 'B(' + T + ')=' + B0 + '+' + dez(d) + '=' + dez(B0 + d) + '\\ \\text{m}^3'] });
      },
      function (st) {                          /* Graph der Rate deuten */
        var t0 = aus([2, 3, 4]), r = function (t) { return t0 - t; };
        var bild = Grafik.plot({ x: [0, 6], y: [-4, 4], einheit: 34, kurven: [{ f: r }], titel: 'Zuflussrate in Liter pro Minute' });
        return aufgabe(st, { text: 'Der Graph zeigt die Zuflussrate eines Wasserbehälters in den ersten 6 Minuten. Wann ist am meisten Wasser im Behälter?', bild: bild,
          schritte: [S('Zunahme erkennen', 'Wann nimmt die Wassermenge zu?', wahl({ optionen: [{ tex: '0<t<' + t0 }, { tex: t0 + '<t<6' }, { html: 'in allen 6 Minuten' }] }))],
          ziel: mitTitel(wahl({ optionen: [{ tex: 't=' + t0 }, { tex: 't=0' }, { tex: 't=6' }] }), 'Maximum deuten', 'Wann ist die Wassermenge am größten?'),
          tipps: ['Positive Rate: Der Bestand nimmt zu. Negative Rate: Er nimmt ab.', 'Der Bestand ist am größten, wenn die Rate von positiv zu negativ wechselt.'],
          weg: [{ text: 'Bis t = ' + t0 + ' ist die Rate positiv, danach negativ. Also ist bei t = ' + t0 + ' am meisten Wasser im Behälter.' }] });
      },
      function (st) {                          /* Unter- und Obersumme */
        var a = aus([0.25, 0.5, 1]), c = aus([0, 1, 2]), f = function (x) { return a * x * x + c; }, U = f(0) + f(1) + f(2) + f(3), O = f(1) + f(2) + f(3) + f(4);
        var str = []; [0, 1, 2, 3].forEach(function (i) { str.push({ x1: i, y1: f(i), x2: i + 1, y2: f(i) }, { x1: i + 1, y1: 0, x2: i + 1, y2: f(i + 1) }, { x1: i, y1: f(i + 1), x2: i + 1, y2: f(i + 1) }); });
        var ft = summe([[a, 't^2'], [c, '']]);
        var bild = Grafik.plot({ x: [0, 4.5], y: [-0.5, f(4) + 1], einheit: f(4) > 10 ? 18 : 30, kurven: [{ f: function (t) { return t >= 0 && t <= 4 ? f(t) : NaN; } }], strecken: str,
          flaechen: [0, 1, 2, 3].map(function (i) { return { f: function () { return f(i); }, a: i, b: i + 1 }; }), titel: 'Untersumme (Fläche) und Obersumme (obere Rechtecke)' });
        return aufgabe(st, { text: 'Die Zuflussrate in einen Tank ist ' + m('r(t)=' + ft) + ' (in m³ pro Stunde, ' + m('t') + ' in Stunden). Schätze die zugeflossene Menge in den ersten 4 Stunden mit 4 Rechtecken der Breite 1 ab: unten mit der Untersumme, oben mit der Obersumme.', bild: bild,
          schritte: [S('Höhen der Untersumme', 'Die Rate steigt. Welche Funktionswerte sind die Rechteckhöhen der Untersumme?', wahl({ optionen: [{ tex: 'r(0),\\ r(1),\\ r(2),\\ r(3)' }, { tex: 'r(1),\\ r(2),\\ r(3),\\ r(4)' }, { tex: 'r(0),\\ r(2),\\ r(4)' }] }))],
          ziel: [wert({ titel: 'Untersumme', frage: 'Berechne ' + m('U_4=1\\cdot\\left(r(0)+r(1)+r(2)+r(3)\\right)') + '.', praefix: 'U_4=', loesung: U, einheit: 'm³' }),
                 wert({ titel: 'Obersumme', frage: 'Berechne ' + m('O_4=1\\cdot\\left(r(1)+r(2)+r(3)+r(4)\\right)') + '.', praefix: 'O_4=', loesung: O, einheit: 'm³' })],
          tipps: ['Die Rate steigt. Bei der Untersumme nimmst du in jedem Streifen den kleinsten Wert, also den linken Rand. Bei der Obersumme den größten, also den rechten Rand.', 'Funktionswerte: ' + m([0, 1, 2, 3, 4].map(function (i) { return 'r(' + i + ')=' + dez(f(i)); }).join(',\\ ')) + '.'],
          weg: ['U_4=' + [0, 1, 2, 3].map(function (i) { return dez(f(i)); }).join('+') + '=' + dez(U), 'O_4=' + [1, 2, 3, 4].map(function (i) { return dez(f(i)); }).join('+') + '=' + dez(O), { text: 'Die zugeflossene Menge liegt zwischen ' + dezText(U) + ' m³ und ' + dezText(O) + ' m³. Mit schmaleren Streifen wird die Schätzung genauer.' }] });
      },
      function (st) {                          /* Produktsumme mit Summenzeichen */
        var a = aus([1, 2, 3]), b = ganz(-2, 3), n = aus([3, 4, 5]), dx = aus([0.5, 2]), werte = [], s = 0;
        for (var i = 1; i <= n; i++) { werte.push(a * i + b); s += a * i + b; }
        var inn = summe([[a, 'i'], [b, '']]), j = ganz(2, n);
        return aufgabe(st, { text: 'Produktsummen schreibt man kurz mit dem Summenzeichen. Berechne die Summe ' + m('S') + '.', gegeben: 'S=\\sum_{i=1}^{' + n + '}\\left(' + inn + '\\right)\\cdot ' + dez(dx),
          schritte: [S('Einen Summanden bestimmen', 'Setze ' + m('i=' + j) + ' ein. Wie heißt dieser Summand?', wert({ praefix: '\\left(' + inn.replace(/i/g, '\\cdot ' + j).replace(/^\\cdot /, '') + '\\right)\\cdot ' + dez(dx) + '=', loesung: (a * j + b) * dx })),
                     S('Klammerwerte addieren', 'Addiere die Klammerwerte für ' + m('i=1') + ' bis ' + m('i=' + n) + '.', wert({ praefix: werte.map(function (w) { return kl(w); }).join('+') + '=', loesung: s }))],
          ziel: wert({ titel: 'Summe berechnen', frage: 'Berechne den Wert der Summe.', praefix: 'S=', loesung: s * dx }),
          tipps: [m('\\sum_{i=1}^{' + n + '}') + ' heißt: Setze nacheinander ' + m('i=1,2,\\ldots,' + n) + ' ein und addiere alle Summanden.', 'Der Faktor ' + m(dez(dx)) + ' (die Streifenbreite) steckt in jedem Summanden. Du kannst ihn ausklammern: ' + m(dez(dx) + '\\cdot(' + werte.join('+') + ')') + '.'],
          weg: ['\\sum_{i=1}^{' + n + '}\\left(' + inn + '\\right)\\cdot ' + dez(dx) + '=' + dez(dx) + '\\cdot\\left(' + werte.map(function (w) { return kl(w); }).join('+') + '\\right)=' + dez(dx) + '\\cdot ' + s + '=' + dez(s * dx)] });
      }
    ]
  });

  /* ================= I2 Stammfunktionen ================= */
  var BAU_I = ['x', 'hoch2', 'hoch', 'bruch', 'sin', 'cos'];
  A.thema('I2', {
    kurz: m('F') + ' ist eine <b>Stammfunktion</b> von ' + m('f') + ', wenn ' + m("F'=f") + '. Regeln: ' + m('x^n\\to\\frac{1}{n+1}x^{n+1}') + ', Faktoren bleiben stehen, Summen einzeln. ' + m('\\sin(x)\\to-\\cos(x)') + ', ' + m('\\cos(x)\\to\\sin(x)') + '. Jede Stammfunktion kann man um eine Konstante ' + m('C') + ' verschieben.',
    beispiel: { aufgabe: 'Bestimme eine Stammfunktion von ' + m('f(x)=6x^2-4x+1') + '.', loesung: m('F(x)=2x^3-2x^2+x') + ' (oder mit ' + m('+C') + ').' },
    arten: [
      function (st) {                          /* Stammfunktion einer Summe */
        var n = aus([2, 3, 4]), a = ohneNull(-6, 6), trig = muenze(), b = ohneNull(-5, 5), c = ganz(-5, 5);
        var t1 = summe([[a, 'x' + H.hoch(n)]]), F1 = bsumme([[Br(a, n + 1), 'x' + H.hoch(n + 1)]]);
        var t2 = trig ? (b === 1 ? '' : b === -1 ? '-' : b) + (muenze() ? '\\cos(x)' : '\\sin(x)') : summe([[b, 'x'], [c, '']]);
        var F2 = trig ? (t2.indexOf('cos') >= 0 ? t2.replace('\\cos', '\\sin') : summe([[-b, 'X']]).replace('X', '\\cos(x)')) : bsumme([[Br(b, 2), 'x^2'], [Br(c, 1), 'x']]);
        var plus = function (s, t) { return s + (t.charAt(0) === '-' ? '' : '+') + t; };
        return aufgabe(st, { text: 'Bestimme eine Stammfunktion.', gegeben: 'f(x)=' + plus(t1, t2),
          schritte: [S('Ersten Teil integrieren', 'Bestimme eine Stammfunktion von ' + m(t1) + '.', stamm({ praefix: '', loesung: F1, bausteine: BAU_I })),
                     S('Zweiten Teil integrieren', 'Bestimme eine Stammfunktion von ' + m(t2) + '.', stamm({ praefix: '', loesung: F2, bausteine: BAU_I }))],
          ziel: stamm({ titel: 'Stammfunktion angeben', frage: 'Gib ' + m('F(x)') + ' an.', praefix: 'F(x)=', loesung: plus(F1, F2), bausteine: BAU_I }),
          tipps: [m('x^' + n + '\\to\\frac{1}{' + (n + 1) + '}x^' + (n + 1)) + '. Der Faktor ' + m(a) + ' bleibt stehen.', trig ? m('\\sin(x)\\to-\\cos(x)') + ' und ' + m('\\cos(x)\\to\\sin(x)') + '.' : m('x\\to\\frac{1}{2}x^2') + ' und eine Zahl ' + m('c\\to cx') + '.'],
          weg: ['F(x)=' + plus(F1, F2)] });
      },
      function (st) {                          /* Stammfunktion durch einen Punkt */
        var a = ohneNull(-2, 2), b = ganz(-3, 3), c = ohneNull(-4, 4), C = ohneNull(-6, 6), x0 = ganz(-2, 2);
        var F0 = [a, b, c, 0], y0 = pw(F0, x0) + C, f = poly([3 * a, 2 * b, c]);
        return aufgabe(st, { text: 'Bestimme die Stammfunktion ' + m('F') + ' von ' + m('f') + ', deren Graph durch ' + m('P(' + x0 + '\\,|\\,' + dez(y0) + ')') + ' geht.', gegeben: 'f(x)=' + f,
          schritte: [S('Stammfunktion bilden', 'Bestimme eine Stammfunktion (noch ohne ' + m('C') + ').', stamm({ praefix: 'F(x)=', loesung: poly(F0) })),
                     S('Konstante bestimmen', 'Setze ' + m('P') + ' in ' + m('F(x)=' + poly(F0) + '+C') + ' ein. Wie groß ist ' + m('C') + '?', wert({ praefix: 'C=', loesung: C }))],
          ziel: term({ titel: 'Stammfunktion angeben', frage: 'Gib die gesuchte Stammfunktion an.', praefix: 'F(x)=', loesung: poly(F0.slice(0, 3).concat([C])) }),
          tipps: ['Allgemein: ' + m('F(x)=' + poly(F0) + '+C') + '.', m('F(' + x0 + ')=' + dez(pw(F0, x0)) + '+C=' + dez(y0)) + '.'],
          weg: ['F(x)=' + poly(F0) + '+C', 'F(' + x0 + ')=' + dez(pw(F0, x0)) + '+C=' + dez(y0) + '\\ \\Rightarrow\\ C=' + C, 'F(x)=' + poly(F0.slice(0, 3).concat([C]))] });
      },
      function (st) {                          /* Stammfunktion prüfen */
        var n = aus([2, 3, 4]), a = aus([2, 3, 4, 5, 6, -2, -3, -4]), ok = muenze(), k = ohneNull(-5, 5);
        var kf = ok ? Br(a, n + 1) : Br(a, n), F = bsumme([[kf, 'x' + H.hoch(n + 1)], [Br(k, 1), '']]), Fs = bsumme([[bmal(kf, n + 1), 'x' + H.hoch(n)]]);
        return aufgabe(st, { text: 'Ist ' + m('F') + ' eine Stammfunktion von ' + m('f(x)=' + summe([[a, 'x' + H.hoch(n)]])) + '?', gegeben: 'F(x)=' + F,
          schritte: [S('F ableiten', 'Leite ' + m('F') + ' ab.', term({ praefix: "F'(x)=", loesung: Fs }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, ' + m("F'=f") + '.', ok: ok }, { html: 'Nein, ' + m("F'\\neq f") + '.', ok: !ok }] }), 'Vergleichen', 'Ist ' + m('F') + ' eine Stammfunktion von ' + m('f') + '?'),
          tipps: ['Prüfe, ob ' + m("F'(x)=f(x)") + ' gilt.', 'Die Konstante ' + m(k) + ' fällt beim Ableiten weg.'],
          weg: ["F'(x)=" + Fs, { text: ok ? 'F′ = f, also ist F eine Stammfunktion.' : 'F′ ≠ f, also ist F keine Stammfunktion.' }] });
      }
    ]
  });

  /* ================= I3 Bestimmtes Integral und Hauptsatz ================= */
  A.thema('I3', {
    kurz: 'Der <b>Hauptsatz</b> sagt: Ist ' + m('F') + ' eine Stammfunktion von ' + m('f') + ', dann ist ' + m('\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)') + '. Regeln: ' + m('\\int_b^a f=-\\int_a^b f') + ', ' + m('\\int_a^b f+\\int_b^c f=\\int_a^c f') + ', Faktoren darf man vor das Integral ziehen.',
    beispiel: { aufgabe: 'Berechne ' + m(integ(1, 2, '3x^2')) + '.', loesung: m(grenzen('x^3', 1, 2) + '=8-1=7') + '.' },
    arten: [
      function (st) {                          /* Integral eines Polynoms */
        var c = ohneNull(-2, 2), d = ganz(-3, 3), e = ohneNull(-4, 4), p, q;
        do { p = ganz(-2, 2); q = ganz(-1, 3); } while (q <= p || p === 0);
        var F = [c, d, e, 0], f = poly([3 * c, 2 * d, e]), Fq = pw(F, q), Fp = pw(F, p);
        return aufgabe(st, { text: 'Berechne das Integral.', gegeben: integ(p, q, '\\left(' + f + '\\right)'),
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion ' + m('F') + '.', stamm({ praefix: 'F(x)=', loesung: poly(F) })),
                     S('Obere Grenze', 'Berechne ' + m('F(' + q + ')') + '.', wert({ praefix: 'F(' + q + ')=', loesung: Fq })),
                     S('Untere Grenze', 'Berechne ' + m('F(' + p + ')') + '.', wert({ praefix: 'F(' + p + ')=', loesung: Fp }))],
          ziel: wert({ titel: 'Integral berechnen', frage: 'Berechne ' + m('F(' + q + ')-F(' + p + ')') + '.', praefix: integ(p, q, 'f(x)') + '=', loesung: Fq - Fp }),
          tipps: [m('F(x)=' + poly(F)) + '.', m(integ(p, q, 'f(x)') + '=F(' + q + ')-F(' + p + ')') + '.'],
          weg: [grenzen(poly(F), p, q) + '=' + dez(Fq) + '-' + kl(Fp) + '=' + dez(Fq - Fp)] });
      },
      function (st) {                          /* obere Grenze gesucht */
        var k = aus([2, 4, 6]), b = ganz(1, 5), Aw = k * b * b / 2;
        return aufgabe(st, { text: 'Bestimme ' + m('b>0') + ' so, dass ' + m(integ(0, 'b', k + 'x') + '=' + Aw) + ' gilt.',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m(k + 'x') + '.', stamm({ praefix: 'F(x)=', loesung: (k / 2 === 1 ? '' : k / 2) + 'x^2' })),
                     S('Gleichung aufstellen', 'Es gilt ' + m('F(b)-F(0)=' + Aw) + '. Wie groß ist ' + m('b^2') + '?', wert({ praefix: 'b^2=', loesung: b * b }))],
          ziel: wert({ titel: 'b angeben', frage: 'Gib ' + m('b>0') + ' an.', praefix: 'b=', loesung: b }),
          tipps: [m(integ(0, 'b', k + 'x') + '=' + (k / 2 === 1 ? '' : k / 2) + 'b^2') + '.', 'Löse ' + m((k / 2 === 1 ? '' : k / 2) + 'b^2=' + Aw) + ' und nimm die positive Lösung.'],
          weg: [(k / 2 === 1 ? '' : k / 2) + 'b^2=' + Aw + '\\ \\Rightarrow\\ b^2=' + (b * b), 'b=' + b] });
      },
      function (st) {                          /* Integralregeln */
        var a = ganz(-3, 0), b = a + ganz(1, 3), c = b + ganz(1, 3), P = ohneNull(-6, 8), Q = ohneNull(-6, 8), k = aus([2, 3, 4, -2]);
        if (P + Q === 0) Q += 2;
        return aufgabe(st, { text: 'Es gilt ' + m(integ(a, b, 'f(x)') + '=' + P) + ' und ' + m(integ(b, c, 'f(x)') + '=' + Q) + '. Berechne mit den Integralregeln.',
          schritte: [S('Grenzen vertauschen', 'Berechne ' + m(integ(b, a, 'f(x)')) + '.', wert({ praefix: integ(b, a, 'f(x)') + '=', loesung: -P })),
                     S('Intervalle zusammenfügen', 'Berechne ' + m(integ(a, c, 'f(x)')) + '.', wert({ praefix: integ(a, c, 'f(x)') + '=', loesung: P + Q }))],
          ziel: wert({ titel: 'Faktor herausziehen', frage: 'Berechne ' + m(integ(a, c, k + 'f(x)')) + '.', praefix: integ(a, c, k + 'f(x)') + '=', loesung: k * (P + Q) }),
          tipps: ['Vertauschen der Grenzen ändert das Vorzeichen.', m(integ(a, c, 'f') + '=' + integ(a, b, 'f') + '+' + integ(b, c, 'f')) + ', und ' + m(k) + ' darf vor das Integral.'],
          weg: [integ(b, a, 'f(x)') + '=' + (-P), integ(a, c, 'f(x)') + '=' + P + vz(Q) + '=' + (P + Q), integ(a, c, k + 'f(x)') + '=' + k + '\\cdot ' + kl(P + Q) + '=' + (k * (P + Q))] });
      }
    ]
  });

  /* ================= I4 Flächen zwischen Graph und x-Achse ================= */
  A.thema('I4', {
    lk: 'Im LK auch <b>uneigentliche Integrale</b> (eine Grenze geht gegen unendlich) und das Volumen von <b>Rotationskörpern</b>: ' + m('V=\\pi\\int_a^b f(x)^2\\,\\mathrm{d}x') + '. Übungen dazu findest du im Thema <b>K3</b>.',
    kurz: 'Ein Integral zählt Flächen unter der x-Achse negativ. Für den <b>Flächeninhalt</b> bestimmst du zuerst die Nullstellen im Intervall, integrierst dann <b>abschnittsweise</b> von Nullstelle zu Nullstelle und addierst die <b>Beträge</b>.',
    beispiel: { aufgabe: 'Wie groß ist die Fläche zwischen dem Graphen von ' + m('f(x)=x^2-1') + ' und der x-Achse über ' + m('[0;2]') + '?', loesung: 'Nullstelle ' + m('x=1') + '. ' + m(integ(0, 1, 'f') + '=-\\frac{2}{3}') + ', ' + m(integ(1, 2, 'f') + '=\\frac{4}{3}') + '. Fläche ' + m('\\frac{2}{3}+\\frac{4}{3}=2') + '.' },
    arten: [
      function (st) {                          /* Fläche zwischen den Nullstellen einer Parabel */
        var d = aus([2, 3, 4]), r1 = ganz(-3, 3 - d), r2 = r1 + d, k = [-1, r1 + r2, -r1 * r2], F = stammK(k), Aw = Br(d * d * d, 6);
        var f = function (x) { return pw(k, x); };
        var bild = Grafik.plot({ x: [-4, 4], y: [-2, 5], einheit: 32, kurven: [{ f: f }], flaechen: [{ f: f, a: r1, b: r2 }], titel: 'Graph von f mit Fläche' });
        return aufgabe(st, { text: 'Berechne den Inhalt der Fläche, die der Graph von ' + m('f') + ' mit der x-Achse einschließt. Gib ihn exakt an.', gegeben: 'f(x)=' + poly(k), bild: bild,
          schritte: loesungen([r1, r2], { was: 'Nullstelle' }).concat([S('Stammfunktion', 'Bestimme eine Stammfunktion.', stamm({ praefix: 'F(x)=', loesung: bpoly(F) }))]),
          ziel: bruch({ titel: 'Flächeninhalt berechnen', frage: 'Berechne ' + m(integ(r1, r2, 'f(x)')) + '.', praefix: 'A=', loesung: Aw }),
          tipps: ['Die Nullstellen sind die Grenzen. Löse ' + m(poly(k) + '=0') + '.', m('A=F(' + r2 + ')-F(' + r1 + ')') + ' mit ' + m('F(x)=' + bpoly(F)) + '.'],
          weg: ['x_1=' + r1 + ',\\ x_2=' + r2, 'A=' + grenzen(bpoly(F), r1, r2) + '=' + brTex(Aw)] });
      },
      function (st) {                          /* Vorzeichenwechsel im Intervall */
        var par = aus([[1, 2], [1, 3], [2, 3]]), r = par[0], q = par[1], k = [1, 0, -r * r], F = stammK(k);
        var A1 = Br(2 * r * r * r, 3), A2 = bminus(bpw(F, q), bpw(F, r)), f = function (x) { return x * x - r * r; };
        var bild = Grafik.plot({ x: [-1, 4], y: [-5, 6], einheit: 26, kurven: [{ f: f }], flaechen: [{ f: f, a: 0, b: q }], titel: 'Graph von f mit Flächenstücken' });
        return aufgabe(st, { text: 'Berechne den Inhalt der Fläche zwischen dem Graphen von ' + m('f') + ' und der x-Achse über dem Intervall ' + m('[0;' + q + ']') + '. Gib ihn exakt an.', gegeben: 'f(x)=' + poly(k), bild: bild,
          schritte: [S('Nullstelle im Intervall', 'Wo schneidet der Graph die x-Achse im Intervall?', wert({ praefix: 'x=', loesung: r })),
                     S('Erstes Flächenstück', 'Berechne den Betrag von ' + m(integ(0, r, 'f(x)')) + '.', bruch({ praefix: 'A_1=', loesung: A1 })),
                     S('Zweites Flächenstück', 'Berechne ' + m(integ(r, q, 'f(x)')) + '.', bruch({ praefix: 'A_2=', loesung: A2 }))],
          ziel: bruch({ titel: 'Gesamtfläche', frage: 'Addiere die Flächenstücke.', praefix: 'A=', loesung: bplus(A1, A2) }),
          tipps: ['Stammfunktion: ' + m('F(x)=' + bpoly(F)) + '.', m(integ(0, r, 'f(x)') + '=' + brTex(Br(-A1.n, A1.d))) + ' ist negativ: Nimm den Betrag.'],
          weg: ['x=' + r, 'A_1=\\left|' + grenzen(bpoly(F), 0, r) + '\\right|=' + brTex(A1), 'A_2=' + grenzen(bpoly(F), r, q) + '=' + brTex(A2), 'A=' + brTex(bplus(A1, A2))] });
      },
      function (st) {                          /* Integral null, Fläche nicht */
        var b = aus([1, 2]), c = b === 1 ? aus([2, 4, 8]) : aus([0.5, 1, 2]), A1 = runde(c * Math.pow(b, 4) / 4, 4);
        var f = function (x) { return c * x * x * x; }, ft = (c === 1 ? '' : dez(c)) + 'x^3';
        return aufgabe(st, { text: 'Berechne das Integral und den Flächeninhalt zwischen dem Graphen und der x-Achse über ' + m('[-' + b + ';' + b + ']') + '.', gegeben: 'f(x)=' + ft,
          bild: Grafik.plot({ x: [-3, 3], y: [-Math.max(4, Math.ceil(c * b * b * b)), Math.max(4, Math.ceil(c * b * b * b))], einheit: Math.min(30, 120 / Math.max(4, Math.ceil(c * b * b * b))), kurven: [{ f: f }], flaechen: [{ f: f, a: -b, b: b }], titel: 'Graph von f' }),
          schritte: [S('Integral berechnen', 'Berechne ' + m(integ(-b, b, ft)) + '.', wert({ praefix: integ(-b, b, ft) + '=', loesung: 0 })),
                     S('Rechtes Flächenstück', 'Berechne ' + m(integ(0, b, ft)) + '.', wert({ praefix: integ(0, b, ft) + '=', loesung: A1 }))],
          ziel: wert({ titel: 'Flächeninhalt', frage: 'Wie groß ist die ganze Fläche?', praefix: 'A=', loesung: 2 * A1 }),
          tipps: ['Der Graph ist punktsymmetrisch: Die Flächen links und rechts sind gleich groß, haben aber verschiedene Vorzeichen.', 'Stammfunktion: ' + m('F(x)=' + bsumme([[Br(c * 4, 16), 'x^4']])) + '.'],
          weg: [integ(-b, b, ft) + '=0', integ(0, b, ft) + '=' + dez(A1), 'A=2\\cdot ' + dez(A1) + '=' + dez(2 * A1)] });
      }
    ]
  });

  /* ================= I5 Flächen zwischen zwei Graphen ================= */
  function zweiGraphen(gerade) {
    var d = aus([1, 2, 3]), r1 = ganz(-2, 2 - d), r2 = r1 + d, b = ganz(-2, 2), c = ganz(-2, 1);
    var fk = [1, b, c], gk = gerade ? [0, b + r1 + r2, c - r1 * r2] : [-1, b + 2 * (r1 + r2), c - 2 * r1 * r2];
    var dk = [gk[0] - fk[0], gk[1] - fk[1], gk[2] - fk[2]], F = stammK(dk), Aw = bminus(bpw(F, r2), bpw(F, r1));
    return { fk: fk, gk: gk, dk: dk, F: F, r1: r1, r2: r2, A: Aw, f: function (x) { return pw(fk, x); }, g: function (x) { return pw(gk, x); } };
  }
  function i5Art(gerade) {
    return function (st) {
      var Z = zweiGraphen(gerade), gT = gerade ? poly(Z.gk.slice(1)) : poly(Z.gk);
      var bild = Grafik.plot({ x: [-4, 4], y: [-4, 6], einheit: 28, kurven: [{ f: Z.f }, { f: Z.g, kl: 'k2' }], flaechen: [{ f: Z.g, g: Z.f, a: Z.r1, b: Z.r2 }], titel: 'Graphen von f und g' });
      return aufgabe(st, { text: 'Berechne den Inhalt der Fläche, die die Graphen von ' + m('f') + ' und ' + m('g') + ' einschließen. Gib ihn exakt an.', gegeben: 'f(x)=' + poly(Z.fk) + ',\\quad g(x)=' + gT, bild: bild,
        schritte: [S('Differenzfunktion', 'Bilde ' + m('d(x)=g(x)-f(x)') + ' und fasse zusammen.', term({ praefix: 'd(x)=', loesung: poly(Z.dk), form: ['zusammengefasst'] }))]
          .concat(loesungen([Z.r1, Z.r2], { was: 'Lösung' }).map(function (s, i) { s.titel = i ? 'Größere Schnittstelle' : 'Kleinere Schnittstelle'; s.frage = i ? 'Gib die größere Schnittstelle an.' : 'Löse ' + m('d(x)=0') + '. Gib zuerst die kleinere Schnittstelle an.'; return s; })),
        ziel: bruch({ titel: 'Flächeninhalt berechnen', frage: 'Integriere ' + m('d') + ' zwischen den Schnittstellen.', praefix: 'A=', loesung: Z.A }),
        tipps: ['Die Schnittstellen sind die Nullstellen von ' + m('d(x)=' + poly(Z.dk)) + '.', 'Stammfunktion von ' + m('d') + ': ' + m('D(x)=' + bpoly(Z.F)) + '.'],
        weg: ['d(x)=' + poly(Z.dk), 'x_1=' + Z.r1 + ',\\ x_2=' + Z.r2, 'A=' + grenzen(bpoly(Z.F), Z.r1, Z.r2) + '=' + brTex(Z.A)] });
    };
  }
  A.thema('I5', {
    kurz: 'Die Fläche zwischen zwei Graphen berechnest du mit der <b>Differenzfunktion</b> ' + m('d(x)=g(x)-f(x)') + '. Ihre Nullstellen sind die <b>Schnittstellen</b> der Graphen. Dann gilt ' + m('A=\\left|\\int_{x_1}^{x_2} d(x)\\,\\mathrm{d}x\\right|') + ' (bei mehreren Schnittstellen abschnittsweise).',
    beispiel: { aufgabe: 'Fläche zwischen ' + m('f(x)=x^2') + ' und ' + m('g(x)=2x') + '.', loesung: m('d(x)=2x-x^2') + ', Schnittstellen 0 und 2. ' + m(grenzen('x^2-\\frac{1}{3}x^3', 0, 2) + '=4-\\frac{8}{3}=\\frac{4}{3}') + '.' },
    arten: [i5Art(true), i5Art(false)]
  });

  /* ================= I6 Integralfunktion ================= */
  A.thema('I6', {
    kurz: 'Die <b>Integralfunktion</b> ' + m('I_a(x)=\\int_a^x f(t)\\,\\mathrm{d}t') + ' gibt den orientierten Flächeninhalt von ' + m('a') + ' bis ' + m('x') + ' an. Es gilt ' + m('I_a(a)=0') + ' und ' + m("I_a'(x)=f(x)") + ': Wo ' + m('f') + ' positiv ist, steigt ' + m('I_a') + '. Eine Nullstelle von ' + m('f') + ' mit Vorzeichenwechsel ist eine Extremstelle von ' + m('I_a') + '.',
    beispiel: { aufgabe: 'Bestimme ' + m('I_1(x)=\\int_1^x 2t\\,\\mathrm{d}t') + '.', loesung: m('I_1(x)=\\left[t^2\\right]_1^x=x^2-1') + '.' },
    arten: [
      function (st) {                          /* Term der Integralfunktion */
        var c = ohneNull(-3, 3), d = ganz(-4, 4), a = ohneNull(-2, 2), F = [c, d, 0], Fa = pw(F, a);
        var f = poly([2 * c, d], 't');
        return aufgabe(st, { text: 'Bestimme einen Term der Integralfunktion ohne Integralzeichen.', gegeben: 'I_{' + a + '}(x)=' + integ(a, 'x', '\\left(' + f + '\\right)', 't'),
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m('f(t)=' + f) + '.', stamm({ praefix: 'F(t)=', loesung: poly(F, 't'), variable: 't', bausteine: BAU_T })),
                     S('Untere Grenze einsetzen', 'Berechne ' + m('F(' + a + ')') + '.', wert({ praefix: 'F(' + a + ')=', loesung: Fa }))],
          ziel: term({ titel: 'Integralfunktion angeben', frage: 'Es gilt ' + m('I_{' + a + '}(x)=F(x)-F(' + a + ')') + '.', praefix: 'I_{' + a + '}(x)=', loesung: poly([c, d, -Fa]) }),
          tipps: [m('F(t)=' + poly(F, 't')) + '.', m('I_{' + a + '}(x)=F(x)-F(' + a + ')=' + poly(F) + '-' + kl(Fa)) + '.'],
          weg: [grenzen(poly(F, 't'), a, 'x') + '=' + poly(F) + '-' + kl(Fa) + '=' + poly([c, d, -Fa])] });
      },
      function (st) {                          /* Graph von f deuten */
        var r = aus([-2, -1, 1, 2]), s = aus([1, -1]), f = function (x) { return s * (x - r); }, a = r > 0 ? -2 : 2;
        var bild = Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 34, kurven: [{ f: f }], titel: 'Graph von f' });
        var art = s > 0 ? 'Tiefpunkt' : 'Hochpunkt';
        return aufgabe(st, { text: 'Der Graph zeigt ' + m('f') + '. Betrachte ' + m('I_{' + a + '}(x)=\\int_{' + a + '}^{x} f(t)\\,\\mathrm{d}t') + '.', bild: bild,
          schritte: [S('Sichere Nullstelle', 'Wo hat ' + m('I_{' + a + '}') + ' auf jeden Fall eine Nullstelle?', wahl({ optionen: [{ tex: 'x=' + a }, { tex: 'x=' + r }, { tex: 'x=0' }] }))],
          ziel: mitTitel(wahl({ optionen: [{ html: m('I_{' + a + '}') + ' hat bei ' + m('x=' + r) + ' einen ' + art + '.' }, { html: m('I_{' + a + '}') + ' hat bei ' + m('x=' + r) + ' einen ' + (s > 0 ? 'Hochpunkt' : 'Tiefpunkt') + '.' }, { html: m('I_{' + a + '}') + ' hat bei ' + m('x=' + a) + ' einen ' + art + '.' }] }),
            'Extremstelle deuten', 'Welche Aussage stimmt?'),
          tipps: [m('I_a(a)=\\int_a^a f(t)\\,\\mathrm{d}t=0') + '.', m("I_{" + a + "}'=f") + '. Wechselt ' + m('f') + ' von negativ zu positiv, hat ' + m('I') + ' einen Tiefpunkt.'],
          weg: [{ text: 'I(' + dezText(a) + ') = 0. Bei x = ' + dezText(r) + ' wechselt f das Vorzeichen ' + (s > 0 ? 'von − nach +' : 'von + nach −') + ', also hat I dort einen ' + art + '.' }] });
      },
      function (st) {                          /* Steigung der Integralfunktion */
        var c = ohneNull(-2, 2), d = ganz(-3, 3), e = ganz(-3, 3), a = ganz(-2, 2), x0 = ohneNull(-2, 2), f = poly([c, d, e], 't'), w0 = pw([c, d, e], x0);
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen von ' + m('I_{' + a + '}') + ' an der Stelle ' + m('x=' + x0) + '.', gegeben: 'I_{' + a + '}(x)=' + integ(a, 'x', '\\left(' + f + '\\right)', 't'),
          schritte: [S('Ableitung der Integralfunktion', 'Was gilt für ' + m("I_{" + a + "}'(x)") + '?', wahl({ optionen: [{ tex: "I_{" + a + "}'(x)=f(x)" }, { tex: "I_{" + a + "}'(x)=f'(x)" }, { tex: "I_{" + a + "}'(x)=F(x)" }] }))],
          ziel: wert({ titel: 'Steigung berechnen', frage: 'Berechne die Steigung.', praefix: "I_{" + a + "}'(" + x0 + ')=', loesung: w0 }),
          tipps: ['Hauptsatz: Die Integralfunktion ist eine Stammfunktion von ' + m('f') + '.', 'Also ist die Steigung ' + m('f(' + x0 + ')') + '.'],
          weg: ["I_{" + a + "}'(x)=f(x)", "I_{" + a + "}'(" + x0 + ')=f(' + x0 + ')=' + dez(w0)] });
      }
    ]
  });

  /* ================= I7 Gesamtbestand und Mittelwert ================= */
  var SACH7 = [
    { was: 'Wasser fließt in ein Becken', frage: 'Wie viel Wasser fließt insgesamt hinein?', rate: 'Zuflussrate', ein: 'm³', zeit: 'Stunden', proZeit: 'm³ pro Stunde' },
    { was: 'Besucher betreten einen Freizeitpark', frage: 'Wie viele Besucher kommen insgesamt?', rate: 'Ankunftsrate', ein: 'Besucher', zeit: 'Stunden', proZeit: 'Besucher pro Stunde', faktor: 100 },
    { was: 'Öl wird in einen Tank gepumpt', frage: 'Wie viel Öl wird insgesamt gepumpt?', rate: 'Pumprate', ein: 'Liter', zeit: 'Minuten', proZeit: 'Liter pro Minute' }
  ];
  A.thema('I7', {
    kurz: 'Ist ' + m('r(t)') + ' eine Änderungsrate, dann ist ' + m('\\int_a^b r(t)\\,\\mathrm{d}t') + ' die <b>Gesamtänderung</b> im Zeitraum. Bestand: ' + m('B(b)=B(a)+\\int_a^b r(t)\\,\\mathrm{d}t') + '. Der <b>Mittelwert</b> einer Funktion auf ' + m('[a;b]') + ' ist ' + m('\\overline{m}=\\frac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x') + '.',
    beispiel: { aufgabe: 'Mittelwert von ' + m('f(x)=x^2') + ' auf ' + m('[0;3]') + '.', loesung: m('\\frac{1}{3}\\int_0^3 x^2\\,\\mathrm{d}x=\\frac{1}{3}\\cdot 9=3') + '.' },
    arten: [
      function (st) {                          /* Gesamtmenge */
        var K = aus(SACH7), T = aus([3, 6]), k = (K.faktor || 1) * (T === 3 ? aus([2, 4]) : aus([1, 2])), rk = [-k, k * T, 0], F = stammK(rk), ges = bpw(F, T);
        return aufgabe(st, { text: K.was + '. Die ' + K.rate + ' ist ' + m('r(t)=' + poly(rk, 't')) + ' (' + m('t') + ' in ' + K.zeit + ', ' + m('r') + ' in ' + K.proZeit + ', ' + m('0\\leq t\\leq ' + T) + '). ' + K.frage,
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m('r') + '.', stamm({ praefix: 'R(t)=', loesung: bpoly(F, 't'), variable: 't', bausteine: BAU_T }))],
          ziel: bruch({ titel: 'Gesamtmenge berechnen', frage: 'Berechne ' + m(integ(0, T, 'r(t)', 't')) + '.', praefix: '', loesung: ges, einheit: K.ein }),
          tipps: ['Die Gesamtmenge ist das Integral der Rate.', m('R(t)=' + bpoly(F, 't')) + '. Rechne ' + m('R(' + T + ')-R(0)') + '.'],
          weg: [integ(0, T, 'r(t)', 't') + '=' + grenzen(bpoly(F, 't'), 0, T) + '=' + brTex(ges)] });
      },
      function (st) {                          /* Mittelwert */
        var c = aus([1, 2, 3]), d = ganz(0, 10), b = aus([1, 2, 3]), I = c * b * b * b + d * b, mw = c * b * b + d;
        var ft = poly([3 * c, 0, d]);
        return aufgabe(st, { text: 'Bestimme den Mittelwert der Funktion ' + m('f') + ' auf dem Intervall ' + m('[0;' + b + ']') + '.', gegeben: 'f(x)=' + ft,
          schritte: [S('Integral', 'Berechne ' + m(integ(0, b, 'f(x)')) + '.', wert({ praefix: integ(0, b, 'f(x)') + '=', loesung: I }))],
          ziel: wert({ titel: 'Mittelwert berechnen', frage: 'Teile durch die Intervalllänge.', praefix: '\\overline{m}=', loesung: mw }),
          tipps: ['Stammfunktion: ' + m('F(x)=' + poly([c, 0, d, 0])) + '.', m('\\overline{m}=\\frac{1}{' + b + '}\\cdot ' + I) + '.'],
          weg: [integ(0, b, 'f(x)') + '=' + I, '\\overline{m}=\\frac{' + I + '}{' + b + '}=' + mw] });
      },
      function (st) {                          /* Bestand nach einer Zeit */
        var a = aus([4, 6, 8, 10]), b = aus([1, 2]), T = aus([2, 4, 6]), B0 = aus([20, 50, 100]), d = a * T - b * T * T / 2;
        return aufgabe(st, { text: 'Ein Tank enthält zu Beginn ' + B0 + ' Liter. Die Zuflussrate ist ' + m('r(t)=' + poly([-b, a], 't')) + ' (Liter pro Minute, ' + m('t') + ' in Minuten). Wie viel Liter sind nach ' + T + ' Minuten im Tank?',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m('r') + '.', stamm({ praefix: 'R(t)=', loesung: bpoly(stammK([-b, a]), 't'), variable: 't', bausteine: BAU_T })),
                     S('Änderung', 'Berechne ' + m(integ(0, T, 'r(t)', 't')) + '.', wert({ praefix: integ(0, T, 'r(t)', 't') + '=', loesung: d, einheit: 'Liter' }))],
          ziel: wert({ titel: 'Bestand berechnen', frage: 'Addiere zum Anfangsbestand.', praefix: 'B(' + T + ')=', loesung: B0 + d, einheit: 'Liter' }),
          tipps: [m('B(' + T + ')=B(0)+' + integ(0, T, 'r(t)', 't')) + '.', m('R(t)=' + bpoly(stammK([-b, a]), 't')) + '.'],
          weg: [integ(0, T, 'r(t)', 't') + '=' + grenzen(bpoly(stammK([-b, a]), 't'), 0, T) + '=' + dez(d), 'B(' + T + ')=' + B0 + vz(d) + '=' + dez(B0 + d)] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
