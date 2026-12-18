/* Aufgaben – EF, Bereich „Funktionsuntersuchung“: A4.1 bis A4.6
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe).
   Nutzt die p-q-Helfer aus aufgaben-grundlagen.js (H.pqSchritte, H.pqWeg), muss also danach geladen werden. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, poly = H.poly, summe = H.summe, m = H.m, runde = H.runde,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik, loesungen = H.loesungen;
  function klammer(t) { return '\\left(' + t + '\\right)'; }
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function intervall(u, v) { return '\\left[' + dez(u, 4) + '\\,;\\,' + dez(v, 4) + '\\right]'; }
  var F4 = { x: [-4, 4], y: [-4, 4] };

  /* ---------- Polynome (Koeffizienten, höchster zuerst) ---------- */
  function ab(k) { var n = k.length - 1; if (n === 0) return [0]; return k.slice(0, n).map(function (c, i) { return runde(c * (n - i), 6); }); }
  function pw(k, x) { return runde(k.reduce(function (s, c) { return s * x + c; }, 0), 6); }
  function pT(k, v) { return poly(k, v); }
  /* Eingabe einer Zahl (ganz oder Dezimalzahl) */
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  /* Eingabe eines Ableitungsterms */
  function ablT(name, k, v) { v = v || 'x'; var o = { praefix: name + '(' + v + ')=', loesung: pT(k, v), form: ['zusammengefasst'] }; if (v !== 'x') { o.variable = v; o.bausteine = [v, 'hoch2', 'hoch', 'bruch']; } return term(o); }
  var STRICH = ["f", "f'", "f''", "f'''"], STRICH_TEXT = ['f', 'f′', 'f″', 'f‴'];

  /* Ganzrationale Funktion 3. Grades mit ganzzahligen Extremstellen x1 < x2 (beide ≠ 0, x1 + x2 ≠ 0):
     f'(x) = 3a(x − x1)(x − x2). Für a > 0 liegt bei x1 der Hochpunkt, bei x2 der Tiefpunkt. */
  function kub(grenze) {
    grenze = grenze || 60;
    var a, x1, x2, k, d;
    do {
      k = null; a = aus([-2, -1, 1, 2]); x1 = ganz(-3, 3); x2 = ganz(-3, 4); d = ganz(-5, 5);
      if (x1 >= x2 || x1 + x2 === 0 || x1 * x2 === 0 || (a * (x1 + x2)) % 2 !== 0) continue;
      k = [a, -3 * a * (x1 + x2) / 2, 3 * a * x1 * x2, d];
    } while (!k || Math.abs(pw(k, x1)) > grenze || Math.abs(pw(k, x2)) > grenze);
    var k1 = ab(k), k2 = ab(k1);
    return { a: a, x1: x1, x2: x2, k: k, k1: k1, k2: k2, tex: pT(k), xH: a > 0 ? x1 : x2, xT: a > 0 ? x2 : x1,
      f: function (x) { return pw(k, x); }, fs: function (x) { return pw(k1, x); }, fss: function (x) { return pw(k2, x); } };
  }
  /* f'(x) = 0 durch 3a teilen: Normalform x² + px + q = 0 */
  function normSchritt(g, faktorText, n1, n2, name) {
    var p = -(n1 + n2), q = n1 * n2;
    return S('Durch den Faktor vor x² teilen', 'Setze ' + m(name + '(x)=0') + ' und teile durch ' + m(faktorText) + '. Welcher Term steht dann links?',
      term({ praefix: '', einheit: '= 0', loesung: poly([1, p, q]), form: ['vereinfacht', 'ausmultipliziert'] }));
  }
  function pqTeil(n1, n2) { return H.pqSchritte(-(n1 + n2), n1 * n2, n1, n2, false); }
  function pqWeg(n1, n2) { return H.pqWeg(-(n1 + n2), n1 * n2, n1, n2); }

  /* Kubische Funktion, deren Graph gut ins Fenster [−4; 4] passt (wie in A3.3) */
  function kubisch() {
    var diff = aus([2, 3, 3, 4]), k = diff === 2 ? aus([-3, -2, 2, 3]) : diff === 3 ? aus([-1, -0.5, 0.5, 1]) : aus([-0.5, 0.5]);
    var x1 = ganz(-3, 3 - diff), x2 = x1 + diff;
    var F0 = function (x) { return k * (x * x * x / 3 - (x1 + x2) * x * x / 2 + x1 * x2 * x); }, c = -(F0(x1) + F0(x2)) / 2;
    return { k: k, x1: x1, x2: x2, mi: (x1 + x2) / 2, f: function (x) { return F0(x) + c; }, fs: function (x) { return k * (x - x1) * (x - x2); }, fss: function (x) { return k * (2 * x - x1 - x2); } };
  }
  function grossesBild(o, titel) { o.x = o.x || F4.x; o.y = o.y || F4.y; o.einheit = o.einheit || 40; o.titel = titel; return Grafik.plot(o); }
  function punktWahl(namen, ix) { return wahl({ festeReihenfolge: true, optionen: namen.map(function (n, i) { return { html: n, ok: i === ix }; }) }); }

  /* ================= A4.1 Höhere Ableitungen ================= */
  function zufallsPoly(n) {
    var k = [aus([-4, -3, -2, -1, 1, 2, 3, 4])];
    for (var i = 1; i <= n; i++) k.push(i === n ? ganz(-9, 9) : ohneNull(-6, 6));
    return k;
  }
  A.thema('A4.1', {
    kurz: 'Leitest du die Ableitung ' + m("f'") + ' noch einmal ab, erhältst du die zweite Ableitung ' + m("f''") + '. Leitest du ' + m("f''") + ' ab, erhältst du die dritte Ableitung ' + m("f'''") + '. Es gelten dieselben Regeln wie beim ersten Ableiten. ' + m("f''") + ' gibt an, wie sich die Steigung von ' + m('f') + ' ändert. Im Sachzusammenhang: Ist ' + m('s(t)') + ' der Weg, dann ist ' + m("s'(t)") + ' die Geschwindigkeit und ' + m("s''(t)") + ' die Beschleunigung.',
    beispiel: { aufgabe: 'Bestimme ' + m("f''") + ' für ' + m('f(x)=2x^3-5x^2+x'), loesung: m("f'(x)=6x^2-10x+1") + ', also ' + m("f''(x)=12x-10") },
    arten: [
      function (st) {                          /* zweite Ableitung */
        var k = zufallsPoly(aus([3, 4])), k1 = ab(k), k2 = ab(k1);
        return aufgabe(st, { text: 'Bestimme die zweite Ableitung.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' einmal ab.', ablT("f'", k1))],
          ziel: mitTitel(ablT("f''", k2), 'Noch einmal ableiten', 'Leite ' + m("f'") + ' ab.'),
          tipps: ['Bilde zuerst ' + m("f'") + ' mit den Ableitungsregeln.', 'Leite dann ' + m("f'(x)=" + pT(k1)) + ' noch einmal ab.'],
          weg: ["f'(x)=" + pT(k1), "f''(x)=" + pT(k2)] });
      },
      function (st) {                          /* bis zur dritten Ableitung */
        var k = zufallsPoly(4), k1 = ab(k), k2 = ab(k1), k3 = ab(k2);
        return aufgabe(st, { text: 'Bestimme die dritte Ableitung.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)),
                     S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2))],
          ziel: mitTitel(ablT("f'''", k3), 'Dritte Ableitung bilden', 'Leite ' + m("f''") + ' ab.'),
          tipps: ['Leite dreimal nacheinander ab: ' + m("f\\to f'\\to f''\\to f'''") + '.', m("f''(x)=" + pT(k2)) + '. Leite das noch einmal ab.'],
          weg: ["f'(x)=" + pT(k1), "f''(x)=" + pT(k2), "f'''(x)=" + pT(k3)] });
      },
      function (st) {                          /* f'' an einer Stelle */
        var k = zufallsPoly(aus([3, 4])), k1 = ab(k), k2 = ab(k1), x0 = ohneNull(-3, 3);
        return aufgabe(st, { text: 'Berechne ' + m("f''(" + x0 + ')') + '.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)),
                     S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2))],
          ziel: wert({ titel: 'Stelle in f″ einsetzen', frage: 'Setze ' + m('x=' + x0) + ' in ' + m("f''(x)") + ' ein.', praefix: "f''(" + x0 + ')=', loesung: pw(k2, x0) }),
          tipps: ['Bilde zuerst ' + m("f'") + ' und dann ' + m("f''") + '.', 'Setze ' + m(String(x0)) + ' in ' + m("f''(x)=" + pT(k2)) + ' ein, nicht in ' + m('f') + '.'],
          weg: ["f'(x)=" + pT(k1), "f''(x)=" + pT(k2), "f''(" + x0 + ')=' + dez(pw(k2, x0))] });
      },
      function (st) {                          /* Weg, Geschwindigkeit, Beschleunigung */
        var a3 = aus([-1, 1, 2]), k = [a3 === -1 ? -1 : aus([0.5, 1]), ganz(1, 4), ganz(1, 5), 0];
        if (a3 === -1) { k[0] = -1; k[1] = ganz(6, 9); }
        var k1 = ab(k), k2 = ab(k1), t0 = ganz(1, 4);
        return aufgabe(st, { text: 'Ein Körper bewegt sich auf einer geraden Strecke. ' + m('s(t)') + ' gibt den zurückgelegten Weg in Metern nach ' + m('t') + ' Sekunden an. Berechne Geschwindigkeit und Beschleunigung nach ' + t0 + ' Sekunden.', gegeben: 's(t)=' + pT(k, 't'),
          schritte: [S('Geschwindigkeit als Funktion', 'Die Geschwindigkeit ist die Ableitung des Wegs. Leite ' + m('s') + ' ab.', ablT('v', k1, 't')),
                     S('Beschleunigung als Funktion', 'Die Beschleunigung ist die Ableitung der Geschwindigkeit. Leite ' + m('v') + ' ab.', ablT('a', k2, 't'))],
          ziel: [wert({ titel: 'Geschwindigkeit nach ' + t0 + ' s', frage: 'Setze ' + m('t=' + t0) + ' in ' + m("v(t)=s'(t)") + ' ein.', praefix: 'v(' + t0 + ')=', einheit: 'm/s', loesung: pw(k1, t0) }),
                 wert({ titel: 'Beschleunigung nach ' + t0 + ' s', frage: 'Setze ' + m('t=' + t0) + ' in ' + m("a(t)=s''(t)") + ' ein.', praefix: 'a(' + t0 + ')=', einheit: 'm/s²', loesung: pw(k2, t0) })],
          tipps: ['Geschwindigkeit: ' + m("v(t)=s'(t)") + '. Beschleunigung: ' + m("a(t)=v'(t)=s''(t)") + '.', m("v(t)=" + pT(k1, 't')) + '. Setze ' + m('t=' + t0) + ' in ' + m('v') + ' und in ' + m('a') + ' ein.'],
          weg: ["v(t)=s'(t)=" + pT(k1, 't'), "a(t)=s''(t)=" + pT(k2, 't'), 'v(' + t0 + ')=' + dez(pw(k1, t0)) + '\\,\\tfrac{\\text{m}}{\\text{s}},\\quad a(' + t0 + ')=' + dez(pw(k2, t0)) + '\\,\\tfrac{\\text{m}}{\\text{s}^2}'] });
      },
      function (st) {                          /* f'' am Graphen von f' */
        var a = aus([-1, -0.5, 0.5, 1]), d = ganz(-1, 1), e = a > 0 ? ganz(-3, -1) : ganz(1, 3), fs = function (x) { return a * (x - d) * (x - d) + e; };
        var xs = [d - aus([1.5, 2]), d, d + aus([1.5, 2])], namen = ['A', 'B', 'C'], frage = ganz(0, 2);
        var ix = frage === 0 ? 1 : frage === 1 ? (a > 0 ? 2 : 0) : (a > 0 ? 0 : 2);
        var bild = grossesBild({ kurven: [{ f: fs, kl: 'k2' }], punkte: xs.map(function (x, i) { return { x: x, y: fs(x), name: namen[i], wo: fs(x) > 2.6 ? 'u' : '' }; }) }, 'Graph von f′ mit drei markierten Punkten');
        var V = ['Er verläuft dort waagerecht.', 'Er steigt dort.', 'Er fällt dort.'];
        var text = ['An welchem markierten Punkt ist ' + m("f''(x)=0") + '?', 'An welchem markierten Punkt ist ' + m("f''(x)") + ' positiv?', 'An welchem markierten Punkt ist ' + m("f''(x)") + ' negativ?'][frage];
        return aufgabe(st, { text: 'Der Graph zeigt die Ableitung ' + m("f'") + '. ' + text, bild: bild,
          schritte: [S('Bedeutung von f″ klären', 'Was gibt ' + m("f''(x)") + ' am Graphen von ' + m("f'") + ' an?', wahl({ optionen: [{ html: 'Die Steigung des Graphen von f′.' }, { html: 'Die Höhe des Graphen von f′.' }, { html: 'Die Nullstellen von f′.' }] })),
                     S('Gesuchten Verlauf beschreiben', 'Wie muss der Graph von ' + m("f'") + ' an der gesuchten Stelle verlaufen?', wahl({ festeReihenfolge: true, optionen: V.map(function (v, i) { return { html: v, ok: i === frage }; }) }))],
          ziel: mitTitel(punktWahl(namen, ix), 'Passenden Punkt wählen', 'An welchem markierten Punkt verläuft der Graph von f′ so?'),
          tipps: [m("f''") + ' ist die Ableitung von ' + m("f'") + ', also die Steigung des Graphen von ' + m("f'") + '.', 'Steigt der Graph von ' + m("f'") + ', ist ' + m("f''") + ' positiv. Fällt er, ist ' + m("f''") + ' negativ. Am Scheitelpunkt ist ' + m("f''") + ' gleich 0.'],
          weg: [{ text: 'Im Punkt ' + namen[ix] + ' ' + ['verläuft der Graph von f′ waagerecht (Scheitelpunkt), also ist f″ dort 0.', 'steigt der Graph von f′, also ist f″ dort positiv.', 'fällt der Graph von f′, also ist f″ dort negativ.'][frage] }] });
      }
    ]
  });

  /* ================= A4.2 Monotonie ================= */
  function monoAussagen(g, rechts) {          // g aus kubisch(): k > 0 heißt: fällt zwischen x1 und x2
    var fz = g.k > 0, wortZ = fz ? 'fallend' : 'steigend', gegenZ = fz ? 'steigend' : 'fallend';
    if (!rechts) return [
      { html: m('f') + ' ist streng monoton ' + wortZ + ' im Intervall ' + m(intervall(g.x1, g.x2)) + '.', ok: true },
      { html: m('f') + ' ist streng monoton ' + gegenZ + ' im Intervall ' + m(intervall(g.x1, g.x2)) + '.' },
      { html: m('f') + ' ist streng monoton ' + wortZ + ' im Intervall ' + m(intervall(g.x1 + 1, g.x2 + 1)) + '.' }];
    return [
      { html: m('f') + ' ist streng monoton ' + gegenZ + ' für ' + m('x\\geq ' + dez(g.x2)) + '.', ok: true },
      { html: m('f') + ' ist streng monoton ' + wortZ + ' für ' + m('x\\geq ' + dez(g.x2)) + '.' },
      { html: m('f') + ' ist streng monoton ' + gegenZ + ' für ' + m('x\\geq ' + dez(g.x1)) + '.' }];
  }
  function stellenPaar(a, b) { return 'x = ' + dezText(a) + ' und x = ' + dezText(b); }
  A.thema('A4.2', {
    kurz: 'Eine Funktion ist streng monoton steigend, wenn ihr Graph von links nach rechts immer weiter steigt, und streng monoton fallend, wenn er immer weiter fällt. Das Vorzeichen der Ableitung entscheidet: Ist ' + m("f'(x)>0") + ' in einem Intervall, steigt ' + m('f') + ' dort. Ist ' + m("f'(x)<0") + ', fällt ' + m('f') + '. Das Monotonieverhalten kann sich nur dort ändern, wo ' + m("f'(x)=0") + ' ist.',
    beispiel: { aufgabe: 'Untersuche ' + m('f(x)=x^2-4x') + ' auf Monotonie.', loesung: m("f'(x)=2x-4") + ' ist 0 bei ' + m('x=2') + '. Für ' + m('x<2') + ' ist ' + m("f'(x)<0") + ', für ' + m('x>2') + ' ist ' + m("f'(x)>0") + '. Also fällt ' + m('f') + ' für ' + m('x\\leq 2') + ' und steigt für ' + m('x\\geq 2') + '.' },
    arten: [
      function (st) {                          /* am Graphen von f ablesen */
        var g = kubisch(), rechts = muenze(), opt = monoAussagen(g, rechts);
        return aufgabe(st, { text: 'Der Graph zeigt ' + m('f') + '. Welche Aussage über das Monotonieverhalten stimmt?', bild: grossesBild({ kurven: [{ f: g.f }] }, 'Graph von f'),
          schritte: [S('Stellen mit waagerechter Tangente finden', 'An welchen Stellen hat der Graph einen Hoch- oder Tiefpunkt? Dort kann sich das Monotonieverhalten ändern.',
                       wahl({ optionen: [{ html: stellenPaar(g.x1, g.x2) }, { html: stellenPaar(g.x1 + 1, g.x2 + 1) }, { html: 'nur x = ' + dezText(g.mi) }] }))],
          ziel: mitTitel(wahl({ optionen: opt }), 'Passende Aussage wählen', 'Welche Aussage passt zum Graphen?'),
          tipps: ['Zwischen Hochpunkt und Tiefpunkt ändert sich das Monotonieverhalten nicht.', 'Lies von links nach rechts: Geht der Graph nach oben, ist ' + m('f') + ' dort steigend.'],
          weg: [{ text: 'Hoch- und Tiefpunkt liegen bei ' + stellenPaar(g.x1, g.x2) + '. Dazwischen ' + (g.k > 0 ? 'fällt' : 'steigt') + ' f, rechts davon ' + (g.k > 0 ? 'steigt' : 'fällt') + ' f.' }] });
      },
      function (st) {                          /* aus dem Graphen von f' */
        var g = kubisch(), rechts = muenze(), opt = monoAussagen(g, rechts);
        return aufgabe(st, { text: 'Der Graph zeigt die Ableitung ' + m("f'") + '. Welche Aussage über das Monotonieverhalten von ' + m('f') + ' stimmt?', bild: grossesBild({ kurven: [{ f: g.fs, kl: 'k2' }] }, 'Graph der Ableitung'),
          schritte: [S('Nullstellen von f′ ablesen', 'An welchen Stellen schneidet der Graph von ' + m("f'") + ' die x-Achse?', wahl({ optionen: [{ html: stellenPaar(g.x1, g.x2) }, { html: stellenPaar(g.x1 + 1, g.x2 + 1) }, { html: 'nur x = ' + dezText(g.mi) }] })),
                     S('Zusammenhang klären', 'Was gilt dort, wo der Graph von ' + m("f'") + ' oberhalb der x-Achse liegt?', wahl({ optionen: [{ html: 'f steigt dort.' }, { html: 'f fällt dort.' }, { html: 'f ist dort positiv.' }] }))],
          ziel: mitTitel(wahl({ optionen: opt }), 'Passende Aussage wählen', 'Welche Aussage folgt aus dem Graphen von f′?'),
          tipps: ['Wo ' + m("f'") + ' oberhalb der x-Achse liegt, steigt ' + m('f') + '. Wo ' + m("f'") + ' unterhalb liegt, fällt ' + m('f') + '.', 'Achte auf die Nullstellen von ' + m("f'") + ': Nur dort kann sich das Monotonieverhalten ändern.'],
          weg: [{ text: 'f′ ist zwischen ' + stellenPaar(g.x1, g.x2) + (g.k > 0 ? ' negativ, also fällt f dort. Außerhalb ist f′ positiv, dort steigt f.' : ' positiv, also steigt f dort. Außerhalb ist f′ negativ, dort fällt f.') }] });
      },
      function (st) {                          /* steigt oder fällt f an einer Stelle? */
        var k, x0, w;
        do { k = zufallsPoly(3); x0 = ohneNull(-3, 3); w = pw(ab(k), x0); } while (w === 0 || Math.abs(w) > 80);
        var k1 = ab(k);
        return aufgabe(st, { text: 'Steigt oder fällt der Graph von ' + m('f') + ' an der Stelle ' + m('x_0=' + x0) + '?', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1))],
          ziel: [wert({ titel: 'Ableitung an der Stelle berechnen', frage: 'Setze ' + m('x=' + x0) + ' in ' + m("f'(x)") + ' ein.', praefix: "f'(" + x0 + ')=', loesung: w }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'f steigt dort, weil f′(' + dezText(x0) + ') > 0 ist.', ok: w > 0 }, { html: 'f fällt dort, weil f′(' + dezText(x0) + ') < 0 ist.', ok: w < 0 }] }), 'Entscheiden', 'Was folgt aus dem Vorzeichen von ' + m("f'(" + x0 + ')') + '?')],
          tipps: ['Das Vorzeichen von ' + m("f'(x_0)") + ' entscheidet: positiv heißt steigend, negativ heißt fallend.', 'Bilde ' + m("f'(x)=" + pT(k1)) + ' und setze ' + m(String(x0)) + ' ein.'],
          weg: ["f'(x)=" + pT(k1), "f'(" + x0 + ')=' + dez(w), { text: w > 0 ? 'Die Ableitung ist positiv, also steigt f an dieser Stelle.' : 'Die Ableitung ist negativ, also fällt f an dieser Stelle.' }] });
      },
      function (st) {                          /* Monotonieintervalle berechnen */
        var g = kub(), fz = g.a < 0;           // a < 0: f' negativ außen, positiv zwischen den Nullstellen
        return aufgabe(st, { text: 'Bestimme die Stellen, an denen sich das Monotonieverhalten von ' + m('f') + ' ändern kann, und entscheide, wie ' + m('f') + ' dazwischen verläuft.', gegeben: 'f(x)=' + g.tex,
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", g.k1)),
                     normSchritt(g, String(3 * g.a), g.x1, g.x2, "f'")].concat(pqTeil(g.x1, g.x2)),
          ziel: loesungen([g.x1, g.x2], { was: 'Lösung' }).concat([mitTitel(wahl({ festeReihenfolge: true, optionen: [
                   { html: 'f steigt zwischen den beiden Stellen und fällt außerhalb.', ok: fz }, { html: 'f fällt zwischen den beiden Stellen und steigt außerhalb.', ok: !fz }] }), 'Vorzeichen von f′ prüfen', 'Setze einen Testwert zwischen den beiden Stellen in ' + m("f'") + ' ein. Was gilt?')]),
          tipps: ['Löse ' + m("f'(x)=0") + '. Teile dazu durch ' + m(String(3 * g.a)) + ' und nutze die p-q-Formel.', 'Setze dann einen Testwert zwischen den beiden Lösungen in ' + m("f'(x)=" + pT(g.k1)) + ' ein. Positiv heißt steigend, negativ heißt fallend.'],
          weg: ["f'(x)=" + pT(g.k1) + '=0\\quad\\Big|\\,:' + kl(3 * g.a), poly([1, -(g.x1 + g.x2), g.x1 * g.x2]) + '=0'].concat(pqWeg(g.x1, g.x2)).concat([
            "f'(" + dez((g.x1 + g.x2) / 2) + ')=' + dez(g.fs((g.x1 + g.x2) / 2)) + (fz ? '>0' : '<0'),
            { text: (fz ? 'f fällt für x ≤ A, steigt im Intervall [A; B] und fällt für x ≥ B.' : 'f steigt für x ≤ A, fällt im Intervall [A; B] und steigt für x ≥ B.').replace(/A/g, dezText(g.x1)).replace(/B/g, dezText(g.x2)) }]) });
      }
    ]
  });

  /* ================= A4.3 Extrempunkte ================= */
  var ARTEN = ['Hochpunkt', 'Tiefpunkt', 'Sattelpunkt (kein Extrempunkt)'];
  function artWahl(ix, frage) { return mitTitel(wahl({ festeReihenfolge: true, optionen: ARTEN.slice(0, ix < 2 && !frage ? 2 : 3).map(function (t, i) { return { html: t, ok: i === ix }; }) }), 'Art des Punktes angeben', frage || 'Was liegt an dieser Stelle vor?'); }
  var AUSSAGEN = [
    function (a) { return { geg: "f'(" + a + ')=0\\ \\text{und}\\ f\'\'(' + a + ')<0', ok: 0, notw: true }; },
    function (a) { return { geg: "f'(" + a + ')=0\\ \\text{und}\\ f\'\'(' + a + ')>0', ok: 1, notw: true }; },
    function (a) { return { geg: "f'(" + a + ')=0\\ \\text{und}\\ f\'\'(' + a + ')=0', ok: 3, notw: true }; },
    function (a) { return { geg: "f'(" + a + ')=0', zusatz: 'f′ wechselt bei x = ' + dezText(a) + ' das Vorzeichen von + nach −.', ok: 0, notw: true }; },
    function (a) { return { geg: "f'(" + a + ')=0', zusatz: 'f′ wechselt bei x = ' + dezText(a) + ' das Vorzeichen von − nach +.', ok: 1, notw: true }; },
    function (a) { return { geg: "f'(" + a + ')=0', zusatz: 'f′ ist links und rechts von x = ' + dezText(a) + ' positiv.', ok: 2, notw: true }; },
    function (a) { var w = ohneNull(-5, 5); return { geg: "f'(" + a + ')=' + w + '\\ \\text{und}\\ f\'\'(' + a + ')' + (w > 0 ? '<' : '>') + '0', ok: 2, notw: false }; }
  ];
  A.thema('A4.3', {
    kurz: 'An einem Hoch- oder Tiefpunkt hat der Graph eine waagerechte Tangente. <b>Notwendige Bedingung:</b> ' + m("f'(x_E)=0") + '. Die Lösungen sind nur Kandidaten. <b>Hinreichende Bedingung mit f″:</b> Ist zusätzlich ' + m("f''(x_E)<0") + ', liegt ein Hochpunkt vor, bei ' + m("f''(x_E)>0") + ' ein Tiefpunkt. Ist ' + m("f''(x_E)=0") + ', hilft das Vorzeichenwechsel-Kriterium: Wechselt ' + m("f'") + ' bei ' + m('x_E') + ' von + nach −, ist es ein Hochpunkt, von − nach + ein Tiefpunkt. Ohne Vorzeichenwechsel liegt kein Extrempunkt vor. Die y-Koordinate erhältst du mit ' + m('f(x_E)') + '.',
    beispiel: { aufgabe: 'Bestimme die Extrempunkte von ' + m('f(x)=x^3-3x') + '.', loesung: m("f'(x)=3x^2-3=0") + ' ergibt ' + m('x=-1') + ' und ' + m('x=1') + '. ' + m("f''(x)=6x") + ': ' + m("f''(-1)=-6<0") + ', also Hochpunkt ' + m('H(-1\\,|\\,2)') + '. ' + m("f''(1)=6>0") + ', also Tiefpunkt ' + m('T(1\\,|\\,-2)') + '.' },
    arten: [
      function (st) {                          /* notwendige Bedingung */
        var g = kub();
        return aufgabe(st, { text: 'Bestimme die Stellen, an denen ' + m('f') + ' Extremstellen haben kann (notwendige Bedingung).', gegeben: 'f(x)=' + g.tex,
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", g.k1)), normSchritt(g, String(3 * g.a), g.x1, g.x2, "f'")].concat(pqTeil(g.x1, g.x2)),
          ziel: loesungen([g.x1, g.x2], { was: 'Lösung' }),
          tipps: ['Notwendige Bedingung: ' + m("f'(x)=0") + '. Bilde die Ableitung und setze sie gleich 0.', 'Teile ' + m("f'(x)=" + pT(g.k1) + '=0') + ' durch ' + m(String(3 * g.a)) + ' und nutze die p-q-Formel.'],
          weg: ["f'(x)=" + pT(g.k1) + '=0\\quad\\Big|\\,:' + kl(3 * g.a), poly([1, -(g.x1 + g.x2), g.x1 * g.x2]) + '=0'].concat(pqWeg(g.x1, g.x2)) });
      },
      function (st) {                          /* f''-Kriterium an einer Stelle */
        var g = kub(), xe = aus([g.x1, g.x2]), w = g.fss(xe), ix = w < 0 ? 0 : 1;
        return aufgabe(st, { text: 'Es gilt ' + m("f'(" + xe + ')=0') + '. Prüfe mit der zweiten Ableitung, ob bei ' + m('x=' + xe) + ' ein Hoch- oder ein Tiefpunkt liegt.', gegeben: 'f(x)=' + g.tex,
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", g.k1)), S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", g.k2))],
          ziel: [wert({ titel: 'f″ an der Stelle berechnen', frage: 'Setze ' + m('x=' + xe) + ' in ' + m("f''(x)") + ' ein.', praefix: "f''(" + xe + ')=', loesung: w }),
                 artWahl(ix, 'Was folgt aus dem Vorzeichen von ' + m("f''(" + xe + ')') + '?')],
          tipps: ['Bilde ' + m("f''") + ' und setze ' + m(String(xe)) + ' ein.', m("f''(x_E)<0") + ': Hochpunkt (Rechtskurve). ' + m("f''(x_E)>0") + ': Tiefpunkt (Linkskurve).'],
          weg: ["f'(x)=" + pT(g.k1) + ",\\quad f''(x)=" + pT(g.k2), "f''(" + xe + ')=' + dez(w) + (w < 0 ? '<0' : '>0'), { text: w < 0 ? 'Also liegt bei x = ' + dezText(xe) + ' ein Hochpunkt.' : 'Also liegt bei x = ' + dezText(xe) + ' ein Tiefpunkt.' }] });
      },
      function (st) {                          /* Extrempunkt vollständig mit f'' */
        var g = kub(40), hoch = muenze(), xe = hoch ? g.xH : g.xT, ye = g.f(xe), N = hoch ? 'H' : 'T', wort = hoch ? 'Hochpunkt' : 'Tiefpunkt';
        return aufgabe(st, { text: 'Bestimme den ' + wort + ' des Graphen von ' + m('f') + '.', gegeben: 'f(x)=' + g.tex,
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", g.k1)), normSchritt(g, String(3 * g.a), g.x1, g.x2, "f'")].concat(pqTeil(g.x1, g.x2))
            .concat(loesungen([g.x1, g.x2], { was: 'Lösung' }).map(function (s, i) { s.titel = (i ? 'Größere' : 'Kleinere') + ' Nullstelle von f′ angeben'; return s; }))
            .concat([S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", g.k2)),
                     S('f″ an der kleineren Stelle', 'Setze ' + m(String(g.x1)) + ' in ' + m("f''") + ' ein. Am Vorzeichen siehst du die Art des Punktes.', wert({ praefix: "f''(" + g.x1 + ')=', loesung: g.fss(g.x1) }))]),
          ziel: [wert({ titel: 'x-Koordinate des ' + wort + 's', frage: 'An welcher Stelle liegt der ' + wort + '?', praefix: 'x_' + N + '=', loesung: xe }),
                 wert({ titel: 'y-Koordinate des ' + wort + 's', frage: 'Setze die Stelle in ' + m('f') + ' ein.', praefix: 'y_' + N + '=', loesung: ye })],
          tipps: ['Löse ' + m("f'(x)=0") + ' und prüfe die Lösungen mit ' + m("f''") + ': ' + m("f''<0") + ' heißt Hochpunkt, ' + m("f''>0") + ' heißt Tiefpunkt.', 'Die y-Koordinate erhältst du, wenn du die Stelle in ' + m('f(x)') + ' einsetzt, nicht in die Ableitung.'],
          weg: ["f'(x)=" + pT(g.k1) + '=0\\ \\Rightarrow\\ x_1=' + g.x1 + ',\\ x_2=' + g.x2, "f''(x)=" + pT(g.k2), "f''(" + g.x1 + ')=' + dez(g.fss(g.x1)) + ",\\quad f''(" + g.x2 + ')=' + dez(g.fss(g.x2)), N + '\\left(' + xe + '\\,|\\,' + dez(ye) + '\\right)'] });
      },
      function (st) {                          /* Vorzeichenwechsel-Kriterium */
        var a = aus([-1, 1]), k, x0, ix;
        if (muenze()) { var r = aus([-1, 1]); k = [a, -4 * a * r, 0, 0, ganz(-4, 4)]; x0 = 0; ix = 2; }
        else { var d = aus([-1, 1, 2]), e = ganz(-4, 4); k = [a, -4 * a * d, 6 * a * d * d, -4 * a * d * d * d, a * d * d * d * d + e]; x0 = d; ix = a > 0 ? 1 : 0; }
        var k1 = ab(k), k2 = ab(k1), l = pw(k1, x0 - 1), r2 = pw(k1, x0 + 1), y0 = pw(k, x0);
        var vz1 = function (w) { return w > 0 ? '+' : '−'; };
        return aufgabe(st, { text: 'Es gilt ' + m("f'(" + x0 + ')=0') + '. Untersuche, was bei ' + m('x=' + x0) + ' vorliegt, und gib die y-Koordinate des Punktes an.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)),
                     S('f″-Kriterium versuchen', 'Bilde ' + m("f''") + ' und setze ' + m(String(x0)) + ' ein.', wert({ praefix: "f''(" + x0 + ')=', loesung: 0 })),
                     S('Testwert links', m("f''(" + x0 + ')=0') + ': Das f″-Kriterium hilft nicht. Prüfe den Vorzeichenwechsel. Berechne ' + m("f'(" + (x0 - 1) + ')') + '.', wert({ praefix: "f'(" + (x0 - 1) + ')=', loesung: l })),
                     S('Testwert rechts', 'Berechne ' + m("f'(" + (x0 + 1) + ')') + '.', wert({ praefix: "f'(" + (x0 + 1) + ')=', loesung: r2 }))],
          ziel: [artWahl(ix, 'Welche Art von Punkt liegt bei ' + m('x=' + x0) + ' vor?'),
                 wert({ titel: 'y-Koordinate angeben', frage: 'Setze ' + m(String(x0)) + ' in ' + m('f') + ' ein.', praefix: 'f(' + x0 + ')=', loesung: y0 })],
          tipps: ['Hier ist ' + m("f''(" + x0 + ')=0') + '. Dann musst du prüfen, ob ' + m("f'") + ' bei ' + m('x=' + x0) + ' das Vorzeichen wechselt.', 'Berechne ' + m("f'") + ' links und rechts von ' + m(String(x0)) + '. Von + nach −: Hochpunkt. Von − nach +: Tiefpunkt. Kein Wechsel: Sattelpunkt.'],
          weg: ["f'(x)=" + pT(k1) + ",\\quad f''(x)=" + pT(k2) + ",\\quad f''(" + x0 + ')=0', "f'(" + (x0 - 1) + ')=' + dez(l) + ",\\quad f'(" + (x0 + 1) + ')=' + dez(r2),
                { text: 'Vorzeichen von f′: ' + vz1(l) + ' links, ' + vz1(r2) + ' rechts. Also: ' + ARTEN[ix] + '.' }, 'f(' + x0 + ')=' + dez(y0)] });
      },
      function (st) {                          /* Bedingungen beurteilen */
        var a = ohneNull(-4, 4), F = aus(AUSSAGEN)(a);
        var SCHLUSS = ['Bei x = ' + dezText(a) + ' liegt ein Hochpunkt.', 'Bei x = ' + dezText(a) + ' liegt ein Tiefpunkt.', 'Bei x = ' + dezText(a) + ' liegt kein Extrempunkt.', 'Mit diesen Angaben lässt sich das noch nicht entscheiden.'];
        return aufgabe(st, { text: 'Über eine Funktion ' + m('f') + ' ist bekannt: ' + m(F.geg) + '.' + (F.zusatz ? ' ' + F.zusatz : '') + ' Was folgt daraus?',
          schritte: [S('Notwendige Bedingung prüfen', 'Ist die notwendige Bedingung ' + m("f'(x)=0") + ' bei ' + m('x=' + a) + ' erfüllt?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: F.notw }, { html: 'Nein', ok: !F.notw }] }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: SCHLUSS.map(function (t, i) { return { html: t, ok: i === F.ok }; }) }), 'Schluss ziehen', 'Welche Aussage folgt?'),
          tipps: ['Ohne ' + m("f'(x_E)=0") + ' gibt es keinen Extrempunkt (notwendige Bedingung).', m("f''<0") + ': Hochpunkt, ' + m("f''>0") + ': Tiefpunkt, ' + m("f''=0") + ': keine Entscheidung, dann Vorzeichenwechsel prüfen. Kein Vorzeichenwechsel: kein Extrempunkt.'],
          weg: [{ text: [
            'f′ ist 0 und f″ ist negativ (Rechtskurve). Das f″-Kriterium sagt: Hochpunkt.',
            'f′ ist 0 und f″ ist positiv (Linkskurve). Das f″-Kriterium sagt: Tiefpunkt.',
            F.notw ? 'f′ ist 0, wechselt aber nicht das Vorzeichen. Dann liegt kein Extrempunkt vor (Sattelpunkt).' : 'f′ ist dort nicht 0. Die notwendige Bedingung ist nicht erfüllt, also kein Extrempunkt.',
            'f′ und f″ sind beide 0. Das f″-Kriterium hilft nicht. Man muss den Vorzeichenwechsel von f′ prüfen.'][F.ok] + (F.zusatz && F.ok < 2 ? ' (Vorzeichenwechsel-Kriterium)' : '') }] });
      }
    ]
  });

  /* ================= A4.4 Lokale und globale Extrema ================= */
  A.thema('A4.4', {
    kurz: 'Ein <b>lokales</b> Maximum ist der größte Funktionswert in der Nähe einer Stelle, ein <b>globales</b> Maximum der größte Funktionswert im ganzen betrachteten Bereich (entsprechend beim Minimum). Ist der Bereich ein Intervall ' + m('[a\\,;\\,b]') + ', kommen dafür die lokalen Extremstellen und die Ränder ' + m('a') + ' und ' + m('b') + ' infrage. Du berechnest alle Funktionswerte und vergleichst. Auf ganz ' + m('\\mathbb{R}') + ' hilft das Verhalten für ' + m('x\\to\\pm\\infty') + '.',
    beispiel: { aufgabe: 'Bestimme das globale Maximum von ' + m('f(x)=x^3-3x') + ' im Intervall ' + m('[-2\\,;\\,3]') + '.', loesung: 'Hochpunkt ' + m('H(-1\\,|\\,2)') + ', Ränder ' + m('f(-2)=-2') + ' und ' + m('f(3)=18') + '. Das globale Maximum ist ' + m('18') + ' an der Stelle ' + m('x=3') + ' (am Rand).' },
    arten: [
      function (st) {                          /* am Graphen */
        var g, L, R, xs, ys, max, ix, ok;
        do {
          g = kubisch(); L = g.x1 - aus([0.5, 1, 1.5]); R = g.x2 + aus([0.5, 1, 1.5]); max = muenze();
          xs = [L, g.x1, g.x2, R]; ys = xs.map(g.f);
          var best = max ? Math.max.apply(null, ys) : Math.min.apply(null, ys); ix = ys.indexOf(best);
          var rest = ys.filter(function (y, i) { return i !== ix; });
          ok = L >= -4 && R <= 4 && ys.every(function (y) { return Math.abs(y) <= 3.7; }) && rest.every(function (y) { return Math.abs(y - best) >= 0.5; });
        } while (!ok);
        var namen = ['A', 'B', 'C', 'D'], fi = function (x) { return x < L - 1e-9 || x > R + 1e-9 ? NaN : g.f(x); };
        var bild = grossesBild({ kurven: [{ f: fi }], punkte: xs.map(function (x, i) { return { x: x, y: ys[i], name: namen[i], wo: ys[i] > 2.6 ? 'u' : (i === 0 ? 'l' : '') }; }) }, 'Graph von f im Intervall von A bis D');
        var wort = max ? 'Maximum' : 'Minimum';
        return aufgabe(st, { text: 'Der Graph zeigt ' + m('f') + ' im Intervall ' + m(intervall(L, R)) + '. In welchem markierten Punkt liegt das globale ' + wort + ' von ' + m('f') + ' in diesem Intervall?', bild: bild,
          schritte: [S('Kandidaten klären', 'Welche Punkte kommen für das globale ' + wort + ' in einem Intervall infrage?', wahl({ optionen: [{ html: 'Die lokalen Extrempunkte und die Randpunkte.' }, { html: 'Nur die Hoch- und Tiefpunkte.' }, { html: 'Nur die Randpunkte.' }] }))],
          ziel: mitTitel(punktWahl(namen, ix), 'Punkt wählen', 'Welcher Punkt liegt am ' + (max ? 'höchsten' : 'tiefsten') + '?'),
          tipps: ['Vergleiche die Höhe aller Kandidaten: Hochpunkt, Tiefpunkt und die beiden Randpunkte.', 'Das globale ' + wort + ' ist der ' + (max ? 'höchste' : 'tiefste') + ' Punkt des Graphen im Intervall. Er kann auch am Rand liegen.'],
          weg: [{ text: 'Der ' + (max ? 'höchste' : 'tiefste') + ' der Punkte A, B, C, D ist ' + namen[ix] + (ix === 0 || ix === 3 ? '. Das globale ' + wort + ' liegt hier am Rand.' : '. Hier ist das lokale ' + (max ? 'Maximum' : 'Minimum') + ' auch das globale.') }] });
      },
      function (st) {                          /* rechnerisch im Intervall */
        var g, L, R, max, xs, ys, ix, ok;
        do {
          g = kub(40); L = g.x1 - ganz(1, 2); R = g.x2 + ganz(1, 2); max = muenze();
          xs = [L, g.x1, g.x2, R]; ys = xs.map(g.f);
          var best = max ? Math.max.apply(null, ys) : Math.min.apply(null, ys); ix = ys.indexOf(best);
          ok = ys.filter(function (y) { return y === best; }).length === 1 && ys.every(function (y) { return Math.abs(y) <= 80; });
        } while (!ok);
        var wort = max ? 'Maximum' : 'Minimum', zn = max ? '\\max' : '\\min';
        var fs = xs.map(function (x, i) { return S((i === 0 ? 'Linker Rand' : i === 3 ? 'Rechter Rand' : (i === 1 ? 'Kleinere' : 'Größere') + ' Extremstelle') + ': Funktionswert', 'Berechne ' + m('f(' + x + ')') + '.', wert({ praefix: 'f(' + x + ')=', loesung: ys[i] })); });
        return aufgabe(st, { text: 'Bestimme das globale ' + wort + ' von ' + m('f') + ' im Intervall ' + m(intervall(L, R)) + '. Gib die Stelle und den Wert an.', gegeben: 'f(x)=' + g.tex,
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", g.k1)),
                     S('Kleinere Nullstelle von f′', 'Löse ' + m("f'(x)=0") + '. Gib zuerst die kleinere Lösung an.', wert({ praefix: 'x_1=', loesung: g.x1 })),
                     S('Größere Nullstelle von f′', 'Gib die größere Lösung an.', wert({ praefix: 'x_2=', loesung: g.x2 }))].concat(fs),
          ziel: [wert({ titel: 'Stelle des globalen ' + wort + 's', frage: 'An welcher Stelle ist der Funktionswert am ' + (max ? 'größten' : 'kleinsten') + '?', praefix: 'x=', loesung: xs[ix] }),
                 wert({ titel: 'Globales ' + wort, frage: 'Wie groß ist dieser Funktionswert?', praefix: 'y_{' + zn + '}=', loesung: ys[ix] })],
          tipps: ['Kandidaten sind die Nullstellen von ' + m("f'") + ' und die Ränder ' + m(String(L)) + ' und ' + m(String(R)) + '.', 'Berechne ' + m('f') + ' an allen vier Stellen und nimm den ' + (max ? 'größten' : 'kleinsten') + ' Wert.'],
          weg: ["f'(x)=" + pT(g.k1) + '=0\\ \\Rightarrow\\ x_1=' + g.x1 + ',\\ x_2=' + g.x2, xs.map(function (x, i) { return 'f(' + x + ')=' + dez(ys[i]); }).join(',\\ '),
                { text: 'Der ' + (max ? 'größte' : 'kleinste') + ' Wert ist ' + dezText(ys[ix]) + ' an der Stelle x = ' + dezText(xs[ix]) + (ix === 0 || ix === 3 ? ' (am Rand).' : '.') }] });
      },
      function (st) {                          /* lokal oder global auf ganz R? */
        var fall = ganz(0, 5), xh = ohneNull(-3, 3), yh = ganz(-5, 6), hoch, n, pos, ok, grund, zweiter = '';
        if (fall === 0) { n = 2; pos = false; hoch = true; ok = 0; }
        else if (fall === 1) { n = 2; pos = true; hoch = false; ok = 0; }
        else if (fall === 2) { n = 3; pos = muenze(); hoch = muenze(); ok = 1; }
        else if (fall === 3) { n = 4; pos = true; hoch = true; ok = 1; }
        else if (fall === 4) { n = 4; pos = false; hoch = false; ok = 1; }
        else { n = 4; pos = false; hoch = true; var x2 = xh + ganz(2, 4), y2 = yh + ohneNull(-4, 4); ok = y2 > yh ? 2 : 0; zweiter = ' Außerdem hat der Graph den Hochpunkt ' + m('H_2(' + x2 + '\\,|\\,' + y2 + ')') + ' und dazwischen einen Tiefpunkt.'; }
        var N = hoch ? 'H' : 'T', wort = hoch ? 'Maximum' : 'Minimum', P = N + (fall === 5 ? '_1' : '') + '(' + xh + '\\,|\\,' + yh + ')';
        var gross = (n % 2 === 0) ? (pos ? 'Für x → −∞ und x → +∞ gilt f(x) → +∞.' : 'Für x → −∞ und x → +∞ gilt f(x) → −∞.') : (pos ? 'Für x → −∞ gilt f(x) → −∞, für x → +∞ gilt f(x) → +∞.' : 'Für x → −∞ gilt f(x) → +∞, für x → +∞ gilt f(x) → −∞.');
        var falsch1 = (n % 2 === 0) ? (pos ? 'Für x → −∞ und x → +∞ gilt f(x) → −∞.' : 'Für x → −∞ und x → +∞ gilt f(x) → +∞.') : (pos ? 'Für x → −∞ gilt f(x) → +∞, für x → +∞ gilt f(x) → −∞.' : 'Für x → −∞ gilt f(x) → −∞, für x → +∞ gilt f(x) → +∞.');
        var falsch2 = n % 2 === 0 ? (pos ? 'Für x → −∞ gilt f(x) → −∞, für x → +∞ gilt f(x) → +∞.' : 'Für x → −∞ gilt f(x) → +∞, für x → +∞ gilt f(x) → −∞.') : (pos ? 'Für x → −∞ und x → +∞ gilt f(x) → +∞.' : 'Für x → −∞ und x → +∞ gilt f(x) → −∞.');
        var SCHL = ['Ja, ' + m(P) + ' ist auch das globale ' + wort + ' auf ganz ℝ.', 'Nein, weil der Graph für große Beträge von x noch ' + (hoch ? 'höher' : 'tiefer') + ' kommt.', 'Nein, weil ein anderer Hochpunkt höher liegt.'];
        grund = ['Der Graph kommt nirgends ' + (hoch ? 'höher' : 'tiefer') + ' als im ' + (hoch ? 'Hochpunkt' : 'Tiefpunkt') + '. Das lokale ' + wort + ' ist auch das globale.', 'Wegen des Verhaltens im Unendlichen gibt es Funktionswerte, die ' + (hoch ? 'größer' : 'kleiner') + ' sind. Das ' + wort + ' ist nur lokal.', 'Der andere Hochpunkt liegt höher. Das globale Maximum liegt dort.'][ok];
        return aufgabe(st, { text: 'Der Graph einer ganzrationalen Funktion ' + m('f') + ' vom Grad ' + n + ' mit ' + (pos ? 'positivem' : 'negativem') + ' Leitkoeffizienten hat den ' + (hoch ? 'Hochpunkt' : 'Tiefpunkt') + ' ' + m(P) + '.' + zweiter + ' Ist das lokale ' + wort + ' auch das globale ' + wort + ' auf ganz ℝ?',
          schritte: [S('Verhalten im Unendlichen klären', 'Wie verhält sich ' + m('f') + ' für ' + m('x\\to\\pm\\infty') + '?', wahl({ optionen: [{ html: gross }, { html: falsch1 }, { html: falsch2 }] }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: SCHL.slice(0, fall === 5 ? 3 : 2).map(function (t, i) { return { html: t, ok: i === ok }; }) }), 'Entscheiden', 'Welche Aussage stimmt?'),
          tipps: ['Grad und Vorzeichen des Leitkoeffizienten bestimmen das Verhalten für ' + m('x\\to\\pm\\infty') + '.', 'Geht der Graph an einem Ende nach ' + (hoch ? '+∞' : '−∞') + ', gibt es kein globales ' + wort + '. Sonst vergleiche die ' + (hoch ? 'Hochpunkte' : 'Tiefpunkte') + '.'],
          weg: [{ text: gross }, { text: grund }] });
      }
    ]
  });

  /* ================= A4.5 Krümmung und Wendepunkte ================= */
  A.thema('A4.5', {
    kurz: 'Ein Graph ist eine <b>Linkskurve</b>, wenn er sich wie beim Fahrradfahren nach links krümmt. Dann ist ' + m("f''(x)>0") + '. Bei einer <b>Rechtskurve</b> ist ' + m("f''(x)<0") + '. Ein <b>Wendepunkt</b> ist ein Punkt, an dem sich die Krümmung ändert. Notwendige Bedingung: ' + m("f''(x_W)=0") + '. Hinreichend ist zusätzlich ' + m("f'''(x_W)\\neq 0") + '. Ist am Wendepunkt auch ' + m("f'(x_W)=0") + ', hat der Graph dort eine waagerechte Tangente: ein <b>Sattelpunkt</b>.',
    beispiel: { aufgabe: 'Bestimme den Wendepunkt von ' + m('f(x)=x^3-3x^2+1') + '.', loesung: m("f''(x)=6x-6=0") + ' ergibt ' + m('x=1') + '. ' + m("f'''(1)=6\\neq 0") + '. ' + m('f(1)=-1') + ', also ' + m('W(1\\,|\\,-1)') + '.' },
    arten: [
      function (st) {                          /* Krümmung am Graphen */
        var g = kubisch(), frage = ganz(0, 2), d = aus([1.2, 1.5]), xs = [g.mi - d, g.mi, g.mi + d], namen = ['A', 'B', 'C'];
        var links = g.k > 0 ? 2 : 0, ix = frage === 0 ? 1 : frage === 1 ? links : 2 - links;
        var bild = grossesBild({ kurven: [{ f: g.f }], punkte: xs.map(function (x, i) { return { x: x, y: g.f(x), name: namen[i], wo: g.f(x) > 2.6 ? 'u' : '' }; }) }, 'Graph von f mit drei markierten Punkten');
        var T = ['In welchem markierten Punkt liegt der Wendepunkt?', 'In welchem markierten Punkt ist der Graph eine Linkskurve?', 'In welchem markierten Punkt ist der Graph eine Rechtskurve?'][frage];
        return aufgabe(st, { text: T, bild: bild,
          schritte: [S('Begriff klären', 'Was ist ein Wendepunkt?', wahl({ optionen: [{ html: 'Ein Punkt, an dem sich die Krümmung ändert.' }, { html: 'Ein Punkt mit waagerechter Tangente.' }, { html: 'Ein Punkt, an dem der Graph die x-Achse schneidet.' }] })),
                     S('Linkskurve erkennen', 'Woran erkennst du eine Linkskurve?', wahl({ optionen: [{ html: 'Fährt man den Graphen von links nach rechts ab, lenkt man nach links. Dort ist f″ > 0.' }, { html: 'Der Graph liegt links von der y-Achse.' }, { html: 'Der Graph fällt dort.' }] }))],
          ziel: mitTitel(punktWahl(namen, ix), 'Punkt wählen', 'Welcher Punkt passt?'),
          tipps: ['Stell dir vor, du fährst den Graphen mit dem Fahrrad von links nach rechts ab. Lenkst du nach links, ist es eine Linkskurve.', 'Der Wendepunkt liegt genau zwischen Hoch- und Tiefpunkt. Dort wechselt die Krümmung.'],
          weg: [{ text: 'Links vom Wendepunkt B ist der Graph eine ' + (g.k > 0 ? 'Rechtskurve' : 'Linkskurve') + ', rechts davon eine ' + (g.k > 0 ? 'Linkskurve' : 'Rechtskurve') + '. Gesucht ist also ' + namen[ix] + '.' }] });
      },
      function (st) {                          /* Krümmung an einer Stelle */
        var k, x0, w;
        do { k = zufallsPoly(aus([3, 4])); x0 = ohneNull(-3, 3); w = pw(ab(ab(k)), x0); } while (w === 0);
        var k1 = ab(k), k2 = ab(k1);
        return aufgabe(st, { text: 'Ist der Graph von ' + m('f') + ' an der Stelle ' + m('x_0=' + x0) + ' eine Links- oder eine Rechtskurve?', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)), S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2))],
          ziel: [wert({ titel: 'f″ an der Stelle berechnen', frage: 'Setze ' + m('x=' + x0) + ' in ' + m("f''(x)") + ' ein.', praefix: "f''(" + x0 + ')=', loesung: w }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Linkskurve, weil f″ dort positiv ist.', ok: w > 0 }, { html: 'Rechtskurve, weil f″ dort negativ ist.', ok: w < 0 }] }), 'Krümmung angeben', 'Was folgt aus dem Vorzeichen?')],
          tipps: ['Das Vorzeichen von ' + m("f''") + ' bestimmt die Krümmung.', m("f''(x_0)>0") + ': Linkskurve. ' + m("f''(x_0)<0") + ': Rechtskurve.'],
          weg: ["f'(x)=" + pT(k1) + ",\\quad f''(x)=" + pT(k2), "f''(" + x0 + ')=' + dez(w), { text: w > 0 ? 'f″ ist positiv: Linkskurve.' : 'f″ ist negativ: Rechtskurve.' }] });
      },
      function (st) {                          /* Wendepunkt Grad 3 */
        var a, xw, k;
        do { a = aus([-2, -1, 1, 2]); xw = ohneNull(-3, 3); k = [a, -3 * a * xw, ganz(-6, 6), ganz(-5, 5)]; } while (Math.abs(pw(k, xw)) > 60);
        var k1 = ab(k), k2 = ab(k1), k3 = ab(k2), yw = pw(k, xw);
        return aufgabe(st, { text: 'Bestimme den Wendepunkt des Graphen von ' + m('f') + '.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)), S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2)),
                     S('Dritte Ableitung bilden', 'Für die hinreichende Bedingung brauchst du ' + m("f'''") + '.', ablT("f'''", k3))],
          ziel: [wert({ titel: 'Wendestelle berechnen', frage: 'Löse ' + m("f''(x)=0") + '. Da ' + m("f'''") + ' nie 0 ist, ist das die Wendestelle.', praefix: 'x_W=', loesung: xw }),
                 wert({ titel: 'y-Koordinate berechnen', frage: 'Setze die Wendestelle in ' + m('f') + ' ein.', praefix: 'y_W=', loesung: yw })],
          tipps: ['Notwendige Bedingung: ' + m("f''(x)=0") + '. Hinreichend: zusätzlich ' + m("f'''(x_W)\\neq 0") + '.', m("f''(x)=" + pT(k2) + '=0') + '. Löse nach ' + m('x') + ' auf und setze das Ergebnis in ' + m('f') + ' ein.'],
          weg: ["f''(x)=" + pT(k2) + '=0\\ \\Rightarrow\\ x_W=' + xw, "f'''(x)=" + pT(k3) + '\\neq 0', 'y_W=f(' + xw + ')=' + dez(yw), 'W\\left(' + xw + '\\,|\\,' + dez(yw) + '\\right)'] });
      },
      function (st) {                          /* zwei Wendestellen Grad 4 */
        var a, w1, w2;
        do { a = aus([-1, 1]); w1 = ganz(-3, 3); w2 = ganz(-3, 3); } while (w1 >= w2 || w1 + w2 === 0 || w1 * w2 === 0);
        var k = [a, -2 * a * (w1 + w2), 6 * a * w1 * w2, ganz(-6, 6), ganz(-5, 5)], k1 = ab(k), k2 = ab(k1);
        return aufgabe(st, { text: 'Bestimme die Wendestellen des Graphen von ' + m('f') + '.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)), S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2)),
                     normSchritt(null, String(12 * a), w1, w2, "f''")].concat(pqTeil(w1, w2)),
          ziel: loesungen([w1, w2], { was: 'Wendestelle' }),
          tipps: ['Setze ' + m("f''(x)=0") + ', teile durch ' + m(String(12 * a)) + ' und nutze die p-q-Formel.', 'Beide Lösungen sind einfache Nullstellen von ' + m("f''") + '. Dort wechselt ' + m("f''") + ' das Vorzeichen, also sind es Wendestellen.'],
          weg: ["f''(x)=" + pT(k2) + '=0\\quad\\Big|\\,:' + kl(12 * a), poly([1, -(w1 + w2), w1 * w2]) + '=0'].concat(pqWeg(w1, w2)).concat([{ text: 'An beiden Stellen wechselt f″ das Vorzeichen (oder: f‴ ist dort nicht 0).' }]) });
      },
      function (st) {                          /* Sattelpunkt */
        var a = aus([-1, 1]), d = ohneNull(-2, 2), s = muenze() ? 0 : ohneNull(-4, 4), e = ganz(-4, 4);
        var k = [a, -3 * a * d, 3 * a * d * d + s, -a * d * d * d - s * d + e], k1 = ab(k), k2 = ab(k1);
        return aufgabe(st, { text: 'Bestimme die Wendestelle von ' + m('f') + ' und entscheide, ob der Wendepunkt ein Sattelpunkt ist.', gegeben: 'f(x)=' + pT(k),
          schritte: [S('Erste Ableitung bilden', 'Leite ' + m('f') + ' ab.', ablT("f'", k1)), S('Zweite Ableitung bilden', 'Leite ' + m("f'") + ' ab.', ablT("f''", k2)),
                     S('Wendestelle berechnen', 'Löse ' + m("f''(x)=0") + '.', wert({ praefix: 'x_W=', loesung: d }))],
          ziel: [wert({ titel: 'Steigung im Wendepunkt berechnen', frage: 'Setze die Wendestelle in ' + m("f'") + ' ein.', praefix: "f'(x_W)=", loesung: s }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, der Wendepunkt ist ein Sattelpunkt.', ok: s === 0 }, { html: 'Nein, der Wendepunkt ist kein Sattelpunkt.', ok: s !== 0 }] }), 'Entscheiden', 'Ist der Wendepunkt ein Sattelpunkt?')],
          tipps: ['Ein Sattelpunkt ist ein Wendepunkt mit waagerechter Tangente: ' + m("f''(x_W)=0") + ' und ' + m("f'(x_W)=0") + '.', 'Bestimme ' + m('x_W') + ' aus ' + m("f''(x)=" + pT(k2) + '=0') + ' und setze es in ' + m("f'(x)=" + pT(k1)) + ' ein.'],
          weg: ["f''(x)=" + pT(k2) + '=0\\ \\Rightarrow\\ x_W=' + d, "f'(" + d + ')=' + dez(s), { text: s === 0 ? 'Die Tangente im Wendepunkt ist waagerecht: Sattelpunkt.' : 'Die Tangente im Wendepunkt ist nicht waagerecht: kein Sattelpunkt.' }] });
      }
    ]
  });

  /* ================= A4.6 Funktionsuntersuchung im Sachzusammenhang =================
     Modell: f(t) = a t³ + b t² + d mit f'(t) = 3a t (t − t2), also Tiefpunkt bei 0 und Hochpunkt bei t2 (a < 0),
     Wendestelle bei t2/2. Die Kontexte geben Größe, Einheit und Zeit an. */
  var SACH = [
    { name: 'T', groesse: 'die Temperatur', akk: 'die Temperatur', pron: 'sie', w: [15, 30], wSchritt: 1, groesseG: 'der Temperatur', einheit: '°C', rate: '°C pro Stunde', zeit: 'Stunden nach 8 Uhr', uhr: 8, a: [-0.5], t2: [2, 4], d: [8, 14],
      satz: 'An einem Sommertag wird die Temperatur gemessen.', hoechst: 'am wärmsten', steigt: 'steigt die Temperatur', sinkt: 'sinkt die Temperatur' },
    { name: 'h', groesse: 'der Wasserstand', akk: 'den Wasserstand', pron: 'er', w: [20, 60], wSchritt: 1, groesseG: 'des Wasserstands', einheit: 'cm', rate: 'cm pro Stunde', zeit: 'Stunden nach Beginn der Messung', a: [-1, -0.5], t2: [2, 4, 6], d: [20, 60],
      satz: 'Nach einem starken Regen steigt der Wasserstand eines Baches und sinkt danach wieder.', hoechst: 'am höchsten', steigt: 'steigt der Wasserstand', sinkt: 'sinkt der Wasserstand' },
    { name: 'B', groesse: 'die Zahl der Besucher', akk: 'die Zahl der Besucher', pron: 'sie', w: [5, 40], wSchritt: 10, groesseG: 'der Besucherzahl', einheit: 'Personen', rate: 'Personen pro Stunde', zeit: 'Stunden nach Öffnung', a: [-2, -1], t2: [4, 6], d: [10, 40],
      satz: 'In einem Freibad wird gezählt, wie viele Besucher gerade da sind.', hoechst: 'am größten', steigt: 'steigt die Besucherzahl', sinkt: 'sinkt die Besucherzahl' }
  ];
  function sachModell(K) {
    var a = aus(K.a), t2 = aus(K.t2), d = ganz(K.d[0], K.d[1]), k = [a, -1.5 * a * t2, 0, d];
    var T = t2 + ganz(1, t2);
    while (T > t2 + 1 && pw(k, T) < d / 2) T--;           // Größe bleibt im Zeitraum deutlich positiv
    return { K: K, a: a, t2: t2, d: d, k: k, k1: ab(k), k2: ab(ab(k)), T: T, f: function (t) { return pw(k, t); } };
  }
  function sachText(M) { return M.K.satz + ' ' + m(M.K.name + '(t)') + ' gibt ' + M.K.akk + ' in ' + M.K.einheit + ' an, ' + m('t') + ' in ' + M.K.zeit + '.'; }
  function zeitpunkt(K, t) { return K.uhr ? (K.uhr + t) + ' Uhr' : 'nach ' + std(t); }
  function std(t) { return t === 1 ? '1 Stunde' : dezText(t) + ' Stunden'; }
  A.thema('A4.6', {
    kurz: 'In Sachaufgaben beschreibt eine Funktion eine Größe, die sich mit der Zeit ändert. Übersetze die Frage zuerst in Mathematik: Der <b>größte oder kleinste Wert</b> ist ein Hoch- oder Tiefpunkt von ' + m('f') + ' (Ränder prüfen). Die <b>Änderungsrate</b> zu einem Zeitpunkt ist ' + m("f'(t)") + '. Die <b>stärkste Zunahme oder Abnahme</b> liegt an einer Wendestelle von ' + m('f') + ', also an einem Extrempunkt von ' + m("f'") + '. Gib das Ergebnis am Ende als Antwortsatz mit Einheit an.',
    beispiel: { aufgabe: m('T(t)=-0{,}5t^3+3t^2+10') + ' ist die Temperatur in °C, ' + m('t') + ' in Stunden nach 8 Uhr. Wann steigt die Temperatur am stärksten?', loesung: m("T''(t)=-3t+6=0") + ' ergibt ' + m('t=2') + '. ' + m("T'(2)=6") + '. Um 10 Uhr steigt die Temperatur am stärksten, mit 6 °C pro Stunde.' },
    arten: [
      function (st) {                          /* größter oder kleinster Wert */
        var K = aus(SACH), M = sachModell(K), N = K.name, max = muenze(0.6), kandidat, wertK;
        if (max) { kandidat = M.t2; wertK = M.f(M.t2); }
        else { var fT = M.f(M.T); kandidat = fT < M.d ? M.T : 0; wertK = Math.min(fT, M.d); if (fT === M.d) { M.T -= 1; fT = M.f(M.T); kandidat = fT < M.d ? M.T : 0; wertK = Math.min(fT, M.d); } }
        var frage = max ? 'Wann ist ' + K.groesse + ' im Zeitraum von ' + m('t=0') + ' bis ' + m('t=' + M.T) + ' ' + K.hoechst + '? Wie groß ist ' + K.pron + ' dann?' : 'Wann ist ' + K.groesse + ' im Zeitraum von ' + m('t=0') + ' bis ' + m('t=' + M.T) + ' am kleinsten? Wie groß ist ' + K.pron + ' dann?';
        var schritte = [S('Ableitung bilden', 'Leite ' + m(N) + ' nach ' + m('t') + ' ab.', ablT(N + "'", M.k1, 't')),
                        S('Waagerechte Tangente: zweite Stelle', m(N + "'(t)=0") + ' hat die Lösung ' + m('t=0') + ' und eine zweite Lösung. Klammere ' + m('t') + ' aus und gib die zweite an.', wert({ praefix: 't=', loesung: M.t2 }))];
        if (max) schritte.push(S('Art prüfen', 'Berechne ' + m(N + "''(" + M.t2 + ')') + '.', wert({ praefix: N + "''(" + M.t2 + ')=', loesung: pw(M.k2, M.t2) })));
        else schritte.push(S('Wert am Anfang', 'Bei ' + m('t=0') + ' liegt ein Tiefpunkt. Berechne den Wert dort.', wert({ praefix: N + '(0)=', loesung: M.d })),
                           S('Wert am Ende des Zeitraums', 'Der Rand kann noch tiefer liegen. Berechne ' + m(N + '(' + M.T + ')') + '.', wert({ praefix: N + '(' + M.T + ')=', loesung: M.f(M.T) })));
        return aufgabe(st, { text: sachText(M) + ' ' + frage, gegeben: N + '(t)=' + pT(M.k, 't'),
          schritte: schritte,
          ziel: [wert({ titel: 'Zeitpunkt angeben', frage: 'Zu welchem Zeitpunkt ' + m('t') + '?', praefix: 't=', loesung: kandidat }),
                 wert({ titel: (max ? 'Größten' : 'Kleinsten') + ' Wert angeben', frage: 'Wie groß ist ' + K.groesse + ' dann?', praefix: N + '(' + kandidat + ')=', einheit: K.einheit, loesung: wertK })],
          tipps: [max ? 'Gesucht ist ein Hochpunkt: ' + m(N + "'(t)=0") + ' und ' + m(N + "''(t)<0") + '.' : 'Gesucht ist der kleinste Wert im Zeitraum. Vergleiche den Tiefpunkt mit dem Wert am Rand.',
                  m(N + "'(t)=" + pT(M.k1, 't')) + '. Klammere ' + m('t') + ' aus und nutze den Satz vom Nullprodukt.'],
          weg: [N + "'(t)=" + pT(M.k1, 't') + '=0\\ \\Rightarrow\\ t=0\\ \\text{oder}\\ t=' + M.t2,
                max ? N + "''(" + M.t2 + ')=' + dez(pw(M.k2, M.t2)) + '<0\\ \\Rightarrow\\ \\text{Hochpunkt}' : N + '(0)=' + dez(M.d) + ',\\quad ' + N + '(' + M.T + ')=' + dez(M.f(M.T)),
                { text: (K.uhr ? 'Um ' + zeitpunkt(K, kandidat) : 'Nach ' + std(kandidat)) + ' ist ' + K.groesse + ' ' + (max ? K.hoechst : 'am kleinsten') + ': ' + dezText(wertK) + ' ' + K.einheit + '.' }] });
      },
      function (st) {                          /* stärkste Zunahme */
        var K = aus(SACH), M = sachModell(K), N = K.name, tw = M.t2 / 2, r = pw(M.k1, tw);
        return aufgabe(st, { text: sachText(M) + ' Wann ' + K.steigt + ' am stärksten? Wie schnell ' + K.steigt + ' dann?', gegeben: N + '(t)=' + pT(M.k, 't'),
          schritte: [S('Ableitung bilden', 'Die Änderungsrate ist ' + m(N + "'") + '. Leite ab.', ablT(N + "'", M.k1, 't')),
                     S('Zweite Ableitung bilden', 'Die stärkste Zunahme liegt dort, wo ' + m(N + "'") + ' am größten ist. Leite ' + m(N + "'") + ' ab.', ablT(N + "''", M.k2, 't'))],
          ziel: [wert({ titel: 'Zeitpunkt der stärksten Zunahme', frage: 'Löse ' + m(N + "''(t)=0") + '.', praefix: 't=', loesung: tw }),
                 wert({ titel: 'Änderungsrate zu diesem Zeitpunkt', frage: 'Setze den Zeitpunkt in ' + m(N + "'") + ' ein.', praefix: N + "'(" + dez(tw) + ')=', einheit: K.rate, loesung: r })],
          tipps: ['Die stärkste Zunahme ist der Hochpunkt von ' + m(N + "'") + ', also die Wendestelle von ' + m(N) + ': ' + m(N + "''(t)=0") + '.', m(N + "''(t)=" + pT(M.k2, 't') + '=0') + '. Setze das Ergebnis in ' + m(N + "'(t)") + ' ein, nicht in ' + m(N) + '.'],
          weg: [N + "''(t)=" + pT(M.k2, 't') + '=0\\ \\Rightarrow\\ t=' + dez(tw), N + "'''(t)=" + dez(6 * M.a) + '<0', N + "'(" + dez(tw) + ')=' + dez(r),
                { text: (K.uhr ? 'Um ' + zeitpunkt(K, tw) : 'Nach ' + std(tw)) + ' ' + K.steigt + ' am stärksten, mit ' + dezText(r) + ' ' + K.rate + '.' }] });
      },
      function (st) {                          /* momentane Änderungsrate */
        var K = aus(SACH), M = sachModell(K), N = K.name, t0;
        do { t0 = ganz(1, M.T); } while (t0 === M.t2);
        var r = pw(M.k1, t0);
        return aufgabe(st, { text: sachText(M) + ' Wie schnell ändert sich ' + K.groesse + ' ' + (K.uhr ? 'um ' + zeitpunkt(K, t0) : 'nach ' + std(t0)) + '?', gegeben: N + '(t)=' + pT(M.k, 't'),
          schritte: [S('Ableitung bilden', 'Die momentane Änderungsrate ist die Ableitung. Leite ' + m(N) + ' ab.', ablT(N + "'", M.k1, 't')),
                     S('Zeitpunkt bestimmen', 'Welcher Wert von ' + m('t') + ' gehört zu diesem Zeitpunkt?', wert({ praefix: 't=', loesung: t0 }))],
          ziel: [wert({ titel: 'Änderungsrate berechnen', frage: 'Setze ' + m('t=' + t0) + ' in ' + m(N + "'") + ' ein.', praefix: N + "'(" + t0 + ')=', einheit: K.rate, loesung: r }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Zu diesem Zeitpunkt ' + K.steigt + '.', ok: r > 0 }, { html: 'Zu diesem Zeitpunkt ' + K.sinkt + '.', ok: r < 0 }] }), 'Deuten', 'Was bedeutet das Vorzeichen?')],
          tipps: ['Die momentane Änderungsrate ist ' + m(N + "'(t)") + '. Ihre Einheit ist ' + K.rate + '.', 'Bilde ' + m(N + "'(t)=" + pT(M.k1, 't')) + ' und setze ' + m('t=' + t0) + ' ein. Ein negatives Ergebnis heißt: Die Größe nimmt ab.'],
          weg: [N + "'(t)=" + pT(M.k1, 't'), N + "'(" + t0 + ')=' + dez(r), { text: (K.uhr ? 'Um ' + zeitpunkt(K, t0) : 'Nach ' + std(t0)) + ' ' + (r > 0 ? K.steigt : K.sinkt) + ' mit ' + dezText(Math.abs(r)) + ' ' + K.rate + '.' }] });
      },
      function (st) {                          /* Sache -> Mathematik */
        var K = aus(SACH), N = K.name, t1 = ganz(1, 3), t2 = t1 + ganz(1, 3), w = ganz(K.w[0], K.w[1]) * K.wSchritt, r = ganz(2, 6) * K.wSchritt;
        var zp = function (t) { return K.uhr ? 'um ' + (K.uhr + t) + ' Uhr' : 'nach ' + std(t); };
        var F = [
          { frage: 'Wann ist ' + K.groesse + ' ' + K.hoechst + '?', tex: N + "'(t)=0\\ \\text{und}\\ " + N + "''(t)<0\\ \\text{lösen}", art: 0 },
          { frage: 'Wann ' + K.steigt + ' am stärksten?', tex: N + "''(t)=0\\ \\text{lösen (Wendestelle)}", art: 0 },
          { frage: 'Wie schnell ' + K.steigt + ' ' + zp(t1) + '?', tex: N + "'(" + t1 + ')\\ \\text{berechnen}', art: 2 },
          { frage: 'Wie groß ist ' + K.groesse + ' ' + zp(t1) + '?', tex: N + '(' + t1 + ')\\ \\text{berechnen}', art: 1 },
          { frage: 'Wann beträgt ' + K.groesse + ' ' + w + ' ' + K.einheit + '?', tex: N + '(t)=' + w + '\\ \\text{lösen}', art: 0 },
          { frage: 'Wann ' + K.steigt + ' mit ' + r + ' ' + K.rate + '?', tex: N + "'(t)=" + r + '\\ \\text{lösen}', art: 0 },
          { frage: 'Um wie viel ändert sich ' + K.groesse + ' ' + (K.uhr ? 'zwischen ' + (K.uhr + t1) + ' Uhr und ' + (K.uhr + t2) + ' Uhr' : 'zwischen ' + t1 + ' und ' + t2 + ' Stunden') + ' im Durchschnitt pro Stunde?', tex: '\\frac{' + N + '(' + t2 + ')-' + N + '(' + t1 + ')}{' + t2 + '-' + t1 + '}\\ \\text{berechnen}', art: 2 }
        ];
        var ix = ganz(0, F.length - 1), rest = mische(F.filter(function (x, i) { return i !== ix; })).slice(0, 3);
        var ARTT = ['einem Zeitpunkt', 'einem Wert ' + K.groesseG, 'einer Änderungsrate'];
        return aufgabe(st, { text: m(N + '(t)') + ' beschreibt ' + K.akk + ' in ' + K.einheit + ', ' + m('t') + ' ist die Zeit in ' + K.zeit + '. Welcher mathematische Ansatz passt zur Frage: „' + F[ix].frage + '“',
          schritte: [S('Gesuchtes klären', 'Wonach wird gefragt?', wahl({ festeReihenfolge: true, optionen: ARTT.map(function (t, i) { return { html: 'Nach ' + t + '.', ok: i === F[ix].art }; }) }))],
          ziel: mitTitel(wahl({ optionen: [{ tex: F[ix].tex }].concat(rest.map(function (x) { return { tex: x.tex }; })) }), 'Ansatz wählen', 'Welcher Ansatz beantwortet die Frage?'),
          tipps: ['Fragen nach einem Wert der Größe: ' + m(N) + '. Fragen nach „wie schnell“: ' + m(N + "'") + '. Fragen nach dem größten Wert: Hochpunkt von ' + m(N) + '.', '„Am stärksten steigen“ heißt: ' + m(N + "'") + ' ist maximal, also Wendestelle von ' + m(N) + '. Ist ein Wert gegeben und der Zeitpunkt gesucht, löst du eine Gleichung.'],
          weg: [{ text: 'Die Frage fragt nach ' + ARTT[F[ix].art] + '.' }, F[ix].tex] });
      },
      function (st) {                          /* Mathematik -> Sache */
        var K = aus(SACH), N = K.name, t1 = ganz(1, 5), w = ganz(K.w[0], K.w[1]) * K.wSchritt, r5 = ganz(2, 6) * K.wSchritt, t3 = t1 + ganz(1, 3);
        var zp = function (t) { return K.uhr ? 'Um ' + (K.uhr + t) + ' Uhr' : 'Nach ' + std(t); };
        var D = [
          { tex: N + '(' + t1 + ')=' + w, s: zp(t1) + ' beträgt ' + K.groesse + ' ' + w + ' ' + K.einheit + '.' },
          { tex: N + "'(" + t1 + ')=' + r5, s: zp(t1) + ' ' + K.steigt + ' mit ' + r5 + ' ' + K.rate + '.' },
          { tex: N + "'(" + t1 + ')=-' + r5, s: zp(t1) + ' ' + K.sinkt + ' mit ' + r5 + ' ' + K.rate + '.' },
          { tex: N + "'(" + t1 + ")=0\\ \\text{und}\\ " + N + "''(" + t1 + ')<0', s: zp(t1) + ' ist ' + K.groesse + ' ' + K.hoechst + '.' },
          { tex: N + "''(" + t1 + ")=0\\ \\text{und}\\ " + N + "'\\ \\text{hat dort ein Maximum}", s: zp(t1) + ' ' + K.steigt + ' am stärksten.' },
          { tex: N + "'(t)<0\\ \\text{für}\\ " + t1 + '<t<' + t3, s: (K.uhr ? 'Zwischen ' + (K.uhr + t1) + ' Uhr und ' + (K.uhr + t3) + ' Uhr' : 'Zwischen ' + t1 + ' und ' + t3 + ' Stunden') + ' ' + K.sinkt + '.' }
        ];
        var ix = ganz(0, D.length - 1), rest = mische(D.filter(function (x, i) { return i !== ix; })).slice(0, 3);
        return aufgabe(st, { text: m(N + '(t)') + ' beschreibt ' + K.akk + ' in ' + K.einheit + ', ' + m('t') + ' ist die Zeit in ' + K.zeit + '. Was bedeutet die Aussage ' + m(D[ix].tex) + ' im Sachzusammenhang?',
          schritte: [S('Bedeutung von ' + N + '′ klären', 'Was beschreibt ' + m(N + "'(t)") + ' in diesem Sachzusammenhang?', wahl({ optionen: [
                       { html: 'Wie schnell sich ' + K.groesse + ' zum Zeitpunkt t ändert, in ' + K.rate + '.' }, { html: 'Wie groß ' + K.groesse + ' zum Zeitpunkt t ist, in ' + K.einheit + '.' }, { html: 'Um wie viel sich ' + K.groesse + ' seit Beginn insgesamt geändert hat.' }] }))],
          ziel: mitTitel(wahl({ optionen: [{ html: D[ix].s }].concat(rest.map(function (x) { return { html: x.s }; })) }), 'Bedeutung wählen', 'Welcher Satz passt?'),
          tipps: [m(N + '(t)') + ' ist ' + K.groesse + ' in ' + K.einheit + '. ' + m(N + "'(t)") + ' ist die Änderungsrate in ' + K.rate + '.', m(N + "'=0") + ' mit ' + m(N + "''<0") + ': größter Wert. ' + m(N + "''=0") + ' mit maximalem ' + m(N + "'") + ': stärkste Zunahme.'],
          weg: [{ text: D[ix].s }] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
