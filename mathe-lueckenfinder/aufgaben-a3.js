/* Aufgaben – EF, Bereich „Änderungsrate und Ableitung“: A3.1 bis A3.7
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe). */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, Br = H.Br, brTex = H.brTex,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, hoch = H.hoch, summe = H.summe, poly = H.poly, linTex = H.linTex, m = H.m,
      punkt = H.punkt, term = H.term, zahl = H.zahl, gerundet = H.gerundet, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik;
  function klammer(t) { return '\\left(' + t + '\\right)'; }
  function intervall(u, v) { return '\\left[' + dez(u, 4) + '\\,;\\,' + dez(v, 4) + '\\right]'; }
  function ganzzahl(o) { o.bausteine = o.bausteine || []; return zahl(o); }
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  var GRAD = '^{\\circ}', F4 = { x: [-4, 4], y: [-4, 4] };

  /* ================= A3.1 Mittlere Änderungsrate ================= */
  var KONTEXTE = [
    { satz: function (t1, q1, t2, q2) { return 'Ein Auto fährt an. Nach ' + t1 + ' Sekunden hat es ' + q1 + ' m zurückgelegt, nach ' + t2 + ' Sekunden sind es ' + q2 + ' m.'; },
      frage: 'Berechne die Durchschnittsgeschwindigkeit in diesem Zeitraum.', rate: 'm/s', eg: 'm', et: 's', vorz: 1, t1: [2, 6], dt: [2, 4, 5], q1: [5, 30],
      deute: function (t1, t2, r) { return ['Zwischen Sekunde ' + t1 + ' und Sekunde ' + t2 + ' legt das Auto im Durchschnitt ' + r + ' m pro Sekunde zurück.',
        'Nach ' + t2 + ' Sekunden hat das Auto ' + r + ' m zurückgelegt.', 'Das Auto fährt zu jedem Zeitpunkt genau ' + r + ' m/s.', 'Das Auto braucht für einen Meter im Durchschnitt ' + r + ' Sekunden.']; },
      was: 'der zurückgelegten Strecke' },
    { satz: function (t1, q1, t2, q2) { return 'Ein Becken wird gefüllt. Nach ' + t1 + ' Minuten steht das Wasser ' + q1 + ' cm hoch, nach ' + t2 + ' Minuten ' + q2 + ' cm.'; },
      frage: 'Berechne, wie schnell der Wasserstand in diesem Zeitraum im Durchschnitt steigt.', rate: 'cm pro Minute', eg: 'cm', et: 'min', vorz: 1, t1: [2, 10], dt: [2, 4, 5, 10], q1: [10, 40],
      deute: function (t1, t2, r) { return ['Zwischen Minute ' + t1 + ' und Minute ' + t2 + ' steigt der Wasserstand im Durchschnitt um ' + r + ' cm pro Minute.',
        'Nach ' + t2 + ' Minuten steht das Wasser ' + r + ' cm hoch.', 'Der Wasserstand steigt in jeder einzelnen Minute um genau ' + r + ' cm.', 'Der Wasserstand steigt in diesem Zeitraum insgesamt um ' + r + ' cm.']; },
      was: 'des Wasserstands' },
    { satz: function (t1, q1, t2, q2) { return 'Um ' + t1 + ' Uhr werden ' + q1 + ' °C gemessen, um ' + t2 + ' Uhr ' + q2 + ' °C.'; },
      frage: 'Berechne die mittlere Änderungsrate der Temperatur in diesem Zeitraum.', rate: '°C pro Stunde', eg: '°C', et: 'h', vorz: 0, t1: [6, 12], dt: [2, 4, 5], q1: [8, 20],
      deute: function (t1, t2, r, neg) { var w = neg ? 'sinkt' : 'steigt', g = neg ? 'steigt' : 'sinkt'; return ['Zwischen ' + t1 + ' Uhr und ' + t2 + ' Uhr ' + w + ' die Temperatur im Durchschnitt um ' + r + ' °C pro Stunde.',
        'Um ' + t2 + ' Uhr beträgt die Temperatur ' + r + ' °C.', 'Die Temperatur ' + w + ' in diesem Zeitraum insgesamt um ' + r + ' °C.', 'Zwischen ' + t1 + ' Uhr und ' + t2 + ' Uhr ' + g + ' die Temperatur im Durchschnitt um ' + r + ' °C pro Stunde.']; },
      was: 'der Temperatur' },
    { satz: function (t1, q1, t2, q2) { return 'Eine Sonnenblume ist nach ' + t1 + ' Wochen ' + q1 + ' cm hoch, nach ' + t2 + ' Wochen ' + q2 + ' cm.'; },
      frage: 'Berechne, wie schnell die Pflanze in diesem Zeitraum im Durchschnitt wächst.', rate: 'cm pro Woche', eg: 'cm', et: 'Wochen', vorz: 1, t1: [1, 5], dt: [2, 4, 5], q1: [6, 30] },
    { satz: function (t1, q1, t2, q2) { return 'Ein Akku zeigt nach ' + t1 + ' Minuten Nutzung ' + q1 + ' %, nach ' + t2 + ' Minuten ' + q2 + ' %.'; },
      frage: 'Berechne die mittlere Änderungsrate des Akkustands in diesem Zeitraum.', rate: '% pro Minute', eg: '%', et: 'min', vorz: -1, t1: [5, 20], dt: [4, 5, 10], q1: [70, 100] }
  ];
  function kontextWerte(K) {
    var t1 = ganz(K.t1[0], K.t1[1]), dt = aus(K.dt), q1 = ganz(K.q1[0], K.q1[1]), betrag = dt % 2 ? ganz(1, 4) : ganz(1, 8) / 2, r = (K.vorz || aus([-1, 1])) * betrag;
    return { t1: t1, t2: t1 + dt, dt: dt, q1: q1, q2: q1 + r * dt, r: r, betrag: betrag };
  }
  A.thema('A3.1', {
    kurz: 'Die mittlere Änderungsrate gibt an, wie stark sich eine Größe in einem Intervall im Durchschnitt ändert. Du berechnest sie als Quotient ' + m('\\frac{f(b)-f(a)}{b-a}') + '. Am Graphen ist das die Steigung der Sekante durch die beiden Punkte.' + ' Die <b>Sekante</b> durch zwei Punkte des Graphen hat diese Steigung, ihre Gleichung ist ' + m('s(x)=mx+b') + '.',
    beispiel: { aufgabe: 'Berechne die mittlere Änderungsrate von ' + m('f(x)=x^2') + ' im Intervall ' + m('[1\\,;\\,3]') + '.', loesung: m('\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4') },
    arten: [
      function (st) {                          /* aus dem Funktionsterm */
        var u, v, fu, fv, geg;
        if (muenze(0.7)) {
          var a = aus([-3, -2, -1, 1, 2, 3]), b = ganz(-4, 4), c = ganz(-5, 5);
          u = ganz(-3, 2); v = u + ganz(1, 3); fu = a * u * u + b * u + c; fv = a * v * v + b * v + c; geg = poly([a, b, c]);
        } else {
          var p = aus([-1, 1, 2]), q = ganz(-3, 3);
          u = ganz(-2, 1); v = u + ganz(1, 2); fu = p * u * u * u + q; fv = p * v * v * v + q; geg = poly([p, 0, 0, q]);
        }
        var mw = (fv - fu) / (v - u);
        return aufgabe(st, { text: 'Berechne die mittlere Änderungsrate von ' + m('f') + ' im Intervall ' + m(intervall(u, v)) + '.', gegeben: 'f(x)=' + geg,
          schritte: [
            S('Funktionswert am linken Rand berechnen', 'Setze ' + m(String(u)) + ' in den Funktionsterm ein.', ganzzahl({ praefix: 'f(' + u + ')=', loesung: String(fu) })),
            S('Funktionswert am rechten Rand berechnen', 'Setze ' + m(String(v)) + ' in den Funktionsterm ein.', ganzzahl({ praefix: 'f(' + v + ')=', loesung: String(fv) })),
            S('Unterschied der Funktionswerte berechnen', 'Rechne rechter Wert minus linker Wert.', ganzzahl({ praefix: fv + '-' + kl(fu) + '=', loesung: String(fv - fu) })),
            S('Intervallbreite berechnen', 'Rechne rechte Grenze minus linke Grenze.', ganzzahl({ praefix: v + '-' + kl(u) + '=', loesung: String(v - u) }))
          ],
          ziel: zahl({ titel: 'Unterschied durch Intervallbreite teilen', frage: 'Teile den Unterschied der Funktionswerte durch die Intervallbreite.', praefix: 'm=', loesung: String(mw) }),
          tipps: ['Berechne zuerst die beiden Funktionswerte ' + m('f(' + u + ')') + ' und ' + m('f(' + v + ')') + '.', 'Teile den Unterschied der Funktionswerte durch die Intervallbreite: ' + m('m=\\frac{f(' + v + ')-f(' + u + ')}{' + v + '-' + kl(u) + '}') + '.'],
          weg: ['f(' + u + ')=' + fu + ',\\quad f(' + v + ')=' + fv, 'm=\\frac{' + fv + '-' + kl(fu) + '}{' + v + '-' + kl(u) + '}=\\frac{' + (fv - fu) + '}{' + (v - u) + '}', 'm=' + mw] });
      },
      function (st) {                          /* im Sachzusammenhang rechnen */
        var K = aus(KONTEXTE), w = kontextWerte(K);
        return aufgabe(st, { text: K.satz(w.t1, dezText(w.q1), w.t2, dezText(w.q2)) + ' ' + K.frage,
          schritte: [
            S('Änderung der Größe berechnen', 'Rechne späterer Wert minus früherer Wert.', zahl({ praefix: dez(w.q2, 2) + '-' + dez(w.q1, 2) + '=', einheit: K.eg, loesung: dez(w.r * w.dt, 2), form: ['ausgerechnet'], bausteine: [] })),
            S('Vergangene Zeit berechnen', 'Wie viel Zeit liegt zwischen den beiden Messungen?', ganzzahl({ praefix: w.t2 + '-' + w.t1 + '=', einheit: K.et, loesung: String(w.dt) }))
          ],
          ziel: zahl({ titel: 'Änderung durch Zeit teilen', frage: 'Teile die Änderung der Größe durch die vergangene Zeit.', praefix: '', einheit: K.rate, loesung: dez(w.r, 2), form: ['ausgerechnet'] }),
          tipps: ['Rechne „Änderung der Größe geteilt durch vergangene Zeit“.', 'Änderung: ' + m(dez(w.q2, 2) + '-' + dez(w.q1, 2)) + '. Vergangene Zeit: ' + m(w.t2 + '-' + w.t1) + '.'],
          weg: ['\\frac{' + dez(w.q2, 2) + '-' + dez(w.q1, 2) + '}{' + w.t2 + '-' + w.t1 + '}=\\frac{' + dez(w.r * w.dt, 2) + '}{' + w.dt + '}', '=' + dez(w.r, 2), { text: 'Die mittlere Änderungsrate beträgt ' + dezText(w.r) + ' ' + K.rate + '.' }] });
      },
      function (st) {                          /* im Sachzusammenhang deuten */
        var K = aus(KONTEXTE.slice(0, 3)), w = kontextWerte(K), d = K.deute(w.t1, w.t2, dezText(w.betrag), w.r < 0);
        return aufgabe(st, { text: K.satz(w.t1, dezText(w.q1), w.t2, dezText(w.q2)) + ' Die mittlere Änderungsrate ' + K.was + ' beträgt in diesem Zeitraum ' + dezText(w.r) + ' ' + K.rate + '. Was bedeutet das?',
          schritte: [
            S('Art der Aussage klären', 'Was beschreibt eine mittlere Änderungsrate grundsätzlich?', wahl({ optionen: [{ html: 'Einen Durchschnitt über den ganzen Zeitraum.' }, { html: 'Den Wert der Größe zu einem Zeitpunkt.' }, { html: 'Die gesamte Änderung im Zeitraum.' }] })),
            S('Einheit lesen', 'Die Einheit ist „' + K.rate + '“. Worauf bezieht sich die Zahl also?', wahl({ optionen: [{ html: 'Auf eine Zeiteinheit: so viel ändert sich die Größe pro Zeiteinheit.' }, { html: 'Auf den ganzen Zeitraum: so viel ändert sich die Größe insgesamt.' }] }))
          ],
          ziel: mitTitel(wahl({ optionen: d.map(function (x) { return { html: x }; }) }), 'Passende Deutung wählen', 'Welche Aussage passt dazu?'),
          tipps: ['Eine mittlere Änderungsrate beschreibt einen Durchschnitt über den ganzen Zeitraum.', 'Sie sagt nichts über einen einzelnen Zeitpunkt und ist auch keine Gesamtänderung.'],
          weg: [{ text: d[0] }] });
      },
      function (st) {                          /* Sekante am Graphen */
        var a = aus([1, -1]), d = ganz(-1, 1), e = a > 0 ? ganz(-4, 0) : ganz(0, 4), o;
        do { o = H.mische([-2, -1, 0, 1, 2]).slice(0, 2).sort(function (x, y) { return x - y; }); } while (o[0] + o[1] === 0);
        var u = d + o[0], v = d + o[1], f = function (x) { return a * (x - d) * (x - d) + e; }, fu = f(u), fv = f(v), mw = (fv - fu) / (v - u);
        var bild = Grafik.plot({ x: [-5, 5], y: [-5, 5], kurven: [{ f: f }], strecken: [{ x1: -6, y1: fu + mw * (-6 - u), x2: 6, y2: fu + mw * (6 - u), kl: 's2' }],
          punkte: [{ x: u, y: fu, name: 'P', wo: 'l' }, { x: v, y: fv, name: 'Q' }], titel: 'Graph von f mit Sekante durch P und Q' });
        return aufgabe(st, { text: 'Bestimme die Steigung der Sekante durch die Punkte ' + m('P') + ' und ' + m('Q') + '. Das ist die mittlere Änderungsrate von ' + m('f') + ' zwischen den beiden Stellen.', bild: bild,
          schritte: [
            S('Höhenunterschied ablesen', 'Um wie viel liegt ' + m('Q') + ' höher als ' + m('P') + '? (tiefer: negativ)', ganzzahl({ praefix: 'y_Q-y_P=', loesung: String(fv - fu) })),
            S('Schritte nach rechts ablesen', 'Wie viele Kästchen liegt ' + m('Q') + ' weiter rechts als ' + m('P') + '?', ganzzahl({ praefix: 'x_Q-x_P=', loesung: String(v - u) }))
          ],
          ziel: zahl({ titel: 'Höhenunterschied durch Schritte nach rechts teilen', frage: 'Teile den Höhenunterschied durch die Schritte nach rechts.', praefix: 'm=', loesung: String(mw) }),
          tipps: ['Lies die Koordinaten von ' + m('P') + ' und ' + m('Q') + ' am Gitter ab.', 'Rechne ' + m('m=\\frac{y_Q-y_P}{x_Q-x_P}') + '.'],
          weg: [punkt('P', u, fu) + ',\\quad ' + punkt('Q', v, fv), 'm=\\frac{' + fv + '-' + kl(fu) + '}{' + v + '-' + kl(u) + '}=\\frac{' + (fv - fu) + '}{' + (v - u) + '}', 'm=' + mw] });
      },
      function (st) {                          /* Weg-Zeit-Diagramm lesen */
        var d1, v1, h1, d3, v3, h2, t2, t3;
        do { d1 = aus([2, 3]); v1 = aus([2, 3, 4]); h1 = d1 * v1; t2 = d1 + aus([1, 2]); d3 = aus([1, 2, 3]); v3 = aus([-4, -3, -2, -1, 1, 2, 3]); t3 = t2 + d3; h2 = h1 + v3 * d3; } while (h1 > 8 || h2 < 0 || h2 > 9 || t3 > 8);
        var f = function (x) { return x < 0 || x > t3 ? NaN : x <= d1 ? v1 * x : x <= t2 ? h1 : h1 + v3 * (x - t2); };
        var w = aus([[0, d1], [t2, t3], [t2, t3], [d1, t2]]), u = w[0], v = w[1], fu = Math.round(f(u)), fv = Math.round(f(v)), r = (fv - fu) / (v - u);
        var was = ['Sie entfernt sich vom Startort.', 'Sie macht eine Pause.', 'Sie geht zurück in Richtung Startort.'], k = r > 0 ? 0 : r < 0 ? 2 : 1;
        var bild = Grafik.plot({ x: [0, 9], y: [0, 9], einheit: 30, kurven: [{ f: f }], punkte: [{ x: d1, y: h1 }, { x: t2, y: h1 }, { x: t3, y: h2 }], titel: 'Weg-Zeit-Diagramm einer Wanderung' });
        return aufgabe(st, { text: 'Das Diagramm zeigt eine Wanderung. Waagerecht steht die Zeit in Stunden, senkrecht die Entfernung vom Startort in Kilometern. Bestimme die mittlere Änderungsrate der Entfernung zwischen Stunde ' + u + ' und Stunde ' + v + '.', bild: bild,
          schritte: [
            S('Abschnitt beschreiben', 'Was macht die Wanderin in diesem Abschnitt?', wahl({ optionen: [was[k]].concat(was.filter(function (x, i) { return i !== k; })).map(function (x) { return { html: x }; }) })),
            S('Änderung der Entfernung ablesen', 'Rechne spätere Entfernung minus frühere Entfernung.', ganzzahl({ praefix: fv + '-' + fu + '=', einheit: 'km', loesung: String(fv - fu) })),
            S('Vergangene Zeit ablesen', 'Wie viele Stunden dauert der Abschnitt?', ganzzahl({ praefix: v + '-' + u + '=', einheit: 'h', loesung: String(v - u) }))
          ],
          ziel: ganzzahl({ titel: 'Änderung durch Zeit teilen', frage: 'Teile die Änderung der Entfernung durch die vergangene Zeit.', praefix: '', einheit: 'km pro Stunde', loesung: String(r) }),
          tipps: ['Steigt der Graph, wird die Entfernung größer. Ist er waagerecht, ändert sie sich nicht. Fällt er, wird sie kleiner und die Änderungsrate ist negativ.', 'Lies die Entfernungen bei Stunde ' + u + ' und Stunde ' + v + ' ab: ' + fu + ' km und ' + fv + ' km.'],
          weg: ['\\frac{' + fv + '-' + fu + '}{' + v + '-' + u + '}=\\frac{' + (fv - fu) + '}{' + (v - u) + '}=' + r, { text: was[k] + (r ? ' Ihre Geschwindigkeit beträgt im Durchschnitt ' + Math.abs(r) + ' km pro Stunde.' : ' Die Entfernung ändert sich nicht.') }] });
      },
      function (st) {                          /* Gleichung der Sekante */
        var a = aus([-2, -1, 1, 2]), b = ganz(-4, 4), c = ganz(-5, 5), x1 = ganz(-3, 1), x2 = x1 + aus([1, 2, 3]);
        var f = function (x) { return a * x * x + b * x + c; }, y1 = f(x1), y2 = f(x2), ms = (y2 - y1) / (x2 - x1), n = y1 - ms * x1;
        return aufgabe(st, { text: 'Bestimme die Gleichung der Sekante durch die Punkte des Graphen von ' + m('f') + ' an den Stellen ' + m('x_1=' + x1) + ' und ' + m('x_2=' + x2) + '.', gegeben: 'f(x)=' + poly([a, b, c]),
          schritte: [S('Ersten Punkt berechnen', 'Berechne ' + m('f(' + x1 + ')') + '.', ganzzahl({ praefix: 'f(' + x1 + ')=', loesung: String(y1) })),
                     S('Zweiten Punkt berechnen', 'Berechne ' + m('f(' + x2 + ')') + '.', ganzzahl({ praefix: 'f(' + x2 + ')=', loesung: String(y2) })),
                     S('Steigung der Sekante', 'Berechne den Differenzenquotienten ' + m('m=\\frac{f(x_2)-f(x_1)}{x_2-x_1}') + '.', ganzzahl({ praefix: 'm=', loesung: String(ms) })),
                     S('y-Achsenabschnitt', 'Setze einen der Punkte und ' + m('m') + ' in ' + m('y=mx+b') + ' ein und löse nach ' + m('b') + ' auf.', ganzzahl({ praefix: 'b=', loesung: String(n) }))],
          ziel: term({ titel: 'Sekantengleichung aufschreiben', frage: 'Setze ' + m('m') + ' und ' + m('b') + ' in ' + m('s(x)=mx+b') + ' ein.', praefix: 's(x)=', loesung: poly([ms, n]) }),
          tipps: ['Die Sekante geht durch ' + m('P(' + x1 + '\\,|\\,f(' + x1 + '))') + ' und ' + m('Q(' + x2 + '\\,|\\,f(' + x2 + '))') + '. Ihre Steigung ist die mittlere Änderungsrate.', m('m=\\frac{' + y2 + '-' + kl(y1) + '}{' + x2 + '-' + kl(x1) + '}=' + ms) + '. Dann ' + m(y1 + '=' + ms + '\\cdot ' + kl(x1) + '+b') + '.'],
          weg: ['f(' + x1 + ')=' + y1 + ',\\quad f(' + x2 + ')=' + y2, 'm=\\frac{' + y2 + '-' + kl(y1) + '}{' + x2 + '-' + kl(x1) + '}=' + ms, 'b=' + y1 + '-' + kl(ms) + '\\cdot ' + kl(x1) + '=' + n, 's(x)=' + poly([ms, n])] });
      }
    ]
  });

  /* ================= A3.2 Lokale Änderungsrate (h-Methode) =================
     Gefragt ist immer der vereinfachte Differenzenquotient als Term mit h, nie nur der Zahlenwert. */
  var HT = ['h', 'hoch2', 'hoch', 'bruch'];
  function hTerm(o) { o.variablen = o.variablen || ['h']; o.variable = o.variable || 'h'; o.bausteine = o.bausteine || HT; return term(o); }
  var DEUTUNGEN = [
    function () { var k = ganz(2, 9), v; do { v = ganz(3, 12); } while (v === k); return { frage: 'Die Funktion ' + m('s') + ' gibt an, wie viele Meter ein Radfahrer nach ' + m('t') + ' Sekunden zurückgelegt hat. Was bedeutet ' + m("s'(" + k + ')=' + v) + '?', einheit: 'm pro Sekunde',
      o: ['Nach ' + k + ' Sekunden fährt er in diesem Moment mit ' + v + ' m/s.', 'Nach ' + k + ' Sekunden hat er ' + v + ' m zurückgelegt.', 'In den ersten ' + k + ' Sekunden fährt er im Durchschnitt ' + v + ' m/s.', 'Nach ' + v + ' Sekunden hat er ' + k + ' m zurückgelegt.'] }; },
    function () { var k = ganz(2, 9), v; do { v = ganz(2, 8); } while (v === k); return { frage: 'Die Funktion ' + m('h') + ' gibt den Wasserstand eines Beckens in cm nach ' + m('t') + ' Minuten an. Was bedeutet ' + m("h'(" + k + ')=' + v) + '?', einheit: 'cm pro Minute',
      o: ['Nach ' + k + ' Minuten steigt der Wasserstand in diesem Moment mit ' + v + ' cm pro Minute.', 'Nach ' + k + ' Minuten steht das Wasser ' + v + ' cm hoch.', 'In den ersten ' + k + ' Minuten ist der Wasserstand insgesamt um ' + v + ' cm gestiegen.', 'In den ersten ' + k + ' Minuten steigt das Wasser im Durchschnitt um ' + v + ' cm pro Minute.'] }; },
    function () { var k = ganz(2, 9), v; do { v = ganz(1, 5); } while (v === k); return { frage: 'Die Funktion ' + m('T') + ' gibt die Temperatur in °C nach ' + m('t') + ' Stunden an. Was bedeutet ' + m("T'(" + k + ')=-' + v) + '?', einheit: '°C pro Stunde',
      o: ['Nach ' + k + ' Stunden sinkt die Temperatur in diesem Moment um ' + v + ' °C pro Stunde.', 'Nach ' + k + ' Stunden beträgt die Temperatur −' + v + ' °C.', 'Nach ' + k + ' Stunden steigt die Temperatur in diesem Moment um ' + v + ' °C pro Stunde.', 'In den ersten ' + k + ' Stunden ist die Temperatur insgesamt um ' + v + ' °C gesunken.'] }; }
  ];
  /* Differenzenquotient von f(x) = a x² + b x + c an der Stelle x0 */
  function dqArt(st, a, b, c, x0) {
    var fx0 = a * x0 * x0 + b * x0 + c, lin = 2 * a * x0 + b, erg = summe([[lin, ''], [a, 'h']]);
    var fTex = poly([a, b, c]), eing = (a === 1 ? '' : a) + klammer(x0 + '+h') + '^2' + (b ? (b < 0 ? '-' : '+') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + klammer(x0 + '+h') : '') + (c ? vz(c) : '');
    var aus1 = summe([[fx0, ''], [lin, 'h'], [a, 'h^2']]), zaehler = summe([[lin, 'h'], [a, 'h^2']]), dq = '\\frac{f(' + x0 + '+h)-f(' + x0 + ')}{h}';
    return aufgabe(st, { text: 'Bestimme den Differenzenquotienten von ' + m('f') + ' an der Stelle ' + m('x_0=' + x0) + ' und vereinfache ihn so weit wie möglich. Dein Ergebnis ist ein Term mit ' + m('h') + '.', gegeben: 'f(x)=' + fTex,
      schritte: [
        S('f(x₀ + h) aufstellen und ausmultiplizieren', 'Setze ' + m(x0 + '+h') + ' für ' + m('x') + ' ein, löse die Klammern auf und fasse zusammen.', hTerm({ praefix: 'f(' + x0 + '+h)=' + eing + '=', loesung: aus1, form: ['ausmultipliziert', 'zusammengefasst'] })),
        S('f(x₀) berechnen', 'Setze ' + m(String(x0)) + ' in den Funktionsterm ein.', ganzzahl({ praefix: 'f(' + x0 + ')=', loesung: String(fx0) })),
        S('Zähler bilden', 'Ziehe ' + m('f(' + x0 + ')') + ' von ' + m('f(' + x0 + '+h)') + ' ab. Die Zahl ohne ' + m('h') + ' fällt weg.', hTerm({ praefix: 'f(' + x0 + '+h)-f(' + x0 + ')=', loesung: zaehler, form: ['ausmultipliziert', 'zusammengefasst'] })),
        S('h ausklammern', 'In beiden Summanden steckt ein ' + m('h') + '. Klammere es aus.', hTerm({ praefix: zaehler + '=', loesung: 'h' + klammer(erg), form: ['produkt'] }))
      ],
      ziel: hTerm({ titel: 'Durch h teilen und kürzen', frage: 'Teile den Zähler durch ' + m('h') + ' und kürze. Was bleibt übrig?', praefix: dq + '=', loesung: erg, form: ['vereinfacht'], spielraum: 2,
        roh: '\\frac{' + eing + '-' + kl(fx0) + '}{h}' }),
      tipps: ['Stelle den Differenzenquotienten auf: ' + m(dq) + '. Löse im Zähler zuerst die Klammer ' + m(klammer(x0 + '+h') + '^2=' + x0 * x0 + (x0 < 0 ? '-' : '+') + Math.abs(2 * x0) + 'h+h^2') + ' auf.',
              'Im Zähler fällt die Zahl ohne ' + m('h') + ' weg. Danach kannst du ' + m('h') + ' ausklammern und kürzen.'],
      weg: ['f(' + x0 + '+h)=' + eing + '=' + aus1, 'f(' + x0 + '+h)-f(' + x0 + ')=' + zaehler + '=h' + klammer(erg), dq + '=' + erg] });
  }
  A.thema('A3.2', {
    kurz: 'Die lokale Änderungsrate beschreibt die Änderung in einem einzigen Moment. Man erhält sie mit der h-Methode: Man stellt den Differenzenquotienten ' + m('\\frac{f(x_0+h)-f(x_0)}{h}') + ' auf, vereinfacht ihn zu einem Term mit ' + m('h') + ' und lässt dann ' + m('h') + ' gegen 0 gehen. Der Grenzwert heißt Ableitung ' + m("f'(x_0)") + '.',
    beispiel: { aufgabe: 'Vereinfache den Differenzenquotienten von ' + m('f(x)=x^2') + ' an der Stelle ' + m('x_0=3') + '.', loesung: m('\\frac{(3+h)^2-9}{h}=\\frac{6h+h^2}{h}=6+h') + '. Für ' + m('h\\to 0') + ' nähert sich der Term dem Wert 6.' },
    arten: [
      function (st) { return dqArt(st, ganz(1, 3), 0, muenze() ? 0 : ohneNull(-5, 5), ganz(1, 5)); },
      function (st) { var b, x0; do { b = ohneNull(-5, 5); x0 = ganz(1, 4); } while (2 * x0 + b === 0); return dqArt(st, 1, b, 0, x0); },
      function (st) {                          /* an einer beliebigen Stelle x */
        var a = ganz(1, 4), aT = a === 1 ? '' : String(a), erg = summe([[2 * a, 'x'], [a, 'h']]), aus1 = summe([[a, 'x^2'], [2 * a, 'xh'], [a, 'h^2']]), zaehler = summe([[2 * a, 'xh'], [a, 'h^2']]), dq = '\\frac{f(x+h)-f(x)}{h}';
        var o = { variablen: ['x', 'h'], variable: 'x', bausteine: ['x', 'h', 'hoch2', 'hoch', 'bruch'] };
        function xh(p) { p.variablen = o.variablen; p.variable = o.variable; p.bausteine = o.bausteine; return term(p); }
        return aufgabe(st, { text: 'Bestimme den Differenzenquotienten von ' + m('f') + ' an einer beliebigen Stelle ' + m('x') + ' und vereinfache ihn so weit wie möglich. Dein Ergebnis ist ein Term mit ' + m('x') + ' und ' + m('h') + '.', gegeben: 'f(x)=' + aT + 'x^2',
          schritte: [
            S('f(x + h) aufstellen und ausmultiplizieren', 'Setze ' + m('x+h') + ' für ' + m('x') + ' ein und löse die Klammer mit der binomischen Formel auf.', xh({ praefix: 'f(x+h)=' + aT + klammer('x+h') + '^2=', loesung: aus1, form: ['ausmultipliziert', 'zusammengefasst'] })),
            S('Zähler bilden', 'Ziehe ' + m('f(x)=' + aT + 'x^2') + ' ab. Der Teil mit ' + m('x^2') + ' fällt weg.', xh({ praefix: 'f(x+h)-f(x)=', loesung: zaehler, form: ['ausmultipliziert', 'zusammengefasst'] })),
            S('h ausklammern', 'In beiden Summanden steckt ein ' + m('h') + '. Klammere es aus.', xh({ praefix: zaehler + '=', loesung: 'h' + klammer(erg), form: ['produkt'] }))
          ],
          ziel: xh({ titel: 'Durch h teilen und kürzen', frage: 'Teile den Zähler durch ' + m('h') + ' und kürze. Was bleibt übrig?', praefix: dq + '=', loesung: erg, form: ['vereinfacht'], spielraum: 2, roh: '\\frac{' + aT + klammer('x+h') + '^2-' + aT + 'x^2}{h}' }),
          tipps: ['Stelle den Differenzenquotienten auf: ' + m(dq) + '. Löse im Zähler zuerst ' + m(klammer('x+h') + '^2=x^2+2xh+h^2') + ' auf.', 'Im Zähler fällt der Teil mit ' + m('x^2') + ' weg. Danach kannst du ' + m('h') + ' ausklammern und kürzen.'],
          weg: ['f(x+h)=' + aus1, 'f(x+h)-f(x)=' + zaehler + '=h' + klammer(erg), dq + '=' + erg] });
      },
      function (st) {                          /* Ableitung im Sachzusammenhang deuten */
        var d = aus(DEUTUNGEN)();
        return aufgabe(st, { text: d.frage,
          schritte: [
            S('Art der Aussage klären', 'Was beschreibt die Ableitung an einer Stelle grundsätzlich?', wahl({ optionen: [{ html: 'Die Änderung in genau diesem Moment.' }, { html: 'Den Durchschnitt über den ganzen Zeitraum.' }, { html: 'Den Wert der Größe zu diesem Zeitpunkt.' }] })),
            S('Einheit bestimmen', 'In welcher Einheit wird die Ableitung hier gemessen?', wahl({ optionen: [{ html: d.einheit }, { html: d.einheit.split(' pro ')[0] }, { html: d.einheit.split(' pro ')[1] + ' pro ' + d.einheit.split(' pro ')[0] }] }))
          ],
          ziel: mitTitel(wahl({ optionen: d.o.map(function (x) { return { html: x }; }) }), 'Passende Deutung wählen', 'Welche Aussage passt dazu?'),
          tipps: ['Die Ableitung an einer Stelle beschreibt die Änderung in genau diesem Moment, nicht über einen Zeitraum.', 'Sie ist keine Gesamtmenge und kein Durchschnitt, sondern eine momentane Änderungsrate.'],
          weg: [{ text: d.o[0] }] });
      }
    ]
  });

  /* ================= A3.3 Graphisches Ableiten ================= */
  function kubisch() {
    var diff = aus([2, 3, 3, 4]), k = diff === 2 ? aus([-3, -2, 2, 3]) : diff === 3 ? aus([-1, -0.5, 0.5, 1]) : aus([-0.5, 0.5]);
    var x1 = ganz(-3, 3 - diff), x2 = x1 + diff;
    var F0 = function (x) { return k * (x * x * x / 3 - (x1 + x2) * x * x / 2 + x1 * x2 * x); }, c = -(F0(x1) + F0(x2)) / 2;
    return { art: 'kubisch', k: k, x1: x1, x2: x2, f: function (x) { return F0(x) + c; }, fs: function (x) { return k * (x - x1) * (x - x2); } };
  }
  function parabel() {
    var a = aus([-1, -0.5, 0.5, 1]), d = ganz(-2, 2), e = a > 0 ? ganz(-3, 0) : ganz(0, 3);
    return { art: 'parabel', a: a, d: d, e: e, f: function (x) { return a * (x - d) * (x - d) + e; }, fs: function (x) { return 2 * a * (x - d); } };
  }
  function kleinesBild(f, kl2) { return Grafik.plot({ x: F4.x, y: F4.y, kurven: [{ f: f, kl: kl2 }], klein: true }); }
  function verlauf(g) {
    if (g.art === 'parabel') return 'Der Scheitelpunkt von f liegt bei x = ' + dezText(g.d) + '. Dort ist die Steigung 0. Links davon ' + (g.a > 0 ? 'fällt' : 'steigt') + ' f, rechts davon ' + (g.a > 0 ? 'steigt' : 'fällt') + ' f.';
    return 'f hat waagerechte Tangenten bei x = ' + dezText(g.x1) + ' und x = ' + dezText(g.x2) + '. Dazwischen ' + (g.k > 0 ? 'fällt' : 'steigt') + ' f, außerhalb ' + (g.k > 0 ? 'steigt' : 'fällt') + ' f.';
  }
  function paar(a, b) { return 'x = ' + dezText(a) + ' und x = ' + dezText(b); }
  /* Schritte „Stellen finden“ und „Vorzeichen klären“ für beide Leserichtungen */
  function graphSchritte(g, vonF) {
    var s1, s2, steigtDort;
    if (g.art === 'parabel') {
      s1 = S(vonF ? 'Stelle mit waagerechter Tangente finden' : 'Nullstelle von f′ ablesen', vonF ? 'An welcher Stelle hat der Graph von ' + m('f') + ' eine waagerechte Tangente (Scheitelpunkt)?' : 'An welcher Stelle schneidet der Graph von ' + m("f'") + ' die x-Achse?', ganzzahl({ praefix: 'x=', loesung: String(g.d) }));
      steigtDort = g.a > 0;
      s2 = { titel: vonF ? 'Verlauf rechts davon ansehen' : 'Vorzeichen von f′ rechts davon ansehen', frage: vonF ? 'Wie verläuft ' + m('f') + ' rechts von dieser Stelle, und was heißt das für ' + m("f'") + '?' : 'Wo liegt der Graph von ' + m("f'") + ' rechts von dieser Stelle, und was heißt das für ' + m('f') + '?' };
    } else {
      var sv = g.x2 + 1 > 3 ? -1 : 1, mi = (g.x1 + g.x2) / 2;
      s1 = S(vonF ? 'Stellen mit waagerechter Tangente finden' : 'Nullstellen von f′ ablesen', vonF ? 'An welchen Stellen hat der Graph von ' + m('f') + ' eine waagerechte Tangente (Hoch- und Tiefpunkt)?' : 'An welchen Stellen schneidet der Graph von ' + m("f'") + ' die x-Achse?',
        wahl({ optionen: [{ html: paar(g.x1, g.x2) }, { html: paar(g.x1 + sv, g.x2 + sv) }, { html: 'nur x = ' + dezText(mi) }] }));
      steigtDort = g.k < 0;
      s2 = { titel: vonF ? 'Verlauf zwischen den beiden Stellen ansehen' : 'Vorzeichen von f′ zwischen den Nullstellen ansehen', frage: vonF ? 'Wie verläuft ' + m('f') + ' zwischen diesen beiden Stellen, und was heißt das für ' + m("f'") + '?' : 'Wo liegt der Graph von ' + m("f'") + ' zwischen den beiden Nullstellen, und was heißt das für ' + m('f') + '?' };
    }
    var w = wahl({ festeReihenfolge: true, optionen: vonF
      ? [{ html: 'f steigt dort, also ist f′ dort positiv.', ok: steigtDort }, { html: 'f fällt dort, also ist f′ dort negativ.', ok: !steigtDort }]
      : [{ html: 'f′ liegt dort oberhalb der x-Achse, also steigt f dort.', ok: steigtDort }, { html: 'f′ liegt dort unterhalb der x-Achse, also fällt f dort.', ok: !steigtDort }] });
    w.titel = s2.titel; w.frage = s2.frage;
    return [s1, w];
  }
  A.thema('A3.3', {
    kurz: 'Die Ableitungsfunktion ' + m("f'") + ' ordnet jeder Stelle die Steigung des Graphen von ' + m('f') + ' zu. Wo ' + m('f') + ' steigt, ist ' + m("f'") + ' positiv. Wo ' + m('f') + ' fällt, ist ' + m("f'") + ' negativ. An Hoch- und Tiefpunkten ist ' + m("f'") + ' gleich 0.',
    beispiel: { aufgabe: 'Der Graph von ' + m('f') + ' ist eine nach oben geöffnete Parabel mit Scheitelpunkt bei ' + m('x=1') + '. Wie sieht der Graph von ' + m("f'") + ' aus?', loesung: 'Eine steigende Gerade, die die x-Achse bei ' + m('x=1') + ' schneidet.' },
    arten: [
      function (st) {                          /* Steigung an markierten Stellen deuten */
        var g = kubisch(), steilLinks = muenze(), null0 = aus([g.x1, g.x2]);
        var xL = g.x1 - (steilLinks ? 0.9 : 0.5), xR = g.x2 + (steilLinks ? 0.5 : 0.9), mitte = (g.x1 + g.x2) / 2;
        var xs = [xL, null0, mitte, xR].sort(function (a, b) { return a - b; }), namen = ['A', 'B', 'C', 'D'];
        var frage = ganz(1, 3), ziel, text, verl;
        if (frage === 1) { ziel = null0; text = 'An welcher der markierten Stellen ist ' + m("f'(x)=0") + '?'; verl = 0; }
        else if (frage === 2) { ziel = mitte; text = 'An welcher der markierten Stellen ist ' + m("f'(x)") + (g.k > 0 ? ' negativ?' : ' positiv?'); verl = g.k > 0 ? 2 : 1; }
        else { ziel = steilLinks ? xL : xR; text = 'An welcher der markierten Stellen ist ' + m("f'(x)") + (g.k > 0 ? ' am größten?' : ' am kleinsten?'); verl = g.k > 0 ? 3 : 4; }
        var bild = Grafik.plot({ x: F4.x, y: F4.y, einheit: 40, kurven: [{ f: g.f }], punkte: xs.map(function (x, i) { return { x: x, y: g.f(x), name: namen[i], wo: g.f(x) > 2.6 ? 'u' : '' }; }), titel: 'Graph von f mit vier markierten Punkten' });
        var ix = xs.indexOf(ziel), V = ['Er verläuft dort waagerecht (Hoch- oder Tiefpunkt).', 'Er steigt dort.', 'Er fällt dort.', 'Er steigt dort am steilsten.', 'Er fällt dort am steilsten.'];
        var opt = frage === 3 ? [V[verl], V[0], V[verl === 3 ? 4 : 3]] : [V[verl], V[verl === 0 ? 1 : 0], V[verl === 2 ? 1 : 2]];
        return aufgabe(st, { text: text, bild: bild,
          schritte: [
            S('Bedeutung von f′ klären', 'Was gibt ' + m("f'(x)") + ' am Graphen von ' + m('f') + ' an?', wahl({ optionen: [{ html: 'Die Steigung des Graphen an der Stelle x.' }, { html: 'Die Höhe des Graphen an der Stelle x.' }, { html: 'Den Abstand des Graphen zur y-Achse.' }] })),
            S('Gesuchten Verlauf beschreiben', 'Wie muss der Graph an der gesuchten Stelle verlaufen?', wahl({ optionen: opt.map(function (x) { return { html: x }; }) }))
          ],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: namen.map(function (n, i) { return { html: n, ok: i === ix }; }) }), 'Passenden Punkt wählen', 'An welchem markierten Punkt verläuft der Graph so?'),
          tipps: [m("f'(x)") + ' ist die Steigung des Graphen an der Stelle ' + m('x') + '.', 'Steigt der Graph, ist ' + m("f'") + ' positiv. Fällt er, ist ' + m("f'") + ' negativ. Je steiler, desto größer der Betrag. An Hoch- und Tiefpunkten ist ' + m("f'") + ' gleich 0.'],
          weg: [{ text: frage === 1 ? 'Im Punkt ' + namen[ix] + ' hat der Graph eine waagerechte Tangente (Hoch- oder Tiefpunkt). Dort ist die Steigung 0.'
                          : frage === 2 ? 'Nur im Punkt ' + namen[ix] + (g.k > 0 ? ' fällt' : ' steigt') + ' der Graph. Dort ist f′ ' + (g.k > 0 ? 'negativ.' : 'positiv.')
                          : 'Im Punkt ' + namen[ix] + ' verläuft der Graph am steilsten ' + (g.k > 0 ? 'nach oben.' : 'nach unten.') }] });
      },
      function (st) {                          /* von f zu f′ */
        var g = muenze() ? parabel() : kubisch(), fs = g.fs, opt;
        if (g.art === 'parabel') {
          var d2 = g.d + (g.d >= 1 ? -2 : 2);
          opt = [fs, function (x) { return -fs(x); }, function (x) { return 2 * g.a * (x - d2); }, g.f];
        } else {
          var s = g.x2 + 1 > 3 ? -1 : 1, mi = (g.x1 + g.x2) / 2;
          opt = [fs, function (x) { return -fs(x); }, function (x) { return g.k * (x - g.x1 - s) * (x - g.x2 - s); }, function (x) { return (g.k > 0 ? 1 : -1) * (x - mi); }];
        }
        return aufgabe(st, { text: 'Der Graph zeigt ' + m('f') + '. Welcher der kleinen Graphen zeigt die Ableitung ' + m("f'") + '?', bild: Grafik.plot({ x: F4.x, y: F4.y, kurven: [{ f: g.f }], titel: 'Graph von f' }),
          schritte: graphSchritte(g, true),
          ziel: mitTitel(wahl({ optionen: opt.map(function (f) { return { svg: kleinesBild(f, 'k2'), _f: f }; }) }), 'Passenden Graphen von f′ wählen', 'Welcher Graph hat dort seine Nullstellen und das richtige Vorzeichen?'),
          tipps: ['Suche die Stellen, an denen der Graph von ' + m('f') + ' eine waagerechte Tangente hat. Dort muss ' + m("f'") + ' die x-Achse schneiden.',
                  'Wo ' + m('f') + ' steigt, liegt der Graph von ' + m("f'") + ' oberhalb der x-Achse. Wo ' + m('f') + ' fällt, liegt er unterhalb.'],
          weg: [{ text: verlauf(g) }, { text: 'Der richtige Graph von f′ schneidet dort die x-Achse und ist positiv, wo f steigt.' }] });
      },
      function (st) {                          /* von f′ zu f */
        var g = muenze() ? parabel() : kubisch(), f = g.f, opt;
        if (g.art === 'parabel') {
          var d2 = g.d + (g.d >= 1 ? -2 : 2);
          opt = [f, function (x) { return -f(x); }, function (x) { return g.a * (x - d2) * (x - d2) + g.e; }, g.fs];
        } else {
          var s = g.x2 + 1 > 3 ? -1 : 1;
          opt = [f, function (x) { return -f(x); }, function (x) { return f(x - s); }, g.fs];
        }
        return aufgabe(st, { text: 'Der Graph zeigt die Ableitung ' + m("f'") + '. Welcher der kleinen Graphen kann zu ' + m('f') + ' gehören?', bild: Grafik.plot({ x: F4.x, y: F4.y, kurven: [{ f: g.fs, kl: 'k2' }], titel: 'Graph der Ableitung' }),
          schritte: graphSchritte(g, false),
          ziel: mitTitel(wahl({ optionen: opt.map(function (h) { return { svg: kleinesBild(h), _f: h }; }) }), 'Passenden Graphen von f wählen', 'Welcher Graph hat dort waagerechte Tangenten und den richtigen Verlauf?'),
          tipps: ['Die Nullstellen von ' + m("f'") + ' sind die Stellen, an denen ' + m('f') + ' eine waagerechte Tangente hat.',
                  'Wo ' + m("f'") + ' oberhalb der x-Achse liegt, steigt ' + m('f') + '. Wo ' + m("f'") + ' unterhalb liegt, fällt ' + m('f') + '.'],
          weg: [{ text: 'Aus dem Graphen von f′ liest man ab: ' + verlauf(g) }] });
      }
    ]
  });

  /* ================= A3.4 Ableitungsregeln ================= */
  function potAbl(n, v) { v = v || 'x'; return n === 1 ? '1' : n + v + hoch(n - 1); }
  function abl(tex) { return klammer(tex) + "'="; }
  A.thema('A3.4', {
    kurz: 'Mit den Ableitungsregeln leitest du ohne h-Methode ab. Potenzregel: aus ' + m('x^n') + ' wird ' + m('n\\cdot x^{n-1}') + '. Faktorregel: ein Zahlfaktor bleibt stehen, also wird aus ' + m('a\\cdot x^n') + ' der Term ' + m('a\\cdot n\\cdot x^{n-1}') + '. Summenregel: eine Summe leitest du Summand für Summand ab. Eine Zahl ohne ' + m('x') + ' fällt beim Ableiten weg.',
    beispiel: { aufgabe: 'Leite ab: ' + m('f(x)=3x^4-2x+5'), loesung: m("f'(x)=3\\cdot 4x^3-2+0=12x^3-2") },
    arten: [
      function (st) {                          /* Potenzregel */
        var n = ganz(2, 9);
        return aufgabe(st, { text: 'Bestimme die Ableitung.', gegeben: 'f(x)=x' + hoch(n),
          schritte: [
            S('Exponent als Faktor nach vorn holen', 'Welche Zahl steht nach der Potenzregel als Faktor vor der Potenz?', ganzzahl({ praefix: '', loesung: String(n) })),
            S('Exponent um 1 verkleinern', 'Wie lautet der neue Exponent?', ganzzahl({ praefix: n + '-1=', loesung: String(n - 1) }))
          ],
          ziel: term({ titel: 'Ableitung aufschreiben', frage: 'Schreibe die Ableitung mit deinem Faktor und deinem Exponenten auf.', praefix: "f'(x)=", loesung: potAbl(n) }),
          tipps: ['Potenzregel: Der Exponent kommt als Faktor nach vorn.', 'Der neue Exponent ist um 1 kleiner: ' + m(n + '-1=' + (n - 1)) + '.'],
          weg: ["f'(x)=" + n + '\\cdot x^{' + n + '-1}', "f'(x)=" + potAbl(n)] });
      },
      function (st) {                          /* Faktorregel */
        var a = aus([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), n = ganz(2, 6), erg = summe([[a * n, 'x' + hoch(n - 1)]]);
        return aufgabe(st, { text: 'Bestimme die Ableitung.', gegeben: 'f(x)=' + a + 'x' + hoch(n),
          schritte: [
            S('Potenz ableiten', 'Der Faktor ' + m(String(a)) + ' bleibt zunächst stehen. Leite nur die Potenz ab.', term({ praefix: abl('x' + hoch(n)), loesung: potAbl(n) })),
            S('Faktoren multiplizieren', 'Multipliziere den Faktor ' + m(String(a)) + ' mit dem Faktor aus der Potenzregel.', ganzzahl({ praefix: a + '\\cdot ' + n + '=', loesung: String(a * n) }))
          ],
          ziel: term({ titel: 'Ableitung aufschreiben', frage: 'Schreibe die Ableitung mit dem neuen Faktor auf.', praefix: "f'(x)=", loesung: erg }),
          tipps: ['Faktorregel: Der Zahlfaktor bleibt beim Ableiten erhalten.', 'Leite ' + m('x' + hoch(n)) + ' mit der Potenzregel ab und multipliziere mit ' + m(String(a)) + '.'],
          weg: ["f'(x)=" + a + '\\cdot ' + n + 'x' + hoch(n - 1), "f'(x)=" + erg] });
      },
      function (st) {                          /* Summenregel */
        var kub = muenze(), a3 = kub ? aus([-4, -3, -2, -1, 1, 2, 3, 4]) : 0, a2 = ohneNull(-5, 5), a1 = ohneNull(-9, 9), a0 = ohneNull(-9, 9);
        var teile = [];
        if (kub) teile.push([summe([[a3, 'x^3']]), summe([[3 * a3, 'x^2']])]);
        teile.push([summe([[a2, 'x^2']]), summe([[2 * a2, 'x']])]);
        teile.push([summe([[a1, 'x']]), String(a1)]);
        teile.push([String(a0), '0']);
        var erg = poly([3 * a3, 2 * a2, a1]);
        return aufgabe(st, { text: 'Bestimme die Ableitung.', gegeben: 'f(x)=' + poly([a3, a2, a1, a0]),
          schritte: teile.map(function (t, i) {
            return S((i + 1) + '. Summanden ableiten', i === teile.length - 1 ? 'Leite die Zahl ohne ' + m('x') + ' ab.' : 'Leite nur diesen Summanden ab.', term({ praefix: abl(t[0]), loesung: t[1] }));
          }),
          ziel: term({ titel: 'Die Ableitungen addieren', frage: 'Setze die Ableitungen der Summanden zusammen.', praefix: "f'(x)=", loesung: erg, form: ['zusammengefasst'] }),
          tipps: ['Summenregel: Leite jeden Summanden einzeln ab.', 'Die Zahl ohne ' + m('x') + ' fällt weg. Aus ' + m(summe([[a1, 'x']])) + ' wird ' + m(String(a1)) + '.'],
          weg: ["f'(x)=" + teile.map(function (t) { return t[1]; }).filter(function (t) { return t !== '0'; }).join('+').replace(/\+-/g, '-'), "f'(x)=" + erg] });
      },
      function (st) {                          /* Sonderfälle */
        var art = ganz(1, 3);
        if (art === 1) return aufgabe(st, { text: 'Bestimme die Ableitung.', gegeben: 'f(x)=x',
          schritte: [S('x als Potenz schreiben', 'Welche Potenz ist dasselbe wie ' + m('x') + '?', wahl({ optionen: [{ tex: 'x^1' }, { tex: 'x^0' }, { tex: 'x^2' }] })),
                     S('Neuen Exponenten berechnen', 'Wende die Potenzregel an. Wie lautet der neue Exponent?', ganzzahl({ praefix: '1-1=', loesung: '0' }))],
          ziel: term({ titel: 'Ableitung aufschreiben', frage: 'Es gilt ' + m('x^0=1') + '. Wie lautet also die Ableitung?', praefix: "f'(x)=", loesung: '1' }),
          tipps: [m('x') + ' ist dasselbe wie ' + m('x^1') + '.', 'Potenzregel: ' + m('1\\cdot x^{0}') + ', und ' + m('x^0=1') + '.'], weg: ["f'(x)=1\\cdot x^{0}", "f'(x)=1"] });
        if (art === 2) { var c = ganz(2, 9); return aufgabe(st, { text: 'Bestimme die Ableitung.', gegeben: 'f(x)=' + c,
          schritte: [S('Graph vorstellen', 'Wie sieht der Graph von ' + m('f(x)=' + c) + ' aus?', wahl({ optionen: [{ html: 'Eine waagerechte Gerade.' }, { html: 'Eine steigende Gerade.' }, { html: 'Eine Parabel.' }] })),
                     S('Steigung bestimmen', 'Welche Steigung hat eine waagerechte Gerade an jeder Stelle?', ganzzahl({ praefix: 'm=', loesung: '0' }))],
          ziel: term({ titel: 'Ableitung aufschreiben', frage: 'Die Ableitung gibt die Steigung an. Wie lautet sie also?', praefix: "f'(x)=", loesung: '0' }),
          tipps: ['Der Graph von ' + m('f(x)=' + c) + ' ist eine waagerechte Gerade.', 'Eine waagerechte Gerade hat überall die Steigung 0.'], weg: [{ text: 'Eine konstante Funktion ändert sich nicht. Ihre Steigung ist überall 0.' }, "f'(x)=0"] }); }
        var a = aus([-5, -4, -3, -2, 2, 3, 4, 5]), n = ganz(2, 6), erg = summe([[a * n, 't' + hoch(n - 1)]]), tt = { variable: 't', bausteine: ['t', 'hoch2', 'hoch', 'bruch'] };
        return aufgabe(st, { text: 'Bestimme die Ableitung. Die Variable heißt hier ' + m('t') + '.', gegeben: 'f(t)=' + a + 't' + hoch(n),
          schritte: [S('Potenz ableiten', 'Die Regeln gelten für jeden Variablennamen. Leite nur die Potenz ab.', term({ praefix: abl('t' + hoch(n)), loesung: potAbl(n, 't'), variable: tt.variable, bausteine: tt.bausteine })),
                     S('Faktoren multiplizieren', 'Multipliziere den Faktor ' + m(String(a)) + ' mit dem Faktor aus der Potenzregel.', ganzzahl({ praefix: a + '\\cdot ' + n + '=', loesung: String(a * n) }))],
          ziel: term({ titel: 'Ableitung aufschreiben', frage: 'Schreibe die Ableitung mit dem neuen Faktor auf.', praefix: "f'(t)=", loesung: erg, variable: tt.variable, bausteine: tt.bausteine }),
          tipps: ['Die Ableitungsregeln gelten für jeden Variablennamen.', 'Der Exponent ' + n + ' kommt als Faktor nach vorn, der neue Exponent ist ' + (n - 1) + '.'], weg: ["f'(t)=" + a + '\\cdot ' + n + 't' + hoch(n - 1), "f'(t)=" + erg] });
      },
      function (st) {                          /* Ableitung an einer Stelle */
        var a = aus([-3, -2, -1, 1, 2, 3]), b = ohneNull(-5, 5), c = ganz(-5, 5), x0 = ohneNull(-3, 3), w = 2 * a * x0 + b;
        return aufgabe(st, { text: 'Berechne die Steigung des Graphen von ' + m('f') + ' an der Stelle ' + m(String(x0)) + '.', gegeben: 'f(x)=' + poly([a, b, c]),
          schritte: [
            S('Ableitung bilden', 'Leite ' + m('f') + ' mit den Ableitungsregeln ab.', term({ praefix: "f'(x)=", loesung: poly([2 * a, b]) }))
          ],
          ziel: ganzzahl({ titel: 'Stelle in die Ableitung einsetzen', frage: 'Setze ' + m('x=' + x0) + ' in ' + m("f'(x)") + ' ein und rechne aus.', praefix: "f'(" + x0 + ')=', loesung: String(w) }),
          tipps: ['Bilde zuerst die Ableitung: ' + m("f'(x)=" + poly([2 * a, b])) + '.', 'Setze dann ' + m('x=' + x0) + ' in die Ableitung ein, nicht in ' + m('f') + '.'],
          weg: ["f'(x)=" + poly([2 * a, b]), "f'(" + x0 + ')=' + (2 * a) + '\\cdot ' + kl(x0) + vz(b), "f'(" + x0 + ')=' + w] });
      }
    ]
  });

  /* ================= A3.5 Tangente / A3.6 Normale ================= */
  function quadrat() {                       // f(x) = a x² + b x + c mit Berührstelle x0, Tangentensteigung ≠ 0
    var a = aus([-2, -1, 1, 1, 2]), b = ganz(-3, 3), c = ganz(-3, 3), x0, mt;
    do { x0 = ganz(-2, 2); mt = 2 * a * x0 + b; } while (mt === 0);
    return { a: a, b: b, c: c, x0: x0, mt: mt, y0: a * x0 * x0 + b * x0 + c, tex: poly([a, b, c]), abl: poly([2 * a, b]) };
  }
  A.thema('A3.5', {
    kurz: 'Die Tangente berührt den Graphen in einem Punkt und hat dort dieselbe Steigung wie der Graph: ' + m("m=f'(x_0)") + '. Sie ist eine Gerade ' + m('t(x)=mx+b') + '. Du brauchst den Berührpunkt ' + m('P(x_0\\,|\\,f(x_0))') + ' und die Steigung, dann bestimmst du ' + m('b') + ' durch Einsetzen.',
    beispiel: { aufgabe: 'Bestimme die Tangente an ' + m('f(x)=x^2') + ' an der Stelle ' + m('x_0=1') + '.', loesung: m("y_0=1,\\ m=f'(1)=2") + ', ' + m('1=2\\cdot 1+b') + ', also ' + m('b=-1') + ' und ' + m('t(x)=2x-1') },
    arten: [
      function (st) {                          /* Steigung der Tangente */
        var p = quadrat();
        return aufgabe(st, { text: 'Bestimme die Steigung der Tangente an den Graphen von ' + m('f') + ' an der Stelle ' + m('x_0=' + p.x0) + '.', gegeben: 'f(x)=' + p.tex,
          schritte: [S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', term({ praefix: "f'(x)=", loesung: p.abl }))],
          ziel: ganzzahl({ titel: 'Stelle in die Ableitung einsetzen', frage: 'Die Tangentensteigung ist ' + m("f'(" + p.x0 + ')') + '. Setze ein und rechne aus.', praefix: 'm=', loesung: String(p.mt) }),
          tipps: ['Die Tangentensteigung ist die Ableitung an der Stelle ' + m(String(p.x0)) + '.', 'Bilde ' + m("f'(x)=" + p.abl) + ' und setze ' + m(String(p.x0)) + ' ein.'],
          weg: ["f'(x)=" + p.abl, "m=f'(" + p.x0 + ')=' + p.mt] });
      },
      function (st) {                          /* Tangentengleichung */
        var p = quadrat(), b = p.y0 - p.mt * p.x0;
        return aufgabe(st, { text: 'Bestimme die Gleichung der Tangente an den Graphen von ' + m('f') + ' an der Stelle ' + m('x_0=' + p.x0) + '.', gegeben: 'f(x)=' + p.tex,
          schritte: [
            S('Berührpunkt berechnen', 'Setze ' + m(String(p.x0)) + ' in ' + m('f') + ' ein. Das ist die y-Koordinate des Berührpunkts.', ganzzahl({ praefix: 'y_0=f(' + p.x0 + ')=', loesung: String(p.y0) })),
            S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', term({ praefix: "f'(x)=", loesung: p.abl })),
            S('Steigung der Tangente berechnen', 'Setze ' + m(String(p.x0)) + ' in die Ableitung ein.', ganzzahl({ praefix: "m=f'(" + p.x0 + ')=', loesung: String(p.mt) })),
            S('y-Achsenabschnitt b bestimmen', 'Setze Punkt und Steigung in ' + m('y=mx+b') + ' ein: ' + m(p.y0 + '=' + p.mt + '\\cdot ' + kl(p.x0) + '+b') + '. Löse nach ' + m('b') + ' auf.', ganzzahl({ praefix: 'b=', loesung: String(b) }))
          ],
          ziel: term({ titel: 'Tangentengleichung aufschreiben', frage: 'Setze ' + m('m') + ' und ' + m('b') + ' in ' + m('t(x)=mx+b') + ' ein.', praefix: 't(x)=', loesung: poly([p.mt, b]) }),
          tipps: ['Du brauchst den Berührpunkt und die Steigung: ' + m('y_0=f(' + p.x0 + ')') + ' und ' + m("m=f'(" + p.x0 + ')') + '.', 'Setze Punkt und Steigung in ' + m('y=mx+b') + ' ein und löse nach ' + m('b') + ' auf.'],
          weg: ['y_0=f(' + p.x0 + ')=' + p.y0 + ",\\quad f'(x)=" + p.abl + ",\\quad m=f'(" + p.x0 + ')=' + p.mt, p.y0 + '=' + p.mt + '\\cdot ' + kl(p.x0) + '+b', 'b=' + b, 't(x)=' + poly([p.mt, b])] });
      },
      function (st) {                          /* Stelle mit vorgegebener Steigung */
        var a = aus([-2, -1, 1, 1, 2]), b = ganz(-3, 3), c = ganz(-3, 3), x1, ziel;
        do { x1 = ganz(-3, 3); ziel = 2 * a * x1 + b; } while (ziel === 0);
        var ablT = poly([2 * a, b]);
        return aufgabe(st, { text: 'An welcher Stelle hat die Tangente an den Graphen von ' + m('f') + ' die Steigung ' + m(String(ziel)) + '?', gegeben: 'f(x)=' + poly([a, b, c]),
          schritte: [
            S('Ableitung bilden', 'Die Ableitung gibt an jeder Stelle die Tangentensteigung an. Leite ' + m('f') + ' ab.', term({ praefix: "f'(x)=", loesung: ablT })),
            S('Gleichung aufstellen', 'Welche Gleichung musst du lösen?', wahl({ optionen: [{ tex: ablT + '=' + ziel }, { tex: poly([a, b, c]) + '=' + ziel }, { tex: ablT + '=0' }] })),
            S('Zahl auf die andere Seite bringen', 'Bringe die Zahl ohne ' + m('x') + ' auf die rechte Seite.', ganzzahl({ praefix: summe([[2 * a, 'x']]) + '=', loesung: String(ziel - b) }))
          ],
          ziel: ganzzahl({ titel: 'Nach x auflösen', frage: 'Teile durch den Faktor vor ' + m('x') + '.', praefix: 'x=', loesung: String(x1) }),
          tipps: ['Die Tangentensteigung an der Stelle ' + m('x') + ' ist ' + m("f'(x)") + '.', 'Setze ' + m("f'(x)=" + ziel) + ', also ' + m(ablT + '=' + ziel) + ', und löse nach ' + m('x') + ' auf.'],
          weg: ["f'(x)=" + ablT, ablT + '=' + ziel, summe([[2 * a, 'x']]) + '=' + (ziel - b), 'x=' + x1] });
      }
    ]
  });

  A.thema('A3.6', {
    kurz: 'Die Normale steht im Berührpunkt senkrecht auf der Tangente. Ihre Steigung ist der negative Kehrwert der Tangentensteigung: ' + m('m_n=-\\frac{1}{m_t}') + '. Wie die Tangente ist sie eine Gerade ' + m('n(x)=mx+b') + ' durch den Berührpunkt.',
    beispiel: { aufgabe: 'Bestimme die Normale an ' + m('f(x)=x^2') + ' an der Stelle ' + m('x_0=1') + '.', loesung: m("m_t=f'(1)=2") + ', also ' + m('m_n=-\\frac{1}{2}') + '. Mit ' + m('P(1\\,|\\,1)') + ': ' + m('1=-\\frac{1}{2}\\cdot 1+b') + ', also ' + m('n(x)=-\\frac{1}{2}x+\\frac{3}{2}') },
    arten: [
      function (st) {                          /* senkrechte Steigung */
        var mm = aus([Br(2, 1), Br(3, 1), Br(4, 1), Br(5, 1), Br(-2, 1), Br(-3, 1), Br(-4, 1), Br(1, 2), Br(1, 3), Br(-1, 2), Br(2, 3), Br(-3, 4), Br(3, 2), Br(-1, 4)]);
        var kehr = Br(mm.d, mm.n), mn = Br(-mm.d, mm.n);
        return aufgabe(st, { text: 'Eine Tangente hat die Steigung ' + m('m_t=' + brTex(mm)) + '. Welche Steigung hat die Normale, die senkrecht darauf steht?',
          schritte: [
            S('Kehrwert bilden', 'Bilde den Kehrwert von ' + m(brTex(mm)) + ' (Zähler und Nenner tauschen, Vorzeichen bleibt).', zahl({ praefix: '\\frac{1}{m_t}=', loesung: brTex(kehr) }))
          ],
          ziel: zahl({ titel: 'Vorzeichen umkehren', frage: 'Die Normalensteigung ist der negative Kehrwert. Kehre das Vorzeichen um.', praefix: 'm_n=', loesung: brTex(mn) }),
          tipps: ['Für senkrechte Geraden gilt ' + m('m_n=-\\frac{1}{m_t}') + '.', 'Bilde zuerst den Kehrwert von ' + m(brTex(mm)) + ' und kehre dann das Vorzeichen um.'],
          weg: ['m_n=-\\frac{1}{m_t}=-\\frac{1}{' + (mm.d === 1 && mm.n > 0 ? mm.n : klammer(brTex(mm))) + '}', 'm_n=' + brTex(mn)] });
      },
      function (st) {                          /* Steigung der Normalen am Graphen */
        var p = quadrat(), mn = Br(-1, p.mt);
        return aufgabe(st, { text: 'Bestimme die Steigung der Normalen an den Graphen von ' + m('f') + ' an der Stelle ' + m('x_0=' + p.x0) + '.', gegeben: 'f(x)=' + p.tex,
          schritte: [
            S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', term({ praefix: "f'(x)=", loesung: p.abl })),
            S('Steigung der Tangente berechnen', 'Setze ' + m(String(p.x0)) + ' in die Ableitung ein.', ganzzahl({ praefix: "m_t=f'(" + p.x0 + ')=', loesung: String(p.mt) }))
          ],
          ziel: zahl({ titel: 'Negativen Kehrwert bilden', frage: 'Die Normale steht senkrecht auf der Tangente: ' + m('m_n=-\\frac{1}{m_t}') + '.', praefix: 'm_n=', loesung: brTex(mn) }),
          tipps: ['Berechne zuerst die Tangentensteigung ' + m("m_t=f'(" + p.x0 + ')') + '.', 'Die Normale steht senkrecht auf der Tangente: ' + m('m_n=-\\frac{1}{m_t}') + '.'],
          weg: ["f'(x)=" + p.abl + ",\\quad m_t=f'(" + p.x0 + ')=' + p.mt, 'm_n=-\\frac{1}{' + kl(p.mt) + '}=' + brTex(mn)] });
      },
      function (st) {                          /* Normalengleichung */
        var p = quadrat(), mn = Br(-1, p.mt), b = Br(p.y0 * p.mt + p.x0, p.mt);
        return aufgabe(st, { text: 'Bestimme die Gleichung der Normalen an den Graphen von ' + m('f') + ' an der Stelle ' + m('x_0=' + p.x0) + '.', gegeben: 'f(x)=' + p.tex,
          schritte: [
            S('Berührpunkt berechnen', 'Setze ' + m(String(p.x0)) + ' in ' + m('f') + ' ein.', ganzzahl({ praefix: 'y_0=f(' + p.x0 + ')=', loesung: String(p.y0) })),
            S('Steigung der Tangente berechnen', 'Bilde ' + m("f'(x)") + ' und setze ' + m(String(p.x0)) + ' ein.', ganzzahl({ praefix: "m_t=f'(" + p.x0 + ')=', loesung: String(p.mt) })),
            S('Steigung der Normalen berechnen', 'Bilde den negativen Kehrwert: ' + m('m_n=-\\frac{1}{m_t}') + '.', zahl({ praefix: 'm_n=', loesung: brTex(mn) })),
            S('y-Achsenabschnitt b bestimmen', 'Setze Punkt und Normalensteigung in ' + m('y=mx+b') + ' ein: ' + m(p.y0 + '=' + brTex(mn) + '\\cdot ' + kl(p.x0) + '+b') + '. Löse nach ' + m('b') + ' auf.', zahl({ praefix: 'b=', loesung: brTex(b) }))
          ],
          ziel: term({ titel: 'Normalengleichung aufschreiben', frage: 'Setze ' + m('m_n') + ' und ' + m('b') + ' in ' + m('n(x)=mx+b') + ' ein.', praefix: 'n(x)=', loesung: linTex(mn, b) }),
          tipps: ['Berechne den Berührpunkt ' + m('y_0=f(' + p.x0 + ')') + ' und die Tangentensteigung ' + m("m_t=f'(" + p.x0 + ')') + '. Die Normale hat die Steigung ' + m('m_n=-\\frac{1}{m_t}') + '.',
                  'Setze den Berührpunkt und ' + m('m_n') + ' in ' + m('y=mx+b') + ' ein und löse nach ' + m('b') + ' auf.'],
          weg: ['y_0=' + p.y0 + ',\\quad m_t=' + p.mt + ',\\quad m_n=' + brTex(mn), p.y0 + '=' + brTex(mn) + '\\cdot ' + kl(p.x0) + '+b', 'b=' + brTex(b), 'n(x)=' + linTex(mn, b)] });
      }
    ]
  });

  /* ================= A3.7 Steigungswinkel ================= */
  function winkel(mm) { return Math.atan(mm) * 180 / Math.PI; }
  function winkelLoesung(mm) { var w = winkel(mm); return mm < 0 ? [dez(w, 1), dez(w + 180, 1)] : dez(w, 1); }
  function tanWahl() { return wahl({ optionen: [{ tex: '\\tan(\\alpha)=m' }, { tex: '\\sin(\\alpha)=m' }, { tex: '\\cos(\\alpha)=m' }] }); }
  A.thema('A3.7', {
    kurz: 'Der Steigungswinkel ' + m('\\alpha') + ' ist der Winkel zwischen einer Geraden (oder Tangente) und der x-Achse. Er hängt mit der Steigung über ' + m('\\tan(\\alpha)=m') + ' zusammen. Den Winkel erhältst du mit der Umkehrfunktion: ' + m('\\alpha=\\tan^{-1}(m)') + '.',
    beispiel: { aufgabe: 'Eine Tangente hat die Steigung ' + m('m=2') + '. Bestimme den Steigungswinkel.', loesung: m('\\alpha=\\tan^{-1}(2)\\approx 63{,}4' + GRAD) },
    arten: [
      function (st) {                          /* von der Steigung zum Winkel */
        var mm = aus([0.2, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, -0.5, -1, -2, -3]), w = winkel(mm), mt = dez(mm, 2);
        return aufgabe(st, { text: 'Eine Gerade hat die Steigung ' + m('m=' + mt) + '. Berechne den Steigungswinkel. Runde auf eine Nachkommastelle.',
          schritte: [
            S('Zusammenhang wählen', 'Welche Gleichung verbindet Steigungswinkel und Steigung?', tanWahl()),
            S('Nach dem Winkel auflösen', 'Wie kommst du von ' + m('\\tan(\\alpha)=' + mt) + ' zum Winkel?', wahl({ optionen: [{ tex: '\\alpha=\\tan^{-1}\\left(' + mt + '\\right)' }, { tex: '\\alpha=\\tan\\left(' + mt + '\\right)' }, { tex: '\\alpha=\\frac{1}{\\tan\\left(' + mt + '\\right)}' }] }))
          ],
          ziel: gerundet({ titel: 'Mit dem Taschenrechner ausrechnen', frage: 'Rechne aus (Taschenrechner im Grad-Modus) und runde auf eine Nachkommastelle.', praefix: '\\alpha\\approx', einheit: '°', loesung: winkelLoesung(mm), toleranz: 0.06 }),
          tipps: ['Es gilt ' + m('\\tan(\\alpha)=m') + '.', 'Rechne ' + m('\\alpha=\\tan^{-1}(' + mt + ')') + ' mit dem Taschenrechner im Grad-Modus (DEG).'],
          weg: ['\\tan(\\alpha)=' + mt, '\\alpha=\\tan^{-1}\\left(' + mt + '\\right)\\approx ' + dez(w, 1) + GRAD].concat(mm < 0 ? [{ text: 'Bei negativer Steigung ist der Winkel negativ: Die Gerade fällt. Auch ' + dezText(w + 180, 1) + '° wird als richtig gewertet.' }] : []) });
      },
      function (st) {                          /* Steigungswinkel einer Tangente */
        var a = aus([1, 1, 2, -1]), b = ganz(-2, 2), x0, mm;
        do { x0 = aus([-1, -0.5, 0.5, 1, 1.5, 2]); mm = 2 * a * x0 + b; } while (mm === 0 || Math.abs(mm) > 6);
        var w = winkel(mm), ablT = poly([2 * a, b]), xt = dez(x0, 2), mt = dez(mm, 2);
        return aufgabe(st, { text: 'Bestimme den Steigungswinkel der Tangente an den Graphen von ' + m('f') + ' an der Stelle ' + m('x_0=' + xt) + '. Runde auf eine Nachkommastelle.', gegeben: 'f(x)=' + poly([a, b, 0]),
          schritte: [
            S('Ableitung bilden', 'Leite ' + m('f') + ' ab.', term({ praefix: "f'(x)=", loesung: ablT })),
            S('Steigung der Tangente berechnen', 'Setze ' + m(xt) + ' in die Ableitung ein.', zahl({ praefix: "m=f'(" + xt + ')=', loesung: mt, form: ['ausgerechnet'], bausteine: [] })),
            S('Zusammenhang wählen', 'Welche Gleichung verbindet Steigungswinkel und Steigung?', tanWahl())
          ],
          ziel: gerundet({ titel: 'Winkel mit dem Taschenrechner ausrechnen', frage: 'Rechne ' + m('\\alpha=\\tan^{-1}(m)') + ' aus (Grad-Modus) und runde auf eine Nachkommastelle.', praefix: '\\alpha\\approx', einheit: '°', loesung: winkelLoesung(mm), toleranz: 0.06 }),
          tipps: ['Berechne zuerst die Steigung der Tangente: ' + m("m=f'(" + xt + ')') + '.', 'Dann gilt ' + m('\\tan(\\alpha)=m') + ', also ' + m('\\alpha=\\tan^{-1}(m)') + ' (Grad-Modus).'],
          weg: ["f'(x)=" + ablT + ",\\quad m=f'(" + xt + ')=' + mt, '\\alpha=\\tan^{-1}\\left(' + mt + '\\right)\\approx ' + dez(w, 1) + GRAD] });
      },
      function (st) {                          /* vom Winkel zur Steigung */
        var al = aus([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80, -20, -30, -60, -70]), mm = Math.tan(al * Math.PI / 180);
        return aufgabe(st, { text: 'Eine Gerade hat den Steigungswinkel ' + m('\\alpha=' + al + GRAD) + '. Berechne ihre Steigung. Runde auf zwei Nachkommastellen.',
          schritte: [
            S('Zusammenhang wählen', 'Welche Gleichung verbindet Steigungswinkel und Steigung?', tanWahl()),
            S('Richtung der Geraden klären', 'Der Winkel ist ' + (al < 0 ? 'negativ' : 'positiv') + '. Steigt oder fällt die Gerade, und welches Vorzeichen hat ' + m('m') + '?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Sie steigt, m ist positiv.', ok: al > 0 }, { html: 'Sie fällt, m ist negativ.', ok: al < 0 }] }))
          ],
          ziel: gerundet({ titel: 'Mit dem Taschenrechner ausrechnen', frage: 'Rechne ' + m('m=\\tan(' + al + GRAD + ')') + ' aus (Grad-Modus) und runde auf zwei Nachkommastellen.', praefix: 'm\\approx', loesung: dez(mm, 2), toleranz: 0.006 }),
          tipps: ['Es gilt ' + m('m=\\tan(\\alpha)') + '.', 'Rechne ' + m('\\tan(' + al + GRAD + ')') + ' mit dem Taschenrechner im Grad-Modus (DEG).'],
          weg: ['m=\\tan(' + al + GRAD + ')', 'm\\approx ' + dez(mm, 2)] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
