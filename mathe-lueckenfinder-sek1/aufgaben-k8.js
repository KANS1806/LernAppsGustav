/* Aufgaben – Klasse 8: 8.3, 8.5 bis 8.10 und Ergänzungen zu 8.1 (Schulinterner Lehrplan Jg. 8 G/E, Westermann Mathematik 8).
   8.1, 8.2 und 8.4 kommen aus aufgaben-grundlagen.js. */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, mische = H.mische, m = H.m, runde = H.runde,
      summe = H.summe, term = H.term, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, rund = U.rund, jaNein = U.jaNein, textWahl = U.textWahl, texte = U.texte;
  function k(x) { return x < 0 ? '(' + tz(x) + ')' : tz(x); }
  function vz(x) { return x < 0 ? '-' + tz(-x) : '+' + tz(x); }

  /* ================= 8.1 Ergänzung: Minus vor der Klammer ================= */
  if (A.THEMEN['8.1']) A.THEMEN['8.1'].arten.push(function (st) {
    var a = ganz(2, 9) * aus([1, -1]), b = ganz(2, 9), c = ohneNull(-9, 9), d = ohneNull(-9, 9);
    var erg = summe([[a - b, 'x'], [d - c, '']]);
    if (a === b) { a = a + 1; erg = summe([[a - b, 'x'], [d - c, '']]); }
    return aufgabe(st, { text: 'Löse die Klammer auf und fasse zusammen.', gegeben: summe([[a, 'x']]) + '-\\left(' + summe([[b, 'x'], [c, '']]) + '\\right)' + vz(d),
      schritte: [S('Klammer auflösen', 'Ein Minus vor der Klammer dreht alle Vorzeichen in der Klammer um. Schreibe ' + m('-\\left(' + summe([[b, 'x'], [c, '']]) + '\\right)') + ' ohne Klammer.',
                   term({ praefix: '', loesung: summe([[-b, 'x'], [-c, '']]), form: ['ohneKlammer'] }))],
      ziel: term({ titel: 'Zusammenfassen', frage: 'Fasse die Teile mit x und die Zahlen zusammen.', loesung: erg, form: ['ohneKlammer', 'zusammengefasst'] }),
      tipps: ['Minus vor der Klammer: Plus wird zu Minus, Minus wird zu Plus.', 'Danach x-Teile und Zahlen getrennt zusammenfassen.'],
      weg: [summe([[a, 'x'], [-b, 'x'], [-c, ''], [d, '']]) + '=' + erg] });
  });

  /* ================= 8.3 Sachaufgaben mit Gleichungen ================= */
  A.thema('8.3', {
    kurz: 'So gehst du vor: 1. Lege fest, wofür x steht. 2. Übersetze den Text in eine Gleichung. 3. Löse die Gleichung. 4. Prüfe am Text und schreibe einen Antwortsatz.',
    beispiel: { aufgabe: 'Das Dreifache einer Zahl, vermehrt um 7, ergibt 25. Wie heißt die Zahl?', loesung: m('3x+7=25') + ', also ' + m('3x=18') + ' und ' + m('x=6') + '.' },
    arten: [
      function (st) {                          /* Zahlenrätsel */
        var a = ganz(2, 9), x = ganz(2, 15), b = ganz(1, 20) * aus([1, -1]), c = a * x + b;
        var wort = { 2: 'Doppelte', 3: 'Dreifache', 4: 'Vierfache', 5: 'Fünffache', 6: 'Sechsfache', 7: 'Siebenfache', 8: 'Achtfache', 9: 'Neunfache' }[a];
        var gl = a + 'x' + vz(b) + '=' + c;
        return aufgabe(st, { text: 'Das ' + wort + ' einer Zahl, ' + (b > 0 ? 'vermehrt um ' + b : 'vermindert um ' + (-b)) + ', ergibt ' + c + '. Wie heißt die Zahl?',
          schritte: [S('Gleichung aufstellen', 'Welche Gleichung passt? x ist die gesuchte Zahl.', wahl({ optionen: [{ tex: gl, ok: true }, { tex: a + '(x' + vz(b) + ')=' + c }, { tex: 'x' + vz(a * (b > 0 ? 1 : -1) * Math.abs(b)) + '=' + c }] })),
                     S('Zahl wegschaffen', 'Rechne auf beiden Seiten ' + (b > 0 ? '− ' + b : '+ ' + (-b)) + '. Was steht dann rechts?', ganzzahl({ praefix: a + 'x=', loesung: String(c - b) }))],
          ziel: ganzzahl({ titel: 'Zahl bestimmen', frage: 'Wie heißt die Zahl?', praefix: 'x=', loesung: String(x) }),
          tipps: ['Das ' + wort + ' einer Zahl ist ' + m(a + 'x') + '.', 'Erst die Zahl wegschaffen, dann durch ' + a + ' teilen.'],
          weg: [gl, a + 'x=' + (c - b), 'x=' + x] });
      },
      function (st) {                          /* Alter */
        var namen = aus([['Tom', 'Lea'], ['Ben', 'Mia'], ['Emil', 'Sara']]), x = ganz(6, 14), d = ganz(2, 9), s = 2 * x + d;
        return aufgabe(st, { text: namen[0] + ' ist ' + d + ' Jahre älter als ' + namen[1] + '. Zusammen sind beide ' + s + ' Jahre alt. Wie alt ist ' + namen[1] + '?',
          schritte: [S('Gleichung aufstellen', namen[1] + ' ist x Jahre alt. Welche Gleichung passt?', wahl({ optionen: [{ tex: 'x+(x+' + d + ')=' + s, ok: true }, { tex: 'x+' + d + '=' + s }, { tex: 'x\\cdot ' + d + '=' + s }] })),
                     S('Zusammenfassen', 'Fasse die linke Seite zusammen: ' + m('2x+' + d + '=' + s) + '. Was ergibt ' + m('2x') + '?', ganzzahl({ praefix: '2x=', loesung: String(s - d) }))],
          ziel: ganzzahl({ titel: 'Alter angeben', frage: 'Wie alt ist ' + namen[1] + '?', praefix: 'x=', loesung: String(x), einheit: 'Jahre' }),
          tipps: [namen[0] + ' ist x + ' + d + ' Jahre alt.', 'Beide Alter zusammen: ' + m('x+(x+' + d + ')') + '.'],
          weg: ['x+(x+' + d + ')=' + s, '2x=' + (s - d), 'x=' + x] });
      },
      function (st) {                          /* Rechteck-Umfang */
        var x = ganz(3, 15), d = ganz(2, 9), U2 = 2 * x + 2 * (x + d);
        return aufgabe(st, { text: 'Ein Rechteck ist ' + d + ' cm länger als breit. Sein Umfang beträgt ' + U2 + ' cm. Wie breit ist es?',
          schritte: [S('Gleichung aufstellen', 'Die Breite ist x. Welche Gleichung passt?', wahl({ optionen: [{ tex: '2x+2(x+' + d + ')=' + U2, ok: true }, { tex: 'x\\cdot(x+' + d + ')=' + U2 }, { tex: 'x+(x+' + d + ')=' + U2 }] })),
                     S('Zusammenfassen', 'Fasse die linke Seite zusammen.', term({ praefix: '2x+2(x+' + d + ')=', loesung: '4x+' + 2 * d, form: ['ohneKlammer', 'zusammengefasst'] }))],
          ziel: ganzzahl({ titel: 'Breite', frage: 'Löse die Gleichung. Wie breit ist das Rechteck?', praefix: 'x=', loesung: String(x), einheit: 'cm' }),
          tipps: ['Umfang = 2 · Länge + 2 · Breite. Die Länge ist x + ' + d + '.', m('4x+' + 2 * d + '=' + U2) + ', also ' + m('4x=' + (U2 - 2 * d)) + '.'],
          weg: ['2x+2(x+' + d + ')=' + U2, '4x+' + 2 * d + '=' + U2, '4x=' + (U2 - 2 * d), 'x=' + x] });
      }
    ]
  });

  /* ================= 8.5 Haus der Vierecke ================= */
  var EIG = { par2: 'Beide Paare gegenüberliegender Seiten sind parallel.', par1: 'Mindestens zwei Seiten sind parallel.', gleich: 'Alle vier Seiten sind gleich lang.',
    recht: 'Alle Winkel sind rechte Winkel.', senk: 'Die Diagonalen stehen senkrecht aufeinander.', halb: 'Die Diagonalen halbieren sich.', nachbar: 'Es gibt zwei Paare gleich langer Nachbarseiten.' };
  var VIERECK = { Quadrat: ['par2', 'par1', 'gleich', 'recht', 'senk', 'halb', 'nachbar'], Rechteck: ['par2', 'par1', 'recht', 'halb'], Raute: ['par2', 'par1', 'gleich', 'senk', 'halb', 'nachbar'],
    Parallelogramm: ['par2', 'par1', 'halb'], Trapez: ['par1'], Drachenviereck: ['senk', 'nachbar'] };
  var VN = Object.keys(VIERECK);
  function jede(x) { return x === 'Raute' ? 'jede Raute' : 'jedes ' + x; }
  function ein(x) { return x === 'Raute' ? 'eine Raute' : 'ein ' + x; }
  var GEN = { Quadrat: 'eines Quadrats', Rechteck: 'eines Rechtecks', Raute: 'einer Raute', Parallelogramm: 'eines Parallelogramms', Trapez: 'eines Trapezes', Drachenviereck: 'eines Drachenvierecks' };
  function hat(x, e) { return VIERECK[x].indexOf(e) >= 0; }
  function istJedes(x, y) { return VIERECK[y].every(function (e) { return hat(x, e); }); }
  A.thema('8.5', {
    kurz: 'Im Haus der Vierecke steht oben das Trapez (mindestens zwei parallele Seiten) und das Drachenviereck. Darunter kommen Parallelogramm, Rechteck und Raute, ganz unten das Quadrat. Jedes Viereck hat alle Eigenschaften der Vierecke darüber: Ein Quadrat ist also auch ein Rechteck, eine Raute, ein Parallelogramm, ein Trapez und ein Drachenviereck.',
    beispiel: { aufgabe: 'Ist jedes Rechteck ein Parallelogramm?', loesung: 'Ja: Beim Rechteck sind beide Paare gegenüberliegender Seiten parallel.' },
    arten: [
      function (st) {                          /* Ist jedes X ein Y? */
        var x = aus(VN), y; do { y = aus(VN); } while (y === x);
        var fehlt = VIERECK[y].filter(function (e) { return !hat(x, e); }), e = fehlt.length ? aus(fehlt) : aus(VIERECK[y]), ja = istJedes(x, y);
        return aufgabe(st, { text: 'Ist ' + jede(x) + ' auch ' + ein(y) + '?',
          schritte: [S('Eigenschaft prüfen', 'Jede' + (y === 'Raute' ? '' : 's') + ' ' + y + ' hat diese Eigenschaft: „' + EIG[e] + '“ Hat auch jedes ' + x + ' diese Eigenschaft?', jaNein(hat(x, e)))],
          ziel: wahl({ titel: 'Entscheiden', frage: 'Ist ' + jede(x) + ' auch ' + ein(y) + '?', festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }),
          tipps: ['Ein Viereck X ist nur dann immer ein Y, wenn X alle Eigenschaften von Y hat.', 'Im Haus der Vierecke: Ja, wenn ' + x + ' unterhalb von ' + y + ' steht und mit ihm verbunden ist.'],
          weg: [{ text: ja ? 'Ja: ' + jede(x).replace('j', 'J') + ' hat alle Eigenschaften ' + GEN[y] + '.' : 'Nein: Nicht ' + jede(x) + ' erfüllt „' + EIG[e] + '“' }] });
      },
      function (st) {                          /* Viereck aus Eigenschaften */
        var x = aus(['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck']), liste = VIERECK[x].filter(function (e) { return e !== 'par1' || x === 'Trapez'; });
        var andere = mische(VN.filter(function (y) { return y !== x; })).slice(0, 3);
        return aufgabe(st, { text: 'Ein Viereck hat genau diese Eigenschaften:<ul>' + liste.map(function (e) { return '<li>' + EIG[e] + '</li>'; }).join('') + '</ul>Wie heißt es genau?',
          schritte: [S('Rechte Winkel?', 'Hat das Viereck nach der Liste rechte Winkel?', jaNein(hat(x, 'recht'))), S('Gleich lange Seiten?', 'Sind nach der Liste alle Seiten gleich lang?', jaNein(hat(x, 'gleich')))],
          ziel: wahl({ titel: 'Viereck benennen', frage: 'Welches Viereck ist es?', optionen: [{ html: x, ok: true }].concat(andere.map(function (y) { return { html: y }; })) }),
          tipps: ['Rechte Winkel und gleich lange Seiten grenzen schon stark ein.', 'Parallele Seiten paarweise: Parallelogramm oder darunter. Nur Nachbarseiten gleich: Drachenviereck.'],
          weg: [{ text: 'Das ist ' + ein(x) + '.' }] });
      },
      function (st) {                          /* Winkel im Parallelogramm */
        var al = ganz(9, 16) * 5, be = 180 - al;
        var bild = B.vieleck({ punkte: [[0, 0], [5, 0], [5 + 3 / Math.tan(al * Math.PI / 180), 3], [3 / Math.tan(al * Math.PI / 180), 3]], ecken: ['A', 'B', 'C', 'D'], seiten: [null, null, null, null] });
        return aufgabe(st, { text: 'Im Parallelogramm ABCD ist der Winkel bei A ' + m('\\alpha=' + al + '°') + '. Berechne die anderen Winkel.', bild: bild,
          schritte: [S('Winkel bei B', 'Nebeneinanderliegende Winkel im Parallelogramm ergänzen sich zu 180°. Wie groß ist ' + m('\\beta') + '?', ganzzahl({ praefix: '\\beta=180°-' + al + '°=', loesung: String(be), einheit: '°' }))],
          ziel: [ganzzahl({ titel: 'Winkel bei C', frage: 'Gegenüberliegende Winkel sind gleich groß. Wie groß ist ' + m('\\gamma') + '?', praefix: '\\gamma=', loesung: String(al), einheit: '°' }),
                 ganzzahl({ titel: 'Winkel bei D', frage: 'Wie groß ist ' + m('\\delta') + '?', praefix: '\\delta=', loesung: String(be), einheit: '°' })],
          tipps: ['Gegenüberliegende Winkel sind gleich groß.', 'Benachbarte Winkel ergeben zusammen 180°.'],
          weg: ['\\beta=\\delta=180°-' + al + '°=' + be + '°', '\\gamma=\\alpha=' + al + '°'] });
      }
    ]
  });

  /* ================= 8.6 Flächeninhalt Dreieck, Parallelogramm, Trapez ================= */
  A.thema('8.6', {
    kurz: 'Parallelogramm: ' + m('A=g\\cdot h') + '. Dreieck: ' + m('A=\\frac{g\\cdot h}{2}') + '. Trapez: ' + m('A=\\frac{a+c}{2}\\cdot h') + ' (a und c sind die parallelen Seiten). Die Höhe h steht immer senkrecht auf der Grundseite.',
    beispiel: { aufgabe: 'Dreieck mit g = 8 cm und h = 5 cm.', loesung: m('A=\\frac{8\\cdot 5}{2}=20') + ' cm².' },
    arten: [
      function (st) {                          /* Dreieck */
        var g = ganz(3, 14), h = ganz(2, 10), t = g * aus([0.3, 0.5, 0.7]), A2 = g * h / 2;
        var bild = B.vieleck({ punkte: [[0, 0], [g, 0], [t, h]], seiten: ['g = ' + g + ' cm', null, null], hilfen: [[t, 0, t, h, 'h = ' + h + ' cm']] });
        return aufgabe(st, { text: 'Berechne den Flächeninhalt des Dreiecks.', bild: bild,
          schritte: [S('Grundseite mal Höhe', 'Berechne ' + m('g\\cdot h') + '.', ganzzahl({ praefix: g + '\\cdot ' + h + '=', loesung: String(g * h) }))],
          ziel: dzahl({ titel: 'Flächeninhalt', frage: 'Teile durch 2.', praefix: 'A=', loesung: A2, einheit: 'cm²' }),
          tipps: ['Ein Dreieck ist ein halbes Parallelogramm.', m('A=\\frac{g\\cdot h}{2}')],
          weg: ['A=\\frac{' + g + '\\cdot ' + h + '}{2}=' + tz(A2) + '\\text{ cm}^2'] });
      },
      function (st) {                          /* Parallelogramm */
        var g = ganz(3, 14), h = ganz(2, 9), s = ganz(1, 4), sei = runde(Math.sqrt(s * s + h * h), 1);
        var bild = B.vieleck({ punkte: [[0, 0], [g, 0], [g + s, h], [s, h]], seiten: ['g = ' + g + ' cm', null, null, 's = ' + tt(sei) + ' cm'], hilfen: [[s, 0, s, h, 'h = ' + h + ' cm']] });
        return aufgabe(st, { text: 'Berechne den Flächeninhalt des Parallelogramms.', bild: bild,
          schritte: [S('Richtige Maße wählen', 'Welche Maße brauchst du?', wahl({ optionen: [{ html: 'g und h', ok: true }, { html: 'g und s' }, { html: 's und h' }] }))],
          ziel: ganzzahl({ titel: 'Flächeninhalt', frage: 'Berechne A.', praefix: 'A=', loesung: String(g * h), einheit: 'cm²' }),
          tipps: ['Die schräge Seite s brauchst du für den Flächeninhalt nicht.', m('A=g\\cdot h')],
          weg: ['A=' + g + '\\cdot ' + h + '=' + g * h + '\\text{ cm}^2'] });
      },
      function (st) {                          /* Trapez */
        var c = ganz(2, 9), a = c + 2 * ganz(1, 4), h = ganz(2, 8), s = (a - c) / 2, A2 = (a + c) / 2 * h;
        var bild = B.vieleck({ punkte: [[0, 0], [a, 0], [s + c, h], [s, h]], seiten: ['a = ' + a + ' cm', null, 'c = ' + c + ' cm', null], hilfen: [[s, 0, s, h, 'h = ' + h + ' cm']] });
        return aufgabe(st, { text: 'Berechne den Flächeninhalt des Trapezes.', bild: bild,
          schritte: [S('Mittellinie', 'Berechne den Mittelwert der parallelen Seiten ' + m('\\frac{a+c}{2}') + '.', dzahl({ praefix: '\\frac{' + a + '+' + c + '}{2}=', loesung: (a + c) / 2, einheit: 'cm' }))],
          ziel: dzahl({ titel: 'Flächeninhalt', frage: 'Multipliziere mit der Höhe.', praefix: 'A=', loesung: A2, einheit: 'cm²' }),
          tipps: ['a und c sind die parallelen Seiten.', m('A=\\frac{a+c}{2}\\cdot h')],
          weg: ['A=\\frac{' + a + '+' + c + '}{2}\\cdot ' + h + '=' + tz((a + c) / 2) + '\\cdot ' + h + '=' + tz(A2) + '\\text{ cm}^2'] });
      }
    ]
  });

  /* ================= 8.7 Zusammengesetzte Figuren ================= */
  A.thema('8.7', {
    kurz: 'Zerlege eine zusammengesetzte Figur in Teilflächen, die du kennst (Rechtecke, Dreiecke, Trapeze), und addiere ihre Flächeninhalte. Oder ergänze sie zu einer großen Figur und ziehe das Fehlende ab. Für den Umfang addierst du alle Randstrecken.',
    beispiel: { aufgabe: 'Ein Rechteck 8 m × 5 m, aus dem ein Rechteck 3 m × 2 m fehlt.', loesung: m('40-6=34') + ' m².' },
    arten: [
      function (st) {                          /* L-Form Fläche */
        var Ag = ganz(7, 14), Bg = ganz(6, 10), a = ganz(3, Ag - 3), b = ganz(3, Bg - 2);
        var bild = B.vieleck({ punkte: [[0, 0], [Ag, 0], [Ag, Bg - b], [Ag - a, Bg - b], [Ag - a, Bg], [0, Bg]], seiten: [Ag + ' m', (Bg - b) + ' m', a + ' m', b + ' m', (Ag - a) + ' m', Bg + ' m'], rechte: [0, 1, 5] });
        return aufgabe(st, { text: 'Berechne den Flächeninhalt der Figur. Ergänze sie dazu zu einem großen Rechteck.', bild: bild,
          schritte: [S('Großes Rechteck', 'Flächeninhalt des ergänzten Rechtecks ' + Ag + ' m × ' + Bg + ' m:', ganzzahl({ praefix: Ag + '\\cdot ' + Bg + '=', loesung: String(Ag * Bg), einheit: 'm²' })),
                     S('Fehlendes Stück', 'Flächeninhalt des fehlenden Rechtecks:', ganzzahl({ praefix: a + '\\cdot ' + b + '=', loesung: String(a * b), einheit: 'm²' }))],
          ziel: ganzzahl({ titel: 'Flächeninhalt der Figur', frage: 'Ziehe das fehlende Stück ab.', praefix: 'A=', loesung: String(Ag * Bg - a * b), einheit: 'm²' }),
          tipps: ['Groß minus fehlendes Stück.', 'Du kannst die Figur auch in zwei Rechtecke zerlegen.'],
          weg: ['A=' + Ag + '\\cdot ' + Bg + '-' + a + '\\cdot ' + b + '=' + (Ag * Bg - a * b) + '\\text{ m}^2'] });
      },
      function (st) {                          /* Haus: Rechteck + Dreieck */
        var w = 2 * ganz(2, 6), h1 = ganz(3, 8), h2 = ganz(2, 5), R = w * h1, D = w * h2 / 2;
        var bild = B.vieleck({ punkte: [[0, 0], [w, 0], [w, h1], [w / 2, h1 + h2], [0, h1]], seiten: [w + ' m', h1 + ' m', null, null, null], hilfen: [[w / 2, h1, w / 2, h1 + h2, h2 + ' m']], rechte: [0, 1] });
        return aufgabe(st, { text: 'Die Giebelwand eines Hauses besteht aus einem Rechteck und einem Dreieck. Berechne ihren Flächeninhalt.', bild: bild,
          schritte: [S('Rechteck', 'Flächeninhalt des Rechtecks:', ganzzahl({ praefix: w + '\\cdot ' + h1 + '=', loesung: String(R), einheit: 'm²' })),
                     S('Dreieck', 'Flächeninhalt des Dreiecks (Grundseite ' + w + ' m, Höhe ' + h2 + ' m):', ganzzahl({ praefix: '\\frac{' + w + '\\cdot ' + h2 + '}{2}=', loesung: String(D), einheit: 'm²' }))],
          ziel: ganzzahl({ titel: 'Gesamtfläche', frage: 'Addiere die Teilflächen.', praefix: 'A=', loesung: String(R + D), einheit: 'm²' }),
          tipps: ['Zerlege in Rechteck und Dreieck.', 'Dreieck: Grundseite mal Höhe durch 2.'],
          weg: ['A=' + w + '\\cdot ' + h1 + '+\\frac{' + w + '\\cdot ' + h2 + '}{2}=' + R + '+' + D + '=' + (R + D) + '\\text{ m}^2'] });
      },
      function (st) {                          /* L-Form Umfang */
        var Ag = ganz(7, 14), Bg = ganz(6, 10), a = ganz(3, Ag - 3), b = ganz(3, Bg - 2);
        var bild = B.vieleck({ punkte: [[0, 0], [Ag, 0], [Ag, Bg - b], [Ag - a, Bg - b], [Ag - a, Bg], [0, Bg]], seiten: [Ag + ' m', (Bg - b) + ' m', a + ' m', b + ' m', '?', '?'], rechte: [0, 1, 5] });
        return aufgabe(st, { text: 'Berechne den Umfang der Figur. Zwei Seitenlängen fehlen.', bild: bild,
          schritte: [S('Obere Seite', 'Wie lang ist die obere waagerechte Seite?', ganzzahl({ praefix: Ag + '-' + a + '=', loesung: String(Ag - a), einheit: 'm' })),
                     S('Linke Seite', 'Wie lang ist die linke Seite?', ganzzahl({ praefix: (Bg - b) + '+' + b + '=', loesung: String(Bg), einheit: 'm' }))],
          ziel: ganzzahl({ titel: 'Umfang', frage: 'Addiere alle sechs Seiten.', praefix: 'u=', loesung: String(2 * (Ag + Bg)), einheit: 'm' }),
          tipps: ['Gegenüberliegende Randstücke ergeben zusammen gleich lange Strecken.', 'Der Umfang ist hier so groß wie beim ergänzten Rechteck: ' + m('2\\cdot(' + Ag + '+' + Bg + ')') + '.'],
          weg: ['u=' + Ag + '+' + (Bg - b) + '+' + a + '+' + b + '+' + (Ag - a) + '+' + Bg + '=' + 2 * (Ag + Bg) + '\\text{ m}'] });
      }
    ]
  });

  /* ================= 8.8 Prismen ================= */
  var TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
  A.thema('8.8', {
    kurz: 'Ein Prisma hat zwei gleiche, parallele Grundflächen G und rechteckige Seitenflächen (den Mantel). Volumen: ' + m('V=G\\cdot h') + '. Oberfläche: ' + m('O=2\\cdot G+M') + ', dabei ist der Mantel ' + m('M=u\\cdot h') + ' (Umfang der Grundfläche mal Körperhöhe).',
    beispiel: { aufgabe: 'Dreiecksprisma: Grundfläche mit g = 6 cm, h_g = 4 cm, Körperhöhe 10 cm.', loesung: m('G=12') + ' cm², ' + m('V=12\\cdot 10=120') + ' cm³.' },
    arten: [
      function (st) {                          /* Volumen Dreiecksprisma */
        var g = ganz(3, 12), hg = 2 * ganz(1, 5), h = ganz(4, 20), G = g * hg / 2;
        return aufgabe(st, { text: 'Ein Prisma hat ein Dreieck als Grundfläche (Grundseite ' + g + ' cm, Höhe des Dreiecks ' + hg + ' cm). Das Prisma ist ' + h + ' cm hoch. Berechne sein Volumen.',
          schritte: [S('Grundfläche', 'Berechne den Flächeninhalt des Dreiecks.', ganzzahl({ praefix: 'G=\\frac{' + g + '\\cdot ' + hg + '}{2}=', loesung: String(G), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Volumen', frage: 'Grundfläche mal Körperhöhe.', praefix: 'V=', loesung: String(G * h), einheit: 'cm³' }),
          tipps: ['Zuerst die Grundfläche G.', m('V=G\\cdot h')],
          weg: ['G=\\frac{' + g + '\\cdot ' + hg + '}{2}=' + G + '\\text{ cm}^2', 'V=' + G + '\\cdot ' + h + '=' + G * h + '\\text{ cm}^3'] });
      },
      function (st) {                          /* Oberfläche Dreiecksprisma (rechtwinklig) */
        var t = aus(TRIPEL), h = ganz(3, 15), G = t[0] * t[1] / 2, u = t[0] + t[1] + t[2];
        return aufgabe(st, { text: 'Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Seiten ' + t[0] + ' cm, ' + t[1] + ' cm und ' + t[2] + ' cm (die beiden kürzeren Seiten bilden den rechten Winkel). Das Prisma ist ' + h + ' cm hoch. Berechne die Oberfläche.',
          schritte: [S('Grundfläche', 'Flächeninhalt des Dreiecks:', ganzzahl({ praefix: 'G=\\frac{' + t[0] + '\\cdot ' + t[1] + '}{2}=', loesung: String(G), einheit: 'cm²' })),
                     S('Mantel', 'Umfang des Dreiecks mal Körperhöhe:', ganzzahl({ praefix: 'M=' + u + '\\cdot ' + h + '=', loesung: String(u * h), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Oberfläche', frage: 'Berechne ' + m('O=2\\cdot G+M') + '.', praefix: 'O=', loesung: String(2 * G + u * h), einheit: 'cm²' }),
          tipps: ['Im rechtwinkligen Dreieck sind die kurzen Seiten Grundseite und Höhe.', 'Zwei Grundflächen plus Mantel.'],
          weg: ['O=2\\cdot ' + G + '+' + u + '\\cdot ' + h + '=' + (2 * G + u * h) + '\\text{ cm}^2'] });
      },
      function (st) {                          /* Höhe aus Volumen */
        var G = ganz(4, 30), h = ganz(3, 15), V = G * h;
        return aufgabe(st, { text: 'Ein Prisma hat die Grundfläche ' + G + ' cm² und das Volumen ' + V + ' cm³. Wie hoch ist es?',
          schritte: [S('Formel umstellen', 'Wie berechnest du h aus ' + m('V=G\\cdot h') + '?', wahl({ optionen: [{ tex: 'h=V:G', ok: true }, { tex: 'h=V\\cdot G' }, { tex: 'h=G:V' }] }))],
          ziel: ganzzahl({ titel: 'Höhe', frage: 'Berechne h.', praefix: 'h=' + V + ':' + G + '=', loesung: String(h), einheit: 'cm' }),
          tipps: ['Umkehraufgabe: Teile das Volumen durch die Grundfläche.', m(V + ':' + G)],
          weg: ['h=' + V + ':' + G + '=' + h + '\\text{ cm}'] });
      }
    ]
  });

  /* ================= 8.9 Quartile und Boxplot ================= */
  function median(l) { var n = l.length; return n % 2 ? l[(n - 1) / 2] : (l[n / 2 - 1] + l[n / 2]) / 2; }
  A.thema('8.9', {
    kurz: 'Ordne die Daten der Größe nach. Der Median teilt sie in zwei Hälften. Das untere Quartil ist der Median der unteren Hälfte, das obere Quartil der Median der oberen Hälfte. Der Boxplot zeigt Minimum, unteres Quartil, Median, oberes Quartil und Maximum. In der Box liegt etwa die Hälfte der Daten.',
    beispiel: { aufgabe: '2, 3, 5, 6, 8, 9, 12', loesung: 'Median 6, unteres Quartil 3, oberes Quartil 9.' },
    arten: [
      function (st) {                          /* Quartile aus Liste (11 Werte) */
        var l = []; for (var i = 0; i < 11; i++) l.push(ganz(1, 40)); l.sort(function (a, b) { return a - b; });
        var med = l[5], q1 = l[2], q3 = l[8], roh = mische(l.slice());
        return aufgabe(st, { text: 'Bei einem Sprungwettbewerb wurden diese Weiten in dm gemessen: ' + roh.join(', ') + '. Bestimme Median und Quartile.',
          schritte: [S('Median', 'Ordne die Werte. Welcher Wert steht genau in der Mitte (6. von 11 Werten)?', ganzzahl({ loesung: String(med) })),
                     S('Unteres Quartil', 'Median der 5 Werte unterhalb des Medians:', ganzzahl({ loesung: String(q1) }))],
          ziel: ganzzahl({ titel: 'Oberes Quartil', frage: 'Median der 5 Werte oberhalb des Medians:', loesung: String(q3) }),
          tipps: ['Geordnet: ' + l.join(', ') + '.', 'Die obere Hälfte sind der 7. bis 11. Wert.'],
          weg: [{ text: 'Geordnet: ' + l.join(', ') + '. Median ' + med + ', unteres Quartil ' + q1 + ', oberes Quartil ' + q3 + '.' }] });
      },
      function (st) {                          /* Boxplot ablesen */
        var w = [ganz(0, 4)]; for (var i = 0; i < 4; i++) w.push(w[i] + ganz(2, 8));
        var bild = B.boxplot({ min: w[0], q1: w[1], med: w[2], q3: w[3], max: w[4], von: 0, bis: Math.ceil((w[4] + 2) / 5) * 5, schritt: 5, fein: 1 });
        return aufgabe(st, { text: 'Der Boxplot zeigt die Zeit in Minuten, die Schülerinnen und Schüler für den Schulweg brauchen. Lies ab.', bild: bild,
          schritte: [S('Median', 'Wo liegt der Strich in der Box?', ganzzahl({ loesung: String(w[2]), einheit: 'min' })),
                     S('Quartile', 'Wo liegt das obere Quartil (rechter Rand der Box)?', ganzzahl({ loesung: String(w[3]), einheit: 'min' }))],
          ziel: ganzzahl({ titel: 'Quartilsabstand', frage: 'Wie breit ist die Box (oberes minus unteres Quartil)?', loesung: String(w[3] - w[1]), einheit: 'min' }),
          tipps: ['Ein Teilstrich ist 1 Minute.', 'Linker Boxrand: unteres Quartil, rechter Rand: oberes Quartil.'],
          weg: [{ text: 'Median ' + w[2] + ' min, Quartile ' + w[1] + ' und ' + w[3] + ' min, Quartilsabstand ' + (w[3] - w[1]) + ' min.' }] });
      },
      function (st) {                          /* Spannweite & Anteile */
        var w = [ganz(10, 20)]; for (var i = 0; i < 4; i++) w.push(w[i] + ganz(2, 9));
        var frage = aus([[w[2], w[4], '50'], [w[0], w[1], '25'], [w[1], w[3], '50'], [w[1], w[4], '75']]);
        var bild = B.boxplot({ min: w[0], q1: w[1], med: w[2], q3: w[3], max: w[4], von: Math.floor((w[0] - 2) / 5) * 5, bis: Math.ceil((w[4] + 2) / 5) * 5, schritt: 5, fein: 1 });
        return aufgabe(st, { text: 'Der Boxplot zeigt die Punktzahlen bei einem Test.', bild: bild,
          schritte: [S('Spannweite', 'Wie groß ist die Spannweite (Maximum minus Minimum)?', ganzzahl({ praefix: w[4] + '-' + w[0] + '=', loesung: String(w[4] - w[0]), einheit: 'Punkte' }))],
          ziel: wahl({ titel: 'Anteil', frage: 'Etwa wie viel Prozent der Ergebnisse liegen zwischen ' + frage[0] + ' und ' + frage[1] + ' Punkten?', festeReihenfolge: true, optionen: ['25', '50', '75', '100'].map(function (p) { return { html: 'etwa ' + p + ' %', ok: p === frage[2] }; }) }),
          tipps: ['Zwischen zwei benachbarten Markierungen (Minimum, Quartil, Median, Quartil, Maximum) liegt jeweils etwa ein Viertel der Daten.', 'Zähle die Viertel zwischen den beiden Werten.'],
          weg: [{ text: 'Spannweite ' + (w[4] - w[0]) + ' Punkte. Zwischen ' + frage[0] + ' und ' + frage[1] + ' liegen etwa ' + frage[2] + ' %.' }] });
      }
    ]
  });

  /* ================= 8.10 Prozentuale Veränderungen ================= */
  A.thema('8.10', {
    kurz: 'Eine Zunahme um p % bedeutet: neuer Wert = alter Wert · ' + m('\\left(1+\\frac{p}{100}\\right)') + '. Eine Abnahme um p %: mal ' + m('\\left(1-\\frac{p}{100}\\right)') + '. Diese Zahl heißt Wachstumsfaktor q, zum Beispiel 1,15 für +15 % oder 0,8 für −20 %. Bei mehreren Veränderungen multiplizierst du die Faktoren.',
    beispiel: { aufgabe: '80 € werden um 15 % teurer.', loesung: m('80\\cdot 1{,}15=92') + ' €.' },
    arten: [
      function (st) {                          /* Faktor und neuer Wert */
        var auf = muenzeB(), p = ganz(1, 9) * 5, G = ganz(4, 40) * 10, q = auf ? 1 + p / 100 : 1 - p / 100, W = runde(G * q, 2);
        return aufgabe(st, { text: 'Ein Preis von ' + G + ' € ' + (auf ? 'steigt' : 'sinkt') + ' um ' + p + ' %. Wie hoch ist der neue Preis?',
          schritte: [S('Wachstumsfaktor', 'Mit welchem Faktor q multiplizierst du?', dzahl({ praefix: 'q=', loesung: runde(q, 2) }))],
          ziel: dzahl({ titel: 'Neuer Preis', frage: 'Multipliziere mit q.', praefix: G + '\\cdot ' + tz(runde(q, 2)) + '=', loesung: W, einheit: '€' }),
          tipps: [auf ? '100 % + ' + p + ' % = ' + (100 + p) + ' %.' : '100 % − ' + p + ' % = ' + (100 - p) + ' %.', 'Prozent in Dezimalzahl: durch 100.'],
          weg: [G + '\\cdot ' + tz(runde(q, 2)) + '=' + tz(W)] });
      },
      function (st) {                          /* um wie viel Prozent? */
        var G = ganz(2, 20) * 20, p = ganz(1, 12) * 5 * aus([1, -1]), W = G * (1 + p / 100);
        if (W !== Math.round(W)) { G = 100; W = 100 + p; }
        return aufgabe(st, { text: 'Eine Stadt hatte ' + G + ' Bäume. Jetzt sind es ' + W + '. Um wie viel Prozent hat sich die Zahl der Bäume ' + (p > 0 ? 'erhöht' : 'verringert') + '?',
          schritte: [S('Veränderung', 'Um wie viele Bäume hat sich die Zahl verändert?', ganzzahl({ praefix: W > G ? W + '-' + G + '=' : G + '-' + W + '=', loesung: String(Math.abs(W - G)) }))],
          ziel: ganzzahl({ titel: 'Prozentsatz', frage: 'Welcher Anteil vom alten Wert ist das?', praefix: '\\frac{' + Math.abs(W - G) + '}{' + G + '}=', loesung: String(Math.abs(p)), einheit: '%' }),
          tipps: ['Grundwert ist immer der alte Wert.', 'Veränderung durch alten Wert, dann mal 100.'],
          weg: ['\\frac{' + Math.abs(W - G) + '}{' + G + '}=' + tz(Math.abs(p) / 100) + '=' + Math.abs(p) + '\\,\\%'] });
      },
      function (st) {                          /* zwei Veränderungen */
        var p1 = ganz(1, 6) * 5, p2 = ganz(1, 6) * 5, G = ganz(5, 30) * 10, q1 = 1 + p1 / 100, q2 = 1 - p2 / 100, W = runde(G * q1 * q2, 2);
        return aufgabe(st, { text: 'Ein Fahrrad kostet ' + G + ' €. Der Preis wird erst um ' + p1 + ' % erhöht und später um ' + p2 + ' % gesenkt. Was kostet es danach?',
          schritte: [S('Erste Veränderung', 'Preis nach der Erhöhung:', dzahl({ praefix: G + '\\cdot ' + tz(q1) + '=', loesung: runde(G * q1, 2), einheit: '€' })),
                     S('Zweiter Faktor', 'Mit welchem Faktor rechnest du bei der Senkung?', dzahl({ praefix: 'q=', loesung: q2 }))],
          ziel: rund({ titel: 'Endpreis', frage: 'Berechne den Endpreis. Runde auf Cent.', loesung: W, einheit: '€' }, 2),
          tipps: ['Die zweite Veränderung bezieht sich auf den neuen Preis.', 'Endpreis = ' + G + ' · ' + tt(q1) + ' · ' + tt(q2) + '.'],
          weg: [G + '\\cdot ' + tz(q1) + '\\cdot ' + tz(q2) + '\\approx ' + tz(W, 2)] });
      }
    ]
  });
  function muenzeB() { return Math.random() < 0.5; }

  /* ================= Ergänzung 22.12.2026 (Lehrplan Jg. 8): Lösungsmengen linearer Gleichungen ================= */
  A.THEMEN['8.2'].kurz += ' Fällt beim Umformen das x ganz weg, gibt es zwei Sonderfälle: Bleibt eine wahre Aussage (z. B. 4 = 4), ist <b>jede Zahl eine Lösung</b>, L = ℚ. Bleibt eine falsche Aussage (z. B. 4 = 7), gibt es <b>keine Lösung</b>, L = { }.';
  A.THEMEN['8.2'].arten.push(function (st) {    /* Lösungsmenge: eine, keine, unendlich viele */
    var fall = H.ganz(0, 2), a = H.ganz(2, 6), b = H.ohneNull(-6, 6), c = H.ganz(2, 4), li, re, ar = a, rest;
    li = H.summe([[a * c, 'x'], [b * c, '']]);
    if (fall === 0) { re = c + '\\cdot(' + H.summe([[a, 'x'], [b, '']]) + ')'; rest = 0; }
    else if (fall === 1) { var d; do { d = b + H.ohneNull(-3, 3); } while (d === 0); re = c + '\\cdot(' + H.summe([[a, 'x'], [d, '']]) + ')'; rest = c * (d - b); }
    else { ar = a + H.ohneNull(-1, 1); re = c + '\\cdot(' + H.summe([[ar, 'x'], [b, '']]) + ')'; }
    var opt = ['genau eine Lösung', 'keine Lösung, L = { }', 'unendlich viele Lösungen, L = ℚ'], richtig = [2, 1, 0][fall];
    return aufgabe(st, { text: 'Wie viele Lösungen hat die Gleichung? Löse dazu die Klammer auf und bringe alle x auf eine Seite.', gegeben: li + '=' + re,
      schritte: [S('Klammer auflösen', 'Löse die Klammer rechts auf.', H.term({ praefix: re + '=', loesung: H.summe([[ar * c, 'x'], [(fall === 1 ? b * c + rest : b * c), '']]), form: ['ausmultipliziert'] })),
                 S('x-Anteil', 'Subtrahiere auf beiden Seiten ' + (ar * c) + 'x. Wie viele x bleiben links übrig?', ganzzahl({ praefix: '\\text{Anzahl der x: }', loesung: String(a * c - ar * c) }))],
      ziel: textWahl(opt, richtig),
      tipps: ['Fällt das x weg, schau, ob die übrige Aussage wahr oder falsch ist.', 'Bleibt x übrig, kannst du ganz normal nach x auflösen.'],
      weg: [li + '=' + H.summe([[ar * c, 'x'], [(fall === 1 ? b * c + rest : b * c), '']]), { text: opt[richtig] + '.' }] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
