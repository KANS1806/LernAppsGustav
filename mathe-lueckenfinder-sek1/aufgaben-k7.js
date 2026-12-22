/* Aufgaben – Klasse 7: 7.1 bis 7.19 (Schulinterner Lehrplan Jg. 7 G/E, Westermann Mathematik 7) */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, mische = H.mische, muenze = H.muenze, m = H.m, runde = H.runde,
      ggt = H.ggt, Br = H.Br, brTex = H.brTex, summe = H.summe, term = H.term, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, bzahl = U.bzahl, rund = U.rund, jaNein = U.jaNein, textWahl = U.textWahl;
  function fr(n, d) { return '\\frac{' + n + '}{' + d + '}'; }
  function k(x) { return x < 0 ? '(' + tz(x) + ')' : tz(x); }                  // negative Zahl in Klammern
  function echt() { var z, n; do { n = ganz(2, 9); z = ganz(1, n - 1); } while (ggt(z, n) !== 1); return [z, n]; }

  /* ================= 7.1 Brüche multiplizieren ================= */
  A.thema('7.1', {
    kurz: 'Brüche multiplizierst du, indem du Zähler mal Zähler und Nenner mal Nenner rechnest: ' + m('\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{a\\cdot c}{b\\cdot d}') + '. Kürze am besten schon vor dem Ausrechnen. Bei Bruch mal natürliche Zahl wird nur der Zähler multipliziert. „Von“ bedeutet mal: ' + m('\\frac{2}{3}') + ' von ' + m('\\frac{3}{4}') + ' ist ' + m('\\frac{2}{3}\\cdot\\frac{3}{4}') + '.',
    beispiel: { aufgabe: 'Rechne ' + m('\\frac{4}{9}\\cdot\\frac{3}{8}') + '.', loesung: m('\\frac{4\\cdot 3}{9\\cdot 8}=\\frac{12}{72}=\\frac{1}{6}') },
    arten: [
      function (st) {                          /* Bruch mal Bruch */
        var a = echt(), b = echt(), z = a[0] * b[0], n = a[1] * b[1], e = Br(z, n);
        return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1]),
          schritte: [S('Zähler mal Zähler', 'Multipliziere die Zähler.', ganzzahl({ praefix: a[0] + '\\cdot ' + b[0] + '=', loesung: String(z) })),
                     S('Nenner mal Nenner', 'Multipliziere die Nenner.', ganzzahl({ praefix: a[1] + '\\cdot ' + b[1] + '=', loesung: String(n) }))],
          ziel: bzahl({ titel: 'Ergebnis gekürzt', frage: 'Schreibe den Bruch auf und kürze vollständig.', praefix: fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1]) + '=', loesung: brTex(e) }),
          tipps: ['Zähler mal Zähler, Nenner mal Nenner.', 'Kürze ' + m(fr(z, n)) + (ggt(z, n) > 1 ? ' durch ' + ggt(z, n) + '.' : '. Hier lässt sich nichts kürzen.')],
          weg: [fr(a[0] + '\\cdot ' + b[0], a[1] + '\\cdot ' + b[1]) + '=' + fr(z, n) + (e.d !== n ? '=' + brTex(e) : '')] });
      },
      function (st) {                          /* Bruch mal natürliche Zahl */
        var a = echt(), z = ganz(2, 12), e = Br(a[0] * z, a[1]);
        return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a[0], a[1]) + '\\cdot ' + z,
          schritte: [S('Zähler mal Zahl', 'Multipliziere nur den Zähler mit ' + z + '.', ganzzahl({ praefix: a[0] + '\\cdot ' + z + '=', loesung: String(a[0] * z) }))],
          ziel: bzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis auf und kürze. Ein Ergebnis wie ' + m('\\frac{8}{4}') + ' schreibst du als 2.', praefix: fr(a[0], a[1]) + '\\cdot ' + z + '=', loesung: brTex(e) }),
          tipps: ['Der Nenner bleibt gleich.', m(fr(a[0] * z, a[1])) + ' kürzen.'],
          weg: [fr(a[0] + '\\cdot ' + z, a[1]) + '=' + fr(a[0] * z, a[1]) + (e.d !== a[1] ? '=' + brTex(e) : '')] });
      },
      function (st) {                          /* Bruchteil von Bruchteil */
        var a = echt(), b = echt(), e = Br(a[0] * b[0], a[1] * b[1]);
        return aufgabe(st, { text: 'Von einem Kuchen ist noch ' + m(fr(b[0], b[1])) + ' übrig. Davon isst Mia ' + m(fr(a[0], a[1])) + '. Welcher Anteil des ganzen Kuchens ist das?',
          schritte: [S('Rechnung wählen', '„' + a[0] + '/' + a[1] + ' von ' + b[0] + '/' + b[1] + '“ bedeutet:', wahl({ optionen: [{ tex: fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1]), ok: true }, { tex: fr(a[0], a[1]) + '+' + fr(b[0], b[1]) }, { tex: fr(b[0], b[1]) + ':' + fr(a[0], a[1]) }] }))],
          ziel: bzahl({ titel: 'Anteil berechnen', frage: 'Rechne aus und kürze.', loesung: brTex(e) }),
          tipps: ['„von“ heißt mal.', 'Rechne ' + m(fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1])) + '.'],
          weg: [fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1]) + '=' + brTex(e)] });
      }
    ]
  });

  /* ================= 7.2 Brüche dividieren ================= */
  A.thema('7.2', {
    kurz: 'Durch einen Bruch teilst du, indem du mit seinem Kehrwert multiplizierst: ' + m('\\frac{a}{b}:\\frac{c}{d}=\\frac{a}{b}\\cdot\\frac{d}{c}') + '. Den Kehrwert bekommst du, wenn du Zähler und Nenner vertauschst. Bei Bruch durch natürliche Zahl multiplizierst du den Nenner mit der Zahl.',
    beispiel: { aufgabe: 'Rechne ' + m('\\frac{3}{4}:\\frac{2}{5}') + '.', loesung: m('\\frac{3}{4}\\cdot\\frac{5}{2}=\\frac{15}{8}') },
    arten: [
      function (st) {                          /* Bruch durch Bruch */
        var a = echt(), b = echt(), e = Br(a[0] * b[1], a[1] * b[0]);
        return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a[0], a[1]) + ':' + fr(b[0], b[1]),
          schritte: [S('Kehrwert bilden', 'Wie heißt der Kehrwert von ' + m(fr(b[0], b[1])) + '?', bzahl({ loesung: fr(b[1], b[0]), form: ['alsBruch'] })),
                     S('Mit dem Kehrwert malnehmen', 'Welche Rechnung ergibt sich?', wahl({ optionen: [{ tex: fr(a[0], a[1]) + '\\cdot ' + fr(b[1], b[0]), ok: true }, { tex: fr(a[1], a[0]) + '\\cdot ' + fr(b[0], b[1]) }, { tex: fr(a[0], a[1]) + '\\cdot ' + fr(b[0], b[1]) }] }))],
          ziel: bzahl({ titel: 'Ergebnis', frage: 'Rechne aus und kürze.', praefix: fr(a[0], a[1]) + ':' + fr(b[0], b[1]) + '=', loesung: brTex(e) }),
          tipps: ['Teilen durch einen Bruch heißt: mit dem Kehrwert malnehmen.', m(fr(a[0], a[1]) + '\\cdot ' + fr(b[1], b[0]) + '=' + fr(a[0] * b[1], a[1] * b[0])) + '. Kürzen nicht vergessen.'],
          weg: [fr(a[0], a[1]) + '\\cdot ' + fr(b[1], b[0]) + '=' + fr(a[0] * b[1], a[1] * b[0]) + (e.d !== a[1] * b[0] ? '=' + brTex(e) : '')] });
      },
      function (st) {                          /* Bruch durch Zahl */
        var a = echt(), z = ganz(2, 9), e = Br(a[0], a[1] * z);
        return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a[0], a[1]) + ':' + z,
          schritte: [S('Als Kehrwert', 'Teilen durch ' + z + ' heißt malnehmen mit …', bzahl({ loesung: fr(1, z), form: ['alsBruch'] }))],
          ziel: bzahl({ titel: 'Ergebnis', frage: 'Rechne aus und kürze.', praefix: fr(a[0], a[1]) + ':' + z + '=', loesung: brTex(e) }),
          tipps: ['Der Kehrwert von ' + z + ' ist ' + m(fr(1, z)) + '.', 'Der Nenner wird mit ' + z + ' multipliziert.'],
          weg: [fr(a[0], a[1] + '\\cdot ' + z) + '=' + brTex(e)] });
      }
    ]
  });

  /* ================= 7.3 Negative Zahlen ================= */
  A.thema('7.3', {
    kurz: 'Auf der Zahlengeraden stehen links von 0 die negativen Zahlen. Je weiter rechts eine Zahl steht, desto größer ist sie: ' + m('-7<-2<3') + '. Der Betrag ist der Abstand zur 0: ' + m('|-5|=5') + '. Das Koordinatensystem hat vier Quadranten. Punkte links oder unterhalb des Ursprungs haben negative Koordinaten.',
    beispiel: { aufgabe: 'Ordne der Größe nach: ' + m('-3;\\;2;\\;-8;\\;0') + '.', loesung: m('-8<-3<0<2') },
    arten: [
      function (st) {                          /* Zahlengerade */
        var sch = aus([1, 2, 5, 10]), stellen = ohneNull(-5, 5), x = sch * stellen;
        return aufgabe(st, { text: 'Welche Zahl gehört zum Pfeil?', bild: B.zahlenstrahl({ von: -6 * sch, bis: 6 * sch, schritt: sch, haupt: 3, zahlen: [-6 * sch, -3 * sch, 0, 3 * sch, 6 * sch], pfeile: [{ x: x }] }),
          schritte: [S('Schrittweite', 'Wie groß ist der Abstand von Strich zu Strich?', ganzzahl({ loesung: String(sch) })),
                     S('Seite der Null', 'Liegt die Zahl links oder rechts von 0?', textWahl(['links von 0 (negativ)', 'rechts von 0 (positiv)'], x < 0 ? 0 : 1))],
          ziel: ganzzahl({ titel: 'Zahl', frage: 'Welche Zahl ist es?', loesung: String(x) }),
          tipps: ['Zähle die Striche von 0 aus.', 'Links von 0 sind die Zahlen negativ: Schreibe ein Minus davor.'],
          weg: [{ text: 'Der Pfeil zeigt auf ' + tt(x) + '.' }] });
      },
      function (st) {                          /* kleinste Zahl */
        var l = []; while (l.length < 4) { var z = ganz(-20, 15); if (l.indexOf(z) < 0) l.push(z); }
        if (l.every(function (x) { return x >= 0; })) l[0] = -ganz(1, 9);
        var min = Math.min.apply(null, l);
        return aufgabe(st, { text: 'Welche Zahl ist die kleinste?', gegeben: l.map(tz).join(';\\quad '),
          schritte: [S('Negative Zahlen', 'Gibt es negative Zahlen in der Liste?', jaNein(true)),
                     S('Betrag', 'Welchen Betrag hat ' + m(tz(min)) + '?', ganzzahl({ praefix: '|' + tz(min) + '|=', loesung: String(Math.abs(min)) }))],
          ziel: wahl({ titel: 'Kleinste Zahl', frage: 'Welche Zahl liegt auf der Zahlengeraden am weitesten links?', optionen: l.map(function (x) { return { tex: tz(x), ok: x === min }; }) }),
          tipps: ['Negative Zahlen sind kleiner als alle positiven.', 'Bei negativen Zahlen gilt: Je größer der Betrag, desto kleiner die Zahl.'],
          weg: [{ text: 'Die kleinste Zahl ist ' + tt(min) + '.' }] });
      },
      function (st) {                          /* Koordinaten in vier Quadranten */
        var x = ohneNull(-5, 5), y = ohneNull(-4, 4);
        return aufgabe(st, { text: 'Lies die Koordinaten des Punktes P ab.', bild: Grafik.plot({ x: [-6, 6], y: [-5, 5], punkte: [{ x: x, y: y, name: 'P' }] }),
          ziel: [ganzzahl({ titel: 'x-Koordinate', frage: 'Wie weit nach rechts (positiv) oder links (negativ)?', praefix: 'x=', loesung: String(x) }),
                 ganzzahl({ titel: 'y-Koordinate', frage: 'Wie weit nach oben (positiv) oder unten (negativ)?', praefix: 'y=', loesung: String(y) })],
          tipps: ['Starte im Ursprung (0 | 0). Erst x, dann y.', 'Nach links und nach unten sind die Koordinaten negativ.'],
          weg: ['P(' + x + '\\,|\\,' + y + ')'] });
      }
    ]
  });

  /* ================= 7.4 Rationale Zahlen addieren und subtrahieren ================= */
  A.thema('7.4', {
    kurz: 'Addieren einer positiven Zahl heißt: auf der Zahlengeraden nach rechts gehen, einer negativen: nach links. Eine Zahl subtrahieren ist dasselbe wie ihre Gegenzahl addieren: ' + m('5-(-3)=5+3=8') + '. Zwei Vorzeichen direkt hintereinander: gleiche Zeichen ergeben Plus, verschiedene Minus.',
    beispiel: { aufgabe: 'Rechne ' + m('-7+(-4)-(-10)') + '.', loesung: m('-7-4+10=-1') },
    arten: [
      function (st) {                          /* addieren */
        var a = ohneNull(-20, 20), b = ohneNull(-20, -1);
        return aufgabe(st, { text: 'Rechne.', gegeben: k(a) + '+' + k(b),
          schritte: [S('Klammer auflösen', 'Plus und Minus hintereinander: Welche Rechnung ist gleichwertig?', wahl({ optionen: [{ tex: tz(a) + '-' + Math.abs(b), ok: true }, { tex: tz(a) + '+' + Math.abs(b) }] }))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Rechne aus.', praefix: k(a) + '+' + k(b) + '=', loesung: String(a + b) }),
          tipps: ['Eine negative Zahl addieren heißt: nach links gehen.', m('+(' + b + ')') + ' wird zu ' + m(String(b)) + '.'],
          weg: [tz(a) + '-' + Math.abs(b) + '=' + (a + b)] });
      },
      function (st) {                          /* negative Zahl subtrahieren */
        var a = ohneNull(-20, 20), b = ohneNull(-15, -1);
        return aufgabe(st, { text: 'Rechne.', gegeben: k(a) + '-' + k(b),
          schritte: [S('Gegenzahl addieren', 'Minus und Minus hintereinander: Welche Rechnung ist gleichwertig?', wahl({ optionen: [{ tex: tz(a) + '+' + Math.abs(b), ok: true }, { tex: tz(a) + '-' + Math.abs(b) }] }))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Rechne aus.', praefix: k(a) + '-' + k(b) + '=', loesung: String(a - b) }),
          tipps: ['Eine negative Zahl subtrahieren heißt: ihre Gegenzahl addieren.', m('-(' + b + ')=+' + Math.abs(b)) + '.'],
          weg: [tz(a) + '+' + Math.abs(b) + '=' + (a - b)] });
      },
      function (st) {                          /* Temperatur */
        var t1 = ganz(-12, 8), d = ganz(3, 15), fallen = muenze(), t2 = fallen ? t1 - d : t1 + d;
        return aufgabe(st, { text: 'Am Morgen sind es ' + tt(t1) + ' °C. Bis zum Abend ' + (fallen ? 'fällt' : 'steigt') + ' die Temperatur um ' + d + ' °C. Wie warm ist es am Abend?',
          schritte: [S('Rechnung aufstellen', 'Welche Rechnung passt?', wahl({ optionen: [{ tex: k(t1) + (fallen ? '-' : '+') + d, ok: true }, { tex: k(t1) + (fallen ? '+' : '-') + d }] }))],
          ziel: ganzzahl({ titel: 'Temperatur', frage: 'Rechne aus.', loesung: String(t2), einheit: '°C' }),
          tipps: ['Fallen heißt minus, steigen heißt plus.', 'Gehe auf dem Thermometer von ' + tt(t1) + ' um ' + d + ' nach ' + (fallen ? 'unten' : 'oben') + '.'],
          weg: [k(t1) + (fallen ? '-' : '+') + d + '=' + t2] });
      }
    ]
  });

  /* ================= 7.5 Rationale Zahlen multiplizieren und dividieren ================= */
  A.thema('7.5', {
    kurz: 'Beim Multiplizieren und Dividieren rechnest du zuerst mit den Beträgen. Dann das Vorzeichen: Gleiche Vorzeichen ergeben Plus, verschiedene Vorzeichen ergeben Minus. Bei mehreren Faktoren zählst du die Minuszeichen: Gerade Anzahl ergibt Plus, ungerade Anzahl ergibt Minus.',
    beispiel: { aufgabe: 'Rechne ' + m('(-6)\\cdot(-4):(-3)') + '.', loesung: 'Beträge: ' + m('6\\cdot 4:3=8') + '. Drei Minuszeichen, also ungerade: ' + m('-8') + '.' },
    arten: [
      function (st) {                          /* Produkt */
        var a = ohneNull(-12, 12), b = ohneNull(-12, 12); if (a > 0 && b > 0) a = -a;
        return aufgabe(st, { text: 'Rechne.', gegeben: k(a) + '\\cdot ' + k(b),
          schritte: [S('Beträge multiplizieren', 'Rechne ohne Vorzeichen.', ganzzahl({ praefix: Math.abs(a) + '\\cdot ' + Math.abs(b) + '=', loesung: String(Math.abs(a * b)) })),
                     S('Vorzeichen bestimmen', 'Welches Vorzeichen hat das Ergebnis?', textWahl(['Plus', 'Minus'], a * b > 0 ? 0 : 1))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis mit Vorzeichen auf.', praefix: k(a) + '\\cdot ' + k(b) + '=', loesung: String(a * b) }),
          tipps: ['Gleiche Vorzeichen: Plus. Verschiedene Vorzeichen: Minus.', 'Hier sind die Vorzeichen ' + ((a < 0) === (b < 0) ? 'gleich' : 'verschieden') + '.'],
          weg: [k(a) + '\\cdot ' + k(b) + '=' + (a * b)] });
      },
      function (st) {                          /* Quotient */
        var b = ohneNull(-9, 9), q = ohneNull(-12, 12), a = b * q; if (a > 0 && b > 0) { a = -a; q = -q; }
        return aufgabe(st, { text: 'Rechne.', gegeben: k(a) + ':' + k(b),
          schritte: [S('Beträge dividieren', 'Rechne ohne Vorzeichen.', ganzzahl({ praefix: Math.abs(a) + ':' + Math.abs(b) + '=', loesung: String(Math.abs(q)) })),
                     S('Vorzeichen bestimmen', 'Welches Vorzeichen hat das Ergebnis?', textWahl(['Plus', 'Minus'], q > 0 ? 0 : 1))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis mit Vorzeichen auf.', praefix: k(a) + ':' + k(b) + '=', loesung: String(q) }),
          tipps: ['Beim Teilen gelten dieselben Vorzeichenregeln wie beim Malnehmen.', 'Hier sind die Vorzeichen ' + ((a < 0) === (b < 0) ? 'gleich' : 'verschieden') + '.'],
          weg: [k(a) + ':' + k(b) + '=' + q] });
      },
      function (st) {                          /* drei Faktoren */
        var f = [ohneNull(-6, 6), ohneNull(-5, 5), ohneNull(-4, 4)], p = f[0] * f[1] * f[2], neg = f.filter(function (x) { return x < 0; }).length;
        if (!neg) { f[1] = -f[1]; p = -p; neg = 1; }
        return aufgabe(st, { text: 'Rechne.', gegeben: f.map(k).join('\\cdot '),
          schritte: [S('Minuszeichen zählen', 'Wie viele negative Faktoren gibt es?', ganzzahl({ loesung: String(neg) })),
                     S('Vorzeichen bestimmen', 'Welches Vorzeichen hat das Ergebnis?', textWahl(['Plus', 'Minus'], neg % 2 ? 1 : 0))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Rechne aus.', praefix: f.map(k).join('\\cdot ') + '=', loesung: String(p) }),
          tipps: ['Gerade Anzahl Minuszeichen: Plus. Ungerade: Minus.', 'Der Betrag ist ' + Math.abs(p) + '.'],
          weg: [f.map(k).join('\\cdot ') + '=' + p] });
      }
    ]
  });

  /* ================= 7.6 Proportionale Zuordnungen ================= */
  var WAREN = [['Äpfel', 'kg', 'kg'], ['Brötchen', 'Stück', 'Stück'], ['Benzin', 'Liter', 'l'], ['Stoff', 'Meter', 'm']];
  A.thema('7.6', {
    kurz: 'Bei einer proportionalen Zuordnung gehört zum Doppelten das Doppelte, zur Hälfte die Hälfte. Alle Quotienten ' + m('y:x') + ' sind gleich (quotientengleich), das ist der Proportionalitätsfaktor. Der Graph ist eine Gerade durch den Ursprung. Mit dem Dreisatz rechnest du über die Einheit: erst auf 1, dann auf die gesuchte Menge.',
    beispiel: { aufgabe: '3 kg Äpfel kosten 7,20 €. Was kosten 5 kg?', loesung: '1 kg kostet ' + m('7{,}20:3=2{,}40') + ' €. 5 kg kosten ' + m('5\\cdot 2{,}40=12') + ' €.' },
    arten: [
      function (st) {                          /* Dreisatz */
        var w = aus(WAREN), p1 = ganz(5, 60) / 20, n1 = ganz(2, 8), n2 = ganz(2, 12); while (n2 === n1) n2 = ganz(2, 12);
        var preis1 = runde(p1 * n1, 2), preis2 = runde(p1 * n2, 2);
        return aufgabe(st, { text: n1 + ' ' + w[2] + ' ' + w[0] + ' kosten ' + tt(preis1) + ' €. Was kosten ' + n2 + ' ' + w[2] + '?', bild: H.tafel([[[w[1]], ['Preis in €']], [String(n1), tz(preis1)], ['1', '?'], [String(n2), '?']]),
          schritte: [S('Auf 1 schließen', 'Was kostet 1 ' + w[2] + '?', dzahl({ praefix: tz(preis1) + ':' + n1 + '=', loesung: runde(p1, 2), einheit: '€' }))],
          ziel: dzahl({ titel: 'Auf die gesuchte Menge', frage: 'Was kosten ' + n2 + ' ' + w[2] + '?', praefix: n2 + '\\cdot ' + tz(p1) + '=', loesung: preis2, einheit: '€' }),
          tipps: ['Dreisatz: erst durch ' + n1 + ' teilen, dann mal ' + n2 + ' nehmen.', '1 ' + w[2] + ' kostet ' + tt(p1) + ' €.'],
          weg: [tz(preis1) + ':' + n1 + '=' + tz(p1), n2 + '\\cdot ' + tz(p1) + '=' + tz(preis2)] });
      },
      function (st) {                          /* Proportionalitätsfaktor */
        var f = ganz(2, 15) / aus([1, 2]), xs = mische([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort(function (a, b) { return a - b; });
        return aufgabe(st, { text: 'Die Zuordnung ist proportional. Bestimme den Proportionalitätsfaktor und ergänze die Tabelle.', bild: H.tafel([[['x']].concat(xs.map(String)).concat(['12']), [['y']].concat(xs.map(function (x) { return tz(runde(x * f, 2)); })).concat([['?']])]),
          schritte: [S('Faktor berechnen', 'Teile einen y-Wert durch seinen x-Wert.', dzahl({ praefix: tz(runde(xs[0] * f, 2)) + ':' + xs[0] + '=', loesung: runde(f, 2) }))],
          ziel: dzahl({ titel: 'Tabelle ergänzen', frage: 'Welcher y-Wert gehört zu x = 12?', praefix: 'y=12\\cdot ' + tz(f) + '=', loesung: runde(12 * f, 2) }),
          tipps: ['Bei einer proportionalen Zuordnung ist ' + m('y:x') + ' immer gleich.', 'y = Faktor · x.'],
          weg: ['k=' + tz(f), 'y=12\\cdot ' + tz(f) + '=' + tz(runde(12 * f, 2))] });
      },
      function (st) {                          /* proportional? */
        var f = ganz(2, 9), prop = muenze(), xs = [1, 2, 4, 5], ys = xs.map(function (x) { return x * f; });
        if (!prop) ys[2] += aus([-2, -1, 1, 2, 3]);
        var q = xs.map(function (x, i) { return runde(ys[i] / x, 2); });
        return aufgabe(st, { text: 'Ist die Zuordnung proportional?', bild: H.tafel([[['x']].concat(xs.map(String)), [['y']].concat(ys.map(String))]),
          schritte: [S('Quotient prüfen', 'Berechne ' + m('y:x') + ' für x = 4.', dzahl({ praefix: ys[2] + ':4=', loesung: q[2] }))],
          ziel: jaNein(prop),
          tipps: ['Proportional heißt: Alle Quotienten y : x sind gleich.', 'Für x = 1 ist der Quotient ' + q[0] + '. Vergleiche.'],
          weg: [{ text: 'Quotienten: ' + q.map(function (x) { return tt(x); }).join(', ') + '. ' + (prop ? 'Alle gleich, also proportional.' : 'Nicht alle gleich, also nicht proportional.') }] });
      }
    ]
  });

  /* ================= 7.7 Antiproportionale Zuordnungen ================= */
  A.thema('7.7', {
    kurz: 'Bei einer antiproportionalen Zuordnung gehört zum Doppelten die Hälfte. Alle Produkte ' + m('x\\cdot y') + ' sind gleich (produktgleich). Im Dreisatz rechnest du über die Einheit, aber umgekehrt: Wenn eine Größe geteilt wird, wird die andere multipliziert.',
    beispiel: { aufgabe: '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?', loesung: '1 Pumpe: ' + m('4\\cdot 6=24') + ' h. 3 Pumpen: ' + m('24:3=8') + ' h.' },
    arten: [
      function (st) {                          /* Dreisatz antiproportional */
        var kontext = aus([['Pumpen', 'Stunden', 'h', 'leeren ein Becken'], ['Maler', 'Tage', 'Tage', 'streichen ein Haus'], ['Bagger', 'Stunden', 'h', 'heben eine Grube aus']]);
        var n1 = ganz(2, 6), n2, t1, P; do { n2 = ganz(2, 8); } while (n2 === n1); do { t1 = ganz(2, 15); P = n1 * t1; } while (P % n2 !== 0);
        return aufgabe(st, { text: n1 + ' ' + kontext[0] + ' ' + kontext[3] + ' in ' + t1 + ' ' + kontext[1] + '. Wie lange brauchen ' + n2 + ' ' + kontext[0] + '?',
          schritte: [S('Auf 1 schließen', 'Wie lange bräuchte 1 ' + kontext[0].replace(/n$/, '') + '?', ganzzahl({ praefix: n1 + '\\cdot ' + t1 + '=', loesung: String(P), einheit: kontext[2] }))],
          ziel: ganzzahl({ titel: 'Auf die gesuchte Anzahl', frage: 'Wie lange brauchen ' + n2 + '?', praefix: P + ':' + n2 + '=', loesung: String(P / n2), einheit: kontext[2] }),
          tipps: ['Mehr ' + kontext[0] + ' brauchen weniger Zeit: antiproportional.', 'Erst mal ' + n1 + ', dann durch ' + n2 + '.'],
          weg: [n1 + '\\cdot ' + t1 + '=' + P, P + ':' + n2 + '=' + (P / n2)] });
      },
      function (st) {                          /* Tabelle ergänzen */
        var P = aus([24, 36, 48, 60, 72, 120]), xs = [1, 2, 3, 4, 6].filter(function (x) { return P % x === 0; }).slice(0, 3), xn; do { xn = aus([5, 8, 10, 12]); } while (P % xn !== 0);
        return aufgabe(st, { text: 'Die Zuordnung ist antiproportional. Ergänze die Tabelle.', bild: H.tafel([[['x']].concat(xs.map(String)).concat([String(xn)]), [['y']].concat(xs.map(function (x) { return String(P / x); })).concat([['?']])]),
          schritte: [S('Produkt', 'Berechne ' + m('x\\cdot y') + ' für das erste Wertepaar.', ganzzahl({ praefix: xs[0] + '\\cdot ' + (P / xs[0]) + '=', loesung: String(P) }))],
          ziel: ganzzahl({ titel: 'Fehlender Wert', frage: 'Welcher y-Wert gehört zu x = ' + xn + '?', praefix: 'y=' + P + ':' + xn + '=', loesung: String(P / xn) }),
          tipps: ['Antiproportional heißt: x · y ist immer gleich.', 'Teile das Produkt ' + P + ' durch ' + xn + '.'],
          weg: [P + ':' + xn + '=' + (P / xn)] });
      },
      function (st) {                          /* Art erkennen */
        var typ = ganz(0, 2), xs = [1, 2, 3, 6], ys, f = ganz(2, 6);
        ys = typ === 0 ? xs.map(function (x) { return x * f; }) : typ === 1 ? xs.map(function (x) { return 6 * f / x; }) : xs.map(function (x) { return x * f + ganz(1, 4); });
        return aufgabe(st, { text: 'Welche Art von Zuordnung liegt vor?', bild: H.tafel([[['x']].concat(xs.map(String)), [['y']].concat(ys.map(String))]),
          schritte: [S('Quotienten prüfen', 'Sind alle Quotienten y : x gleich?', jaNein(typ === 0)), S('Produkte prüfen', 'Sind alle Produkte x · y gleich?', jaNein(typ === 1))],
          ziel: wahl({ titel: 'Art bestimmen', frage: 'Welche Zuordnung ist es?', festeReihenfolge: true, optionen: [{ html: 'proportional', ok: typ === 0 }, { html: 'antiproportional', ok: typ === 1 }, { html: 'weder noch', ok: typ === 2 }] }),
          tipps: ['Quotientengleich: proportional. Produktgleich: antiproportional.', 'Prüfe beides für alle Wertepaare.'],
          weg: [{ text: ['Alle Quotienten sind ' + f + ': proportional.', 'Alle Produkte sind ' + 6 * f + ': antiproportional.', 'Weder Quotienten noch Produkte sind gleich.'][typ] }] });
      }
    ]
  });

  /* ================= 7.8 Lineare Zuordnungen ================= */
  A.thema('7.8', {
    kurz: 'Bei einer linearen Zuordnung kommt pro Einheit immer gleich viel dazu, oft mit einem festen Startwert (zum Beispiel einer Grundgebühr): ' + m('y=m\\cdot x+n') + '. In der Tabelle wächst y in gleichen Schritten. Der Graph ist eine Gerade, die die y-Achse beim Startwert n schneidet.',
    beispiel: { aufgabe: 'Ein Taxi kostet 4 € Grundgebühr und 2,50 € pro km. Was kosten 8 km?', loesung: m('4+2{,}5\\cdot 8=24') + ' €.' },
    arten: [
      function (st) {                          /* Term wählen */
        var g = ganz(2, 9), p; do { p = ganz(3, 30) / 10; } while (p === g);
        return aufgabe(st, { text: 'Ein Fahrradverleih verlangt ' + g + ' € Grundgebühr und ' + tt(p) + ' € pro Stunde. Welcher Term beschreibt den Preis y für x Stunden?',
          schritte: [S('Fester Anteil', 'Welcher Betrag fällt immer an, egal wie lange?', dzahl({ loesung: g, einheit: '€' }))],
          ziel: wahl({ titel: 'Term wählen', frage: 'Welcher Term passt?', optionen: [{ tex: 'y=' + tz(p) + 'x+' + g, ok: true }, { tex: 'y=' + g + 'x+' + tz(p) }, { tex: 'y=' + tz(runde(p + g, 2)) + 'x' }] }),
          tipps: ['Der Betrag pro Stunde wird mit x multipliziert.', 'Die Grundgebühr kommt einmal dazu.'],
          weg: ['y=' + tz(p) + '\\cdot x+' + g] });
      },
      function (st) {                          /* Wert berechnen */
        var g = ganz(2, 15), p = ganz(5, 40) / 10, x = ganz(3, 20), y = runde(g + p * x, 2);
        return aufgabe(st, { text: 'Ein Handytarif kostet ' + g + ' € Grundgebühr im Monat und ' + tt(p) + ' € pro GB Daten. Was kostet ein Monat mit ' + x + ' GB?',
          schritte: [S('Kosten für die Daten', 'Was kosten die ' + x + ' GB?', dzahl({ praefix: x + '\\cdot ' + tz(p) + '=', loesung: runde(p * x, 2), einheit: '€' }))],
          ziel: dzahl({ titel: 'Gesamtkosten', frage: 'Addiere die Grundgebühr.', praefix: g + '+' + tz(runde(p * x, 2)) + '=', loesung: y, einheit: '€' }),
          tipps: ['y = Preis pro GB · x + Grundgebühr.', 'Erst die Datenkosten, dann die Grundgebühr dazu.'],
          weg: ['y=' + tz(p) + '\\cdot ' + x + '+' + g + '=' + tz(y)] });
      },
      function (st) {                          /* aus Graph */
        var n = ganz(1, 4), mm = aus([0.5, 1, 1.5, 2]);
        return aufgabe(st, { text: 'Der Graph zeigt eine lineare Zuordnung (x: Stunden, y: Kosten in €). Wie hoch ist die Grundgebühr und wie viel kommt pro Stunde dazu?', bild: Grafik.plot({ x: [0, 8], y: [0, 10], kurven: [{ f: function (x) { return x >= 0 ? mm * x + n : NaN; } }] }),
          ziel: [ganzzahl({ titel: 'Grundgebühr', frage: 'Wo schneidet der Graph die y-Achse?', loesung: String(n), einheit: '€' }),
                 dzahl({ titel: 'Pro Stunde', frage: 'Um wie viel steigt der Graph, wenn x um 1 größer wird?', loesung: mm, einheit: '€' })],
          tipps: ['Die Grundgebühr ist der y-Wert bei x = 0.', 'Lies zwei Punkte ab, zum Beispiel bei x = 0 und x = 2, und teile den y-Unterschied durch 2.'],
          weg: [{ text: 'Grundgebühr ' + n + ' €, pro Stunde ' + tt(mm) + ' €.' }] });
      }
    ]
  });

  /* ================= 7.9 Prozente als Anteile ================= */
  A.thema('7.9', {
    kurz: 'Prozent heißt „von Hundert“: ' + m('1\\,\\%=\\frac{1}{100}=0{,}01') + '. Einen Anteil wandelst du in Prozent um, indem du ihn auf den Nenner 100 erweiterst oder als Dezimalzahl schreibst und mal 100 rechnest: ' + m('\\frac{3}{4}=\\frac{75}{100}=75\\,\\%') + ', ' + m('0{,}08=8\\,\\%') + '.',
    beispiel: { aufgabe: '12 von 40 Kindern spielen ein Instrument. Wie viel Prozent sind das?', loesung: m('\\frac{12}{40}=\\frac{3}{10}=\\frac{30}{100}=30\\,\\%') },
    arten: [
      function (st) {                          /* Bruch -> Prozent */
        var n = aus([2, 4, 5, 10, 20, 25, 50]), z; do { z = ganz(1, n - 1); } while (ggt(z, n) !== 1);
        return aufgabe(st, { text: 'Schreibe in Prozent.', gegeben: fr(z, n),
          schritte: [S('Auf Hundertstel erweitern', 'Erweitere auf den Nenner 100. Wie heißt der Zähler?', ganzzahl({ praefix: fr(z, n) + '=' + fr('\\square', 100) + '\\quad\\square=', loesung: String(z * 100 / n) }))],
          ziel: ganzzahl({ titel: 'Prozent', frage: 'Wie viel Prozent sind das?', praefix: fr(z, n) + '=', loesung: String(z * 100 / n), einheit: '%' }),
          tipps: ['Hundertstel sind Prozent.', 'Erweitere mit ' + 100 / n + '.'],
          weg: [fr(z, n) + '=' + fr(z * 100 / n, 100) + '=' + (z * 100 / n) + '\\,\\%'] });
      },
      function (st) {                          /* Prozent <-> Dezimal */
        var p = muenze() ? ganz(1, 99) : ganz(1, 99) + ganz(1, 9) / 10, zuDez = muenze();
        return aufgabe(st, { text: zuDez ? 'Schreibe als Dezimalzahl.' : 'Schreibe in Prozent.', gegeben: zuDez ? tz(p) + '\\,\\%' : tz(runde(p / 100, 4)),
          schritte: [S('Rechenweg', zuDez ? 'Prozent in Dezimalzahl: Was rechnest du?' : 'Dezimalzahl in Prozent: Was rechnest du?', textWahl(['durch 100', 'mal 100'], zuDez ? 0 : 1))],
          ziel: dzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis auf.', loesung: zuDez ? runde(p / 100, 4) : runde(p, 2), einheit: zuDez ? undefined : '%' }),
          tipps: ['Prozent heißt Hundertstel.', zuDez ? 'Durch 100: Das Komma rückt zwei Stellen nach links.' : 'Mal 100: Das Komma rückt zwei Stellen nach rechts.'],
          weg: [zuDez ? tz(p) + '\\,\\%=' + tz(runde(p / 100, 4)) : tz(runde(p / 100, 4)) + '=' + tz(p) + '\\,\\%'] });
      },
      function (st) {                          /* Anteil aus Anzahlen */
        var G = aus([20, 25, 40, 50, 80, 200, 400]), p, W; do { p = ganz(1, 19) * 5; W = G * p / 100; } while (W !== Math.round(W));
        return aufgabe(st, { text: W + ' von ' + G + ' Befragten finden das neue Schulessen gut. Wie viel Prozent sind das?',
          schritte: [S('Als Bruch', 'Schreibe den Anteil als Bruch: Zähler ' + W + ', Nenner ' + G + '. Kürze so weit, dass du gut auf 100 erweitern kannst.', bzahl({ loesung: brTex(Br(W, G)), form: ['alsBruch'] }))],
          ziel: ganzzahl({ titel: 'Prozent', frage: 'Wie viel Prozent sind das?', loesung: String(p), einheit: '%' }),
          tipps: ['Anteil = Teil : Ganzes.', 'Rechne ' + W + ' : ' + G + ' und dann mal 100.'],
          weg: [fr(W, G) + '=' + tz(p / 100) + '=' + p + '\\,\\%'] });
      }
    ]
  });

  /* ================= 7.10 Grundwert, Prozentwert, Prozentsatz ================= */
  A.thema('7.10', {
    kurz: 'Der Grundwert G ist das Ganze (100 %), der Prozentwert W der Anteil davon, der Prozentsatz p % gibt den Anteil in Prozent an. Es gilt ' + m('W=G\\cdot\\frac{p}{100}') + '. Umgestellt: ' + m('G=W:\\frac{p}{100}') + ' und ' + m('p\\,\\%=W:G') + '. Mit dem Dreisatz geht es immer über 1 %.',
    beispiel: { aufgabe: 'Wie viel sind 15 % von 240 €?', loesung: m('240\\cdot 0{,}15=36') + ', also 36 €.' },
    arten: [
      function (st) {                          /* W gesucht */
        var G = ganz(4, 60) * 10, p = aus([5, 10, 15, 20, 25, 30, 40, 12, 8, 75]), W = runde(G * p / 100, 2);
        return aufgabe(st, { text: 'Berechne ' + p + ' % von ' + G + ' €.',
          schritte: [S('1 % berechnen', 'Wie viel ist 1 % von ' + G + ' €?', dzahl({ praefix: G + ':100=', loesung: G / 100, einheit: '€' }))],
          ziel: dzahl({ titel: 'Prozentwert', frage: 'Wie viel sind ' + p + ' %?', praefix: 'W=', loesung: W, einheit: '€' }),
          tipps: [m('W=G\\cdot\\frac{p}{100}') + '.', 'Rechne ' + tt(G / 100) + ' € · ' + p + '.'],
          weg: ['W=' + G + '\\cdot ' + tz(p / 100) + '=' + tz(W)] });
      },
      function (st) {                          /* p gesucht */
        var G = aus([40, 50, 80, 120, 200, 250, 400, 500]), p = ganz(1, 19) * 5, W = G * p / 100;
        if (W !== Math.round(W)) { p = 50; W = G / 2; }
        return aufgabe(st, { text: 'Von ' + G + ' Losen sind ' + W + ' Gewinne. Wie viel Prozent der Lose gewinnen?',
          schritte: [S('Anteil als Dezimalzahl', 'Teile den Prozentwert durch den Grundwert.', dzahl({ praefix: W + ':' + G + '=', loesung: p / 100 }))],
          ziel: ganzzahl({ titel: 'Prozentsatz', frage: 'Schreibe den Anteil in Prozent.', praefix: 'p=', loesung: String(p), einheit: '%' }),
          tipps: [m('p\\,\\%=W:G') + '.', 'Die Dezimalzahl mal 100 ergibt die Prozentzahl.'],
          weg: [W + ':' + G + '=' + tz(p / 100) + '=' + p + '\\,\\%'] });
      },
      function (st) {                          /* G gesucht */
        var p = aus([5, 10, 20, 25, 40, 50, 15, 30]), G = ganz(2, 40) * 20, W = G * p / 100;
        return aufgabe(st, { text: p + ' % der Schülerinnen und Schüler einer Schule kommen mit dem Fahrrad. Das sind ' + W + '. Wie viele besuchen die Schule?',
          schritte: [S('1 % berechnen', 'Wie viele sind 1 %?', dzahl({ praefix: W + ':' + p + '=', loesung: runde(W / p, 4) }))],
          ziel: ganzzahl({ titel: 'Grundwert', frage: 'Wie viele sind 100 %?', praefix: 'G=', loesung: String(G) }),
          tipps: ['Gesucht ist das Ganze, also der Grundwert.', 'Dreisatz: ' + p + ' % ≙ ' + W + ', 1 % ≙ ' + tt(runde(W / p, 4)) + ', 100 % ≙ ?'],
          weg: ['G=' + W + ':' + tz(p / 100) + '=' + G] });
      }
    ]
  });

  /* ================= 7.11 Vermehrter und verminderter Grundwert ================= */
  A.thema('7.11', {
    kurz: 'Wird ein Preis um p % erhöht, ist der neue Preis ' + m('(100+p)\\,\\%') + ' des alten: ' + m('G\\cdot(1+\\frac{p}{100})') + '. Bei einer Senkung (Rabatt) um p % bleiben ' + m('(100-p)\\,\\%') + ': ' + m('G\\cdot(1-\\frac{p}{100})') + '. Die Mehrwertsteuer beträgt meist 19 %, Skonto ist ein Rabatt bei schneller Zahlung.',
    beispiel: { aufgabe: 'Eine Jacke kostet 80 €. Sie wird um 25 % reduziert. Neuer Preis?', loesung: m('80\\cdot 0{,}75=60') + ', also 60 €.' },
    arten: [
      function (st) {                          /* Rabatt */
        var G = ganz(4, 40) * 5, p = aus([10, 15, 20, 25, 30, 40, 50]), neu = runde(G * (100 - p) / 100, 2);
        return aufgabe(st, { text: 'Ein Rucksack kostet ' + G + ' €. Im Schlussverkauf gibt es ' + p + ' % Rabatt. Wie viel kostet er jetzt?',
          schritte: [S('Verbleibender Anteil', 'Wie viel Prozent des alten Preises musst du noch bezahlen?', ganzzahl({ praefix: '100\\,\\%-' + p + '\\,\\%=', loesung: String(100 - p), einheit: '%' }))],
          ziel: dzahl({ titel: 'Neuer Preis', frage: 'Berechne den neuen Preis.', praefix: G + '\\cdot ' + tz((100 - p) / 100) + '=', loesung: neu, einheit: '€' }),
          tipps: ['Bei ' + p + ' % Rabatt zahlst du ' + (100 - p) + ' %.', 'Rechne ' + G + ' · ' + tt((100 - p) / 100) + '.'],
          weg: [G + '\\cdot ' + tz((100 - p) / 100) + '=' + tz(neu)] });
      },
      function (st) {                          /* Mehrwertsteuer */
        var netto = ganz(5, 80) * 10, brutto = runde(netto * 1.19, 2);
        return aufgabe(st, { text: 'Ein Fahrrad kostet ohne Mehrwertsteuer ' + netto + ' €. Dazu kommen 19 % Mehrwertsteuer. Wie viel kostet es mit Steuer?',
          schritte: [S('Wachstumsfaktor', 'Mit welcher Zahl multiplizierst du für +19 %?', dzahl({ loesung: 1.19 }))],
          ziel: dzahl({ titel: 'Preis mit Steuer', frage: 'Rechne aus.', praefix: netto + '\\cdot 1{,}19=', loesung: brutto, einheit: '€' }),
          tipps: ['Neuer Preis = 119 % des alten.', '119 % = 1,19.'],
          weg: [netto + '\\cdot 1{,}19=' + tz(brutto)] });
      },
      function (st) {                          /* Ursprungspreis */
        var p = aus([10, 20, 25, 50]), G = ganz(2, 30) * 20, neu = G * (100 - p) / 100;
        return aufgabe(st, { text: 'Nach einer Preissenkung um ' + p + ' % kostet eine Spielkonsole ' + tt(neu) + ' €. Wie viel hat sie vorher gekostet?',
          schritte: [S('Anteil des neuen Preises', 'Der neue Preis entspricht wie viel Prozent des alten?', ganzzahl({ loesung: String(100 - p), einheit: '%' })),
                     S('1 % des alten Preises', 'Wie viel sind 1 %?', dzahl({ praefix: tz(neu) + ':' + (100 - p) + '=', loesung: runde(neu / (100 - p), 4), einheit: '€' }))],
          ziel: ganzzahl({ titel: 'Alter Preis', frage: 'Wie viel sind 100 %?', loesung: String(G), einheit: '€' }),
          tipps: ['Der alte Preis ist der Grundwert (100 %). Der neue Preis sind ' + (100 - p) + ' % davon.', 'Rechne ' + tt(neu) + ' : ' + tt((100 - p) / 100) + '.'],
          weg: [tz(neu) + ':' + tz((100 - p) / 100) + '=' + G] });
      }
    ]
  });

  /* ================= 7.12 Zinsen ================= */
  A.thema('7.12', {
    kurz: 'Zinsen sind Prozentrechnung mit Geld: Das Kapital K ist der Grundwert, der Zinssatz p % der Prozentsatz, die Jahreszinsen Z der Prozentwert: ' + m('Z=K\\cdot\\frac{p}{100}') + '. Beim Zinseszins werden die Zinsen mitverzinst. Nach n Jahren ist das Kapital ' + m('K_n=K\\cdot(1+\\frac{p}{100})^n') + '.',
    beispiel: { aufgabe: '2000 € werden 2 Jahre zu 3 % mit Zinseszins angelegt.', loesung: m('2000\\cdot 1{,}03^2=2121{,}80') + ' €.' },
    arten: [
      function (st) {                          /* Jahreszinsen */
        var K = ganz(5, 60) * 100, p = aus([1, 1.5, 2, 2.5, 3, 4, 5]), Z = runde(K * p / 100, 2);
        return aufgabe(st, { text: 'Herr Kaya legt ' + tt(K) + ' € für ein Jahr zu einem Zinssatz von ' + tt(p) + ' % an. Wie viele Zinsen bekommt er?',
          schritte: [S('Zinssatz als Dezimalzahl', 'Schreibe ' + tt(p) + ' % als Dezimalzahl.', dzahl({ loesung: runde(p / 100, 4) }))],
          ziel: dzahl({ titel: 'Zinsen', frage: 'Berechne die Jahreszinsen.', praefix: 'Z=' + tz(K) + '\\cdot ' + tz(runde(p / 100, 4)) + '=', loesung: Z, einheit: '€' }),
          tipps: [m('Z=K\\cdot\\frac{p}{100}') + '.', 'Rechne ' + tt(K) + ' · ' + tt(p / 100) + '.'],
          weg: ['Z=' + tz(K) + '\\cdot ' + tz(p / 100) + '=' + tz(Z)] });
      },
      function (st) {                          /* Zinseszins */
        var K = ganz(1, 20) * 500, p = aus([2, 3, 4, 5]), n = ganz(2, 3), q = 1 + p / 100, K1 = runde(K * q, 2), Kn = runde(K * Math.pow(q, n), 2);
        return aufgabe(st, { text: tt(K) + ' € werden ' + n + ' Jahre lang zu ' + p + ' % mit Zinseszins angelegt. Wie hoch ist das Kapital danach? Runde auf Cent.',
          schritte: [S('Nach einem Jahr', 'Wie hoch ist das Kapital nach 1 Jahr?', rund({ praefix: tz(K) + '\\cdot ' + tz(q) + '=', loesung: K1, einheit: '€' }, 2))],
          ziel: rund({ titel: 'Nach ' + n + ' Jahren', frage: 'Multipliziere ' + n + '-mal mit ' + tt(q) + '.', praefix: tz(K) + '\\cdot ' + tz(q) + '^' + n + '\\approx', loesung: Kn, einheit: '€' }, 2),
          tipps: ['Jedes Jahr wird das Kapital mit ' + tt(q) + ' multipliziert.', m('K_' + n + '=' + tz(K) + '\\cdot ' + tz(q) + '^' + n) + '.'],
          weg: ['K_' + n + '=' + tz(K) + '\\cdot ' + tz(q) + '^' + n + '\\approx ' + tz(Kn, 2)] });
      },
      function (st) {                          /* Zinssatz gesucht */
        var K = ganz(2, 40) * 500, p = aus([1, 2, 2.5, 3, 4, 5]), Z = runde(K * p / 100, 2);
        return aufgabe(st, { text: 'Für ein Guthaben von ' + tt(K) + ' € gibt es nach einem Jahr ' + tt(Z) + ' € Zinsen. Wie hoch ist der Zinssatz?',
          schritte: [S('Anteil berechnen', 'Teile die Zinsen durch das Kapital.', dzahl({ praefix: tz(Z) + ':' + tz(K) + '=', loesung: runde(p / 100, 4) }))],
          ziel: dzahl({ titel: 'Zinssatz', frage: 'Schreibe in Prozent.', praefix: 'p=', loesung: p, einheit: '%' }),
          tipps: [m('p\\,\\%=Z:K') + '.', 'Mal 100 ergibt die Prozentzahl.'],
          weg: [tz(Z) + ':' + tz(K) + '=' + tz(p / 100) + '=' + tz(p) + '\\,\\%'] });
      }
    ]
  });

  /* ================= 7.13 Häufigkeiten ================= */
  A.thema('7.13', {
    kurz: 'Die absolute Häufigkeit gibt an, wie oft ein Ergebnis vorkommt. Die relative Häufigkeit ist der Anteil an allen Versuchen: ' + m('\\text{relative Häufigkeit}=\\frac{\\text{absolute Häufigkeit}}{\\text{Anzahl aller Versuche}}') + '. Du kannst sie als Bruch, Dezimalzahl oder in Prozent angeben.',
    beispiel: { aufgabe: 'Bei 50 Würfen fiel 9-mal eine Sechs. Relative Häufigkeit?', loesung: m('\\frac{9}{50}=0{,}18=18\\,\\%') },
    arten: [
      function (st) {                          /* relative Häufigkeit */
        var n = aus([20, 25, 40, 50, 100, 200]), a = ganz(1, n / 2);
        return aufgabe(st, { text: 'Eine Münze wurde ' + n + '-mal geworfen. ' + a + '-mal fiel „Zahl“. Gib die relative Häufigkeit von „Zahl“ als Dezimalzahl an.',
          schritte: [S('Als Bruch', 'Schreibe die relative Häufigkeit als Bruch: absolute Häufigkeit durch Anzahl der Würfe.', bzahl({ loesung: brTex(Br(a, n)), form: ['alsBruch'] }))],
          ziel: dzahl({ titel: 'Als Dezimalzahl', frage: 'Schreibe als Dezimalzahl.', loesung: runde(a / n, 4) }),
          tipps: ['Relative Häufigkeit = ' + a + ' : ' + n + '.', 'Erweitere auf den Nenner 100 oder teile schriftlich.'],
          weg: [fr(a, n) + '=' + tz(runde(a / n, 4))] });
      },
      function (st) {                          /* absolute aus relativer */
        var n = aus([40, 50, 80, 120, 200, 300]), p = aus([10, 15, 20, 25, 30, 40, 45]), a = n * p / 100;
        if (a !== Math.round(a)) { p = 25; a = n / 4; }
        return aufgabe(st, { text: 'Bei einer Umfrage unter ' + n + ' Jugendlichen gaben ' + p + ' % an, täglich Sport zu treiben. Wie viele Jugendliche sind das?',
          schritte: [S('Relative Häufigkeit als Dezimalzahl', 'Schreibe ' + p + ' % als Dezimalzahl.', dzahl({ loesung: p / 100 }))],
          ziel: ganzzahl({ titel: 'Absolute Häufigkeit', frage: 'Wie viele Jugendliche sind das?', praefix: n + '\\cdot ' + tz(p / 100) + '=', loesung: String(a) }),
          tipps: ['absolute Häufigkeit = relative Häufigkeit · Anzahl.', 'Rechne ' + n + ' · ' + tt(p / 100) + '.'],
          weg: [n + '\\cdot ' + tz(p / 100) + '=' + a] });
      }
    ]
  });

  /* ================= 7.14 Wahrscheinlichkeiten ================= */
  A.thema('7.14', {
    kurz: 'Bei einem Laplace-Experiment sind alle Ergebnisse gleich wahrscheinlich, zum Beispiel beim fairen Würfel. Dann gilt ' + m('P(E)=\\frac{\\text{Anzahl der günstigen Ergebnisse}}{\\text{Anzahl aller Ergebnisse}}') + '. Das Gegenereignis ' + m('\\overline{E}') + ' tritt ein, wenn E nicht eintritt: ' + m('P(\\overline{E})=1-P(E)') + '.',
    beispiel: { aufgabe: 'Wie groß ist die Wahrscheinlichkeit, eine Zahl größer als 4 zu würfeln?', loesung: 'Günstig: 5, 6. ' + m('P=\\frac{2}{6}=\\frac{1}{3}') + '.' },
    arten: [
      function (st) {                          /* Würfel */
        var ereig = aus([['eine gerade Zahl', [2, 4, 6]], ['eine Primzahl', [2, 3, 5]], ['eine Zahl größer als 2', [3, 4, 5, 6]], ['eine Zahl kleiner als 3', [1, 2]], ['eine Sechs', [6]], ['ein Vielfaches von 3', [3, 6]]]);
        return aufgabe(st, { text: 'Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für ' + ereig[0] + '?',
          schritte: [S('Alle Ergebnisse', 'Wie viele mögliche Ergebnisse gibt es?', ganzzahl({ loesung: '6' })),
                     S('Günstige Ergebnisse', 'Wie viele Ergebnisse gehören zum Ereignis?', ganzzahl({ loesung: String(ereig[1].length) }))],
          ziel: bzahl({ titel: 'Wahrscheinlichkeit', frage: 'Gib die Wahrscheinlichkeit als gekürzten Bruch an.', praefix: 'P=', loesung: brTex(Br(ereig[1].length, 6)) }),
          tipps: ['Günstig sind: ' + ereig[1].join(', ') + '.', m('P=\\frac{' + ereig[1].length + '}{6}') + ', dann kürzen.'],
          weg: ['P=' + fr(ereig[1].length, 6) + (ggt(ereig[1].length, 6) > 1 ? '=' + brTex(Br(ereig[1].length, 6)) : '')] });
      },
      function (st) {                          /* Urne */
        var r = ganz(1, 8), b = ganz(1, 8), g = ganz(1, 6), n = r + b + g, farbe = aus([['rote', r], ['blaue', b], ['grüne', g]]);
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote, ' + b + ' blaue und ' + g + ' grüne Kugeln. Eine Kugel wird zufällig gezogen. Wie groß ist die Wahrscheinlichkeit für eine ' + farbe[0].replace(/e$/, 'e') + ' Kugel?',
          schritte: [S('Alle Kugeln', 'Wie viele Kugeln sind es insgesamt?', ganzzahl({ praefix: r + '+' + b + '+' + g + '=', loesung: String(n) }))],
          ziel: bzahl({ titel: 'Wahrscheinlichkeit', frage: 'Gib die Wahrscheinlichkeit als gekürzten Bruch an.', praefix: 'P=', loesung: brTex(Br(farbe[1], n)) }),
          tipps: ['Jede Kugel wird mit gleicher Wahrscheinlichkeit gezogen.', 'Günstig: ' + farbe[1] + ' von ' + n + ' Kugeln.'],
          weg: ['P=' + fr(farbe[1], n) + (ggt(farbe[1], n) > 1 ? '=' + brTex(Br(farbe[1], n)) : '')] });
      },
      function (st) {                          /* Gegenereignis */
        var n = aus([8, 10, 12, 20]), k = ganz(1, n - 1), e = Br(n - k, n);
        return aufgabe(st, { text: 'Ein Glücksrad hat ' + n + ' gleich große Felder, davon ' + k + ' Gewinnfelder. Wie groß ist die Wahrscheinlichkeit, nicht zu gewinnen?',
          schritte: [S('Gewinnwahrscheinlichkeit', 'Wie groß ist die Wahrscheinlichkeit zu gewinnen?', bzahl({ praefix: 'P(E)=', loesung: brTex(Br(k, n)) }))],
          ziel: bzahl({ titel: 'Gegenereignis', frage: 'Rechne ' + m('1-P(E)') + '.', praefix: 'P(\\overline{E})=', loesung: brTex(e) }),
          tipps: [m('P(\\overline{E})=1-P(E)') + '.', 'Oder zähle die Nieten: ' + (n - k) + ' von ' + n + '.'],
          weg: ['P(\\overline{E})=1-' + brTex(Br(k, n)) + '=' + brTex(e)] });
      }
    ]
  });

  /* ================= 7.15 Terme aufstellen und berechnen ================= */
  A.thema('7.15', {
    kurz: 'Ein Term ist ein Rechenausdruck mit Zahlen und Variablen, zum Beispiel ' + m('3x+5') + '. Die Variable ist ein Platzhalter für eine Zahl. Setzt du für x eine Zahl ein, kannst du den Wert des Terms berechnen. Dabei gilt Punkt vor Strich: ' + m('3\\cdot 4+5=17') + '.',
    beispiel: { aufgabe: 'Berechne ' + m('2x^2-3x') + ' für ' + m('x=-2') + '.', loesung: m('2\\cdot(-2)^2-3\\cdot(-2)=8+6=14') },
    arten: [
      function (st) {                          /* einsetzen */
        var a = ohneNull(-6, 6), b = ohneNull(-9, 9), x = ohneNull(-5, 6), w = a * x + b;
        return aufgabe(st, { text: 'Berechne den Wert des Terms für x = ' + tt(x) + '.', gegeben: summe([[a, 'x'], [b, '']]),
          schritte: [S('Produkt', 'Setze ein und rechne zuerst das Produkt.', ganzzahl({ praefix: a + '\\cdot ' + k(x) + '=', loesung: String(a * x) }))],
          ziel: ganzzahl({ titel: 'Wert des Terms', frage: 'Rechne zu Ende.', praefix: (a * x < 0 ? '(' + a * x + ')' : a * x) + (b < 0 ? '' : '+') + b + '=', loesung: String(w) }),
          tipps: ['Setze für x die Zahl ' + tt(x) + ' ein. Negative Zahlen in Klammern.', 'Punkt vor Strich.'],
          weg: [a + '\\cdot ' + k(x) + (b < 0 ? '' : '+') + b + '=' + w] });
      },
      function (st) {                          /* Term aus Text */
        var p = ganz(2, 9), g, typ = ganz(0, 2), opts; do { g = ganz(1, 9); } while (g === p);
        if (typ === 0) opts = [{ html: 'Ein Kino-Abo kostet ' + g + ' € im Monat plus ' + p + ' € pro Film. Kosten für x Filme?', t: p + 'x+' + g }];
        else if (typ === 1) opts = [{ html: 'Lena hat ' + (g + 20) + ' €. Jede Woche gibt sie ' + p + ' € aus. Geld nach x Wochen?', t: (g + 20) + '-' + p + 'x' }];
        else opts = [{ html: 'Ein Rechteck ist x cm breit und ' + p + ' cm länger als breit. Umfang?', t: '2x+2(x+' + p + ')' }];
        var r = opts[0], falsch = typ === 0 ? [g + 'x+' + p, p + 'x-' + g] : typ === 1 ? [p + 'x-' + (g + 20), (g + 20) + 'x-' + p] : ['2x+' + p, 'x+(x+' + p + ')'];
        return aufgabe(st, { text: r.html,
          schritte: [S('Variable verstehen', 'Wofür steht x?', textWahl([typ === 0 ? 'Anzahl der Filme' : typ === 1 ? 'Anzahl der Wochen' : 'Breite in cm', 'Preis in €'], 0))],
          ziel: wahl({ titel: 'Term wählen', frage: 'Welcher Term passt?', optionen: [{ tex: r.t, ok: true }, { tex: falsch[0] }, { tex: falsch[1] }] }),
          tipps: ['Was pro Stück oder pro Woche anfällt, steht vor dem x.', 'Ein fester Betrag wird einmal addiert oder steht am Anfang.'],
          weg: [r.t] });
      },
      function (st) {                          /* Quadrat einsetzen */
        var a = ohneNull(-3, 3), b = ohneNull(-5, 5), x = ohneNull(-4, 4), w = a * x * x + b * x;
        return aufgabe(st, { text: 'Berechne den Wert des Terms für x = ' + tt(x) + '.', gegeben: summe([[a, 'x^2'], [b, 'x']]),
          schritte: [S('Quadrat', 'Berechne ' + m('x^2') + '.', ganzzahl({ praefix: k(x) + '^2=', loesung: String(x * x) })),
                     S('Erster Summand', 'Berechne ' + m(a + '\\cdot x^2') + '.', ganzzahl({ praefix: a + '\\cdot ' + (x * x) + '=', loesung: String(a * x * x) }))],
          ziel: ganzzahl({ titel: 'Wert', frage: 'Rechne zu Ende.', loesung: String(w) }),
          tipps: ['Potenz vor Punkt vor Strich.', m(k(x) + '^2=' + x * x) + ', das Quadrat ist immer positiv.'],
          weg: [a + '\\cdot ' + k(x) + '^2' + (b < 0 ? '' : '+') + b + '\\cdot ' + k(x) + '=' + w] });
      }
    ]
  });

  /* ================= 7.16 Terme vereinfachen ================= */
  A.thema('7.16', {
    kurz: 'Gleichartige Terme, also Terme mit derselben Variablen, darfst du zusammenfassen: ' + m('3x+5x=8x') + '. Zahlen und Terme mit x bleiben getrennt: ' + m('3x+5') + ' lässt sich nicht weiter vereinfachen. Beim Multiplizieren rechnest du Zahl mal Zahl und Variable mal Variable: ' + m('3x\\cdot 4y=12xy') + '.',
    beispiel: { aufgabe: 'Vereinfache ' + m('4a+3b-a+5b') + '.', loesung: m('3a+8b') },
    arten: [
      function (st) {                          /* zusammenfassen x und y */
        var v = aus([['x', 'y'], ['a', 'b']]), a = ohneNull(-9, 9), b = ohneNull(-9, 9), c, d;
        do { c = ohneNull(-9, 9); } while (a + c === 0); do { d = ohneNull(-9, 9); } while (b + d === 0);
        var erg = summe([[a + c, v[0]], [b + d, v[1]]]);
        return aufgabe(st, { text: 'Fasse so weit wie möglich zusammen.', gegeben: summe([[a, v[0]], [b, v[1]], [c, v[0]], [d, v[1]]]),
          schritte: [S('Teile mit ' + v[0], 'Fasse nur die Teile mit ' + m(v[0]) + ' zusammen.', term({ variable: v[0], variablen: [v[0]], praefix: summe([[a, v[0]], [c, v[0]]]) + '=', loesung: summe([[a + c, v[0]]]), form: ['zusammengefasst'] })),
                     S('Teile mit ' + v[1], 'Fasse jetzt die Teile mit ' + m(v[1]) + ' zusammen.', term({ variable: v[1], variablen: [v[1]], praefix: summe([[b, v[1]], [d, v[1]]]) + '=', loesung: summe([[b + d, v[1]]]), form: ['zusammengefasst'] }))],
          ziel: term({ titel: 'Ergebnis', frage: 'Schreibe beide Teile als einen Term.', variablen: v, loesung: erg, form: ['zusammengefasst'] }),
          tipps: ['Nur gleichartige Terme zusammenfassen.', 'Sortiere: erst alle ' + v[0] + ', dann alle ' + v[1] + '.'],
          weg: [erg] });
      },
      function (st) {                          /* Produkt */
        var a = ohneNull(-6, 6), b = ganz(2, 7), v = aus([['x', 'y'], ['a', 'b'], ['x', 'x']]), erg = v[0] === v[1] ? summe([[a * b, 'x^2']]) : summe([[a * b, v[0] + v[1]]]);
        return aufgabe(st, { text: 'Vereinfache.', gegeben: summe([[a, v[0]]]) + '\\cdot ' + b + v[1],
          schritte: [S('Zahlen multiplizieren', 'Multipliziere die Zahlen.', ganzzahl({ praefix: k(a) + '\\cdot ' + b + '=', loesung: String(a * b) }))],
          ziel: term({ titel: 'Ergebnis', frage: 'Schreibe die Zahl vor die Variablen.', variablen: v[0] === v[1] ? ['x'] : v, loesung: erg, form: ['vereinfacht', 'zahlVorn'] }),
          tipps: ['Zahl mal Zahl, Variable mal Variable.', v[0] === v[1] ? m('x\\cdot x=x^2') + '.' : 'Die Variablen schreibst du nebeneinander: ' + m(v[0] + v[1]) + '.'],
          weg: [erg] });
      }
    ]
  });

  /* ================= 7.17 Winkel an Geraden ================= */
  var ORTE = ['o1', 'o2', 'o3', 'o4', 'u1', 'u2', 'u3', 'u4'];
  function winkelBei(ort, w) { var q = +ort[1]; return q === 1 || q === 3 ? w : 180 - w; }
  function beziehung(a, b) {
    if (a === b) return 'gleich';
    if (a[0] === b[0]) return Math.abs(+a[1] - +b[1]) === 2 ? 'Scheitelwinkel' : 'Nebenwinkel';
    if (a[1] === b[1]) return 'Stufenwinkel';
    var g = { 1: 3, 3: 1, 2: 4, 4: 2 }; if (+b[1] === g[+a[1]]) return 'Wechselwinkel';
    return 'Nebenwinkel eines Stufenwinkels';
  }
  A.thema('7.17', {
    kurz: 'Nebenwinkel ergänzen sich zu 180°. Scheitelwinkel liegen sich gegenüber und sind gleich groß. Werden zwei parallele Geraden von einer dritten geschnitten, sind Stufenwinkel (gleiche Lage an beiden Kreuzungen) und Wechselwinkel (über Kreuz) gleich groß.',
    beispiel: { aufgabe: 'α = 65°. Wie groß ist sein Nebenwinkel?', loesung: m('180°-65°=115°') },
    arten: [
      function (st) {                          /* Nebenwinkel */
        var a = ganz(25, 155);
        return aufgabe(st, { text: 'Zwei Geraden schneiden sich. α = ' + a + '°. Wie groß ist sein Nebenwinkel β?', bild: B.kreuzung({ winkel: a > 90 ? 180 - a : a, marken: a > 90 ? [{ ort: 'o2', name: 'α' }, { ort: 'o1', name: 'β' }] : [{ ort: 'o1', name: 'α' }, { ort: 'o2', name: 'β' }] }),
          schritte: [S('Regel', 'Wie groß sind Nebenwinkel zusammen?', ganzzahl({ loesung: '180', einheit: '°' }))],
          ziel: ganzzahl({ titel: 'Nebenwinkel', frage: 'Berechne β.', praefix: '\\beta=180°-' + a + '°=', loesung: String(180 - a), einheit: '°' }),
          tipps: ['Nebenwinkel ergänzen sich zu 180°.', 'Rechne 180 − ' + a + '.'],
          weg: ['\\beta=180°-' + a + '°=' + (180 - a) + '°'] });
      },
      function (st) {                          /* an Parallelen */
        var w = ganz(35, 80), a, b; do { a = aus(ORTE); b = aus(ORTE); } while (a === b || beziehung(a, b) === 'Nebenwinkel eines Stufenwinkels');
        var wa = winkelBei(a, w), wb = winkelBei(b, w), bez = beziehung(a, b);
        return aufgabe(st, { text: 'Die Geraden g und h sind parallel. α = ' + wa + '°. Wie groß ist β?', bild: B.kreuzung({ winkel: w, marken: [{ ort: a, name: 'α' }, { ort: b, name: 'β' }] }),
          schritte: [S('Beziehung erkennen', 'Wie liegen α und β zueinander?', textWahl(['Nebenwinkel', 'Scheitelwinkel', 'Stufenwinkel', 'Wechselwinkel'], ['Nebenwinkel', 'Scheitelwinkel', 'Stufenwinkel', 'Wechselwinkel'].indexOf(bez)))],
          ziel: ganzzahl({ titel: 'β berechnen', frage: bez === 'Nebenwinkel' ? 'Nebenwinkel ergänzen sich zu 180°.' : 'Diese Winkel sind gleich groß.', praefix: '\\beta=', loesung: String(wb), einheit: '°' }),
          tipps: ['Stufen- und Wechselwinkel an Parallelen sind gleich groß, Scheitelwinkel auch.', 'Nebenwinkel ergänzen sich zu 180°.'],
          weg: [{ text: 'α und β sind ' + bez + '. β = ' + wb + '°.' }] });
      }
    ]
  });

  /* ================= 7.18 Innenwinkelsumme ================= */
  A.thema('7.18', {
    kurz: 'In jedem Dreieck beträgt die Summe der Innenwinkel 180°: ' + m('\\alpha+\\beta+\\gamma=180°') + '. Nach Winkeln: spitzwinklig (alle unter 90°), rechtwinklig (ein 90°-Winkel), stumpfwinklig (ein Winkel über 90°). Nach Seiten: gleichschenklig (zwei gleich lange Seiten, die Basiswinkel sind gleich groß), gleichseitig (alle Seiten gleich, alle Winkel 60°).',
    beispiel: { aufgabe: 'α = 48°, β = 75°. Berechne γ.', loesung: m('\\gamma=180°-48°-75°=57°') },
    arten: [
      function (st) {                          /* dritter Winkel */
        var a = ganz(25, 100), b = ganz(20, 150 - a), c = 180 - a - b;
        return aufgabe(st, { text: 'Berechne den dritten Winkel γ.', bild: B.dreieckW({ A: a, B: b, ta: 'α = ' + a + '°', tb: 'β = ' + b + '°', tc: 'γ' }),
          schritte: [S('Bekannte Winkel addieren', 'Addiere α und β.', ganzzahl({ praefix: a + '°+' + b + '°=', loesung: String(a + b), einheit: '°' }))],
          ziel: ganzzahl({ titel: 'γ', frage: 'Ergänze zu 180°.', praefix: '\\gamma=180°-' + (a + b) + '°=', loesung: String(c), einheit: '°' }),
          tipps: ['Innenwinkelsumme: 180°.', 'γ = 180° − α − β.'],
          weg: ['\\gamma=180°-' + a + '°-' + b + '°=' + c + '°'] });
      },
      function (st) {                          /* gleichschenklig */
        var spitze = muenze(), g = spitze ? ganz(10, 70) * 2 : 0, basis = spitze ? (180 - g) / 2 : ganz(20, 80);
        if (!spitze) g = 180 - 2 * basis;
        return aufgabe(st, { text: spitze ? 'Ein gleichschenkliges Dreieck hat an der Spitze den Winkel γ = ' + g + '°. Wie groß sind die Basiswinkel?' : 'In einem gleichschenkligen Dreieck ist ein Basiswinkel ' + basis + '° groß. Wie groß ist der Winkel γ an der Spitze?',
          bild: B.dreieckW({ A: basis, B: basis, ta: spitze ? 'α' : 'α = ' + basis + '°', tb: 'β', tc: spitze ? 'γ = ' + g + '°' : 'γ' }),
          schritte: [S('Basiswinkel', 'Was gilt für die beiden Basiswinkel?', textWahl(['Sie sind gleich groß.', 'Sie ergeben zusammen 90°.'], 0))],
          ziel: ganzzahl({ titel: spitze ? 'Basiswinkel' : 'Winkel an der Spitze', frage: 'Rechne mit der Innenwinkelsumme.', praefix: spitze ? '\\alpha=(180°-' + g + '°):2=' : '\\gamma=180°-2\\cdot ' + basis + '°=', loesung: String(spitze ? basis : g), einheit: '°' }),
          tipps: ['Im gleichschenkligen Dreieck sind die Basiswinkel gleich groß.', 'Die drei Winkel ergeben 180°.'],
          weg: [spitze ? '\\alpha=\\beta=(180°-' + g + '°):2=' + basis + '°' : '\\gamma=180°-2\\cdot ' + basis + '°=' + g + '°'] });
      },
      function (st) {                          /* Art nach Winkeln */
        var t = ganz(0, 2), a, b; if (t === 1) { a = ganz(20, 70); b = 90 - a; } else if (t === 2) { a = ganz(15, 40); b = ganz(15, 85 - a); } else { a = ganz(50, 80); b = ganz(Math.max(20, 91 - a), 80); }
        var c = 180 - a - b;
        return aufgabe(st, { text: 'Ein Dreieck hat die Winkel α = ' + a + '° und β = ' + b + '°. Welche Art von Dreieck ist es?',
          schritte: [S('Dritter Winkel', 'Berechne γ.', ganzzahl({ praefix: '\\gamma=', loesung: String(c), einheit: '°' }))],
          ziel: wahl({ titel: 'Dreiecksart', frage: 'Wie heißt das Dreieck nach seinen Winkeln?', festeReihenfolge: true, optionen: [{ html: 'spitzwinklig', ok: c < 90 && a < 90 && b < 90 }, { html: 'rechtwinklig', ok: c === 90 }, { html: 'stumpfwinklig', ok: c > 90 }] }),
          tipps: ['Bestimme zuerst den dritten Winkel.', 'Gibt es einen Winkel mit genau 90° oder über 90°?'],
          weg: [{ text: 'γ = ' + c + '°. Das Dreieck ist ' + (c === 90 ? 'rechtwinklig' : c > 90 ? 'stumpfwinklig' : 'spitzwinklig') + '.' }] });
      }
    ]
  });

  /* ================= 7.19 Kongruenzsätze ================= */
  var SAETZE = [['SSS', 'drei Seiten'], ['SWS', 'zwei Seiten und der eingeschlossene Winkel'], ['WSW', 'eine Seite und die beiden anliegenden Winkel'], ['SsW', 'zwei Seiten und der Winkel, der der größeren Seite gegenüberliegt']];
  A.thema('7.19', {
    kurz: 'Ein Dreieck ist eindeutig konstruierbar, wenn die gegebenen Stücke zu einem Kongruenzsatz passen: SSS (drei Seiten), SWS (zwei Seiten und der Winkel dazwischen), WSW (eine Seite und die zwei anliegenden Winkel), SsW (zwei Seiten und der Winkel gegenüber der größeren Seite). Bei drei Seiten muss die Dreiecksungleichung gelten: Zwei Seiten zusammen sind länger als die dritte.',
    beispiel: { aufgabe: 'Gegeben: a = 5 cm, b = 7 cm, γ = 40°. Welcher Kongruenzsatz?', loesung: 'γ liegt zwischen a und b, also SWS.' },
    ekurs: 'Im E-Kurs konstruierst du zusätzlich die Mittelsenkrechten der Seiten. Sie schneiden sich im Mittelpunkt des Umkreises, der durch alle drei Ecken geht.',
    arten: [
      function (st) {                          /* Satz erkennen */
        var t = ganz(0, 3), a = ganz(3, 8), b = ganz(3, 8), c = ganz(4, 9), w1 = ganz(30, 80), w2 = ganz(30, 70), geg;
        if (t === 0) geg = 'a = ' + a + ' cm, b = ' + b + ' cm, c = ' + c + ' cm';
        else if (t === 1) geg = 'a = ' + a + ' cm, b = ' + b + ' cm, γ = ' + w1 + '°';
        else if (t === 2) geg = 'c = ' + c + ' cm, α = ' + w1 + '°, β = ' + w2 + '°';
        else { var gr = Math.max(a, b) + 1; geg = 'a = ' + Math.min(a, b) + ' cm, c = ' + gr + ' cm, γ = ' + w1 + '°'; }
        return aufgabe(st, { text: 'Gegeben sind: ' + geg + '. Nach welchem Kongruenzsatz ist das Dreieck eindeutig konstruierbar?',
          schritte: [S('Stücke zählen', 'Wie viele Seiten sind gegeben?', ganzzahl({ loesung: String([3, 2, 1, 2][t]), einheit: 'Seiten' }))],
          ziel: wahl({ titel: 'Kongruenzsatz', frage: 'Welcher Satz passt?', festeReihenfolge: true, optionen: SAETZE.map(function (s, i) { return { html: s[0] + ' (' + s[1] + ')', ok: i === t }; }) }),
          tipps: ['Bei zwei Seiten und einem Winkel kommt es darauf an, wo der Winkel liegt.', 'Der Winkel γ liegt zwischen a und b und gegenüber von c. α liegt bei A, an den Seiten b und c.'],
          weg: [{ text: SAETZE[t][0] + ': ' + SAETZE[t][1] + '.' }] });
      },
      function (st) {                          /* Dreiecksungleichung */
        var a = ganz(2, 9), b = ganz(2, 9), geht = muenze(), c = geht ? ganz(Math.abs(a - b) + 1, a + b - 1) : a + b + ganz(0, 3);
        var l = mische([a, b, c]), mx = Math.max.apply(null, l), rest = l.reduce(function (s, x) { return s + x; }, 0) - mx;
        return aufgabe(st, { text: 'Lässt sich aus den Seiten ' + l.join(' cm, ') + ' cm ein Dreieck konstruieren?',
          schritte: [S('Zwei kleinere Seiten', 'Addiere die beiden kürzeren Seiten.', ganzzahl({ loesung: String(rest), einheit: 'cm' }))],
          ziel: jaNein(rest > mx),
          tipps: ['Die beiden kürzeren Seiten zusammen müssen länger sein als die längste Seite.', 'Vergleiche ' + rest + ' cm mit ' + mx + ' cm.'],
          weg: [{ text: rest + ' cm ' + (rest > mx ? '>' : '≤') + ' ' + mx + ' cm, also ' + (rest > mx ? 'ja.' : 'nein.') }] });
      }
    ]
  });

  /* ================= Ergänzungen 22.12.2026 (Lehrplan Jg. 7): Skonto, Gesetz der großen Zahlen, Umkreis ================= */
  A.THEMEN['7.11'].kurz += ' <b>Skonto</b> ist ein Preisnachlass, wenn man eine Rechnung schnell bezahlt (zum Beispiel 2 % bei Zahlung innerhalb von 10 Tagen).';
  A.THEMEN['7.11'].arten.push(function (st) {   /* Skonto */
    var R = ganz(12, 160) * 10, p = aus([2, 3]), sk = runde(R * p / 100, 2), z = runde(R - sk, 2), tage = aus([7, 10, 14]);
    return aufgabe(st, { text: 'Eine Firma bekommt eine Rechnung über ' + tt(R) + ' €. Bei Zahlung innerhalb von ' + tage + ' Tagen gibt es ' + p + ' % Skonto. Die Firma zahlt sofort. Wie viel muss sie überweisen?',
      schritte: [S('Skonto', 'Wie viel Euro sind ' + p + ' % von ' + tt(R) + ' €?', dzahl({ praefix: tz(R) + '\\cdot 0{,}0' + p + '=', loesung: sk, einheit: '€' }))],
      ziel: dzahl({ titel: 'Überweisungsbetrag', frage: 'Ziehe das Skonto vom Rechnungsbetrag ab.', praefix: tz(R) + '-' + tz(sk) + '=', loesung: z, einheit: '€' }),
      tipps: ['Skonto ist ein verminderter Grundwert: Es bleiben ' + (100 - p) + ' % übrig.', 'Rechne ' + tz(R) + ' · 0,' + (100 - p) + ' oder erst den Skontobetrag und dann die Differenz.'],
      weg: [tz(R) + '\\cdot 0{,}' + (100 - p) + '=' + tz(z) + '\\text{ €}'] });
  });
  A.THEMEN['7.13'].kurz += ' <b>Empirisches Gesetz der großen Zahlen:</b> Je öfter man ein Zufallsexperiment durchführt, desto weniger schwankt die relative Häufigkeit. Sie nähert sich dann der Wahrscheinlichkeit. Bei wenigen Versuchen sind große Abweichungen normal.';
  A.THEMEN['7.13'].arten.push(function (st) {   /* Gesetz der großen Zahlen */
    var fall = ganz(0, 2), n, k;
    if (fall === 0) { n = aus([12, 18, 20, 24, 30]); k = Math.round(n * aus([0.3, 0.35, 0.05])); }
    else if (fall === 1) { n = aus([3000, 6000, 12000]); k = Math.round(n * aus([0.25, 0.3])); }
    else { n = aus([3000, 6000, 12000]); k = Math.round(n / 6) + ganz(-n / 300, n / 300); }
    var h = runde(k / n, 2);
    var opt = ['Der Würfel ist wahrscheinlich gezinkt.', 'Das Ergebnis passt zu einem fairen Würfel.', 'Bei so wenigen Würfen kann man das noch nicht entscheiden.'];
    var richtig = fall === 0 ? 2 : (fall === 1 ? 0 : 1);
    return aufgabe(st, { text: 'Ein Würfel wird ' + tt(n) + '-mal geworfen. Dabei fällt ' + tt(k) + '-mal eine Sechs. Bei einem fairen Würfel ist die Wahrscheinlichkeit für eine Sechs ' + m('\\frac{1}{6}\\approx 0{,}17') + '.',
      schritte: [S('Relative Häufigkeit', 'Berechne die relative Häufigkeit der Sechs. Runde auf zwei Nachkommastellen.', rund({ praefix: '\\frac{' + k + '}{' + n + '}\\approx', loesung: k / n }, 2))],
      ziel: textWahl(opt, richtig),
      tipps: ['Bei wenigen Würfen schwankt die relative Häufigkeit stark. Erst bei sehr vielen Würfen liegt sie nahe an der Wahrscheinlichkeit.', 'Vergleiche ' + tz(h) + ' mit 0,17 und achte darauf, wie oft geworfen wurde.'],
      weg: [{ text: 'Relative Häufigkeit ' + tz(h) + ' bei ' + tt(n) + ' Würfen: ' + opt[richtig] }] });
  });
  A.THEMEN['7.19'].arten.push(function (st) {   /* Umkreis (E) */
    var a = ganz(2, 5), cx = ganz(1, 2 * a - 1), cy = ganz(3, 6);
    return aufgabe(st, { text: 'Das Dreieck hat die Ecken A(0|0), B(' + 2 * a + '|0) und C(' + cx + '|' + cy + '). Du suchst den Mittelpunkt M seines Umkreises. (E-Kurs)',
      bild: H.Grafik.plot({ x: [-1, 2 * a + 1], y: [-1, cy + 1], punkte: [{ x: 0, y: 0, name: 'A', wo: 'u' }, { x: 2 * a, y: 0, name: 'B', wo: 'u' }, { x: cx, y: cy, name: 'C' }], strecken: [{ x1: 0, y1: 0, x2: 2 * a, y2: 0 }, { x1: 2 * a, y1: 0, x2: cx, y2: cy }, { x1: cx, y1: cy, x2: 0, y2: 0 }] }),
      schritte: [S('Mittelsenkrechte von AB', 'Die Mittelsenkrechte von AB steht senkrecht auf AB und geht durch die Mitte von AB. An welcher Stelle x schneidet sie die x-Achse?', ganzzahl({ praefix: 'x=', loesung: String(a) }))],
      ziel: textWahl(['M ist der Schnittpunkt der Mittelsenkrechten der drei Seiten.', 'M ist der Schnittpunkt der Winkelhalbierenden.', 'M ist der Schnittpunkt der Höhen.'], 0),
      tipps: ['Jeder Punkt auf der Mittelsenkrechten von AB ist von A und B gleich weit entfernt.', 'Der Umkreismittelpunkt muss von allen drei Ecken gleich weit entfernt sein.'],
      weg: [{ text: 'Die Mittelsenkrechte von AB ist die Gerade x = ' + a + '. M liegt im Schnittpunkt der drei Mittelsenkrechten; die Winkelhalbierenden liefern den Inkreismittelpunkt.' }] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
