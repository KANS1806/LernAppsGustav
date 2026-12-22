/* Aufgaben – Grundlagen Sek I: G1 bis G10
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe). */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, ggt = H.ggt, kgv = H.kgv, Br = H.Br, brTex = H.brTex,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, hoch = H.hoch, summe = H.summe, poly = H.poly, linTex = H.linTex, m = H.m,
      punkt = H.punkt, term = H.term, zahl = H.zahl, gerundet = H.gerundet, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik,
      loesungen = H.loesungen, linf = H.linf, faktor = H.faktor;
  function klammer(t) { return '\\left(' + t + '\\right)'; }
  function ganzzahl(o) { o.bausteine = o.bausteine || []; return zahl(o); }
  function jaNein(ja) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }); }

  /* ================= G1 Terme umformen ================= */
  A.thema('G1', {
    kurz: 'Beim Umformen bleibt der Wert eines Terms gleich, nur die Schreibweise ändert sich. Du fasst gleichartige Teile zusammen, löst Klammern auf (ausmultiplizieren) oder ziehst einen gemeinsamen Faktor vor eine Klammer (ausklammern).',
    beispiel: { aufgabe: 'Multipliziere aus: ' + m('3(2x-5)'), loesung: m('3\\cdot 2x-3\\cdot 5=6x-15') },
    arten: [
      function (st) {                          /* zusammenfassen */
        var a = ohneNull(-9, 9), b = ohneNull(-9, 9), c, d, quad = muenze(0.35);
        do { c = ohneNull(-9, 9); } while (a + c === 0);
        do { d = ohneNull(-9, 9); } while (b + d === 0);
        var v1 = quad ? 'x^2' : 'x', v2 = quad ? 'x' : '', erg = summe([[a + c, v1], [b + d, v2]]);
        return aufgabe(st, { text: 'Fasse so weit wie möglich zusammen.', gegeben: summe([[a, v1], [b, v2], [c, v1], [d, v2]]),
          schritte: [
            S('Teile mit ' + (quad ? 'x²' : 'x') + ' zusammenfassen', 'Rechne nur mit den Teilen, die ' + m(v1) + ' enthalten.', term({ praefix: summe([[a, v1], [c, v1]]) + '=', loesung: summe([[a + c, v1]]), form: ['zusammengefasst'] })),
            quad ? S('Teile mit x zusammenfassen', 'Rechne jetzt nur mit den Teilen, die ' + m('x') + ' enthalten.', term({ praefix: summe([[b, 'x'], [d, 'x']]) + '=', loesung: summe([[b + d, 'x']]), form: ['zusammengefasst'] }))
                 : S('Zahlen zusammenfassen', 'Rechne jetzt nur mit den Zahlen ohne ' + m('x') + '.', ganzzahl({ praefix: summe([[b, ''], [d, '']]) + '=', loesung: String(b + d) }))
          ],
          ziel: term({ titel: 'Beide Ergebnisse als einen Term aufschreiben', frage: 'Setze deine beiden Ergebnisse zu einem Term zusammen.', loesung: erg, form: ['zusammengefasst'] }),
          tipps: ['Nur gleichartige Teile dürfen zusammengefasst werden. Sortiere zuerst.', 'Rechne ' + m(summe([[a, v1], [c, v1]])) + ' und ' + m(summe([[b, v2], [d, v2]])) + ' getrennt aus.'],
          weg: [summe([[a, v1], [c, v1], [b, v2], [d, v2]]), '=' + erg] });
      },
      function (st) {                          /* Faktor mal Klammer */
        var k = aus([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), a = ganz(2, 5), b = ohneNull(-9, 9);
        return aufgabe(st, { text: 'Multipliziere aus.', gegeben: k + klammer(poly([a, b])),
          schritte: [
            S('Faktor mal ersten Summanden', 'Multipliziere ' + m(String(k)) + ' mit dem ersten Summanden in der Klammer.', term({ praefix: k + '\\cdot ' + summe([[a, 'x']]) + '=', loesung: summe([[k * a, 'x']]), form: ['vereinfacht'] })),
            S('Faktor mal zweiten Summanden', 'Multipliziere ' + m(String(k)) + ' mit dem zweiten Summanden. Achte auf das Vorzeichen.', ganzzahl({ praefix: k + '\\cdot ' + kl(b) + '=', loesung: String(k * b) }))
          ],
          ziel: term({ titel: 'Beide Produkte als Summe aufschreiben', frage: 'Schreibe das Ergebnis ohne Klammer auf.', loesung: poly([k * a, k * b]), form: ['ausmultipliziert', 'zusammengefasst'] }),
          tipps: ['Multipliziere den Faktor vor der Klammer mit jedem Summanden in der Klammer.', 'Achte auf die Vorzeichen: Minus mal Minus ergibt Plus.'],
          weg: [k + '\\cdot ' + summe([[a, 'x']]) + '+' + kl(k) + '\\cdot ' + kl(b), '=' + poly([k * a, k * b])] });
      },
      function (st) {                          /* Klammer mal Klammer */
        var p = ganz(1, 3), q = ohneNull(-6, 6), r = ganz(1, 3), s = ohneNull(-6, 6);
        return aufgabe(st, { text: 'Multipliziere aus und fasse zusammen.', gegeben: klammer(poly([p, q])) + klammer(poly([r, s])),
          schritte: [
            S('Ersten Summanden mal zweite Klammer', 'Multipliziere ' + m(summe([[p, 'x']])) + ' mit beiden Summanden der zweiten Klammer.', term({ praefix: summe([[p, 'x']]) + '\\cdot ' + klammer(poly([r, s])) + '=', loesung: summe([[p * r, 'x^2'], [p * s, 'x']]), form: ['ausmultipliziert'] })),
            S('Zweiten Summanden mal zweite Klammer', 'Multipliziere ' + m(String(q)) + ' mit beiden Summanden der zweiten Klammer.', term({ praefix: kl(q) + '\\cdot ' + klammer(poly([r, s])) + '=', loesung: summe([[q * r, 'x'], [q * s, '']]), form: ['ausmultipliziert'] }))
          ],
          ziel: term({ titel: 'Alles addieren und zusammenfassen', frage: 'Addiere beide Ergebnisse und fasse die Teile mit ' + m('x') + ' zusammen.', loesung: poly([p * r, p * s + q * r, q * s]), form: ['ausmultipliziert', 'zusammengefasst'] }),
          tipps: ['Multipliziere jeden Summanden der ersten Klammer mit jedem Summanden der zweiten Klammer.', 'Du erhältst vier Produkte. Fasse danach die beiden Teile mit ' + m('x') + ' zusammen.'],
          weg: [summe([[p * r, 'x^2'], [p * s, 'x'], [q * r, 'x'], [q * s, '']]), '=' + poly([p * r, p * s + q * r, q * s])] });
      },
      function (st) {                          /* ausklammern */
        var k = ganz(2, 6), a, b, mitX = muenze(0.6);
        do { a = ganz(1, 4); b = ohneNull(-7, 7); } while (ggt(a, b) !== 1);
        var f = k + (mitX ? 'x' : ''), geg = mitX ? poly([k * a, k * b, 0]) : poly([k * a, k * b]), erg = f + klammer(poly([a, b]));
        return aufgabe(st, { text: 'Klammere so weit wie möglich aus.', gegeben: geg,
          schritte: [
            S('Größten gemeinsamen Teiler der Zahlen finden', 'Welches ist die größte Zahl, durch die ' + (k * a) + ' und ' + Math.abs(k * b) + ' beide teilbar sind?', ganzzahl({ praefix: '', loesung: String(k) })),
            S('Prüfen, ob x in jedem Summanden steckt', 'Enthält jeder Summand mindestens ein ' + m('x') + '? Nur dann kannst du auch ' + m('x') + ' ausklammern.', jaNein(mitX)),
            S('Inhalt der Klammer bestimmen', 'Du klammerst ' + m(f) + ' aus. Teile jeden Summanden durch ' + m(f) + '. Was bleibt in der Klammer?', term({ praefix: '', loesung: poly([a, b]) }))
          ],
          ziel: term({ titel: 'Als Produkt aufschreiben', frage: 'Schreibe den Faktor vor die Klammer.', loesung: erg, form: ['ausgeklammert'], faktor: f }),
          tipps: ['Suche den größten gemeinsamen Teiler der Zahlen ' + (k * a) + ' und ' + Math.abs(k * b) + '.', mitX ? 'In beiden Summanden steckt außerdem ein ' + m('x') + '. Auch das kannst du ausklammern.' : 'Teile beide Summanden durch diesen Teiler. Das Ergebnis steht in der Klammer.'],
          weg: [f + '\\cdot ' + summe([[a, 'x']]) + '+' + f + '\\cdot ' + kl(b), '=' + erg] });
      }
    ]
  });

  /* ================= G2 Binomische Formeln ================= */
  var FORMELN = ['(a+b)^2=a^2+2ab+b^2', '(a-b)^2=a^2-2ab+b^2', '(a+b)(a-b)=a^2-b^2'];
  function formelWahl(nr) { return wahl({ festeReihenfolge: true, optionen: FORMELN.map(function (f, i) { return { tex: f, ok: i === nr }; }) }); }
  A.thema('G2', {
    kurz: 'Mit den binomischen Formeln löst du Klammern wie ' + m('(a+b)^2') + ' schnell auf: ' + m('(a+b)^2=a^2+2ab+b^2') + ', ' + m('(a-b)^2=a^2-2ab+b^2') + ' und ' + m('(a+b)(a-b)=a^2-b^2') + '. Rückwärts gelesen machst du aus einer Summe ein Produkt.',
    beispiel: { aufgabe: 'Löse die Klammer auf: ' + m('(x+4)^2'), loesung: m('x^2+2\\cdot x\\cdot 4+4^2=x^2+8x+16') },
    arten: [
      function (st) {                          /* (bx ± a)² */
        var b = muenze(0.6) ? 1 : ganz(2, 4), a = ganz(1, 9), s = aus([1, -1]), bx = summe([[b, 'x']]), erg = poly([b * b, 2 * s * a * b, a * a]);
        return aufgabe(st, { text: 'Löse die Klammer mit einer binomischen Formel auf.', gegeben: klammer(poly([b, s * a])) + '^2',
          schritte: [
            S('Passende Formel wählen', 'Welche binomische Formel passt zu diesem Term?', formelWahl(s > 0 ? 0 : 1)),
            b === 1 ? null : S('Erstes Quadrat berechnen', 'Hier ist ' + m('a=' + bx) + '. Berechne ' + m('a^2') + '.', term({ praefix: klammer(bx) + '^2=', loesung: summe([[b * b, 'x^2']]), form: ['ohneKlammer', 'vereinfacht'] })),
            S('Mittleres Glied berechnen', 'Hier ist ' + m('b=' + a) + '. Berechne ' + m('2ab') + ' ohne Vorzeichen.', term({ praefix: '2\\cdot ' + bx + '\\cdot ' + a + '=', loesung: summe([[2 * a * b, 'x']]), form: ['vereinfacht'] })),
            S('Zweites Quadrat berechnen', 'Berechne ' + m('b^2') + '.', ganzzahl({ praefix: a + '^2=', loesung: String(a * a) }))
          ],
          ziel: term({ titel: 'Die drei Teile nach der Formel zusammensetzen', frage: 'Setze die drei Teile zusammen. Achte auf das Vorzeichen des mittleren Glieds.', loesung: erg, form: ['ausmultipliziert', 'zusammengefasst'] }),
          tipps: [(s > 0 ? 'Erste' : 'Zweite') + ' binomische Formel: ' + m(FORMELN[s > 0 ? 0 : 1]) + '.', 'Hier ist ' + m('a=' + bx) + ' und ' + m('b=' + a) + '. Vergiss das mittlere Glied ' + m('2ab') + ' nicht.'],
          weg: [(b === 1 ? 'x' : klammer(bx)) + '^2' + (s > 0 ? '+' : '-') + '2\\cdot ' + bx + '\\cdot ' + a + '+' + a + '^2', '=' + erg] });
      },
      function (st) {                          /* (bx+a)(bx−a) */
        var b = ganz(1, 4), a = ganz(1, 8), bx = summe([[b, 'x']]), erg = poly([b * b, 0, -a * a]);
        return aufgabe(st, { text: 'Löse die Klammern mit einer binomischen Formel auf.', gegeben: klammer(poly([b, a])) + klammer(poly([b, -a])),
          schritte: [
            S('Passende Formel wählen', 'Welche binomische Formel passt zu diesem Term?', formelWahl(2)),
            b === 1 ? null : S('Erstes Quadrat berechnen', 'Hier ist ' + m('a=' + bx) + '. Berechne ' + m('a^2') + '.', term({ praefix: klammer(bx) + '^2=', loesung: summe([[b * b, 'x^2']]), form: ['ohneKlammer', 'vereinfacht'] })),
            S('Zweites Quadrat berechnen', 'Hier ist ' + m('b=' + a) + '. Berechne ' + m('b^2') + '.', ganzzahl({ praefix: a + '^2=', loesung: String(a * a) }))
          ],
          ziel: term({ titel: 'Differenz der beiden Quadrate aufschreiben', frage: 'Schreibe ' + m('a^2-b^2') + ' mit deinen Ergebnissen auf.', loesung: erg, form: ['ausmultipliziert', 'zusammengefasst'] }),
          tipps: ['Dritte binomische Formel: ' + m(FORMELN[2]) + '.', 'Es bleibt kein mittleres Glied übrig.'],
          weg: [(b === 1 ? 'x' : klammer(bx)) + '^2-' + a + '^2', '=' + erg] });
      },
      function (st) {                          /* rückwärts: x² ± 2ax + a² */
        var a = ganz(1, 9), s = aus([1, -1]), erg = klammer(poly([1, s * a])) + '^2';
        return aufgabe(st, { text: 'Schreibe als Produkt. Nutze eine binomische Formel.', gegeben: poly([1, 2 * s * a, a * a]),
          schritte: [
            S('Zweites Quadrat erkennen', 'Die Zahl ' + (a * a) + ' am Ende ist ein Quadrat. Von welcher positiven Zahl?', ganzzahl({ praefix: '\\sqrt{' + a * a + '}=', loesung: String(a) })),
            S('Mittleres Glied prüfen', 'Passt das mittlere Glied zur Formel? Berechne ' + m('2\\cdot x\\cdot ' + a) + '.', term({ praefix: '2\\cdot x\\cdot ' + a + '=', loesung: summe([[2 * a, 'x']]), form: ['vereinfacht'] })),
            S('Vorzeichen entscheiden', 'Im Term steht ' + m(summe([[2 * s * a, 'x']])) + '. Welches Zeichen gehört in die Klammer?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Plus', ok: s > 0 }, { html: 'Minus', ok: s < 0 }] }))
          ],
          ziel: term({ titel: 'Als Quadrat einer Klammer aufschreiben', frage: 'Schreibe den Term als ' + m('(x\\pm b)^2') + ' mit deinen Ergebnissen.', loesung: erg, form: ['produkt'] }),
          tipps: ['Der Term beginnt mit ' + m('x^2') + ' und endet mit ' + m(a * a + '=' + a + '^2') + '. Das sind die beiden Quadrate.', 'Prüfe das mittlere Glied: ' + m('2\\cdot x\\cdot ' + a + '=' + 2 * a + 'x') + '. Das Vorzeichen in der Klammer ist ' + (s > 0 ? 'Plus' : 'Minus') + '.'],
          weg: ['x^2' + (s > 0 ? '+' : '-') + '2\\cdot x\\cdot ' + a + '+' + a + '^2', '=' + erg] });
      },
      function (st) {                          /* rückwärts: b²x² − a² */
        var b = ganz(1, 3), a = ganz(1, 9), bx = summe([[b, 'x']]), erg = klammer(poly([b, a])) + klammer(poly([b, -a]));
        return aufgabe(st, { text: 'Schreibe als Produkt. Nutze eine binomische Formel.', gegeben: poly([b * b, 0, -a * a]),
          schritte: [
            S('Passende Formel wählen', 'Eine Differenz aus zwei Quadraten. Welche Formel passt, rückwärts gelesen?', formelWahl(2)),
            S('Erstes Quadrat erkennen', m(summe([[b * b, 'x^2']])) + ' ist das Quadrat von welchem Term?', term({ praefix: 'a=', loesung: bx, form: ['vereinfacht'] })),
            S('Zweites Quadrat erkennen', (a * a) + ' ist das Quadrat von welcher positiven Zahl?', ganzzahl({ praefix: 'b=', loesung: String(a) }))
          ],
          ziel: term({ titel: 'Als Produkt zweier Klammern aufschreiben', frage: 'Schreibe ' + m('(a+b)(a-b)') + ' mit deinen Ergebnissen auf.', loesung: erg, form: ['produkt'] }),
          tipps: ['Eine Differenz aus zwei Quadraten passt zur dritten binomischen Formel: ' + m('a^2-b^2=(a+b)(a-b)') + '.', 'Hier ist ' + m('a=' + bx) + ' und ' + m('b=' + a) + '.'],
          weg: [(b === 1 ? 'x' : klammer(bx)) + '^2-' + a + '^2', '=' + erg] });
      }
    ]
  });

  /* ================= G3 Potenzgesetze ================= */
  function regelWahl(nr) {
    return wahl({ festeReihenfolge: true, optionen: ['Exponenten addieren', 'Exponenten subtrahieren', 'Exponenten multiplizieren'].map(function (t, i) { return { html: t, ok: i === nr }; }) });
  }
  function potenzArt(st, v, geg, regel, rechnung, exp, tipps) {
    return aufgabe(st, { text: 'Vereinfache zu einer einzigen Potenz.', gegeben: geg,
      schritte: [
        S('Passende Regel wählen', 'Die Basis ' + m(v) + ' bleibt gleich. Was geschieht mit den Exponenten?', regelWahl(regel)),
        S('Neuen Exponenten berechnen', 'Berechne den neuen Exponenten.', ganzzahl({ praefix: rechnung + '=', loesung: String(exp) }))
      ],
      ziel: term({ titel: 'Als eine Potenz aufschreiben', frage: 'Schreibe die Potenz mit der Basis ' + m(v) + ' und deinem Exponenten auf.', loesung: v + hoch(exp), form: ['vereinfacht'], bausteine: [v, 'hoch2', 'hoch', 'bruch'], variable: v }),
      tipps: tipps, weg: [v + '^{' + rechnung + '}', '=' + v + hoch(exp)] });
  }
  A.thema('G3', {
    kurz: 'Potenzen mit gleicher Basis werden multipliziert, indem man die Exponenten addiert: ' + m('x^a\\cdot x^b=x^{a+b}') + '. Beim Dividieren werden sie subtrahiert, beim Potenzieren multipliziert. Ein negativer Exponent bedeutet einen Kehrwert: ' + m('x^{-n}=\\frac{1}{x^n}') + '.',
    beispiel: { aufgabe: 'Vereinfache: ' + m('x^3\\cdot x^4'), loesung: m('x^{3+4}=x^7') },
    arten: [
      function (st) { var v = aus(['x', 'x', 'a', 'b']), a = ganz(2, 6), b = ganz(2, 6);
        return potenzArt(st, v, v + '^' + a + '\\cdot ' + v + '^' + b, 0, a + '+' + b, a + b, ['Beim Multiplizieren mit gleicher Basis bleibt die Basis gleich.', 'Addiere die Exponenten: ' + m(a + '+' + b) + '.']); },
      function (st) { var v = aus(['x', 'x', 'a']), a = ganz(2, 5), b = ganz(2, 4);
        return potenzArt(st, v, klammer(v + '^' + a) + '^' + b, 2, a + '\\cdot ' + b, a * b, ['Beim Potenzieren einer Potenz bleibt die Basis gleich.', 'Multipliziere die Exponenten: ' + m(a + '\\cdot ' + b) + '.']); },
      function (st) { var v = aus(['x', 'x', 'a']), c = ganz(2, 5), d = c + ganz(2, 5);
        return potenzArt(st, v, '\\frac{' + v + hoch(d) + '}{' + v + hoch(c) + '}', 1, d + '-' + c, d - c, ['Beim Dividieren mit gleicher Basis bleibt die Basis gleich.', 'Subtrahiere die Exponenten: ' + m(d + '-' + c) + '.']); },
      function (st) { var v = aus(['x', 'x', 'a']), a = ganz(2, 6), b;
        do { b = ganz(2, 9); } while (a - b === 0 || a - b === 1);
        return potenzArt(st, v, v + '^' + a + '\\cdot ' + v + hoch(-b), 0, a + '+(-' + b + ')', a - b, ['Auch mit negativen Exponenten gilt: beim Multiplizieren die Exponenten addieren.', 'Rechne ' + m(a + '+(-' + b + ')') + '.']); },
      function (st) {                          /* x^(-n) als Bruch */
        var v = aus(['x', 'x', 'a']), n = ganz(2, 6);
        return aufgabe(st, { text: 'Schreibe als Bruch ohne negativen Exponenten.', gegeben: v + hoch(-n),
          schritte: [
            S('Bedeutung des negativen Exponenten klären', 'Was bedeutet das Minus im Exponenten?', wahl({ optionen: [{ html: 'Kehrwert bilden: Die Potenz wandert in den Nenner.' }, { html: 'Das Ergebnis wird negativ.' }, { html: 'Die Basis wird negativ.' }] })),
            S('Nenner bestimmen', 'Im Zähler steht 1. Welche Potenz steht im Nenner?', term({ praefix: '', loesung: v + hoch(n), form: ['ohneNegExp', 'vereinfacht'], bausteine: [v, 'hoch2', 'hoch'], variable: v }))
          ],
          ziel: term({ titel: 'Als Bruch aufschreiben', frage: 'Schreibe den ganzen Bruch auf.', loesung: '\\frac{1}{' + v + hoch(n) + '}', form: ['ohneNegExp'], bausteine: [v, 'hoch2', 'hoch', 'bruch'], variable: v }),
          tipps: ['Ein negativer Exponent bedeutet: Kehrwert bilden.', m(v + '^{-n}=\\frac{1}{' + v + '^n}')],
          weg: [v + hoch(-n) + '=\\frac{1}{' + v + hoch(n) + '}'] });
      },
      function (st) {                          /* Zahl mit negativem Exponenten */
        var g = ganz(2, 5), e = ganz(2, 3), w = Math.pow(g, e);
        return aufgabe(st, { text: 'Berechne. Gib das Ergebnis als Bruch an.', gegeben: g + hoch(-e),
          schritte: [
            S('Bedeutung des negativen Exponenten klären', 'Was bedeutet das Minus im Exponenten?', wahl({ optionen: [{ html: 'Kehrwert bilden: Die Potenz wandert in den Nenner.' }, { html: 'Das Ergebnis wird negativ.' }, { html: 'Die Basis wird negativ.' }] })),
            S('Nenner ausrechnen', 'Im Nenner steht ' + m(g + hoch(e)) + '. Rechne das aus.', ganzzahl({ praefix: g + hoch(e) + '=', loesung: String(w) }))
          ],
          ziel: zahl({ titel: 'Als Bruch aufschreiben', frage: 'Schreibe das Ergebnis als Bruch mit Zähler 1.', loesung: '\\frac{1}{' + w + '}' }),
          tipps: ['Ein negativer Exponent bedeutet: Kehrwert bilden.', m(g + hoch(-e) + '=\\frac{1}{' + g + hoch(e) + '}') + '. Rechne den Nenner aus.'],
          weg: [g + hoch(-e) + '=\\frac{1}{' + g + hoch(e) + '}', '=\\frac{1}{' + w + '}'] });
      }
    ]
  });

  /* ================= G4 Bruchrechnung und Bruchterme ================= */
  function echterBruch() { var d = ganz(2, 10), n; do { n = ganz(1, d - 1); } while (ggt(n, d) !== 1); return { n: n, d: d }; }
  function bt(b) { return '\\frac{' + b.n + '}{' + b.d + '}'; }
  A.thema('G4', {
    kurz: 'Brüche addierst du, indem du sie auf einen gemeinsamen Nenner bringst. Beim Multiplizieren rechnest du Zähler mal Zähler und Nenner mal Nenner, beim Dividieren multiplizierst du mit dem Kehrwert. Dieselben Regeln gelten für Brüche mit ' + m('x') + '.',
    beispiel: { aufgabe: 'Berechne: ' + m('\\frac{1}{2}+\\frac{1}{3}'), loesung: m('\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}') },
    arten: [
      function (st) {                          /* addieren, subtrahieren */
        var p = echterBruch(), q;
        do { q = echterBruch(); } while (q.d === p.d);
        var plus = muenze(0.6), Hn = kgv(p.d, q.d), z1 = p.n * Hn / p.d, z2 = q.n * Hn / q.d, z = plus ? z1 + z2 : z1 - z2, r = Br(z, Hn), op = plus ? '+' : '-';
        var weg = ['\\frac{' + z1 + '}{' + Hn + '}' + op + '\\frac{' + z2 + '}{' + Hn + '}', '=' + (z < 0 ? '-' : '') + '\\frac{' + Math.abs(z) + '}{' + Hn + '}'];
        if (r.d !== Hn) weg.push('=' + brTex(r));
        return aufgabe(st, { text: 'Berechne und kürze so weit wie möglich.', gegeben: bt(p) + op + bt(q),
          schritte: [
            S('Hauptnenner bestimmen', 'Welches ist die kleinste Zahl, die durch ' + p.d + ' und durch ' + q.d + ' teilbar ist?', ganzzahl({ praefix: '', loesung: String(Hn) })),
            S('Ersten Bruch erweitern', 'Erweitere ' + m(bt(p)) + ' auf den Nenner ' + Hn + '. Wie heißt der neue Zähler?', ganzzahl({ praefix: bt(p) + '=\\frac{?}{' + Hn + '},\\quad ?=', loesung: String(z1) })),
            S('Zweiten Bruch erweitern', 'Erweitere ' + m(bt(q)) + ' auf den Nenner ' + Hn + '. Wie heißt der neue Zähler?', ganzzahl({ praefix: bt(q) + '=\\frac{?}{' + Hn + '},\\quad ?=', loesung: String(z2) })),
            S('Zähler verrechnen', 'Die Nenner sind jetzt gleich. Rechne nur mit den Zählern.', ganzzahl({ praefix: z1 + op + z2 + '=', loesung: String(z) }))
          ],
          ziel: zahl({ titel: 'Ergebnis als gekürzten Bruch aufschreiben', frage: 'Schreibe das Ergebnis mit dem Nenner ' + Hn + ' auf und kürze, falls möglich.', loesung: brTex(r) }),
          tipps: ['Bringe beide Brüche auf den Hauptnenner ' + Hn + '.', 'Erweitere: ' + m(bt(p) + '=\\frac{' + z1 + '}{' + Hn + '}') + ' und ' + m(bt(q) + '=\\frac{' + z2 + '}{' + Hn + '}') + '.'],
          weg: weg });
      },
      function (st) {                          /* multiplizieren */
        var p = echterBruch(), q = echterBruch(), r = Br(p.n * q.n, p.d * q.d), weg = ['\\frac{' + p.n + '\\cdot ' + q.n + '}{' + p.d + '\\cdot ' + q.d + '}', '=\\frac{' + p.n * q.n + '}{' + p.d * q.d + '}'];
        if (r.d !== p.d * q.d) weg.push('=' + brTex(r));
        return aufgabe(st, { text: 'Berechne und kürze so weit wie möglich.', gegeben: bt(p) + '\\cdot ' + bt(q),
          schritte: [
            S('Zähler mal Zähler', 'Multipliziere die beiden Zähler.', ganzzahl({ praefix: p.n + '\\cdot ' + q.n + '=', loesung: String(p.n * q.n) })),
            S('Nenner mal Nenner', 'Multipliziere die beiden Nenner.', ganzzahl({ praefix: p.d + '\\cdot ' + q.d + '=', loesung: String(p.d * q.d) }))
          ],
          ziel: zahl({ titel: 'Ergebnis als gekürzten Bruch aufschreiben', frage: 'Schreibe den Bruch auf und kürze, falls möglich.', loesung: brTex(r) }),
          tipps: ['Zähler mal Zähler, Nenner mal Nenner.', 'Prüfe am Ende, ob sich der Bruch noch kürzen lässt.'], weg: weg });
      },
      function (st) {                          /* dividieren */
        var p = echterBruch(), q = echterBruch(), t = Br(p.n * q.d, p.d * q.n), weg = [bt(p) + '\\cdot \\frac{' + q.d + '}{' + q.n + '}', '=\\frac{' + p.n * q.d + '}{' + p.d * q.n + '}'];
        if (t.d !== p.d * q.n) weg.push('=' + brTex(t));
        return aufgabe(st, { text: 'Berechne und kürze so weit wie möglich.', gegeben: bt(p) + ':' + bt(q),
          schritte: [
            S('Kehrwert des zweiten Bruchs bilden', 'Durch einen Bruch teilen heißt: mit dem Kehrwert multiplizieren. Wie heißt der Kehrwert von ' + m(bt(q)) + '?', zahl({ praefix: '', loesung: brTex(Br(q.d, q.n)), form: ['ausgerechnet'] })),
            S('Zähler mal Zähler', 'Multipliziere jetzt ' + m(bt(p)) + ' mit dem Kehrwert. Zuerst die Zähler.', ganzzahl({ praefix: p.n + '\\cdot ' + q.d + '=', loesung: String(p.n * q.d) })),
            S('Nenner mal Nenner', 'Jetzt die Nenner.', ganzzahl({ praefix: p.d + '\\cdot ' + q.n + '=', loesung: String(p.d * q.n) }))
          ],
          ziel: zahl({ titel: 'Ergebnis als gekürzten Bruch aufschreiben', frage: 'Schreibe den Bruch auf und kürze, falls möglich.', loesung: brTex(t) }),
          tipps: ['Durch einen Bruch teilen heißt: mit dem Kehrwert multiplizieren.', 'Der Kehrwert von ' + m(bt(q)) + ' ist ' + m('\\frac{' + q.d + '}{' + q.n + '}') + '.'], weg: weg });
      },
      function (st) {                          /* Bruchterm kürzen */
        var k = ganz(2, 5), z, n;
        do { z = ganz(1, 7); n = ganz(1, 7); } while (ggt(z, n) !== 1 || z === n);
        var e2 = ganz(1, 3), e1 = e2 + ganz(1, 3), oben = summe([[z, 'x' + hoch(e1 - e2)]]), erg = n === 1 ? oben : '\\frac{' + oben + '}{' + n + '}';
        return aufgabe(st, { text: 'Kürze so weit wie möglich.', gegeben: '\\frac{' + k * z + 'x' + hoch(e1) + '}{' + k * n + 'x' + hoch(e2) + '}',
          schritte: [
            S('Zahlen kürzen', 'Durch welche größte Zahl sind ' + (k * z) + ' und ' + (k * n) + ' beide teilbar?', ganzzahl({ praefix: '', loesung: String(k) })),
            S('Potenzen kürzen', 'Kürze die Potenzen von ' + m('x') + '.', term({ praefix: '\\frac{x' + hoch(e1) + '}{x' + hoch(e2) + '}=', loesung: 'x' + hoch(e1 - e2), form: ['vereinfacht'], bausteine: ['x', 'hoch2', 'hoch', 'bruch'] }))
          ],
          ziel: term({ titel: 'Gekürzten Term aufschreiben', frage: 'Schreibe den vollständig gekürzten Term auf.', loesung: erg, form: ['gekuerzt', 'vereinfacht'], bausteine: ['x', 'hoch2', 'hoch', 'bruch'] }),
          tipps: ['Kürze zuerst die Zahlen: ' + k * z + ' und ' + k * n + ' haben den gemeinsamen Teiler ' + k + '.', 'Kürze dann die Potenzen: ' + m('\\frac{x' + hoch(e1) + '}{x' + hoch(e2) + '}=x' + hoch(e1 - e2)) + '.'],
          weg: ['\\frac{' + k + '\\cdot ' + z + '\\cdot x' + hoch(e2) + '\\cdot x' + hoch(e1 - e2) + '}{' + k + '\\cdot ' + n + '\\cdot x' + hoch(e2) + '}', '=' + erg] });
      },
      function (st) {                          /* gleichnamige Bruchterme */
        var a = ganz(1, 9), b;
        do { b = ohneNull(-9, 9); } while (a + b === 0);
        var erg = (a + b < 0 ? '-' : '') + '\\frac{' + Math.abs(a + b) + '}{x}';
        return aufgabe(st, { text: 'Fasse zu einem Bruch zusammen.', gegeben: '\\frac{' + a + '}{x}' + (b < 0 ? '-' : '+') + '\\frac{' + Math.abs(b) + '}{x}',
          schritte: [
            S('Nenner vergleichen', 'Sind die Nenner der beiden Brüche gleich?', jaNein(true)),
            S('Zähler verrechnen', 'Bei gleichen Nennern rechnest du nur mit den Zählern.', ganzzahl({ praefix: a + vz(b) + '=', loesung: String(a + b) }))
          ],
          ziel: term({ titel: 'Als einen Bruch aufschreiben', frage: 'Schreibe das Ergebnis als einen Bruch. Der Nenner bleibt ' + m('x') + '.', loesung: erg, form: ['einBruch', 'vereinfacht'], bausteine: ['x', 'hoch2', 'hoch', 'bruch'] }),
          tipps: ['Die Nenner sind schon gleich.', 'Rechne nur mit den Zählern: ' + m(a + vz(b)) + '. Der Nenner bleibt ' + m('x') + '.'],
          weg: ['\\frac{' + a + vz(b) + '}{x}', '=' + erg] });
      }
    ]
  });

  /* ================= G5 Lineare Gleichungen ================= */
  A.thema('G5', {
    kurz: 'Eine lineare Gleichung löst du, indem du auf beiden Seiten dasselbe rechnest, bis ' + m('x') + ' allein steht. Erst Zahlen und ' + m('x') + '-Teile sortieren, dann durch den Faktor vor ' + m('x') + ' teilen.',
    beispiel: { aufgabe: 'Löse: ' + m('3x+5=20'), loesung: m('3x=15') + ', also ' + m('x=5') },
    arten: [
      function (st) {                          /* ax + b = c */
        var a = aus([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), x0 = ganz(-9, 9), b = ohneNull(-12, 12), c = a * x0 + b;
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: poly([a, b]) + '=' + c,
          schritte: [
            S('Zahl auf die andere Seite bringen', 'Rechne auf beiden Seiten ' + m(vz(-b)) + '. Was steht dann rechts?', ganzzahl({ praefix: summe([[a, 'x']]) + '=', loesung: String(c - b) }))
          ],
          ziel: ganzzahl({ titel: 'Durch den Faktor vor x teilen', frage: 'Teile beide Seiten durch ' + m(String(a)) + '.', praefix: 'x=', loesung: String(x0) }),
          tipps: ['Bringe zuerst die Zahl ' + m(String(b)) + ' auf die andere Seite: Rechne auf beiden Seiten ' + m(vz(-b)) + '.', 'Teile danach beide Seiten durch ' + m(String(a)) + '.'],
          weg: [summe([[a, 'x']]) + '=' + (c - b), 'x=' + x0] });
      },
      function (st) {                          /* ax + b = cx + d */
        var a, c;
        do { a = ohneNull(-9, 9); c = ohneNull(-9, 9); } while (a === c);
        var x0 = ganz(-8, 8), b = ohneNull(-12, 12), d = (a - c) * x0 + b, weg = [poly([a - c, b]) + '=' + d, summe([[a - c, 'x']]) + '=' + (d - b), 'x=' + x0];
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: poly([a, b]) + '=' + poly([c, d]),
          schritte: [
            S('Alle x auf die linke Seite bringen', 'Rechne auf beiden Seiten ' + m(summe([[-c, 'x']]).replace(/^(?!-)/, '+')) + '. Wie viele ' + m('x') + ' stehen dann links?', term({ praefix: summe([[a, 'x'], [-c, 'x']]) + '=', loesung: summe([[a - c, 'x']]), form: ['zusammengefasst'] })),
            S('Zahl auf die rechte Seite bringen', 'Jetzt steht da ' + m(poly([a - c, b]) + '=' + d) + '. Rechne auf beiden Seiten ' + m(vz(-b)) + '.', ganzzahl({ praefix: summe([[a - c, 'x']]) + '=', loesung: String(d - b) }))
          ],
          ziel: ganzzahl({ titel: 'Durch den Faktor vor x teilen', frage: 'Teile beide Seiten durch ' + m(String(a - c)) + '.', praefix: 'x=', loesung: String(x0) }),
          tipps: ['Bringe alle Teile mit ' + m('x') + ' auf eine Seite und alle Zahlen auf die andere.', 'Nach dem Sortieren steht da ' + m(summe([[a - c, 'x']]) + '=' + (d - b)) + '.'],
          weg: weg });
      },
      function (st) {                          /* k(x + p) = cx + q */
        var k = aus([-5, -4, -3, -2, 2, 3, 4, 5, 6]), c;
        do { c = ohneNull(-6, 6); } while (c === k);
        var x0 = ganz(-7, 7), p = ohneNull(-6, 6), q = k * (x0 + p) - c * x0;
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: k + klammer(poly([1, p])) + '=' + poly([c, q]),
          schritte: [
            S('Klammer auflösen', 'Multipliziere die linke Seite aus.', term({ praefix: k + klammer(poly([1, p])) + '=', loesung: poly([k, k * p]), form: ['ausmultipliziert'] })),
            S('Alle x auf die linke Seite bringen', 'Jetzt steht da ' + m(poly([k, k * p]) + '=' + poly([c, q])) + '. Rechne auf beiden Seiten ' + m(summe([[-c, 'x']]).replace(/^(?!-)/, '+')) + '.', term({ praefix: summe([[k, 'x'], [-c, 'x']]) + '=', loesung: summe([[k - c, 'x']]), form: ['zusammengefasst'] })),
            S('Zahl auf die rechte Seite bringen', 'Rechne auf beiden Seiten ' + m(vz(-k * p)) + '.', ganzzahl({ praefix: summe([[k - c, 'x']]) + '=', loesung: String(q - k * p) }))
          ],
          ziel: ganzzahl({ titel: 'Durch den Faktor vor x teilen', frage: 'Teile beide Seiten durch ' + m(String(k - c)) + '.', praefix: 'x=', loesung: String(x0) }),
          tipps: ['Löse zuerst die Klammer auf: ' + m(k + klammer(poly([1, p])) + '=' + poly([k, k * p])) + '.', 'Sortiere dann: alle ' + m('x') + ' auf eine Seite, alle Zahlen auf die andere.'],
          weg: [poly([k, k * p]) + '=' + poly([c, q]), summe([[k - c, 'x']]) + '=' + (q - k * p), 'x=' + x0] });
      },
      function (st) {                          /* Lösung ist ein Bruch */
        var n = ganz(2, 6), b = ohneNull(-9, 9), r;
        do { r = ohneNull(-11, 11); } while (r % n === 0);
        var lo = Br(r, n);
        return aufgabe(st, { text: 'Löse die Gleichung. Gib die Lösung als gekürzten Bruch an.', gegeben: poly([n, b]) + '=' + (r + b),
          schritte: [
            S('Zahl auf die andere Seite bringen', 'Rechne auf beiden Seiten ' + m(vz(-b)) + '. Was steht dann rechts?', ganzzahl({ praefix: n + 'x=', loesung: String(r) }))
          ],
          ziel: zahl({ titel: 'Durch den Faktor vor x teilen', frage: 'Teile beide Seiten durch ' + n + '. Das Ergebnis ist keine ganze Zahl, schreibe es als gekürzten Bruch.', praefix: 'x=', loesung: brTex(lo) }),
          tipps: ['Bringe zuerst die Zahl auf die andere Seite: ' + m(n + 'x=' + r) + '.', 'Teile durch ' + n + '. Das Ergebnis ist keine ganze Zahl, schreibe es als Bruch.'],
          weg: [n + 'x=' + r, 'x=' + brTex(lo)] });
      }
    ]
  });

  /* ================= G6 Quadratische Gleichungen ================= */
  function nullprodukt() {
    return wahl({ optionen: [{ html: 'Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist.' }, { html: 'Ein Produkt ist 0, wenn beide Faktoren gleich sind.' }, { html: 'Ein Produkt ist 0, wenn der erste Faktor 1 ist.' }] });
  }
  function anzahlWahl(k) {
    return wahl({ festeReihenfolge: true, optionen: ['Keine Lösung', 'Genau eine Lösung', 'Zwei Lösungen'].map(function (t, i) { return { html: t, ok: i === k }; }) });
  }
  /* p halbieren: bei ungeradem p als Dezimalzahl, sonst wäre der Bruch nur abgeschrieben */
  function halbe(o, p, w) { if (p % 2) { o.form = ['ohneBruch']; o.bausteine = []; o.loesung = dez(w, 1); } return zahl(o); }
  /* Schritte der p-q-Formel für x² + px + q = 0 mit ganzzahligen Lösungen x1 < x2 */
  function pqSchritte(p, q, x1, x2, mitAblesen) {
    var D = Br((x2 - x1) * (x2 - x1), 4), W = Br(x2 - x1, 2);
    return [
      mitAblesen ? S('p und q ablesen: p', 'Die Gleichung steht in der Normalform ' + m('x^2+px+q=0') + '. Wie groß ist ' + m('p') + '? Achte auf das Vorzeichen.', ganzzahl({ praefix: 'p=', loesung: String(p) })) : null,
      mitAblesen ? S('p und q ablesen: q', 'Wie groß ist ' + m('q') + '?', ganzzahl({ praefix: 'q=', loesung: String(q) })) : null,
      S('Erster Teil der Formel', 'Berechne ' + m('-\\frac{p}{2}') + (p % 2 ? ' als Dezimalzahl' : '') + '.', halbe({ praefix: (p < 0 ? '-\\left(\\frac{' + p + '}{2}\\right)=' : '-\\frac{' + p + '}{2}='), loesung: brTex(Br(-p, 2)) }, p, -p / 2)),
      S('Term unter der Wurzel berechnen', 'Berechne ' + m('\\left(\\frac{p}{2}\\right)^2-q') + '.', zahl({ praefix: '\\left(\\frac{' + p + '}{2}\\right)^2-' + kl(q) + '=', loesung: brTex(D) })),
      S('Wurzel ziehen', 'Ziehe die Wurzel aus deinem Ergebnis.', zahl({ praefix: '\\sqrt{' + brTex(D) + '}=', loesung: brTex(W) }))
    ];
  }
  function pqWeg(p, q, x1, x2) {
    var D = Br((x2 - x1) * (x2 - x1), 4);
    return ['x_{1,2}=-\\frac{' + p + '}{2}\\pm\\sqrt{\\left(\\frac{' + p + '}{2}\\right)^2-' + kl(q) + '}', 'x_{1,2}=' + brTex(Br(-p, 2)) + '\\pm\\sqrt{' + brTex(D) + '}=' + brTex(Br(-p, 2)) + '\\pm ' + brTex(Br(x2 - x1, 2)), 'x_1=' + x1 + ',\\quad x_2=' + x2];
  }
  function zweiGanze(grenze) {                // x1 < x2, p ≠ 0
    var x1, x2;
    do { x1 = ganz(-grenze, grenze); x2 = ganz(-grenze, grenze); } while (x1 >= x2 || x1 + x2 === 0 || x1 * x2 === 0);
    return [x1, x2];
  }
  var PQ = 'x_{1,2}=-\\frac{p}{2}\\pm\\sqrt{\\left(\\frac{p}{2}\\right)^2-q}';
  H.pqSchritte = pqSchritte; H.pqWeg = pqWeg; H.nullprodukt = nullprodukt; H.PQ = PQ;   // auch für A1.5
  A.thema('G6', {
    kurz: 'Eine quadratische Gleichung enthält ' + m('x^2') + '. Bringst du sie auf die Normalform ' + m('x^2+px+q=0') + ', liefert die p-q-Formel die Lösungen: ' + m(PQ) + '. Steht auf einer Seite ein Produkt und auf der anderen 0, hilft der Satz vom Nullprodukt: Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist.',
    beispiel: { aufgabe: 'Löse ' + m('x^2-2x-8=0') + '.', loesung: m('x_{1,2}=1\\pm\\sqrt{1+8}=1\\pm 3') + ', also ' + m('x_1=-2') + ' und ' + m('x_2=4') + '.' },
    arten: [
      function (st) {                          /* reinquadratisch */
        var a = aus([1, 1, 2, 3, -1, -2]), r = ganz(1, 9), c = -a * r * r;
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: poly([a, 0, c]) + '=0',
          schritte: [
            S('Zahl auf die andere Seite bringen', 'Rechne auf beiden Seiten ' + m(vz(-c)) + '. Was steht dann rechts?', ganzzahl({ praefix: summe([[a, 'x^2']]) + '=', loesung: String(-c) })),
            a === 1 ? null : S('Durch den Faktor vor x² teilen', 'Teile beide Seiten durch ' + m(String(a)) + '.', ganzzahl({ praefix: 'x^2=', loesung: String(r * r) })),
            S('Anzahl der Lösungen klären', 'Jetzt steht da ' + m('x^2=' + r * r) + '. Wie viele Lösungen gibt es?', wahl({ optionen: [{ html: 'Zwei Lösungen: eine positive und eine negative.' }, { html: 'Nur eine positive Lösung.' }, { html: 'Keine Lösung.' }] }))
          ],
          ziel: loesungen([-r, r]),
          tipps: ['Bringe die Zahl auf die rechte Seite' + (a === 1 ? '' : ' und teile durch ' + m(String(a))) + '. Dann steht da ' + m('x^2=' + r * r) + '.', 'Ziehe die Wurzel. Denke an beide Vorzeichen: ' + m('x=\\pm\\sqrt{' + r * r + '}') + '.'],
          weg: [summe([[a, 'x^2']]) + '=' + (-c), 'x^2=' + r * r, 'x_1=-' + r + ',\\quad x_2=' + r] });
      },
      function (st) {                          /* Satz vom Nullprodukt */
        var p = aus([1, 1, 1, 2, 3]), q, r;
        do { q = ohneNull(-9, 9); r = ganz(-9, 9); } while (ggt(p, q) !== 1 || q * 1 === r * p);
        var f1 = p === 1 ? linf(q) : klammer(poly([p, -q])), z1 = Br(q, p);
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: f1 + linf(r) + '=0',
          schritte: [S('Passende Regel wählen', 'Links steht ein Produkt, rechts 0. Was weißt du dann?', nullprodukt())],
          ziel: loesungen([z1, r]).map(function (z) { z.frage += ' Setze dazu jeden Faktor einzeln gleich 0.'; return z; }),
          tipps: ['Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist. Setze jeden Faktor einzeln gleich 0.', 'Löse ' + m(poly([p, -q]) + '=0') + ' und ' + m(poly([1, -r]) + '=0') + '.'],
          weg: [poly([p, -q]) + '=0\\quad\\Rightarrow\\quad x=' + brTex(z1), poly([1, -r]) + '=0\\quad\\Rightarrow\\quad x=' + r] });
      },
      function (st) {                          /* x ausklammern */
        var a, b;
        do { a = aus([1, 1, 2, 3, 4, -1, -2]); b = ohneNull(-9, 9); } while (ggt(a, b) !== 1);
        var z = Br(-b, a);
        return aufgabe(st, { text: 'Löse die Gleichung.', gegeben: poly([a, b, 0]) + '=0',
          schritte: [
            S('x ausklammern', 'In beiden Summanden steckt ' + m('x') + '. Klammere ' + m('x') + ' aus. Wie lautet die linke Seite dann?', term({ praefix: '', loesung: 'x' + klammer(poly([a, b])), form: ['ausgeklammert'], faktor: 'x', roh: poly([a, b, 0]) })),
            S('Passende Regel wählen', 'Jetzt steht links ein Produkt und rechts 0. Was weißt du dann?', nullprodukt())
          ],
          ziel: loesungen([0, z]),
          tipps: ['Klammere ' + m('x') + ' aus: ' + m('x' + klammer(poly([a, b])) + '=0') + '.', 'Ein Faktor ist ' + m('x') + ', also ist ' + m('x=0') + ' eine Lösung. Die andere bekommst du aus ' + m(poly([a, b]) + '=0') + '.'],
          weg: ['x' + klammer(poly([a, b])) + '=0', 'x=0\\quad\\text{oder}\\quad ' + poly([a, b]) + '=0\\;\\Rightarrow\\; x=' + brTex(z)] });
      },
      function (st) {                          /* p-q-Formel, Normalform */
        var xs = zweiGanze(9), p = -(xs[0] + xs[1]), q = xs[0] * xs[1];
        return aufgabe(st, { text: 'Löse die Gleichung mit der p-q-Formel.', gegeben: poly([1, p, q]) + '=0',
          schritte: pqSchritte(p, q, xs[0], xs[1], true),
          ziel: loesungen(xs),
          tipps: ['Lies ab: ' + m('p=' + p) + ' und ' + m('q=' + q) + '. Achte auf die Vorzeichen.', 'Setze in die p-q-Formel ein: ' + m(PQ) + '.'],
          weg: pqWeg(p, q, xs[0], xs[1]) });
      },
      function (st) {                          /* erst auf Normalform bringen */
        var xs = zweiGanze(7), p = -(xs[0] + xs[1]), q = xs[0] * xs[1], umst = muenze(0.4), a = umst ? 1 : aus([2, 3, -1, -2, 4]);
        var geg = umst ? poly([1, p, 0]) + '=' + (-q) : poly([a, a * p, a * q]) + '=0';
        return aufgabe(st, { text: 'Löse die Gleichung mit der p-q-Formel.', gegeben: geg,
          schritte: [S(umst ? 'Auf die Form „… = 0“ bringen' : 'Durch den Faktor vor x² teilen', umst ? 'Bringe die Zahl von rechts nach links, sodass rechts 0 steht. Wie lautet die linke Seite?' : 'Teile beide Seiten durch ' + m(String(a)) + ', damit vor ' + m('x^2') + ' nur noch 1 steht. Wie lautet die linke Seite?',
              term({ praefix: '', loesung: poly([1, p, q]), form: ['ausmultipliziert', 'zusammengefasst'] }))].concat(pqSchritte(p, q, xs[0], xs[1], false)),
          ziel: loesungen(xs),
          tipps: [umst ? 'Bringe zuerst alles auf eine Seite: ' + m(poly([1, p, q]) + '=0') + '.' : 'Teile zuerst durch ' + m(String(a)) + ': ' + m(poly([1, p, q]) + '=0') + '.', 'Jetzt ist ' + m('p=' + p) + ' und ' + m('q=' + q) + '. Setze in die p-q-Formel ein.'],
          weg: [poly([1, p, q]) + '=0'].concat(pqWeg(p, q, xs[0], xs[1])) });
      },
      function (st) {                          /* Anzahl der Lösungen */
        var k = ganz(0, 2), p, q;
        if (k === 1) { p = aus([-8, -6, -4, -2, 2, 4, 6, 8]); q = p * p / 4; }
        else {
          p = ohneNull(-7, 7);
          var g = p * p / 4;
          do { q = ohneNull(-12, 20); } while (k === 0 ? q <= g : q >= g);
        }
        var D = Br(p * p - 4 * q, 4);
        return aufgabe(st, { text: 'Wie viele Lösungen hat die Gleichung? Entscheide mit dem Term unter der Wurzel der p-q-Formel.', gegeben: poly([1, p, q]) + '=0',
          schritte: [S('p halbieren', 'Berechne ' + m('\\frac{p}{2}') + (p % 2 ? ' als Dezimalzahl' : '') + '.', halbe({ praefix: '\\frac{' + p + '}{2}=', loesung: brTex(Br(p, 2)) }, p, p / 2))],
          ziel: [
            zahl({ titel: 'Term unter der Wurzel berechnen', frage: 'Berechne ' + m('\\left(\\frac{p}{2}\\right)^2-q') + '.', praefix: '\\left(\\frac{' + p + '}{2}\\right)^2-' + kl(q) + '=', loesung: brTex(D) }),
            (function () { var w = anzahlWahl(k); w.titel = 'Anzahl der Lösungen angeben'; w.frage = 'Ist der Term unter der Wurzel negativ, null oder positiv? Wie viele Lösungen gibt es also?'; return w; })()
          ],
          tipps: ['Hier ist ' + m('p=' + p) + ' und ' + m('q=' + q) + '. Berechne ' + m('\\left(\\frac{p}{2}\\right)^2-q') + '.', 'Negativ: keine Lösung. Null: genau eine Lösung. Positiv: zwei Lösungen.'],
          weg: ['\\left(\\frac{' + p + '}{2}\\right)^2-' + kl(q) + '=' + brTex(D), { text: D.n < 0 ? 'Aus einer negativen Zahl kann man keine Wurzel ziehen. Es gibt keine Lösung.' : D.n === 0 ? 'Die Wurzel ist 0. Es gibt genau eine Lösung.' : 'Die Zahl ist positiv. Es gibt zwei Lösungen.' }] });
      }
    ]
  });

  /* ================= G7 Funktionsbegriff ================= */
  function einsetzen(a, b, c, k) {           // a·k² + b·k + c als Rechnung
    var s = '';
    if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a + '\\cdot ') + kl(k) + '^2';
    if (b !== 0) s += (b < 0 ? '-' : (s ? '+' : '')) + (Math.abs(b) === 1 ? '' : Math.abs(b) + '\\cdot ') + kl(k);
    if (c !== 0) s += vz(c).replace(/^\+/, s ? '+' : '');
    return s || '0';
  }
  A.thema('G7', {
    kurz: 'Eine Funktion ordnet jedem ' + m('x') + ' genau einen Wert ' + m('f(x)') + ' zu. Den Funktionswert berechnest du, indem du die Zahl für ' + m('x') + ' in den Term einsetzt. Jedes Paar ' + m('(x\\,|\\,f(x))') + ' ist ein Punkt auf dem Graphen.',
    beispiel: { aufgabe: 'Berechne ' + m('f(3)') + ' für ' + m('f(x)=2x-1') + '.', loesung: m('f(3)=2\\cdot 3-1=5') },
    arten: [
      function (st) {                          /* Funktionswert, quadratisch */
        var a = aus([-3, -2, 2, 3]), b = ohneNull(-4, 4), c = ganz(-5, 5), k = ohneNull(-3, 3), w = a * k * k + b * k + c;
        return aufgabe(st, { text: 'Berechne den Funktionswert ' + m('f(' + k + ')') + '.', gegeben: 'f(x)=' + poly([a, b, c]),
          schritte: [
            S('Zuerst die Potenz', 'Ersetze ' + m('x') + ' durch ' + m(String(k)) + (k < 0 ? ' (in Klammern!)' : '') + ' und berechne zuerst das Quadrat.', ganzzahl({ praefix: kl(k) + '^2=', loesung: String(k * k) })),
            S('Quadrat mal Vorfaktor', 'Multipliziere das Quadrat mit dem Faktor ' + m(String(a)) + '.', ganzzahl({ praefix: a + '\\cdot ' + k * k + '=', loesung: String(a * k * k) })),
            S('Teil mit x berechnen', 'Berechne den mittleren Teil.', ganzzahl({ praefix: b + '\\cdot ' + kl(k) + '=', loesung: String(b * k) }))
          ],
          ziel: ganzzahl({ titel: 'Alle Teile addieren', frage: 'Addiere alle Teile: ' + m(summe([[a * k * k, ''], [b * k, ''], [c, '']])) + '.', praefix: 'f(' + k + ')=', loesung: String(w) }),
          tipps: ['Ersetze jedes ' + m('x') + ' im Term durch ' + m(String(k)) + '.' + (k < 0 ? ' Setze die negative Zahl in Klammern.' : ''), 'Rechne dann Schritt für Schritt aus: erst Potenzen, dann Punkt vor Strich.'],
          weg: ['f(' + k + ')=' + einsetzen(a, b, c, k), '=' + summe([[a * k * k, ''], [b * k, ''], [c, '']]), '=' + w] });
      },
      function (st) {                          /* Punktprobe */
        var b = ohneNull(-5, 5), c = ganz(-8, 8), k = ohneNull(-4, 4), w = b * k + c, liegt = muenze(), y = liegt ? w : w + aus([-3, -2, -1, 1, 2, 3]);
        return aufgabe(st, { text: 'Liegt der Punkt ' + m(punkt('P', k, y)) + ' auf dem Graphen von ' + m('f') + '?', gegeben: 'f(x)=' + poly([b, c]),
          schritte: [
            S('x-Koordinate einsetzen', 'Setze die x-Koordinate ' + m(String(k)) + ' in den Term ein und berechne den Funktionswert.', ganzzahl({ praefix: 'f(' + k + ')=', loesung: String(w) }))
          ],
          ziel: (function () { var z = jaNein(liegt); z.titel = 'Mit der y-Koordinate vergleichen'; z.frage = 'Die y-Koordinate von ' + m('P') + ' ist ' + m(String(y)) + '. Stimmt sie mit dem Funktionswert überein? Dann liegt der Punkt auf dem Graphen.'; return z; })(),
          tipps: ['Setze die x-Koordinate ' + m(String(k)) + ' in den Term ein.', 'Vergleiche das Ergebnis mit der y-Koordinate ' + m(String(y)) + '.'],
          weg: ['f(' + k + ')=' + einsetzen(0, b, c, k) + '=' + w, { text: liegt ? 'Das stimmt mit der y-Koordinate überein. Der Punkt liegt auf dem Graphen.' : 'Die y-Koordinate des Punktes ist aber ' + dezText(y) + '. Der Punkt liegt nicht auf dem Graphen.' }] });
      },
      function (st) {                          /* Stelle zu einem Wert */
        var b = aus([-5, -4, -3, -2, 2, 3, 4, 5]), c = ohneNull(-8, 8), k, w;
        do { k = ganz(-4, 4); w = b * k + c; } while (w === 0);
        return aufgabe(st, { text: 'An welcher Stelle ' + m('x') + ' nimmt die Funktion den Wert ' + m(String(w)) + ' an?', gegeben: 'f(x)=' + poly([b, c]),
          schritte: [
            S('Gleichung aufstellen', 'Gesucht ist das ' + m('x') + ' mit ' + m('f(x)=' + w) + '. Welche Gleichung musst du lösen?', wahl({ optionen: [{ tex: poly([b, c]) + '=' + w }, { tex: b + '\\cdot ' + kl(w) + vz(c) + '=x' }, { tex: poly([b, c]) + '=0' }] })),
            S('Zahl auf die andere Seite bringen', 'Rechne auf beiden Seiten ' + m(vz(-c)) + '.', ganzzahl({ praefix: summe([[b, 'x']]) + '=', loesung: String(w - c) }))
          ],
          ziel: ganzzahl({ titel: 'Durch den Faktor vor x teilen', frage: 'Teile beide Seiten durch ' + m(String(b)) + '.', praefix: 'x=', loesung: String(k) }),
          tipps: ['Gesucht ist das ' + m('x') + ' mit ' + m('f(x)=' + w) + '.', 'Löse die Gleichung ' + m(poly([b, c]) + '=' + w) + '.'],
          weg: [poly([b, c]) + '=' + w, summe([[b, 'x']]) + '=' + (w - c), 'x=' + k] });
      },
      function (st) {                          /* am Graphen ablesen */
        var f, k, w, umgekehrt = muenze(0.4), parab = !umgekehrt && muenze();
        if (parab) {
          var a = aus([1, -1]), d = ganz(-2, 2), e = a > 0 ? ganz(-4, 0) : ganz(0, 4);
          f = function (x) { return a * (x - d) * (x - d) + e; };
          k = d + aus([-2, -1, 0, 1, 2]); w = f(k);
        } else {
          var mm, b;
          do { mm = aus([-2, -1, 1, 2]); b = ganz(-3, 3); k = ganz(-4, 4); w = mm * k + b; } while (Math.abs(w) > 5);
          f = function (x) { return mm * x + b; };
        }
        var bild = Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: f }], titel: 'Graph von f' });
        var start = wahl({ optionen: umgekehrt ? [{ html: 'Auf der y-Achse beim Wert ' + dezText(w) }, { html: 'Auf der x-Achse beim Wert ' + dezText(w) }] : [{ html: 'Auf der x-Achse bei der Stelle ' + dezText(k) }, { html: 'Auf der y-Achse beim Wert ' + dezText(k) }] });
        if (umgekehrt) return aufgabe(st, { text: 'Lies am Graphen ab: Für welches ' + m('x') + ' gilt ' + m('f(x)=' + w) + '?', bild: bild,
          schritte: [S('Startpunkt wählen', 'Gegeben ist ein Funktionswert. Wo beginnst du mit dem Ablesen?', start)],
          ziel: ganzzahl({ titel: 'Zum Graphen gehen und ablesen', frage: 'Gehe von dort waagerecht bis zum Graphen und lies unten die Stelle ' + m('x') + ' ab.', praefix: 'x=', loesung: String(k) }),
          tipps: ['Suche auf der y-Achse den Wert ' + m(String(w)) + '.', 'Gehe von dort waagerecht bis zum Graphen und lies unten die Stelle ' + m('x') + ' ab.'],
          weg: [{ text: 'Auf der Höhe ' + dezText(w) + ' trifft man den Graphen an der Stelle ' + dezText(k) + '.' }, 'x=' + k] });
        return aufgabe(st, { text: 'Lies den Funktionswert ' + m('f(' + k + ')') + ' am Graphen ab.', bild: bild,
          schritte: [S('Startpunkt wählen', 'Gegeben ist eine Stelle. Wo beginnst du mit dem Ablesen?', start)],
          ziel: ganzzahl({ titel: 'Zum Graphen gehen und ablesen', frage: 'Gehe von dort senkrecht bis zum Graphen und lies links den y-Wert ab.', praefix: 'f(' + k + ')=', loesung: String(w) }),
          tipps: ['Suche auf der x-Achse die Stelle ' + m(String(k)) + '.', 'Gehe von dort senkrecht bis zum Graphen und lies links den y-Wert ab.'],
          weg: [{ text: 'Über der Stelle ' + dezText(k) + ' liegt der Graph auf der Höhe ' + dezText(w) + '.' }, 'f(' + k + ')=' + w] });
      }
    ]
  });

  /* ================= G8 Lineare Funktionen ================= */
  function geradenWahl() {                   // richtige Gerade und drei falsche, alle verschieden
    var ms = [[-3, 1], [-2, 1], [-1, 1], [-1, 2], [1, 2], [1, 1], [2, 1], [3, 1]], mm = aus(ms), b = ganz(-3, 3);
    var richtig = { m: Br(mm[0], mm[1]), b: b }, kand = [];
    kand.push({ m: Br(-mm[0], mm[1]), b: b });
    if (b !== 0) kand.push({ m: richtig.m, b: -b });
    if (mm[1] === 1 && b !== 0 && b !== mm[0]) kand.push({ m: Br(b, 1), b: mm[0] });
    kand.push({ m: richtig.m, b: b + (b >= 2 ? -2 : 2) });
    kand.push({ m: Br(-mm[0], mm[1]), b: -b + (b === 0 ? 1 : 0) });
    kand.push({ m: Br(mm[1] === 1 ? 1 : 2, mm[1] === 1 && Math.abs(mm[0]) === 1 ? 2 : 1), b: b });
    var liste = [richtig], gesehen = {};
    gesehen[richtig.m.n + '/' + richtig.m.d + '|' + richtig.b] = 1;
    kand.forEach(function (g) {
      var key = g.m.n + '/' + g.m.d + '|' + g.b;
      if (!gesehen[key] && liste.length < 4 && Math.abs(g.b) <= 4) { gesehen[key] = 1; liste.push(g); }
    });
    return liste;
  }
  function gf(g) { return function (x) { return g.m.n / g.m.d * x + g.b; }; }
  A.thema('G8', {
    kurz: 'Eine lineare Funktion hat die Form ' + m('f(x)=mx+n') + '. Die Steigung ' + m('m') + ' sagt, um wie viel der Graph pro Schritt nach rechts steigt oder fällt. Der y-Achsenabschnitt ' + m('n') + ' ist die Stelle, an der die Gerade die y-Achse schneidet.',
    beispiel: { aufgabe: 'Bestimme die Steigung der Geraden durch ' + m('P(1\\,|\\,2)') + ' und ' + m('Q(3\\,|\\,8)') + '.', loesung: m('m=\\frac{8-2}{3-1}=\\frac{6}{2}=3') },
    arten: [
      function (st) {                          /* Steigung aus zwei Punkten */
        var x1 = ganz(-5, 3), dx = ganz(1, 4), y1 = ganz(-5, 5), dy = ohneNull(-8, 8), x2 = x1 + dx, y2 = y1 + dy, mm = Br(dy, dx);
        var weg = ['m=\\frac{' + y2 + '-' + kl(y1) + '}{' + x2 + '-' + kl(x1) + '}', '=\\frac{' + dy + '}{' + dx + '}'];
        if (mm.d !== dx) weg.push('=' + brTex(mm));
        return aufgabe(st, { text: 'Bestimme die Steigung der Geraden durch die Punkte ' + m(punkt('P', x1, y1)) + ' und ' + m(punkt('Q', x2, y2)) + '.',
          schritte: [
            S('Unterschied der y-Werte berechnen', 'Rechne y-Wert von ' + m('Q') + ' minus y-Wert von ' + m('P') + '.', ganzzahl({ praefix: y2 + '-' + kl(y1) + '=', loesung: String(dy) })),
            S('Unterschied der x-Werte berechnen', 'Rechne in derselben Reihenfolge: x-Wert von ' + m('Q') + ' minus x-Wert von ' + m('P') + '.', ganzzahl({ praefix: x2 + '-' + kl(x1) + '=', loesung: String(dx) }))
          ],
          ziel: zahl({ titel: 'y-Unterschied durch x-Unterschied teilen', frage: 'Teile den Unterschied der y-Werte durch den Unterschied der x-Werte. Kürze, falls möglich.', praefix: 'm=', loesung: brTex(mm) }),
          tipps: ['Die Steigung ist „Unterschied der y-Werte geteilt durch Unterschied der x-Werte“.', m('m=\\frac{y_2-y_1}{x_2-x_1}') + '. Achte auf die Reihenfolge und die Vorzeichen.'],
          weg: weg });
      },
      function (st) {                          /* Gleichung aus Steigung und Punkt */
        var mm = aus([-4, -3, -2, -1, 1, 2, 3, 4]), x1 = ohneNull(-4, 4), y1 = ganz(-6, 6), b = y1 - mm * x1;
        return aufgabe(st, { text: 'Eine Gerade hat die Steigung ' + m('m=' + mm) + ' und verläuft durch den Punkt ' + m(punkt('P', x1, y1)) + '. Gib die Funktionsgleichung an.',
          schritte: [
            S('Steigung mal x-Koordinate rechnen', 'Ansatz: ' + m('y=mx+n') + '. Setze den Punkt ein: ' + m(y1 + '=' + mm + '\\cdot ' + kl(x1) + '+n') + '. Berechne zuerst das Produkt.', ganzzahl({ praefix: mm + '\\cdot ' + kl(x1) + '=', loesung: String(mm * x1) })),
            S('Nach n auflösen', 'Jetzt steht da ' + m(y1 + '=' + mm * x1 + '+n') + '. Löse nach ' + m('n') + ' auf.', ganzzahl({ praefix: 'n=', loesung: String(b) }))
          ],
          ziel: term({ titel: 'Funktionsgleichung aufschreiben', frage: 'Setze ' + m('m') + ' und ' + m('n') + ' in ' + m('f(x)=mx+n') + ' ein.', praefix: 'f(x)=', loesung: poly([mm, b]) }),
          tipps: ['Ansatz: ' + m('f(x)=' + summe([[mm, 'x']]) + '+n') + '. Es fehlt nur noch ' + m('n') + '.', 'Setze den Punkt ein: ' + m(y1 + '=' + mm + '\\cdot ' + kl(x1) + '+n') + ' und löse nach ' + m('n') + ' auf.'],
          weg: [y1 + '=' + mm + '\\cdot ' + kl(x1) + '+n', 'n=' + b, 'f(x)=' + poly([mm, b])] });
      },
      function (st) {                          /* Gleichung aus zwei Punkten */
        var mm = aus([-4, -3, -2, -1, 1, 2, 3, 4]), x1 = ohneNull(-4, 4), y1 = ganz(-6, 6), b = y1 - mm * x1, dx = ganz(1, 3), x2 = x1 + dx, y2 = y1 + mm * dx;
        return aufgabe(st, { text: 'Eine Gerade verläuft durch die Punkte ' + m(punkt('P', x1, y1)) + ' und ' + m(punkt('Q', x2, y2)) + '. Gib die Funktionsgleichung an.',
          schritte: [
            S('Steigung berechnen', 'Berechne ' + m('m=\\frac{y_2-y_1}{x_2-x_1}=\\frac{' + y2 + '-' + kl(y1) + '}{' + x2 + '-' + kl(x1) + '}') + '.', ganzzahl({ praefix: 'm=', loesung: String(mm) })),
            S('Punkt einsetzen und nach n auflösen', 'Setze ' + m('P') + ' in ' + m('y=mx+n') + ' ein: ' + m(y1 + '=' + mm + '\\cdot ' + kl(x1) + '+n') + '. Löse nach ' + m('n') + ' auf.', ganzzahl({ praefix: 'n=', loesung: String(b) }))
          ],
          ziel: term({ titel: 'Funktionsgleichung aufschreiben', frage: 'Setze ' + m('m') + ' und ' + m('n') + ' in ' + m('f(x)=mx+n') + ' ein.', praefix: 'f(x)=', loesung: poly([mm, b]) }),
          tipps: ['Berechne zuerst die Steigung: ' + m('m=\\frac{y_2-y_1}{x_2-x_1}') + '.', 'Setze dann einen der Punkte in ' + m('f(x)=mx+n') + ' ein und löse nach ' + m('n') + ' auf.'],
          weg: ['m=\\frac{' + y2 + '-' + kl(y1) + '}{' + x2 + '-' + kl(x1) + '}=' + mm, y1 + '=' + mm + '\\cdot ' + kl(x1) + '+n', 'n=' + b, 'f(x)=' + poly([mm, b])] });
      },
      function (st) {                          /* Term und Gerade zuordnen */
        var g = geradenWahl(), r = g[0], schritt2 = r.m.d, aend = r.m.n;
        var tex = function (q) { return 'f(x)=' + linTex(q.m, Br(q.b, 1)); };
        var weg = [{ text: 'Die Gerade schneidet die y-Achse bei ' + dezText(r.b) + ', also ist n = ' + dezText(r.b) + '.' },
                   { text: 'Pro Schritt nach rechts ändert sich der y-Wert um ' + dezText(r.m.n / r.m.d) + ', also ist das die Steigung m.' }, tex(r)];
        if (muenze()) {
          var z1 = wahl({ optionen: g.map(function (q) { return { tex: tex(q), _f: gf(q) }; }) });
          z1.titel = 'Passende Gleichung wählen'; z1.frage = 'Setze ' + m('m') + ' und ' + m('n') + ' in ' + m('f(x)=mx+n') + ' ein. Welche Gleichung ist es?';
          return aufgabe(st, { text: 'Welche Funktionsgleichung gehört zu dieser Geraden?', bild: Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: gf(r) }], titel: 'Gerade' }),
            schritte: [
              S('y-Achsenabschnitt ablesen', 'An welcher Stelle schneidet die Gerade die y-Achse?', ganzzahl({ praefix: 'n=', loesung: String(r.b) })),
              S('Steigung mit dem Steigungsdreieck bestimmen', 'Gehe von einem Gitterpunkt der Geraden ' + (schritt2 === 1 ? 'einen Schritt' : schritt2 + ' Schritte') + ' nach rechts. Um wie viel ändert sich der y-Wert? (nach unten: negativ)', ganzzahl({ praefix: '', loesung: String(aend) }))
            ],
            ziel: z1,
            tipps: ['Lies zuerst den y-Achsenabschnitt ab: Wo schneidet die Gerade die y-Achse?', 'Bestimme dann die Steigung mit einem Steigungsdreieck: ein Schritt nach rechts, wie viele nach oben oder unten?'], weg: weg });
        }
        var z2 = wahl({ optionen: g.map(function (q) { return { svg: Grafik.plot({ x: [-4, 4], y: [-4, 4], kurven: [{ f: gf(q) }], klein: true }), _f: gf(q) }; }) });
        z2.titel = 'Passenden Graphen wählen'; z2.frage = 'Welcher Graph hat diesen y-Achsenabschnitt und diese Steigung?';
        return aufgabe(st, { text: 'Welcher Graph gehört zu dieser Funktionsgleichung?', gegeben: tex(r),
          schritte: [
            S('y-Achsenabschnitt aus dem Term lesen', 'Welche Zahl im Term gibt an, wo die Gerade die y-Achse schneidet?', ganzzahl({ praefix: 'n=', loesung: String(r.b) })),
            S('Steigung deuten', 'Die Steigung ist ' + m('m=' + brTex(r.m)) + '. Steigt oder fällt die Gerade?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Sie steigt.', ok: r.m.n > 0 }, { html: 'Sie fällt.', ok: r.m.n < 0 }] }))
          ],
          ziel: z2,
          tipps: ['Der y-Achsenabschnitt ist ' + m(String(r.b)) + '. Welche Geraden schneiden die y-Achse dort?', 'Die Steigung ist ' + m(brTex(r.m)) + '. ' + (r.m.n > 0 ? 'Die Gerade steigt.' : 'Die Gerade fällt.')],
          weg: [{ text: 'Gesucht ist die Gerade, die die y-Achse bei ' + dezText(r.b) + ' schneidet und pro Schritt nach rechts um ' + dezText(Math.abs(r.m.n / r.m.d)) + (r.m.n > 0 ? ' steigt.' : ' fällt.') }] });
      }
    ]
  });

  /* ================= G9 Quadratische Funktionen ================= */
  function sTex(a, d, e) { return faktor(a) + (d === 0 ? 'x' : linf(d)) + '^2' + (e ? vz(e) : ''); }
  function pf(q) { return function (x) { return q.a * (x - q.d) * (x - q.d) + q.e; }; }
  function sWahl() {
    return wahl({ optionen: [{ tex: 'S(d\\,|\\,e)' }, { tex: 'S(-d\\,|\\,e)' }, { tex: 'S(e\\,|\\,d)' }] });
  }
  function oeffnung(a) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'nach oben geöffnet', ok: a > 0 }, { html: 'nach unten geöffnet', ok: a < 0 }] }); }
  function parabelWahl() {                    // richtige Parabel und drei falsche, alle verschieden und sichtbar
    var r = { a: aus([1, -1, 2, -2, 1, -1]), d: ganz(-3, 3), e: ganz(-3, 3) };
    var kand = [{ a: r.a, d: -r.d, e: r.e }, { a: r.a, d: r.d, e: -r.e }, { a: -r.a, d: r.d, e: r.e }, { a: r.a, d: r.e, e: r.d },
                { a: -r.a, d: -r.d, e: r.e }, { a: r.a, d: r.d + (r.d >= 1 ? -2 : 2), e: r.e }, { a: r.a, d: r.d, e: r.e + (r.e >= 1 ? -2 : 2) }];
    var liste = [r], gesehen = {};
    gesehen[r.a + '|' + r.d + '|' + r.e] = 1;
    kand.forEach(function (q) {
      var k = q.a + '|' + q.d + '|' + q.e;
      if (!gesehen[k] && liste.length < 4 && Math.abs(q.d) <= 3 && Math.abs(q.e) <= 3) { gesehen[k] = 1; liste.push(q); }
    });
    return liste;
  }
  A.thema('G9', {
    kurz: 'Der Graph einer quadratischen Funktion ist eine Parabel. In der Scheitelpunktform ' + m('f(x)=a(x-d)^2+e') + ' liest du den Scheitelpunkt ' + m('S(d\\,|\\,e)') + ' direkt ab. Ist ' + m('a>0') + ', ist die Parabel nach oben geöffnet, bei ' + m('a<0') + ' nach unten. Die Normalform ' + m('f(x)=ax^2+bx+c') + ' bekommst du durch Ausmultiplizieren, zurück geht es mit der quadratischen Ergänzung.',
    beispiel: { aufgabe: 'Gib den Scheitelpunkt von ' + m('f(x)=2(x+1)^2-3') + ' an.', loesung: m('f(x)=2(x-(-1))^2-3') + ', also ' + m('S(-1\\,|\\,-3)') + '.' },
    arten: [
      function (st) {                          /* Scheitelpunkt ablesen */
        var a = aus([1, -1, 2, -2, 3, -3, Br(1, 2), Br(-1, 2)]), d = ohneNull(-6, 6), e = ohneNull(-6, 6), f = 'f(x)=' + sTex(a, d, e);
        return aufgabe(st, { text: 'Gib den Scheitelpunkt der Parabel an.', gegeben: f,
          schritte: [S('Regel für die Scheitelpunktform wählen', 'Bei ' + m('f(x)=a(x-d)^2+e') + ' liegt der Scheitelpunkt bei …', sWahl())],
          ziel: [ganzzahl({ titel: 'x-Koordinate des Scheitelpunkts angeben', frage: 'Welche Zahl ist ' + m('d') + '? Achte auf das Vorzeichen in der Klammer.', praefix: 'x_S=', loesung: String(d) }),
                 ganzzahl({ titel: 'y-Koordinate des Scheitelpunkts angeben', frage: 'Welche Zahl ist ' + m('e') + '?', praefix: 'y_S=', loesung: String(e) })],
          tipps: ['Bei ' + m('f(x)=a(x-d)^2+e') + ' ist der Scheitelpunkt ' + m('S(d\\,|\\,e)') + '.', 'In der Klammer steht ' + m(poly([1, -d])) + '. ' + (d < 0 ? 'Aus „+' + (-d) + '“ wird ' + m('d=' + d) + '.' : 'Also ist ' + m('d=' + d) + '.')],
          weg: ['f(x)=' + faktor(a) + '\\left(x-' + kl(d) + '\\right)^2' + vz(e), 'S' + '(' + d + '\\,|\\,' + e + ')'] });
      },
      function (st) {                          /* Scheitelpunktform → Normalform */
        var a = aus([1, 1, 2, -1, -2, 3]), d = ohneNull(-5, 5), e = ohneNull(-6, 6), b2 = poly([1, -2 * d, d * d]), erg = poly([a, -2 * a * d, a * d * d + e]);
        return aufgabe(st, { text: 'Bringe die Funktionsgleichung in die Normalform ' + m('f(x)=ax^2+bx+c') + '.', gegeben: 'f(x)=' + sTex(a, d, e),
          schritte: [
            S('Klammer mit binomischer Formel auflösen', 'Löse ' + m(linf(d) + '^2') + ' mit einer binomischen Formel auf.', term({ praefix: linf(d) + '^2=', loesung: b2, form: ['ausmultipliziert', 'zusammengefasst'] })),
            a === 1 ? null : S('Mit dem Faktor multiplizieren', 'Multipliziere jeden Summanden mit ' + m(String(a)) + '.', term({ praefix: kl(a) + '\\cdot\\left(' + b2 + '\\right)=', loesung: poly([a, -2 * a * d, a * d * d]), form: ['ausmultipliziert', 'zusammengefasst'] }))
          ],
          ziel: term({ titel: 'Zahl addieren und zusammenfassen', frage: 'Addiere noch ' + m(String(e)) + ' und fasse zusammen.', praefix: 'f(x)=', loesung: erg, form: ['ausmultipliziert', 'zusammengefasst'], roh: sTex(a, d, e) }),
          tipps: ['Löse zuerst die Klammer auf: ' + m(linf(d) + '^2=' + b2) + '.', (a === 1 ? 'A' : 'Multipliziere mit ' + m(String(a)) + ' und a') + 'ddiere dann ' + m(String(e)) + '.'],
          weg: ['f(x)=' + (a === 1 ? '' : kl(a) + '\\cdot') + '\\left(' + b2 + '\\right)' + vz(e), '=' + poly([a, -2 * a * d, a * d * d]) + vz(e), '=' + erg] });
      },
      function (st) {                          /* quadratische Ergänzung */
        var h = ohneNull(-5, 5), b = 2 * h, c = ohneNull(-9, 9), e = c - h * h, erg = sTex(1, -h, e);
        return aufgabe(st, { text: 'Bringe die Funktionsgleichung mit quadratischer Ergänzung in die Scheitelpunktform und gib den Scheitelpunkt an.', gegeben: 'f(x)=' + poly([1, b, c]),
          schritte: [
            S('Zahl vor x halbieren', 'Halbiere die Zahl vor ' + m('x') + '.', ganzzahl({ praefix: '\\frac{' + b + '}{2}=', loesung: String(h) })),
            S('Quadratische Ergänzung berechnen', 'Quadriere dein Ergebnis. Diese Zahl addierst und subtrahierst du.', ganzzahl({ praefix: kl(h) + '^2=', loesung: String(h * h) })),
            S('Neue Zahl hinter der Klammer berechnen', 'Es gilt ' + m('f(x)=' + poly([1, b, h * h]) + '-' + h * h + vz(c)) + '. Die ersten drei Summanden bilden die Klammer. Berechne den Rest.', ganzzahl({ praefix: '-' + h * h + vz(c) + '=', loesung: String(e) }))
          ],
          ziel: [term({ titel: 'Scheitelpunktform aufschreiben', frage: 'Schreibe ' + m('f(x)') + ' in der Form ' + m('(x-d)^2+e') + '.', praefix: 'f(x)=', loesung: erg, form: ['scheitelform'] }),
                 ganzzahl({ titel: 'x-Koordinate des Scheitelpunkts angeben', frage: 'Lies den Scheitelpunkt ab. Wie lautet seine x-Koordinate?', praefix: 'x_S=', loesung: String(-h) }),
                 ganzzahl({ titel: 'y-Koordinate des Scheitelpunkts angeben', frage: 'Wie lautet die y-Koordinate?', praefix: 'y_S=', loesung: String(e) })],
          tipps: ['Halbiere ' + m(String(b)) + ' und quadriere: ' + m(kl(h) + '^2=' + h * h) + '. Addiere und subtrahiere diese Zahl.', m(poly([1, b, h * h]) + '=' + linf(-h) + '^2') + '. Fasse den Rest zusammen.'],
          weg: ['f(x)=' + poly([1, b, h * h]) + '-' + h * h + vz(c), '=' + erg, 'S(' + (-h) + '\\,|\\,' + e + ')'] });
      },
      function (st) {                          /* Scheitelpunktform am Graphen */
        var a = aus([1, -1, 2, -2]), d = ganz(-3, 3), e = a > 0 ? ganz(-4, 1) : ganz(-1, 4), f = pf({ a: a, d: d, e: e });
        return aufgabe(st, { text: 'Gib die Funktionsgleichung der Parabel in Scheitelpunktform an.', bild: Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: f }], punkte: [{ x: d, y: e }], titel: 'Parabel' }),
          schritte: [
            S('Scheitelpunkt ablesen: x', 'Lies die x-Koordinate des Scheitelpunkts ab.', ganzzahl({ praefix: 'x_S=', loesung: String(d) })),
            S('Scheitelpunkt ablesen: y', 'Lies die y-Koordinate des Scheitelpunkts ab.', ganzzahl({ praefix: 'y_S=', loesung: String(e) })),
            S('Streckfaktor bestimmen', 'Gehe vom Scheitelpunkt einen Schritt nach rechts. Um wie viel ändert sich der y-Wert? (nach unten: negativ)', ganzzahl({ praefix: 'a=', loesung: String(a) }))
          ],
          ziel: term({ titel: 'Funktionsgleichung aufschreiben', frage: 'Setze in ' + m('f(x)=a(x-d)^2+e') + ' ein.', praefix: 'f(x)=', loesung: sTex(a, d, e), form: ['scheitelform'] }),
          tipps: ['Lies den Scheitelpunkt ' + m('S(d\\,|\\,e)') + ' ab.', 'Gehe vom Scheitelpunkt einen Schritt nach rechts. Die Änderung des y-Werts ist ' + m('a') + '.'],
          weg: [{ text: 'Der Scheitelpunkt ist S(' + dezText(d) + ' | ' + dezText(e) + '). Einen Schritt nach rechts ändert sich der y-Wert um ' + dezText(a) + '.' }, 'f(x)=' + sTex(a, d, e)] });
      },
      function (st) {                          /* Term und Parabel zuordnen */
        var g = parabelWahl(), r = g[0];
        var tex = function (q) { return 'f(x)=' + sTex(q.a, q.d, q.e); };
        var weg = [{ text: 'Der Scheitelpunkt ist S(' + dezText(r.d) + ' | ' + dezText(r.e) + '). Die Parabel ist nach ' + (r.a > 0 ? 'oben' : 'unten') + ' geöffnet' + (Math.abs(r.a) === 2 ? ' und schmaler als die Normalparabel.' : ' und so breit wie die Normalparabel.') }, tex(r)];
        if (muenze()) {
          var z1 = wahl({ optionen: g.map(function (q) { return { tex: tex(q), _f: pf(q) }; }) });
          z1.titel = 'Passende Gleichung wählen'; z1.frage = 'Welche Gleichung hat diesen Scheitelpunkt und diese Öffnung?';
          return aufgabe(st, { text: 'Welche Funktionsgleichung gehört zu dieser Parabel?', bild: Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: pf(r) }], titel: 'Parabel' }),
            schritte: [
              S('Scheitelpunkt ablesen: x', 'Lies die x-Koordinate des Scheitelpunkts ab.', ganzzahl({ praefix: 'x_S=', loesung: String(r.d) })),
              S('Scheitelpunkt ablesen: y', 'Lies die y-Koordinate des Scheitelpunkts ab.', ganzzahl({ praefix: 'y_S=', loesung: String(r.e) })),
              S('Öffnung erkennen', 'Wie ist die Parabel geöffnet?', oeffnung(r.a))
            ],
            ziel: z1,
            tipps: ['Lies zuerst den Scheitelpunkt ab und setze ihn in ' + m('a(x-d)^2+e') + ' ein.', 'Ist die Parabel nach unten geöffnet, ist ' + m('a') + ' negativ. Ist sie schmaler als die Normalparabel, ist ' + m('|a|>1') + '.'], weg: weg });
        }
        var z2 = wahl({ optionen: g.map(function (q) { return { svg: Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: pf(q) }], klein: true }), _f: pf(q) }; }) });
        z2.titel = 'Passende Parabel wählen'; z2.frage = 'Welche Parabel hat diesen Scheitelpunkt und diese Öffnung?';
        return aufgabe(st, { text: 'Welche Parabel gehört zu dieser Funktionsgleichung?', gegeben: tex(r),
          schritte: [
            S('Scheitelpunkt aus dem Term lesen: x', 'Welche x-Koordinate hat der Scheitelpunkt? Achte auf das Vorzeichen.', ganzzahl({ praefix: 'x_S=', loesung: String(r.d) })),
            S('Öffnung deuten', 'Der Faktor vor der Klammer ist ' + m(String(r.a)) + '. Wie ist die Parabel geöffnet?', oeffnung(r.a))
          ],
          ziel: z2,
          tipps: ['Der Scheitelpunkt ist ' + m('S(' + r.d + '\\,|\\,' + r.e + ')') + '.', 'Der Faktor ' + m(String(r.a)) + ' ist ' + (r.a > 0 ? 'positiv: nach oben geöffnet.' : 'negativ: nach unten geöffnet.')],
          weg: weg });
      }
    ]
  });

  /* ================= G10 Sinus, Kosinus, Tangens ================= */
  var GRAD = '^{\\circ}';
  var SEITEN = ['Gegenkathete und Hypotenuse', 'Ankathete und Hypotenuse', 'Gegenkathete und Ankathete'], FN = ['sin', 'cos', 'tan'];
  function seitenWahl(nr) { return wahl({ festeReihenfolge: true, optionen: SEITEN.map(function (t, i) { return { html: t, ok: i === nr }; }) }); }
  function fnWahl(nr) { return wahl({ festeReihenfolge: true, optionen: FN.map(function (t, i) { return { tex: '\\' + t + '(\\alpha)', ok: i === nr }; }) }); }
  A.thema('G10', {
    kurz: 'Im rechtwinkligen Dreieck verbinden Sinus, Kosinus und Tangens einen Winkel mit zwei Seiten: ' + m('\\sin(\\alpha)=\\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}') + ', ' + m('\\cos(\\alpha)=\\frac{\\text{Ankathete}}{\\text{Hypotenuse}}') + ', ' + m('\\tan(\\alpha)=\\frac{\\text{Gegenkathete}}{\\text{Ankathete}}') + '. Damit berechnest du fehlende Seiten und Winkel.',
    beispiel: { aufgabe: 'Im rechtwinkligen Dreieck ist die Gegenkathete 3 cm und die Ankathete 4 cm lang. Bestimme ' + m('\\alpha') + '.', loesung: m('\\tan(\\alpha)=\\frac{3}{4}') + ', also ' + m('\\alpha\\approx 36{,}9' + GRAD) },
    arten: [
      function (st) {                          /* Verhältnis aufstellen */
        var nr = ganz(0, 2), fn = FN[nr], richtig = ['a/c', 'b/c', 'a/b'][nr], oben = richtig[0], unten = richtig[2];
        var name = { a: 'Gegenkathete von α', b: 'Ankathete von α', c: 'Hypotenuse' };
        var alle = ['a/c', 'b/c', 'a/b', 'b/a', 'c/a', 'c/b'].filter(function (x) { return x !== richtig; });
        var z = wahl({ optionen: [richtig].concat(H.mische(alle).slice(0, 3)).map(function (x) { var t = x.split('/'); return { tex: '\\frac{' + t[0] + '}{' + t[1] + '}' }; }) });
        z.titel = 'Bruch aufstellen'; z.frage = 'Welcher Bruch ist also gleich ' + m('\\' + fn + '(\\alpha)') + '?';
        function seite(s) { return wahl({ festeReihenfolge: true, optionen: ['a', 'b', 'c'].map(function (x) { return { tex: x, ok: x === s }; }) }); }
        return aufgabe(st, { text: 'Welcher Bruch ist gleich ' + m('\\' + fn + '(\\alpha)') + '?', bild: Grafik.dreieck({ a: 'a', b: 'b', c: 'c', winkel: 35 }),
          schritte: [
            S('Merkregel wählen', 'Welche zwei Seiten verbindet ' + m('\\' + fn + '(\\alpha)') + '? Die erste steht im Zähler, die zweite im Nenner.', seitenWahl(nr)),
            S('Seite für den Zähler finden', 'Welche Seite im Bild ist die ' + name[oben] + '?', seite(oben)),
            S('Seite für den Nenner finden', 'Welche Seite im Bild ist die ' + name[unten] + '?', seite(unten))
          ],
          ziel: z,
          tipps: ['Bestimme zuerst: Welche Seite ist die Gegenkathete von α, welche die Ankathete, welche die Hypotenuse?', ['Sinus: Gegenkathete durch Hypotenuse.', 'Kosinus: Ankathete durch Hypotenuse.', 'Tangens: Gegenkathete durch Ankathete.'][nr]],
          weg: [{ text: 'a ist die Gegenkathete von α, b die Ankathete und c die Hypotenuse.' }, '\\' + fn + '(\\alpha)=\\frac{' + oben + '}{' + unten + '}'] });
      },
      function (st) {                          /* Seitenlänge berechnen */
        var al = ganz(20, 70), L = ganz(3, 12), fall = ganz(1, 4), rad = al * Math.PI / 180, w, o, gl, name, nr, falsch, rech, tipp;
        if (fall === 1) { w = L * Math.sin(rad); nr = 0; name = 'a'; o = { c: L + ' cm', a: 'a = ?', hervor: ['a', 'c'] }; gl = '\\sin(' + al + GRAD + ')=\\frac{a}{' + L + '}'; rech = 'a=' + L + '\\cdot \\sin(' + al + GRAD + ')'; falsch = ['a=\\frac{' + L + '}{\\sin(' + al + GRAD + ')}', 'a=\\frac{\\sin(' + al + GRAD + ')}{' + L + '}']; tipp = 'Gegeben ist die Hypotenuse, gesucht die Gegenkathete. Dazu passt der Sinus.'; }
        else if (fall === 2) { w = L * Math.cos(rad); nr = 1; name = 'b'; o = { c: L + ' cm', b: 'b = ?', hervor: ['b', 'c'] }; gl = '\\cos(' + al + GRAD + ')=\\frac{b}{' + L + '}'; rech = 'b=' + L + '\\cdot \\cos(' + al + GRAD + ')'; falsch = ['b=\\frac{' + L + '}{\\cos(' + al + GRAD + ')}', 'b=\\frac{\\cos(' + al + GRAD + ')}{' + L + '}']; tipp = 'Gegeben ist die Hypotenuse, gesucht die Ankathete. Dazu passt der Kosinus.'; }
        else if (fall === 3) { w = L * Math.tan(rad); nr = 2; name = 'a'; o = { b: L + ' cm', a: 'a = ?', hervor: ['a', 'b'] }; gl = '\\tan(' + al + GRAD + ')=\\frac{a}{' + L + '}'; rech = 'a=' + L + '\\cdot \\tan(' + al + GRAD + ')'; falsch = ['a=\\frac{' + L + '}{\\tan(' + al + GRAD + ')}', 'a=\\frac{\\tan(' + al + GRAD + ')}{' + L + '}']; tipp = 'Gegeben ist die Ankathete, gesucht die Gegenkathete. Dazu passt der Tangens.'; }
        else { w = L / Math.sin(rad); nr = 0; name = 'c'; o = { a: L + ' cm', c: 'c = ?', hervor: ['a', 'c'] }; gl = '\\sin(' + al + GRAD + ')=\\frac{' + L + '}{c}'; rech = 'c=\\frac{' + L + '}{\\sin(' + al + GRAD + ')}'; falsch = ['c=' + L + '\\cdot \\sin(' + al + GRAD + ')', 'c=\\frac{\\sin(' + al + GRAD + ')}{' + L + '}']; tipp = 'Gegeben ist die Gegenkathete, gesucht die Hypotenuse. Dazu passt der Sinus.'; }
        o.alpha = al + '°'; o.winkel = al;
        return aufgabe(st, { text: 'Berechne die gesuchte Seitenlänge. Runde auf eine Nachkommastelle.', bild: Grafik.dreieck(o),
          schritte: [
            S('Beteiligte Seiten benennen', 'Welche Rollen haben die beiden markierten Seiten (gegeben und gesucht) für den Winkel ' + m('\\alpha') + '?', seitenWahl(nr)),
            S('Winkelfunktion wählen', 'Welche Winkelfunktion verbindet genau diese beiden Seiten?', fnWahl(nr)),
            S('Nach der gesuchten Seite auflösen', 'Die Gleichung lautet ' + m(gl) + '. Wie sieht sie aus, wenn du nach ' + m(name) + ' auflöst?', wahl({ optionen: [{ tex: rech }, { tex: falsch[0] }, { tex: falsch[1] }] }))
          ],
          ziel: gerundet({ titel: 'Mit dem Taschenrechner ausrechnen', frage: 'Rechne aus (Taschenrechner im Grad-Modus) und runde auf eine Nachkommastelle.', praefix: name + '\\approx', einheit: 'cm', loesung: dez(w, 1), toleranz: 0.06 }),
          tipps: [tipp, 'Stelle die Gleichung auf: ' + m(gl) + '. Löse nach der gesuchten Seite auf. Der Taschenrechner muss auf Grad (DEG) stehen.'],
          weg: [gl, rech, name + '\\approx ' + dez(w, 1) + '\\,\\text{cm}'] });
      },
      function (st) {                          /* Winkel berechnen */
        var fall = ganz(1, 3), a, b, c, w, gl, o, nr, bruch;
        if (fall === 1) { a = ganz(2, 9); b = ganz(2, 9); w = Math.atan(a / b); nr = 2; bruch = '\\frac{' + a + '}{' + b + '}'; o = { a: a + ' cm', b: b + ' cm', hervor: ['a', 'b'] }; }
        else if (fall === 2) { a = ganz(2, 8); c = a + ganz(1, 5); w = Math.asin(a / c); nr = 0; bruch = '\\frac{' + a + '}{' + c + '}'; o = { a: a + ' cm', c: c + ' cm', hervor: ['a', 'c'] }; }
        else { b = ganz(2, 8); c = b + ganz(1, 5); w = Math.acos(b / c); nr = 1; bruch = '\\frac{' + b + '}{' + c + '}'; o = { b: b + ' cm', c: c + ' cm', hervor: ['b', 'c'] }; }
        var grad = w * 180 / Math.PI, fn = FN[nr];
        gl = ['\\' + fn + '(\\alpha)=' + bruch, '\\alpha=\\' + fn + '^{-1}\\left(' + bruch + '\\right)'];
        o.alpha = 'α'; o.winkel = Math.max(18, Math.min(72, grad));
        return aufgabe(st, { text: 'Berechne den Winkel ' + m('\\alpha') + '. Runde auf eine Nachkommastelle.', bild: Grafik.dreieck(o),
          schritte: [
            S('Gegebene Seiten benennen', 'Welche Rollen haben die beiden gegebenen Seiten für den Winkel ' + m('\\alpha') + '?', seitenWahl(nr)),
            S('Winkelfunktion wählen', 'Welche Winkelfunktion verbindet genau diese beiden Seiten?', fnWahl(nr)),
            S('Umkehrfunktion wählen', 'Es gilt ' + m(gl[0]) + '. Wie kommst du von diesem Wert zum Winkel?', wahl({ optionen: [{ tex: gl[1] }, { tex: '\\alpha=\\' + fn + '\\left(' + bruch + '\\right)' }, { tex: '\\alpha=\\frac{1}{\\' + fn + '\\left(' + bruch + '\\right)}' }] }))
          ],
          ziel: gerundet({ titel: 'Mit dem Taschenrechner ausrechnen', frage: 'Rechne aus (Taschenrechner im Grad-Modus) und runde auf eine Nachkommastelle.', praefix: '\\alpha\\approx', einheit: '°', loesung: dez(grad, 1), toleranz: 0.06 }),
          tipps: ['Welche beiden Seiten sind gegeben? Wähle dazu Sinus, Kosinus oder Tangens.', 'Stelle die Gleichung auf: ' + m(gl[0]) + '. Den Winkel liefert die Umkehrtaste des Taschenrechners (Grad-Modus).'],
          weg: [gl[0], gl[1], '\\alpha\\approx ' + dez(grad, 1) + GRAD] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));

/* Übernahme in den Sek-I-Lückenfinder: die Oberstufen-Grundlagen bekommen die Nummern des Sek-I-Katalogs. */
(function (A) {
  'use strict';
  var neu = { G1: '8.1', G2: '8.4', G3: '9.8', G5: '8.2', G6: '10.2', G7: '9.3', G8: '9.4', G9: '10.1', G10: '10.3' };
  Object.keys(neu).forEach(function (g) { A.THEMEN[neu[g]] = A.THEMEN[g]; delete A.THEMEN[g]; });
  delete A.THEMEN.G4;
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
