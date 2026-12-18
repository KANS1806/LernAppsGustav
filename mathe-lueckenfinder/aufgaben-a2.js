/* Aufgaben – EF, Bereich „Transformationen“: A2.0 bis A2.4
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe).
   Graphen der Sinusfunktion: Eine Gitterlinie entspricht π/2, beschriftet mit Grafik.piText. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische, Br = H.Br, brTex = H.brTex,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, poly = H.poly, summe = H.summe, m = H.m, runde = H.runde,
      term = H.term, zahl = H.zahl, gerundet = H.gerundet, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik, alsBr = H.alsBr;
  function klammer(t) { return '\\left(' + t + '\\right)'; }
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function bruchWert(o) { o.loesung = brTex(alsBr(o.loesung)); return zahl(o); }
  var PIB = ['pi', 'bruch'];
  /* Vielfaches von π als TeX: Br(3, 2) -> \frac{3\pi}{2} */
  function piTex(b) {
    b = alsBr(b);
    if (b.n === 0) return '0';
    var z = (Math.abs(b.n) === 1 ? '' : Math.abs(b.n)) + '\\pi', s = b.n < 0 ? '-' : '';
    return b.d === 1 ? s + z : s + '\\frac{' + z + '}{' + b.d + '}';
  }
  function piText(b) { b = alsBr(b); return Grafik.piText(b.n * 2 / b.d); }      // nur für Vielfache von π/2
  function piWert(o) { o.loesung = piTex(o.loesung); o.bausteine = PIB; o.form = o.form || ['gekuerzt']; return zahl(o); }
  function punktWahl(namen, ix) { return wahl({ festeReihenfolge: true, optionen: namen.map(function (n, i) { return { html: n, ok: i === ix }; }) }); }
  var HALB = Math.PI / 2;
  /* Sinusgraph: x in Gittereinheiten (1 Einheit = π/2) */
  function sinBild(fs, o) {
    o = o || {};
    var kurven = fs.map(function (f, i) { return { f: function (u) { return f(u * HALB); }, kl: i ? 'k2' : '' }; });
    return Grafik.plot({ x: o.x || [-1, 5], y: o.y || [-3, 3], einheit: o.klein ? undefined : (o.einheit || 40), klein: o.klein, kurven: kurven, xText: Grafik.piText,
      punkte: (o.punkte || []).map(function (p) { return { x: p.x / HALB, y: p.y, name: p.name, wo: p.wo }; }),
      strecken: (o.strecken || []).map(function (q) { return { x1: q.x1 / HALB, y1: q.y1, x2: q.x2 / HALB, y2: q.y2, kl: q.kl }; }), titel: o.titel });
  }

  /* ================= A2.0 Sinusfunktion: Grundform ================= */
  var WINKEL = [30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270, 300, 315, 360];
  A.thema('A2.0', {
    kurz: 'In der Oberstufe misst man Winkel meist im <b>Bogenmaß</b>: ' + m('180^{\\circ}') + ' entsprechen ' + m('\\pi') + ', also ' + m('x=\\frac{\\alpha}{180^{\\circ}}\\cdot\\pi') + '. Die Sinusfunktion ' + m('f(x)=\\sin(x)') + ' ist <b>periodisch</b>: Ihr Graph wiederholt sich nach der <b>Periode</b> ' + m('2\\pi') + '. Er schwankt zwischen ' + m('-1') + ' und ' + m('1') + ' (<b>Amplitude</b> 1). Nullstellen liegen bei ' + m('0,\\ \\pi,\\ 2\\pi,\\ \\ldots') + ', Hochpunkte bei ' + m('\\frac{\\pi}{2}+k\\cdot 2\\pi') + ', Tiefpunkte bei ' + m('\\frac{3\\pi}{2}+k\\cdot 2\\pi') + '. Am Taschenrechner stellst du dafür den Modus RAD ein.',
    beispiel: { aufgabe: 'Rechne ' + m('60^{\\circ}') + ' ins Bogenmaß um.', loesung: m('x=\\frac{60^{\\circ}}{180^{\\circ}}\\cdot\\pi=\\frac{1}{3}\\pi=\\frac{\\pi}{3}') },
    arten: [
      function (st) {                          /* Gradmaß <-> Bogenmaß */
        var al = aus(WINKEL), anteil = Br(al, 180);
        if (muenze()) return aufgabe(st, { text: 'Rechne den Winkel ' + m('\\alpha=' + al + '^{\\circ}') + ' ins Bogenmaß um.',
          schritte: [S('Anteil an 180° bestimmen', 'Welcher Bruchteil von ' + m('180^{\\circ}') + ' ist ' + m(al + '^{\\circ}') + '? Kürze so weit wie möglich.', bruchWert({ praefix: '\\frac{' + al + '}{180}=', loesung: anteil }))],
          ziel: piWert({ titel: 'Mit π multiplizieren', frage: m('180^{\\circ}') + ' entsprechen ' + m('\\pi') + '. Gib den Winkel im Bogenmaß an.', praefix: 'x=', loesung: anteil }),
          tipps: ['Es gilt ' + m('180^{\\circ}\\ \\hat{=}\\ \\pi') + '. Also ' + m('x=\\frac{\\alpha}{180^{\\circ}}\\cdot\\pi') + '.', 'Kürze ' + m('\\frac{' + al + '}{180}') + ' und multipliziere mit ' + m('\\pi') + '.'],
          weg: ['x=\\frac{' + al + '}{180}\\cdot\\pi=' + brTex(anteil) + '\\cdot\\pi', 'x=' + piTex(anteil)] });
        return aufgabe(st, { text: 'Rechne ' + m('x=' + piTex(anteil)) + ' ins Gradmaß um.',
          schritte: [S('Anteil an π bestimmen', 'Welcher Bruchteil von ' + m('\\pi') + ' ist ' + m(piTex(anteil)) + '?', bruchWert({ praefix: '\\frac{x}{\\pi}=', loesung: anteil }))],
          ziel: wert({ titel: 'Mit 180° multiplizieren', frage: m('\\pi') + ' entspricht ' + m('180^{\\circ}') + '. Rechne aus.', praefix: '\\alpha=', einheit: '°', loesung: al }),
          tipps: ['Es gilt ' + m('\\pi\\ \\hat{=}\\ 180^{\\circ}') + '.', 'Rechne ' + m(brTex(anteil) + '\\cdot 180^{\\circ}') + '.'],
          weg: ['\\alpha=' + brTex(anteil) + '\\cdot 180^{\\circ}=' + al + '^{\\circ}'] });
      },
      function (st) {                          /* besondere Stellen mit der Periode */
        var art = ganz(0, 2), k = aus([-2, -1, 1, 2]), grund = [Br(1, 2), Br(3, 2), Br(1, 1)][art], ziel = Br(grund.n + 2 * k * grund.d, grund.d);
        var NAME = ['Hochpunkt', 'Tiefpunkt', 'Nullstelle mit fallendem Graphen'][art], u = k * 2, o = u + 2;
        var opt = [Br(1, 2), Br(1, 1), Br(3, 2)].map(function (b, i) { return { tex: 'x=' + piTex(b), ok: i === [0, 2, 1][art] }; });
        return aufgabe(st, { text: 'Gib die Stelle an, an der die Sinusfunktion im Intervall ' + m('\\left[' + piTex(Br(u, 1)) + '\\,;\\,' + piTex(Br(o, 1)) + '\\right]') + ' ' + (art === 2 ? 'eine Nullstelle hat, an der der Graph fällt' : 'ihren ' + NAME + ' hat') + '.',
          bild: sinBild([Math.sin], { x: [-1, 5], y: [-2, 2], titel: 'Graph der Sinusfunktion von 0 bis 2π' }),
          schritte: [S('Im Grundintervall ablesen', 'Lies am Graphen ab: Wo liegt diese Stelle im Intervall ' + m('[0\\,;\\,2\\pi]') + '?', wahl({ festeReihenfolge: true, optionen: opt })),
                     S('Periode angeben', 'Nach welcher Länge wiederholt sich der Graph?', piWert({ praefix: 'p=', loesung: 2 }))],
          ziel: piWert({ titel: 'Stelle im gesuchten Intervall', frage: 'Addiere ein passendes Vielfaches der Periode.', praefix: 'x=', loesung: ziel }),
          tipps: ['Der Graph wiederholt sich nach ' + m('2\\pi') + '. Suche die Stelle zuerst im Intervall ' + m('[0\\,;\\,2\\pi]') + '.', 'Im Intervall ' + m('[0\\,;\\,2\\pi]') + ' liegt sie bei ' + m(piTex(grund)) + '. Addiere ' + m(k + '\\cdot 2\\pi') + '.'],
          weg: ['x=' + piTex(grund) + (k < 0 ? '-' : '+') + Math.abs(2 * k) + '\\pi', 'x=' + piTex(ziel)] });
      },
      function (st) {                          /* Begriffe am Graphen */
        var was = ganz(0, 1), x0 = aus([0, 1]) * Math.PI;
        var strecken = was === 0 ? [{ x1: HALB, y1: -1.5, x2: HALB + 2 * Math.PI, y2: -1.5, kl: 's2' }, { x1: HALB, y1: 1, x2: HALB, y2: -1.5, kl: 's2' }, { x1: HALB + 2 * Math.PI, y1: 1, x2: HALB + 2 * Math.PI, y2: -1.5, kl: 's2' }]
                                 : [{ x1: x0 + HALB, y1: 0, x2: x0 + HALB, y2: x0 ? -1 : 1, kl: 's2' }];
        var OPT = ['die Periode', 'die Amplitude', 'eine Nullstelle'];
        return aufgabe(st, { text: 'Im Graphen der Sinusfunktion ist eine Strecke hervorgehoben. Welche Größe zeigt sie?',
          bild: sinBild([Math.sin], { x: [-1, 7], y: [-2, 2], strecken: strecken, titel: 'Graph der Sinusfunktion mit einer hervorgehobenen Strecke' }),
          schritte: [S('Periode klären', 'Was ist die Periode einer periodischen Funktion?', wahl({ optionen: [{ html: 'Die Länge auf der x-Achse, nach der sich der Graph wiederholt.' }, { html: 'Der Abstand zwischen Hoch- und Tiefpunkt in y-Richtung.' }, { html: 'Die Stelle, an der der Graph die x-Achse schneidet.' }] })),
                     S('Amplitude klären', 'Was ist die Amplitude?', wahl({ optionen: [{ html: 'Der Abstand eines Hochpunkts von der Mittellinie in y-Richtung.' }, { html: 'Der Abstand zweier Hochpunkte in x-Richtung.' }, { html: 'Der größte x-Wert des Graphen.' }] }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: OPT.map(function (t, i) { return { html: 'Sie zeigt ' + t + '.', ok: i === was }; }) }), 'Größe benennen', 'Was zeigt die hervorgehobene Strecke?'),
          tipps: ['Die Periode ist eine waagerechte Länge: von einem Punkt bis zu dem Punkt, an dem sich alles wiederholt.', 'Die Amplitude ist eine senkrechte Länge: von der Mittellinie (hier die x-Achse) bis zum Hoch- oder Tiefpunkt.'],
          weg: [{ text: was === 0 ? 'Die Strecke ist waagerecht und reicht von einem Hochpunkt bis zum nächsten. Sie zeigt die Periode 2π.' : 'Die Strecke ist senkrecht und reicht von der Mittellinie bis zu einem Hoch- oder Tiefpunkt. Sie zeigt die Amplitude 1.' }] });
      },
      function (st) {                          /* Taschenrechner im Bogenmaß */
        var x = aus([0.3, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4, 5]), w = Math.sin(x);
        return aufgabe(st, { text: 'Berechne ' + m('\\sin(' + dez(x, 2) + ')') + ' mit dem Taschenrechner. Runde auf drei Nachkommastellen.',
          schritte: [S('Modus wählen', 'Die Zahl ' + m(dez(x, 2)) + ' ist ein Wert im Bogenmaß. Welchen Modus brauchst du?', wahl({ optionen: [{ html: 'RAD (Bogenmaß)' }, { html: 'DEG (Gradmaß)' }] })),
                     S('Grob abschätzen', 'Zwischen 0 und π (etwa 3,14) ist der Sinus positiv, zwischen π und 2π (etwa 6,28) negativ. Welches Vorzeichen hat ' + m('\\sin(' + dez(x, 2) + ')') + '?', wahl({ festeReihenfolge: true, optionen: [{ html: 'positiv', ok: w > 0 }, { html: 'negativ', ok: w < 0 }] }))],
          ziel: gerundet({ titel: 'Ausrechnen', frage: 'Rechne im Modus RAD aus und runde auf drei Nachkommastellen.', praefix: '\\sin(' + dez(x, 2) + ')\\approx', loesung: dez(w, 3), toleranz: 0.0006 }),
          tipps: ['Bei der Sinusfunktion ist x im Bogenmaß. Stelle den Taschenrechner auf RAD.', 'Im Modus DEG erhältst du ' + m(dez(Math.sin(x * Math.PI / 180), 3)) + '. Das ist der Sinus von ' + dezText(x) + ' Grad, nicht gesucht.'],
          weg: ['\\sin(' + dez(x, 2) + ')\\approx ' + dez(w, 3)] });
      }
    ]
  });

  /* ================= A2.1 Verschieben ================= */
  var GRUND = [{ n: 2, name: 'Normalparabel', punkt: 'Scheitelpunkt' }, { n: 3, name: 'Graph von x³', punkt: 'Wendepunkt' }, { n: 4, name: 'Graph von x⁴', punkt: 'Tiefpunkt' }];
  function verschTex(n, c, d, v) {          // (x − c)^n + d
    v = v || 'x';
    var innen = c === 0 ? v : klammer(v + (c > 0 ? '-' : '+') + Math.abs(c));
    return innen + '^' + n + (d ? vz(d) : '');
  }
  function punktOpt(c, d) {                 // richtiger Punkt zuerst, zwei verschiedene falsche
    var l = [[c, d], [d, c], [-c, d], [c, -d], [-c, -d], [c + 1, d], [c, d + 1]], g = {}, r = [];
    l.forEach(function (p) { var k = p[0] + '|' + p[1]; if (!g[k] && r.length < 3) { g[k] = 1; r.push({ tex: '(' + dez(p[0]) + '\\,|\\,' + dez(p[1]) + ')' }); } });
    return r;
  }
  function richtungX(c) { return c > 0 ? Math.abs(c) + ' nach rechts' : Math.abs(c) + ' nach links'; }
  function richtungY(d) { return d > 0 ? Math.abs(d) + ' nach oben' : Math.abs(d) + ' nach unten'; }
  A.thema('A2.1', {
    kurz: 'Aus ' + m('f(x)') + ' wird ' + m('g(x)=f(x-c)+d') + ': Der Graph wird um ' + m('c') + ' in x-Richtung und um ' + m('d') + ' in y-Richtung verschoben. Achtung beim Vorzeichen in der Klammer: ' + m('f(x-3)') + ' bedeutet 3 nach <b>rechts</b>, ' + m('f(x+3)') + ' bedeutet 3 nach <b>links</b>. Ein ' + m('+d') + ' hinter ' + m('f') + ' verschiebt nach oben, ein ' + m('-d') + ' nach unten.',
    beispiel: { aufgabe: 'Wie entsteht der Graph von ' + m('g(x)=(x+2)^2-1') + ' aus der Normalparabel?', loesung: m('g(x)=(x-(-2))^2-1') + ': um 2 nach links und um 1 nach unten. Der Scheitelpunkt ist ' + m('S(-2\\,|\\,-1)') + '.' },
    arten: [
      function (st) {                          /* Verschiebung aus dem Term ablesen */
        var G = aus(GRUND), c = ohneNull(-4, 4), d = ohneNull(-5, 5);
        return aufgabe(st, { text: 'Der Graph von ' + m('g') + ' entsteht durch Verschieben aus dem Graphen von ' + m('f(x)=x^' + G.n) + '. Gib die Verschiebung an: ' + m('c') + ' in x-Richtung (nach rechts positiv) und ' + m('d') + ' in y-Richtung (nach oben positiv).', gegeben: 'g(x)=' + verschTex(G.n, c, d),
          schritte: [S('Richtung in x-Richtung', 'In der Klammer steht ' + m(c > 0 ? 'x-' + c : 'x+' + (-c)) + '. In welche Richtung wird verschoben?', wahl({ festeReihenfolge: true, optionen: [{ html: 'nach rechts', ok: c > 0 }, { html: 'nach links', ok: c < 0 }] })),
                     S('Richtung in y-Richtung', 'Hinter der Klammer steht ' + m(vz(d)) + '. In welche Richtung wird verschoben?', wahl({ festeReihenfolge: true, optionen: [{ html: 'nach oben', ok: d > 0 }, { html: 'nach unten', ok: d < 0 }] }))],
          ziel: [wert({ titel: 'Verschiebung in x-Richtung', frage: 'Gib ' + m('c') + ' an (nach links: negativ).', praefix: 'c=', loesung: c }),
                 wert({ titel: 'Verschiebung in y-Richtung', frage: 'Gib ' + m('d') + ' an (nach unten: negativ).', praefix: 'd=', loesung: d })],
          tipps: ['Vergleiche mit ' + m('g(x)=(x-c)^' + G.n + '+d') + '.', m('x-' + Math.abs(c)) + ' heißt nach rechts, ' + m('x+' + Math.abs(c)) + ' heißt nach links. Das Vorzeichen in der Klammer ist „umgekehrt“.'],
          weg: ['g(x)=\\left(x-' + kl(c) + '\\right)^' + G.n + vz(d), { text: 'Verschiebung um ' + richtungX(c) + ' und um ' + richtungY(d) + ': c = ' + dezText(c) + ', d = ' + dezText(d) + '.' }] });
      },
      function (st) {                          /* Term aufstellen */
        var G = aus(GRUND), c = ohneNull(-4, 4), d = ganz(-5, 5), loes = verschTex(G.n, c, d);
        return aufgabe(st, { text: 'Der Graph von ' + m('f(x)=x^' + G.n) + ' wird um ' + richtungX(c) + (d ? ' und um ' + richtungY(d) : '') + ' verschoben. Gib den Funktionsterm des verschobenen Graphen an.',
          schritte: [S('Klammer wählen', 'Welche Klammer gehört zur Verschiebung um ' + richtungX(c) + '?', wahl({ festeReihenfolge: true, optionen: [{ tex: klammer('x-' + Math.abs(c)), ok: c > 0 }, { tex: klammer('x+' + Math.abs(c)), ok: c < 0 }] })),
                     d ? S('Zahl dahinter wählen', 'Was steht für die Verschiebung um ' + richtungY(d) + ' hinter der Potenz?', wahl({ festeReihenfolge: true, optionen: [{ tex: '+' + Math.abs(d), ok: d > 0 }, { tex: '-' + Math.abs(d), ok: d < 0 }] })) : null],
          ziel: term({ titel: 'Term aufschreiben', frage: 'Schreibe den Term der verschobenen Funktion auf.', praefix: 'g(x)=', loesung: loes }),
          tipps: ['Verschiebung um ' + m('c') + ' in x-Richtung und ' + m('d') + ' in y-Richtung: ' + m('g(x)=(x-c)^' + G.n + '+d') + '.', 'Nach rechts: ' + m('x-c') + ' in der Klammer. Nach links: ' + m('x+c') + '.'],
          weg: ['g(x)=' + loes] });
      },
      function (st) {                          /* Graph und Term zuordnen */
        var G = aus(GRUND.slice(0, 2)), c, d;
        do { c = ganz(-2, 2); d = ganz(-2, 2); } while (c === 0 && d === 0);
        var f = function (cc, dd) { return function (x) { return Math.pow(x - cc, G.n) + dd; }; };
        var falsch = [[-c, d], [c, -d], [d, c], [-c, -d]].filter(function (p) { return !(p[0] === c && p[1] === d); });
        var gesehen = {}; gesehen[c + '|' + d] = 1;
        falsch = falsch.filter(function (p) { var k = p[0] + '|' + p[1]; if (gesehen[k]) return false; gesehen[k] = 1; return true; }).slice(0, 3);
        var opt = [{ tex: 'g(x)=' + verschTex(G.n, c, d), _f: f(c, d) }].concat(falsch.map(function (p) { return { tex: 'g(x)=' + verschTex(G.n, p[0], p[1]), _f: f(p[0], p[1]) }; }));
        return aufgabe(st, { text: 'Der Graph zeigt eine verschobene ' + (G.n === 2 ? 'Normalparabel' : 'Kurve von ' + m('y=x^3')) + '. Welcher Term gehört dazu?',
          bild: Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: f(c, d) }], punkte: [{ x: c, y: d, name: G.n === 2 ? 'S' : 'W' }], titel: 'Graph einer verschobenen Funktion' }),
          schritte: [S(G.punkt + ' ablesen', 'Wo liegt der markierte ' + G.punkt + '?', wahl({ optionen: punktOpt(c, d) }))],
          ziel: mitTitel(wahl({ optionen: opt }), 'Passenden Term wählen', 'Welcher Term hat genau diese Verschiebung?'),
          tipps: ['Ohne Verschiebung liegt der ' + G.punkt + ' im Ursprung. Lies ab, wohin er gewandert ist.', 'Liegt er bei ' + m('(c\\,|\\,d)') + ', lautet der Term ' + m('(x-c)^' + G.n + '+d') + '.'],
          weg: [{ text: 'Der ' + G.punkt + ' liegt bei (' + dezText(c) + ' | ' + dezText(d) + ').' }, 'g(x)=' + verschTex(G.n, c, d)] });
      },
      function (st) {                          /* Punkt verschieben */
        var G = aus(GRUND.slice(0, 2)), a = ohneNull(-2, 2), b = Math.pow(a, G.n), c = ohneNull(-4, 4), d = ohneNull(-5, 5);
        return aufgabe(st, { text: 'Der Punkt ' + m('P(' + a + '\\,|\\,' + b + ')') + ' liegt auf dem Graphen von ' + m('f(x)=x^' + G.n) + '. Der Graph wird so verschoben, dass ' + m('g(x)=' + verschTex(G.n, c, d)) + ' entsteht. Wohin wandert ' + m('P') + '?',
          schritte: [S('Verschiebung in x-Richtung', 'Um wie viel wird in x-Richtung verschoben (nach rechts positiv)?', wert({ praefix: 'c=', loesung: c })),
                     S('Verschiebung in y-Richtung', 'Um wie viel wird in y-Richtung verschoben (nach oben positiv)?', wert({ praefix: 'd=', loesung: d }))],
          ziel: [wert({ titel: 'Neue x-Koordinate', frage: 'Verschiebe die x-Koordinate von ' + m('P') + '.', praefix: "x_{P'}=", loesung: a + c }),
                 wert({ titel: 'Neue y-Koordinate', frage: 'Verschiebe die y-Koordinate von ' + m('P') + '.', praefix: "y_{P'}=", loesung: b + d })],
          tipps: ['Jeder Punkt wandert um ' + m('c') + ' nach rechts und um ' + m('d') + ' nach oben: ' + m("P'(x+c\\,|\\,y+d)") + '.', 'Hier ist ' + m('c=' + c) + ' und ' + m('d=' + d) + '. Achte auf das Vorzeichen in der Klammer.'],
          weg: ['c=' + c + ',\\quad d=' + d, "P'\\left(" + a + vz(c) + '\\,|\\,' + b + vz(d) + "\\right)=P'\\left(" + (a + c) + '\\,|\\,' + (b + d) + '\\right)'] });
      }
    ]
  });

  /* ================= A2.2 Strecken und Stauchen ================= */
  var BASISF = [[1, 0, -4, 0], [1, -2, 0], [1, 0, -1, 0], [1, 3, 0], [1, 0, 0, -2]];
  function polyB(k, b) { var n = k.length - 1; return k.map(function (c, i) { return runde(c * Math.pow(b, n - i), 6); }); }
  function einsetzTex(k, inner) {           // f(inner) unvereinfacht
    var n = k.length - 1;
    return summe(k.map(function (c, i) { var e = n - i; return [c, e === 0 ? '' : (e === 1 ? inner : inner + '^' + e)]; }));
  }
  A.thema('A2.2', {
    kurz: m('g(x)=a\\cdot f(x)') + ' streckt den Graphen in <b>y-Richtung</b> mit dem Faktor ' + m('a') + ': Jeder y-Wert wird mit ' + m('a') + ' multipliziert. Ist ' + m('0<a<1') + ', wird gestaucht. ' + m('g(x)=f(b\\cdot x)') + ' streckt den Graphen in <b>x-Richtung</b> mit dem Faktor ' + m('\\frac{1}{b}') + ': Bei ' + m('b=2') + ' wird er auf die halbe Breite gestaucht, bei ' + m('b=\\frac{1}{2}') + ' auf die doppelte Breite gestreckt.',
    beispiel: { aufgabe: 'Wie entsteht der Graph von ' + m('g(x)=3x^2') + ' aus der Normalparabel? Wohin wandert der Punkt ' + m('P(2\\,|\\,4)') + '?', loesung: 'Streckung in y-Richtung mit dem Faktor 3. ' + m("P'(2\\,|\\,12)") + '.' },
    arten: [
      function (st) {                          /* Streckfaktor am Graphen */
        var a = aus([0.5, 2, 3, -0.5, -1, -2, -3, 1.5]), xp = Math.abs(a) <= 1 ? aus([2, -2]) : aus([1, -1]), yp = a * xp * xp;
        return aufgabe(st, { text: 'Der Graph zeigt ' + m('g(x)=a\\cdot x^2') + '. Bestimme den Streckfaktor ' + m('a') + ' mithilfe des markierten Punktes.',
          bild: Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: function (x) { return a * x * x; } }], punkte: [{ x: xp, y: yp, name: 'P', wo: yp > 2.6 ? 'u' : '' }], titel: 'Gestreckte Parabel mit Punkt P' }),
          schritte: [S('Punkt ablesen', 'Welche y-Koordinate hat ' + m('P') + ' an der Stelle ' + m('x=' + xp) + '?', wert({ praefix: 'y_P=', loesung: yp })),
                     S('Wert der Normalparabel', 'Welchen Wert hätte die Normalparabel an dieser Stelle?', wert({ praefix: kl(xp) + '^2=', loesung: xp * xp }))],
          ziel: wert({ titel: 'Streckfaktor berechnen', frage: 'Teile den y-Wert von ' + m('P') + ' durch den Wert der Normalparabel.', praefix: 'a=', loesung: a, form: ['ausgerechnet', 'gekuerzt'], bausteine: ['bruch'] }),
          tipps: ['Bei der Streckung in y-Richtung wird jeder y-Wert der Normalparabel mit ' + m('a') + ' multipliziert.', 'Rechne ' + m('a=\\frac{y_P}{x_P^2}') + '.'],
          weg: ['y_P=' + dez(yp) + ',\\quad ' + kl(xp) + '^2=' + xp * xp, 'a=\\frac{' + dez(yp) + '}{' + xp * xp + '}=' + dez(a)] });
      },
      function (st) {                          /* Streckung in x-Richtung: Term */
        var k = aus(BASISF), b = aus([2, 3, -2]), kb = polyB(k, b), inner = klammer(b + 'x');
        return aufgabe(st, { text: 'Der Graph von ' + m('f') + ' wird mit ' + m('g(x)=f(' + b + 'x)') + ' in x-Richtung gestreckt. Gib ' + m('g(x)') + ' ausmultipliziert an.', gegeben: 'f(x)=' + poly(k),
          schritte: [S('Einsetzen', 'Ersetze jedes ' + m('x') + ' durch ' + m(inner) + '. Die Klammern darfst du stehen lassen.', term({ praefix: 'g(x)=', loesung: poly(kb) }))],
          ziel: term({ titel: 'Ausmultiplizieren', frage: 'Rechne die Potenzen der Klammern aus und fasse zusammen.', praefix: 'g(x)=', loesung: poly(kb), form: ['ausmultipliziert', 'ohneKlammer', 'zusammengefasst'], roh: einsetzTex(k, inner) }),
          tipps: ['Ersetze in ' + m('f(x)') + ' jedes ' + m('x') + ' durch ' + m(inner) + '.', 'Achte auf die Potenzen: ' + m(inner + '^2=' + b * b + 'x^2') + ' und ' + m(inner + '^3=' + b * b * b + 'x^3') + '.'],
          weg: ['g(x)=' + einsetzTex(k, inner), 'g(x)=' + poly(kb)] });
      },
      function (st) {                          /* Beschreibung wählen */
        var inY = muenze(), fak = aus([2, 3, 4, Br(1, 2), Br(1, 3)]), fb = alsBr(fak), ft = brTex(fb), kehr = brTex(Br(fb.d, fb.n));
        var termT = inY ? 'g(x)=' + (fb.d === 1 ? ft : ft + '\\cdot ') + 'f(x)' : 'g(x)=f\\left(' + (fb.d === 1 ? ft + 'x' : ft + 'x') + '\\right)';
        var B = function (r, f) { return 'Streckung in ' + r + '-Richtung mit dem Faktor ' + m(f) + '.'; };
        var opt = inY ? [{ html: B('y', ft) }, { html: B('x', ft) }, { html: B('y', kehr) }, { html: B('x', kehr) }]
                      : [{ html: B('x', kehr) }, { html: B('x', ft) }, { html: B('y', ft) }, { html: B('y', kehr) }];
        return aufgabe(st, { text: 'Wie entsteht der Graph von ' + m('g') + ' aus dem Graphen von ' + m('f') + '?', gegeben: termT,
          schritte: [S('Stelle des Faktors', 'Wo steht der Faktor ' + m(ft) + '?', wahl({ festeReihenfolge: true, optionen: [{ html: 'vor dem f, er multipliziert die Funktionswerte', ok: inY }, { html: 'beim x, in der Klammer', ok: !inY }] }))],
          ziel: mitTitel(wahl({ optionen: opt }), 'Beschreibung wählen', 'Welche Beschreibung stimmt?'),
          tipps: ['Ein Faktor vor ' + m('f(x)') + ' wirkt in y-Richtung, ein Faktor beim ' + m('x') + ' wirkt in x-Richtung.', 'In x-Richtung wirkt der Kehrwert: ' + m('f(2x)') + ' ist eine Streckung mit dem Faktor ' + m('\\frac{1}{2}') + ' (eine Stauchung).'],
          weg: [{ text: inY ? 'Der Faktor steht vor f: Streckung in y-Richtung mit dem Faktor ' + (fb.d === 1 ? fb.n : fb.n + '/' + fb.d) + '.' : 'Der Faktor steht beim x: Streckung in x-Richtung mit dem Kehrwert als Faktor.' }] });
      },
      function (st) {                          /* Punkt abbilden */
        var inY = muenze(), p = ohneNull(-4, 4), q = ohneNull(-5, 5), a = aus([2, 3, -2, Br(1, 2)]), b = aus([2, Br(1, 2), 3]);
        a = alsBr(a); b = alsBr(b);
        var termT = inY ? 'g(x)=' + brTex(a) + (a.d === 1 ? '' : '\\cdot ') + 'f(x)' : 'g(x)=f\\left(' + brTex(b) + 'x\\right)';
        var nx = inY ? Br(p, 1) : Br(p * b.d, b.n), ny = inY ? Br(q * a.n, a.d) : Br(q, 1);
        return aufgabe(st, { text: 'Der Punkt ' + m('P(' + p + '\\,|\\,' + q + ')') + ' liegt auf dem Graphen von ' + m('f') + '. Auf welchen Punkt ' + m("P'") + ' des Graphen von ' + m('g') + ' wird er abgebildet?', gegeben: termT,
          schritte: [S('Richtung klären', 'Welche Koordinate ändert sich?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Die y-Koordinate wird mit dem Faktor multipliziert.', ok: inY }, { html: 'Die x-Koordinate wird durch den Faktor geteilt.', ok: !inY }] }))],
          ziel: [bruchWert({ titel: 'Neue x-Koordinate', frage: 'Gib die x-Koordinate von ' + m("P'") + ' an.', praefix: "x_{P'}=", loesung: nx }),
                 bruchWert({ titel: 'Neue y-Koordinate', frage: 'Gib die y-Koordinate von ' + m("P'") + ' an.', praefix: "y_{P'}=", loesung: ny })],
          tipps: [m('a\\cdot f(x)') + ': ' + m("P'(x\\,|\\,a\\cdot y)") + '. ' + m('f(b\\cdot x)') + ': ' + m("P'\\left(\\frac{x}{b}\\,|\\,y\\right)") + '.', inY ? 'Multipliziere ' + m(String(q)) + ' mit ' + m(brTex(a)) + '.' : 'Teile ' + m(String(p)) + ' durch ' + m(brTex(b)) + '. Probe: ' + m('g(x_{P\'})=f(' + p + ')=' + q) + '.'],
          weg: ["P'\\left(" + brTex(nx) + '\\,|\\,' + brTex(ny) + '\\right)'] });
      }
    ]
  });

  /* ================= A2.3 Spiegeln ================= */
  function zufallsF() {                      // weder gerade noch ungerade
    var k;
    do { k = [aus([-1, 1, 2]), ohneNull(-3, 3), ganz(-4, 4), ohneNull(-5, 5)]; if (muenze()) k = k.slice(1); } while (k[0] === 0);
    return k;
  }
  function spiegelK(k, art) {               // 0: −f(x), 1: f(−x), 2: −f(−x)
    var n = k.length - 1;
    return k.map(function (c, i) { var e = n - i, s = (art >= 1 && e % 2) ? -1 : 1; return (art === 0 || art === 2 ? -1 : 1) * s * c; });
  }
  var SP = [{ name: 'an der x-Achse', term: '-f(x)', regel: "P'(x\\,|\\,-y)" }, { name: 'an der y-Achse', term: 'f(-x)', regel: "P'(-x\\,|\\,y)" }, { name: 'am Ursprung', term: '-f(-x)', regel: "P'(-x\\,|\\,-y)" }];
  A.thema('A2.3', {
    kurz: m('g(x)=-f(x)') + ' spiegelt den Graphen <b>an der x-Achse</b>: Jeder y-Wert wechselt das Vorzeichen. ' + m('g(x)=f(-x)') + ' spiegelt <b>an der y-Achse</b>: Jedes ' + m('x') + ' im Term wird durch ' + m('-x') + ' ersetzt. Beides zusammen, ' + m('g(x)=-f(-x)') + ', ist eine Spiegelung am Ursprung. Ein Graph, der achsensymmetrisch zur y-Achse ist, bleibt bei der Spiegelung an der y-Achse gleich.',
    beispiel: { aufgabe: 'Spiegle ' + m('f(x)=x^2-3x+1') + ' an der y-Achse.', loesung: m('g(x)=f(-x)=(-x)^2-3\\cdot(-x)+1=x^2+3x+1') },
    arten: [
      function (st) {                          /* Spiegelung erkennen */
        var art = ganz(0, 2), d = aus([-2, -1, 1, 2]), e = aus([1, 2]), s = aus([-1, 1]);
        var f = function (x) { return s * 0.5 * (x - d) * (x - d) + e * (s > 0 ? -1 : 1) + 0.3 * x; };
        var g = [function (x) { return -f(x); }, function (x) { return f(-x); }, function (x) { return -f(-x); }][art];
        return aufgabe(st, { text: 'Der blaue Graph gehört zu ' + m('f') + ', der andere zu ' + m('g') + '. Wie entsteht ' + m('g') + ' aus ' + m('f') + '?',
          bild: Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: f }, { f: g, kl: 'k2' }], titel: 'Graph von f und gespiegelter Graph von g' }),
          schritte: [S('Vorzeichen der Koordinaten', 'Vergleiche einen Punkt von ' + m('f') + ' mit seinem Bildpunkt. Welche Koordinate wechselt das Vorzeichen?', wahl({ festeReihenfolge: true, optionen: ['nur die y-Koordinate', 'nur die x-Koordinate', 'beide Koordinaten'].map(function (t, i) { return { html: t, ok: i === art }; }) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: SP.map(function (p, i) { return { html: 'Spiegelung ' + p.name + ': ' + m('g(x)=' + p.term), ok: i === art }; }) }), 'Spiegelung angeben', 'Welche Spiegelung und welcher Term passen?'),
          tipps: ['Spiegelung an der x-Achse: oben und unten tauschen. Spiegelung an der y-Achse: links und rechts tauschen.', 'Achte auf einen auffälligen Punkt, zum Beispiel den Scheitelpunkt.'],
          weg: [{ text: 'Spiegelung ' + SP[art].name + ': g(x) = ' + SP[art].term.replace('-', '−').replace('-', '−') + '.' }] });
      },
      function (st) {                          /* Term aufstellen */
        var k = zufallsF(), art = ganz(0, 1), ks = spiegelK(k, art), n = k.length - 1;
        var roh = art === 0 ? '-' + klammer(poly(k)) : einsetzTex(k, klammer('-x'));
        return aufgabe(st, { text: 'Spiegle den Graphen von ' + m('f') + ' ' + SP[art].name + '. Gib den Funktionsterm von ' + m('g') + ' ohne Klammern an.', gegeben: 'f(x)=' + poly(k),
          schritte: [S('Ansatz wählen', 'Welcher Ansatz gehört zur Spiegelung ' + SP[art].name + '?', wahl({ festeReihenfolge: true, optionen: [{ tex: 'g(x)=-f(x)', ok: art === 0 }, { tex: 'g(x)=f(-x)', ok: art === 1 }] }))],
          ziel: term({ titel: 'Term aufschreiben', frage: art === 0 ? 'Kehre jedes Vorzeichen um.' : 'Ersetze jedes ' + m('x') + ' durch ' + m('(-x)') + ' und vereinfache.', praefix: 'g(x)=', loesung: poly(ks), form: ['ausmultipliziert', 'ohneKlammer', 'zusammengefasst'], roh: roh }),
          tipps: [art === 0 ? m('-f(x)') + ': Alle Vorzeichen im Term kehren sich um.' : m('f(-x)') + ': Setze ' + m('(-x)') + ' ein. Gerade Potenzen bleiben gleich, ungerade wechseln das Vorzeichen.', 'Kontrolle: ' + (art === 0 ? m('g(0)=-f(0)') : m('g(1)=f(-1)')) + '.'],
          weg: ['g(x)=' + roh, 'g(x)=' + poly(ks)] });
      },
      function (st) {                          /* Punkt spiegeln */
        var art = ganz(0, 2), a = ohneNull(-5, 5), b = ohneNull(-5, 5), nx = art === 0 ? a : -a, ny = art === 1 ? b : -b;
        return aufgabe(st, { text: 'Der Graph von ' + m('f') + ' geht durch ' + m('P(' + a + '\\,|\\,' + b + ')') + '. Er wird ' + SP[art].name + ' gespiegelt: ' + m('g(x)=' + SP[art].term) + '. Durch welchen Punkt ' + m("P'") + ' geht der Graph von ' + m('g') + '?',
          schritte: [S('Regel wählen', 'Was passiert mit den Koordinaten bei der Spiegelung ' + SP[art].name + '?', wahl({ festeReihenfolge: true, optionen: SP.map(function (p, i) { return { tex: p.regel, ok: i === art }; }) }))],
          ziel: [wert({ titel: 'x-Koordinate', frage: 'Gib die x-Koordinate von ' + m("P'") + ' an.', praefix: "x_{P'}=", loesung: nx }),
                 wert({ titel: 'y-Koordinate', frage: 'Gib die y-Koordinate von ' + m("P'") + ' an.', praefix: "y_{P'}=", loesung: ny })],
          tipps: ['An der x-Achse: ' + m("P'(x\\,|\\,-y)") + '. An der y-Achse: ' + m("P'(-x\\,|\\,y)") + '. Am Ursprung: ' + m("P'(-x\\,|\\,-y)") + '.', 'Hier gilt ' + m(SP[art].regel) + '.'],
          weg: ["P'\\left(" + nx + '\\,|\\,' + ny + '\\right)'] });
      },
      function (st) {                          /* Symmetrie und Spiegelung */
        var sym = ganz(0, 2), k;
        if (sym === 0) k = [aus([-2, -1, 1, 2]), 0, ohneNull(-4, 4), 0, ganz(-5, 5)];
        else if (sym === 1) k = [aus([-2, -1, 1, 2]), 0, ohneNull(-5, 5), 0];
        else k = zufallsF();
        var EXP = ['nur gerade Exponenten (die Zahl ohne x zählt als x⁰)', 'nur ungerade Exponenten', 'gerade und ungerade Exponenten'];
        var SCH = ['Spiegeln an der y-Achse ändert den Graphen nicht.', 'Spiegeln an der x-Achse ergibt dasselbe wie Spiegeln an der y-Achse.', 'Jede Spiegelung an einer Achse ändert den Graphen.'];
        return aufgabe(st, { text: 'Welche Aussage über das Spiegeln des Graphen von ' + m('f') + ' stimmt?', gegeben: 'f(x)=' + poly(k),
          schritte: [S('Exponenten ansehen', 'Welche Exponenten kommen im Term vor?', wahl({ festeReihenfolge: true, optionen: EXP.map(function (t, i) { return { html: t, ok: i === sym }; }) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: SCH.map(function (t, i) { return { html: t, ok: i === sym }; }) }), 'Aussage wählen', 'Was folgt aus der Symmetrie?'),
          tipps: ['Nur gerade Exponenten: achsensymmetrisch zur y-Achse, also ' + m('f(-x)=f(x)') + '. Nur ungerade: punktsymmetrisch zum Ursprung, also ' + m('f(-x)=-f(x)') + '.', 'Achsensymmetrisch: Spiegeln an der y-Achse ändert nichts. Punktsymmetrisch: Spiegeln an der y-Achse wirkt wie Spiegeln an der x-Achse.'],
          weg: [{ text: ['Der Graph ist achsensymmetrisch zur y-Achse. Deshalb ist f(−x) = f(x).', 'Der Graph ist punktsymmetrisch zum Ursprung. Deshalb ist f(−x) = −f(x).', 'Der Graph hat keine dieser Symmetrien. Beide Spiegelungen ändern ihn.'][sym] }] });
      }
    ]
  });

  /* ================= A2.4 Sinusfunktion mit Parametern ================= */
  function sinTex(a, b, c, d) {             // a·sin(b(x − c)) + d, b als Br, c als Vielfaches von π (Br)
    a = alsBr(a); b = alsBr(b); c = alsBr(c);
    var bt = b.n === b.d ? '' : (b.d === 1 ? String(b.n) : brTex(b));
    var innen = c.n === 0 ? bt + 'x' : (bt ? bt + klammer('x' + (c.n > 0 ? '-' : '+') + piTex(Br(Math.abs(c.n), c.d))) : 'x' + (c.n > 0 ? '-' : '+') + piTex(Br(Math.abs(c.n), c.d)));
    var at = a.n === a.d ? '' : a.n === -a.d ? '-' : brTex(a);
    return at + '\\sin' + klammer(innen) + (d ? vz(d) : '');
  }
  function sinF(a, b, c, d) { a = alsBr(a); b = alsBr(b); c = alsBr(c); return function (x) { return a.n / a.d * Math.sin(b.n / b.d * (x - c.n / c.d * Math.PI)) + d; }; }
  var SACHE = [
    { satz: function (a, k, d) { return 'Ein Riesenrad dreht sich gleichmäßig. Die Höhe einer Gondel über dem Boden wird beschrieben durch ' + m('h(t)=' + a + '\\sin\\left(\\frac{\\pi}{' + k + '}t\\right)+' + d) + ' mit ' + m('t') + ' in Minuten und ' + m('h') + ' in Metern.'; },
      n: 'h', max: 'Wie hoch kommt die Gondel höchstens?', einh: 'm', perFrage: 'Wie lange dauert eine Umdrehung?', perEinh: 'Minuten', a: [10, 15, 20, 25], k: [5, 6, 8, 10], d: [2, 5] },
    { satz: function (a, k, d) { return 'Die Wassertiefe in einem Hafen schwankt mit Ebbe und Flut: ' + m('w(t)=' + a + '\\sin\\left(\\frac{\\pi}{' + k + '}t\\right)+' + d) + ' mit ' + m('t') + ' in Stunden und ' + m('w') + ' in Metern.'; },
      n: 'w', max: 'Wie tief ist das Wasser bei Flut (höchstens)?', einh: 'm', perFrage: 'Nach wie vielen Stunden wiederholt sich der Verlauf?', perEinh: 'Stunden', a: [1, 2, 3], k: [6], d: [5, 9] },
    { satz: function (a, k, d) { return 'Die Tageshöchsttemperatur an einem Ort wird im Jahresverlauf beschrieben durch ' + m('T(t)=' + a + '\\sin\\left(\\frac{\\pi}{' + k + '}(t-3)\\right)+' + d) + ' mit ' + m('t') + ' in Monaten und ' + m('T') + ' in °C.'; },
      n: 'T', max: 'Wie hoch ist die größte Tageshöchsttemperatur im Jahr?', einh: '°C', perFrage: 'Nach wie vielen Monaten wiederholt sich der Verlauf?', perEinh: 'Monate', a: [8, 10, 12], k: [6], d: [10, 16] }
  ];
  A.thema('A2.4', {
    kurz: 'Die allgemeine Sinusfunktion ' + m('f(x)=a\\cdot\\sin(b(x-c))+d') + ' entsteht aus ' + m('\\sin(x)') + ' durch Transformationen. ' + m('|a|') + ' ist die <b>Amplitude</b> (Streckung in y-Richtung). ' + m('b') + ' bestimmt die <b>Periode</b> ' + m('p=\\frac{2\\pi}{b}') + ' (Streckung in x-Richtung). ' + m('c') + ' verschiebt in x-Richtung, ' + m('d') + ' in y-Richtung: Die Mittellinie ist ' + m('y=d') + '. Der größte Wert ist ' + m('d+|a|') + ', der kleinste ' + m('d-|a|') + '.',
    beispiel: { aufgabe: 'Gib Amplitude, Periode und Mittellinie von ' + m('f(x)=3\\sin(2x)+1') + ' an.', loesung: 'Amplitude 3, Periode ' + m('p=\\frac{2\\pi}{2}=\\pi') + ', Mittellinie ' + m('y=1') + '. Die Werte liegen zwischen ' + m('-2') + ' und ' + m('4') + '.' },
    arten: [
      function (st) {                          /* Parameter aus dem Term */
        var a = aus([-3, -2, 2, 3, 4, Br(1, 2), Br(-1, 2)]), b = aus([Br(2, 1), Br(3, 1), Br(4, 1), Br(1, 2), Br(1, 3)]), c = aus([Br(0, 1), Br(1, 2), Br(-1, 2), Br(1, 1), Br(-1, 4)]), d = ganz(-3, 3);
        a = alsBr(a); var amp = Br(Math.abs(a.n), a.d), per = Br(2 * b.d, b.n);
        return aufgabe(st, { text: 'Gib die Amplitude, die Periode und die Mittellinie des Graphen an.', gegeben: 'f(x)=' + sinTex(a, b, c, d),
          schritte: [S('Parameter b ablesen', 'Welche Zahl steht als Faktor vor dem ' + m('x') + ' (bzw. vor der Klammer mit ' + m('x') + ')?', bruchWert({ praefix: 'b=', loesung: b }))],
          ziel: [bruchWert({ titel: 'Amplitude', frage: 'Die Amplitude ist der Betrag von ' + m('a') + '.', praefix: '|a|=', loesung: amp }),
                 piWert({ titel: 'Periode', frage: 'Berechne ' + m('p=\\frac{2\\pi}{b}') + ' und vereinfache.', praefix: 'p=', loesung: per, form: ['gekuerzt', 'vereinfacht'], spielraum: 0 }),
                 wert({ titel: 'Mittellinie', frage: 'Die Mittellinie ist die Gerade ' + m('y=d') + '.', praefix: 'y=', loesung: d })],
          tipps: ['Vergleiche mit ' + m('f(x)=a\\cdot\\sin(b(x-c))+d') + '. Die Verschiebung ' + m('c') + ' ändert Amplitude und Periode nicht.', 'Periode: ' + m('p=\\frac{2\\pi}{b}=\\frac{2\\pi}{' + brTex(b) + '}') + '.'],
          weg: ['|a|=' + brTex(amp), 'p=\\frac{2\\pi}{' + brTex(b) + '}=' + piTex(per), 'y=' + d] });
      },
      function (st) {                          /* Periode und b */
        var rueck = muenze(), b = aus([Br(2, 1), Br(3, 1), Br(4, 1), Br(1, 2), Br(1, 4), Br(2, 3)]), per = Br(2 * b.d, b.n);
        if (!rueck) return aufgabe(st, { text: 'Bestimme die Periode von ' + m('f(x)=\\sin(' + (b.d === 1 ? b.n : brTex(b)) + 'x)') + '.',
          schritte: [S('Formel wählen', 'Wie hängen Periode und ' + m('b') + ' zusammen?', wahl({ optionen: [{ tex: 'p=\\frac{2\\pi}{b}' }, { tex: 'p=2\\pi\\cdot b' }, { tex: 'p=\\frac{b}{2\\pi}' }] }))],
          ziel: piWert({ titel: 'Periode berechnen', frage: 'Setze ' + m('b=' + brTex(b)) + ' ein und vereinfache.', praefix: 'p=', loesung: per, form: ['gekuerzt', 'vereinfacht'] }),
          tipps: ['Es gilt ' + m('p=\\frac{2\\pi}{b}') + '.', 'Teilen durch ' + m(brTex(b)) + ' ist dasselbe wie Multiplizieren mit dem Kehrwert.'],
          weg: [b.d === 1 ? 'p=\\frac{2\\pi}{' + b.n + '}' + (b.n % 2 ? '' : '=' + piTex(per)) : 'p=\\frac{2\\pi}{' + brTex(b) + '}=2\\pi\\cdot ' + brTex(Br(b.d, b.n)) + '=' + piTex(per)] });
        return aufgabe(st, { text: 'Eine Funktion ' + m('f(x)=\\sin(bx)') + ' mit ' + m('b>0') + ' soll die Periode ' + m('p=' + piTex(per)) + ' haben. Bestimme ' + m('b') + '.',
          schritte: [S('Formel umstellen', 'Stelle ' + m('p=\\frac{2\\pi}{b}') + ' nach ' + m('b') + ' um.', wahl({ optionen: [{ tex: 'b=\\frac{2\\pi}{p}' }, { tex: 'b=2\\pi\\cdot p' }, { tex: 'b=\\frac{p}{2\\pi}' }] }))],
          ziel: bruchWert({ titel: 'b berechnen', frage: 'Setze die Periode ein und kürze ' + m('\\pi') + '.', praefix: 'b=', loesung: b }),
          tipps: ['Aus ' + m('p=\\frac{2\\pi}{b}') + ' folgt ' + m('b=\\frac{2\\pi}{p}') + '.', 'Rechne ' + m('\\frac{2\\pi}{' + piTex(per) + '}') + '. Das ' + m('\\pi') + ' kürzt sich weg.'],
          weg: ['b=\\frac{2\\pi}{' + piTex(per) + '}=' + brTex(b)] });
      },
      function (st) {                          /* Parameter am Graphen ablesen */
        var a = aus([1, 2, 3, -1, -2]), b = aus([Br(1, 1), Br(2, 1), Br(1, 2)]), d = ganz(-1, 1), amp = Math.abs(a);
        if (amp + Math.abs(d) > 3) d = 0;
        var per = Br(2 * b.d, b.n), f = sinF(a, b, 0, d), xmax = b.n === 1 && b.d === 2 ? 9 : 5;
        return aufgabe(st, { text: 'Der Graph gehört zu ' + m('f(x)=a\\cdot\\sin(bx)+d') + '. Lies die Amplitude, die Mittellinie und die Periode ab.',
          bild: sinBild([f], { x: [-1, xmax], y: [-4, 4], einheit: xmax > 6 ? 30 : 40, titel: 'Graph einer Sinusfunktion' }),
          schritte: [S('Größten Wert ablesen', 'Wie hoch liegen die Hochpunkte?', wert({ praefix: 'y_{\\max}=', loesung: d + amp })),
                     S('Kleinsten Wert ablesen', 'Wie tief liegen die Tiefpunkte?', wert({ praefix: 'y_{\\min}=', loesung: d - amp }))],
          ziel: [wert({ titel: 'Amplitude', frage: 'Die Amplitude ist der halbe Abstand zwischen größtem und kleinstem Wert.', praefix: '|a|=', loesung: amp }),
                 wert({ titel: 'Mittellinie', frage: 'Die Mittellinie liegt genau in der Mitte zwischen größtem und kleinstem Wert.', praefix: 'y=', loesung: d }),
                 piWert({ titel: 'Periode', frage: 'Nach welcher Länge wiederholt sich der Graph?', praefix: 'p=', loesung: per })],
          tipps: ['Amplitude: ' + m('\\frac{y_{\\max}-y_{\\min}}{2}') + '. Mittellinie: ' + m('y=\\frac{y_{\\max}+y_{\\min}}{2}') + '.', 'Für die Periode miss den Abstand zwischen zwei benachbarten Hochpunkten. Eine Gitterlinie ist ' + m('\\frac{\\pi}{2}') + '.'],
          weg: ['y_{\\max}=' + (d + amp) + ',\\quad y_{\\min}=' + (d - amp), '|a|=' + amp + ',\\quad y=' + d, 'p=' + piTex(per)] });
      },
      function (st) {                          /* Term zum Graphen wählen */
        var a = aus([2, 3, -2]), b = aus([Br(2, 1), Br(1, 2)]), d = aus([-1, 0, 1]);
        if (Math.abs(a) + Math.abs(d) > 3) d = 0;
        var kehr = Br(b.d, b.n), xmax = b.n === 1 ? 9 : 5;
        var V = [[a, b, d], [-a, b, d], [a, kehr, d], [a, b, d === 0 ? 1 : -d]];
        return aufgabe(st, { text: 'Welcher Funktionsterm gehört zum Graphen?',
          bild: sinBild([sinF(a, b, 0, d)], { x: [-1, xmax], y: [-4, 4], einheit: xmax > 6 ? 30 : 40, titel: 'Graph einer Sinusfunktion' }),
          schritte: [S('Mittellinie erkennen', 'Um welche waagerechte Gerade schwingt der Graph?', wahl({ optionen: [{ tex: 'y=' + d }, { tex: 'y=' + (d + 1) }, { tex: 'y=' + (d - 1) }] })),
                     S('Verlauf am Anfang', 'Geht der Graph bei ' + m('x=0') + ' von der Mittellinie aus nach oben oder nach unten?', wahl({ festeReihenfolge: true, optionen: [{ html: 'nach oben, also a > 0', ok: a > 0 }, { html: 'nach unten, also a < 0', ok: a < 0 }] }))],
          ziel: mitTitel(wahl({ optionen: V.map(function (p, i) { return { tex: 'f(x)=' + sinTex(p[0], p[1], 0, p[2]), _f: sinF(p[0], p[1], 0, p[2]) }; }) }), 'Term wählen', 'Welcher Term passt auch zur Periode?'),
          tipps: ['Lies Mittellinie und Amplitude ab. Achte darauf, ob der Graph bei ' + m('x=0') + ' nach oben oder unten startet.', 'Miss die Periode und berechne ' + m('b=\\frac{2\\pi}{p}') + '.'],
          weg: ['f(x)=' + sinTex(a, b, 0, d), { text: 'Amplitude ' + Math.abs(a) + ', Periode ' + piText(Br(2 * b.d, b.n)) + ', Mittellinie y = ' + dezText(d) + '.' }] });
      },
      function (st) {                          /* Sachzusammenhang */
        var K = aus(SACHE), a = aus(K.a), k = aus(K.k), d = a + ganz(K.d[0], K.d[1]);
        return aufgabe(st, { text: K.satz(a, k, d) + ' ' + K.max + ' ' + K.perFrage,
          schritte: [S('Amplitude ablesen', 'Wie groß ist die Amplitude?', wert({ praefix: '|a|=', loesung: a })),
                     S('Mittellinie ablesen', 'Um welchen Wert schwankt die Größe?', wert({ praefix: 'd=', loesung: d })),
                     S('Parameter b ablesen', 'Welcher Faktor steht vor dem ' + m('t') + '?', piWert({ praefix: 'b=', loesung: Br(1, k), form: ['gekuerzt'] }))],
          ziel: [wert({ titel: 'Größter Wert', frage: K.max, praefix: K.n + '_{\\max}=', einheit: K.einh, loesung: d + a }),
                 wert({ titel: 'Periode', frage: K.perFrage + ' Rechne ' + m('p=\\frac{2\\pi}{b}') + '.', praefix: 'p=', einheit: K.perEinh, loesung: 2 * k })],
          tipps: ['Der größte Wert ist Mittellinie plus Amplitude: ' + m('d+|a|') + '.', 'Periode: ' + m('p=\\frac{2\\pi}{b}=\\frac{2\\pi}{\\pi/' + k + '}=2\\cdot ' + k) + '.'],
          weg: ['d+|a|=' + d + '+' + a + '=' + (d + a) + '\\,\\text{' + K.einh + '}', 'p=\\frac{2\\pi}{\\frac{\\pi}{' + k + '}}=' + 2 * k] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
