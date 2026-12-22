/* Aufgaben – Q1 (F1, F2, F5, F6, Bereich „Optimierung, Steckbriefe und Parameter“) und Q2 (F3, F4, Bereich „Exponentialfunktionen und Ableitungsregeln“)
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe). */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, poly = H.poly, summe = H.summe, m = H.m, runde = H.runde,
      Br = H.Br, brTex = H.brTex, linTex = H.linTex,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function pw(k, x) { return runde(k.reduce(function (s, c) { return s * x + c; }, 0), 6); }
  function ab(k) { var n = k.length - 1; if (n === 0) return [0]; return k.slice(0, n).map(function (c, i) { return runde(c * (n - i), 6); }); }
  /* Term in einer anderen Variablen (a, u, y …) */
  function termIn(v, o) { o.variable = v; o.bausteine = o.bausteine || [v, 'hoch2', 'hoch', 'bruch']; return term(o); }
  function klT(t) { return t.charAt(0) === '-' ? '\\left(' + t + '\\right)' : t; }
  function fk(a) { return a === 1 ? '' : a === -1 ? '-' : dez(a); }

  /* ================= F1 Steckbriefaufgaben ================= */
  A.thema('F1', {
    kurz: 'Bei einer <b>Steckbriefaufgabe</b> suchst du den Funktionsterm. Du übersetzt jede Eigenschaft in eine Gleichung: Ein Punkt ' + m('P(p\\,|\\,q)') + ' auf dem Graphen heißt ' + m("f(p)=q") + '. Ein Extrempunkt bei ' + m('p') + ' heißt zusätzlich ' + m("f'(p)=0") + ', ein Wendepunkt ' + m("f''(p)=0") + '. Dann löst du das Gleichungssystem. Bei Übergängen, etwa von Straßen oder Gleisen, heißt <b>knickfrei</b>: gleicher Funktionswert und gleiche Steigung, ' + m("f(p)=g(p)") + ' und ' + m("f'(p)=g'(p)") + '. <b>Ruckfrei</b> heißt zusätzlich gleiche Krümmung: ' + m("f''(p)=g''(p)") + '.',
    beispiel: { aufgabe: 'Eine Parabel ' + m('f(x)=ax^2+bx+c') + ' geht durch ' + m('(0\\,|\\,1)') + ' und hat den Extrempunkt ' + m('(1\\,|\\,-1)') + '.', loesung: m('c=1') + ', aus ' + m("f'(1)=2a+b=0") + ' folgt ' + m('b=-2a') + '. Aus ' + m('f(1)=a-2a+1=-1') + ' folgt ' + m('a=2') + ', also ' + m('f(x)=2x^2-4x+1') + '.' },
    arten: [
      function (st) {                          /* Bedingungen übersetzen */
        var p, q; do { p = ohneNull(-3, 3); q = ganz(-5, 5); } while (p === q || q === 0);
        var fall = aus(['hoch', 'tief', 'wende', 'steig']), s = ohneNull(-4, 4);
        var satz = { hoch: 'hat den Hochpunkt ' + m('H(' + p + '\\,|\\,' + q + ')'), tief: 'hat den Tiefpunkt ' + m('T(' + p + '\\,|\\,' + q + ')'),
                     wende: 'hat den Wendepunkt ' + m('W(' + p + '\\,|\\,' + q + ')'), steig: 'geht durch ' + m('P(' + p + '\\,|\\,' + q + ')') + ' und hat dort die Steigung ' + m(s) }[fall];
        var zweite = fall === 'wende' ? [["f''(" + p + ')=0', true], ["f'(" + p + ')=0'], ['f(' + p + ')=0']]
                   : fall === 'steig' ? [["f'(" + p + ')=' + s, true], ['f(' + p + ')=' + s], ["f''(" + p + ')=' + s]]
                   : [["f'(" + p + ')=0', true], ["f''(" + p + ')=0'], ['f(' + p + ')=0']];
        var frage2 = fall === 'wende' ? 'Welche Bedingung folgt daraus, dass dort ein Wendepunkt ist?' : fall === 'steig' ? 'Welche Bedingung gehört zur Steigung?' : 'Welche Bedingung gehört zur waagerechten Tangente im Extrempunkt?';
        return aufgabe(st, { text: 'Der Graph einer Funktion ' + m('f') + ' ' + satz + '. Übersetze das in Bedingungen.',
          schritte: [S('Punkt auf dem Graphen', 'Welche Bedingung folgt daraus, dass der Punkt auf dem Graphen liegt?', wahl({ optionen: [{ tex: 'f(' + p + ')=' + q }, { tex: 'f(' + q + ')=' + p }, { tex: "f'(" + p + ')=' + q }] }))],
          ziel: mitTitel(wahl({ optionen: zweite.map(function (z) { return { tex: z[0], ok: !!z[1] }; }) }), 'Zweite Bedingung', frage2),
          tipps: ['Liegt ' + m('(p\\,|\\,q)') + ' auf dem Graphen, gilt ' + m('f(p)=q') + '.', fall === 'wende' ? 'Im Wendepunkt ist die zweite Ableitung 0.' : fall === 'steig' ? 'Die Steigung an der Stelle ' + m('p') + ' ist ' + m("f'(p)") + '.' : 'Im Extrempunkt ist die Tangente waagerecht, also die erste Ableitung 0.'],
          weg: ['f(' + p + ')=' + q, zweite[0][0]] });
      },
      function (st) {                          /* Parabel aus drei Angaben */
        var a = aus([-2, -1, 1, 2, 3]), x0 = aus([-2, -1, 1, 2]), c = ganz(-5, 5), b = -2 * a * x0, x1;
        do { x1 = ganz(-3, 3); } while (x1 === 0 || x1 === x0 || x1 === 2 * x0);
        var k = [a, b, c], y1 = pw(k, x1), fa = x1 * x1 - 2 * x0 * x1;
        return aufgabe(st, { text: 'Gesucht ist eine quadratische Funktion ' + m('f(x)=ax^2+bx+c') + '. Ihr Graph schneidet die y-Achse bei ' + m('y=' + c) + ', hat an der Stelle ' + m('x=' + x0) + ' einen Extrempunkt und geht durch ' + m('P(' + x1 + '\\,|\\,' + dez(y1) + ')') + '. Bestimme ' + m('f(x)') + '.',
          schritte: [S('b durch a ausdrücken', 'Es gilt ' + m("f'(x)=2ax+b") + '. Aus ' + m("f'(" + x0 + ')=0') + ' folgt eine Gleichung. Löse sie nach ' + m('b') + ' auf.', termIn('a', { praefix: 'b=', loesung: summe([[-2 * x0, 'a']]) })),
                     S('a bestimmen', 'Setze ' + m('c=' + c) + ' und ' + m('b') + ' in ' + m('f(' + x1 + ')=' + dez(y1)) + ' ein. Wie groß ist ' + m('a') + '?', wert({ praefix: 'a=', loesung: a })),
                     S('b berechnen', 'Wie groß ist ' + m('b') + '?', wert({ praefix: 'b=', loesung: b }))],
          ziel: term({ titel: 'Funktionsterm angeben', frage: 'Gib den Funktionsterm an.', praefix: 'f(x)=', loesung: poly(k) }),
          tipps: ['Die y-Achse wird bei ' + m('f(0)=c') + ' geschnitten, also ' + m('c=' + c) + '.', 'Aus ' + m("f'(" + x0 + ')=' + (2 * x0) + 'a+b=0') + ' folgt ' + m('b=' + summe([[-2 * x0, 'a']])) + '. Eingesetzt: ' + m(summe([[fa, 'a']]) + vz(c) + '=' + dez(y1)) + '.'],
          weg: ['c=' + c, "f'(" + x0 + ')=' + summe([[2 * x0, 'a'], [1, 'b']]) + '=0\\ \\Rightarrow\\ b=' + summe([[-2 * x0, 'a']]), summe([[fa, 'a']]) + vz(c) + '=' + dez(y1) + '\\ \\Rightarrow\\ a=' + a + ',\\ b=' + b, 'f(x)=' + poly(k)] });
      },
      function (st) {                          /* punktsymmetrische Funktion 3. Grades */
        var x0 = aus([-2, -1, 1, 2]), a = Math.abs(x0) === 2 ? aus([-1, -0.5, 0.5, 1]) : aus([-2, -1, 1, 2]), b = -3 * x0 * x0 * a, y0 = runde(-2 * a * x0 * x0 * x0, 6);
        var art = (a > 0) === (x0 > 0) ? 'Tiefpunkt' : 'Hochpunkt';
        return aufgabe(st, { text: 'Der Graph einer ganzrationalen Funktion 3. Grades ist punktsymmetrisch zum Ursprung und hat den ' + art + ' ' + m('(' + x0 + '\\,|\\,' + dez(y0) + ')') + '. Bestimme ' + m('f(x)') + '.',
          schritte: [S('Ansatz wählen', 'Welcher Ansatz passt zur Punktsymmetrie zum Ursprung?', wahl({ optionen: [{ tex: 'f(x)=ax^3+bx' }, { tex: 'f(x)=ax^3+bx^2' }, { tex: 'f(x)=ax^3+b' }] })),
                     S('b durch a ausdrücken', 'Es gilt ' + m("f'(x)=3ax^2+b") + '. Löse ' + m("f'(" + x0 + ')=0') + ' nach ' + m('b') + ' auf.', termIn('a', { praefix: 'b=', loesung: summe([[-3 * x0 * x0, 'a']]) })),
                     S('a bestimmen', 'Setze in ' + m('f(' + x0 + ')=' + dez(y0)) + ' ein. Wie groß ist ' + m('a') + '?', wert({ praefix: 'a=', loesung: a }))],
          ziel: term({ titel: 'Funktionsterm angeben', frage: 'Berechne ' + m('b') + ' und gib den Funktionsterm an.', praefix: 'f(x)=', loesung: summe([[a, 'x^3'], [b, 'x']]) }),
          tipps: ['Punktsymmetrie zum Ursprung: nur ungerade Exponenten, also ' + m('f(x)=ax^3+bx') + '.', 'Aus ' + m("f'(" + x0 + ')=' + (3 * x0 * x0) + 'a+b=0') + ' folgt ' + m('b=' + (-3 * x0 * x0) + 'a') + '. Eingesetzt: ' + m(summe([[-2 * x0 * x0 * x0, 'a']]) + '=' + dez(y0)) + '.'],
          weg: ['f(x)=ax^3+bx', "f'(" + x0 + ')=' + (3 * x0 * x0) + 'a+b=0\\ \\Rightarrow\\ b=' + (-3 * x0 * x0) + 'a', 'f(' + x0 + ')=' + summe([[-2 * x0 * x0 * x0, 'a']]) + '=' + dez(y0) + '\\ \\Rightarrow\\ a=' + dez(a) + ',\\ b=' + dez(b), 'f(x)=' + summe([[a, 'x^3'], [b, 'x']])] });
      },
      function (st) {                          /* Anschlussbedingungen: knickfrei oder ruckfrei */
        var a = aus([-1, -0.5, 0.5, 1, 2]), b = ganz(-3, 3), c = ganz(-3, 3), p = ohneNull(-2, 2), ruck = muenze(), gk = [a, b, c];
        var gp = pw(gk, p), g1 = runde(2 * a * p + b, 6), g2 = runde(2 * a, 6);
        var wort = ruck ? 'ruckfrei' : 'knickfrei', P = '(' + p + ')';
        var bed = ruck ? "f" + P + "=g" + P + ",\\ f'" + P + "=g'" + P + ",\\ f''" + P + "=g''" + P : "f" + P + "=g" + P + ",\\ f'" + P + "=g'" + P;
        var opt = ruck ? [{ tex: bed, ok: true }, { tex: "f" + P + "=g" + P + ",\\ f'" + P + "=g'" + P }, { tex: "f''" + P + "=g''" + P }]
                       : [{ tex: bed, ok: true }, { tex: "f" + P + "=g" + P }, { tex: "f'" + P + "=g'" + P + ",\\ f''" + P + "=g''" + P }];
        var ziel = [wert({ titel: 'Funktionswert', frage: 'Welchen Wert muss ' + m('f' + P) + ' haben?', praefix: 'f' + P + '=', loesung: gp }),
                    wert({ titel: 'Steigung', frage: 'Welchen Wert muss ' + m("f'" + P) + ' haben?', praefix: "f'" + P + '=', loesung: g1 })];
        if (ruck) ziel.push(wert({ titel: 'Krümmung', frage: 'Welchen Wert muss ' + m("f''" + P) + ' haben?', praefix: "f''" + P + '=', loesung: g2 }));
        return aufgabe(st, { text: 'Eine Straße verläuft bis zur Stelle ' + m('x=' + p) + ' entlang des Graphen von ' + m('g(x)=' + poly(gk)) + '. Danach soll sie entlang des Graphen einer Funktion ' + m('f') + ' weitergehen. Der Übergang bei ' + m('x=' + p) + ' soll <b>' + wort + '</b> sein. Welche Werte müssen ' + (ruck ? m('f' + P) + ', ' + m("f'" + P) + ' und ' + m("f''" + P) : m('f' + P) + ' und ' + m("f'" + P)) + ' haben?',
          schritte: [S('Bedeutung von ' + wort, 'Was bedeutet „' + wort + '“ an der Stelle ' + m('x=' + p) + '?', wahl({ optionen: opt })),
                     S('Ableitung von g', 'Bilde ' + m("g'(x)") + '.', term({ praefix: "g'(x)=", loesung: poly(ab(gk)) })),
                     ruck ? S('Zweite Ableitung von g', 'Bilde ' + m("g''(x)") + '.', term({ praefix: "g''(x)=", loesung: poly(ab(ab(gk))) })) : null],
          ziel: ziel,
          tipps: ['Knickfrei: Die Graphen treffen sich ohne Knick, also gleicher Funktionswert und gleiche Steigung. Ruckfrei: zusätzlich gleiche Krümmung, also gleiche zweite Ableitung.',
                  'Setze ' + m('x=' + p) + ' in ' + m('g(x)') + ', ' + m("g'(x)=" + poly(ab(gk))) + (ruck ? ' und ' + m("g''(x)=" + poly(ab(ab(gk)))) : '') + ' ein.'],
          weg: [bed, 'f' + P + '=g' + P + '=' + dez(gp), "f'" + P + "=g'" + P + '=' + dez(g1)].concat(ruck ? ["f''" + P + "=g''" + P + '=' + dez(g2)] : []) });
      },
      function (st) {                          /* knickfreies Übergangsstück zwischen zwei geraden Strecken */
        var d, a, b, q, s;
        do {
          d = aus([1, 2]);
          a = d === 1 ? aus([-2, -1, 1, 2]) : aus([-0.5, -0.25, 0.25, 0.5]);
          b = d === 1 ? ohneNull(-3, 3) : aus([-1.5, -1, -0.5, 0.5, 1, 1.5]);
          q = runde(a * d * d * d + b * d * d, 6); s = runde(3 * a * d * d + 2 * b * d, 6);
        } while (q === 0 || s === 0 || Math.abs(q) > 4 || Math.abs(s) > 4);
        var t = runde(q - s * d, 6), gT = summe([[s, 'x'], [t, '']]), fk2 = [a, b, 0, 0];
        var f = function (x) { return x >= 0 && x <= d ? a * x * x * x + b * x * x : NaN; };
        var yMin = Math.floor(Math.min(-1, q - 1.5)), yMax = Math.ceil(Math.max(2, q + 1.5));
        var bild = Grafik.plot({ x: [-2, d + 2], y: [yMin, yMax], einheit: 30, titel: 'Zwei gerade Strecken und das Übergangsstück dazwischen',
          kurven: [{ f: function (x) { return x <= 0 ? 0 : NaN; }, kl: 'k2' }, { f: function (x) { return x >= d ? s * x + t : NaN; }, kl: 'k2' }, { f: f }],
          punkte: [{ x: 0, y: 0, name: 'A', wo: 'u' }, { x: d, y: q, name: 'B', wo: s > 0 ? 'u' : 'r' }] });
        return aufgabe(st, { text: 'Ein Gleis verläuft für ' + m('x\\le 0') + ' auf der x-Achse und ab ' + m('x=' + d) + ' auf der Geraden ' + m('g(x)=' + gT) + '. Dazwischen soll ein Übergangsstück liegen, das der Graph einer Funktion 3. Grades ' + m('f(x)=ax^3+bx^2+cx+d') + ' ist. An beiden Enden soll der Übergang knickfrei sein. Bestimme ' + m('f(x)') + '.', bild: bild,
          schritte: [S('Bedingungen bei x = 0', 'Das Gleis kommt auf der x-Achse an. Welche Bedingungen gelten an der Stelle ' + m('x=0') + '?', wahl({ optionen: [{ tex: "f(0)=0,\\ f'(0)=0" }, { tex: 'f(0)=0' }, { tex: "f'(0)=0,\\ f''(0)=0" }] })),
                     S('Ansatz vereinfachen', 'Aus ' + m("f(0)=0") + ' und ' + m("f'(0)=0") + ' folgt ' + m('d=0') + ' und ' + m('c=0') + '. Welcher Ansatz bleibt?', wahl({ optionen: [{ tex: 'f(x)=ax^3+bx^2' }, { tex: 'f(x)=ax^3+bx' }, { tex: 'f(x)=ax^3' }] })),
                     S('Anschlusswert bei x = ' + d, 'Welchen Wert muss ' + m('f(' + d + ')') + ' haben, damit das Gleis bei ' + m('x=' + d) + ' auf die Gerade trifft?', wert({ praefix: 'f(' + d + ')=', loesung: q })),
                     S('a bestimmen', 'Löse das Gleichungssystem aus ' + m('f(' + d + ')=' + dez(q)) + ' und ' + m("f'(" + d + ')=' + dez(s)) + '. Wie groß ist ' + m('a') + '?', wert({ praefix: 'a=', loesung: a }))],
          ziel: term({ titel: 'Funktionsterm angeben', frage: 'Berechne ' + m('b') + ' und gib den Funktionsterm an.', praefix: 'f(x)=', loesung: poly(fk2) }),
          tipps: ['Knickfrei bei ' + m('x=0') + ': ' + m("f(0)=0") + ' und ' + m("f'(0)=0") + '. Damit ist ' + m('f(x)=ax^3+bx^2') + '. Knickfrei bei ' + m('x=' + d) + ': ' + m('f(' + d + ')=g(' + d + ')=' + dez(q)) + ' und ' + m("f'(" + d + ')=' + dez(s)) + '.',
                  'Gleichungssystem: ' + m(summe([[d * d * d, 'a'], [d * d, 'b']]) + '=' + dez(q)) + ' und ' + m(summe([[3 * d * d, 'a'], [2 * d, 'b']]) + '=' + dez(s)) + '.'],
          weg: ["f(0)=0,\\ f'(0)=0\\ \\Rightarrow\\ f(x)=ax^3+bx^2", H.untereinander(['f(' + d + ')=' + summe([[d * d * d, 'a'], [d * d, 'b']]) + '=' + dez(q), "f'(" + d + ')=' + summe([[3 * d * d, 'a'], [2 * d, 'b']]) + '=' + dez(s)]), 'a=' + dez(a) + ',\\ b=' + dez(b), 'f(x)=' + poly(fk2)] });
      },
      function (st) {                          /* ruckfreier Übergangsbogen f(x) = ax³ */
        var p = aus([1, 2, 3]), a = p === 1 ? aus([-2, -1, 1, 2]) : p === 2 ? aus([-0.5, -0.25, 0.25, 0.5]) : aus([-0.1, 0.1]);
        var q = runde(a * p * p * p, 6), s = runde(3 * a * p * p, 6), n = runde(q - s * p, 6), k2 = runde(6 * a * p, 6), gT = summe([[s, 'x'], [n, '']]);
        return aufgabe(st, { text: 'Eine Bahnstrecke verläuft für ' + m('x\\le 0') + ' auf der x-Achse. Danach folgt ein Übergangsbogen, der Graph einer Funktion 3. Grades ' + m('f(x)=ax^3+bx^2+cx+d') + '. Bei ' + m('x=0') + ' soll der Übergang <b>ruckfrei</b> sein. Der Bogen endet im Punkt ' + m('P(' + p + '\\,|\\,' + dez(q) + ')') + '. Ab dort geht die Strecke geradlinig weiter, knickfrei. Bestimme die Gerade ' + m('g') + ', auf der die Strecke weitergeht.',
          schritte: [S('Ansatz wählen', 'Ruckfrei bei ' + m('x=0') + ' heißt ' + m("f(0)=0,\\ f'(0)=0,\\ f''(0)=0") + '. Welcher Ansatz bleibt übrig?', wahl({ optionen: [{ tex: 'f(x)=ax^3' }, { tex: 'f(x)=ax^3+bx^2' }, { tex: 'f(x)=ax^3+bx^2+cx' }] })),
                     S('a bestimmen', 'Der Bogen geht durch ' + m('P') + '. Wie groß ist ' + m('a') + '?', wert({ praefix: 'a=', loesung: a })),
                     S('Steigung in P', 'Wie groß ist die Steigung des Bogens in ' + m('P') + '?', wert({ praefix: "f'(" + p + ')=', loesung: s }))],
          ziel: term({ titel: 'Gerade angeben', frage: 'Die Gerade ' + m('g') + ' geht durch ' + m('P') + ' und hat dort dieselbe Steigung wie der Bogen. Gib ' + m('g(x)') + ' an.', praefix: 'g(x)=', loesung: gT, form: ['ausmultipliziert'] }),
          tipps: ['Aus ' + m("f(0)=0") + ', ' + m("f'(0)=0") + ' und ' + m("f''(0)=0") + ' folgt ' + m('d=c=b=0') + ', also ' + m('f(x)=ax^3') + '. Dann ' + m('a\\cdot ' + kl(p) + '^3=' + dez(q)) + '.',
                  'Knickfrei in ' + m('P') + ': ' + m("g(" + p + ')=f(' + p + ')') + ' und ' + m("g'(" + p + ")=f'(" + p + ')') + '. Nutze ' + m("f'(x)=3ax^2") + ' und ' + m('g(x)=mx+n') + '.'],
          weg: ['f(x)=ax^3', 'a\\cdot ' + p + '^3=' + dez(q) + '\\ \\Rightarrow\\ a=' + dez(a), "f'(" + p + ')=' + dez(s), 'g(x)=' + gT,
                "\\text{Bei P nur knickfrei, nicht ruckfrei: }f''(" + p + ')=' + dez(k2) + "\\ne 0=g''(" + p + ')'] });
      }
    ]
  });

  /* ================= F2 Extremwertprobleme ================= */
  A.thema('F2', {
    kurz: 'Bei einem <b>Extremwertproblem</b> soll eine Größe möglichst groß oder klein werden. 1. Stelle die <b>Zielfunktion</b> auf (die Größe, die extremal werden soll). 2. Nutze die <b>Nebenbedingung</b>, damit nur noch eine Variable vorkommt. 3. Bestimme das Maximum oder Minimum mit der Ableitung. 4. Prüfe, ob der Wert im sinnvollen Bereich liegt.' + ' Liegt die Extremstelle nicht im Definitionsbereich, liegt das größte oder kleinste Ergebnis am Rand (<b>Randextremum</b>). Zielfunktionen können auch Brüche wie ' + m('\\frac{1}{r}') + ' enthalten (Verpackungsprobleme).',
    beispiel: { aufgabe: 'Ein Rechteck hat den Umfang 20 cm. Wann ist der Flächeninhalt maximal?', loesung: 'Nebenbedingung ' + m('2x+2y=20') + ', also ' + m('y=10-x') + '. Zielfunktion ' + m('A(x)=x(10-x)=10x-x^2') + '. ' + m("A'(x)=10-2x=0") + ' liefert ' + m('x=5') + '. Das Quadrat mit 5 cm hat den größten Inhalt: 25 cm².' },
    arten: [
      function (st) {                          /* Rechteck: Umfang fest oder Zaun an einer Mauer */
        var mauer = muenze(), L = mauer ? aus([20, 24, 40, 60, 80, 100]) : aus([20, 24, 36, 40, 48, 60]);
        var y = mauer ? summe([[L, ''], [-2, 'x']]) : summe([[L / 2, ''], [-1, 'x']]), xs = mauer ? L / 4 : L / 4, Amax = mauer ? L * L / 8 : L * L / 16;
        var Ak = mauer ? [-2, L, 0] : [-1, L / 2, 0], ein = mauer ? 'm' : 'cm';
        var text = mauer ? 'Mit ' + L + ' m Zaun soll an einer geraden Mauer ein rechteckiges Beet eingezäunt werden. An der Mauer braucht man keinen Zaun. ' + m('x') + ' ist die Länge der beiden Seiten senkrecht zur Mauer, ' + m('y') + ' die Seite parallel zur Mauer. Wie groß kann das Beet höchstens werden?'
                         : 'Ein Rechteck hat den Umfang ' + L + ' cm. Die Seiten heißen ' + m('x') + ' und ' + m('y') + '. Wie groß kann der Flächeninhalt höchstens werden?';
        return aufgabe(st, { text: text,
          schritte: [S('Nebenbedingung', mauer ? 'Der Zaun ist ' + m('2x+y=' + L) + ' lang. Löse nach ' + m('y') + ' auf.' : 'Es gilt ' + m('2x+2y=' + L) + '. Löse nach ' + m('y') + ' auf.', term({ praefix: 'y=', loesung: y })),
                     S('Zielfunktion', 'Setze in ' + m('A=x\\cdot y') + ' ein und multipliziere aus.', term({ praefix: 'A(x)=', loesung: poly(Ak), form: ['ausmultipliziert'], roh: 'x\\left(' + y + '\\right)' })),
                     S('Extremstelle', 'Löse ' + m("A'(x)=0") + '.', wert({ praefix: 'x=', loesung: xs, einheit: ein }))],
          ziel: wert({ titel: 'Größten Flächeninhalt berechnen', frage: 'Berechne den größten Flächeninhalt.', praefix: 'A_{\\max}=', loesung: Amax, einheit: ein + '²' }),
          tipps: ['Nebenbedingung: ' + m('y=' + y) + '. Zielfunktion: ' + m('A(x)=x\\cdot\\left(' + y + '\\right)') + '.', m("A'(x)=" + poly(ab(Ak))) + '. Setze gleich 0.'],
          weg: ['y=' + y, 'A(x)=' + poly(Ak), "A'(x)=" + poly(ab(Ak)) + '=0\\ \\Rightarrow\\ x=' + xs, 'A(' + xs + ')=' + Amax + '\\ \\text{' + ein + '}^2'] });
      },
      function (st) {                          /* Rechteck unter einer Parabel */
        var par = aus([[1, 1], [1, 2], [2, 1], [0.5, 2], [3, 1]]), a = par[0], u = par[1], k = 3 * a * u * u, Amax = 4 * a * u * u * u;
        var f = function (x) { return -a * x * x + k; }, Ak = [-2 * a, 0, 2 * k, 0];
        var bild = Grafik.plot({ x: [-4, 4], y: [-1, Math.max(4, k + 1)], einheit: k > 8 ? 22 : 34, kurven: [{ f: f }],
          strecken: [{ x1: -u, y1: 0, x2: -u, y2: f(u) }, { x1: u, y1: 0, x2: u, y2: f(u) }, { x1: -u, y1: f(u), x2: u, y2: f(u) }], titel: 'Rechteck unter der Parabel' });
        return aufgabe(st, { text: 'Unter dem Graphen von ' + m('f(x)=' + poly([-a, 0, k])) + ' liegt ein Rechteck. Zwei Ecken liegen auf der x-Achse bei ' + m('-u') + ' und ' + m('u') + ', die beiden anderen auf dem Graphen (' + m('u>0') + '). Für welches ' + m('u') + ' ist der Flächeninhalt maximal?', bild: bild,
          schritte: [S('Zielfunktion', 'Das Rechteck ist ' + m('2u') + ' breit und ' + m('f(u)') + ' hoch. Stelle ' + m('A(u)') + ' auf und multipliziere aus.', termIn('u', { praefix: 'A(u)=', loesung: poly(Ak, 'u'), form: ['ausmultipliziert'], roh: '2u\\left(' + poly([-a, 0, k], 'u') + '\\right)' })),
                     S('Ableitung', 'Bilde die Ableitung.', termIn('u', { praefix: "A'(u)=", loesung: poly(ab(Ak), 'u') }))],
          ziel: [wert({ titel: 'Extremstelle', frage: 'Löse ' + m("A'(u)=0") + ' für ' + m('u>0') + '.', praefix: 'u=', loesung: u }),
                 wert({ titel: 'Größten Flächeninhalt berechnen', frage: 'Wie groß ist der größte Flächeninhalt?', praefix: 'A_{\\max}=', loesung: Amax })],
          tipps: ['Zielfunktion: ' + m('A(u)=2u\\cdot f(u)') + '.', m("A'(u)=" + poly(ab(Ak), 'u') + '=0') + ' liefert ' + m('u^2=' + dez(u * u)) + '.'],
          weg: ['A(u)=2u\\left(' + poly([-a, 0, k], 'u') + '\\right)=' + poly(Ak, 'u'), "A'(u)=" + poly(ab(Ak), 'u') + '=0\\ \\Rightarrow\\ u=' + u, 'A(' + u + ')=' + dez(Amax)] });
      },
      function (st) {                          /* offene Schachtel */
        var s = aus([6, 12, 18, 24, 30]), Vk = [4, -4 * s, s * s, 0], xs = s / 6, Vmax = runde(xs * (s - 2 * xs) * (s - 2 * xs), 4);
        return aufgabe(st, { text: 'Aus einem quadratischen Karton mit ' + s + ' cm Seitenlänge wird eine oben offene Schachtel gefaltet. Dazu schneidet man an den Ecken Quadrate mit der Seitenlänge ' + m('x') + ' (in cm) aus. Für welches ' + m('x') + ' wird das Volumen maximal?',
          schritte: [S('Zielfunktion', 'Die Grundfläche ist ein Quadrat mit Seite ' + m(s + '-2x') + ', die Höhe ist ' + m('x') + '. Stelle ' + m('V(x)') + ' auf und multipliziere aus.', term({ praefix: 'V(x)=', loesung: poly(Vk), form: ['ausmultipliziert'], roh: 'x\\left(' + s + '-2x\\right)^2' })),
                     S('Ableitung', 'Bilde die Ableitung.', term({ praefix: "V'(x)=", loesung: poly(ab(Vk)) })),
                     S('Extremstelle', m("V'(x)=0") + ' hat zwei Lösungen. Nur eine liegt zwischen 0 und ' + (s / 2) + '. Gib sie an.', wert({ praefix: 'x=', loesung: xs, einheit: 'cm' }))],
          ziel: wert({ titel: 'Größtes Volumen berechnen', frage: 'Berechne das größte Volumen.', praefix: 'V_{\\max}=', loesung: Vmax, einheit: 'cm³' }),
          tipps: [m('V(x)=x\\left(' + s + '-2x\\right)^2') + '. Für ' + m('x=' + (s / 2)) + ' bleibt nichts übrig.', m("V'(x)=" + poly(ab(Vk)) + '=0') + '. Teile durch ' + m('12') + ' und nutze die p-q-Formel.'],
          weg: ['V(x)=x\\left(' + s + '-2x\\right)^2=' + poly(Vk), "V'(x)=" + poly(ab(Vk)) + '=0\\ \\Rightarrow\\ x=' + xs + '\\ \\text{oder}\\ x=' + (s / 2), 'V(' + xs + ')=' + dez(Vmax) + '\\ \\text{cm}^3'] });
      },
      function (st) {                          /* Randextremum: die Mauer ist zu kurz */
        var L = aus([40, 60, 80, 100]), M = L / 2 - aus([4, 6, 10]), xs = L / 4, xr = (L - M) / 2, Ak = [-2, L, 0], Amax = xr * M;
        return aufgabe(st, { text: 'Mit ' + L + ' m Zaun soll an einer Mauer ein rechteckiges Beet eingezäunt werden. An der Mauer braucht man keinen Zaun. Die Mauer ist aber nur ' + M + ' m lang: Die Seite ' + m('y') + ' parallel zur Mauer darf höchstens ' + M + ' m lang sein. ' + m('x') + ' ist die Länge der beiden anderen Seiten. Wie groß kann das Beet höchstens werden?',
          schritte: [S('Zielfunktion', 'Aus ' + m('2x+y=' + L) + ' folgt ' + m('y=' + L + '-2x') + '. Stelle ' + m('A(x)=x\\cdot y') + ' auf und multipliziere aus.', term({ praefix: 'A(x)=', loesung: poly(Ak), form: ['ausmultipliziert'], roh: 'x\\left(' + L + '-2x\\right)' })),
                     S('Extremstelle ohne Einschränkung', 'Löse ' + m("A'(x)=0") + '.', wert({ praefix: 'x=', loesung: xs, einheit: 'm' })),
                     S('Definitionsbereich', 'Wegen ' + m('y=' + L + '-2x\\leq ' + M) + ' darf ' + m('x') + ' nicht zu klein sein. Wie groß muss ' + m('x') + ' mindestens sein?', wert({ praefix: 'x\\geq ', loesung: xr, einheit: 'm' })),
                     S('Stelle prüfen', 'Liegt ' + m('x=' + dez(xs)) + ' im Definitionsbereich ' + m('\\left[' + dez(xr) + '\\,;\\,' + (L / 2) + '\\right]') + '?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Nein. Auf dem ganzen Definitionsbereich fällt A, das Maximum liegt am linken Rand.', ok: true }, { html: 'Ja, dort liegt das Maximum.', ok: false }] }))],
          ziel: wert({ titel: 'Größten Flächeninhalt berechnen', frage: 'Berechne den größten Flächeninhalt. Achte auf den Rand des Definitionsbereichs.', praefix: 'A_{\\max}=', loesung: Amax, einheit: 'm²' }),
          tipps: ['Ohne Einschränkung wäre ' + m('x=' + dez(xs)) + ' am besten, dann wäre ' + m('y=' + (L / 2)) + ' m. Die Mauer ist aber nur ' + M + ' m lang.', 'Wenn die Extremstelle nicht im Definitionsbereich liegt, liegt das Maximum am Rand (Randextremum): ' + m('x=' + dez(xr)) + ', ' + m('y=' + M) + '.'],
          weg: ['A(x)=' + poly(Ak) + ',\\quad D=\\left[' + dez(xr) + '\\,;\\,' + (L / 2) + '\\right]', "A'(x)=0\\ \\Rightarrow\\ x=" + dez(xs) + '\\notin D', 'A\\ \\text{fällt auf } D\\ \\Rightarrow\\ A_{\\max}=A(' + dez(xr) + ')=' + dez(xr) + '\\cdot ' + M + '=' + dez(Amax) + '\\ \\text{m}^2'] });
      },
      function (st) {                          /* Verpackungsproblem: Dose mit kleinster Oberfläche */
        var V = aus([250, 330, 500, 1000]), r = Math.cbrt(V / (2 * Math.PI)), O = 2 * Math.PI * r * r + 2 * V / r, ber = { r: [1, 6] };
        var gr = function (o, s, tol) { o.loesung = dez(o.loesung, s); o.toleranz = tol || 0.6 * Math.pow(10, -s); o.bausteine = []; return H.gerundet(o); };
        return aufgabe(st, { text: 'Eine zylinderförmige Dose soll ' + V + ' cm³ fassen. Für welchen Radius ' + m('r') + ' braucht man am wenigsten Blech (kleinste Oberfläche)?',
          schritte: [S('Nebenbedingung', 'Aus ' + m('V=\\pi r^2h=' + V) + ' folgt ' + m('h') + '. Gib ' + m('h') + ' in Abhängigkeit von ' + m('r') + ' an.', termIn('r', { praefix: 'h=', loesung: '\\frac{' + V + '}{\\pi r^2}', bausteine: ['r', 'hoch2', 'bruch', 'pi'], bereich: ber })),
                     S('Zielfunktion', 'Setze in ' + m('O=2\\pi r^2+2\\pi rh') + ' ein und vereinfache.', termIn('r', { praefix: 'O(r)=', loesung: '2\\pi r^2+\\frac{' + 2 * V + '}{r}', bausteine: ['r', 'hoch2', 'hoch', 'bruch', 'pi'], bereich: ber })),
                     S('Ableitung', 'Leite ab. Schreibe ' + m('\\frac{' + 2 * V + '}{r}=' + 2 * V + 'r^{-1}') + '.', termIn('r', { praefix: "O'(r)=", loesung: '4\\pi r-\\frac{' + 2 * V + '}{r^2}', bausteine: ['r', 'hoch2', 'hoch', 'bruch', 'pi'], bereich: ber }))],
          ziel: [gr({ titel: 'Radius berechnen', frage: 'Löse ' + m("O'(r)=0") + ' und runde auf zwei Nachkommastellen.', praefix: 'r\\approx', loesung: r, einheit: 'cm' }, 2),
                 gr({ titel: 'Kleinste Oberfläche', frage: 'Berechne die kleinste Oberfläche. Runde auf eine Nachkommastelle.', praefix: 'O_{\\min}\\approx', loesung: O, einheit: 'cm²' }, 1, 0.3)],
          tipps: ['Die Zielfunktion ist nicht ganzrational: ' + m('\\frac{1}{r}') + ' hat die Ableitung ' + m('-\\frac{1}{r^2}') + '.', m('4\\pi r=\\frac{' + 2 * V + '}{r^2}') + ', also ' + m('r^3=\\frac{' + V + '}{2\\pi}') + '.'],
          weg: ['h=\\frac{' + V + '}{\\pi r^2},\\quad O(r)=2\\pi r^2+\\frac{' + 2 * V + '}{r}', "O'(r)=4\\pi r-\\frac{" + 2 * V + "}{r^2}=0\\ \\Rightarrow\\ r=\\sqrt[3]{\\frac{" + V + "}{2\\pi}}\\approx " + dez(r, 2), 'O_{\\min}\\approx ' + dez(O, 1) + '\\ \\text{cm}^2', { text: 'Dann ist h = 2r: Die Dose ist genau so hoch wie breit.' }] });
      }
    ]
  });

  /* ================= F3 Produktregel ================= */
  A.thema('F3', {
    kurz: 'Ist ' + m('f(x)=u(x)\\cdot v(x)') + ', dann gilt die <b>Produktregel</b>: ' + m("f'(x)=u'(x)\\cdot v(x)+u(x)\\cdot v'(x)") + '. Du leitest also abwechselnd einen Faktor ab und lässt den anderen stehen.',
    lk: 'Im LK kommt die <b>Kettenregel</b> dazu: Für ' + m('f(x)=u(v(x))') + ' gilt ' + m("f'(x)=u'(v(x))\\cdot v'(x)") + ', „äußere mal innere Ableitung“. Beispiel: ' + m("\\left(\\left(3x+1\\right)^4\\right)'=4\\left(3x+1\\right)^3\\cdot 3") + '.',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=(2x+1)\\cdot x^3') + ' ab.', loesung: m("u=2x+1,\\ u'=2,\\ v=x^3,\\ v'=3x^2") + '. ' + m("f'(x)=2x^3+(2x+1)\\cdot 3x^2=8x^3+3x^2") + '.' },
    arten: [
      function (st) {                          /* Produkt zweier Polynome */
        var a = ohneNull(-4, 4), b = ohneNull(-5, 5), c = aus([-3, -2, -1, 1, 2, 3]), d = ohneNull(-5, 5);
        var u = poly([a, b]), v = poly([c, 0, d]), f1 = H.runde, abl = [3 * a * c, 2 * b * c, a * d];
        return aufgabe(st, { text: 'Leite mit der Produktregel ab.', gegeben: 'f(x)=\\left(' + u + '\\right)\\cdot\\left(' + v + '\\right)',
          schritte: [S("Erster Teil u'·v", 'Mit ' + m('u(x)=' + u) + ' und ' + m('v(x)=' + v) + ': Berechne ' + m("u'(x)\\cdot v(x)") + '.', term({ praefix: "u'(x)\\cdot v(x)=", loesung: poly([a * c, 0, a * d]) })),
                     S("Zweiter Teil u·v'", 'Berechne ' + m("u(x)\\cdot v'(x)") + '.', term({ praefix: "u(x)\\cdot v'(x)=", loesung: poly([2 * a * c, 2 * b * c, 0]) }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Addiere und fasse zusammen.', praefix: "f'(x)=", loesung: poly(abl), form: ['zusammengefasst'] }),
          tipps: [m("u'(x)=" + a) + ' und ' + m("v'(x)=" + poly([2 * c, 0])) + '.', m("f'(x)=" + kl(a) + '\\cdot\\left(' + v + '\\right)+\\left(' + u + '\\right)\\cdot ' + klT(poly([2 * c, 0]))) + '.'],
          weg: ["f'(x)=" + kl(a) + '\\cdot\\left(' + v + '\\right)+\\left(' + u + '\\right)\\cdot ' + klT(poly([2 * c, 0])), '=' + poly([a * c, 0, a * d]) + (poly([2 * a * c, 2 * b * c, 0]).charAt(0) === '-' ? '' : '+') + poly([2 * a * c, 2 * b * c, 0]) + '=' + poly(abl)] });
      },
      function (st) {                          /* Produkt mit Wurzel */
        var a = ohneNull(-3, 3), b = ohneNull(-4, 4), u = poly([a, b]);
        var e1 = (a === 1 ? '' : a === -1 ? '-' : a) + '\\sqrt{x}', e2 = '\\frac{' + u + '}{2\\sqrt{x}}', ber = { x: [0.5, 4] };
        return aufgabe(st, { text: 'Leite mit der Produktregel ab.', gegeben: 'f(x)=\\left(' + u + '\\right)\\cdot\\sqrt{x}',
          schritte: [S("Ableitung von v", 'Leite ' + m('v(x)=\\sqrt{x}=x^{\\frac{1}{2}}') + ' ab.', term({ praefix: "v'(x)=", loesung: '\\frac{1}{2\\sqrt{x}}', bereich: ber })),
                     S("Erster Teil u'·v", 'Berechne ' + m("u'(x)\\cdot v(x)") + '.', term({ praefix: "u'(x)\\cdot v(x)=", loesung: e1, bereich: ber }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Gib ' + m("f'(x)") + ' an.', praefix: "f'(x)=", loesung: e1 + '+' + e2, bereich: ber }),
          tipps: [m("\\left(x^{\\frac{1}{2}}\\right)'=\\frac{1}{2}x^{-\\frac{1}{2}}=\\frac{1}{2\\sqrt{x}}") + '.', m("f'(x)=" + a + '\\cdot\\sqrt{x}+\\left(' + u + '\\right)\\cdot\\frac{1}{2\\sqrt{x}}') + '.'],
          weg: ["f'(x)=" + e1 + '+' + e2] });
      },
      function (st) {                          /* Steigung an einer Stelle */
        var c = ohneNull(-4, 4), a = ohneNull(-3, 3), b = ohneNull(-4, 4), x0 = ohneNull(-2, 2);
        var abl = [3 * a, 2 * b, a * c], wert0 = pw(abl, x0);
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen an der Stelle ' + m('x=' + x0) + '.', gegeben: 'f(x)=\\left(' + poly([1, 0, c]) + '\\right)\\cdot\\left(' + poly([a, b]) + '\\right)',
          schritte: [S('Ableitung bilden', 'Bilde ' + m("f'(x)") + ' mit der Produktregel.', term({ praefix: "f'(x)=", loesung: poly(abl) }))],
          ziel: wert({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=' + x0) + ' ein.', praefix: "f'(" + x0 + ')=', loesung: wert0 }),
          tipps: [m("f'(x)=2x\\cdot\\left(" + poly([a, b]) + '\\right)+\\left(' + poly([1, 0, c]) + '\\right)\\cdot ' + kl(a)) + '.', 'Zusammengefasst: ' + m("f'(x)=" + poly(abl)) + '.'],
          weg: ["f'(x)=2x\\left(" + poly([a, b]) + '\\right)' + (a > 0 ? '+' : '') + fk(a) + '\\left(' + poly([1, 0, c]) + '\\right)=' + poly(abl), "f'(" + x0 + ')=' + dez(wert0)] });
      }
    ]
  });

  /* ================= F4 Ableitung von Sinus und Kosinus ================= */
  var TRIG = ['x', 'sin', 'cos', 'pi', 'hoch2', 'bruch'];
  function trigT(a, fn) { return a === 0 ? '' : (a === 1 ? '' : a === -1 ? '-' : dez(a)) + '\\' + fn + '(x)'; }
  function plusT(s, t) { if (!s) return t || '0'; if (!t) return s; return s + (t.charAt(0) === '-' ? '' : '+') + t; }
  A.thema('F4', {
    kurz: 'Es gilt ' + m("\\left(\\sin(x)\\right)'=\\cos(x)") + ' und ' + m("\\left(\\cos(x)\\right)'=-\\sin(x)") + '. Faktoren bleiben stehen, Summen leitest du einzeln ab. Leitet man viermal ab, ist man wieder bei der Ausgangsfunktion.',
    lk: 'Im LK mit der Kettenregel: ' + m("\\left(\\sin(bx)\\right)'=b\\cos(bx)") + ' und ' + m("\\left(\\cos(bx)\\right)'=-b\\sin(bx)") + '. Übungen dazu findest du im Thema <b>K1</b>.',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=3\\sin(x)-2\\cos(x)') + ' ab.', loesung: m("f'(x)=3\\cos(x)+2\\sin(x)") + '.' },
    arten: [
      function (st) {                          /* a·sin + b·cos */
        var a = ohneNull(-5, 5), b = ohneNull(-5, 5);
        return aufgabe(st, { text: 'Leite ab.', gegeben: 'f(x)=' + plusT(trigT(a, 'sin'), trigT(b, 'cos')),
          schritte: [S('Sinus-Teil ableiten', 'Leite ' + m(trigT(a, 'sin')) + ' ab.', term({ praefix: '', loesung: trigT(a, 'cos'), bausteine: TRIG })),
                     S('Kosinus-Teil ableiten', 'Leite ' + m(trigT(b, 'cos')) + ' ab.', term({ praefix: '', loesung: trigT(-b, 'sin'), bausteine: TRIG }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Gib ' + m("f'(x)") + ' an.', praefix: "f'(x)=", loesung: plusT(trigT(a, 'cos'), trigT(-b, 'sin')), bausteine: TRIG }),
          tipps: [m("\\left(\\sin(x)\\right)'=\\cos(x)") + ', ' + m("\\left(\\cos(x)\\right)'=-\\sin(x)") + '.', 'Achte beim Kosinus auf das Minuszeichen.'],
          weg: ["f'(x)=" + plusT(trigT(a, 'cos'), trigT(-b, 'sin'))] });
      },
      function (st) {                          /* zweite Ableitung mit Potenz */
        var a = ohneNull(-4, 4), fn = aus(['sin', 'cos']), c = ohneNull(-3, 3), n = aus([2, 3]);
        var f = plusT(trigT(a, fn), summe([[c, 'x' + H.hoch(n)]]));
        var f1 = plusT(fn === 'sin' ? trigT(a, 'cos') : trigT(-a, 'sin'), summe([[c * n, 'x' + H.hoch(n - 1)]]));
        var f2 = plusT(fn === 'sin' ? trigT(-a, 'sin') : trigT(-a, 'cos'), summe([[c * n * (n - 1), n - 2 ? 'x' : '']]));
        return aufgabe(st, { text: 'Bestimme die zweite Ableitung.', gegeben: 'f(x)=' + f,
          schritte: [S('Erste Ableitung', 'Bilde ' + m("f'(x)") + '.', term({ praefix: "f'(x)=", loesung: f1, bausteine: TRIG }))],
          ziel: term({ titel: 'Zweite Ableitung', frage: 'Leite noch einmal ab.', praefix: "f''(x)=", loesung: f2, bausteine: TRIG }),
          tipps: ['Kreislauf: ' + m('\\sin\\to\\cos\\to-\\sin\\to-\\cos\\to\\sin') + '.', m("f'(x)=" + f1) + '.'],
          weg: ["f'(x)=" + f1, "f''(x)=" + f2] });
      },
      function (st) {                          /* Steigung an besonderen Stellen */
        var a = ohneNull(-4, 4), b = ohneNull(-4, 4), i = ganz(0, 3), x0 = ['0', '\\frac{\\pi}{2}', '\\pi', '\\frac{3\\pi}{2}'][i];
        var co = [1, 0, -1, 0][i], si = [0, 1, 0, -1][i], wert0 = a * co - b * si;
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen an der Stelle ' + m('x=' + x0) + '.', gegeben: 'f(x)=' + plusT(trigT(a, 'sin'), trigT(b, 'cos')),
          schritte: [S('Ableitung bilden', 'Bilde ' + m("f'(x)") + '.', term({ praefix: "f'(x)=", loesung: plusT(trigT(a, 'cos'), trigT(-b, 'sin')), bausteine: TRIG }))],
          ziel: wert({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=' + x0) + ' ein.', praefix: "f'\\left(" + x0 + '\\right)=', loesung: wert0 }),
          tipps: [m("f'(x)=" + plusT(trigT(a, 'cos'), trigT(-b, 'sin'))) + '.', m('\\cos\\left(' + x0 + '\\right)=' + co) + ' und ' + m('\\sin\\left(' + x0 + '\\right)=' + si) + '.'],
          weg: ["f'(x)=" + plusT(trigT(a, 'cos'), trigT(-b, 'sin')), "f'\\left(" + x0 + '\\right)=' + kl(a) + '\\cdot ' + kl(co) + vz(-b) + '\\cdot ' + kl(si) + '=' + wert0] });
      }
    ]
  });

  /* ================= F5 Funktionen mit Parametern ================= */
  var PAR = ['x', 'a', 'hoch2', 'hoch', 'bruch'];
  A.thema('F5', {
    kurz: 'Ein Funktionsterm kann einen <b>Parameter</b> enthalten, zum Beispiel ' + m('f_a(x)=x^2+a') + '. Für jeden Wert von ' + m('a') + ' erhältst du eine andere Funktion. Du rechnest mit ' + m('a') + ' wie mit einer Zahl. Aus einer Bedingung (Punkt, Steigung) kannst du den passenden Wert von ' + m('a') + ' bestimmen.',
    lk: 'Im LK untersuchst du ganze <b>Funktionenscharen</b>: Extrem- und Wendepunkte in Abhängigkeit von ' + m('a') + ' und die <b>Ortskurve</b>, auf der diese Punkte liegen (Parameter eliminieren). Übungen dazu findest du im Thema <b>K2</b>.',
    beispiel: { aufgabe: 'Für welches ' + m('a') + ' geht der Graph von ' + m('f_a(x)=ax^2-3') + ' durch ' + m('P(2\\,|\\,5)') + '?', loesung: m('f_a(2)=4a-3=5') + ', also ' + m('a=2') + '.' },
    arten: [
      function (st) {                          /* Einfluss des Parameters */
        var typ = ganz(0, 2), k = aus([-3, -2, 2, 3]);
        var term0 = ['x^2+a', 'a\\cdot x^2', '\\left(x-a\\right)^2'][typ], fk = [poly([1, 0, k]), poly([k, 0, 0]), '\\left(' + poly([1, -k]) + '\\right)^2'][typ];
        var ops = ['Er verschiebt den Graphen in y-Richtung.', 'Er streckt oder staucht den Graphen in y-Richtung.', 'Er verschiebt den Graphen in x-Richtung.'];
        return aufgabe(st, { text: 'Untersuche, welchen Einfluss der Parameter ' + m('a') + ' auf den Graphen hat.', gegeben: 'f_a(x)=' + term0,
          schritte: [S('Parameter einsetzen', 'Setze ' + m('a=' + k) + ' ein.', term({ praefix: 'f_{' + k + '}(x)=', loesung: fk }))],
          ziel: mitTitel(wahl({ optionen: ops.map(function (o, i) { return { html: o, ok: i === typ }; }) }), 'Einfluss deuten', 'Was bewirkt ' + m('a') + '?'),
          tipps: ['Vergleiche mit dem Graphen von ' + m('y=x^2') + '.', ['Zu jedem Funktionswert wird ' + m('a') + ' addiert.', 'Jeder Funktionswert wird mit ' + m('a') + ' multipliziert.', 'Der Scheitelpunkt liegt bei ' + m('(a\\,|\\,0)') + '.'][typ]],
          weg: ['f_{' + k + '}(x)=' + fk, { text: ops[typ] }] });
      },
      function (st) {                          /* Parameter aus einem Punkt */
        var a = ohneNull(-3, 3), b = ganz(-4, 4), c = ganz(-5, 5), p = ohneNull(-3, 3), q = a * p * p + b * p + c;
        var fa = summe([[1, 'a'], [b, 'x'], [c, '']]).replace(/^a/, 'ax^2'), ins = summe([[p * p, 'a'], [b * p + c, '']]);
        return aufgabe(st, { text: 'Für welches ' + m('a') + ' geht der Graph durch ' + m('P(' + p + '\\,|\\,' + q + ')') + '?', gegeben: 'f_a(x)=' + fa,
          schritte: [S('Punkt einsetzen', 'Setze ' + m('x=' + p) + ' ein und fasse zusammen.', termIn('a', { praefix: 'f_a(' + p + ')=', loesung: ins, form: ['zusammengefasst'] }))],
          ziel: wert({ titel: 'Parameter bestimmen', frage: 'Löse ' + m('f_a(' + p + ')=' + q) + ' nach ' + m('a') + ' auf.', praefix: 'a=', loesung: a }),
          tipps: ['Liegt ' + m('P') + ' auf dem Graphen, gilt ' + m('f_a(' + p + ')=' + q) + '.', m(ins + '=' + q) + '.'],
          weg: ['f_a(' + p + ')=' + ins + '=' + q, 'a=' + a] });
      },
      function (st) {                          /* Parameter aus einer Steigung */
        var a = ohneNull(-3, 3), x0 = ohneNull(-2, 2), mm = 3 * x0 * x0 + 2 * a * x0, ins = summe([[2 * x0, 'a'], [3 * x0 * x0, '']]);
        return aufgabe(st, { text: 'Für welches ' + m('a') + ' hat der Graph an der Stelle ' + m('x=' + x0) + ' die Steigung ' + m(mm) + '?', gegeben: 'f_a(x)=x^3+ax^2',
          schritte: [S('Ableiten', 'Leite nach ' + m('x') + ' ab. ' + m('a') + ' behandelst du wie eine Zahl.', term({ praefix: "f_a'(x)=", loesung: '3x^2+2ax', bausteine: PAR })),
                     S('Stelle einsetzen', 'Setze ' + m('x=' + x0) + ' ein.', termIn('a', { praefix: "f_a'(" + x0 + ')=', loesung: ins, form: ['zusammengefasst'] }))],
          ziel: wert({ titel: 'Parameter bestimmen', frage: 'Löse ' + m("f_a'(" + x0 + ')=' + mm) + ' nach ' + m('a') + ' auf.', praefix: 'a=', loesung: a }),
          tipps: [m("f_a'(x)=3x^2+2ax") + '.', m(ins + '=' + mm) + '.'],
          weg: ["f_a'(x)=3x^2+2ax", "f_a'(" + x0 + ')=' + ins + '=' + mm + '\\ \\Rightarrow\\ a=' + a] });
      }
    ]
  });

  /* ================= F6 Wurzelfunktion und Umkehrfunktion ================= */
  var WZ = ['x', 'wurzel', 'hoch2', 'bruch'];
  A.thema('F6', {
    kurz: 'Die <b>Wurzelfunktion</b> ' + m('f(x)=\\sqrt{x}=x^{\\frac{1}{2}}') + ' ist für ' + m('x\\geq 0') + ' definiert. Ihre Ableitung ist ' + m("f'(x)=\\frac{1}{2\\sqrt{x}}") + '. Sie ist die <b>Umkehrfunktion</b> von ' + m('y=x^2') + ' für ' + m('x\\geq 0') + ': Du löst ' + m('y=x^2') + ' nach ' + m('x') + ' auf und vertauschst ' + m('x') + ' und ' + m('y') + '. Der Graph der Umkehrfunktion ist an der Geraden ' + m('y=x') + ' gespiegelt.' + ' Auch ' + m('\\frac{1}{x}=x^{-1}') + ' leitest du mit der Potenzregel ab: ' + m("\\left(\\frac{1}{x}\\right)'=-\\frac{1}{x^2}") + '.',
    lk: 'Im LK bildest du Umkehrfunktionen auch allgemein, zum Beispiel von ' + m('f(x)=2x+3') + ': ' + m('\\overline{f}(x)=\\frac{1}{2}x-\\frac{3}{2}') + ', und nutzt sie, um ' + m('\\ln') + ' als Umkehrfunktion von ' + m('e^x') + ' zu verstehen.',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=4\\sqrt{x}') + ' ab und bestimme ' + m("f'(4)") + '.', loesung: m("f'(x)=\\frac{4}{2\\sqrt{x}}=\\frac{2}{\\sqrt{x}}") + ', ' + m("f'(4)=1") + '.' },
    arten: [
      function (st) {                          /* Ableitung mit Wurzel */
        var a = aus([-6, -4, -2, 2, 4, 6, 8]), b = ohneNull(-3, 3), x0 = aus([1, 4, 9]), ber = { x: [0.5, 4] };
        var aw = (a === 1 ? '' : a) + '\\sqrt{x}', d1 = (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a / 2) + '}{\\sqrt{x}}', wert0 = runde(a / (2 * Math.sqrt(x0)) + b, 4);
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen an der Stelle ' + m('x=' + x0) + '.', gegeben: 'f(x)=' + aw + summe([[b, 'x']]).replace(/^(?!-)/, '+'),
          schritte: [S('Wurzel-Teil ableiten', 'Leite ' + m(aw) + ' ab.', term({ praefix: '', loesung: d1, bausteine: WZ, bereich: ber })),
                     S('Ableitung angeben', 'Gib ' + m("f'(x)") + ' an.', term({ praefix: "f'(x)=", loesung: d1 + vz(b), bausteine: WZ, bereich: ber }))],
          ziel: wert({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=' + x0) + ' ein.', praefix: "f'(" + x0 + ')=', loesung: wert0 }),
          tipps: [m("\\left(\\sqrt{x}\\right)'=\\frac{1}{2\\sqrt{x}}") + '.', m("f'(x)=" + d1 + vz(b)) + ', und ' + m('\\sqrt{' + x0 + '}=' + Math.sqrt(x0)) + '.'],
          weg: ["f'(x)=" + (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{2\\sqrt{x}}' + vz(b) + '=' + d1 + vz(b), "f'(" + x0 + ')=' + (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a / 2) + '}{' + Math.sqrt(x0) + '}' + vz(b) + '=' + dez(wert0)] });
      },
      function (st) {                          /* Gleichung mit Wurzel */
        var a = aus([-2, -1, 1, 2, 3]), d = ganz(-3, 3), e = ohneNull(-4, 4), w = aus([1, 2, 3]), q = e + a * w, x = w * w + d;
        var f = (a === 1 ? '' : a === -1 ? '-' : a) + '\\sqrt{' + poly([1, -d]) + '}' + (e ? vz(e) : '');
        return aufgabe(st, { text: 'Für welches ' + m('x') + ' gilt ' + m('f(x)=' + q) + '?', gegeben: 'f(x)=' + f,
          schritte: [S('Wurzel freistellen', 'Bringe ' + m(e ? dez(e) : '0') + ' auf die andere Seite' + (a !== 1 ? ' und teile durch ' + m(kl(a)) : '') + '.', wert({ praefix: '\\sqrt{' + poly([1, -d]) + '}=', loesung: w })),
                     S('Quadrieren', 'Quadriere beide Seiten.', wert({ praefix: poly([1, -d]) + '=', loesung: w * w }))],
          ziel: wert({ titel: 'x angeben', frage: 'Löse nach ' + m('x') + ' auf.', praefix: 'x=', loesung: x }),
          tipps: ['Zuerst muss die Wurzel allein stehen.', m('\\sqrt{' + poly([1, -d]) + '}=' + w) + ' quadrieren: ' + m(poly([1, -d]) + '=' + (w * w)) + '.'],
          weg: ['\\sqrt{' + poly([1, -d]) + '}=' + w, poly([1, -d]) + '=' + (w * w), 'x=' + x] });
      },
      function (st) {                          /* Wurzel als Umkehrfunktion einer Parabel */
        var d = ganz(-3, 3), e = ganz(-4, 4), f = '\\left(' + poly([1, -d]) + '\\right)^2' + (e ? vz(e) : '');
        var inv = '\\sqrt{' + poly([1, -e]) + '}' + (d ? vz(d) : ''), invY = '\\sqrt{' + poly([1, -e], 'y') + '}' + (d ? vz(d) : '');
        return aufgabe(st, { text: 'Die Funktion ' + m('f') + ' ist für ' + m('x\\geq ' + d) + ' umkehrbar. Bestimme die Umkehrfunktion und ihren Definitionsbereich.', gegeben: 'f(x)=' + f,
          schritte: [S('Nach x auflösen', 'Löse ' + m('y=' + f) + ' nach ' + m('x') + ' auf (' + m('x\\geq ' + d) + ').', termIn('y', { praefix: 'x=', loesung: invY, bausteine: ['y', 'wurzel', 'bruch'], bereich: { y: [e + 0.5, e + 5] } }))],
          ziel: [term({ titel: 'Umkehrfunktion angeben', frage: 'Vertausche ' + m('x') + ' und ' + m('y') + '.', praefix: '\\overline{f}(x)=', loesung: inv, bausteine: WZ, bereich: { x: [e + 0.5, e + 5] } }),
                 wert({ titel: 'Definitionsbereich', frage: 'Ab welchem ' + m('x') + ' ist ' + m('\\overline{f}') + ' definiert? Gib die kleinste Zahl an.', praefix: 'x\\geq ', loesung: e })],
          tipps: [m('y' + (e ? vz(-e) : '') + '=\\left(' + poly([1, -d]) + '\\right)^2') + '. Ziehe die Wurzel (positiv, weil ' + m('x\\geq ' + d) + ').', 'Unter der Wurzel darf nichts Negatives stehen: ' + m(poly([1, -e]) + '\\geq 0') + '.'],
          weg: ['x=' + invY, '\\overline{f}(x)=' + inv, '\\text{definiert für }x\\geq ' + e] });
      },
      function (st) {                          /* Ableitung von a/x */
        var a = aus([-6, -4, -3, -2, 2, 3, 4, 6, 8]), b = ganz(-3, 3), x0 = aus([-2, -1, 1, 2, 3]), ber = { x: [0.5, 4] };
        var fr = (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{x}', f = fr + (b ? summe([[b, 'x']]).replace(/^(?!-)/, '+') : '');
        var d1 = (a > 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{x^2}' + (b ? vz(b) : ''), w = Br(-a + b * x0 * x0, x0 * x0);
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen an der Stelle ' + m('x=' + x0) + '.', gegeben: 'f(x)=' + f,
          schritte: [S('Als Potenz schreiben', 'Schreibe ' + m(fr) + ' als Potenz von ' + m('x') + ' (ohne Bruch).', term({ praefix: fr + '=', loesung: a + 'x^{-1}', form: ['ohneBruch'], bausteine: ['x', 'hoch'], bereich: ber })),
                     S('Ableitung angeben', 'Leite mit der Potenzregel ab: ' + m("\\left(x^{-1}\\right)'=-x^{-2}=-\\frac{1}{x^2}") + '.', term({ praefix: "f'(x)=", loesung: d1, bausteine: ['x', 'hoch2', 'hoch', 'bruch'], bereich: ber }))],
          ziel: zahl({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=' + x0) + ' ein.', praefix: "f'(" + x0 + ')=', loesung: brTex(w) }),
          tipps: [m('\\frac{1}{x}=x^{-1}') + '. Die Potenzregel gilt auch für negative Exponenten.', m("f'(x)=" + d1) + '. Setze ' + m(String(x0)) + ' ein.'],
          weg: [fr + '=' + a + 'x^{-1}', "f'(x)=" + (-a) + 'x^{-2}' + (b ? vz(b) : '') + '=' + d1, "f'(" + x0 + ')=' + brTex(w)] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
