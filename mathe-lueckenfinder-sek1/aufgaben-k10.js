/* Aufgaben – Klasse 10: 10.4 bis 10.8 und Ergänzungen zu 10.2 (Schulinterner Lehrplan Jg. 10 G/E, Westermann Mathematik 10).
   10.1, 10.2 und 10.3 kommen aus aufgaben-grundlagen.js. */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, mische = H.mische, m = H.m, runde = H.runde,
      ggt = H.ggt, Br = H.Br, brTex = H.brTex, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, bzahl = U.bzahl, rund = U.rund, jaNein = U.jaNein, textWahl = U.textWahl;
  var GRAD = Math.PI / 180;
  function fr(z, n) { return '\\frac{' + z + '}{' + n + '}'; }
  function frT(z, n) { var b = Br(z, n); return b.d === 1 ? String(b.n) : b.n + '/' + b.d; }

  /* ================= 10.2 Ergänzung ================= */
  if (A.THEMEN['10.2']) {
    A.THEMEN['10.2'].ekurs = 'Gleichungen mit x² und x (zum Beispiel ' + m('x^2-2x-24=0') + ') löst du im E-Kurs mit der p-q-Formel ' + m('x_{1,2}=-\\frac{p}{2}\\pm\\sqrt{\\left(\\frac{p}{2}\\right)^2-q}') + '. Im G-Kurs reichen rein quadratische Gleichungen wie ' + m('x^2=49') + '.';
    A.THEMEN['10.2'].arten.unshift(function (st) {      /* x² = c, Sachkontext Quadrat */
      var a = ganz(2, 20), F = a * a;
      return aufgabe(st, { text: 'Ein quadratisches Beet hat einen Flächeninhalt von ' + F + ' m². Wie lang ist eine Seite?',
        schritte: [S('Gleichung', 'Welche Gleichung passt? x ist die Seitenlänge.', wahl({ optionen: [{ tex: 'x^2=' + F, ok: true }, { tex: '4x=' + F }, { tex: '2x=' + F }] }))],
        ziel: ganzzahl({ titel: 'Seitenlänge', frage: 'Löse die Gleichung. Eine Länge ist positiv.', praefix: 'x=', loesung: String(a), einheit: 'm' }),
        tipps: ['Flächeninhalt eines Quadrats: Seite mal Seite.', 'Ziehe die Wurzel aus ' + F + '.'],
        weg: ['x^2=' + F, 'x=\\sqrt{' + F + '}=' + a] });
    });
  }

  /* ================= 10.4 Sinussatz und Kosinussatz (E) ================= */
  function dreieck(al, be, o) { o.A = al; o.B = be; o.C = 180 - al - be; return B.dreieckW(o); }
  A.thema('10.4', {
    kurz: 'In jedem Dreieck gilt der Sinussatz ' + m('\\frac{a}{\\sin\\alpha}=\\frac{b}{\\sin\\beta}=\\frac{c}{\\sin\\gamma}') + ' und der Kosinussatz ' + m('c^2=a^2+b^2-2ab\\cos\\gamma') + '. Sinussatz: wenn du eine Seite und den gegenüberliegenden Winkel kennst. Kosinussatz: wenn zwei Seiten und der eingeschlossene Winkel oder alle drei Seiten gegeben sind.',
    beispiel: { aufgabe: 'a = 5 cm, b = 7 cm, γ = 60°. Berechne c.', loesung: m('c^2=25+49-70\\cdot 0{,}5=39') + ', ' + m('c\\approx 6{,}2') + ' cm.' },
    arten: [
      function (st) {                          /* Sinussatz Seite */
        var al = ganz(6, 16) * 5, be = ganz(6, 16) * 5; if (al + be > 160) be = 160 - al;
        var a = ganz(4, 12), b = a * Math.sin(be * GRAD) / Math.sin(al * GRAD);
        return aufgabe(st, { text: 'Berechne die Seite b. Runde auf eine Nachkommastelle.', bild: dreieck(al, be, { ta: 'α = ' + al + '°', tb: 'β = ' + be + '°', sa: 'a = ' + a + ' cm', sb: 'b = ?' }),
          schritte: [S('Satz wählen', 'Gegeben sind a, α und β. Welcher Satz passt?', textWahl(['Sinussatz', 'Kosinussatz', 'Satz des Pythagoras'], 0)),
                     S('Umstellen', 'Welche Formel ergibt sich für b?', wahl({ optionen: [{ tex: 'b=\\frac{a\\cdot\\sin\\beta}{\\sin\\alpha}', ok: true }, { tex: 'b=\\frac{a\\cdot\\sin\\alpha}{\\sin\\beta}' }, { tex: 'b=a\\cdot\\sin\\beta' }] }))],
          ziel: rund({ titel: 'Seite b', frage: 'Berechne b.', praefix: 'b\\approx', loesung: b, einheit: 'cm' }, 1),
          tipps: [m('\\frac{b}{\\sin\\beta}=\\frac{a}{\\sin\\alpha}'), 'Taschenrechner auf DEG (Grad) stellen.'],
          weg: ['b=\\frac{' + a + '\\cdot\\sin ' + be + '°}{\\sin ' + al + '°}\\approx ' + tz(b, 1) + '\\text{ cm}'] });
      },
      function (st) {                          /* Kosinussatz Seite */
        var a = ganz(3, 12), b = ganz(3, 12), ga = aus([30, 40, 50, 60, 70, 80, 100, 110, 120, 130]), c2 = a * a + b * b - 2 * a * b * Math.cos(ga * GRAD), c = Math.sqrt(c2);
        var al = Math.asin(a * Math.sin(ga * GRAD) / c) / GRAD; if (a * a > b * b + c2) al = 180 - al;
        return aufgabe(st, { text: 'Berechne die Seite c. Runde auf eine Nachkommastelle.', bild: dreieck(al, 180 - al - ga, { tc: 'γ = ' + ga + '°', sa: 'a = ' + a + ' cm', sb: 'b = ' + b + ' cm', sc: 'c = ?' }),
          schritte: [S('Satz wählen', 'Gegeben sind zwei Seiten und der eingeschlossene Winkel. Welcher Satz passt?', textWahl(['Sinussatz', 'Kosinussatz', 'Satz des Pythagoras'], 1)),
                     S('c² berechnen', 'Berechne ' + m('c^2=a^2+b^2-2ab\\cos\\gamma') + '. Runde auf zwei Nachkommastellen.', rund({ praefix: 'c^2\\approx', loesung: c2 }, 2))],
          ziel: rund({ titel: 'Seite c', frage: 'Ziehe die Wurzel.', praefix: 'c\\approx', loesung: c, einheit: 'cm' }, 1),
          tipps: ['Der Kosinussatz ist ein erweiterter Pythagoras.', m('c^2=' + a + '^2+' + b + '^2-2\\cdot ' + a + '\\cdot ' + b + '\\cdot\\cos ' + ga + '°')],
          weg: ['c=\\sqrt{' + a + '^2+' + b + '^2-2\\cdot ' + a + '\\cdot ' + b + '\\cdot\\cos ' + ga + '°}\\approx ' + tz(c, 1) + '\\text{ cm}'] });
      },
      function (st) {                          /* Kosinussatz Winkel */
        var a, b, c; do { a = ganz(3, 10); b = ganz(3, 10); c = ganz(3, 12); } while (a + b <= c || a + c <= b || b + c <= a || (a === b && b === c) || a * a + b * b === c * c);
        var cg = (a * a + b * b - c * c) / (2 * a * b), ga = Math.acos(cg) / GRAD, al = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / GRAD;
        return aufgabe(st, { text: 'Ein Dreieck hat die Seiten a = ' + a + ' cm, b = ' + b + ' cm und c = ' + c + ' cm. Berechne den Winkel γ. Runde auf eine Nachkommastelle.', bild: dreieck(al, 180 - al - ga, { tc: 'γ = ?', sa: 'a = ' + a + ' cm', sb: 'b = ' + b + ' cm', sc: 'c = ' + c + ' cm' }),
          schritte: [S('Kosinus berechnen', 'Stelle den Kosinussatz nach ' + m('\\cos\\gamma') + ' um und berechne. Runde auf vier Nachkommastellen.', rund({ praefix: '\\cos\\gamma=\\frac{a^2+b^2-c^2}{2ab}\\approx', loesung: cg }, 4))],
          ziel: rund({ titel: 'Winkel', frage: 'Berechne γ mit der cos⁻¹-Taste.', praefix: '\\gamma\\approx', loesung: ga, einheit: '°' }, 1),
          tipps: [m('\\cos\\gamma=\\frac{a^2+b^2-c^2}{2ab}'), 'Dann ' + m('\\gamma=\\cos^{-1}(\\ldots)') + '.'],
          weg: ['\\cos\\gamma=\\frac{' + a + '^2+' + b + '^2-' + c + '^2}{2\\cdot ' + a + '\\cdot ' + b + '}\\approx ' + tz(cg, 4), '\\gamma\\approx ' + tz(ga, 1) + '°'] });
      }
    ]
  });

  /* ================= 10.5 Lineares und exponentielles Wachstum ================= */
  A.thema('10.5', {
    kurz: 'Lineares Wachstum: In jedem Schritt kommt gleich viel dazu (gleiche Differenzen), ' + m('y=d\\cdot x+a') + '. Exponentielles Wachstum: In jedem Schritt wird mit demselben Faktor q multipliziert (gleiche Quotienten), ' + m('y=a\\cdot q^x') + '. Bei Wachstum um p % ist ' + m('q=1+\\frac{p}{100}') + ', bei Abnahme um p % ist ' + m('q=1-\\frac{p}{100}') + '.',
    beispiel: { aufgabe: '2000 € werden 5 Jahre mit 3 % verzinst.', loesung: m('2000\\cdot 1{,}03^5\\approx 2318{,}55') + ' €.' },
    arten: [
      function (st) {                          /* linear */
        var a = ganz(2, 30) * 10, d = ganz(2, 25), n = ganz(3, 12);
        return aufgabe(st, { text: 'Ein Wasserbecken enthält ' + a + ' Liter. Pro Minute fließen ' + d + ' Liter hinzu. Wie viel Wasser ist nach ' + n + ' Minuten im Becken?',
          schritte: [S('Art erkennen', 'Welche Art von Wachstum ist das?', textWahl(['linear', 'exponentiell'], 0)), S('Zunahme', 'Wie viel Liter kommen in ' + n + ' Minuten dazu?', ganzzahl({ praefix: n + '\\cdot ' + d + '=', loesung: String(n * d), einheit: 'l' }))],
          ziel: ganzzahl({ titel: 'Bestand', frage: 'Wie viel Wasser ist im Becken?', loesung: String(a + n * d), einheit: 'l' }),
          tipps: ['Gleicher Zuwachs pro Minute: linear.', m('y=' + d + '\\cdot x+' + a)],
          weg: ['y=' + d + '\\cdot ' + n + '+' + a + '=' + (a + n * d)] });
      },
      function (st) {                          /* exponentiell, Zinseszins */
        var K = ganz(2, 20) * 500, p = aus([1.5, 2, 2.5, 3, 4, 5]), n = ganz(3, 10), q = 1 + p / 100, E = K * Math.pow(q, n);
        return aufgabe(st, { text: tt(K) + ' € werden ' + n + ' Jahre lang mit ' + tt(p) + ' % Zinseszins angelegt. Wie hoch ist das Kapital danach? Runde auf Cent.',
          schritte: [S('Wachstumsfaktor', 'Mit welchem Faktor q wächst das Kapital pro Jahr?', dzahl({ praefix: 'q=', loesung: runde(q, 4) })),
                     S('Formel', 'Welche Rechnung passt?', wahl({ optionen: [{ tex: tz(K) + '\\cdot ' + tz(q) + '^{' + n + '}', ok: true }, { tex: tz(K) + '\\cdot ' + tz(q) + '\\cdot ' + n }, { tex: tz(K) + '+' + n + '\\cdot ' + tz(p) }] }))],
          ziel: rund({ titel: 'Endkapital', frage: 'Berechne das Kapital.', praefix: 'K_{' + n + '}\\approx', loesung: E, einheit: '€' }, 2),
          tipps: ['Zinseszins: Jedes Jahr wird mit q multipliziert.', m('K_n=K_0\\cdot q^n')],
          weg: ['K_{' + n + '}=' + tz(K) + '\\cdot ' + tz(q) + '^{' + n + '}\\approx ' + tz(E, 2) + '\\text{ €}'] });
      },
      function (st) {                          /* Tabelle: linear oder exponentiell */
        var typ = ganz(0, 1), a = ganz(2, 9) * (typ ? 2 : 10), d = ganz(3, 15), q = aus([2, 3]), ys = [0, 1, 2, 3].map(function (x) { return typ ? a * Math.pow(q, x) : a + d * x; });
        return aufgabe(st, { text: 'Welche Art von Wachstum zeigt die Tabelle?', bild: H.tafel([[['x'], '0', '1', '2', '3'], [['y']].concat(ys.map(String))]),
          schritte: [S('Differenzen', 'Sind alle Differenzen zwischen aufeinanderfolgenden y-Werten gleich?', jaNein(!typ)), S('Quotienten', 'Sind alle Quotienten aufeinanderfolgender y-Werte gleich?', jaNein(!!typ))],
          ziel: wahl({ titel: 'Entscheiden', frage: 'Welches Wachstum liegt vor?', festeReihenfolge: true, optionen: [{ html: 'linear', ok: !typ }, { html: 'exponentiell', ok: !!typ }] }),
          tipps: ['Gleiche Differenzen: linear. Gleiche Quotienten: exponentiell.', 'Rechne ' + ys[1] + ' − ' + ys[0] + ' und ' + ys[1] + ' : ' + ys[0] + '.'],
          weg: [{ text: typ ? 'Der Faktor ist immer ' + q + ': exponentiell.' : 'Es kommt immer ' + d + ' dazu: linear.' }] });
      },
      function (st) {                          /* Halbwertszeit */
        var N = aus([800, 1600, 3200, 6400, 1000, 2000]), T = ganz(2, 12), k = ganz(2, 4), E = N / Math.pow(2, k);
        return aufgabe(st, { text: 'Von einem radioaktiven Stoff sind ' + N + ' mg vorhanden. Die Halbwertszeit beträgt ' + T + ' Jahre. Wie viel ist nach ' + k * T + ' Jahren noch vorhanden?',
          schritte: [S('Anzahl Halbierungen', 'Wie oft halbiert sich die Menge in ' + k * T + ' Jahren?', ganzzahl({ praefix: k * T + ':' + T + '=', loesung: String(k) }))],
          ziel: ganzzahl({ titel: 'Restmenge', frage: 'Halbiere entsprechend oft.', loesung: String(E), einheit: 'mg' }),
          tipps: ['Halbwertszeit: Nach dieser Zeit ist nur noch die Hälfte da.', m(N + '\\cdot\\left(\\frac{1}{2}\\right)^{' + k + '}')],
          weg: [N + '\\cdot\\left(\\frac{1}{2}\\right)^{' + k + '}=' + E + '\\text{ mg}'] });
      }
    ]
  });

  /* ================= 10.6 Exponentialfunktionen (E) ================= */
  A.thema('10.6', {
    kurz: 'Eine Exponentialfunktion hat die Form ' + m('f(x)=a\\cdot b^x') + ' mit Anfangswert ' + m('a=f(0)') + ' und Wachstumsfaktor b > 0. Ist b > 1, wächst f; ist 0 < b < 1, nimmt f ab. Aus b liest du die prozentuale Änderung ab: b = 1,08 heißt +8 %, b = 0,9 heißt −10 %.',
    beispiel: { aufgabe: m('f(x)=5\\cdot 2^x') + ', berechne f(3).', loesung: m('5\\cdot 2^3=40') },
    arten: [
      function (st) {                          /* Funktionswert */
        var a = ganz(1, 9), b = aus([2, 3, 4]), x = ganz(1, 4); if (b === 4 && x > 3) x = 3;
        return aufgabe(st, { text: 'Berechne den Funktionswert f(' + x + ').', gegeben: 'f(x)=' + a + '\\cdot ' + b + '^x',
          schritte: [S('Potenz', 'Berechne zuerst ' + m(b + '^{' + x + '}') + '.', ganzzahl({ praefix: b + '^{' + x + '}=', loesung: String(Math.pow(b, x)) }))],
          ziel: ganzzahl({ titel: 'Funktionswert', frage: 'Multipliziere mit dem Anfangswert.', praefix: 'f(' + x + ')=', loesung: String(a * Math.pow(b, x)) }),
          tipps: ['Potenz vor Punkt.', m(a + '\\cdot ' + Math.pow(b, x))],
          weg: ['f(' + x + ')=' + a + '\\cdot ' + b + '^{' + x + '}=' + a * Math.pow(b, x)] });
      },
      function (st) {                          /* aus zwei Werten */
        var a = ganz(2, 12) * 10, b = aus([1.5, 2, 0.5, 1.2, 0.8, 3]), y1 = runde(a * b, 4);
        return aufgabe(st, { text: 'Eine Exponentialfunktion ' + m('f(x)=a\\cdot b^x') + ' hat die Werte f(0) = ' + a + ' und f(1) = ' + tt(y1) + '. Bestimme a und b.',
          ziel: [ganzzahl({ titel: 'Anfangswert', frage: 'Wie groß ist a?', praefix: 'a=', loesung: String(a) }), dzahl({ titel: 'Wachstumsfaktor', frage: 'Berechne ' + m('b=\\frac{f(1)}{f(0)}') + '.', praefix: 'b=', loesung: b })],
          schritte: [S('Anfangswert', 'Was gilt für f(0)?', wahl({ optionen: [{ tex: 'f(0)=a', ok: true }, { tex: 'f(0)=b' }, { tex: 'f(0)=0' }] }))],
          tipps: ['Für x = 0 ist ' + m('b^0=1') + '.', 'Von x = 0 zu x = 1 wird einmal mit b multipliziert.'],
          weg: ['a=' + a, 'b=' + tz(y1) + ':' + a + '=' + tz(b)] });
      },
      function (st) {                          /* Prozent aus b */
        var p = ganz(1, 9) * 3, zu = Math.random() < 0.5, b = runde(zu ? 1 + p / 100 : 1 - p / 100, 2), a = ganz(2, 9) * 100;
        return aufgabe(st, { text: 'Ein Bestand wird beschrieben durch ' + m('f(x)=' + a + '\\cdot ' + tz(b) + '^x') + ' (x in Jahren). Um wie viel Prozent ändert er sich pro Jahr?',
          schritte: [S('Wachstum oder Abnahme?', 'Ist b größer oder kleiner als 1?', textWahl(['größer: Wachstum', 'kleiner: Abnahme'], zu ? 0 : 1))],
          ziel: ganzzahl({ titel: 'Prozentsatz', frage: 'Um wie viel Prozent ' + (zu ? 'wächst' : 'sinkt') + ' der Bestand pro Jahr?', loesung: String(p), einheit: '%' }),
          tipps: ['Vergleiche b mit 1 = 100 %.', m(tz(b) + '=' + tt(b * 100) + '\\,\\%')],
          weg: [{ text: 'b = ' + tt(b) + ', also ' + (zu ? '+' : '−') + p + ' % pro Jahr.' }] });
      }
    ]
  });

  /* ================= 10.7 Pfadregeln ================= */
  A.thema('10.7', {
    kurz: 'Ein mehrstufiges Zufallsexperiment stellst du im Baumdiagramm dar. 1. Pfadregel (Produktregel): Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten entlang des Pfades. 2. Pfadregel (Summenregel): Gehören mehrere Pfade zu einem Ereignis, addierst du ihre Wahrscheinlichkeiten.',
    beispiel: { aufgabe: 'Zweimal würfeln. P(zweimal 6)?', loesung: m('\\frac{1}{6}\\cdot\\frac{1}{6}=\\frac{1}{36}') },
    arten: [
      function (st) {                          /* Produktregel Würfel/Münze */
        var typ = ganz(0, 1), p = typ ? [1, 2] : [1, 6], aug = ganz(1, 6), wort = typ ? 'zweimal Kopf' : 'zweimal eine ' + aug, ja = typ ? 'K' : String(aug), nein = typ ? 'Z' : 'keine ' + aug;
        return aufgabe(st, { text: (typ ? 'Eine Münze wird zweimal geworfen.' : 'Ein Würfel wird zweimal geworfen.') + ' Wie groß ist die Wahrscheinlichkeit für ' + wort + '?',
          bild: B.baum({ stufen: [[{ name: ja, p: '1/' + p[1] }, { name: nein, p: typ ? '1/2' : '5/6' }], [{ name: ja, p: '1/' + p[1] }, { name: nein, p: typ ? '1/2' : '5/6' }]] }),
          schritte: [S('Ein Wurf', 'Wie groß ist die Wahrscheinlichkeit bei einem Wurf?', bzahl({ loesung: fr(1, p[1]) }))],
          ziel: bzahl({ titel: 'Pfadwahrscheinlichkeit', frage: 'Multipliziere entlang des Pfades.', praefix: 'P=', loesung: fr(1, p[1] * p[1]) }),
          tipps: ['1. Pfadregel: Wahrscheinlichkeiten entlang des Pfades multiplizieren.', m(fr(1, p[1]) + '\\cdot ' + fr(1, p[1]))],
          weg: ['P=' + fr(1, p[1]) + '\\cdot ' + fr(1, p[1]) + '=' + fr(1, p[1] * p[1])] });
      },
      function (st) {                          /* mit Zurücklegen, Summenregel */
        var r = ganz(1, 5), b = ganz(1, 5), n = r + b, pRB = Br(r * b, n * n), pE = Br(2 * r * b, n * n);
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Es wird zweimal mit Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, genau eine rote Kugel zu ziehen?',
          bild: B.baum({ stufen: [[{ name: 'r', p: r + '/' + n }, { name: 'b', p: b + '/' + n }], [{ name: 'r', p: r + '/' + n }, { name: 'b', p: b + '/' + n }]] }),
          schritte: [S('Ein Pfad', 'Berechne P(rot, blau).', bzahl({ praefix: fr(r, n) + '\\cdot ' + fr(b, n) + '=', loesung: brTex(pRB) })),
                     S('Pfade zählen', 'Wie viele Pfade gehören zu „genau eine rote“?', ganzzahl({ loesung: '2' }))],
          ziel: bzahl({ titel: 'Summenregel', frage: 'Addiere die Pfadwahrscheinlichkeiten.', praefix: 'P=', loesung: brTex(pE) }),
          tipps: ['Pfade (r, b) und (b, r).', '2. Pfadregel: addieren.'],
          weg: ['P=' + fr(r, n) + '\\cdot ' + fr(b, n) + '+' + fr(b, n) + '\\cdot ' + fr(r, n) + '=' + brTex(pE)] });
      },
      function (st) {                          /* mindestens einmal (Gegenereignis) */
        var g = aus([[1, 4], [1, 5], [1, 3], [2, 5], [1, 6]]), q = g[1] - g[0], keinmal = Br(q * q, g[1] * g[1]), mind = Br(g[1] * g[1] - q * q, g[1] * g[1]);
        return aufgabe(st, { text: 'Ein Glücksrad zeigt mit der Wahrscheinlichkeit ' + m(fr(g[0], g[1])) + ' „Gewinn“. Es wird zweimal gedreht. Wie groß ist die Wahrscheinlichkeit, mindestens einmal zu gewinnen?',
          schritte: [S('Gegenereignis', 'Berechne P(keinmal Gewinn).', bzahl({ praefix: fr(q, g[1]) + '\\cdot ' + fr(q, g[1]) + '=', loesung: brTex(keinmal) }))],
          ziel: bzahl({ titel: 'Mindestens einmal', frage: 'Rechne 1 minus P(keinmal).', praefix: 'P=', loesung: brTex(mind) }),
          tipps: ['„Mindestens einmal“ ist das Gegenteil von „keinmal“.', 'P(kein Gewinn) bei einer Drehung: ' + m(fr(q, g[1])) + '.'],
          weg: ['P=1-' + fr(q, g[1]) + '\\cdot ' + fr(q, g[1]) + '=' + brTex(mind)] });
      }
    ]
  });

  /* ================= 10.8 Ziehen ohne Zurücklegen, Kombinatorik (E) ================= */
  A.thema('10.8', {
    kurz: 'Ohne Zurücklegen ändern sich die Wahrscheinlichkeiten auf der zweiten Stufe: Eine Kugel fehlt, der Nenner wird um 1 kleiner. Zählprinzip: Gibt es auf jeder Stufe eine bestimmte Anzahl Möglichkeiten, multiplizierst du die Anzahlen. n verschiedene Dinge lassen sich auf ' + m('n!=n\\cdot(n-1)\\cdot\\ldots\\cdot 1') + ' Arten anordnen.',
    beispiel: { aufgabe: '3 rote, 2 blaue Kugeln, zweimal ohne Zurücklegen. P(rot, rot)?', loesung: m('\\frac{3}{5}\\cdot\\frac{2}{4}=\\frac{3}{10}') },
    arten: [
      function (st) {                          /* ohne Zurücklegen */
        var r = ganz(2, 6), b = ganz(2, 6), n = r + b, e = Br(r * (r - 1), n * (n - 1));
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Es werden zwei Kugeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, zwei rote zu ziehen?',
          bild: B.baum({ stufen: [[{ name: 'r' }, { name: 'b' }], [{ name: 'r' }, { name: 'b' }]], p: function (stufe, pfad, i) { if (stufe === 0) return (i ? b : r) + '/' + n; var rr = r - (pfad[0] === 0 ? 1 : 0), bb = b - (pfad[0] === 1 ? 1 : 0); return (i ? bb : rr) + '/' + (n - 1); } }),
          schritte: [S('Zweiter Zug', 'Wie groß ist die Wahrscheinlichkeit, beim zweiten Zug rot zu ziehen, wenn schon eine rote fehlt?', bzahl({ loesung: brTex(Br(r - 1, n - 1)) }))],
          ziel: bzahl({ titel: 'P(rot, rot)', frage: 'Multipliziere.', praefix: fr(r, n) + '\\cdot ' + fr(r - 1, n - 1) + '=', loesung: brTex(e) }),
          tipps: ['Nach dem ersten Zug sind nur noch ' + (n - 1) + ' Kugeln da, davon ' + (r - 1) + ' rote.', 'Pfadregel: multiplizieren und kürzen.'],
          weg: ['P=' + fr(r, n) + '\\cdot ' + fr(r - 1, n - 1) + '=' + brTex(e)] });
      },
      function (st) {                          /* Anordnungen n! */
        var n = ganz(3, 7), f = 1; for (var i = 2; i <= n; i++) f *= i;
        return aufgabe(st, { text: n + ' Freundinnen und Freunde stellen sich für ein Foto in einer Reihe auf. Wie viele verschiedene Reihenfolgen gibt es?',
          schritte: [S('Erster Platz', 'Wie viele Möglichkeiten gibt es für den ersten Platz?', ganzzahl({ loesung: String(n) })), S('Zweiter Platz', 'Und dann für den zweiten Platz?', ganzzahl({ loesung: String(n - 1) }))],
          ziel: ganzzahl({ titel: 'Anzahl', frage: 'Multipliziere alle Möglichkeiten.', praefix: n + '!=', loesung: String(f) }),
          tipps: ['Mit jedem besetzten Platz gibt es eine Person weniger.', m(n + '!=' + Array.apply(null, { length: n }).map(function (x, i) { return n - i; }).join('\\cdot '))],
          weg: [n + '!=' + f] });
      },
      function (st) {                          /* Zählprinzip */
        var typ = ganz(0, 1);
        if (typ === 0) {
          var stellen = ganz(3, 4), zif = 10;
          return aufgabe(st, { text: 'Ein Zahlenschloss hat ' + stellen + ' Räder mit den Ziffern 0 bis 9. Wie viele verschiedene Codes gibt es?',
            schritte: [S('Ein Rad', 'Wie viele Möglichkeiten hat ein Rad?', ganzzahl({ loesung: '10' }))],
            ziel: ganzzahl({ titel: 'Anzahl', frage: 'Multipliziere für alle Räder.', loesung: String(Math.pow(zif, stellen)) }),
            tipps: ['Ziffern dürfen sich wiederholen.', m('10^{' + stellen + '}')],
            weg: ['10^{' + stellen + '}=' + tz(Math.pow(zif, stellen))] });
        }
        var n = ganz(5, 12);
        return aufgabe(st, { text: 'Bei einem Lauf starten ' + n + ' Kinder. Wie viele Möglichkeiten gibt es für die Plätze 1, 2 und 3 (Siegerpodest)?',
          schritte: [S('Plätze', 'Wie viele Kinder kommen für Platz 1, 2 und 3 jeweils infrage?', wahl({ optionen: [{ tex: n + ',\\ ' + (n - 1) + ',\\ ' + (n - 2), ok: true }, { tex: n + ',\\ ' + n + ',\\ ' + n }, { tex: '3,\\ 2,\\ 1' }] }))],
          ziel: ganzzahl({ titel: 'Anzahl', frage: 'Multipliziere.', praefix: n + '\\cdot ' + (n - 1) + '\\cdot ' + (n - 2) + '=', loesung: String(n * (n - 1) * (n - 2)) }),
          tipps: ['Wer Platz 1 hat, kann nicht auch Platz 2 haben.', 'Zählprinzip: multiplizieren.'],
          weg: [n + '\\cdot ' + (n - 1) + '\\cdot ' + (n - 2) + '=' + n * (n - 1) * (n - 2)] });
      }
    ]
  });

  /* ================= Ergänzung 10.5: quadratisches Wachstum (Lehrplan Jg. 10 G/E) ================= */
  A.THEMEN['10.5'].kurz += ' <b>Quadratisches Wachstum:</b> Die Differenzen werden immer um denselben Betrag größer (die zweiten Differenzen sind gleich), zum Beispiel ' + m('y=a\\cdot x^2') + '.';
  A.THEMEN['10.5'].arten.push(function (st) {  /* linear, quadratisch oder exponentiell */
    var typ = ganz(0, 2), a = ganz(2, 6), d = ganz(2, 9), c = ganz(1, 20), q = aus([2, 3]);
    var ys = [0, 1, 2, 3, 4].map(function (x) { return typ === 0 ? c + d * x : typ === 1 ? a * x * x + c : a * Math.pow(q, x); });
    return aufgabe(st, { text: 'Welche Art von Wachstum zeigt die Tabelle?', bild: H.tafel([[['x'], '0', '1', '2', '3', '4'], [['y']].concat(ys.map(String))]),
      schritte: [S('Differenzen', 'Sind die Differenzen aufeinanderfolgender y-Werte alle gleich?', jaNein(typ === 0)),
                 S('Zweite Differenzen', 'Berechne die Differenzen und davon wieder die Differenzen. Sind diese „zweiten Differenzen“ alle gleich?', jaNein(typ !== 2))],
      ziel: wahl({ titel: 'Entscheiden', frage: 'Welches Wachstum liegt vor?', festeReihenfolge: true, optionen: [{ html: 'linear', ok: typ === 0 }, { html: 'quadratisch', ok: typ === 1 }, { html: 'exponentiell', ok: typ === 2 }] }),
      tipps: ['Gleiche Differenzen: linear. Gleiche zweite Differenzen: quadratisch. Gleiche Quotienten: exponentiell.', 'Differenzen: ' + ys.slice(1).map(function (y, i) { return y - ys[i]; }).join(', ') + '.'],
      weg: [{ text: typ === 0 ? 'Es kommt immer ' + d + ' dazu: linear.' : typ === 1 ? 'Die Differenzen wachsen immer um ' + 2 * a + ': quadratisch.' : 'Der Faktor ist immer ' + q + ': exponentiell.' }] });
  });

  /* ================= Ergänzung 10.8: Zufallsgröße und Erwartungswert (Lehrplan Jg. 10 E) ================= */
  A.THEMEN['10.8'].kurz += ' Eine <b>Zufallsgröße</b> ordnet jedem Ergebnis eine Zahl zu, zum Beispiel den Gewinn. Ihr <b>Erwartungswert</b> ist der Gewinn, den man auf lange Sicht im Mittel pro Spiel erhält: ' + m('E=x_1\\cdot p_1+x_2\\cdot p_2+\\ldots') + '.';
  A.THEMEN['10.8'].arten.push(function (st) {  /* Erwartungswert am Glücksrad */
    var n = aus([8, 10, 12]), k1 = ganz(1, 2), k2 = ganz(2, 4), g1 = aus([5, 10, 20]), g2 = aus([1, 2]), E = (k1 * g1 + k2 * g2) / n;
    return aufgabe(st, { text: 'Ein Glücksrad hat ' + n + ' gleich große Felder. Auf ' + k1 + ' Feldern gewinnst du ' + g1 + ' €, auf ' + k2 + ' Feldern ' + g2 + ' €, sonst nichts. Wie viel gewinnst du auf lange Sicht im Mittel pro Spiel? Runde auf Cent.',
      schritte: [S('Wahrscheinlichkeit', 'Wie groß ist die Wahrscheinlichkeit für ' + g1 + ' €?', bzahl({ loesung: brTex(Br(k1, n)) })),
                 S('Wahrscheinlichkeit', 'Wie groß ist die Wahrscheinlichkeit für ' + g2 + ' €?', bzahl({ loesung: brTex(Br(k2, n)) }))],
      ziel: rund({ titel: 'Erwartungswert', frage: 'Berechne den Erwartungswert des Gewinns.', praefix: 'E\\approx', loesung: E, einheit: '€' }, 2),
      tipps: ['Multipliziere jeden Gewinn mit seiner Wahrscheinlichkeit und addiere.', m('E=' + g1 + '\\cdot ' + fr(k1, n) + '+' + g2 + '\\cdot ' + fr(k2, n)) + '.'],
      weg: ['E=' + g1 + '\\cdot ' + fr(k1, n) + '+' + g2 + '\\cdot ' + fr(k2, n) + '\\approx ' + tz(E, 2) + '\\text{ €}'] });
  });

  /* ================= 10.9 Potenzen mit rationalen Exponenten und Potenzfunktionen (Lehrplan Jg. 10 E, UV 2) ================= */
  A.thema('10.9', {
    kurz: 'Potenzen gibt es auch mit negativen und gebrochenen Exponenten: ' + m('a^{-n}=\\frac{1}{a^n}') + ' und ' + m('a^{\\frac{m}{n}}=\\sqrt[n]{a^m}=\\left(\\sqrt[n]{a}\\right)^m') + ' (für a > 0). Eine <b>Potenzfunktion</b> hat die Form ' + m('f(x)=x^n') + '. Ist n gerade, ist der Graph achsensymmetrisch zur y-Achse (Form wie eine Parabel). Ist n ungerade, ist er punktsymmetrisch zum Ursprung.',
    beispiel: { aufgabe: 'Berechne ' + m('8^{\\frac{2}{3}}') + ' und ' + m('2^{-3}') + '.', loesung: m('8^{\\frac{2}{3}}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4') + ', ' + m('2^{-3}=\\frac{1}{8}') + '.' },
    arten: [
      function (st) {                          /* gebrochener Exponent */
        var r, nn, mm; do { r = aus([2, 3, 4, 5]); nn = aus([2, 3, 4]); mm = aus([2, 3]); } while (Math.pow(r, nn) > 625 || Math.pow(r, mm) > 125 || mm === nn);
        var a = Math.pow(r, nn), wurzel = nn === 2 ? '\\sqrt{' + a + '}' : '\\sqrt[' + nn + ']{' + a + '}';
        return aufgabe(st, { text: 'Berechne ohne Taschenrechner.', gegeben: a + '^{\\frac{' + mm + '}{' + nn + '}}',
          schritte: [S('Wurzel ziehen', 'Berechne zuerst ' + m(wurzel) + ': Welche Zahl hoch ' + nn + ' ergibt ' + a + '?', ganzzahl({ praefix: wurzel + '=', loesung: String(r) }))],
          ziel: ganzzahl({ titel: 'Potenz', frage: 'Nimm das Ergebnis hoch ' + mm + '.', praefix: a + '^{\\frac{' + mm + '}{' + nn + '}}=', loesung: String(Math.pow(r, mm)) }),
          tipps: [m('a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m') + '.', m(r + '^{' + nn + '}=' + a) + '.'],
          weg: [a + '^{\\frac{' + mm + '}{' + nn + '}}=\\left(' + wurzel + '\\right)^{' + mm + '}=' + r + '^{' + mm + '}=' + Math.pow(r, mm)] });
      },
      function (st) {                          /* negativer Exponent */
        var b = aus([2, 3, 4, 5, 10]), k = ganz(2, b === 10 ? 4 : 3), p = Math.pow(b, k);
        return aufgabe(st, { text: 'Schreibe als Bruch ohne negativen Exponenten und rechne aus.', gegeben: b + '^{-' + k + '}',
          schritte: [S('Positive Potenz', 'Berechne ' + m(b + '^{' + k + '}') + '.', ganzzahl({ praefix: b + '^{' + k + '}=', loesung: String(p) }))],
          ziel: bzahl({ titel: 'Bruch', frage: 'Schreibe ' + m(b + '^{-' + k + '}') + ' als Bruch.', praefix: b + '^{-' + k + '}=', loesung: fr(1, p) }),
          tipps: [m('a^{-n}=\\frac{1}{a^n}') + '.', 'Der negative Exponent bedeutet „Kehrwert“.'],
          weg: [b + '^{-' + k + '}=' + fr(1, b + '^{' + k + '}') + '=' + fr(1, p)] });
      },
      function (st) {                          /* Potenzfunktion: Symmetrie und Funktionswert */
        var n = ganz(2, 5), x = aus([-2, -1, 2, 3]), y = Math.pow(x, n), gerade = n % 2 === 0;
        return aufgabe(st, { text: 'Untersuche die Potenzfunktion.', gegeben: 'f(x)=x^{' + n + '}',
          schritte: [S('Funktionswert', 'Berechne ' + m('f(' + x + ')') + '.', ganzzahl({ praefix: 'f(' + x + ')=', loesung: String(y) })),
                     S('Exponent', 'Ist der Exponent ' + n + ' gerade?', jaNein(gerade))],
          ziel: wahl({ titel: 'Symmetrie', frage: 'Welche Symmetrie hat der Graph?', festeReihenfolge: true, optionen: [{ html: 'achsensymmetrisch zur y-Achse', ok: gerade }, { html: 'punktsymmetrisch zum Ursprung', ok: !gerade }] }),
          tipps: ['Bei geradem n ist ' + m('(-x)^n=x^n') + '.', 'Bei ungeradem n ist ' + m('(-x)^n=-x^n') + '.'],
          weg: ['f(' + x + ')=' + (x < 0 ? '(' + x + ')' : x) + '^{' + n + '}=' + y, { text: gerade ? 'n gerade: achsensymmetrisch zur y-Achse.' : 'n ungerade: punktsymmetrisch zum Ursprung.' }] });
      }
    ]
  });

  /* ================= Ergänzung 22.12.2026 (Lehrplan Jg. 10 E): trigonometrische Funktionen ================= */
  A.THEMEN['10.3'].kurz += ' Als <b>Sinusfunktion</b> ' + m('f(x)=\\sin(x)') + ' ordnet man jedem Winkel x seinen Sinuswert zu. Der Graph ist eine Welle mit den Werten zwischen −1 und 1, die sich alle 360° wiederholt (Periode 360°). Es gilt ' + m('\\sin(180°-\\alpha)=\\sin(\\alpha)') + '.';
  A.THEMEN['10.3'].arten.push(function (st) {   /* Sinusfunktion */
    var al = aus([10, 20, 30, 35, 40, 50, 55, 65, 70, 80]);
    return aufgabe(st, { text: 'Untersuche die Sinusfunktion ' + m('f(x)=\\sin(x)') + ' für Winkel von 0° bis 360°.',
      schritte: [S('Größter Wert', 'Welchen größten Wert nimmt ' + m('\\sin(x)') + ' an?', ganzzahl({ loesung: '1' })),
                 S('Periode', 'Nach wie viel Grad wiederholt sich der Graph?', ganzzahl({ loesung: '360', einheit: '°' }))],
      ziel: ganzzahl({ titel: 'Gleicher Sinuswert', frage: 'Welcher andere Winkel zwischen 0° und 180° hat denselben Sinuswert wie ' + al + '°?', praefix: 'x=', loesung: String(180 - al), einheit: '°' }),
      tipps: ['Der Graph ist zwischen 0° und 180° symmetrisch zur Stelle 90°.', m('\\sin(180°-' + al + '°)=\\sin(' + al + '°)')],
      weg: ['180°-' + al + '°=' + (180 - al) + '°'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
