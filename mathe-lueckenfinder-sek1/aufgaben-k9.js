/* Aufgaben – Klasse 9: 9.1, 9.2, 9.5 bis 9.7, 9.9 bis 9.13 (Schulinterner Lehrplan Jg. 9 G/E, Westermann Mathematik 9).
   9.3, 9.4 und 9.8 kommen aus aufgaben-grundlagen.js. */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, mische = H.mische, m = H.m, runde = H.runde,
      summe = H.summe, term = H.term, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Br = H.Br, brTex = H.brTex,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, bzahl = U.bzahl, rund = U.rund, jaNein = U.jaNein, textWahl = U.textWahl;
  var PI = Math.PI, PITEXT = ' Rechne mit der π-Taste und runde erst am Ende auf eine Nachkommastelle.';
  function vz(x) { return x < 0 ? '-' + tz(-x) : '+' + tz(x); }
  function k(x) { return x < 0 ? '(' + tz(x) + ')' : tz(x); }
  function lin(mm, n) { return summe([[mm, 'x'], [n, '']]); }

  /* ================= 9.1 Maßstab ================= */
  A.thema('9.1', {
    kurz: 'Der Maßstab 1 : 25 000 bedeutet: 1 cm auf der Karte sind 25 000 cm = 250 m in Wirklichkeit. Bei einer Verkleinerung steht die 1 vorn, bei einer Vergrößerung hinten (5 : 1 heißt: im Bild fünfmal so groß). Rechne zuerst in cm und wandle dann in m oder km um.',
    beispiel: { aufgabe: 'Karte 1 : 50 000, Strecke 3 cm.', loesung: m('3\\cdot 50\\,000=150\\,000') + ' cm = 1,5 km.' },
    arten: [
      function (st) {                          /* Karte -> Wirklichkeit */
        var M = aus([10000, 20000, 25000, 50000, 100000]), c = ganz(2, 16) / 2, cm = runde(c * M, 2), km = runde(cm / 100000, 3);
        return aufgabe(st, { text: 'Auf einer Wanderkarte im Maßstab 1 : ' + tt(M) + ' ist ein Weg ' + tt(c) + ' cm lang. Wie lang ist er in Wirklichkeit?',
          schritte: [S('In Zentimetern', 'Wie viele Zentimeter sind das in Wirklichkeit?', dzahl({ praefix: tz(c) + '\\cdot ' + tz(M) + '=', loesung: cm, einheit: 'cm' }))],
          ziel: dzahl({ titel: 'In Kilometern', frage: 'Wandle in km um (1 km = 100 000 cm).', loesung: km, einheit: 'km' }),
          tipps: ['1 cm auf der Karte sind ' + tt(M) + ' cm in Wirklichkeit.', 'Von cm zu km: durch 100 000.'],
          weg: [tz(c) + '\\cdot ' + tz(M) + '=' + tz(cm) + '\\text{ cm}=' + tz(km) + '\\text{ km}'] });
      },
      function (st) {                          /* Wirklichkeit -> Plan */
        var M = aus([50, 100, 200, 500]), real = ganz(2, 30) * (M / 50), plan = real * 100 / M;
        return aufgabe(st, { text: 'Ein Garten ist ' + real + ' m lang. Wie lang ist er auf einem Plan im Maßstab 1 : ' + M + '?',
          schritte: [S('In Zentimetern', 'Wandle ' + real + ' m in cm um.', ganzzahl({ loesung: String(real * 100), einheit: 'cm' }))],
          ziel: dzahl({ titel: 'Länge auf dem Plan', frage: 'Teile durch ' + M + '.', praefix: tz(real * 100) + ':' + M + '=', loesung: plan, einheit: 'cm' }),
          tipps: ['Auf dem Plan ist alles ' + M + '-mal kleiner.', '1 m = 100 cm.'],
          weg: [real + '\\text{ m}=' + tz(real * 100) + '\\text{ cm}', tz(real * 100) + ':' + M + '=' + tz(plan) + '\\text{ cm}'] });
      },
      function (st) {                          /* Vergrößerung */
        var M = aus([5, 10, 20, 50]), real = ganz(2, 9) / (M >= 20 ? 10 : 1) , bild = runde(real * M, 2);
        return aufgabe(st, { text: 'In einem Biologiebuch ist ein Käfer im Maßstab ' + M + ' : 1 abgebildet. Im Bild ist er ' + tt(bild) + ' mm lang. Wie lang ist der Käfer wirklich?',
          schritte: [S('Bedeutung', 'Was bedeutet ' + M + ' : 1?', textWahl(['Das Bild ist ' + M + '-mal so groß wie in Wirklichkeit.', 'Das Bild ist ' + M + '-mal so klein wie in Wirklichkeit.'], 0))],
          ziel: dzahl({ titel: 'Wirkliche Länge', frage: 'Berechne die wirkliche Länge.', praefix: tz(bild) + ':' + M + '=', loesung: runde(real, 3), einheit: 'mm' }),
          tipps: ['Vergrößerung: Die größere Zahl steht vorn.', 'Teile die Bildlänge durch ' + M + '.'],
          weg: [tz(bild) + ':' + M + '=' + tz(runde(real, 3)) + '\\text{ mm}'] });
      }
    ]
  });

  /* ================= 9.2 Ähnliche Figuren ================= */
  A.thema('9.2', {
    kurz: 'Zwei Figuren sind ähnlich, wenn sie gleich große Winkel haben und alle Längen mit demselben Faktor k vergrößert oder verkleinert sind. Den Faktor findest du über zwei einander entsprechende Seiten: ' + m('k=\\frac{\\text{neue Länge}}{\\text{alte Länge}}') + '. Damit berechnest du fehlende Längen, zum Beispiel Höhen über die Schattenlänge.',
    beispiel: { aufgabe: 'Ein 2 m hoher Stab wirft 3 m Schatten, ein Baum zur selben Zeit 12 m. Wie hoch ist der Baum?', loesung: m('k=12:3=4') + ', Höhe ' + m('2\\cdot 4=8') + ' m.' },
    ekurs: 'Im E-Kurs nutzt du dafür die zentrische Streckung und die Strahlensätze: Werden zwei Strahlen mit gemeinsamem Anfangspunkt von zwei Parallelen geschnitten, so stehen die Abschnitte auf den Strahlen und die Parallelenabschnitte im selben Verhältnis.',
    arten: [
      function (st) {                          /* Streckfaktor und fehlende Seite */
        var a = ganz(2, 8), b = ganz(2, 8), kf = aus([1.5, 2, 2.5, 3, 0.5]), a2 = runde(a * kf, 2), b2 = runde(b * kf, 2);
        var bild = B.vieleck({ punkte: [[0, 0], [a, 0], [a, b], [0, b]], seiten: ['a = ' + a + ' cm', 'b = ' + b + ' cm', null, null], rechte: [0, 1, 2, 3], titel: 'Rechteck' });
        return aufgabe(st, { text: 'Ein Rechteck mit a = ' + a + ' cm und b = ' + b + ' cm wird ähnlich ' + (kf > 1 ? 'vergrößert' : 'verkleinert') + '. Die neue Seite a\' ist ' + tt(a2) + ' cm lang. Wie lang ist b\'?', bild: bild,
          schritte: [S('Faktor', 'Bestimme den Faktor k.', dzahl({ praefix: 'k=' + tz(a2) + ':' + a + '=', loesung: kf }))],
          ziel: dzahl({ titel: 'Neue Seite', frage: 'Berechne b\'.', praefix: 'b\'=' + b + '\\cdot ' + tz(kf) + '=', loesung: b2, einheit: 'cm' }),
          tipps: ['Alle Längen werden mit demselben k multipliziert.', 'k = neue Länge : alte Länge.'],
          weg: ['k=' + tz(a2) + ':' + a + '=' + tz(kf), 'b\'=' + b + '\\cdot ' + tz(kf) + '=' + tz(b2) + '\\text{ cm}'] });
      },
      function (st) {                          /* Schatten */
        var h1 = aus([1, 1.5, 2]), s1 = aus([1, 1.5, 2, 2.5, 3]), kf = ganz(3, 12), s2 = runde(s1 * kf, 2), h2 = runde(h1 * kf, 2);
        return aufgabe(st, { text: 'Ein ' + tt(h1) + ' m hoher Stab wirft einen ' + tt(s1) + ' m langen Schatten. Ein Baum wirft zur selben Zeit einen ' + tt(s2) + ' m langen Schatten. Wie hoch ist der Baum?',
          schritte: [S('Faktor', 'Wie oft passt der Stabschatten in den Baumschatten?', dzahl({ praefix: tz(s2) + ':' + tz(s1) + '=', loesung: kf }))],
          ziel: dzahl({ titel: 'Höhe des Baumes', frage: 'Multipliziere die Stabhöhe mit diesem Faktor.', praefix: tz(h1) + '\\cdot ' + kf + '=', loesung: h2, einheit: 'm' }),
          tipps: ['Stab und Baum mit ihren Schatten bilden ähnliche Dreiecke.', 'Der Baum ist so oft höher als der Stab, wie sein Schatten länger ist.'],
          weg: ['k=' + tz(s2) + ':' + tz(s1) + '=' + kf, 'h=' + tz(h1) + '\\cdot ' + kf + '=' + tz(h2) + '\\text{ m}'] });
      },
      function (st) {                          /* ähnlich oder nicht */
        var a = ganz(2, 6), b = a + ganz(1, 4), kf = aus([2, 3, 1.5]), ja = Math.random() < 0.5, a2 = runde(a * kf, 2), b2 = ja ? runde(b * kf, 2) : runde(b * kf + aus([1, -1]), 2);
        return aufgabe(st, { text: 'Rechteck 1 hat die Seiten ' + a + ' cm und ' + b + ' cm. Rechteck 2 hat die Seiten ' + tt(a2) + ' cm und ' + tt(b2) + ' cm. Sind die Rechtecke ähnlich?',
          schritte: [S('Erster Faktor', 'Berechne ' + m(tz(a2) + ':' + a) + '.', dzahl({ loesung: kf })),
                     S('Zweiter Faktor', 'Berechne ' + m(tz(b2) + ':' + b) + '. Runde auf zwei Nachkommastellen.', rund({ loesung: b2 / b }, 2))],
          ziel: wahl({ titel: 'Entscheiden', frage: 'Sind die Rechtecke ähnlich?', festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }),
          tipps: ['Ähnlich heißt: Beide Seiten werden mit demselben Faktor gestreckt.', 'Vergleiche die beiden Faktoren.'],
          weg: [{ text: ja ? 'Beide Faktoren sind ' + tt(kf) + ': ähnlich.' : 'Die Faktoren sind verschieden: nicht ähnlich.' }] });
      }
    ]
  });

  /* ================= 9.5 Nullstellen und Werte linearer Funktionen ================= */
  A.thema('9.5', {
    kurz: 'Die Nullstelle ist die Stelle, an der der Graph die x-Achse schneidet. Du findest sie, indem du ' + m('f(x)=0') + ' setzt und nach x auflöst. Genauso findest du die Stelle zu einem bestimmten Funktionswert: ' + m('f(x)=c') + ' setzen und lösen.',
    beispiel: { aufgabe: 'Nullstelle von ' + m('f(x)=2x-6') + '.', loesung: m('2x-6=0') + ', ' + m('2x=6') + ', ' + m('x=3') + '.' },
    arten: [
      function (st) {                          /* Nullstelle */
        var mm = ohneNull(-6, 6), x0 = ohneNull(-8, 8), n = -mm * x0;
        return aufgabe(st, { text: 'Berechne die Nullstelle der Funktion.', gegeben: 'f(x)=' + lin(mm, n),
          schritte: [S('Ansatz', 'Setze f(x) = 0 und bringe die Zahl nach rechts. Was steht rechts?', ganzzahl({ praefix: summe([[mm, 'x']]) + '=', loesung: String(-n) }))],
          ziel: ganzzahl({ titel: 'Nullstelle', frage: 'Teile durch ' + mm + '.', praefix: 'x=', loesung: String(x0) }),
          tipps: ['Nullstelle: f(x) = 0.', 'Zuerst ' + (n < 0 ? '+' + tz(-n) : '−' + tz(n)) + ' auf beiden Seiten, dann durch ' + tz(mm) + '.'],
          weg: [lin(mm, n) + '=0', summe([[mm, 'x']]) + '=' + (-n), 'x=' + x0] });
      },
      function (st) {                          /* Stelle zu Wert */
        var mm = ohneNull(-5, 5), n = ohneNull(-9, 9), x0 = ohneNull(-8, 8), c = mm * x0 + n;
        return aufgabe(st, { text: 'An welcher Stelle hat die Funktion den Wert ' + tt(c) + '?', gegeben: 'f(x)=' + lin(mm, n),
          schritte: [S('Gleichung', 'Setze ' + m(lin(mm, n) + '=' + c) + ' und bringe die Zahl nach rechts.', ganzzahl({ praefix: summe([[mm, 'x']]) + '=', loesung: String(c - n) }))],
          ziel: ganzzahl({ titel: 'Stelle', frage: 'Löse nach x auf.', praefix: 'x=', loesung: String(x0) }),
          tipps: ['Setze f(x) gleich ' + tt(c) + '.', 'Löse wie eine lineare Gleichung.'],
          weg: [lin(mm, n) + '=' + c, summe([[mm, 'x']]) + '=' + (c - n), 'x=' + x0] });
      },
      function (st) {                          /* Tarifvergleich */
        var d = aus([0.05, 0.1, 0.2]), x0 = ganz(1, 6) * 20, a1 = ganz(3, 12), a2 = a1 + runde(d * x0, 2), p2 = ganz(1, 4) / 10, p1 = runde(p2 + d, 2);
        return aufgabe(st, { text: 'Tarif A kostet ' + a1 + ' € im Monat plus ' + tt(p1) + ' € pro Minute. Tarif B kostet ' + a2 + ' € im Monat plus ' + tt(p2) + ' € pro Minute. Bei wie vielen Minuten kosten beide Tarife gleich viel?',
          schritte: [S('Gleichung', 'Setze beide Kosten gleich. Welche Gleichung passt?', wahl({ optionen: [{ tex: a1 + '+' + tz(p1) + 'x=' + a2 + '+' + tz(p2) + 'x', ok: true }, { tex: a1 + 'x+' + tz(p1) + '=' + a2 + 'x+' + tz(p2) }, { tex: a1 + '+' + tz(p2) + 'x=' + a2 + '+' + tz(p1) + 'x' }] })),
                     S('Umformen', 'Bringe alle x nach links und die Zahlen nach rechts. Was steht vor dem x?', dzahl({ praefix: '\\square\\cdot x=' + (a2 - a1) + '\\quad\\square=', loesung: d }))],
          ziel: ganzzahl({ titel: 'Gleichstand', frage: 'Bei wie vielen Minuten kosten beide gleich viel? Ab da ist B günstiger.', praefix: 'x=', loesung: String(x0), einheit: 'min' }),
          tipps: ['Kosten = Grundgebühr + Preis pro Minute · x.', 'Gleichsetzen und lösen.'],
          weg: [a1 + '+' + tz(p1) + 'x=' + a2 + '+' + tz(p2) + 'x', tz(runde(p1 - p2, 2)) + 'x=' + (a2 - a1), 'x=' + x0] });
      }
    ]
  });

  /* ================= 9.6 Lineare Gleichungssysteme (E) ================= */
  A.thema('9.6', {
    kurz: 'Ein lineares Gleichungssystem besteht aus zwei Gleichungen mit zwei Variablen. Die Lösung ist ein Zahlenpaar (x | y), das beide Gleichungen erfüllt, also der Schnittpunkt der beiden Geraden. Lösungsverfahren: Gleichsetzen, Einsetzen oder Addieren.',
    beispiel: { aufgabe: m('y=2x+1') + ' und ' + m('y=-x+7') + '.', loesung: m('2x+1=-x+7') + ', ' + m('x=2') + ', ' + m('y=5') + '.' },
    arten: [
      function (st) {                          /* Gleichsetzen */
        var x = ohneNull(-5, 5), y = ohneNull(-6, 6), m1 = ohneNull(-4, 4), m2; do { m2 = ohneNull(-4, 4); } while (m2 === m1);
        var n1 = y - m1 * x, n2 = y - m2 * x;
        return aufgabe(st, { text: 'Löse das Gleichungssystem mit dem Gleichsetzungsverfahren.', gegeben: '\\begin{array}{l}\\text{I: } y=' + lin(m1, n1) + '\\\\\\text{II: } y=' + lin(m2, n2) + '\\end{array}',
          schritte: [S('Gleichsetzen', 'Setze die rechten Seiten gleich und bringe alles mit x nach links.', ganzzahl({ praefix: summe([[m1 - m2, 'x']]) + '=', loesung: String(n2 - n1) }))],
          ziel: [ganzzahl({ titel: 'x berechnen', frage: 'Löse nach x auf.', praefix: 'x=', loesung: String(x) }), ganzzahl({ titel: 'y berechnen', frage: 'Setze x in Gleichung I ein.', praefix: 'y=', loesung: String(y) })],
          tipps: ['Beide Gleichungen beginnen mit y = …, also: rechte Seiten gleichsetzen.', 'Danach x in eine der Gleichungen einsetzen.'],
          weg: [lin(m1, n1) + '=' + lin(m2, n2), 'x=' + x, 'y=' + y] });
      },
      function (st) {                          /* Einsetzen */
        var x = ohneNull(-5, 5), y = ohneNull(-6, 6), mm = ohneNull(-3, 3), n = y - mm * x, a = ganz(1, 4), b = ganz(1, 4) * aus([1, -1]), c = a * x + b * y;
        if (a + b * mm === 0) a += 1, c = a * x + b * y;
        return aufgabe(st, { text: 'Löse das Gleichungssystem mit dem Einsetzungsverfahren.', gegeben: '\\begin{array}{l}\\text{I: } y=' + lin(mm, n) + '\\\\\\text{II: } ' + summe([[a, 'x'], [b, 'y']]) + '=' + c + '\\end{array}',
          schritte: [S('Einsetzen', 'Setze I in II ein, fasse zusammen und bringe die Zahl nach rechts.', ganzzahl({ praefix: summe([[a + b * mm, 'x']]) + '=', loesung: String(c - b * n) }))],
          ziel: [ganzzahl({ titel: 'x berechnen', frage: 'Löse nach x auf.', praefix: 'x=', loesung: String(x) }), ganzzahl({ titel: 'y berechnen', frage: 'Setze x in Gleichung I ein.', praefix: 'y=', loesung: String(y) })],
          tipps: ['Ersetze y in Gleichung II durch ' + m(lin(mm, n)) + ' (mit Klammer).', 'Klammer auflösen, zusammenfassen, lösen.'],
          weg: [summe([[a, 'x']]) + vz(b) + '(' + lin(mm, n) + ')=' + c, 'x=' + x, 'y=' + y] });
      },
      function (st) {                          /* Addieren */
        var x = ganz(1, 12), y = ganz(1, 12), s = x + y, d = x - y;
        return aufgabe(st, { text: 'Die Summe zweier Zahlen ist ' + s + ', ihre Differenz ist ' + d + '. Löse mit dem Additionsverfahren.', gegeben: '\\begin{array}{l}\\text{I: } x+y=' + s + '\\\\\\text{II: } x-y=' + d + '\\end{array}',
          schritte: [S('Addieren', 'Addiere I und II. Was ergibt sich für 2x?', ganzzahl({ praefix: '2x=', loesung: String(s + d) }))],
          ziel: [ganzzahl({ titel: 'x berechnen', frage: 'Berechne x.', praefix: 'x=', loesung: String(x) }), ganzzahl({ titel: 'y berechnen', frage: 'Setze x in Gleichung I ein.', praefix: 'y=', loesung: String(y) })],
          tipps: ['Beim Addieren fällt y weg, weil +y und −y sich aufheben.', 'Danach in I einsetzen.'],
          weg: ['2x=' + (s + d), 'x=' + x, 'y=' + s + '-' + x + '=' + y] });
      }
    ]
  });

  /* ================= 9.7 Zehnerpotenzen ================= */
  function wiss(v, e) { return tz(v) + '\\cdot 10^{' + e + '}'; }
  A.thema('9.7', {
    kurz: 'Große und kleine Zahlen schreibt man kurz mit Zehnerpotenzen: ' + m('3\\,400\\,000=3{,}4\\cdot 10^{6}') + ' und ' + m('0{,}00052=5{,}2\\cdot 10^{-4}') + '. Die Zahl vor der Zehnerpotenz liegt zwischen 1 und 10. Der Exponent sagt, um wie viele Stellen das Komma verschoben wird: positiv bei großen, negativ bei kleinen Zahlen.',
    beispiel: { aufgabe: 'Schreibe 72 000 000 mit Zehnerpotenz.', loesung: m('7{,}2\\cdot 10^{7}') },
    arten: [
      function (st) {                          /* große Zahl */
        var v = runde(ganz(11, 99) / 10, 1), e = ganz(4, 9), zahl = Math.round(v * Math.pow(10, e));
        return aufgabe(st, { text: 'Schreibe die Zahl mit einer Zehnerpotenz.', gegeben: tz(zahl),
          schritte: [S('Zahl vorn', 'Welche Zahl zwischen 1 und 10 steht vor der Zehnerpotenz?', dzahl({ loesung: v }))],
          ziel: ganzzahl({ titel: 'Exponent', frage: 'Um wie viele Stellen rückt das Komma? Gib den Exponenten an.', praefix: tz(v) + '\\cdot 10^{\\square}\\quad \\square=', loesung: String(e) }),
          tipps: ['Setze das Komma hinter die erste Ziffer.', 'Zähle die Stellen bis zum Ende der Zahl.'],
          weg: [tz(zahl) + '=' + wiss(v, e)] });
      },
      function (st) {                          /* kleine Zahl */
        var v = runde(ganz(11, 99) / 10, 1), e = -ganz(2, 7), zahl = runde(v * Math.pow(10, e), 12);
        return aufgabe(st, { text: 'Schreibe die Zahl mit einer Zehnerpotenz.', gegeben: tz(zahl, 12),
          schritte: [S('Zahl vorn', 'Welche Zahl zwischen 1 und 10 steht vor der Zehnerpotenz?', dzahl({ loesung: v }))],
          ziel: ganzzahl({ titel: 'Exponent', frage: 'Um wie viele Stellen rückt das Komma nach rechts? Gib den (negativen) Exponenten an.', praefix: tz(v) + '\\cdot 10^{\\square}\\quad \\square=', loesung: String(e) }),
          tipps: ['Bei kleinen Zahlen ist der Exponent negativ.', 'Zähle, wie weit das Komma nach rechts rücken muss, bis eine Zahl zwischen 1 und 10 entsteht.'],
          weg: [tz(zahl, 12) + '=' + wiss(v, e)] });
      },
      function (st) {                          /* Zehnerpotenz -> Zahl */
        var v = runde(ganz(11, 99) / 10, 1), e = aus([3, 4, 5, 6, -2, -3]), zahl = runde(v * Math.pow(10, e), 10);
        return aufgabe(st, { text: 'Schreibe als Dezimalzahl ohne Zehnerpotenz.', gegeben: wiss(v, e),
          schritte: [S('Richtung', 'In welche Richtung rückt das Komma?', textWahl(['nach rechts (die Zahl wird größer)', 'nach links (die Zahl wird kleiner)'], e > 0 ? 0 : 1))],
          ziel: dzahl({ titel: 'Zahl', frage: 'Schreibe die Zahl aus.', loesung: zahl }),
          tipps: ['Der Exponent ' + e + ' sagt: Komma um ' + Math.abs(e) + ' Stellen verschieben.', e > 0 ? 'Fehlende Stellen füllst du mit Nullen auf.' : 'Vorne kommen Nullen dazu.'],
          weg: [wiss(v, e) + '=' + tz(zahl)] });
      }
    ]
  });

  /* ================= 9.9 Quadratwurzeln ================= */
  A.thema('9.9', {
    kurz: 'Die Quadratwurzel ' + m('\\sqrt{a}') + ' ist die nicht negative Zahl, die mit sich selbst multipliziert a ergibt: ' + m('\\sqrt{49}=7') + ', weil ' + m('7\\cdot 7=49') + '. Aus negativen Zahlen gibt es keine Quadratwurzel. Liegt a zwischen zwei Quadratzahlen, liegt ' + m('\\sqrt{a}') + ' zwischen deren Wurzeln.',
    beispiel: { aufgabe: m('\\sqrt{0{,}36}') + ' und ' + m('\\sqrt{1600}'), loesung: m('0{,}6') + ' und ' + m('40') },
    arten: [
      function (st) {                          /* Wurzel aus Quadratzahl mal 100 */
        var w = ganz(2, 15), f = aus([1, 100, 10000]), a = w * w * f;
        return aufgabe(st, { text: 'Berechne ohne Taschenrechner.', gegeben: '\\sqrt{' + tz(a) + '}',
          schritte: [S('Kern', 'Berechne ' + m('\\sqrt{' + w * w + '}') + '.', ganzzahl({ loesung: String(w) }))],
          ziel: ganzzahl({ titel: 'Wurzel', frage: 'Berechne ' + m('\\sqrt{' + tz(a) + '}') + '.', loesung: String(w * Math.sqrt(f)) }),
          tipps: ['Prüfe mit dem Quadrat: Welche Zahl mal sich selbst ergibt ' + tt(a) + '?', f > 1 ? 'Zwei Nullen unter der Wurzel ergeben eine Null im Ergebnis.' : 'Kleines Einmaleins rückwärts.'],
          weg: ['\\sqrt{' + tz(a) + '}=' + w * Math.sqrt(f)] });
      },
      function (st) {                          /* Wurzel aus Dezimalzahl */
        var w = ganz(1, 12), f = aus([100, 10000]), a = runde(w * w / f, 6), erg = runde(w / Math.sqrt(f), 4);
        return aufgabe(st, { text: 'Berechne ohne Taschenrechner.', gegeben: '\\sqrt{' + tz(a) + '}',
          schritte: [S('Ohne Komma', 'Berechne ' + m('\\sqrt{' + w * w + '}') + '.', ganzzahl({ loesung: String(w) }))],
          ziel: dzahl({ titel: 'Wurzel', frage: 'Setze das Komma richtig.', loesung: erg }),
          tipps: ['Das Ergebnis hat halb so viele Nachkommastellen wie die Zahl unter der Wurzel.', 'Probe: ' + m(tz(erg) + '\\cdot ' + tz(erg) + '=' + tz(a)) + '.'],
          weg: ['\\sqrt{' + tz(a) + '}=' + tz(erg)] });
      },
      function (st) {                          /* zwischen welchen Zahlen + runden */
        var w; do { w = ganz(5, 150); } while (Math.sqrt(w) === Math.floor(Math.sqrt(w)));
        var u = Math.floor(Math.sqrt(w));
        return aufgabe(st, { text: 'Zwischen welchen beiden natürlichen Zahlen liegt ' + m('\\sqrt{' + w + '}') + '? Bestimme den Wert danach mit dem Taschenrechner.',
          schritte: [S('Untere Zahl', 'Welche ist die größte natürliche Zahl, deren Quadrat kleiner als ' + w + ' ist?', ganzzahl({ loesung: String(u) })),
                     S('Obere Zahl', 'Welche ist die nächstgrößere?', ganzzahl({ loesung: String(u + 1) }))],
          ziel: rund({ titel: 'Wert', frage: 'Gib ' + m('\\sqrt{' + w + '}') + ' auf zwei Nachkommastellen gerundet an.', loesung: Math.sqrt(w) }, 2),
          tipps: ['Quadratzahlen: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144 …', m(u + '^2=' + u * u) + ' und ' + m((u + 1) + '^2=' + (u + 1) * (u + 1)) + '.'],
          weg: [u + '<\\sqrt{' + w + '}<' + (u + 1), '\\sqrt{' + w + '}\\approx ' + tz(Math.sqrt(w), 2)] });
      }
    ]
  });

  /* ================= 9.10 Satz des Pythagoras ================= */
  var TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
  function rwDreieck(a, b, ta, tb, tc) {
    var mx = Math.max(a, b), aa = Math.max(a, mx * 0.55), bb = Math.max(b, mx * 0.55), s = 6 / mx;
    return B.vieleck({ punkte: [[0, 0], [aa * s, 0], [0, bb * s]], seiten: [ta, tc, tb], rechte: [0], ecken: ['C', 'B', 'A'], titel: 'Rechtwinkliges Dreieck' });
  }
  A.thema('9.10', {
    kurz: 'Im rechtwinkligen Dreieck heißt die längste Seite (gegenüber dem rechten Winkel) Hypotenuse c, die beiden anderen Katheten a und b. Es gilt ' + m('a^2+b^2=c^2') + '. Also ' + m('c=\\sqrt{a^2+b^2}') + ' und ' + m('a=\\sqrt{c^2-b^2}') + '.',
    beispiel: { aufgabe: 'Katheten 6 cm und 8 cm.', loesung: m('c=\\sqrt{36+64}=\\sqrt{100}=10') + ' cm.' },
    arten: [
      function (st) {                          /* Hypotenuse */
        var t = aus(TRIPEL), ganzT = Math.random() < 0.5, a = ganzT ? t[0] : ganz(2, 12), b = ganzT ? t[1] : ganz(2, 12), c2 = a * a + b * b, c = Math.sqrt(c2);
        return aufgabe(st, { text: 'Berechne die Länge der Hypotenuse c.' + (Number.isInteger(c) ? '' : ' Runde auf eine Nachkommastelle.'), bild: rwDreieck(a, b, 'a = ' + a + ' cm', 'b = ' + b + ' cm', 'c = ?'),
          schritte: [S('Quadrate addieren', 'Berechne ' + m('a^2+b^2') + '.', ganzzahl({ praefix: a + '^2+' + b + '^2=', loesung: String(c2) }))],
          ziel: Number.isInteger(c) ? ganzzahl({ titel: 'Hypotenuse', frage: 'Ziehe die Wurzel.', praefix: 'c=\\sqrt{' + c2 + '}=', loesung: String(c), einheit: 'cm' }) : rund({ titel: 'Hypotenuse', frage: 'Ziehe die Wurzel.', praefix: 'c=\\sqrt{' + c2 + '}\\approx', loesung: c, einheit: 'cm' }, 1),
          tipps: [m('c^2=a^2+b^2'), 'Am Ende die Wurzel ziehen.'],
          weg: ['c=\\sqrt{' + a + '^2+' + b + '^2}=\\sqrt{' + c2 + '}' + (Number.isInteger(c) ? '=' + c : '\\approx ' + tz(c, 1)) + '\\text{ cm}'] });
      },
      function (st) {                          /* Kathete */
        var t = aus(TRIPEL), a = t[0], b = t[1], c = t[2];
        return aufgabe(st, { text: 'Berechne die Länge der Kathete a.', bild: rwDreieck(a, b, 'a = ?', 'b = ' + b + ' cm', 'c = ' + c + ' cm'),
          schritte: [S('Quadrate subtrahieren', 'Berechne ' + m('c^2-b^2') + '.', ganzzahl({ praefix: c + '^2-' + b + '^2=', loesung: String(c * c - b * b) }))],
          ziel: ganzzahl({ titel: 'Kathete', frage: 'Ziehe die Wurzel.', praefix: 'a=', loesung: String(a), einheit: 'cm' }),
          tipps: ['Gesucht ist eine Kathete: große Seite zum Quadrat minus kleine Seite zum Quadrat.', m('a^2=c^2-b^2')],
          weg: ['a=\\sqrt{' + c + '^2-' + b + '^2}=\\sqrt{' + (c * c - b * b) + '}=' + a + '\\text{ cm}'] });
      },
      function (st) {                          /* Anwendung Leiter / Diagonale */
        var typ = ganz(0, 1);
        if (typ === 0) {
          var L = ganz(5, 10), w = runde(ganz(10, 25) / 10, 1), h = Math.sqrt(L * L - w * w);
          return aufgabe(st, { text: 'Eine ' + L + ' m lange Leiter lehnt an einer Hauswand. Ihr Fuß steht ' + tt(w) + ' m von der Wand entfernt. In welcher Höhe berührt sie die Wand? Runde auf zwei Nachkommastellen.',
            schritte: [S('Rolle der Leiter', 'Welche Seite des rechtwinkligen Dreiecks ist die Leiter?', textWahl(['die Hypotenuse', 'eine Kathete'], 0)),
                       S('Quadrate', 'Berechne ' + m(L + '^2-' + tz(w) + '^2') + '.', dzahl({ loesung: runde(L * L - w * w, 4) }))],
            ziel: rund({ titel: 'Höhe', frage: 'Ziehe die Wurzel.', loesung: h, einheit: 'm' }, 2),
            tipps: ['Wand und Boden bilden den rechten Winkel.', 'Die Leiter liegt gegenüber dem rechten Winkel.'],
            weg: ['h=\\sqrt{' + L + '^2-' + tz(w) + '^2}\\approx ' + tz(h, 2) + '\\text{ m}'] });
        }
        var a = ganz(3, 20), b = ganz(3, 20), d = Math.sqrt(a * a + b * b);
        return aufgabe(st, { text: 'Ein rechteckiges Feld ist ' + a + ' m lang und ' + b + ' m breit. Wie lang ist die Diagonale? Runde auf zwei Nachkommastellen.', bild: B.vieleck({ punkte: [[0, 0], [a, 0], [a, b], [0, b]], seiten: [a + ' m', b + ' m', null, null], hilfen: [[0, 0, a, b, 'd']], rechte: [0, 1, 2, 3] }),
          schritte: [S('Dreieck finden', 'Die Diagonale ist im Dreieck aus Länge, Breite und Diagonale …', textWahl(['die Hypotenuse', 'eine Kathete'], 0)),
                     S('Quadrate', 'Berechne ' + m(a + '^2+' + b + '^2') + '.', ganzzahl({ loesung: String(a * a + b * b) }))],
          ziel: rund({ titel: 'Diagonale', frage: 'Ziehe die Wurzel.', loesung: d, einheit: 'm' }, 2),
          tipps: ['Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke.', m('d=\\sqrt{a^2+b^2}')],
          weg: ['d=\\sqrt{' + a + '^2+' + b + '^2}\\approx ' + tz(d, 2) + '\\text{ m}'] });
      }
    ]
  });

  /* ================= 9.11 Kreis ================= */
  A.thema('9.11', {
    kurz: 'Für einen Kreis mit Radius r gilt: Umfang ' + m('u=2\\pi r=\\pi d') + ', Flächeninhalt ' + m('A=\\pi r^2') + '. Dabei ist ' + m('\\pi\\approx 3{,}14') + '. Rechne mit der π-Taste und runde erst am Ende.',
    beispiel: { aufgabe: 'Kreis mit r = 5 cm.', loesung: m('u=2\\pi\\cdot 5\\approx 31{,}4') + ' cm, ' + m('A=\\pi\\cdot 5^2\\approx 78{,}5') + ' cm².' },
    ekurs: 'Im E-Kurs berechnest du auch Kreisbögen und Kreisausschnitte: Bei einem Mittelpunktswinkel α ist der Bogen ' + m('b=\\frac{\\alpha}{360°}\\cdot 2\\pi r') + ' und die Fläche ' + m('A=\\frac{\\alpha}{360°}\\cdot\\pi r^2') + '.',
    arten: [
      function (st) {                          /* Umfang */
        var r = ganz(2, 25), d = Math.random() < 0.5;
        return aufgabe(st, { text: 'Berechne den Umfang des Kreises.' + PITEXT, bild: B.kreis({ zeige: d ? 'd' : 'r', t: d ? 'd = ' + 2 * r + ' cm' : 'r = ' + r + ' cm' }),
          schritte: [S('Formel', 'Welche Formel passt?', wahl({ optionen: [{ tex: 'u=2\\pi r', ok: true }, { tex: 'u=\\pi r^2' }, { tex: 'u=2r' }] })), d ? S('Radius', 'Wie groß ist der Radius?', ganzzahl({ loesung: String(r), einheit: 'cm' })) : null],
          ziel: rund({ titel: 'Umfang', frage: 'Berechne u.', praefix: 'u\\approx', loesung: 2 * PI * r, einheit: 'cm' }, 1),
          tipps: ['Der Radius ist der halbe Durchmesser.', m('u=2\\cdot\\pi\\cdot ' + r)],
          weg: ['u=2\\pi\\cdot ' + r + '\\approx ' + tz(2 * PI * r, 1) + '\\text{ cm}'] });
      },
      function (st) {                          /* Fläche */
        var r = ganz(2, 20);
        return aufgabe(st, { text: 'Berechne den Flächeninhalt des Kreises.' + PITEXT, bild: B.kreis({ zeige: 'r', t: 'r = ' + r + ' cm' }),
          schritte: [S('Radius quadrieren', 'Berechne ' + m('r^2') + '.', ganzzahl({ praefix: r + '^2=', loesung: String(r * r) }))],
          ziel: rund({ titel: 'Flächeninhalt', frage: 'Multipliziere mit π.', praefix: 'A\\approx', loesung: PI * r * r, einheit: 'cm²' }, 1),
          tipps: [m('A=\\pi r^2'), 'Erst quadrieren, dann mal π.'],
          weg: ['A=\\pi\\cdot ' + r + '^2\\approx ' + tz(PI * r * r, 1) + '\\text{ cm}^2'] });
      },
      function (st) {                          /* Radius aus Umfang */
        var u = ganz(10, 120);
        return aufgabe(st, { text: 'Ein kreisrundes Beet hat einen Umfang von ' + u + ' m. Wie groß ist sein Radius? Runde auf zwei Nachkommastellen.',
          schritte: [S('Umstellen', 'Wie berechnest du r aus ' + m('u=2\\pi r') + '?', wahl({ optionen: [{ tex: 'r=\\frac{u}{2\\pi}', ok: true }, { tex: 'r=2\\pi u' }, { tex: 'r=\\frac{u}{\\pi}' }] }))],
          ziel: rund({ titel: 'Radius', frage: 'Berechne r.', praefix: 'r\\approx', loesung: u / (2 * PI), einheit: 'm' }, 2),
          tipps: ['Teile den Umfang durch 2π.', 'Tippe ' + u + ' : (2 · π) in den Taschenrechner.'],
          weg: ['r=\\frac{' + u + '}{2\\pi}\\approx ' + tz(u / (2 * PI), 2) + '\\text{ m}'] });
      }
    ]
  });

  /* ================= 9.12 Zylinder ================= */
  A.thema('9.12', {
    kurz: 'Ein Zylinder hat zwei Kreise als Grundflächen und eine gebogene Mantelfläche. Volumen: ' + m('V=\\pi r^2\\cdot h') + '. Mantel: ' + m('M=2\\pi r\\cdot h') + '. Oberfläche: ' + m('O=2\\pi r^2+2\\pi r h') + '.',
    beispiel: { aufgabe: 'Dose mit r = 4 cm, h = 10 cm.', loesung: m('V=\\pi\\cdot 16\\cdot 10\\approx 502{,}7') + ' cm³.' },
    arten: [
      function (st) {                          /* Volumen */
        var r = ganz(2, 12), h = ganz(3, 25), G = PI * r * r;
        return aufgabe(st, { text: 'Berechne das Volumen des Zylinders.' + PITEXT, bild: B.zylinder({ tr: 'r = ' + r + ' cm', th: 'h = ' + h + ' cm' }),
          schritte: [S('Grundfläche', 'Berechne die Kreisfläche ' + m('G=\\pi r^2') + '. Runde auf eine Nachkommastelle.', rund({ loesung: G, einheit: 'cm²' }, 1))],
          ziel: rund({ titel: 'Volumen', frage: 'Grundfläche mal Höhe.', praefix: 'V\\approx', loesung: G * h, einheit: 'cm³' }, 1),
          tipps: ['Wie beim Prisma: ' + m('V=G\\cdot h') + '.', 'Rechne mit dem ungerundeten Wert von G weiter.'],
          weg: ['V=\\pi\\cdot ' + r + '^2\\cdot ' + h + '\\approx ' + tz(G * h, 1) + '\\text{ cm}^3'] });
      },
      function (st) {                          /* Mantel */
        var r = ganz(2, 12), h = ganz(3, 25), u = 2 * PI * r;
        return aufgabe(st, { text: 'Eine Litfaßsäule ist ' + h + ' dm hoch und hat einen Radius von ' + r + ' dm. Wie viel Fläche steht für Plakate zur Verfügung (Mantelfläche)?' + PITEXT, bild: B.zylinder({ tr: 'r = ' + r + ' dm', th: 'h = ' + h + ' dm' }),
          schritte: [S('Umfang', 'Berechne den Umfang der Grundfläche.', rund({ praefix: 'u\\approx', loesung: u, einheit: 'dm' }, 1))],
          ziel: rund({ titel: 'Mantel', frage: 'Umfang mal Höhe.', praefix: 'M\\approx', loesung: u * h, einheit: 'dm²' }, 1),
          tipps: ['Der abgewickelte Mantel ist ein Rechteck: Umfang mal Höhe.', m('M=2\\pi r h')],
          weg: ['M=2\\pi\\cdot ' + r + '\\cdot ' + h + '\\approx ' + tz(u * h, 1) + '\\text{ dm}^2'] });
      },
      function (st) {                          /* Oberfläche */
        var r = ganz(2, 10), h = ganz(3, 20), G = PI * r * r, M = 2 * PI * r * h;
        return aufgabe(st, { text: 'Berechne die Oberfläche des Zylinders.' + PITEXT, bild: B.zylinder({ tr: 'r = ' + r + ' cm', th: 'h = ' + h + ' cm' }),
          schritte: [S('Zwei Grundflächen', 'Berechne ' + m('2\\pi r^2') + '.', rund({ loesung: 2 * G, einheit: 'cm²' }, 1)),
                     S('Mantel', 'Berechne ' + m('2\\pi r h') + '.', rund({ loesung: M, einheit: 'cm²' }, 1))],
          ziel: rund({ titel: 'Oberfläche', frage: 'Addiere.', praefix: 'O\\approx', loesung: 2 * G + M, einheit: 'cm²' }, 1),
          tipps: ['Oberfläche = Boden + Deckel + Mantel.', m('O=2\\pi r^2+2\\pi r h')],
          weg: ['O=2\\pi\\cdot ' + r + '^2+2\\pi\\cdot ' + r + '\\cdot ' + h + '\\approx ' + tz(2 * G + M, 1) + '\\text{ cm}^2'] });
      }
    ]
  });

  /* ================= 9.13 Pyramide, Kegel, Kugel ================= */
  A.thema('9.13', {
    kurz: 'Pyramide und Kegel haben ein Drittel des Volumens eines Prismas oder Zylinders mit gleicher Grundfläche und Höhe: ' + m('V=\\frac{1}{3}\\cdot G\\cdot h') + '. Beim Kegel ist ' + m('G=\\pi r^2') + '. Kugel: ' + m('V=\\frac{4}{3}\\pi r^3') + ' und ' + m('O=4\\pi r^2') + '.',
    beispiel: { aufgabe: 'Pyramide mit quadratischer Grundfläche a = 6 cm und Höhe 10 cm.', loesung: m('V=\\frac{1}{3}\\cdot 36\\cdot 10=120') + ' cm³.' },
    arten: [
      function (st) {                          /* Pyramide */
        var a = ganz(2, 12), h = 3 * ganz(1, 8), G = a * a;
        return aufgabe(st, { text: 'Eine Pyramide hat eine quadratische Grundfläche mit der Seitenlänge ' + a + ' cm und ist ' + h + ' cm hoch. Berechne ihr Volumen.', bild: B.spitzkoerper({ art: 'pyramide', ta: 'a = ' + a + ' cm', th: 'h = ' + h + ' cm' }),
          schritte: [S('Grundfläche', 'Berechne G.', ganzzahl({ praefix: 'G=' + a + '^2=', loesung: String(G), einheit: 'cm²' }))],
          ziel: ganzzahl({ titel: 'Volumen', frage: 'Berechne ' + m('V=\\frac{1}{3}G h') + '.', praefix: 'V=', loesung: String(G * h / 3), einheit: 'cm³' }),
          tipps: ['Ein Drittel von Grundfläche mal Höhe.', m('\\frac{1}{3}\\cdot ' + G + '\\cdot ' + h)],
          weg: ['V=\\frac{1}{3}\\cdot ' + G + '\\cdot ' + h + '=' + G * h / 3 + '\\text{ cm}^3'] });
      },
      function (st) {                          /* Kegel */
        var r = ganz(2, 10), h = ganz(3, 20), V = PI * r * r * h / 3;
        return aufgabe(st, { text: 'Berechne das Volumen des Kegels.' + PITEXT, bild: B.spitzkoerper({ art: 'kegel', tr: 'r = ' + r + ' cm', th: 'h = ' + h + ' cm' }),
          schritte: [S('Grundfläche', 'Berechne ' + m('G=\\pi r^2') + '. Runde auf eine Nachkommastelle.', rund({ loesung: PI * r * r, einheit: 'cm²' }, 1))],
          ziel: rund({ titel: 'Volumen', frage: 'Berechne ' + m('V=\\frac{1}{3}G h') + '.', praefix: 'V\\approx', loesung: V, einheit: 'cm³' }, 1),
          tipps: ['Der Kegel ist ein Drittel eines Zylinders.', m('V=\\frac{1}{3}\\pi r^2 h')],
          weg: ['V=\\frac{1}{3}\\pi\\cdot ' + r + '^2\\cdot ' + h + '\\approx ' + tz(V, 1) + '\\text{ cm}^3'] });
      },
      function (st) {                          /* Kugel */
        var r = ganz(2, 15), vol = Math.random() < 0.5, V = 4 / 3 * PI * r * r * r, O = 4 * PI * r * r;
        return aufgabe(st, { text: 'Eine Kugel hat den Radius ' + r + ' cm. Berechne ' + (vol ? 'ihr Volumen.' : 'ihre Oberfläche.') + PITEXT,
          schritte: [S('Formel', 'Welche Formel brauchst du?', wahl({ optionen: [{ tex: vol ? 'V=\\frac{4}{3}\\pi r^3' : 'O=4\\pi r^2', ok: true }, { tex: vol ? 'V=4\\pi r^2' : 'O=\\frac{4}{3}\\pi r^3' }, { tex: vol ? 'V=\\pi r^2' : 'O=2\\pi r' }] })),
                     S(vol ? 'Hoch drei' : 'Quadrat', 'Berechne ' + m(vol ? 'r^3' : 'r^2') + '.', ganzzahl({ praefix: r + (vol ? '^3=' : '^2='), loesung: String(vol ? r * r * r : r * r) }))],
          ziel: rund({ titel: vol ? 'Volumen' : 'Oberfläche', frage: 'Rechne zu Ende.', praefix: (vol ? 'V' : 'O') + '\\approx', loesung: vol ? V : O, einheit: vol ? 'cm³' : 'cm²' }, 1),
          tipps: [vol ? 'Volumen hat r hoch 3.' : 'Oberfläche hat r hoch 2.', vol ? m('V=\\frac{4}{3}\\cdot\\pi\\cdot ' + r * r * r) : m('O=4\\cdot\\pi\\cdot ' + r * r)],
          weg: [vol ? 'V=\\frac{4}{3}\\pi\\cdot ' + r + '^3\\approx ' + tz(V, 1) + '\\text{ cm}^3' : 'O=4\\pi\\cdot ' + r + '^2\\approx ' + tz(O, 1) + '\\text{ cm}^2'] });
      }
    ]
  });

  /* ================= Ergänzungen 9.9 (Lehrplan Jg. 9 E): rationale und irrationale Zahlen, teilweise Radizieren ================= */
  A.THEMEN['9.9'].ekurs = 'Im E-Kurs: <b>Rationale Zahlen</b> lassen sich als Bruch schreiben; ihre Dezimaldarstellung bricht ab oder ist periodisch (' + m('\\frac{1}{3}=0{,}\\overline{3}') + '). Wurzeln aus Zahlen, die keine Quadratzahlen sind, sind <b>irrational</b>: unendlich viele Nachkommastellen ohne Periode. <b>Teilweise Wurzel ziehen:</b> ' + m('\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}') + '.';
  A.THEMEN['9.9'].arten.push(function (st) {    /* rational oder irrational */
    if (Math.random() < 0.5) {
      var q = ganz(2, 12), w = Math.random() < 0.4 ? q * q : ganz(3, 140), quadrat = Math.round(Math.sqrt(w)) ** 2 === w;
      return aufgabe(st, { text: 'Ist die Zahl rational oder irrational?', gegeben: '\\sqrt{' + w + '}',
        schritte: [S('Quadratzahl?', 'Ist ' + w + ' eine Quadratzahl?', jaNein(quadrat))],
        ziel: wahl({ titel: 'Entscheiden', frage: 'Ist ' + m('\\sqrt{' + w + '}') + ' rational oder irrational?', festeReihenfolge: true, optionen: [{ html: 'rational', ok: quadrat }, { html: 'irrational', ok: !quadrat }] }),
        tipps: ['Die Wurzel aus einer Quadratzahl ist eine natürliche Zahl.', 'Ist w keine Quadratzahl, hat ' + m('\\sqrt{w}') + ' unendlich viele Nachkommastellen ohne Periode.'],
        weg: [{ text: quadrat ? '√' + w + ' = ' + Math.sqrt(w) + ', also rational.' : w + ' ist keine Quadratzahl, also ist √' + w + ' irrational.' }] });
    }
    var n = aus([3, 6, 7, 9, 11, 12, 4, 8, 20, 25]), z; do { z = ganz(1, n - 1); } while (H.ggt(z, n) !== 1);
    var rest = n; while (rest % 2 === 0) rest /= 2; while (rest % 5 === 0) rest /= 5; var bricht = rest === 1;
    return aufgabe(st, { text: 'Wandle in eine Dezimalzahl um (schriftlich oder mit dem Taschenrechner). Ist die Zahl rational oder irrational?', gegeben: '\\frac{' + z + '}{' + n + '}',
      schritte: [S('Dezimalzahl', 'Bricht die Dezimaldarstellung ab oder ist sie periodisch?', textWahl(['Sie bricht ab.', 'Sie ist periodisch.'], bricht ? 0 : 1))],
      ziel: wahl({ titel: 'Entscheiden', frage: 'Ist ' + m('\\frac{' + z + '}{' + n + '}') + ' rational oder irrational?', festeReihenfolge: true, optionen: [{ html: 'rational', ok: true }, { html: 'irrational', ok: false }] }),
      tipps: ['Rechne ' + z + ' : ' + n + '.', 'Jeder Bruch ist rational, egal ob die Dezimalzahl abbricht oder periodisch ist.'],
      weg: [{ text: z + '/' + n + ' = ' + tt(runde(z / n, 6)) + (bricht ? '' : ' …') + ' (' + (bricht ? 'abbrechend' : 'periodisch') + '), also rational.' }] });
  });
  A.THEMEN['9.9'].arten.push(function (st) {    /* teilweise radizieren (E) */
    var a = ganz(2, 7), b = aus([2, 3, 5, 6, 7, 10]), w = a * a * b;
    return aufgabe(st, { text: 'Ziehe die Wurzel teilweise. (E-Kurs)', gegeben: '\\sqrt{' + w + '}',
      schritte: [S('Quadratzahl finden', 'Welche möglichst große Quadratzahl steckt als Faktor in ' + w + '?', ganzzahl({ praefix: w + '=\\square\\cdot ' + b + '\\quad\\square=', loesung: String(a * a) }))],
      ziel: H.zahl({ titel: 'Teilweise Wurzel ziehen', frage: 'Ziehe die Wurzel aus der Quadratzahl.', praefix: '\\sqrt{' + w + '}=', loesung: a + '\\sqrt{' + b + '}', bausteine: ['wurzel'], form: ['wurzelEinfach'] }),
      tipps: ['Quadratzahlen: 4, 9, 16, 25, 36, 49 …', m('\\sqrt{' + a * a + '\\cdot ' + b + '}=\\sqrt{' + a * a + '}\\cdot\\sqrt{' + b + '}') + '.'],
      weg: ['\\sqrt{' + w + '}=\\sqrt{' + a * a + '\\cdot ' + b + '}=' + a + '\\sqrt{' + b + '}'] });
  });

  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  /* ================= 9.14 Statistische Darstellungen beurteilen (Lehrplan Jg. 9 E, UV 9.5; Jg. 10 E) ================= */
  A.thema('9.14', {
    kurz: 'Diagramme und Zahlen können <b>täuschen</b>. Achte auf drei Dinge: 1. Beginnt die y-Achse nicht bei 0, wirken kleine Unterschiede riesig. 2. Prozentangaben bei kleinen Zahlen klingen dramatisch („+100 %“ kann von 2 auf 4 heißen). 3. Der Mittelwert wird von Ausreißern stark verschoben; der Median beschreibt dann den typischen Wert besser.',
    beispiel: { aufgabe: 'Säulen für 96 und 100, die y-Achse beginnt bei 95. Die zweite Säule ist fünfmal so hoch.', loesung: 'Tatsächlich ist 100 nur ' + m('\\frac{4}{96}\\approx 4{,}2\\,\\%') + ' größer als 96.' },
    arten: [
      function (st) {                          /* abgeschnittene Achse */
        var a = ganz(18, 46) * 2, b = a + ganz(1, 3) * 2, start = a - 4, p = (b - a) / a * 100;
        var obj = aus([['Firma A', 'Firma B', 'Umsatz in Mio. €'], ['2024', '2025', 'Besucher in Tausend'], ['Partei X', 'Partei Y', 'Stimmen in Tausend']]);
        return aufgabe(st, { text: 'Ein Zeitungsdiagramm zeigt zwei Werte. Achte auf die y-Achse. Um wie viel Prozent ist der zweite Wert wirklich größer?', bild: B.saeulen({ daten: [[obj[0], a], [obj[1], b]], start: start, max: b + 2, schritt: 2, einheit: obj[2] }),
          schritte: [S('Ersten Wert ablesen', 'Lies den ersten Wert ab.', ganzzahl({ loesung: String(a) })), S('Zweiten Wert ablesen', 'Lies den zweiten Wert ab.', ganzzahl({ loesung: String(b) }))],
          ziel: rund({ titel: 'Prozentualer Unterschied', frage: 'Berechne den Unterschied in Prozent vom ersten Wert. Runde auf eine Nachkommastelle.', loesung: p, einheit: '%' }, 1),
          tipps: ['Die y-Achse beginnt bei ' + start + ', nicht bei 0. Deshalb wirkt der Unterschied viel größer.', m('\\frac{' + (b - a) + '}{' + a + '}\\cdot 100\\,\\%') + '.'],
          weg: [(b - a) + ':' + a + '\\cdot 100\\,\\%\\approx ' + tz(p, 1) + '\\,\\%', { text: 'Die Säulen wirken sehr verschieden, weil die Achse erst bei ' + start + ' beginnt.' }] });
      },
      function (st) {                          /* kleine Zahlen, große Prozente */
        var a = ganz(2, 6), f = aus([2, 3]), b = a * f, p = (f - 1) * 100;
        var was = aus(['Unfälle an einer Kreuzung', 'Fundsachen im Schwimmbad', 'Beschwerden in einem Hotel']);
        return aufgabe(st, { text: 'Eine Schlagzeile lautet: „' + was.split(' ')[0] + ' steigen um ' + p + ' %!“ Im Vorjahr gab es ' + a + ' ' + was + ', in diesem Jahr ' + b + '.',
          schritte: [S('Absolute Zunahme', 'Um wie viele hat die Anzahl zugenommen?', ganzzahl({ praefix: b + '-' + a + '=', loesung: String(b - a) })),
                     S('Prozentuale Zunahme', 'Um wie viel Prozent ist das bezogen auf das Vorjahr?', ganzzahl({ loesung: String(p), einheit: '%' }))],
          ziel: mitTitel(textWahl(['Beide Angaben stimmen. Bei so kleinen Zahlen wirkt die Prozentangabe aber dramatischer, als die Lage ist.', 'Die Prozentangabe ist falsch gerechnet.', 'Die Prozentangabe ist zu klein, es sind viel mehr Prozent.'], 0), 'Schlagzeile bewerten', 'Was stimmt?'),
          tipps: ['Prozentuale Zunahme = Zunahme : Grundwert · 100 %.', 'Überlege, wie groß die Zunahme in absoluten Zahlen ist.'],
          weg: [b + '-' + a + '=' + (b - a), (b - a) + ':' + a + '\\cdot 100\\,\\%=' + p + '\\,\\%', { text: 'Die Rechnung stimmt, aber es sind nur ' + (b - a) + ' mehr.' }] });
      },
      function (st) {                          /* Mittelwert und Ausreißer */
        var n = 5, werte = [], basis = ganz(20, 30) * 100;
        for (var i = 0; i < n - 1; i++) werte.push(basis + ganz(-4, 4) * 100);
        var aus1 = ganz(10, 20) * 1000; werte.push(aus1); werte.sort(function (x, y) { return x - y; });
        var mw = werte.reduce(function (s, x) { return s + x; }, 0) / n, med = werte[2];
        return aufgabe(st, { text: 'In einer kleinen Firma verdienen die fünf Beschäftigten (in € pro Monat): ' + werte.map(function (x) { return tt(x); }).join('; ') + '. Die Chefin wirbt mit dem „Durchschnittsgehalt“.',
          schritte: [S('Mittelwert', 'Berechne den Mittelwert.', ganzzahl({ loesung: String(mw), einheit: '€' })), S('Median', 'Bestimme den Median (mittlerer Wert der sortierten Liste).', ganzzahl({ loesung: String(med), einheit: '€' }))],
          ziel: mitTitel(textWahl(['Der Median, weil der Mittelwert durch ein sehr hohes Gehalt nach oben verzerrt ist.', 'Der Mittelwert, weil er alle Werte berücksichtigt.', 'Beide sind gleich gut, weil sie fast gleich groß sind.'], 0), 'Typischen Wert wählen', 'Welcher Wert beschreibt das typische Gehalt besser?'),
          tipps: ['Mittelwert: alle addieren und durch 5 teilen.', 'Ein einzelner sehr großer Wert (Ausreißer) zieht den Mittelwert nach oben.'],
          weg: ['\\overline{x}=' + tz(mw), '\\text{Median}=' + tz(med), { text: 'Der Median beschreibt das typische Gehalt besser.' }] });
      }
    ]
  });

  /* ================= Ergänzungen 22.12.2026 (Lehrplan Jg. 9 G/E) ================= */
  A.THEMEN['9.3'].kurz += ' Eine <b>Funktion</b> ist eine eindeutige Zuordnung: Jedem x-Wert wird genau ein y-Wert zugeordnet. Kommt ein x-Wert mit zwei verschiedenen y-Werten vor, ist die Zuordnung keine Funktion.';
  A.THEMEN['9.3'].arten.push(function (st) {    /* eindeutige Zuordnung */
    var ist = Math.random() < 0.5, xs = mische([1, 2, 3, 4, 5, 6]).slice(0, 4), ys = xs.map(function () { return ganz(-5, 9); });
    var paare = xs.map(function (x, i) { return [x, ys[i]]; }), dop = null;
    if (!ist) { var j = ganz(0, 3), y2; do { y2 = ganz(-5, 9); } while (y2 === ys[j]); paare.push([xs[j], y2]); dop = xs[j]; }
    else paare.push([aus([0, 7, 8]), ganz(-5, 9)]);
    paare = mische(paare);
    var g = paare.map(function (p) { return '(' + p[0] + '\\,|\\,' + p[1] + ')'; }).join(';\\;');
    return aufgabe(st, { text: 'Eine Zuordnung besteht aus diesen Wertepaaren (x | y). Ist sie eine Funktion?', gegeben: g,
      schritte: [S('x-Werte prüfen', 'Kommt ein x-Wert mit zwei verschiedenen y-Werten vor?', jaNein(!ist))],
      ziel: jaNein(ist),
      tipps: ['Bei einer Funktion gehört zu jedem x genau ein y.', 'Suche gleiche x-Werte in den Paaren.'],
      weg: [{ text: ist ? 'Jeder x-Wert kommt nur einmal vor, also ist es eine Funktion.' : 'Zu x = ' + dop + ' gehören zwei verschiedene y-Werte, also keine Funktion.' }] });
  });
  A.THEMEN['9.6'].kurz += ' Ein lineares Gleichungssystem kann <b>genau eine</b>, <b>keine</b> oder <b>unendlich viele</b> Lösungen haben: Die beiden Geraden schneiden sich, sind parallel oder liegen aufeinander.';
  A.THEMEN['9.6'].arten.push(function (st) {    /* Anzahl der Lösungen (E) */
    var fall = ganz(0, 2), m1 = ohneNull(-4, 4), n1 = ganz(-6, 6), f = ganz(2, 3), m2 = m1, n2 = n1;
    if (fall === 1) n2 = n1 + ohneNull(-3, 3); else if (fall === 2) m2 = m1 + ohneNull(-2, 2);
    var opt = ['genau eine Lösung', 'keine Lösung', 'unendlich viele Lösungen'], richtig = [2, 1, 0][fall];
    var gl1 = 'y=' + lin(m1, n1), gl2 = f + 'y=' + lin(f * m2, f * n2);
    return aufgabe(st, { text: 'Wie viele Lösungen hat das Gleichungssystem? Vergleiche die beiden Geraden. (E-Kurs)', gegeben: H.untereinander(['\\text{I: }' + gl1, '\\text{II: }' + gl2]),
      schritte: [S('II nach y auflösen', 'Teile Gleichung II durch ' + f + '.', term({ praefix: 'y=', loesung: lin(m2, n2), form: ['zusammengefasst'] })),
                 S('Steigungen', 'Haben beide Geraden dieselbe Steigung?', jaNein(m1 === m2))],
      ziel: textWahl(opt, richtig),
      tipps: ['Verschiedene Steigungen: Die Geraden schneiden sich in genau einem Punkt.', 'Gleiche Steigung: parallel (verschiedener y-Achsenabschnitt) oder identisch (gleicher y-Achsenabschnitt).'],
      weg: ['\\text{II: }y=' + lin(m2, n2), { text: opt[richtig] + '.' }] });
  });
  A.THEMEN['9.2'].arten.push(function (st) {    /* zentrische Streckung (E) */
    var kf, zx, zy, dx, dy;
    do { kf = aus([2, 3]); zx = ganz(0, 3); zy = ganz(0, 2); dx = ganz(1, 3); dy = ganz(0, 2); } while (zx + kf * dx > 10 || zy + kf * dy > 8 || dx + dy < 2);
    var x = zx + dx, y = zy + dy, x2 = zx + kf * dx, y2 = zy + kf * dy;
    return aufgabe(st, { text: 'Der Punkt P wird vom Zentrum Z aus mit dem Streckfaktor k = ' + kf + ' zentrisch gestreckt. Gib den Bildpunkt P′ an. (E-Kurs)',
      bild: H.Grafik.plot({ x: [0, 10], y: [0, 8], punkte: [{ x: x, y: y, name: 'P' }, { x: zx, y: zy, name: 'Z', wo: 'u' }] }),
      schritte: [S('Weg von Z nach P', 'Wie viele Kästchen geht es von Z nach P in x-Richtung?', ganzzahl({ loesung: String(dx) })),
                 S('Weg in y-Richtung', 'Und in y-Richtung?', ganzzahl({ loesung: String(dy) }))],
      ziel: [ganzzahl({ titel: "x-Koordinate von P'", frage: 'Gehe von Z aus den ' + kf + '-fachen Weg.', praefix: "x'=", loesung: String(x2) }),
             ganzzahl({ titel: "y-Koordinate von P'", frage: 'Genauso in y-Richtung.', praefix: "y'=", loesung: String(y2) })],
      tipps: ['Bei einer zentrischen Streckung liegt P′ auf dem Strahl von Z durch P, ' + kf + '-mal so weit von Z entfernt.', 'Von Z nach P: ' + dx + ' nach rechts, ' + dy + ' nach oben. Mal ' + kf + ' nehmen.'],
      weg: ["P'(" + zx + '+' + kf + '\\cdot ' + dx + '\\,|\\,' + zy + '+' + kf + '\\cdot ' + dy + ")=P'(" + x2 + '\\,|\\,' + y2 + ')'] });
  });
  A.THEMEN['9.11'].arten.push(function (st) {   /* Kreisbogen und Kreisausschnitt (E) */
    var r = ganz(3, 15), al = aus([30, 45, 60, 72, 90, 120, 135, 150, 216, 240, 270]), b = al / 360 * 2 * PI * r, Af = al / 360 * PI * r * r;
    return aufgabe(st, { text: 'Ein Kreisausschnitt hat den Radius r = ' + r + ' cm und den Mittelpunktswinkel α = ' + al + '°. Berechne die Bogenlänge und den Flächeninhalt. (E-Kurs)' + PITEXT,
      schritte: [S('Anteil am Vollkreis', 'Welcher Anteil des ganzen Kreises ist das? Gib ihn als Dezimalzahl an (auf 3 Stellen gerundet).', rund({ praefix: '\\frac{' + al + '°}{360°}\\approx', loesung: al / 360 }, 3))],
      ziel: [rund({ titel: 'Bogenlänge', frage: 'Berechne ' + m('b=\\frac{\\alpha}{360°}\\cdot 2\\pi r') + '.', praefix: 'b\\approx', loesung: b, einheit: 'cm' }, 1),
             rund({ titel: 'Flächeninhalt', frage: 'Berechne ' + m('A=\\frac{\\alpha}{360°}\\cdot\\pi r^2') + '.', praefix: 'A\\approx', loesung: Af, einheit: 'cm²' }, 1)],
      tipps: ['Der Kreisausschnitt ist ein Stück „Tortenstück“ des Kreises: ' + al + '° von 360°.', 'Nimm Umfang und Fläche des ganzen Kreises mal ' + m('\\frac{' + al + '}{360}') + '.'],
      weg: ['b=\\frac{' + al + '}{360}\\cdot 2\\pi\\cdot ' + r + '\\approx ' + tz(b, 1) + '\\text{ cm}', 'A=\\frac{' + al + '}{360}\\cdot\\pi\\cdot ' + r + '^2\\approx ' + tz(Af, 1) + '\\text{ cm}^2'] });
  });
  A.THEMEN['9.13'].kurz += ' Bei <b>zusammengesetzten Körpern</b> berechnest du die Teilkörper einzeln und addierst (oder subtrahierst) die Volumen.';
  A.THEMEN['9.13'].arten.push(function (st) {   /* zusammengesetzter Körper: Silo */
    var r = ganz(2, 5), h = ganz(4, 12), hk = ganz(2, 6), Vz = PI * r * r * h, Vk = PI * r * r * hk / 3;
    return aufgabe(st, { text: 'Ein Silo besteht aus einem Zylinder (r = ' + r + ' m, h = ' + h + ' m) mit einem aufgesetzten Kegel als Dach (gleicher Radius, Höhe ' + hk + ' m). Berechne das Volumen des ganzen Silos. Rechne mit der π-Taste.',
      schritte: [S('Zylinder', 'Berechne das Volumen des Zylinders. Runde auf eine Nachkommastelle.', rund({ praefix: 'V_Z=\\pi\\cdot ' + r + '^2\\cdot ' + h + '\\approx', loesung: Vz, einheit: 'm³' }, 1)),
                 S('Kegel', 'Berechne das Volumen des Kegels. Runde auf eine Nachkommastelle.', rund({ praefix: 'V_K=\\frac{1}{3}\\pi\\cdot ' + r + '^2\\cdot ' + hk + '\\approx', loesung: Vk, einheit: 'm³' }, 1))],
      ziel: rund({ titel: 'Gesamtvolumen', frage: 'Addiere die beiden Volumen. Runde auf ganze m³.', praefix: 'V\\approx', loesung: Vz + Vk, einheit: 'm³' }, 0),
      tipps: ['Zerlege das Silo in Zylinder und Kegel.', m('V=\\pi r^2 h+\\frac{1}{3}\\pi r^2 h_K')],
      weg: ['V\\approx ' + tz(Vz, 1) + '+' + tz(Vk, 1) + '\\approx ' + tz(Vz + Vk, 0) + '\\text{ m}^3'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
