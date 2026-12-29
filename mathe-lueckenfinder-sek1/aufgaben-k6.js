/* Aufgaben – Klasse 6: 6.1 bis 6.23 (Schulinterner Lehrplan Jg. 6, Westermann Mathematik 6) */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, mische = H.mische, muenze = H.muenze, m = H.m, runde = H.runde,
      ggt = H.ggt, kgv = H.kgv, Br = H.Br, brTex = H.brTex, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, bzahl = U.bzahl, jaNein = U.jaNein, textWahl = U.textWahl;
  function nk(x) { var t = String(runde(x, 6)).split('.'); return t[1] ? t[1].length : 0; }      // Nachkommastellen
  function dz(st) { return ganz(1, 9) * Math.pow(10, -st) + ganz(0, Math.pow(10, st) - 1) * Math.pow(10, -st) * 0; }
  function zufallDez(min, max, st) { var f = Math.pow(10, st), x; do { x = ganz(Math.ceil(min * f), Math.floor(max * f)) / f; } while (nk(x) !== st); return x; }
  function fr(n, d) { return '\\frac{' + n + '}{' + d + '}'; }
  void dz;

  /* ================= 6.1 Dezimalzahlen ================= */
  A.thema('6.1', {
    kurz: 'Dezimalzahlen erweitern die Stellenwerttafel nach rechts: Zehntel (z), Hundertstel (h), Tausendstel (t). ' + m('0{,}37=\\frac{37}{100}') + '. Beim Vergleichen ergänzt du Nullen, bis beide Zahlen gleich viele Nachkommastellen haben: ' + m('0{,}7=0{,}70>0{,}65') + '. Gerundet wird wie bei natürlichen Zahlen.',
    beispiel: { aufgabe: 'Runde ' + m('4{,}386') + ' auf Hundertstel.', loesung: 'Rechts neben der Hundertstelstelle steht 6, also aufrunden: ' + m('4{,}386\\approx 4{,}39') + '.' },
    arten: [
      function (st) {                          /* Zehnerbruch -> Dezimalzahl */
        var e = ganz(1, 3), d = Math.pow(10, e), n; do { n = ganz(1, d * 3 - 1); } while (n % 10 === 0);
        return aufgabe(st, { text: 'Schreibe als Dezimalzahl.', gegeben: fr(n, d),
          schritte: [S('Nullen im Nenner zählen', 'Wie viele Nullen hat der Nenner ' + d + '? So viele Stellen stehen nach dem Komma.', ganzzahl({ loesung: String(e), einheit: 'Stellen' }))],
          ziel: dzahl({ titel: 'Dezimalzahl aufschreiben', frage: 'Schreibe den Bruch als Dezimalzahl.', praefix: fr(n, d) + '=', loesung: n / d }),
          tipps: ['Ein Nenner mit ' + e + ' Null' + (e > 1 ? 'en' : '') + ' bedeutet ' + e + ' Stelle' + (e > 1 ? 'n' : '') + ' nach dem Komma.', 'Fehlen Stellen, ergänze Nullen direkt nach dem Komma.'],
          weg: [fr(n, d) + '=' + tz(n / d)] });
      },
      function (st) {                          /* größte Dezimalzahl */
        var g = ganz(0, 5), z = ganz(1, 8), l = [g + z / 10, g + z / 10 + ganz(1, 9) / 100, g + (z - 1) / 10 + ganz(1, 9) / 100 + ganz(1, 9) / 1000, g + z / 100 + ganz(1, 9) / 1000];
        l = l.map(function (x) { return runde(x, 3); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        var max = Math.max.apply(null, l);
        return aufgabe(st, { text: 'Welche Zahl ist die größte?', gegeben: l.map(function (x) { return tz(x); }).join(';\\quad '),
          schritte: [S('Nullen ergänzen', 'Schreibe ' + m(tz(l[0])) + ' mit drei Stellen nach dem Komma.', dzahl({ loesung: tz(l[0]), form: ['nurZahl'] })),
                     S('Zehntelstelle vergleichen', 'Welche Ziffer steht bei der größten Zahl an der Zehntelstelle?', ganzzahl({ loesung: String(Math.floor(runde(max * 10, 6)) % 10) }))],
          ziel: wahl({ titel: 'Größte Zahl wählen', frage: 'Welche Zahl ist die größte?', optionen: l.map(function (x) { return { tex: tz(x), ok: x === max }; }) }),
          tipps: ['Vergleiche zuerst die Einer, dann die Zehntel, dann die Hundertstel.', 'Mit angehängten Nullen haben alle Zahlen gleich viele Stellen: ' + l.map(function (x) { return tt(x).replace(/,(\d)$/, ',$100').replace(/,(\d\d)$/, ',$10'); }).join(' | ') + '.'],
          weg: [{ text: 'Die größte Zahl ist ' + tt(max) + '.' }] });
      },
      function (st) {                          /* runden */
        var auf = aus([[1, 'Zehntel'], [2, 'Hundertstel']]), x = zufallDez(1, 60, auf[0] + 1), rechts = Math.round(x * Math.pow(10, auf[0] + 1)) % 10, erg = runde(x, auf[0]);
        return aufgabe(st, { text: 'Runde auf ' + auf[1] + '.', gegeben: tz(x),
          schritte: [S('Ziffer rechts daneben', 'Welche Ziffer steht rechts neben der ' + auf[1] + 'stelle?', ganzzahl({ loesung: String(rechts) })),
                     S('Auf- oder abrunden', 'Musst du auf- oder abrunden?', textWahl(['aufrunden', 'abrunden'], rechts >= 5 ? 0 : 1))],
          ziel: dzahl({ titel: 'Gerundete Zahl', frage: 'Schreibe die gerundete Zahl auf.', praefix: tz(x) + '\\approx', loesung: erg }),
          tipps: ['Die ' + auf[1] + 'stelle ist die ' + auf[0] + '. Stelle nach dem Komma.', 'Bei 0 bis 4 abrunden, bei 5 bis 9 aufrunden.'],
          weg: [tz(x) + '\\approx ' + tz(erg)] });
      }
    ]
  });

  /* ================= 6.2 Dezimalzahlen addieren und subtrahieren ================= */
  A.thema('6.2', {
    kurz: 'Beim schriftlichen Addieren und Subtrahieren steht Komma unter Komma. Fehlende Stellen füllst du mit Nullen auf. Dann rechnest du wie mit natürlichen Zahlen, und das Komma im Ergebnis steht wieder unter den Kommas. Ein Überschlag mit ganzen Zahlen hilft beim Prüfen.',
    beispiel: { aufgabe: 'Rechne ' + m('12{,}5+3{,}78') + '.', loesung: m('12{,}50+3{,}78=16{,}28') },
    arten: [
      function (st) {                          /* addieren */
        var a, b, s;
        do { a = zufallDez(2, 80, ganz(1, 2)); b = zufallDez(1, 40, ganz(1, 3)); s = runde(a + b, 3); } while (nk(s) < Math.max(nk(a), nk(b)));
        return aufgabe(st, { text: 'Rechne. Schreibe dazu Komma unter Komma.', gegeben: tz(a) + '+' + tz(b),
          schritte: [S('Überschlag', 'Runde beide Zahlen auf Ganze und addiere.', ganzzahl({ praefix: Math.round(a) + '+' + Math.round(b) + '=', loesung: String(Math.round(a) + Math.round(b)) })),
                     S('Nachkommastellen', 'Wie viele Stellen nach dem Komma hat das Ergebnis?', ganzzahl({ loesung: String(Math.max(nk(a), nk(b))), einheit: 'Stellen' }))],
          ziel: dzahl({ titel: 'Ergebnis berechnen', frage: 'Rechne genau.', praefix: tz(a) + '+' + tz(b) + '=', loesung: s }),
          tipps: ['Ergänze Nullen, damit beide Zahlen gleich viele Nachkommastellen haben.', 'Dein Ergebnis sollte nahe bei ' + (Math.round(a) + Math.round(b)) + ' liegen.'],
          weg: [tz(a) + '+' + tz(b) + '=' + tz(s)] });
      },
      function (st) {                          /* Rückgeld */
        var preis, schein = aus([10, 20, 50]);
        do { preis = zufallDez(1, schein - 1, 2); } while (preis >= schein);
        var r = runde(schein - preis, 2);
        return aufgabe(st, { text: 'Tom bezahlt einen Einkauf von ' + tt(preis, 2).replace(/,(\d)$/, ',$10') + ' € mit einem ' + schein + '-€-Schein. Wie viel Rückgeld bekommt er?',
          schritte: [S('Bis zum nächsten ganzen Euro', 'Wie viel fehlt von ' + tt(preis) + ' € bis ' + Math.ceil(preis) + ' €?', dzahl({ loesung: runde(Math.ceil(preis) - preis, 2), einheit: '€' })),
                     S('Bis zum Schein', 'Wie viel fehlt von ' + Math.ceil(preis) + ' € bis ' + schein + ' €?', ganzzahl({ loesung: String(schein - Math.ceil(preis)), einheit: '€' }))],
          ziel: dzahl({ titel: 'Rückgeld', frage: 'Wie viel Rückgeld bekommt Tom?', praefix: schein + '-' + tz(preis) + '=', loesung: r, einheit: '€' }),
          tipps: ['Rechne ' + schein + ' − ' + tt(preis) + '. Schreibe ' + schein + ' als ' + schein + ',00.', 'Oder ergänze in zwei Sprüngen: erst bis zum vollen Euro, dann bis ' + schein + ' €.'],
          weg: [schein + '{,}00-' + tz(preis) + '=' + tz(r)] });
      },
      function (st) {                          /* drei Zahlen, gemischt */
        var a = zufallDez(10, 60, 1), b = zufallDez(1, 9, 2), c = zufallDez(1, 9, 3), e1 = runde(a - b, 3), e = runde(e1 + c, 3);
        return aufgabe(st, { text: 'Rechne von links nach rechts.', gegeben: tz(a) + '-' + tz(b) + '+' + tz(c),
          schritte: [S('Erst subtrahieren', 'Rechne ' + m(tz(a) + '-' + tz(b)) + '.', dzahl({ praefix: tz(a) + '-' + tz(b) + '=', loesung: e1 }))],
          ziel: dzahl({ titel: 'Dann addieren', frage: 'Addiere ' + m(tz(c)) + '.', praefix: tz(e1) + '+' + tz(c) + '=', loesung: e }),
          tipps: ['Komma unter Komma. Ergänze fehlende Stellen mit Nullen.', 'Beginne mit ' + tt(a) + ' − ' + tt(b) + '.'],
          weg: [tz(a) + '-' + tz(b) + '=' + tz(e1), tz(e1) + '+' + tz(c) + '=' + tz(e)] });
      }
    ]
  });

  /* ================= 6.3 Dezimalzahlen multiplizieren ================= */
  A.thema('6.3', {
    kurz: 'Mal 10, 100, 1000: Das Komma rückt um 1, 2 oder 3 Stellen nach rechts. Zwei Dezimalzahlen multiplizierst du erst ohne Komma. Dann zählst du die Nachkommastellen beider Faktoren zusammen. So viele Stellen hat das Ergebnis nach dem Komma. Ein Überschlag zeigt, ob das Komma richtig sitzt.',
    beispiel: { aufgabe: 'Rechne ' + m('2{,}4\\cdot 0{,}35') + '.', loesung: m('24\\cdot 35=840') + '. Nachkommastellen: 1 + 2 = 3. Also ' + m('0{,}840=0{,}84') + '.' },
    arten: [
      function (st) {                          /* mal 10, 100, 1000 */
        var f = aus([10, 100, 1000]), k = String(f).length - 1, x = zufallDez(0.01, 99, ganz(1, 3));
        return aufgabe(st, { text: 'Rechne.', gegeben: tz(x) + '\\cdot ' + tz(f),
          schritte: [S('Stellen zählen', 'Um wie viele Stellen rückt das Komma?', ganzzahl({ loesung: String(k), einheit: 'Stellen' })),
                     S('Richtung', 'In welche Richtung rückt das Komma beim Malnehmen?', textWahl(['nach rechts', 'nach links'], 0))],
          ziel: dzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis auf.', praefix: tz(x) + '\\cdot ' + tz(f) + '=', loesung: runde(x * f, 4) }),
          tipps: ['Mal ' + tt(f) + ': Das Komma rückt ' + k + ' Stelle' + (k > 1 ? 'n' : '') + ' nach rechts.', 'Fehlen Stellen, hängst du Nullen an.'],
          weg: [tz(x) + '\\cdot ' + tz(f) + '=' + tz(runde(x * f, 4))] });
      },
      function (st) {                          /* Dezimal mal Dezimal */
        var s1 = ganz(1, 2), s2 = ganz(1, 2), a = zufallDez(0.1, 9, s1), b = zufallDez(0.1, 9, s2);
        var A1 = Math.round(a * Math.pow(10, s1)), B1 = Math.round(b * Math.pow(10, s2)), p = runde(a * b, 5);
        return aufgabe(st, { text: 'Rechne.', gegeben: tz(a) + '\\cdot ' + tz(b),
          schritte: [S('Ohne Komma rechnen', 'Rechne die Aufgabe ohne Kommas.', ganzzahl({ praefix: A1 + '\\cdot ' + B1 + '=', loesung: String(A1 * B1) })),
                     S('Nachkommastellen zählen', 'Wie viele Nachkommastellen haben beide Faktoren zusammen?', ganzzahl({ praefix: s1 + '+' + s2 + '=', loesung: String(s1 + s2), einheit: 'Stellen' }))],
          ziel: dzahl({ titel: 'Komma setzen', frage: 'Setze das Komma und gib das Ergebnis an.', praefix: tz(a) + '\\cdot ' + tz(b) + '=', loesung: p }),
          tipps: ['Rechne ' + A1 + ' · ' + B1 + ' und zähle dann die Nachkommastellen.', 'Das Ergebnis hat ' + (s1 + s2) + ' Stellen nach dem Komma (Nullen am Ende darfst du weglassen).'],
          weg: [A1 + '\\cdot ' + B1 + '=' + (A1 * B1), tz(a) + '\\cdot ' + tz(b) + '=' + tz(p)] });
      },
      function (st) {                          /* Überschlag */
        var a = zufallDez(1.5, 19, 1), b = zufallDez(2, 49, 1), ra = Math.round(a), rb = Math.round(b);
        if (rb > 10) rb = Math.round(b / 10) * 10;
        return aufgabe(st, { text: 'Mache einen Überschlag. Runde dazu ' + m(tz(a)) + ' auf eine ganze Zahl und ' + m(tz(b)) + ' auf ' + (rb >= 10 && rb % 10 === 0 && b > 10 ? 'Zehner' : 'eine ganze Zahl') + '.', gegeben: tz(a) + '\\cdot ' + tz(b),
          schritte: [S('Ersten Faktor runden', 'Runde ' + tt(a) + '.', ganzzahl({ praefix: tz(a) + '\\approx', loesung: String(ra) })),
                     S('Zweiten Faktor runden', 'Runde ' + tt(b) + '.', ganzzahl({ praefix: tz(b) + '\\approx', loesung: String(rb) }))],
          ziel: ganzzahl({ titel: 'Überschlag', frage: 'Multipliziere die gerundeten Zahlen.', praefix: tz(a) + '\\cdot ' + tz(b) + '\\approx', loesung: String(ra * rb) }),
          tipps: ['Runde so, dass du im Kopf rechnen kannst.', 'Rechne ' + ra + ' · ' + rb + '.'],
          weg: [ra + '\\cdot ' + rb + '=' + ra * rb] });
      }
    ]
  });

  /* ================= 6.4 Dezimalzahlen dividieren ================= */
  A.thema('6.4', {
    kurz: 'Durch 10, 100, 1000: Das Komma rückt um 1, 2 oder 3 Stellen nach links. Teilst du durch eine natürliche Zahl, rechnest du wie gewohnt und setzt das Komma im Ergebnis, sobald du das Komma im Dividenden überschreitest. Teilst du durch eine Dezimalzahl, verschiebst du bei beiden Zahlen das Komma gleich weit nach rechts, bis der Divisor eine natürliche Zahl ist.',
    beispiel: { aufgabe: 'Rechne ' + m('4{,}5:0{,}15') + '.', loesung: 'Beide Kommas zwei Stellen nach rechts: ' + m('450:15=30') + '.' },
    arten: [
      function (st) {                          /* durch 10, 100, 1000 */
        var f = aus([10, 100, 1000]), k = String(f).length - 1, x = zufallDez(1, 999, ganz(0, 2));
        return aufgabe(st, { text: 'Rechne.', gegeben: tz(x) + ':' + tz(f),
          schritte: [S('Stellen zählen', 'Um wie viele Stellen rückt das Komma?', ganzzahl({ loesung: String(k), einheit: 'Stellen' })),
                     S('Richtung', 'In welche Richtung rückt das Komma beim Teilen?', textWahl(['nach rechts', 'nach links'], 1))],
          ziel: dzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis auf.', praefix: tz(x) + ':' + tz(f) + '=', loesung: runde(x / f, 6) }),
          tipps: ['Durch ' + tt(f) + ': Das Komma rückt ' + k + ' Stelle' + (k > 1 ? 'n' : '') + ' nach links.', 'Fehlen Stellen vor der Zahl, ergänze Nullen: zum Beispiel 0,0…'],
          weg: [tz(x) + ':' + tz(f) + '=' + tz(runde(x / f, 6))] });
      },
      function (st) {                          /* Dezimalzahl durch natürliche Zahl */
        var d = ganz(2, 9), q = zufallDez(0.2, 9, 2), x = runde(q * d, 2), ohne = Math.round(x * 100);
        if (nk(x) < 2) { q = runde(q + 0.01, 2); x = runde(q * d, 2); ohne = Math.round(x * 100); }
        return aufgabe(st, { text: 'Rechne.', gegeben: tz(x) + ':' + d,
          schritte: [S('Überschlag', 'Wie oft passt ' + d + ' ungefähr in ' + Math.round(x) + '? Gib eine ganze Zahl an.', ganzzahl({ loesung: [String(Math.floor(x / d)), String(Math.round(x / d)), String(Math.ceil(x / d))].filter(function (v, i, a) { return a.indexOf(v) === i; }) })),
                     S('Ohne Komma rechnen', 'Rechne zuerst ohne Komma.', ganzzahl({ praefix: ohne + ':' + d + '=', loesung: String(ohne / d) }))],
          ziel: dzahl({ titel: 'Komma setzen', frage: 'Setze das Komma. Das Ergebnis hat so viele Nachkommastellen wie ' + m(tz(x)) + '.', praefix: tz(x) + ':' + d + '=', loesung: runde(x / d, 4) }),
          tipps: ['Rechne wie mit natürlichen Zahlen. Sobald du das Komma überschreitest, setzt du im Ergebnis das Komma.', 'Überschlag: ' + Math.round(x) + ' : ' + d + ' ist ungefähr ' + Math.round(x / d) + '.'],
          weg: [ohne + ':' + d + '=' + (ohne / d), tz(x) + ':' + d + '=' + tz(runde(x / d, 4))] });
      },
      function (st) {                          /* durch Dezimalzahl */
        var s = ganz(1, 2), dv = zufallDez(0.1, 2.5, s), q = ganz(2, 40), x = runde(dv * q, 4), f = Math.pow(10, s);
        return aufgabe(st, { text: 'Rechne.', gegeben: tz(x) + ':' + tz(dv),
          schritte: [S('Kommas verschieben', 'Um wie viele Stellen musst du die Kommas verschieben, damit der Divisor ' + m(tz(dv)) + ' eine natürliche Zahl wird?', ganzzahl({ loesung: String(s), einheit: 'Stellen' })),
                     S('Neue Aufgabe', 'Verschiebe auch beim Dividenden. Wie heißt die neue erste Zahl?', dzahl({ praefix: tz(x) + '\\cdot ' + f + '=', loesung: runde(x * f, 4) }))],
          ziel: ganzzahl({ titel: 'Ergebnis', frage: 'Rechne die neue Aufgabe aus.', praefix: tz(runde(x * f, 4)) + ':' + Math.round(dv * f) + '=', loesung: String(q) }),
          tipps: ['Verschiebe bei beiden Zahlen das Komma gleich weit nach rechts.', 'Neue Aufgabe: ' + tt(runde(x * f, 4)) + ' : ' + Math.round(dv * f) + '.'],
          weg: [tz(x) + ':' + tz(dv) + '=' + tz(runde(x * f, 4)) + ':' + Math.round(dv * f) + '=' + q] });
      }
    ]
  });

  /* ================= 6.5 Umfang ================= */
  A.thema('6.5', {
    kurz: 'Der Umfang ist die Länge des Randes einer Figur. Du addierst alle Seitenlängen. Rechteck: ' + m('u=2\\cdot a+2\\cdot b') + '. Quadrat: ' + m('u=4\\cdot a') + '. Dreieck: ' + m('u=a+b+c') + '. Achte darauf, dass alle Längen dieselbe Einheit haben.',
    beispiel: { aufgabe: 'Ein Rechteck ist 7 cm lang und 4 cm breit. Berechne den Umfang.', loesung: m('u=2\\cdot 7+2\\cdot 4=14+8=22') + ', also 22 cm.' },
    arten: [
      function (st) {                          /* Rechteck */
        var a = ganz(3, 15), b = ganz(2, a - 1), e = aus(['cm', 'm']);
        return aufgabe(st, { text: 'Berechne den Umfang des Rechtecks.', bild: B.rechteck(a, b, a + ' ' + e, b + ' ' + e, { rechte: true }),
          schritte: [S('Zwei Längen', 'Rechne ' + m('2\\cdot a') + '.', ganzzahl({ praefix: '2\\cdot ' + a + '=', loesung: String(2 * a), einheit: e })),
                     S('Zwei Breiten', 'Rechne ' + m('2\\cdot b') + '.', ganzzahl({ praefix: '2\\cdot ' + b + '=', loesung: String(2 * b), einheit: e }))],
          ziel: ganzzahl({ titel: 'Umfang', frage: 'Addiere beide Ergebnisse.', praefix: 'u=', loesung: String(2 * a + 2 * b), einheit: e }),
          tipps: ['Ein Rechteck hat zwei Längen und zwei Breiten.', m('u=2\\cdot ' + a + '+2\\cdot ' + b) + '.'],
          weg: ['u=2\\cdot ' + a + '+2\\cdot ' + b + '=' + (2 * a) + '+' + (2 * b) + '=' + (2 * a + 2 * b)] });
      },
      function (st) {                          /* Quadrat rückwärts */
        var a = ganz(3, 25), u = 4 * a;
        return aufgabe(st, { text: 'Ein Quadrat hat den Umfang ' + u + ' cm. Wie lang ist eine Seite?',
          schritte: [S('Anzahl der Seiten', 'Wie viele gleich lange Seiten hat ein Quadrat?', ganzzahl({ loesung: '4', einheit: 'Seiten' }))],
          ziel: ganzzahl({ titel: 'Seitenlänge', frage: 'Teile den Umfang durch die Anzahl der Seiten.', praefix: 'a=' + u + ':4=', loesung: String(a), einheit: 'cm' }),
          tipps: [m('u=4\\cdot a') + '. Rückwärts: ' + m('a=u:4') + '.', 'Rechne ' + u + ' : 4.'],
          weg: ['a=' + u + ':4=' + a] });
      },
      function (st) {                          /* fehlende Seite im Rechteck */
        var a = ganz(4, 15), b = ganz(2, 12), u = 2 * a + 2 * b;
        return aufgabe(st, { text: 'Ein Rechteck hat den Umfang ' + u + ' m und ist ' + a + ' m lang. Wie breit ist es?', bild: B.rechteck(a, b, a + ' m', 'b = ?'),
          schritte: [S('Zwei Längen abziehen', 'Ziehe die beiden Längen vom Umfang ab.', ganzzahl({ praefix: u + '-2\\cdot ' + a + '=', loesung: String(u - 2 * a), einheit: 'm' }))],
          ziel: ganzzahl({ titel: 'Breite', frage: 'Was übrig bleibt, sind zwei Breiten. Teile durch 2.', praefix: 'b=', loesung: String(b), einheit: 'm' }),
          tipps: ['Der Umfang besteht aus zwei Längen und zwei Breiten.', 'Rechne ' + u + ' − ' + (2 * a) + ' und teile das Ergebnis durch 2.'],
          weg: [u + '-' + (2 * a) + '=' + (u - 2 * a), (u - 2 * a) + ':2=' + b] });
      }
    ]
  });

  /* ================= 6.6 Flächeneinheiten ================= */
  var FE = ['mm²', 'cm²', 'dm²', 'm²', 'a', 'ha', 'km²'], FT = ['\\text{mm}^2', '\\text{cm}^2', '\\text{dm}^2', '\\text{m}^2', '\\text{a}', '\\text{ha}', '\\text{km}^2'];
  A.thema('6.6', {
    kurz: 'Bei Flächeneinheiten ist die Umrechnungszahl 100: ' + m('1\\,\\text{cm}^2=100\\,\\text{mm}^2') + ', ' + m('1\\,\\text{dm}^2=100\\,\\text{cm}^2') + ', ' + m('1\\,\\text{m}^2=100\\,\\text{dm}^2') + ', ' + m('1\\,\\text{a}=100\\,\\text{m}^2') + ', ' + m('1\\,\\text{ha}=100\\,\\text{a}') + ', ' + m('1\\,\\text{km}^2=100\\,\\text{ha}') + '. Zur kleineren Einheit: mal 100. Zur größeren Einheit: durch 100.',
    beispiel: { aufgabe: 'Wie viele dm² sind 3,5 m²?', loesung: m('3{,}5\\cdot 100=350') + ', also 350 dm².' },
    arten: [
      function (st) {                          /* groß -> klein */
        var i = ganz(1, 6), x = muenze() ? ganz(2, 40) : zufallDez(1, 20, 1), w = runde(x * 100, 4);
        return aufgabe(st, { text: 'Rechne in ' + FE[i - 1] + ' um.', gegeben: tz(x) + '\\,' + FT[i],
          schritte: [S('Umrechnungszahl', 'Wie viele ' + FE[i - 1] + ' sind 1 ' + FE[i] + '?', ganzzahl({ praefix: '1\\,' + FT[i] + '=', loesung: '100', einheit: FE[i - 1] })),
                     S('Rechenart', 'Du rechnest in die kleinere Einheit um. Was musst du tun?', textWahl(['mal 100', 'durch 100'], 0))],
          ziel: dzahl({ titel: 'Umrechnen', frage: 'Rechne um.', praefix: tz(x) + '\\,' + FT[i] + '=', loesung: w, einheit: FE[i - 1] }),
          tipps: ['Die Umrechnungszahl bei Flächen ist 100.', 'Zur kleineren Einheit wird die Zahl größer: mal 100.'],
          weg: [tz(x) + '\\cdot 100=' + tz(w)] });
      },
      function (st) {                          /* klein -> groß */
        var i = ganz(0, 5), x = ganz(15, 2500), w = runde(x / 100, 4);
        return aufgabe(st, { text: 'Rechne in ' + FE[i + 1] + ' um.', gegeben: tz(x) + '\\,' + FT[i],
          schritte: [S('Umrechnungszahl', 'Wie viele ' + FE[i] + ' sind 1 ' + FE[i + 1] + '?', ganzzahl({ praefix: '1\\,' + FT[i + 1] + '=', loesung: '100', einheit: FE[i] })),
                     S('Rechenart', 'Du rechnest in die größere Einheit um. Was musst du tun?', textWahl(['mal 100', 'durch 100'], 1))],
          ziel: dzahl({ titel: 'Umrechnen', frage: 'Rechne um. Das Komma rückt zwei Stellen nach links.', praefix: tz(x) + '\\,' + FT[i] + '=', loesung: w, einheit: FE[i + 1] }),
          tipps: ['Die Umrechnungszahl bei Flächen ist 100.', 'Zur größeren Einheit wird die Zahl kleiner: durch 100.'],
          weg: [tz(x) + ':100=' + tz(w)] });
      },
      function (st) {                          /* passende Einheit */
        var d = aus([['eine Briefmarke', 1], ['ein Heft', 2], ['der Boden eines Klassenzimmers', 3], ['ein Garten', 3], ['ein Bauernhof mit Feldern', 5], ['die Fläche von Essen', 6], ['ein Fingernagel', 0]]);
        return aufgabe(st, { text: 'Welche Einheit passt am besten für die Fläche: ' + d[0] + '?',
          schritte: [S('Größe abschätzen', 'Ist die Fläche größer als ein Quadratmeter?', jaNein(d[1] > 3))],
          ziel: wahl({ titel: 'Einheit wählen', frage: 'Welche Einheit passt?', festeReihenfolge: true, optionen: FE.map(function (e, i) { return { html: e, ok: i === d[1] }; }) }),
          tipps: ['1 m² ist ein Quadrat mit 1 m Seitenlänge, etwa ein großes Fenster.', '1 cm² ist etwa so groß wie ein Fingernagel, 1 km² wie 140 Fußballfelder.'],
          weg: [{ text: 'Für ' + d[0] + ' passt ' + FE[d[1]] + '.' }] });
      }
    ]
  });

  /* ================= 6.7 Flächeninhalt Rechteck und Quadrat ================= */
  A.thema('6.7', {
    kurz: 'Der Flächeninhalt gibt an, wie viele Einheitsquadrate in eine Figur passen. Rechteck: ' + m('A=a\\cdot b') + '. Quadrat: ' + m('A=a\\cdot a') + '. Beide Seiten müssen dieselbe Einheit haben. Zusammengesetzte Flächen zerlegst du in Rechtecke und addierst die Teilflächen.',
    beispiel: { aufgabe: 'Ein Rechteck ist 8 m lang und 5 m breit. Berechne den Flächeninhalt.', loesung: m('A=8\\cdot 5=40') + ', also 40 m².' },
    arten: [
      function (st) {                          /* Rechteck mit Einheiten umrechnen */
        var a = ganz(2, 9), bdm = ganz(12, 45);
        return aufgabe(st, { text: 'Ein Rechteck ist ' + a + ' m lang und ' + bdm + ' dm breit. Berechne den Flächeninhalt in dm².', bild: B.rechteck(a * 10, bdm, a + ' m', bdm + ' dm', { rechte: true }),
          schritte: [S('Gleiche Einheit', 'Rechne die Länge in dm um.', ganzzahl({ praefix: a + '\\,\\text{m}=', loesung: String(a * 10), einheit: 'dm' }))],
          ziel: ganzzahl({ titel: 'Flächeninhalt', frage: 'Rechne Länge mal Breite.', praefix: 'A=' + (a * 10) + '\\cdot ' + bdm + '=', loesung: String(a * 10 * bdm), einheit: 'dm²' }),
          tipps: ['Beide Seiten brauchen dieselbe Einheit. 1 m = 10 dm.', m('A=a\\cdot b=' + (a * 10) + '\\,\\text{dm}\\cdot ' + bdm + '\\,\\text{dm}') + '.'],
          weg: ['A=' + (a * 10) + '\\cdot ' + bdm + '=' + (a * 10 * bdm) + '\\,\\text{dm}^2'] });
      },
      function (st) {                          /* Seite aus Fläche */
        var a = ganz(3, 15), b = ganz(2, 12), A1 = a * b;
        return aufgabe(st, { text: 'Ein rechteckiges Beet hat den Flächeninhalt ' + A1 + ' m² und ist ' + a + ' m lang. Wie breit ist es?',
          schritte: [S('Rechnung wählen', 'Wie bekommst du die Breite?', wahl({ optionen: [{ tex: 'b=A:a', ok: true }, { tex: 'b=A\\cdot a' }, { tex: 'b=A-a' }] }))],
          ziel: ganzzahl({ titel: 'Breite', frage: 'Rechne aus.', praefix: 'b=' + A1 + ':' + a + '=', loesung: String(b), einheit: 'm' }),
          tipps: [m('A=a\\cdot b') + ', also ist ' + m('b=A:a') + '.', 'Welche Zahl mal ' + a + ' ergibt ' + A1 + '?'],
          weg: ['b=' + A1 + ':' + a + '=' + b] });
      },
      function (st) {                          /* L-Form */
        var a = ganz(6, 12), b = ganz(5, 10), c = ganz(2, a - 3), d = ganz(2, b - 2);
        var P = [[0, 0], [a, 0], [a, b - d], [c, b - d], [c, b], [0, b]];
        var t1 = c * b, t2 = (a - c) * (b - d);
        return aufgabe(st, { text: 'Berechne den Flächeninhalt der Figur (Maße in cm). Zerlege sie in zwei Rechtecke.', bild: B.vieleck({ punkte: P, seiten: [a + ' cm', (b - d) + ' cm', null, d + ' cm', c + ' cm', b + ' cm'], rechte: [0, 1, 2, 4, 5], hilfen: [[c, 0, c, b - d, '']] }),
          schritte: [S('Linkes Rechteck', 'Das linke Rechteck ist ' + c + ' cm breit und ' + b + ' cm hoch. Berechne seinen Flächeninhalt.', ganzzahl({ praefix: c + '\\cdot ' + b + '=', loesung: String(t1), einheit: 'cm²' })),
                     S('Rechtes Rechteck', 'Das rechte Rechteck ist ' + (a - c) + ' cm breit und ' + (b - d) + ' cm hoch. Berechne seinen Flächeninhalt.', ganzzahl({ praefix: (a - c) + '\\cdot ' + (b - d) + '=', loesung: String(t2), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Gesamtfläche', frage: 'Addiere die Teilflächen.', praefix: 'A=', loesung: String(t1 + t2), einheit: 'cm²' }),
          tipps: ['Die gestrichelte Linie zerlegt die Figur in zwei Rechtecke.', 'Die Breite des rechten Rechtecks ist ' + a + ' − ' + c + ' = ' + (a - c) + ' cm.'],
          weg: [c + '\\cdot ' + b + '+' + (a - c) + '\\cdot ' + (b - d) + '=' + t1 + '+' + t2 + '=' + (t1 + t2) + '\\,\\text{cm}^2'] });
      }
    ]
  });

  /* ================= 6.8 Oberflächeninhalt ================= */
  A.thema('6.8', {
    kurz: 'Die Oberfläche eines Quaders besteht aus 6 Rechtecken, je zwei gegenüberliegende sind gleich groß: ' + m('O=2\\cdot a\\cdot b+2\\cdot a\\cdot c+2\\cdot b\\cdot c') + '. Beim Würfel sind alle 6 Flächen gleiche Quadrate: ' + m('O=6\\cdot a^2') + '. Das Netz zeigt alle Flächen nebeneinander.',
    beispiel: { aufgabe: 'Ein Quader ist 5 cm lang, 3 cm breit und 2 cm hoch. Berechne die Oberfläche.', loesung: m('O=2\\cdot 15+2\\cdot 10+2\\cdot 6=30+20+12=62') + ', also 62 cm².' },
    arten: [
      function (st) {                          /* Quader */
        var a = ganz(3, 12), b = ganz(2, 9), c = ganz(2, 8), O = 2 * (a * b + a * c + b * c);
        return aufgabe(st, { text: 'Berechne den Oberflächeninhalt des Quaders.', bild: B.quader({ a: a, b: b, c: c, ta: 'a = ' + a + ' cm', tb: 'b = ' + b + ' cm', tc: 'c = ' + c + ' cm' }),
          schritte: [S('Boden und Deckel', 'Berechne eine Fläche ' + m('a\\cdot b') + '.', ganzzahl({ praefix: a + '\\cdot ' + b + '=', loesung: String(a * b), einheit: 'cm²' })),
                     S('Vorne und hinten', 'Berechne eine Fläche ' + m('a\\cdot c') + '.', ganzzahl({ praefix: a + '\\cdot ' + c + '=', loesung: String(a * c), einheit: 'cm²' })),
                     S('Links und rechts', 'Berechne eine Fläche ' + m('b\\cdot c') + '.', ganzzahl({ praefix: b + '\\cdot ' + c + '=', loesung: String(b * c), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Oberfläche', frage: 'Jede Fläche kommt zweimal vor. Berechne die ganze Oberfläche.', praefix: 'O=', loesung: String(O), einheit: 'cm²' }),
          tipps: ['Der Quader hat drei Paare gleich großer Rechtecke.', m('O=2\\cdot ' + (a * b) + '+2\\cdot ' + (a * c) + '+2\\cdot ' + (b * c)) + '.'],
          weg: ['O=2\\cdot ' + (a * b) + '+2\\cdot ' + (a * c) + '+2\\cdot ' + (b * c) + '=' + O + '\\,\\text{cm}^2'] });
      },
      function (st) {                          /* Würfel */
        var a = ganz(2, 15);
        return aufgabe(st, { text: 'Ein Würfel hat die Kantenlänge ' + a + ' cm. Berechne den Oberflächeninhalt.', bild: B.quader({ a: 3, b: 3, c: 3, ta: a + ' cm' }),
          schritte: [S('Eine Fläche', 'Berechne den Flächeninhalt einer Würfelfläche.', ganzzahl({ praefix: a + '\\cdot ' + a + '=', loesung: String(a * a), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Oberfläche', frage: 'Ein Würfel hat 6 gleiche Flächen.', praefix: 'O=6\\cdot ' + (a * a) + '=', loesung: String(6 * a * a), einheit: 'cm²' }),
          tipps: ['Alle 6 Flächen sind gleich große Quadrate.', m('O=6\\cdot a^2=6\\cdot ' + (a * a)) + '.'],
          weg: ['O=6\\cdot ' + a + '^2=6\\cdot ' + (a * a) + '=' + 6 * a * a] });
      },
      function (st) {                          /* Würfel rückwärts */
        var a = ganz(2, 12), O = 6 * a * a;
        return aufgabe(st, { text: 'Ein Würfel hat einen Oberflächeninhalt von ' + O + ' cm². Wie lang ist eine Kante?',
          schritte: [S('Eine Fläche', 'Wie groß ist eine der 6 Flächen?', ganzzahl({ praefix: O + ':6=', loesung: String(a * a), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Kantenlänge', frage: 'Welche Zahl mal sich selbst ergibt ' + (a * a) + '?', praefix: 'a=', loesung: String(a), einheit: 'cm' }),
          tipps: ['Teile die Oberfläche durch 6.', 'Eine Fläche ist ein Quadrat: ' + m('a\\cdot a=' + (a * a)) + '.'],
          weg: [O + ':6=' + (a * a), 'a=' + a] });
      }
    ]
  });

  /* ================= 6.9 Volumen ================= */
  A.thema('6.9', {
    kurz: 'Das Volumen gibt an, wie viele Einheitswürfel in einen Körper passen. Quader: ' + m('V=a\\cdot b\\cdot c') + ' (Länge mal Breite mal Höhe). Würfel: ' + m('V=a\\cdot a\\cdot a=a^3') + '. Die Einheit ist zum Beispiel cm³.',
    beispiel: { aufgabe: 'Ein Quader ist 6 cm lang, 4 cm breit und 3 cm hoch. Berechne das Volumen.', loesung: m('V=6\\cdot 4\\cdot 3=72') + ', also 72 cm³.' },
    arten: [
      function (st) {                          /* Quader */
        var a = ganz(3, 15), b = ganz(2, 10), c = ganz(2, 9);
        return aufgabe(st, { text: 'Berechne das Volumen des Quaders.', bild: B.quader({ a: a, b: b, c: c, ta: a + ' cm', tb: b + ' cm', tc: c + ' cm' }),
          schritte: [S('Grundfläche', 'Wie viele Würfel passen in die unterste Schicht? Rechne Länge mal Breite.', ganzzahl({ praefix: a + '\\cdot ' + b + '=', loesung: String(a * b), einheit: 'cm³' }))],
          ziel: ganzzahl({ titel: 'Volumen', frage: 'Es gibt ' + c + ' Schichten. Berechne das Volumen.', praefix: 'V=' + (a * b) + '\\cdot ' + c + '=', loesung: String(a * b * c), einheit: 'cm³' }),
          tipps: [m('V=a\\cdot b\\cdot c') + '.', 'Eine Schicht hat ' + (a * b) + ' Würfel. Wie viele sind es bei ' + c + ' Schichten?'],
          weg: ['V=' + a + '\\cdot ' + b + '\\cdot ' + c + '=' + (a * b * c) + '\\,\\text{cm}^3'] });
      },
      function (st) {                          /* Würfel */
        var a = ganz(2, 12);
        return aufgabe(st, { text: 'Ein Würfel hat die Kantenlänge ' + a + ' cm. Berechne das Volumen.',
          schritte: [S('Grundfläche', 'Berechne ' + m('a\\cdot a') + '.', ganzzahl({ praefix: a + '\\cdot ' + a + '=', loesung: String(a * a), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Volumen', frage: 'Multipliziere noch einmal mit ' + a + '.', praefix: 'V=', loesung: String(a * a * a), einheit: 'cm³' }),
          tipps: [m('V=a\\cdot a\\cdot a') + '.', 'Rechne ' + (a * a) + ' · ' + a + '.'],
          weg: ['V=' + a + '^3=' + (a * a * a) + '\\,\\text{cm}^3'] });
      },
      function (st) {                          /* fehlende Kante */
        var a = ganz(3, 12), b = ganz(2, 8), c = ganz(2, 9), V = a * b * c;
        return aufgabe(st, { text: 'Ein Quader hat das Volumen ' + V + ' cm³. Er ist ' + a + ' cm lang und ' + b + ' cm breit. Wie hoch ist er?',
          schritte: [S('Grundfläche', 'Berechne die Grundfläche.', ganzzahl({ praefix: a + '\\cdot ' + b + '=', loesung: String(a * b), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Höhe', frage: 'Teile das Volumen durch die Grundfläche.', praefix: 'c=' + V + ':' + (a * b) + '=', loesung: String(c), einheit: 'cm' }),
          tipps: [m('V=a\\cdot b\\cdot c') + ', also ' + m('c=V:(a\\cdot b)') + '.', 'Rechne ' + V + ' : ' + (a * b) + '.'],
          weg: ['c=' + V + ':' + (a * b) + '=' + c] });
      }
    ]
  });

  /* ================= 6.10 Volumeneinheiten ================= */
  var VE = ['mm³', 'cm³', 'dm³', 'm³'], VT = ['\\text{mm}^3', '\\text{cm}^3', '\\text{dm}^3', '\\text{m}^3'];
  A.thema('6.10', {
    kurz: 'Bei Volumeneinheiten ist die Umrechnungszahl 1000: ' + m('1\\,\\text{m}^3=1000\\,\\text{dm}^3') + ', ' + m('1\\,\\text{dm}^3=1000\\,\\text{cm}^3') + ', ' + m('1\\,\\text{cm}^3=1000\\,\\text{mm}^3') + '. Für Flüssigkeiten: ' + m('1\\,\\ell=1\\,\\text{dm}^3') + ' und ' + m('1\\,\\text{m}\\ell=1\\,\\text{cm}^3') + ', also ' + m('1\\,\\ell=1000\\,\\text{m}\\ell') + '.',
    beispiel: { aufgabe: 'Wie viele Liter passen in ein Aquarium mit 50 cm · 30 cm · 40 cm?', loesung: m('V=60\\,000\\,\\text{cm}^3=60\\,\\text{dm}^3=60\\,\\ell') },
    arten: [
      function (st) {                          /* groß -> klein */
        var i = ganz(1, 3), x = muenze() ? ganz(2, 25) : zufallDez(1, 9, ganz(1, 2)), w = runde(x * 1000, 3);
        return aufgabe(st, { text: 'Rechne in ' + VE[i - 1] + ' um.', gegeben: tz(x) + '\\,' + VT[i],
          schritte: [S('Umrechnungszahl', 'Wie viele ' + VE[i - 1] + ' sind 1 ' + VE[i] + '?', ganzzahl({ praefix: '1\\,' + VT[i] + '=', loesung: '1000', einheit: VE[i - 1] }))],
          ziel: dzahl({ titel: 'Umrechnen', frage: 'Rechne um: mal 1000.', praefix: tz(x) + '\\,' + VT[i] + '=', loesung: w, einheit: VE[i - 1] }),
          tipps: ['Die Umrechnungszahl bei Volumen ist 1000.', 'Mal 1000: Das Komma rückt drei Stellen nach rechts.'],
          weg: [tz(x) + '\\cdot 1000=' + tz(w)] });
      },
      function (st) {                          /* Liter und Milliliter */
        var zuMl = muenze(), x = zuMl ? zufallDez(0.1, 5, ganz(1, 2)) : ganz(50, 4000), w = zuMl ? runde(x * 1000, 3) : runde(x / 1000, 4);
        return aufgabe(st, { text: 'Rechne in ' + (zuMl ? 'Milliliter' : 'Liter') + ' um.', gegeben: tz(x) + '\\,' + (zuMl ? '\\ell' : '\\text{m}\\ell'),
          schritte: [S('Umrechnungszahl', 'Wie viele ml sind 1 l?', ganzzahl({ praefix: '1\\,\\ell=', loesung: '1000', einheit: 'ml' })),
                     S('Rechenart', 'Was musst du tun?', textWahl(['mal 1000', 'durch 1000'], zuMl ? 0 : 1))],
          ziel: dzahl({ titel: 'Umrechnen', frage: 'Rechne um.', praefix: tz(x) + '\\,' + (zuMl ? '\\ell' : '\\text{m}\\ell') + '=', loesung: w, einheit: zuMl ? 'ml' : 'l' }),
          tipps: ['1 l = 1000 ml.', zuMl ? 'Zur kleineren Einheit: mal 1000.' : 'Zur größeren Einheit: durch 1000.'],
          weg: [tz(x) + (zuMl ? '\\cdot ' : ':') + '1000=' + tz(w)] });
      },
      function (st) {                          /* Aquarium */
        var a = ganz(4, 12) * 10, b = ganz(2, 6) * 10, c = ganz(3, 6) * 10, V = a * b * c;
        return aufgabe(st, { text: 'Ein Aquarium ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. Wie viele Liter Wasser passen hinein?', bild: B.quader({ a: a, b: b, c: c, ta: a + ' cm', tb: b + ' cm', tc: c + ' cm' }),
          schritte: [S('Volumen in cm³', 'Berechne das Volumen.', ganzzahl({ praefix: a + '\\cdot ' + b + '\\cdot ' + c + '=', loesung: String(V), einheit: 'cm³' })),
                     S('In dm³ umrechnen', 'Rechne in dm³ um.', ganzzahl({ praefix: tz(V) + '\\,\\text{cm}^3=', loesung: String(V / 1000), einheit: 'dm³' }))],
          ziel: ganzzahl({ titel: 'In Liter', frage: '1 dm³ ist 1 Liter. Wie viele Liter passen hinein?', loesung: String(V / 1000), einheit: 'l' }),
          tipps: ['Rechne zuerst das Volumen in cm³ aus.', '1000 cm³ = 1 dm³ = 1 l.'],
          weg: ['V=' + tz(V) + '\\,\\text{cm}^3=' + (V / 1000) + '\\,\\text{dm}^3=' + (V / 1000) + '\\,\\ell'] });
      }
    ]
  });

  /* ================= 6.11 Teiler, Vielfache, Primzahlen ================= */
  function teiler(n) { var l = []; for (var i = 1; i <= n; i++) if (n % i === 0) l.push(i); return l; }
  var REGELN = { 2: 'die letzte Ziffer gerade ist', 3: 'die Quersumme durch 3 teilbar ist', 4: 'die Zahl aus den letzten beiden Ziffern durch 4 teilbar ist', 5: 'die letzte Ziffer 0 oder 5 ist', 9: 'die Quersumme durch 9 teilbar ist', 10: 'die letzte Ziffer 0 ist' };
  A.thema('6.11', {
    kurz: 'Eine Zahl ist durch 2 teilbar, wenn die letzte Ziffer gerade ist, durch 3 (bzw. 9), wenn die Quersumme durch 3 (bzw. 9) teilbar ist, durch 5, wenn sie auf 0 oder 5 endet. Eine Primzahl hat genau zwei Teiler: 1 und sich selbst. Der ggT ist der größte gemeinsame Teiler, das kgV das kleinste gemeinsame Vielfache zweier Zahlen.',
    beispiel: { aufgabe: 'Bestimme ggT und kgV von 12 und 18.', loesung: 'Teiler von 12: 1, 2, 3, 4, 6, 12. Teiler von 18: 1, 2, 3, 6, 9, 18. ggT = 6. Vielfache von 18: 18, 36, … 36 ist auch Vielfaches von 12, also kgV = 36.' },
    arten: [
      function (st) {                          /* Teilbarkeitsregel */
        var d = aus([3, 9, 4, 3, 9]), n = ganz(100, 9999), ja = muenze();
        if (ja) n = n - n % d; else if (n % d === 0) n += 1;
        var qs = String(n).split('').reduce(function (a, b) { return a + +b; }, 0), letzte = n % 100;
        return aufgabe(st, { text: 'Ist ' + tt(n) + ' durch ' + d + ' teilbar?',
          schritte: [d === 4 ? S('Letzte zwei Ziffern', 'Welche Zahl bilden die letzten beiden Ziffern?', ganzzahl({ loesung: String(letzte) }))
                             : S('Quersumme bilden', 'Addiere alle Ziffern von ' + tt(n) + '.', ganzzahl({ praefix: String(n).split('').join('+') + '=', loesung: String(qs) }))],
          ziel: jaNein(n % d === 0),
          tipps: ['Eine Zahl ist durch ' + d + ' teilbar, wenn ' + REGELN[d] + '.', d === 4 ? 'Prüfe, ob ' + letzte + ' durch 4 teilbar ist.' : 'Prüfe, ob ' + qs + ' durch ' + d + ' teilbar ist.'],
          weg: [{ text: (d === 4 ? 'Letzte zwei Ziffern: ' + letzte : 'Quersumme: ' + qs) + '. ' + tt(n) + ' ist ' + (n % d === 0 ? '' : 'nicht ') + 'durch ' + d + ' teilbar.' }] });
      },
      function (st) {                          /* ggT */
        var g = ganz(2, 12), a, b;
        do { a = g * ganz(2, 9); b = g * ganz(2, 9); } while (a === b || ggt(a, b) !== g);
        var gem = teiler(g).filter(function (x) { return x > 1; });
        return aufgabe(st, { text: 'Bestimme den größten gemeinsamen Teiler.', gegeben: '\\text{ggT}(' + a + ',' + b + ')',
          schritte: [S('Gemeinsamen Teiler finden', 'Nenne einen gemeinsamen Teiler von ' + a + ' und ' + b + ', der größer als 1 ist.', ganzzahl({ loesung: gem.map(String) }))],
          ziel: ganzzahl({ titel: 'ggT', frage: 'Welcher gemeinsame Teiler ist der größte?', praefix: '\\text{ggT}(' + a + ',' + b + ')=', loesung: String(g) }),
          tipps: ['Schreibe alle Teiler von ' + Math.min(a, b) + ' auf und prüfe, welche auch ' + Math.max(a, b) + ' teilen.', 'Teiler von ' + a + ': ' + teiler(a).join(', ') + '.'],
          weg: [{ text: 'Teiler von ' + a + ': ' + teiler(a).join(', ') + '. Teiler von ' + b + ': ' + teiler(b).join(', ') + '. ggT = ' + g + '.' }] });
      },
      function (st) {                          /* kgV */
        var a, b, k;
        do { a = ganz(3, 15); b = ganz(3, 15); k = kgv(a, b); } while (a === b || k === a * b && muenze(0.5) || k > 120);
        var gem = []; for (var v = k; v <= a * b; v += k) gem.push(String(v));
        return aufgabe(st, { text: 'Bestimme das kleinste gemeinsame Vielfache.', gegeben: '\\text{kgV}(' + a + ',' + b + ')',
          schritte: [S('Gemeinsames Vielfaches', 'Nenne ein gemeinsames Vielfaches von ' + a + ' und ' + b + '. Tipp: ' + a + ' · ' + b + ' ist immer eins.', ganzzahl({ loesung: gem }))],
          ziel: ganzzahl({ titel: 'kgV', frage: 'Welches gemeinsame Vielfache ist das kleinste?', praefix: '\\text{kgV}(' + a + ',' + b + ')=', loesung: String(k) }),
          tipps: ['Gehe die Vielfachen der größeren Zahl durch und prüfe, ob die kleinere Zahl sie teilt.', 'Vielfache von ' + Math.max(a, b) + ': ' + [1, 2, 3, 4, 5, 6].map(function (i) { return i * Math.max(a, b); }).join(', ') + ', …'],
          weg: [{ text: 'kgV(' + a + ', ' + b + ') = ' + k + '.' }] });
      },
      function (st) {                          /* Primzahl? */
        var n = ganz(11, 99); if (n % 2 === 0 || n % 5 === 0) n += 1; if (n % 5 === 0) n += 2;
        var kl = teiler(n)[1];
        return aufgabe(st, { text: 'Ist ' + n + ' eine Primzahl?',
          schritte: [S('Kleinsten Teiler suchen', 'Was ist der kleinste Teiler von ' + n + ', der größer als 1 ist?', ganzzahl({ loesung: String(kl) }))],
          ziel: jaNein(kl === n),
          tipps: ['Prüfe die Teiler 2, 3, 5, 7. Bei Zahlen unter 100 reicht das.', 'Eine Primzahl hat nur die Teiler 1 und sich selbst.'],
          weg: [{ text: kl === n ? n + ' hat nur die Teiler 1 und ' + n + '. Es ist eine Primzahl.' : n + ' = ' + kl + ' · ' + (n / kl) + '. Es ist keine Primzahl.' }] });
      }
    ]
  });

  /* ================= 6.12 Brüche erweitern, kürzen, vergleichen ================= */
  A.thema('6.12', {
    kurz: 'Beim Erweitern multiplizierst du Zähler und Nenner mit derselben Zahl, beim Kürzen teilst du beide durch dieselbe Zahl. Der Wert des Bruchs bleibt gleich. Vollständig gekürzt ist ein Bruch, wenn Zähler und Nenner keinen gemeinsamen Teiler außer 1 haben. Zum Vergleichen machst du die Brüche gleichnamig (gleicher Nenner).',
    beispiel: { aufgabe: 'Kürze ' + m('\\frac{18}{24}') + ' vollständig.', loesung: 'ggT(18, 24) = 6, also ' + m('\\frac{18}{24}=\\frac{3}{4}') + '.' },
    arten: [
      function (st) {                          /* kürzen */
        var g = ganz(2, 9), z, n; do { z = ganz(1, 9); n = ganz(2, 12); } while (z >= n || ggt(z, n) !== 1);
        return aufgabe(st, { text: 'Kürze vollständig.', gegeben: fr(z * g, n * g),
          schritte: [S('ggT bestimmen', 'Durch welche größte Zahl kannst du Zähler und Nenner teilen?', ganzzahl({ praefix: '\\text{ggT}(' + z * g + ',' + n * g + ')=', loesung: String(g) }))],
          ziel: bzahl({ titel: 'Gekürzter Bruch', frage: 'Teile Zähler und Nenner durch ' + g + '.', praefix: fr(z * g, n * g) + '=', loesung: fr(z, n) }),
          tipps: ['Suche den größten gemeinsamen Teiler von ' + z * g + ' und ' + n * g + '.', 'Teile beide durch ' + g + '.'],
          weg: [fr(z * g, n * g) + '=' + fr(z, n)] });
      },
      function (st) {                          /* erweitern auf Nenner */
        var z, n; do { z = ganz(1, 8); n = ganz(2, 10); } while (z >= n || ggt(z, n) !== 1);
        var k = ganz(2, 9), N = n * k;
        return aufgabe(st, { text: 'Erweitere auf den Nenner ' + N + '.', gegeben: fr(z, n) + '=' + fr('\\square', N),
          schritte: [S('Erweiterungszahl', 'Mit welcher Zahl musst du den Nenner ' + n + ' malnehmen, damit ' + N + ' herauskommt?', ganzzahl({ praefix: n + '\\cdot\\square=' + N + '\\quad\\square=', loesung: String(k) }))],
          ziel: ganzzahl({ titel: 'Neuer Zähler', frage: 'Nimm auch den Zähler mit ' + k + ' mal.', praefix: '\\square=', loesung: String(z * k) }),
          tipps: ['Zähler und Nenner werden mit derselben Zahl multipliziert.', N + ' : ' + n + ' = ' + k + '. Also rechnest du ' + z + ' · ' + k + '.'],
          weg: [fr(z, n) + '=' + fr(z + '\\cdot ' + k, n + '\\cdot ' + k) + '=' + fr(z * k, N)] });
      },
      function (st) {                          /* vergleichen */
        var a, b, c, d;
        do { b = ganz(3, 9); d = ganz(3, 9); a = ganz(1, b - 1); c = ganz(1, d - 1); } while (b === d || a * d === b * c || ggt(a, b) !== 1 || ggt(c, d) !== 1 || kgv(b, d) > 45);
        var hn = kgv(b, d), z1 = a * hn / b, z2 = c * hn / d;
        return aufgabe(st, { text: 'Welcher Bruch ist größer?', gegeben: fr(a, b) + '\\quad\\text{oder}\\quad ' + fr(c, d),
          schritte: [S('Gemeinsamer Nenner', 'Bestimme den Hauptnenner (das kgV der Nenner).', ganzzahl({ praefix: '\\text{kgV}(' + b + ',' + d + ')=', loesung: String(hn) })),
                     S('Ersten Bruch erweitern', 'Erweitere ' + m(fr(a, b)) + ' auf den Nenner ' + hn + '. Wie heißt der Zähler?', ganzzahl({ praefix: fr(a, b) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(z1) })),
                     S('Zweiten Bruch erweitern', 'Erweitere ' + m(fr(c, d)) + ' auf den Nenner ' + hn + '. Wie heißt der Zähler?', ganzzahl({ praefix: fr(c, d) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(z2) }))],
          ziel: wahl({ titel: 'Vergleichen', frage: 'Welcher Bruch ist größer?', festeReihenfolge: true, optionen: [{ tex: fr(a, b), ok: z1 > z2 }, { tex: fr(c, d), ok: z2 > z1 }] }),
          tipps: ['Mache beide Brüche gleichnamig.', m(fr(a, b) + '=' + fr(z1, hn)) + ' und ' + m(fr(c, d) + '=' + fr(z2, hn)) + '. Vergleiche die Zähler.'],
          weg: [fr(z1, hn) + (z1 > z2 ? '>' : '<') + fr(z2, hn), { text: 'Also ist ' + (z1 > z2 ? a + '/' + b : c + '/' + d) + ' größer.' }] });
      }
    ]
  });

  /* ================= 6.13 Brüche und Dezimalzahlen ================= */
  A.thema('6.13', {
    kurz: 'Einen Bruch wandelst du in eine Dezimalzahl um, indem du ihn auf den Nenner 10, 100 oder 1000 erweiterst: ' + m('\\frac{3}{4}=\\frac{75}{100}=0{,}75') + '. Oder du teilst Zähler durch Nenner. Eine Dezimalzahl schreibst du als Zehnerbruch und kürzt: ' + m('0{,}35=\\frac{35}{100}=\\frac{7}{20}') + '.',
    beispiel: { aufgabe: 'Schreibe ' + m('\\frac{3}{8}') + ' als Dezimalzahl.', loesung: m('\\frac{3}{8}=\\frac{375}{1000}=0{,}375') },
    arten: [
      function (st) {                          /* Bruch -> Dezimal */
        var n = aus([2, 4, 5, 20, 25, 8, 50]), z; do { z = ganz(1, n - 1); } while (ggt(z, n) !== 1);
        var Z = n <= 5 || n === 20 || n === 25 || n === 50 ? 100 : 1000, k = Z / n;
        return aufgabe(st, { text: 'Schreibe als Dezimalzahl.', gegeben: fr(z, n),
          schritte: [S('Erweiterungszahl', 'Mit welcher Zahl erweiterst du, damit im Nenner ' + Z + ' steht?', ganzzahl({ praefix: n + '\\cdot\\square=' + Z + '\\quad\\square=', loesung: String(k) })),
                     S('Zehnerbruch', 'Wie heißt der neue Zähler?', ganzzahl({ praefix: fr(z, n) + '=' + fr('\\square', Z) + '\\quad\\square=', loesung: String(z * k) }))],
          ziel: dzahl({ titel: 'Dezimalzahl', frage: 'Schreibe als Dezimalzahl.', praefix: fr(z, n) + '=', loesung: z / n }),
          tipps: ['Erweitere auf einen Nenner wie 10, 100 oder 1000.', m(fr(z, n) + '=' + fr(z * k, Z)) + '.'],
          weg: [fr(z, n) + '=' + fr(z * k, Z) + '=' + tz(z / n)] });
      },
      function (st) {                          /* Dezimal -> Bruch */
        var st2 = ganz(1, 2), N = Math.pow(10, st2), Z; do { Z = ganz(1, N - 1); } while (Z % 10 === 0 || ggt(Z, N) === 1 && muenze(0.6));
        var b = Br(Z, N);
        return aufgabe(st, { text: 'Schreibe als vollständig gekürzten Bruch.', gegeben: tz(Z / N),
          schritte: [S('Als Zehnerbruch', 'Schreibe die Zahl als Bruch mit dem Nenner ' + N + '. Wie heißt der Zähler?', ganzzahl({ praefix: tz(Z / N) + '=' + fr('\\square', N) + '\\quad\\square=', loesung: String(Z) }))],
          ziel: bzahl({ titel: 'Kürzen', frage: ggt(Z, N) > 1 ? 'Kürze vollständig.' : 'Lässt sich der Bruch kürzen? Schreibe ihn vollständig gekürzt auf.', praefix: tz(Z / N) + '=', loesung: brTex(b), form: ['alsBruch', 'gekuerzt'] }),
          tipps: ['Eine Stelle nach dem Komma: Nenner 10. Zwei Stellen: Nenner 100.', ggt(Z, N) > 1 ? 'Kürze ' + m(fr(Z, N)) + ' durch ' + ggt(Z, N) + '.' : m(fr(Z, N)) + ' lässt sich nicht kürzen.'],
          weg: [tz(Z / N) + '=' + fr(Z, N) + (ggt(Z, N) > 1 ? '=' + brTex(b) : '')] });
      }
    ]
  });

  /* ================= 6.14 Brüche addieren und subtrahieren ================= */
  function bruchRechnen(st, plus) {
    var a, b, c, d, hn;
    do { b = ganz(2, 9); d = ganz(2, 9); a = ganz(1, b - 1); c = ganz(1, d - 1); hn = kgv(b, d); } while (b === d || ggt(a, b) !== 1 || ggt(c, d) !== 1 || hn > 40 || (!plus && a * d <= c * b));
    var z1 = a * hn / b, z2 = c * hn / d, e = Br(plus ? z1 + z2 : z1 - z2, hn), op = plus ? '+' : '-';
    return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a, b) + op + fr(c, d),
      schritte: [S('Hauptnenner', 'Bestimme den Hauptnenner.', ganzzahl({ praefix: '\\text{kgV}(' + b + ',' + d + ')=', loesung: String(hn) })),
                 S('Gleichnamig machen', 'Erweitere beide Brüche auf ' + hn + '. Gib beide Zähler an, zuerst den von ' + m(fr(a, b)) + '.', ganzzahl({ praefix: fr(a, b) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(z1) })),
                 S('Zweiter Zähler', 'Und der Zähler von ' + m(fr(c, d)) + '?', ganzzahl({ praefix: fr(c, d) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(z2) }))],
      ziel: bzahl({ titel: 'Ergebnis', frage: (plus ? 'Addiere' : 'Subtrahiere') + ' die Zähler, der Nenner bleibt. Kürze, wenn möglich.', praefix: fr(z1, hn) + op + fr(z2, hn) + '=', loesung: brTex(e) }),
      tipps: ['Nur gleichnamige Brüche kannst du ' + (plus ? 'addieren' : 'subtrahieren') + '.', 'Rechne ' + z1 + (plus ? ' + ' : ' − ') + z2 + ' im Zähler.'],
      weg: [fr(z1, hn) + op + fr(z2, hn) + '=' + fr(plus ? z1 + z2 : z1 - z2, hn) + (e.d !== hn ? '=' + brTex(e) : '')] });
  }
  A.thema('6.14', {
    kurz: 'Gleichnamige Brüche addierst oder subtrahierst du, indem du die Zähler addierst oder subtrahierst. Der Nenner bleibt gleich. Ungleichnamige Brüche machst du zuerst gleichnamig, am besten mit dem Hauptnenner (kgV der Nenner). Zum Schluss wird gekürzt.',
    beispiel: { aufgabe: 'Rechne ' + m('\\frac{2}{3}+\\frac{1}{4}') + '.', loesung: m('\\frac{8}{12}+\\frac{3}{12}=\\frac{11}{12}') },
    arten: [
      function (st) {                          /* gleichnamig */
        var n = ganz(5, 15), a = ganz(1, n - 2), c = ganz(1, n - 1 - a), e = Br(a + c, n);
        return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a, n) + '+' + fr(c, n),
          schritte: [S('Zähler addieren', 'Addiere die Zähler. Der Nenner bleibt ' + n + '.', ganzzahl({ praefix: a + '+' + c + '=', loesung: String(a + c) }))],
          ziel: bzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis als Bruch und kürze, wenn möglich.', praefix: fr(a, n) + '+' + fr(c, n) + '=', loesung: brTex(e) }),
          tipps: ['Bei gleichen Nennern werden nur die Zähler addiert.', 'Prüfe, ob ' + (a + c) + ' und ' + n + ' einen gemeinsamen Teiler haben.'],
          weg: [fr(a, n) + '+' + fr(c, n) + '=' + fr(a + c, n) + (e.d !== n ? '=' + brTex(e) : '')] });
      },
      function (st) { return bruchRechnen(st, true); },
      function (st) { return bruchRechnen(st, false); }
    ]
  });

  /* ================= 6.15 Winkel ================= */
  var WARTEN = [['spitzer Winkel', 0, 90], ['rechter Winkel', 90, 90], ['stumpfer Winkel', 90, 180], ['gestreckter Winkel', 180, 180], ['überstumpfer Winkel', 180, 360], ['Vollwinkel', 360, 360]];
  function winkelArt(g) { return g < 90 ? 0 : g === 90 ? 1 : g < 180 ? 2 : g === 180 ? 3 : g < 360 ? 4 : 5; }
  A.thema('6.15', {
    kurz: 'Winkel misst du in Grad (°). Spitz: kleiner als 90°. Recht: genau 90°. Stumpf: zwischen 90° und 180°. Gestreckt: 180°. Überstumpf: zwischen 180° und 360°. Vollwinkel: 360°. Mit dem Geodreieck misst du von einem Schenkel aus und liest auf der passenden Skala ab.',
    beispiel: { aufgabe: 'Welche Winkelart hat 135°?', loesung: '135° liegt zwischen 90° und 180°. Es ist ein stumpfer Winkel.' },
    arten: [
      function (st) {                          /* Winkelart */
        var g = aus([ganz(10, 85), 90, ganz(95, 175), 180, ganz(185, 355)]), k = winkelArt(g);
        return aufgabe(st, { text: 'Welche Winkelart hat ein Winkel von ' + g + '°?', bild: g < 360 ? B.winkel({ grad: g, name: 'α' }) : undefined,
          schritte: [S('Mit 90° vergleichen', 'Ist der Winkel größer als 90°?', jaNein(g > 90)), S('Mit 180° vergleichen', 'Ist der Winkel größer als 180°?', jaNein(g > 180))],
          ziel: wahl({ titel: 'Winkelart', frage: 'Wie heißt diese Winkelart?', festeReihenfolge: true, optionen: WARTEN.slice(0, 5).map(function (w, i) { return { html: w[0], ok: i === k }; }) }),
          tipps: ['Vergleiche mit 90° und 180°.', 'Zwischen 90° und 180°: stumpf. Über 180°: überstumpf.'],
          weg: [{ text: g + '° ist ein ' + WARTEN[k][0] + '.' }] });
      },
      function (st) {                          /* Uhrzeiger */
        var h = ganz(1, 11), kl = Math.min(h, 12 - h), w = kl * 30;
        return aufgabe(st, { text: 'Wie groß ist der kleinere Winkel zwischen den Uhrzeigern um ' + h + ' Uhr?', bild: B.uhr({ h: h, min: 0 }),
          schritte: [S('Winkel zwischen zwei Zahlen', 'Der Vollwinkel 360° ist in 12 Abschnitte geteilt. Wie groß ist ein Abschnitt?', ganzzahl({ praefix: '360°:12=', loesung: '30', einheit: '°' })),
                     S('Abschnitte zählen', 'Wie viele Abschnitte liegen zwischen den Zeigern (auf der kürzeren Seite)?', ganzzahl({ loesung: String(kl), einheit: 'Abschnitte' }))],
          ziel: ganzzahl({ titel: 'Winkel', frage: 'Berechne den Winkel.', praefix: kl + '\\cdot 30°=', loesung: String(w), einheit: '°' }),
          tipps: ['Von einer Zahl zur nächsten sind es 30°.', 'Zähle die Abschnitte zwischen dem großen Zeiger auf der 12 und dem kleinen Zeiger.'],
          weg: [kl + '\\cdot 30°=' + w + '°'] });
      },
      function (st) {                          /* überstumpf als Ergänzung */
        var g = ganz(20, 170);
        return aufgabe(st, { text: 'Der Winkel α ist ' + g + '° groß. Wie groß ist der überstumpfe Winkel, der α zum Vollwinkel ergänzt?', bild: B.winkel({ grad: g, name: 'α' }),
          schritte: [S('Vollwinkel', 'Wie groß ist ein Vollwinkel?', ganzzahl({ loesung: '360', einheit: '°' }))],
          ziel: ganzzahl({ titel: 'Überstumpfer Winkel', frage: 'Rechne 360° minus α.', praefix: '360°-' + g + '°=', loesung: String(360 - g), einheit: '°' }),
          tipps: ['α und der überstumpfe Winkel ergeben zusammen 360°.', 'Rechne 360 − ' + g + '.'],
          weg: ['360°-' + g + '°=' + (360 - g) + '°'] });
      }
    ]
  });

  /* ================= 6.16 Kreis ================= */
  A.thema('6.16', {
    kurz: 'Alle Punkte eines Kreises haben denselben Abstand vom Mittelpunkt M. Dieser Abstand heißt Radius r. Der Durchmesser d geht durch M von Rand zu Rand und ist doppelt so lang: ' + m('d=2\\cdot r') + '. Einen Kreis zeichnest du mit dem Zirkel: Zirkelspitze in M, Öffnung r.',
    beispiel: { aufgabe: 'Ein Kreis hat den Durchmesser 9 cm. Wie groß ist der Radius?', loesung: m('r=d:2=4{,}5') + ', also 4,5 cm.' },
    arten: [
      function (st) {                          /* r und d */
        var gegebenR = muenze(), r = muenze() ? ganz(2, 20) : zufallDez(1, 9, 1), d = runde(2 * r, 2);
        return aufgabe(st, { text: gegebenR ? 'Ein Kreis hat den Radius ' + tt(r) + ' cm. Wie groß ist der Durchmesser?' : 'Ein Kreis hat den Durchmesser ' + tt(d) + ' cm. Wie groß ist der Radius?', bild: B.kreis({ zeige: gegebenR ? 'r' : 'd', t: gegebenR ? 'r = ' + tt(r) + ' cm' : 'd = ' + tt(d) + ' cm' }),
          schritte: [S('Zusammenhang', 'Wie hängen Radius und Durchmesser zusammen?', wahl({ optionen: [{ tex: 'd=2\\cdot r', ok: true }, { tex: 'r=2\\cdot d' }, { tex: 'd=r+2' }] }))],
          ziel: dzahl({ titel: gegebenR ? 'Durchmesser' : 'Radius', frage: 'Rechne aus.', praefix: gegebenR ? 'd=2\\cdot ' + tz(r) + '=' : 'r=' + tz(d) + ':2=', loesung: gegebenR ? d : r, einheit: 'cm' }),
          tipps: ['Der Durchmesser ist doppelt so lang wie der Radius.', gegebenR ? 'Rechne 2 · ' + tt(r) + '.' : 'Rechne ' + tt(d) + ' : 2.'],
          weg: [gegebenR ? 'd=2\\cdot ' + tz(r) + '=' + tz(d) : 'r=' + tz(d) + ':2=' + tz(r)] });
      },
      function (st) {                          /* Punkt innen oder außen */
        var r = ganz(3, 9), ab = aus([r - ganz(1, 2), r, r + ganz(1, 3)]), k = ab < r ? 0 : ab === r ? 1 : 2;
        return aufgabe(st, { text: 'Ein Kreis um M hat den Radius ' + r + ' cm. Ein Punkt P ist ' + ab + ' cm von M entfernt. Wo liegt P?',
          schritte: [S('Vergleichen', 'Vergleiche den Abstand ' + ab + ' cm mit dem Radius ' + r + ' cm.', textWahl(['Der Abstand ist kleiner.', 'Der Abstand ist gleich.', 'Der Abstand ist größer.'], k))],
          ziel: wahl({ titel: 'Lage', frage: 'Wo liegt P?', festeReihenfolge: true, optionen: [{ html: 'innerhalb des Kreises', ok: k === 0 }, { html: 'auf dem Kreis', ok: k === 1 }, { html: 'außerhalb des Kreises', ok: k === 2 }] }),
          tipps: ['Alle Punkte auf dem Kreis sind genau r von M entfernt.', 'Näher an M als r bedeutet innen.'],
          weg: [{ text: 'P liegt ' + ['innerhalb des Kreises', 'auf dem Kreis', 'außerhalb des Kreises'][k] + '.' }] });
      }
    ]
  });

  /* ================= 6.17 Abbildungen ================= */
  function koordPlot(punkte, strecken) { return Grafik.plot({ x: [0, 10], y: [0, 8], punkte: punkte, strecken: strecken || [] }); }
  A.thema('6.17', {
    kurz: 'Bei einer Verschiebung gehen alle Punkte gleich weit in dieselbe Richtung. Bei einer Achsenspiegelung liegt der Bildpunkt gleich weit auf der anderen Seite der Achse. Bei einer Punktspiegelung am Zentrum Z liegt der Bildpunkt gleich weit auf der anderen Seite von Z. Eine Drehung um 180° ist dasselbe wie eine Punktspiegelung.',
    beispiel: { aufgabe: 'Spiegle ' + m('P(2\\,|\\,3)') + ' am Punkt ' + m('Z(4\\,|\\,4)') + '.', loesung: 'Von P nach Z: 2 nach rechts, 1 nach oben. Noch einmal so weit: ' + m("P'(6\\,|\\,5)") + '.' },
    arten: [
      function (st) {                          /* Verschiebung */
        var x = ganz(0, 5), y = ganz(0, 4), dx = ganz(1, 4), dy = aus([-1, 1]) * ganz(1, 3);
        if (y + dy < 0 || y + dy > 8) dy = -dy;
        return aufgabe(st, { text: 'Verschiebe den Punkt ' + m('P(' + x + '\\,|\\,' + y + ')') + ' um ' + dx + ' nach rechts und ' + Math.abs(dy) + ' nach ' + (dy > 0 ? 'oben' : 'unten') + '.', bild: koordPlot([{ x: x, y: y, name: 'P' }]),
          ziel: [ganzzahl({ titel: 'x-Koordinate', frage: 'Nach rechts verändert sich die x-Koordinate.', praefix: "x'=" + x + '+' + dx + '=', loesung: String(x + dx) }),
                 ganzzahl({ titel: 'y-Koordinate', frage: 'Nach ' + (dy > 0 ? 'oben' : 'unten') + ' verändert sich die y-Koordinate.', praefix: "y'=" + y + (dy > 0 ? '+' : '-') + Math.abs(dy) + '=', loesung: String(y + dy) })],
          tipps: ['Rechts/links ändert x, oben/unten ändert y.', 'Rechne ' + x + ' + ' + dx + ' und ' + y + (dy > 0 ? ' + ' : ' − ') + Math.abs(dy) + '.'],
          weg: ["P'(" + (x + dx) + '\\,|\\,' + (y + dy) + ')'] });
      },
      function (st) {                          /* Punktspiegelung */
        var zx = ganz(3, 6), zy = ganz(3, 5), x, y;
        do { x = ganz(0, 9); y = ganz(0, 8); } while ((x === zx && y === zy) || 2 * zx - x < 0 || 2 * zx - x > 10 || 2 * zy - y < 0 || 2 * zy - y > 8);
        return aufgabe(st, { text: 'Spiegle den Punkt P am Zentrum Z.', bild: koordPlot([{ x: x, y: y, name: 'P' }, { x: zx, y: zy, name: 'Z', wo: 'u' }]),
          schritte: [S('Weg von P nach Z (x)', 'Wie viele Kästchen geht es von P nach Z in x-Richtung? (nach links negativ)', ganzzahl({ loesung: String(zx - x) }))],
          ziel: [ganzzahl({ titel: "x-Koordinate von P'", frage: 'Gehe von Z aus noch einmal genauso weit.', praefix: "x'=", loesung: String(2 * zx - x) }),
                 ganzzahl({ titel: "y-Koordinate von P'", frage: 'Genauso in y-Richtung.', praefix: "y'=", loesung: String(2 * zy - y) })],
          tipps: ['P′ liegt auf der Geraden durch P und Z, gleich weit von Z entfernt wie P.', 'Von P nach Z: ' + (zx - x) + ' in x-Richtung, ' + (zy - y) + ' in y-Richtung. Das Gleiche noch einmal ab Z.'],
          weg: ["P'(" + (2 * zx - x) + '\\,|\\,' + (2 * zy - y) + ')'] });
      },
      function (st) {                          /* Spiegelung an waagerechter Achse */
        var k = ganz(2, 5), x = ganz(1, 9), y; do { y = ganz(0, 8); } while (y === k || 2 * k - y < 0 || 2 * k - y > 8);
        return aufgabe(st, { text: 'Spiegle den Punkt P an der waagerechten Achse durch y = ' + k + '.', bild: koordPlot([{ x: x, y: y, name: 'P' }], [{ x1: -1, y1: k, x2: 11, y2: k }]),
          schritte: [S('Abstand zur Achse', 'Wie viele Kästchen ist P von der Achse entfernt?', ganzzahl({ loesung: String(Math.abs(y - k)), einheit: 'Kästchen' }))],
          ziel: [ganzzahl({ titel: "x-Koordinate von P'", frage: 'Bei einer waagerechten Achse bleibt x gleich.', praefix: "x'=", loesung: String(x) }),
                 ganzzahl({ titel: "y-Koordinate von P'", frage: 'Gehe gleich weit auf die andere Seite der Achse.', praefix: "y'=", loesung: String(2 * k - y) })],
          tipps: ['Der Bildpunkt liegt senkrecht über oder unter P, auf der anderen Seite der Achse.', 'Abstand ' + Math.abs(y - k) + ' Kästchen auf der anderen Seite: y′ = ' + k + (y < k ? ' + ' : ' − ') + Math.abs(y - k) + '.'],
          weg: ["P'(" + x + '\\,|\\,' + (2 * k - y) + ')'] });
      }
    ]
  });

  /* ================= 6.18 Kenngrößen ================= */
  function liste(n, a, b) { var l = []; for (var i = 0; i < n; i++) l.push(ganz(a, b)); return l; }
  A.thema('6.18', {
    kurz: 'Kenngrößen fassen Daten zusammen. Mittelwert (Durchschnitt): alle Werte addieren und durch die Anzahl teilen. Median (Zentralwert): Werte der Größe nach ordnen, der mittlere Wert ist der Median. Bei gerader Anzahl ist es der Mittelwert der beiden mittleren Werte. Spannweite: größter minus kleinster Wert.',
    beispiel: { aufgabe: 'Daten: 4, 7, 2, 9, 3. Bestimme Mittelwert, Median und Spannweite.', loesung: 'Mittelwert: 25 : 5 = 5. Geordnet: 2, 3, 4, 7, 9, Median 4. Spannweite: 9 − 2 = 7.' },
    arten: [
      function (st) {                          /* Mittelwert */
        var n = aus([4, 5, 6]), l, s; do { l = liste(n, 1, 20); s = l.reduce(function (a, b) { return a + b; }, 0); } while (nk(s / n) > 2);
        return aufgabe(st, { text: 'Bei einem Weitwurf-Wettbewerb wurden diese Weiten in Metern gemessen. Berechne den Mittelwert.', gegeben: l.join(';\\;'),
          schritte: [S('Summe', 'Addiere alle Werte.', ganzzahl({ praefix: l.join('+') + '=', loesung: String(s) })),
                     S('Anzahl', 'Wie viele Werte sind es?', ganzzahl({ loesung: String(n), einheit: 'Werte' }))],
          ziel: dzahl({ titel: 'Mittelwert', frage: 'Teile die Summe durch die Anzahl.', praefix: s + ':' + n + '=', loesung: runde(s / n, 2), einheit: 'm' }),
          tipps: ['Mittelwert = Summe aller Werte : Anzahl der Werte.', 'Rechne ' + s + ' : ' + n + '.'],
          weg: [s + ':' + n + '=' + tz(runde(s / n, 2))] });
      },
      function (st) {                          /* Median */
        var n = aus([5, 7, 6]), l = liste(n, 1, 30), o = l.slice().sort(function (a, b) { return a - b; });
        var med = n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2;
        return aufgabe(st, { text: 'Bestimme den Median dieser Daten.', gegeben: l.join(';\\;'),
          schritte: [S('Kleinster Wert', 'Ordne die Werte der Größe nach. Welcher Wert steht vorne?', ganzzahl({ loesung: String(o[0]) })),
                     S('Mitte finden', n % 2 ? 'Es sind ' + n + ' Werte. Der wievielte Wert steht genau in der Mitte?' : 'Es sind ' + n + ' Werte, also gibt es zwei mittlere Werte. Gib den kleineren der beiden an.', ganzzahl({ loesung: n % 2 ? String((n + 1) / 2) : String(o[n / 2 - 1]) }))],
          ziel: dzahl({ titel: 'Median', frage: n % 2 ? 'Welcher Wert steht in der Mitte?' : 'Berechne den Mittelwert der beiden mittleren Werte.', praefix: '\\text{Median}=', loesung: med }),
          tipps: ['Geordnet: ' + o.join(', ') + '.', n % 2 ? 'Bei ' + n + ' Werten ist der ' + (n + 1) / 2 + '. Wert die Mitte.' : 'Die beiden mittleren Werte sind ' + o[n / 2 - 1] + ' und ' + o[n / 2] + '.'],
          weg: [{ text: 'Geordnet: ' + o.join(', ') + '. Median = ' + tt(med) + '.' }] });
      },
      function (st) {                          /* Spannweite */
        var l = liste(ganz(6, 9), -5, 35), max = Math.max.apply(null, l), min = Math.min.apply(null, l);
        return aufgabe(st, { text: 'Das sind die Tageshöchsttemperaturen (in °C) einer Woche. Bestimme die Spannweite.', gegeben: l.map(function (x) { return x < 0 ? '-' + (-x) : String(x); }).join(';\\;'),
          schritte: [S('Größter Wert', 'Welcher Wert ist am größten?', ganzzahl({ loesung: String(max) })), S('Kleinster Wert', 'Welcher Wert ist am kleinsten?', ganzzahl({ loesung: String(min) }))],
          ziel: ganzzahl({ titel: 'Spannweite', frage: 'Rechne größter minus kleinster Wert.', praefix: max + '-' + (min < 0 ? '(' + min + ')' : min) + '=', loesung: String(max - min), einheit: '°C' }),
          tipps: ['Spannweite = Maximum − Minimum.', min < 0 ? 'Minus eine negative Zahl: Der Abstand von ' + min + ' bis 0 kommt dazu.' : 'Rechne ' + max + ' − ' + min + '.'],
          weg: [max + '-' + (min < 0 ? '(' + min + ')' : min) + '=' + (max - min)] });
      }
    ]
  });

  /* ================= Ergänzung 6.12: gemischte Zahlen (Lehrplan Jg. 6) ================= */
  A.THEMEN['6.12'].kurz += ' Ein Bruch größer als 1 lässt sich als <b>gemischte Zahl</b> schreiben: ' + m('\\frac{11}{4}=2\\tfrac{3}{4}') + ', denn 11 : 4 = 2 Rest 3.';
  A.THEMEN['6.12'].arten.push(function (st) {   /* gemischte Zahl <-> unechter Bruch */
    var n, z; do { n = ganz(2, 9); z = ganz(1, n - 1); } while (ggt(z, n) !== 1);
    var g = ganz(1, 6), u = g * n + z;
    if (muenze()) {
      return aufgabe(st, { text: 'Schreibe als gemischte Zahl.', gegeben: fr(u, n),
        schritte: [S('Teilen mit Rest', 'Rechne ' + u + ' : ' + n + ' mit Rest. Wie groß ist der Rest?', ganzzahl({ praefix: u + ':' + n + '=\\ldots\\text{ Rest }', loesung: String(z) }))],
        ziel: [ganzzahl({ titel: 'Ganze Zahl', frage: 'Wie viele Ganze sind es?', praefix: '\\text{Ganze: }', loesung: String(g) }),
               bzahl({ titel: 'Bruchteil', frage: 'Welcher Bruch bleibt übrig? (Rest durch ' + n + ')', praefix: '\\text{Bruch: }', loesung: fr(z, n) })],
        tipps: [m(g + '\\cdot ' + n + '=' + g * n) + ', also bleiben ' + z + ' Teile übrig.', 'Der Rest steht im Zähler, der Nenner bleibt ' + n + '.'],
        weg: [fr(u, n) + '=' + g + '\\tfrac{' + z + '}{' + n + '}'] });
    }
    return aufgabe(st, { text: 'Schreibe als (unechten) Bruch.', gegeben: g + '\\tfrac{' + z + '}{' + n + '}',
      schritte: [S('Ganze in Bruchteile', 'Wie viele ' + n + 'tel sind ' + g + ' Ganze?', ganzzahl({ praefix: g + '\\cdot ' + n + '=', loesung: String(g * n) }))],
      ziel: bzahl({ titel: 'Unechter Bruch', frage: 'Addiere die ' + z + ' Teile dazu und schreibe als Bruch.', praefix: g + '\\tfrac{' + z + '}{' + n + '}=', loesung: fr(u, n) }),
      tipps: ['Ein Ganzes sind ' + fr(n, n) + '.', m(g * n + '+' + z + '=' + u) + '.'],
      weg: [g + '\\tfrac{' + z + '}{' + n + '}=' + fr(g * n + '+' + z, n) + '=' + fr(u, n)] });
  });

  /* ================= Ergänzungen 22.12.2026 (Lehrplan Jg. 6 und 9): Drehung um 90°, periodische Dezimalzahlen ================= */
  A.THEMEN['6.17'].kurz += ' Bei einer <b>Drehung um 90° gegen den Uhrzeigersinn</b> um Z wird aus dem Weg „a nach rechts, b nach oben“ von Z zu P der Weg „b nach links, a nach oben“ von Z zu P′.';
  A.THEMEN['6.17'].arten.push(function (st) {   /* Drehung um 90° */
    var zx, zy, dx, dy;
    do { zx = ganz(3, 7); zy = ganz(2, 6); dx = ganz(-3, 3); dy = ganz(-3, 3); }
    while ((dx === 0 && dy === 0) || zx + dx < 0 || zx + dx > 10 || zy + dy < 0 || zy + dy > 8 || zx - dy < 0 || zx - dy > 10 || zy + dx < 0 || zy + dx > 8);
    var x = zx + dx, y = zy + dy, x2 = zx - dy, y2 = zy + dx;
    function weg(a, b) { return (a === 0 ? '' : Math.abs(a) + ' nach ' + (a > 0 ? 'rechts' : 'links')) + (a !== 0 && b !== 0 ? ', ' : '') + (b === 0 ? '' : Math.abs(b) + ' nach ' + (b > 0 ? 'oben' : 'unten')); }
    return aufgabe(st, { text: 'Drehe den Punkt P um 90° gegen den Uhrzeigersinn um das Zentrum Z.', bild: koordPlot([{ x: x, y: y, name: 'P' }, { x: zx, y: zy, name: 'Z', wo: 'u' }]),
      schritte: [S('Weg von Z nach P (x)', 'Wie viele Kästchen geht es von Z nach P in x-Richtung? (nach links negativ)', ganzzahl({ loesung: String(dx) })),
                 S('Weg von Z nach P (y)', 'Und in y-Richtung? (nach unten negativ)', ganzzahl({ loesung: String(dy) }))],
      ziel: [ganzzahl({ titel: "x-Koordinate von P'", frage: 'Bei der Drehung um 90° wird aus dem y-Weg der x-Weg mit umgekehrtem Vorzeichen.', praefix: "x'=", loesung: String(x2) }),
             ganzzahl({ titel: "y-Koordinate von P'", frage: 'Aus dem x-Weg wird der y-Weg.', praefix: "y'=", loesung: String(y2) })],
      tipps: ['Von Z nach P: ' + weg(dx, dy) + '. Nach der Drehung um 90° gegen den Uhrzeigersinn: ' + weg(-dy, dx) + '.', 'Drehe dein Heft um eine Vierteldrehung nach links, dann siehst du, wo P′ liegt.'],
      weg: [{ text: 'Von Z aus ' + weg(-dy, dx) + ': ' }, "P'(" + x2 + '\\,|\\,' + y2 + ')'] });
  });
  A.THEMEN['6.13'].kurz += ' Manche Brüche ergeben eine <b>periodische Dezimalzahl</b>: Die Division hört nie auf, eine Ziffernfolge wiederholt sich immer wieder. Man schreibt sie mit einem Strich: ' + m('\\frac{1}{3}=0{,}\\overline{3}') + ', ' + m('\\frac{1}{6}=0{,}1\\overline{6}') + '.';
  A.THEMEN['6.13'].arten.push(function (st) {   /* periodische Dezimalzahl */
    var L = [[1, 3, '0{,}\\overline{3}', '0{,}3', '0{,}\\overline{33}3'], [2, 3, '0{,}\\overline{6}', '0{,}6', '0{,}\\overline{7}'], [1, 9, '0{,}\\overline{1}', '0{,}1', '0{,}\\overline{9}'],
             [4, 9, '0{,}\\overline{4}', '0{,}4', '0{,}\\overline{49}'], [7, 9, '0{,}\\overline{7}', '0{,}7', '0{,}\\overline{79}'], [1, 6, '0{,}1\\overline{6}', '0{,}\\overline{16}', '0{,}16'],
             [5, 6, '0{,}8\\overline{3}', '0{,}\\overline{83}', '0{,}83'], [1, 11, '0{,}\\overline{09}', '0{,}\\overline{9}', '0{,}09'], [2, 11, '0{,}\\overline{18}', '0{,}\\overline{1}8', '0{,}18'], [1, 12, '0{,}08\\overline{3}', '0{,}\\overline{083}', '0{,}083']];
    var t = aus(L), z = t[0], n = t[1];
    return aufgabe(st, { text: 'Schreibe den Bruch als Dezimalzahl. Rechne dazu ' + z + ' : ' + n + ' schriftlich.', gegeben: '\\frac{' + z + '}{' + n + '}',
      schritte: [S('Bricht die Division ab?', 'Rechne ' + z + ' : ' + n + ' schriftlich. Hört die Rechnung irgendwann auf?', jaNein(false)),
                 S('Erste Nachkommastellen', 'Wie lauten die ersten vier Nachkommastellen? Schreibe sie als Dezimalzahl.', dzahl({ praefix: '\\frac{' + z + '}{' + n + '}\\approx', loesung: Math.floor(z / n * 10000) / 10000 }))],
      ziel: wahl({ titel: 'Periodische Schreibweise', frage: 'Welche Schreibweise ist richtig?', optionen: [{ tex: t[2], ok: true }, { tex: t[3] }, { tex: t[4] }] }),
      tipps: ['Bei der schriftlichen Division kommt immer wieder derselbe Rest. Ab dann wiederholen sich die Ziffern.', 'Der Strich steht nur über den Ziffern, die sich wiederholen.'],
      weg: ['\\frac{' + z + '}{' + n + '}=' + t[2]] });
  });

  /* ================= Ergänzung 29.12.2026: Punkte der Checkliste „Oberflächeninhalt und Volumen“ (Nr. 7, 9, 11, 12) ================= */
  A.THEMEN['6.9'].kurz += ' <b>Oberfläche oder Volumen?</b> Was außen herum ist (bekleben, anstreichen, einpacken), ist die Oberfläche, zum Beispiel in cm². Was hineinpasst (füllen), ist das Volumen, zum Beispiel in cm³. Einen <b>zusammengesetzten Körper</b> zerlegst du in Quader und addierst die Volumen.';
  A.THEMEN['6.9'].arten.push(function (st) {    /* Oberfläche oder Volumen */
    var f = aus([['Eine Dose wird rundherum mit Folie beklebt. Wie viel Folie braucht man?', 0], ['Eine Holzkiste wird außen auf allen Seiten angestrichen. Wie groß ist die gestrichene Fläche?', 0],
      ['Ein Geschenk wird in Papier eingepackt. Wie viel Papier braucht man mindestens?', 0], ['Aus Pappe wird ein geschlossener Würfel gebastelt. Wie viel Pappe braucht man?', 0],
      ['Ein Holzwürfel wird ganz in Farbe getaucht. Wie groß ist die gefärbte Fläche?', 0], ['Eine Schachtel wird auf allen Seiten mit Stoff bezogen. Wie viel Stoff braucht man?', 0],
      ['Eine Dose wird mit Keksen gefüllt. Wie viel passt hinein?', 1], ['Ein Karton wird bis oben mit Bauklötzen gefüllt. Wie viel Platz ist im Karton?', 1],
      ['Ein kleines Aquarium wird mit Wasser gefüllt. Wie viel Wasser passt hinein?', 1], ['Eine Form wird mit flüssigem Wachs ausgegossen. Wie viel Wachs braucht man?', 1],
      ['Ein Blumenkasten wird mit Erde gefüllt. Wie viel Erde braucht man?', 1], ['Eine Brotdose wird bis zum Rand gefüllt. Wie viel passt hinein?', 1]]), v = f[1];
    return aufgabe(st, { text: f[0] + ' Alle Längen sind in cm gemessen. Entscheide: Oberfläche oder Volumen?',
      schritte: [S('Außen oder innen?', 'Worum geht es in der Aufgabe?', textWahl(['um das, was außen herum ist', 'um das, was innen hineinpasst'], v))],
      ziel: [S('Gesuchte Größe', 'Was ist gesucht?', textWahl(['der Oberflächeninhalt', 'das Volumen'], v)), S('Passende Einheit', 'In welcher Einheit gibst du das Ergebnis an?', textWahl(['cm', 'cm²', 'cm³'], v + 1))],
      tipps: ['Außen herum: Oberfläche. Innen drin: Volumen.', 'Flächen misst du in cm², Volumen in cm³.'],
      weg: [{ text: v ? 'Gesucht ist, was innen hineinpasst, also das Volumen. Die Einheit ist cm³.' : 'Gesucht ist, was außen herum ist, also die Oberfläche. Die Einheit ist cm².' }] });
  }, function (st) {                            /* zusammengesetzter Körper */
    var wuerfel = muenze(), b = ganz(2, 5), a2 = wuerfel ? b : ganz(2, 5), c2 = wuerfel ? b : ganz(2, 5), a = a2 + ganz(2, 5), c = ganz(1, 4), V1 = a * b * c, V2 = a2 * b * c2;
    return aufgabe(st, { text: '★ Für Profis: Auf einem Quader (' + a + ' cm lang, ' + b + ' cm breit, ' + c + ' cm hoch) steht ' + (wuerfel ? 'ein Würfel mit der Kantenlänge ' + b + ' cm' : 'ein zweiter Quader (' + a2 + ' cm lang, ' + b + ' cm breit, ' + c2 + ' cm hoch)') + '. Berechne das Volumen des ganzen Körpers.',
      bild: B.stufenkoerper({ a: a, b: b, c: c, a2: a2, c2: c2, ta: a + ' cm', tb: b + ' cm', tc: c + ' cm', ta2: a2 + ' cm', tc2: c2 + ' cm' }),
      schritte: [S('Unterer Quader', 'Berechne das Volumen des unteren Quaders.', ganzzahl({ praefix: a + '\\cdot ' + b + '\\cdot ' + c + '=', loesung: String(V1), einheit: 'cm³' })),
                 S(wuerfel ? 'Oberer Würfel' : 'Oberer Quader', 'Berechne das Volumen des oberen ' + (wuerfel ? 'Würfels' : 'Quaders') + '.', ganzzahl({ praefix: a2 + '\\cdot ' + b + '\\cdot ' + c2 + '=', loesung: String(V2), einheit: 'cm³' }))],
      ziel: ganzzahl({ titel: 'Ganzes Volumen', frage: 'Addiere die beiden Volumen.', praefix: 'V=', loesung: String(V1 + V2), einheit: 'cm³' }),
      tipps: ['Zerlege den Körper an der gestrichelten Linie in zwei Teile.', 'Berechne beide Volumen einzeln und addiere sie.'],
      weg: ['V_1=' + a + '\\cdot ' + b + '\\cdot ' + c + '=' + V1, 'V_2=' + a2 + '\\cdot ' + b + '\\cdot ' + c2 + '=' + V2, 'V=' + V1 + '+' + V2 + '=' + (V1 + V2) + '\\,\\text{cm}^3'] });
  });

  A.THEMEN['6.10'].kurz += ' <b>Welche Einheit passt?</b> Vergleiche: Ein Sandkorn hat ungefähr 1 mm³, ein Zuckerwürfel ungefähr 1 cm³, in eine Milchtüte passt 1 l, und 1 m³ ist ein Würfel mit 1 m langen Kanten. Große Mengen gibt man auch in Hektoliter an: ' + m('1\\,\\text{hl}=100\\,\\ell') + '.';
  A.THEMEN['6.10'].arten.push(function (st) {   /* passende Einheit wählen */
    var E = ['mm³', 'cm³', 'Liter', 'm³'], W = ['ein Sandkorn', 'ein Zuckerwürfel', 'eine Milchtüte', 'ein Würfel mit 1 m langen Kanten'];
    var f = aus([['Der Kopf einer Stecknadel hat ein Volumen von ungefähr 4', 0], ['Ein Reiskorn hat ein Volumen von ungefähr 20', 0], ['Eine getrocknete Linse hat ein Volumen von ungefähr 40', 0],
      ['Ein Radiergummi hat ein Volumen von ungefähr 10', 1], ['Ein Spielwürfel hat ein Volumen von ungefähr 4', 1], ['Ein Tischtennisball hat ein Volumen von ungefähr 33', 1], ['Eine Streichholzschachtel hat ein Volumen von ungefähr 25', 1],
      ['In einen Putzeimer passen ungefähr 10', 2], ['In eine Gießkanne passen ungefähr 8', 2], ['In einen Kochtopf passen ungefähr 5', 2], ['In einen Schulrucksack passen ungefähr 25', 2],
      ['Ein Klassenzimmer hat ein Volumen von ungefähr 200', 3], ['Ein Badezimmer hat ein Volumen von ungefähr 20', 3], ['Eine Turnhalle hat ein Volumen von ungefähr 2000', 3], ['Der Laderaum eines großen Lkw hat ein Volumen von ungefähr 90', 3]]), i = f[1];
    return aufgabe(st, { text: f[0] + ' ▢. Welche Einheit gehört in die Lücke?',
      schritte: [S('Vergleichen', 'Welche Vergleichsgröße hilft dir hier am besten?', textWahl(W, i))],
      ziel: S('Einheit wählen', 'Wähle die passende Einheit.', textWahl(E, i)),
      tipps: ['Vergleiche mit Dingen, die du kennst: Sandkorn 1 mm³, Zuckerwürfel 1 cm³, Milchtüte 1 l, Würfel mit 1 m langen Kanten 1 m³.', 'Setze jede Einheit ein und stelle dir die Menge vor.'],
      weg: [{ text: 'Zum Vergleich: 1 ' + E[i] + ' ist ungefähr so groß wie ' + W[i] + '. Also passt ' + E[i] + '.' }] });
  }, function (st) {                            /* Hektoliter */
    var zuL = muenze(), hl = muenze() ? ganz(2, 30) : zufallDez(1, 9, 1), l = runde(hl * 100, 0);
    return aufgabe(st, { text: '★ Für Profis: Rechne in ' + (zuL ? 'Liter' : 'Hektoliter') + ' um.', gegeben: zuL ? tz(hl) + '\\,\\text{hl}' : tz(l) + '\\,\\ell',
      schritte: [S('Umrechnungszahl', 'Wie viele Liter sind 1 hl?', ganzzahl({ praefix: '1\\,\\text{hl}=', loesung: '100', einheit: 'l' })), S('Rechenart', 'Was musst du tun?', textWahl(['mal 100', 'durch 100'], zuL ? 0 : 1))],
      ziel: dzahl({ titel: 'Umrechnen', frage: 'Rechne um.', praefix: (zuL ? tz(hl) + '\\,\\text{hl}' : tz(l) + '\\,\\ell') + '=', loesung: zuL ? l : hl, einheit: zuL ? 'l' : 'hl' }),
      tipps: ['1 hl = 100 l. „Hekto“ bedeutet hundert.', zuL ? 'Zur kleineren Einheit: mal 100.' : 'Zur größeren Einheit: durch 100.'],
      weg: [zuL ? tz(hl) + '\\cdot 100=' + tz(l) : tz(l) + ':100=' + tz(hl)] });
  });

  /* ================= Ergänzungen 29.12.2026: Punkte der Checklisten zu den Klassenarbeiten Nr. 4, 5 und 6 ================= */
  function gem(g, z, n) { return g + '\\tfrac{' + z + '}{' + n + '}'; }
  var PROFI = '★ Für Profis: ';

  /* ---------- 6.19 Teiler und Vielfache aufschreiben, Primfaktoren ---------- */
  function primfaktoren(n) { var l = []; for (var p = 2; n > 1; p++) while (n % p === 0) { l.push(p); n /= p; } return l; }
  A.thema('6.19', {
    kurz: 'Ein <b>Teiler</b> teilt eine Zahl ohne Rest. Teiler findest du in Paaren: ' + m('20=1\\cdot 20=2\\cdot 10=4\\cdot 5') + ', also hat 20 die Teiler 1, 2, 4, 5, 10 und 20. <b>Vielfache</b> bekommst du mit der Malreihe: 6, 12, 18, 24, … Für Profis: Jede Zahl ab 2, die keine Primzahl ist, kannst du als Produkt aus lauter Primzahlen schreiben. Das ist die <b>Primfaktorzerlegung</b>: ' + m('84=2\\cdot 2\\cdot 3\\cdot 7') + '.',
    beispiel: { aufgabe: 'Schreibe alle Teiler von 18 auf.', loesung: m('18=1\\cdot 18=2\\cdot 9=3\\cdot 6') + '. Die Teiler sind 1, 2, 3, 6, 9 und 18.' },
    arten: [
      function (st) {                          /* alle Teiler */
        var n = aus([12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32]), t = teiler(n), p = [], i;
        for (i = 0; i < t.length && t[i] * t[i] <= n; i++) p.push([t[i], n / t[i]]);
        var letztes = p[p.length - 1], ohne = t.filter(function (x) { return x !== letztes[0]; }), falsch = ganz(2, n - 1);
        while (n % falsch === 0) falsch = ganz(2, n - 1);
        var mit = t.concat(falsch).sort(function (a, b) { return a - b; });
        return aufgabe(st, { text: 'Finde alle Teiler von ' + n + '.',
          schritte: p.slice(1).map(function (q) { return S('Teilerpaar mit ' + q[0], 'Welche Zahl gehört dazu?', ganzzahl({ praefix: n + '=' + q[0] + '\\cdot\\square\\quad\\square=', loesung: String(q[1]) })); }),
          ziel: wahl({ titel: 'Alle Teiler', frage: 'In welcher Liste stehen alle Teiler von ' + n + ' und keine falsche Zahl?', optionen: [{ html: t.join(', '), ok: true }, { html: ohne.join(', ') }, { html: mit.join(', ') }, { html: t.slice(1, -1).join(', ') }] }),
          tipps: ['Suche Teilerpaare. Beginne mit 1 · ' + n + '.', 'Die 1 und die Zahl selbst sind immer Teiler.'],
          weg: [n + '=' + p.map(function (q) { return q[0] + '\\cdot ' + q[1]; }).join('=')].concat([{ text: 'Teiler von ' + n + ': ' + t.join(', ') + '.' }]) });
      },
      function (st) {                          /* Anzahl der Teiler */
        var n = aus([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 25]), t = teiler(n);
        return aufgabe(st, { text: 'Schreibe alle Teiler von ' + n + ' in dein Heft. Wie viele sind es?',
          schritte: [S('Kleinster Teiler', 'Was ist der kleinste Teiler?', ganzzahl({ loesung: '1' })), S('Größter Teiler', 'Was ist der größte Teiler?', ganzzahl({ loesung: String(n) }))],
          ziel: ganzzahl({ titel: 'Teiler zählen', frage: 'Wie viele Teiler hat ' + n + '?', loesung: String(t.length), einheit: 'Teiler', andere: [String(t.length - 2)], andereText: 'Fast. Zähle auch die 1 und die ' + n + ' mit.' }),
          tipps: ['Prüfe der Reihe nach: 1, 2, 3, 4, …', 'Schreibe Teilerpaare auf: 1 · ' + n + ', …'],
          weg: [{ text: 'Teiler von ' + n + ': ' + t.join(', ') + '. Das sind ' + t.length + ' Teiler.' }] });
      },
      function (st) {                          /* Vielfache */
        var a = ganz(3, 12), l = [1, 2, 3, 4, 5].map(function (i) { return i * a; });
        return aufgabe(st, { text: 'Hier stehen die ersten fünf Vielfachen von ' + a + '. Welche Zahlen fehlen?', gegeben: l[0] + ';\\;' + l[1] + ';\\;\\square;\\;\\square;\\;' + l[4],
          schritte: [S('Abstand', 'Wie groß ist der Schritt von einer Zahl zur nächsten?', ganzzahl({ loesung: String(a) }))],
          ziel: [ganzzahl({ titel: 'Drittes Vielfaches', frage: 'Welche Zahl steht in der ersten Lücke?', praefix: '3\\cdot ' + a + '=', loesung: String(l[2]) }),
                 ganzzahl({ titel: 'Viertes Vielfaches', frage: 'Welche Zahl steht in der zweiten Lücke?', praefix: '4\\cdot ' + a + '=', loesung: String(l[3]) })],
          tipps: ['Die Vielfachen von ' + a + ' sind die Zahlen der Malreihe von ' + a + '.', 'Rechne immer ' + a + ' dazu.'],
          weg: [l.join(';\\;')] });
      },
      function (st) {                          /* Primfaktorzerlegung */
        var n = aus([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 50, 54, 60, 63, 66, 70, 75, 84, 90, 100]), f = primfaktoren(n), k = f[0], r = f.slice();
        var zus = [f[0] * f[1]].concat(f.slice(2)).sort(function (a, b) { return a - b; });
        r[r.length - 1] = r[r.length - 1] === 3 ? 5 : 3;
        function mal(l) { return l.join('\\cdot '); }
        return aufgabe(st, { text: PROFI + 'Zerlege ' + n + ' in Primfaktoren.',
          schritte: [S('Kleinste Primzahl', 'Durch welche kleinste Primzahl kannst du ' + n + ' teilen?', ganzzahl({ loesung: String(k) })),
                     S('Teilen', 'Teile ' + n + ' durch diese Primzahl.', ganzzahl({ praefix: n + ':' + k + '=', loesung: String(n / k) }))],
          ziel: wahl({ titel: 'Primfaktorzerlegung', frage: 'Welches Produkt ist richtig und besteht nur aus Primzahlen?', optionen: [{ tex: mal(f), ok: true }, { tex: mal(zus) }, { tex: '1\\cdot ' + n }, { tex: mal(r.sort(function (a, b) { return a - b; })) }] }),
          tipps: ['Primzahlen sind 2, 3, 5, 7, 11, … Zerlege so lange, bis nur noch Primzahlen dastehen.', 'Rechne zur Kontrolle das Produkt aus. Es muss ' + n + ' ergeben.'],
          weg: [n + '=' + mal(f)] });
      }
    ]
  });

  /* ---------- 6.20 Brüche am Zahlenstrahl ---------- */
  function bruchStrahl(n, bis, pfeile) { var z = []; for (var i = 0; i <= bis; i++) z.push(i); return B.zahlenstrahl({ von: 0, bis: bis, schritt: 1 / n, haupt: n, zahlen: z, pfeile: pfeile, titel: 'Zahlenstrahl von 0 bis ' + bis }); }
  function abstaende(n) { return S('Nenner finden', 'Wie viele gleich große Abstände sind es von 0 bis 1? Zähle die Abstände, nicht die Striche.', ganzzahl({ loesung: String(n), einheit: 'Abstände', andere: [String(n + 1), String(n - 1)], andereText: 'Achtung: Zähle die Abstände zwischen den Strichen, nicht die Striche.' })); }
  function teilerfremd(n, von, bis) { var z; do { z = ganz(von, bis); } while (ggt(z, n) !== 1); return z; }
  A.thema('6.20', {
    kurz: 'Am Zahlenstrahl zeigt der <b>Nenner</b>, in wie viele gleich große Abstände die Strecke von 0 bis 1 geteilt ist. Der <b>Zähler</b> zeigt, wie viele Abstände du von 0 aus gehst. Rechts von der 1 ist der Bruch größer als 1: Bei 3 Abständen bis zur 1 steht am vierten Strich nach der 0 der Bruch ' + m('\\frac{4}{3}=1\\tfrac{1}{3}') + '.',
    beispiel: { aufgabe: 'Von 0 bis 1 sind es 5 Abstände. Ein Pfeil zeigt auf den 3. Strich nach der 0. Wie heißt der Bruch?', loesung: 'Nenner 5, Zähler 3: ' + m('\\frac{3}{5}') + '.' },
    arten: [
      function (st) {                          /* ablesen zwischen 0 und 1 */
        var n = aus([3, 4, 5, 6, 8, 10]), z = teilerfremd(n, 1, n - 1);
        return aufgabe(st, { text: 'Auf welchen Bruch zeigt der Pfeil?', bild: bruchStrahl(n, 1, [{ x: z / n, name: 'A' }]),
          schritte: [abstaende(n), S('Zähler finden', 'Wie viele Abstände sind es von 0 bis A?', ganzzahl({ loesung: String(z), einheit: 'Abstände' }))],
          ziel: bzahl({ titel: 'Bruch aufschreiben', frage: 'Schreibe den Bruch auf.', praefix: 'A=', loesung: fr(z, n) }),
          tipps: ['Der Nenner ist die Anzahl der Abstände von 0 bis 1.', 'Von 0 bis 1 sind es ' + n + ' Abstände. Zähle jetzt von 0 bis A.'],
          weg: ['A=' + fr(z, n)] });
      },
      function (st) {                          /* ablesen zwischen 1 und 2 */
        var n = aus([3, 4, 5, 6, 8]), r = teilerfremd(n, 1, n - 1), z = n + r;
        return aufgabe(st, { text: 'Der Pfeil zeigt auf eine Zahl, die größer als 1 ist. Wie heißt sie?', bild: bruchStrahl(n, 2, [{ x: z / n, name: 'A' }]),
          schritte: [abstaende(n), S('Von 0 bis A zählen', 'Wie viele Abstände sind es von 0 bis A?', ganzzahl({ loesung: String(z), einheit: 'Abstände' }))],
          ziel: [bzahl({ titel: 'Als Bruch', frage: 'Schreibe A als Bruch. Der Zähler ist größer als der Nenner.', praefix: 'A=', loesung: fr(z, n) }),
                 bzahl({ titel: 'Als gemischte Zahl', frage: 'A ist ein Ganzes und ein Bruch. Welcher Bruch kommt zu dem Ganzen dazu?', praefix: 'A=1+', loesung: fr(r, n) })],
          tipps: ['Zähle zuerst die Abstände von 0 bis 1. Das ist der Nenner.', 'Von 1 bis A sind es ' + r + ' Abstände.'],
          weg: ['A=' + fr(z, n) + '=' + gem(1, r, n)] });
      },
      function (st) {                          /* eintragen: richtige Stelle finden */
        var n = aus([4, 5, 6, 8]), z, l;
        do { z = teilerfremd(n, 2, 2 * n - 1); } while (z === n);
        l = [z]; while (l.length < 4) { var x = ganz(1, 2 * n - 1); if (x !== n && l.indexOf(x) < 0) l.push(x); }
        l.sort(function (a, b) { return a - b; });
        return aufgabe(st, { text: 'Welcher Pfeil zeigt auf ' + m(fr(z, n)) + '?', bild: bruchStrahl(n, 2, l.map(function (x, i) { return { x: x / n, name: 'ABCD'[i] }; })),
          schritte: [abstaende(n), S('Schritte ab 0', 'Wie viele Abstände musst du von 0 aus gehen?', ganzzahl({ loesung: String(z), einheit: 'Abstände' }))],
          ziel: wahl({ titel: 'Stelle finden', frage: 'Wähle den Pfeil.', festeReihenfolge: true, optionen: l.map(function (x, i) { return { html: 'ABCD'[i], ok: x === z }; }) }),
          tipps: ['Der Zähler sagt dir, wie viele Abstände du von 0 aus gehst.', z > n ? 'Der Zähler ist größer als der Nenner. Die Stelle liegt rechts von der 1.' : 'Der Zähler ist kleiner als der Nenner. Die Stelle liegt links von der 1.'],
          weg: [{ text: 'Gehe von 0 aus ' + z + ' Abstände nach rechts. Dort steht Pfeil ' + 'ABCD'[l.indexOf(z)] + '.' }] });
      }
    ]
  });

  /* ---------- 6.21 Rechnen mit gemischten Zahlen ---------- */
  /* Ergebnis immer als Ganze und Bruch, Zähler z über Nenner n */
  function gemZiel(g, z, n) {
    var b = Br(z, n);
    return [ganzzahl({ titel: 'Ganze', frage: 'Wie viele Ganze hat das Ergebnis?', praefix: '\\text{Ganze: }', loesung: String(g) }),
            bzahl({ titel: 'Bruch', frage: 'Welcher Bruch gehört zum Ergebnis?' + (b.d !== n ? ' Kürze ihn.' : ''), praefix: '\\text{Bruch: }', loesung: brTex(b) })];
  }
  function gemEnde(g, z, n) { var b = Br(z, n); return gem(g, z, n) + (b.d !== n ? '=' + gem(g, b.n, b.d) : ''); }
  A.thema('6.21', {
    kurz: 'Bei gemischten Zahlen rechnest du die <b>Ganzen</b> und die <b>Brüche getrennt</b>: ' + m('1\\tfrac{2}{7}+3\\tfrac{4}{7}=4\\tfrac{6}{7}') + '. Ist der Bruch im Ergebnis größer als 1, machst du daraus ein Ganzes mehr: ' + m('3\\tfrac{6}{5}=4\\tfrac{1}{5}') + '. Reicht beim Subtrahieren der erste Bruch nicht aus, wandelst du ein Ganzes um: ' + m('4\\tfrac{1}{5}=3\\tfrac{6}{5}') + '.',
    beispiel: { aufgabe: 'Rechne ' + m('5\\tfrac{3}{4}-2\\tfrac{1}{4}') + '.', loesung: 'Ganze: 5 − 2 = 3. Brüche: ' + m('\\frac{3}{4}-\\frac{1}{4}=\\frac{2}{4}=\\frac{1}{2}') + '. Ergebnis: ' + m('3\\tfrac{1}{2}') + '.' },
    arten: [
      function (st) {                          /* addieren ohne Übergang */
        var n = ganz(4, 10), a = ganz(1, n - 2), c = ganz(1, n - 1 - a), g = ganz(1, 6), h = ganz(1, 4);
        return aufgabe(st, { text: 'Addiere die gemischten Zahlen.', gegeben: gem(g, a, n) + '+' + gem(h, c, n),
          schritte: [S('Ganze addieren', 'Addiere die Ganzen.', ganzzahl({ praefix: g + '+' + h + '=', loesung: String(g + h) })), S('Zähler addieren', 'Addiere die Zähler. Der Nenner bleibt ' + n + '.', ganzzahl({ praefix: a + '+' + c + '=', loesung: String(a + c) }))],
          ziel: gemZiel(g + h, a + c, n),
          tipps: ['Rechne die Ganzen und die Brüche getrennt.', 'Ganze: ' + g + ' + ' + h + '. Zähler: ' + a + ' + ' + c + '.'],
          weg: [gem(g, a, n) + '+' + gem(h, c, n) + '=' + gemEnde(g + h, a + c, n)] });
      },
      function (st) {                          /* subtrahieren ohne Übergang */
        var n = ganz(4, 10), a = ganz(2, n - 1), c = ganz(1, a - 1), h = ganz(1, 4), g = h + ganz(1, 5);
        return aufgabe(st, { text: 'Subtrahiere die gemischten Zahlen.', gegeben: gem(g, a, n) + '-' + gem(h, c, n),
          schritte: [S('Ganze subtrahieren', 'Subtrahiere die Ganzen.', ganzzahl({ praefix: g + '-' + h + '=', loesung: String(g - h) })), S('Zähler subtrahieren', 'Subtrahiere die Zähler. Der Nenner bleibt ' + n + '.', ganzzahl({ praefix: a + '-' + c + '=', loesung: String(a - c) }))],
          ziel: gemZiel(g - h, a - c, n),
          tipps: ['Rechne die Ganzen und die Brüche getrennt.', 'Ganze: ' + g + ' − ' + h + '. Zähler: ' + a + ' − ' + c + '.'],
          weg: [gem(g, a, n) + '-' + gem(h, c, n) + '=' + gemEnde(g - h, a - c, n)] });
      },
      function (st) {                          /* addieren mit Übergang */
        var n = ganz(3, 9), a = ganz(2, n - 1), c = ganz(n - a + 1, n - 1), g = ganz(1, 5), h = ganz(1, 4), s = a + c;
        return aufgabe(st, { text: 'Addiere die gemischten Zahlen. Achtung: Die Brüche ergeben zusammen mehr als ein Ganzes.', gegeben: gem(g, a, n) + '+' + gem(h, c, n),
          schritte: [S('Ganze addieren', 'Addiere die Ganzen.', ganzzahl({ praefix: g + '+' + h + '=', loesung: String(g + h) })), S('Zähler addieren', 'Addiere die Zähler.', ganzzahl({ praefix: a + '+' + c + '=', loesung: String(s) })),
                     S('Ein Ganzes abgeben', n + ' Teile sind ein Ganzes. Wie viele Teile bleiben übrig?', ganzzahl({ praefix: s + '-' + n + '=', loesung: String(s - n), einheit: 'Teile' }))],
          ziel: gemZiel(g + h + 1, s - n, n),
          tipps: [m(fr(n, n)) + ' ist ein Ganzes. Es kommt also ein Ganzes dazu.', 'Ganze: ' + (g + h) + ' + 1. Vom Bruch bleiben ' + (s - n) + ' Teile.'],
          weg: [gem(g, a, n) + '+' + gem(h, c, n) + '=' + gem(g + h, s, n) + '=' + gemEnde(g + h + 1, s - n, n)] });
      },
      function (st) {                          /* subtrahieren mit Übergang */
        var n = ganz(3, 9), c = ganz(2, n - 1), a = ganz(1, c - 1), h = ganz(1, 4), g = h + ganz(2, 5), z = a + n - c;
        return aufgabe(st, { text: PROFI + 'Subtrahiere die gemischten Zahlen. Wandle zuerst ein Ganzes um.', gegeben: gem(g, a, n) + '-' + gem(h, c, n),
          schritte: [S('Ein Ganzes umwandeln', 'Nimm ein Ganzes von der ' + g + ' weg und gib es zum Bruch. Wie heißt der neue Zähler?', ganzzahl({ praefix: gem(g, a, n) + '=' + (g - 1) + '\\tfrac{\\square}{' + n + '}\\quad\\square=', loesung: String(a + n) })),
                     S('Zähler subtrahieren', 'Subtrahiere jetzt die Zähler.', ganzzahl({ praefix: (a + n) + '-' + c + '=', loesung: String(z) }))],
          ziel: gemZiel(g - 1 - h, z, n),
          tipps: ['Du kannst ' + m(fr(c, n)) + ' nicht von ' + m(fr(a, n)) + ' wegnehmen. Wandle ein Ganzes in ' + m(fr(n, n)) + ' um.', 'Rechne ' + m(gem(g - 1, a + n, n) + '-' + gem(h, c, n)) + '.'],
          weg: [gem(g, a, n) + '-' + gem(h, c, n) + '=' + gem(g - 1, a + n, n) + '-' + gem(h, c, n) + '=' + gemEnde(g - 1 - h, z, n)] });
      }
    ]
  });

  /* ---------- 6.22 Sachaufgaben mit Brüchen ---------- */
  var PAARE = [[1, 2, 1, 3], [1, 2, 1, 4], [1, 2, 1, 5], [1, 2, 2, 5], [1, 3, 1, 4], [1, 3, 1, 6], [2, 5, 1, 10], [1, 4, 3, 8], [1, 2, 3, 8], [1, 3, 2, 5], [1, 4, 1, 6]];   // Summe kleiner als 1
  function sache(st, plus, texte, einheit) {
    var p = aus(PAARE), a = p[0], b = p[1], c = p[2], d = p[3], h, hn = kgv(b, d), x, y, op = plus ? '+' : '-', e;
    if (a * d < c * b || (plus && muenze())) { h = a; a = c; c = h; h = b; b = d; d = h; }
    x = a * hn / b; y = c * hn / d; e = Br(plus ? x + y : x - y, hn);
    return aufgabe(st, { text: aus(texte)(m(fr(a, b)), m(fr(c, d))),
      schritte: [S('Rechenart', 'Was musst du rechnen?', wahl({ festeReihenfolge: true, optionen: [{ tex: fr(a, b) + '+' + fr(c, d), ok: plus }, { tex: fr(a, b) + '-' + fr(c, d), ok: !plus }] })),
                 S('Gemeinsamer Nenner', 'Bestimme den Hauptnenner.', ganzzahl({ praefix: '\\text{kgV}(' + b + ',' + d + ')=', loesung: String(hn) })),
                 S('Ersten Bruch erweitern', 'Wie heißt der Zähler?', ganzzahl({ praefix: fr(a, b) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(x) })),
                 S('Zweiten Bruch erweitern', 'Wie heißt der Zähler?', ganzzahl({ praefix: fr(c, d) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(y) }))],
      ziel: bzahl({ titel: 'Ergebnis', frage: 'Rechne aus. Kürze, wenn möglich.', loesung: brTex(e), einheit: einheit }),
      tipps: [plus ? 'Beide Teile kommen zusammen. Du addierst.' : 'Etwas geht weg oder du suchst den Unterschied. Du subtrahierst.', 'Mache die Brüche gleichnamig: ' + m(fr(x, hn) + op + fr(y, hn)) + '.'],
      weg: [fr(a, b) + op + fr(c, d) + '=' + fr(x, hn) + op + fr(y, hn) + '=' + fr(plus ? x + y : x - y, hn) + (e.d !== hn ? '=' + brTex(e) : '')] });
  }
  A.thema('6.22', {
    kurz: 'So löst du Sachaufgaben mit Brüchen: 1. Lies genau und überlege, was gesucht ist. 2. Kommt etwas zusammen, addierst du. Geht etwas weg oder suchst du den Unterschied, subtrahierst du. 3. Mache die Brüche gleichnamig und rechne. 4. Schreibe einen Antwortsatz. Das <b>Ganze</b> ist immer 1, zum Beispiel alle Bücher oder die ganze Klasse.',
    beispiel: { aufgabe: m('\\frac{1}{3}') + ' der Bücher sind Romane, ' + m('\\frac{1}{2}') + ' sind Comics. Welcher Bruchteil bleibt übrig?', loesung: m('\\frac{2}{6}+\\frac{3}{6}=\\frac{5}{6}') + ', Rest: ' + m('1-\\frac{5}{6}=\\frac{1}{6}') + '. Es bleibt ein Sechstel übrig.' },
    arten: [
      function (st) {
        return sache(st, true, [
          function (a, b) { return 'Ali läuft ' + a + ' km zum Bus und dann noch ' + b + ' km zur Schule. Wie weit läuft er insgesamt?'; },
          function (a, b) { return 'Mia fährt mit dem Rad ' + a + ' km zu Ben. Zusammen fahren sie noch ' + b + ' km zum Park. Wie weit fährt Mia insgesamt?'; },
          function (a, b) { return 'Ein Wanderweg geht ' + a + ' km durch den Wald und ' + b + ' km am See entlang. Wie lang ist der Weg?'; }], 'km');
      },
      function (st) {
        return sache(st, false, [
          function (a, b) { return 'Im Krug sind ' + a + ' l Saft. Mia trinkt ' + b + ' l. Wie viel Liter bleiben übrig?'; },
          function (a, b) { return 'In einer Flasche sind ' + a + ' l Wasser. Tom gießt ' + b + ' l in die Blumenvase. Wie viel Liter sind noch in der Flasche?'; },
          function (a, b) { return 'Lea trinkt am Morgen ' + a + ' l Tee, Ben trinkt ' + b + ' l. Wie viel Liter trinkt Lea mehr?'; }], 'l');
      },
      function (st) {                          /* Rest vom Ganzen */
        var p = aus(PAARE), a = p[0], b = p[1], c = p[2], d = p[3], hn = kgv(b, d), s = a * hn / b + c * hn / d, e = Br(hn - s, hn);
        var t = aus([['der Bücher im Regal sind Romane', 'sind Comics', 'Welcher Bruchteil der Bücher bleibt übrig?'], ['der Kinder kommen mit dem Bus', 'kommen mit dem Rad', 'Der Rest geht zu Fuß. Welcher Bruchteil ist das?'],
          ['vom Beet ist mit Tomaten bepflanzt', 'ist mit Bohnen bepflanzt', 'Welcher Bruchteil vom Beet ist noch frei?'], ['der Pizza isst Tom', 'isst Lea', 'Welcher Bruchteil der Pizza bleibt übrig?']]);
        return aufgabe(st, { text: m(fr(a, b)) + ' ' + t[0] + ', ' + m(fr(c, d)) + ' ' + t[1] + '. ' + t[2],
          schritte: [S('Gemeinsamer Nenner', 'Bestimme den Hauptnenner.', ganzzahl({ praefix: '\\text{kgV}(' + b + ',' + d + ')=', loesung: String(hn) })),
                     S('Beide Teile addieren', 'Rechne ' + m(fr(a * hn / b, hn) + '+' + fr(c * hn / d, hn)) + '. Wie heißt der Zähler?', ganzzahl({ loesung: String(s) }))],
          ziel: bzahl({ titel: 'Rest', frage: 'Das Ganze ist 1. Wie groß ist der Rest? Kürze, wenn möglich.', loesung: brTex(e), andere: s * 2 === hn ? [] : [brTex(Br(s, hn))], andereText: 'Das sind die beiden Teile zusammen. Gesucht ist der Rest bis zum Ganzen.' }),
          tipps: ['Addiere zuerst die beiden Teile. Rechne dann 1 minus das Ergebnis.', 'Das Ganze sind ' + m(fr(hn, hn)) + '. Rechne ' + m(fr(hn, hn) + '-' + fr(s, hn)) + '.'],
          weg: [fr(a * hn / b, hn) + '+' + fr(c * hn / d, hn) + '=' + fr(s, hn), '1-' + fr(s, hn) + '=' + fr(hn - s, hn) + (e.d !== hn ? '=' + brTex(e) : '')] });
      }
    ]
  });

  /* ---------- 6.14: gleichnamig subtrahieren und drei Brüche addieren ---------- */
  A.THEMEN['6.14'].arten.push(function (st) {
    var n = ganz(4, 12), a = ganz(2, n - 1), c = ganz(1, a - 1), e = Br(a - c, n);
    return aufgabe(st, { text: 'Rechne und kürze das Ergebnis.', gegeben: fr(a, n) + '-' + fr(c, n),
      schritte: [S('Zähler subtrahieren', 'Subtrahiere die Zähler. Der Nenner bleibt ' + n + '.', ganzzahl({ praefix: a + '-' + c + '=', loesung: String(a - c) }))],
      ziel: bzahl({ titel: 'Ergebnis', frage: 'Schreibe das Ergebnis als Bruch und kürze, wenn möglich.', praefix: fr(a, n) + '-' + fr(c, n) + '=', loesung: brTex(e) }),
      tipps: ['Bei gleichen Nennern werden nur die Zähler subtrahiert.', 'Prüfe, ob ' + (a - c) + ' und ' + n + ' einen gemeinsamen Teiler haben.'],
      weg: [fr(a, n) + '-' + fr(c, n) + '=' + fr(a - c, n) + (e.d !== n ? '=' + brTex(e) : '')] });
  }, function (st) {
    var l = mische(aus([[2, 4, 8], [2, 3, 6], [2, 4, 6], [2, 5, 10], [3, 4, 6], [3, 6, 9], [2, 3, 4], [3, 4, 12]])), hn = kgv(kgv(l[0], l[1]), l[2]), z = l.map(function (n) { return hn / n; }), s = z[0] + z[1] + z[2], e = Br(s, hn);
    var auf = l.map(function (n) { return fr(1, n); }).join('+');
    return aufgabe(st, { text: PROFI + 'Addiere die drei Brüche. Das Ergebnis darf größer als 1 sein. Schreibe es dann als einen Bruch.', gegeben: auf,
      schritte: [S('Hauptnenner', 'Welche kleinste Zahl ist ein Vielfaches von allen drei Nennern?', ganzzahl({ praefix: '\\text{kgV}(' + l.join(',') + ')=', loesung: String(hn) }))].concat(l.map(function (n, i) {
        return S(['Ersten', 'Zweiten', 'Dritten'][i] + ' Bruch erweitern', 'Wie heißt der Zähler?', ganzzahl({ praefix: fr(1, n) + '=' + fr('\\square', hn) + '\\quad\\square=', loesung: String(z[i]) })); })),
      ziel: bzahl({ titel: 'Ergebnis', frage: 'Addiere die drei Zähler. Kürze, wenn möglich.', praefix: auf + '=', loesung: brTex(e) }),
      tipps: ['Suche einen Nenner, der zu allen drei Brüchen passt.', 'Rechne ' + z.join(' + ') + ' im Zähler. Der Nenner ist ' + hn + '.'],
      weg: [z.map(function (x) { return fr(x, hn); }).join('+') + '=' + fr(s, hn) + (e.d !== hn ? '=' + brTex(e) : '')] });
  });

  /* ---------- 6.15: Rest am gestreckten Winkel ---------- */
  A.THEMEN['6.15'].arten.push(function (st) {
    var g = ganz(15, 165); if (g === 90) g = 95;
    return aufgabe(st, { text: 'Zwei Winkel ergeben zusammen einen gestreckten Winkel. Einer ist ' + g + '° groß. Wie groß ist der andere?', bild: B.nebenwinkel({ grad: g, ta: g + '°', tb: '?' }),
      schritte: [S('Gestreckter Winkel', 'Wie groß ist ein gestreckter Winkel?', ganzzahl({ loesung: '180', einheit: '°' }))],
      ziel: ganzzahl({ titel: 'Anderer Winkel', frage: 'Rechne 180° minus den bekannten Winkel.', praefix: '180°-' + g + '°=', loesung: String(180 - g), einheit: '°' }),
      tipps: ['Die beiden Winkel liegen an einer geraden Linie. Zusammen sind es 180°.', 'Rechne 180 − ' + g + '.'],
      weg: ['180°-' + g + '°=' + (180 - g) + '°'] });
  });

  /* ---------- 6.23 Winkel mit dem Geodreieck ---------- */
  function winkelWert(spitz) { return spitz ? ganz(2, 7) * 10 + 5 : ganz(10, 16) * 10 + 5; }
  function messen(st, links) {
    var spitz = muenze(), g = winkelWert(spitz);
    return aufgabe(st, { text: 'Miss den blauen Winkel mit dem Geodreieck.', bild: B.geodreieck({ grad: g, links: links }),
      schritte: [S('Anfang finden', 'Ein Schenkel liegt an der langen Kante. Auf welcher Seite steht dort die 0 deiner Skala?', textWahl(['links', 'rechts'], links ? 0 : 1)),
                 S('Winkelart schätzen', 'Ist der Winkel spitz oder stumpf?', textWahl(['spitz (kleiner als 90°)', 'stumpf (größer als 90°)'], spitz ? 0 : 1))],
      ziel: ganzzahl({ titel: 'Winkel ablesen', frage: 'Lies den Winkel ab.', praefix: '\\alpha=', loesung: String(g), einheit: '°', toleranz: 2, andere: [String(180 - g)], andereText: 'Du hast die falsche Skala abgelesen. Der Winkel ist ' + (spitz ? 'spitz, also kleiner' : 'stumpf, also größer') + ' als 90°.' }),
      tipps: ['Nimm die Skala, die an dem Schenkel auf der langen Kante mit 0 beginnt.', 'Der Winkel ist ' + (spitz ? 'spitz. Er ist kleiner' : 'stumpf. Er ist größer') + ' als 90°.'],
      weg: [{ text: 'Von der 0 ' + (links ? 'links' : 'rechts') + ' aus gezählt zeigt der zweite Schenkel auf ' + g + '°.' }] });
  }
  A.thema('6.23', {
    kurz: 'So <b>misst</b> du: 1. Lege die Mitte der langen Kante (die 0 vom Lineal) genau auf den Scheitelpunkt S. 2. Ein Schenkel liegt an der langen Kante. 3. Nimm die Skala, die an diesem Schenkel mit 0 beginnt, und lies am anderen Schenkel ab. So <b>zeichnest</b> du: Zeichne einen Schenkel, lege das Geodreieck genauso an, markiere die Gradzahl mit einem Punkt und verbinde S mit dem Punkt. Überlege immer zuerst: Ist der Winkel spitz oder stumpf?',
    beispiel: { aufgabe: 'Ein Schenkel zeigt auf dem Geodreieck auf 55 und 125. Der Winkel ist spitz. Wie groß ist er?', loesung: 'Ein spitzer Winkel ist kleiner als 90°. Also sind es 55°.' },
    arten: [
      function (st) { return messen(st, false); },
      function (st) { return messen(st, true); },
      function (st) {                          /* zeichnen: Punkt an der richtigen Stelle */
        var g = winkelWert(muenze()), links = muenze(), l = [g, 180 - g], x;
        while (l.length < 4) { x = winkelWert(muenze()); if (l.every(function (y) { return Math.abs(x - y) >= 20; })) l.push(x); }
        l.sort(function (a, b) { return links ? a - b : b - a; });
        return aufgabe(st, { text: 'Du willst einen Winkel von ' + g + '° zeichnen. Der erste Schenkel ist schon da. An welcher Stelle machst du den Punkt für den zweiten Schenkel?', bild: B.geodreieck({ links: links, punkte: l.map(function (w, i) { return { grad: w, name: 'ABCD'[i] }; }) }),
          schritte: [S('Winkelart', 'Ist ein Winkel von ' + g + '° spitz oder stumpf?', textWahl(['spitz (kleiner als 90°)', 'stumpf (größer als 90°)'], g < 90 ? 0 : 1)),
                     S('Anfang finden', 'Auf welcher Seite liegt der erste Schenkel? Dort beginnst du bei 0.', textWahl(['links', 'rechts'], links ? 0 : 1))],
          ziel: wahl({ titel: 'Punkt setzen', frage: 'Wähle den richtigen Punkt.', festeReihenfolge: true, optionen: l.map(function (w, i) { return { html: 'ABCD'[i], ok: w === g }; }) }),
          tipps: ['Beginne bei der 0 am ersten Schenkel und zähle hoch bis ' + g + '.', g < 90 ? 'Der Winkel ist spitz. Der Punkt liegt auf der Seite vom ersten Schenkel.' : 'Der Winkel ist stumpf. Der Punkt liegt auf der anderen Seite.'],
          weg: [{ text: 'Der Punkt ' + 'ABCD'[l.indexOf(g)] + ' liegt bei ' + g + '°. Zeichne den Winkel jetzt auch in dein Heft.' }] });
      },
      function (st) {                          /* Fehler finden */
        var g = winkelWert(muenze()), ok = muenze(0.4), links = muenze(), bild = ok ? g : 180 - g;
        return aufgabe(st, { text: 'Ben sollte einen Winkel von ' + g + '° zeichnen. Das ist sein Bild. Hat er richtig gezeichnet?', bild: B.geodreieck({ grad: bild, links: links, ohne: true }),
          schritte: [S('Aufgabe ansehen', 'Welche Winkelart hat ' + g + '°?', textWahl(['spitz', 'stumpf'], g < 90 ? 0 : 1)), S('Bild ansehen', 'Welche Winkelart hat der Winkel im Bild?', textWahl(['spitz', 'stumpf'], bild < 90 ? 0 : 1))],
          ziel: wahl({ titel: 'Entscheiden', frage: 'Was stimmt?', festeReihenfolge: true, optionen: [{ html: 'Der Winkel kann stimmen. Die Winkelart passt.', ok: ok }, { html: 'Der Winkel ist falsch. Ben hat die falsche Skala benutzt.', ok: !ok }] }),
          tipps: ['Du musst nicht messen. Vergleiche nur mit 90°.', g + '° ist ' + (g < 90 ? 'kleiner' : 'größer') + ' als 90°.'],
          weg: [{ text: g + '° ist ' + (g < 90 ? 'spitz' : 'stumpf') + '. Der Winkel im Bild ist ' + (bild < 90 ? 'spitz' : 'stumpf') + '. ' + (ok ? 'Das passt zusammen.' : 'Ben hat an der falschen Skala abgelesen und ' + bild + '° gezeichnet.') }] });
      }
    ]
  });

  /* ---------- 6.16: Kreise mit dem Zirkel zeichnen ---------- */
  A.THEMEN['6.16'].kurz += ' Am Zirkel stellst du immer den <b>Radius</b> ein. Ist der Durchmesser gegeben, halbierst du ihn zuerst.';
  A.THEMEN['6.16'].arten.push(function (st) {   /* Zirkel einstellen */
    var d = ganz(5, 17), r = d / 2, ausD = muenze(0.7); if (!ausD) { r = ganz(2, 8); d = 2 * r; }
    return aufgabe(st, { text: 'Du willst einen Kreis mit dem ' + (ausD ? 'Durchmesser ' + d : 'Radius ' + r) + ' cm zeichnen. Wie weit öffnest du den Zirkel?',
      schritte: [S('Was stellst du ein?', 'Welche Länge stellst du am Zirkel ein?', textWahl(['den Radius', 'den Durchmesser'], 0)), S('Was ist gegeben?', 'Welche Länge steht in der Aufgabe?', textWahl(['der Radius', 'der Durchmesser'], ausD ? 1 : 0))],
      ziel: dzahl({ titel: 'Zirkel öffnen', frage: 'Wie viele Zentimeter stellst du ein?', loesung: r, einheit: 'cm', andere: [tz(ausD ? d : 2 * r)], andereText: 'Das ist der Durchmesser. Am Zirkel stellst du den Radius ein.' }),
      tipps: ['Von der Zirkelspitze bis zur Mine ist es genau ein Radius.', ausD ? 'Halbiere den Durchmesser: ' + d + ' : 2.' : 'Der Radius steht schon in der Aufgabe.'],
      weg: [{ text: (ausD ? 'r = ' + d + ' cm : 2 = ' + tt(r) + ' cm. ' : '') + 'Stelle den Zirkel auf ' + tt(r) + ' cm ein. Zeichne den Kreis jetzt in dein Heft.' }] });
  }, function (st) {                            /* Kreis auf Karopapier */
    var k = ganz(2, 6);
    return aufgabe(st, { text: 'Du willst diesen Kreis ins Heft übertragen. 2 Kästchen sind 1 cm. Auf wie viele Zentimeter stellst du den Zirkel ein?', bild: B.karoKreis({ r: k }),
      schritte: [S('Kästchen zählen', 'Wie viele Kästchen sind es von M bis zum Kreis?', ganzzahl({ loesung: String(k), einheit: 'Kästchen', andere: [String(2 * k)], andereText: 'Das ist der Durchmesser. Zähle nur von M bis zum Rand.' }))],
      ziel: dzahl({ titel: 'Zirkel öffnen', frage: 'Rechne in Zentimeter um.', loesung: k / 2, einheit: 'cm', andere: [String(k)], andereText: k + ' ist die Anzahl der Kästchen (oder der Durchmesser in cm). Gesucht ist der Radius in cm. 2 Kästchen sind 1 cm.' }),
      tipps: ['Zähle die Kästchen von M waagerecht bis zum Kreis.', '2 Kästchen sind 1 cm. Teile die Anzahl durch 2.'],
      weg: [k + ':2=' + tz(k / 2)] });
  }, function (st) {                            /* Reihenfolge */
    var r = ganz(3, 7), o = [{ html: 'Zirkel auf ' + r + ' cm öffnen, in M einstechen, einmal ganz herumdrehen.', ok: true }, { html: 'Zirkel auf ' + 2 * r + ' cm öffnen, in M einstechen, einmal ganz herumdrehen.' }, { html: 'Zirkel auf ' + r + ' cm öffnen, neben M einstechen, einmal ganz herumdrehen.' }];
    return aufgabe(st, { text: 'Du willst einen Kreis um M mit dem Radius ' + r + ' cm zeichnen. Welche Anleitung ist richtig?',
      schritte: [S('Einstechen', 'Wo stichst du mit der Zirkelspitze ein?', textWahl(['im Mittelpunkt M', 'auf dem Kreisrand'], 0)), S('Öffnen', 'Wie weit öffnest du den Zirkel?', ganzzahl({ loesung: String(r), einheit: 'cm' }))],
      ziel: wahl({ titel: 'Anleitung wählen', frage: 'Wähle die richtige Anleitung.', optionen: o }),
      tipps: ['Die Zirkelspitze steckt immer im Mittelpunkt.', 'Die Öffnung vom Zirkel ist der Radius.'],
      weg: [{ text: o[0].html }] });
  });

  /* ---------- 6.17: Drehsymmetrie ---------- */
  A.THEMEN['6.17'].kurz += ' Eine Figur ist <b>drehsymmetrisch</b>, wenn sie nach einer Drehung um weniger als 360° wieder genauso aussieht. Den kleinsten Drehwinkel berechnest du so: 360° durch die Anzahl der gleichen Teile.';
  A.THEMEN['6.17'].arten.push(function (st) {
    var n = aus([3, 4, 5, 6, 8, 9, 10, 12]), p = [], i;
    for (i = 0; i < 2 * n; i++) { var w = Math.PI / 2 + i * Math.PI / n, R = i % 2 ? (n < 5 ? 1.2 : 1.9) : 3; p.push([R * Math.cos(w), R * Math.sin(w)]); }
    return aufgabe(st, { text: PROFI + 'Der Stern hat lauter gleiche Zacken. Um wie viel Grad musst du ihn mindestens drehen, damit er wieder genauso aussieht?', bild: B.vieleck({ punkte: p, titel: 'Stern mit gleichen Zacken' }),
      schritte: [S('Zacken zählen', 'Wie viele gleiche Zacken hat der Stern?', ganzzahl({ loesung: String(n), einheit: 'Zacken' })), S('Volle Drehung', 'Wie viel Grad hat eine volle Drehung?', ganzzahl({ loesung: '360', einheit: '°' }))],
      ziel: ganzzahl({ titel: 'Drehwinkel', frage: 'Teile die volle Drehung durch die Anzahl der Zacken.', loesung: String(360 / n), einheit: '°' }),
      tipps: ['Nach einer Drehung um eine Zacke sieht der Stern wieder gleich aus.', 'Rechne 360° : ' + n + '.'],
      weg: ['360°:' + n + '=' + 360 / n + '°'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
