/* Aufgaben – Q2, Bereich „Exponentialfunktionen und Ableitungsregeln“: E1 bis E6 (dazu F3, F4 aus aufgaben-f.js)
   Gerundete Ergebnisse werden mit Toleranz geprüft; exakte Eingaben mit ln oder e zählen ebenfalls. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, poly = H.poly, summe = H.summe, m = H.m, runde = H.runde,
      Br = H.Br, brTex = H.brTex,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, gerundet = H.gerundet, Grafik = H.Grafik;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  /* gerundet auf st Stellen; exakte Terme mit ln, e sind auch erlaubt */
  function rund(o, st) { st = st || 2; var v = o.loesung; o.loesung = dez(v, st); o.toleranz = 0.6 * Math.pow(10, -st); o.bausteine = o.bausteine || ['ln', 'e', 'bruch']; return gerundet(o); }
  function stellen(st) { return st === 1 ? 'eine Nachkommastelle' : st === 3 ? 'drei Nachkommastellen' : 'zwei Nachkommastellen'; }
  var EB = ['x', 'ehoch', 'hoch2', 'hoch', 'bruch'];
  function fk(a) { return a === 1 ? '' : a === -1 ? '-' : dez(a); }
  function eT(k, c, v) { v = v || 'x'; var ex = summe([[k, v], [c || 0, '']]); return 'e^{' + ex + '}'; }
  function plusT(s, t) { if (!s || s === '0') return t; if (!t || t === '0') return s; return s + (t.charAt(0) === '-' ? '' : '+') + t; }

  /* ================= E1 Exponentielles Wachstum ================= */
  A.thema('E1', {
    kurz: 'Bei <b>exponentiellem Wachstum</b> wird der Bestand in jedem Zeitschritt mit demselben <b>Wachstumsfaktor</b> ' + m('b') + ' multipliziert: ' + m('f(t)=a\\cdot b^t') + '. ' + m('a') + ' ist der Anfangsbestand. Wachstum um ' + m('p\\,\\%') + ': ' + m('b=1+\\frac{p}{100}') + ', Abnahme um ' + m('p\\,\\%') + ': ' + m('b=1-\\frac{p}{100}') + '. Die <b>Halbwertszeit</b> ist die Zeit, in der sich der Bestand halbiert.' + ' <b>Modell erkennen:</b> Gleiche Differenzen aufeinanderfolgender Werte bedeuten lineares Wachstum, gleiche Quotienten exponentielles Wachstum.',
    beispiel: { aufgabe: '500 € werden mit 2 % pro Jahr verzinst. Wie viel ist es nach 10 Jahren?', loesung: m('f(t)=500\\cdot 1{,}02^t') + ', ' + m('f(10)\\approx 609{,}50') + ' €.' },
    arten: [
      function (st) {                          /* Prozent -> Wachstumsfaktor -> Wert */
        var zu = muenze(), p = zu ? aus([2, 3, 4, 5, 8, 10]) : aus([2, 5, 10, 20, 25]), a = zu ? aus([200, 500, 1000, 2000]) : aus([100, 400, 800, 1000]), n = aus([3, 5, 8, 10]);
        var b = runde(1 + (zu ? p : -p) / 100, 4), Ka = zu ? aus([['Ein Guthaben', '€', 'Jahr', 'Jahren'], ['Eine Bakterienkultur', 'Bakterien', 'Stunde', 'Stunden']]) : aus([['Die Menge eines Medikaments im Blut', 'mg', 'Stunde', 'Stunden'], ['Der Wert eines Autos', '€', 'Jahr', 'Jahren']]);
        var ft = dez(a) + '\\cdot ' + dez(b) + '^{t}', w = a * Math.pow(b, n);
        return aufgabe(st, { text: Ka[0] + ' beträgt zu Beginn ' + a + ' ' + Ka[1] + ' und ' + (zu ? 'wächst' : 'nimmt') + ' pro ' + Ka[2] + ' um ' + p + ' %' + (zu ? '' : ' ab') + '. Wie groß ist der Bestand nach ' + n + ' ' + Ka[3] + '?',
          schritte: [S('Wachstumsfaktor', 'Bestimme den Faktor ' + m('b') + ', mit dem pro ' + Ka[2] + ' multipliziert wird.', wert({ praefix: 'b=', loesung: b })),
                     S('Funktionsterm', 'Stelle ' + m('f(t)=a\\cdot b^t') + ' auf.', term({ praefix: 'f(t)=', loesung: ft, variable: 't', bausteine: ['t', 'hoch', 'bruch'] }))],
          ziel: rund({ titel: 'Wert berechnen', frage: 'Berechne ' + m('f(' + n + ')') + ' und runde auf ' + stellen(2) + '.', praefix: 'f(' + n + ')\\approx', loesung: w, einheit: Ka[1], bausteine: [] }),
          tipps: [zu ? 'Wachstum um ' + p + ' %: ' + m('b=1+' + dez(p / 100)) + '.' : 'Abnahme um ' + p + ' %: ' + m('b=1-' + dez(p / 100)) + '.', m('f(' + n + ')=' + dez(a) + '\\cdot ' + dez(b) + '^{' + n + '}') + '.'],
          weg: ['b=' + dez(b), 'f(t)=' + ft, 'f(' + n + ')=' + dez(a) + '\\cdot ' + dez(b) + '^{' + n + '}\\approx ' + dez(w, 2)] });
      },
      function (st) {                          /* Faktor aus zwei Werten */
        var a = aus([2, 3, 4, 5, 10]), b = aus([2, 3, 0.5]), y2 = runde(a * b * b, 4), q = runde(b * b, 4);
        return aufgabe(st, { text: 'Eine Exponentialfunktion ' + m('f(x)=a\\cdot b^x') + ' hat die Werte ' + m('f(0)=' + a) + ' und ' + m('f(2)=' + dez(y2)) + '. Bestimme ' + m('f(x)') + '.',
          schritte: [S('b² bestimmen', 'Teile ' + m('f(2)') + ' durch ' + m('f(0)') + '.', wert({ praefix: 'b^2=', loesung: q }))],
          ziel: [wert({ titel: 'b angeben', frage: 'Ziehe die Wurzel (' + m('b>0') + ').', praefix: 'b=', loesung: b }),
                 term({ titel: 'Funktionsterm angeben', frage: 'Gib ' + m('f(x)') + ' an.', praefix: 'f(x)=', loesung: a + '\\cdot ' + dez(b) + '^{x}', bausteine: ['x', 'hoch', 'bruch'] })],
          tipps: [m('f(0)=a') + ', also ' + m('a=' + a) + '.', m('\\frac{f(2)}{f(0)}=b^2=' + dez(q)) + '.'],
          weg: ['a=' + a, 'b^2=\\frac{' + dez(y2) + '}{' + a + '}=' + dez(q) + '\\ \\Rightarrow\\ b=' + dez(b), 'f(x)=' + a + '\\cdot ' + dez(b) + '^{x}'] });
      },
      function (st) {                          /* Halbwertszeiten */
        var T = aus([5, 8, 10, 12, 30]), n = aus([2, 3, 4]), a = aus([80, 160, 400, 800]), stoff = aus(['Ein radioaktives Präparat', 'Ein Medikament im Körper']), ein = stoff.charAt(4) === 'r' ? 'mg' : 'mg';
        return aufgabe(st, { text: stoff + ' hat eine Halbwertszeit von ' + T + ' Stunden. Zu Beginn sind ' + a + ' ' + ein + ' vorhanden. Wie viel ist nach ' + (n * T) + ' Stunden noch übrig?',
          schritte: [S('Halbwertszeiten zählen', 'Wie viele Halbwertszeiten sind vergangen?', wert({ praefix: '\\frac{' + (n * T) + '}{' + T + '}=', loesung: n, form: ['ausgerechnet', 'gekuerzt'] }))],
          ziel: wert({ titel: 'Rest berechnen', frage: 'Halbiere entsprechend oft.', praefix: '', loesung: a / Math.pow(2, n), einheit: ein }),
          tipps: ['Nach jeder Halbwertszeit ist nur noch die Hälfte da.', m(a + '\\cdot\\left(\\frac{1}{2}\\right)^{' + n + '}') + '.'],
          weg: ['\\frac{' + (n * T) + '}{' + T + '}=' + n, a + '\\cdot\\left(\\frac{1}{2}\\right)^{' + n + '}=' + dez(a / Math.pow(2, n))] });
      },
      function (st) {                          /* Modell erkennen: linear, quadratisch oder exponentiell */
        var typ = ganz(0, 2), xs = [0, 1, 2, 3, 4], ys;
        if (typ === 0) { var a0 = aus([2, 5, 10, 20]), k = aus([3, 4, 5, -2, -3]); if (a0 + 4 * k <= 0) k = -k; ys = xs.map(function (x) { return a0 + k * x; }); }
        else if (typ === 1) { var a1 = aus([1, 2, 3]), c1 = aus([1, 2, 5]); ys = xs.map(function (x) { return a1 * x * x + c1; }); }
        else { var a2 = aus([1, 2, 3, 5]), q = aus([2, 3]); if (muenze()) { a2 = aus([16, 32, 48, 81]); q = a2 === 81 ? 1 / 3 : 0.5; } ys = xs.map(function (x) { return runde(a2 * Math.pow(q, x), 4); }); }
        var tab = H.tafel([[['x']].concat(xs.map(String)), [['y']].concat(ys.map(function (y) { return dez(y); }))]);
        var MOD = ['linear', 'quadratisch', 'exponentiell'], KON = ['Die Differenzen aufeinanderfolgender y-Werte sind gleich.', 'Erst die Differenzen der Differenzen sind gleich.', 'Die Quotienten aufeinanderfolgender y-Werte sind gleich.'];
        return aufgabe(st, { text: 'Die Tabelle zeigt Messwerte. Welches Modell passt genau: linear, quadratisch oder exponentiell?', bild: tab,
          schritte: [S('Muster suchen', 'Bilde Differenzen ' + m('y_{k+1}-y_k') + ' und Quotienten ' + m('\\frac{y_{k+1}}{y_k}') + '. Was gilt?', wahl({ festeReihenfolge: true, optionen: KON.map(function (t, i) { return { html: t, ok: i === typ }; }) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: MOD.map(function (t, i) { return { html: 'Das Wachstum ist ' + t + '.', ok: i === typ }; }) }), 'Modell wählen', 'Welches Modell passt?'),
          tipps: ['Linear: gleicher Zuwachs pro Schritt. Exponentiell: gleicher Faktor pro Schritt.', 'Quadratisch: Die Zuwächse selbst wachsen gleichmäßig, die zweiten Differenzen sind konstant.'],
          weg: [{ text: 'Differenzen: ' + ys.slice(1).map(function (y, i) { return dezText(runde(y - ys[i], 4)); }).join('; ') + '. Quotienten: ' + ys.slice(1).map(function (y, i) { return dezText(runde(y / ys[i], 3)); }).join('; ') + '.' }, { text: KON[typ] + ' Das Wachstum ist ' + MOD[typ] + '.' }] });
      }
    ]
  });

  /* ================= E2 e-Funktion und Ableitung ================= */
  A.thema('E2', {
    kurz: 'Die <b>natürliche Exponentialfunktion</b> ' + m('f(x)=e^x') + ' mit ' + m('e\\approx 2{,}718') + ' ist ihre eigene Ableitung: ' + m("\\left(e^x\\right)'=e^x") + '. Mit linearer innerer Funktion gilt die <b>Kettenregel</b> ' + m("\\left(e^{kx+c}\\right)'=k\\cdot e^{kx+c}") + ': Die innere Ableitung ' + m('k') + ' kommt als Faktor dazu.',
    lk: 'Im LK nutzt du die Kettenregel allgemein, zum Beispiel ' + m("\\left(e^{x^2}\\right)'=2x\\cdot e^{x^2}") + '. Übungen dazu findest du im Thema <b>K1</b>.',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=3e^{2x}-x^2') + ' ab.', loesung: m("f'(x)=6e^{2x}-2x") + '.' },
    arten: [
      function (st) {                          /* a·e^x + Potenz */
        var a = ohneNull(-5, 5), c = ohneNull(-4, 4), n = aus([2, 3, 4]);
        var f = plusT(fk(a) + 'e^{x}', summe([[c, 'x' + H.hoch(n)]])), f1 = plusT(fk(a) + 'e^{x}', summe([[c * n, 'x' + H.hoch(n - 1)]]));
        return aufgabe(st, { text: 'Leite ab.', gegeben: 'f(x)=' + f,
          schritte: [S('e-Teil ableiten', 'Leite ' + m(fk(a) + 'e^{x}') + ' ab.', term({ praefix: '', loesung: fk(a) + 'e^{x}', bausteine: EB, roh: null })),
                     S('Potenz ableiten', 'Leite ' + m(summe([[c, 'x' + H.hoch(n)]])) + ' ab.', term({ praefix: '', loesung: summe([[c * n, 'x' + H.hoch(n - 1)]]), bausteine: EB }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Gib ' + m("f'(x)") + ' an.', praefix: "f'(x)=", loesung: f1, bausteine: EB }),
          tipps: [m("\\left(e^x\\right)'=e^x") + '. Der Faktor bleibt stehen.', 'Potenzregel: ' + m("\\left(x^n\\right)'=n\\cdot x^{n-1}") + '.'],
          weg: ["f'(x)=" + f1] });
      },
      function (st) {                          /* Kettenregel mit linearer innerer Funktion */
        var a = ohneNull(-4, 4), k = aus([-3, -2, 2, 3, 4, 0.5, -0.5]), c = ganz(-3, 3), e = eT(k, c);
        return aufgabe(st, { text: 'Leite mit der Kettenregel ab.', gegeben: 'f(x)=' + fk(a) + e,
          schritte: [S('Innere Ableitung', 'Leite den Exponenten ' + m(summe([[k, 'x'], [c, '']])) + ' ab.', wert({ praefix: '', loesung: k }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Multipliziere mit der inneren Ableitung.', praefix: "f'(x)=", loesung: fk(runde(a * k, 4)) + e, bausteine: EB, form: ['zusammengefasst'] }),
          tipps: ['Kettenregel: äußere Ableitung mal innere Ableitung.', m("f'(x)=" + kl(a) + '\\cdot ' + kl(k) + '\\cdot ' + e) + '.'],
          weg: ["f'(x)=" + kl(a) + '\\cdot ' + kl(k) + '\\cdot ' + e + '=' + fk(runde(a * k, 4)) + e] });
      },
      function (st) {                          /* Steigung im y-Achsenabschnitt */
        var a = ohneNull(-4, 4), k = aus([-3, -2, -1, 1, 2, 3]), b = ganz(-4, 4), e = eT(k, 0), f = plusT(fk(a) + e, summe([[b, 'x']]));
        var f1 = plusT(fk(a * k) + e, b ? String(b) : ''), w0 = a * k + b;
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen im Schnittpunkt mit der y-Achse.', gegeben: 'f(x)=' + f,
          schritte: [S('Ableitung', 'Bilde ' + m("f'(x)") + '.', term({ praefix: "f'(x)=", loesung: f1, bausteine: EB }))],
          ziel: wert({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=0') + ' ein.', praefix: "f'(0)=", loesung: w0 }),
          tipps: ['Der Schnittpunkt mit der y-Achse liegt bei ' + m('x=0') + '.', m('e^0=1') + '.'],
          weg: ["f'(x)=" + f1, "f'(0)=" + kl(a * k) + '\\cdot 1' + (b ? vz(b) : '') + '=' + w0] });
      }
    ]
  });

  /* ================= E3 Exponentialgleichungen ================= */
  A.thema('E3', {
    kurz: 'Der <b>natürliche Logarithmus</b> ' + m('\\ln') + ' ist die Umkehrung von ' + m('e^x') + ': ' + m('e^x=c') + ' hat die Lösung ' + m('x=\\ln(c)') + ' (für ' + m('c>0') + '). Vorgehen: Stelle die e-Potenz frei, wende ' + m('\\ln') + ' an, löse nach ' + m('x') + ' auf. Für andere Basen gilt ' + m('b^x=c\\ \\Leftrightarrow\\ x=\\frac{\\ln(c)}{\\ln(b)}') + '.',
    lk: 'Im LK auch die <b>ln-Funktion</b> selbst: ' + m("\\left(\\ln(x)\\right)'=\\frac{1}{x}") + ', und ' + m('\\ln(x)') + ' als Umkehrfunktion von ' + m('e^x') + '. Übungen dazu findest du im Thema <b>K6</b>.',
    beispiel: { aufgabe: 'Löse ' + m('3e^{2x}=12') + '.', loesung: m('e^{2x}=4') + ', ' + m('2x=\\ln(4)') + ', ' + m('x=\\frac{\\ln(4)}{2}\\approx 0{,}69') + '.' },
    arten: [
      function (st) {                          /* a·e^{kx} + b = c */
        var a = aus([1, 2, 3, 4, 5]), k = aus([1, 2, 3, -1, 0.5]), q = aus([2, 3, 4, 5, 6, 10]), b = muenze() ? 0 : ohneNull(-6, 6), c = a * q + b;
        var links = fk(a) + eT(k, 0) + (b ? vz(b) : ''), lnq = Math.log(q), x = lnq / k;
        return aufgabe(st, { text: 'Löse die Gleichung. Runde auf ' + stellen(2) + '.', gegeben: links + '=' + c,
          schritte: [S('e-Potenz freistellen', (b ? 'Bringe ' + m(b) + ' auf die andere Seite' + (a > 1 ? ' und teile durch ' + m(a) : '') : 'Teile durch ' + m(a)) + '.', wert({ praefix: eT(k, 0) + '=', loesung: q })),
                     S('Logarithmieren', 'Wende ' + m('\\ln') + ' auf beide Seiten an. Was steht rechts?', rund({ praefix: summe([[k, 'x']]) + '=', loesung: lnq }))],
          ziel: rund({ titel: 'x berechnen', frage: 'Löse nach ' + m('x') + ' auf und runde.', praefix: 'x\\approx', loesung: x }),
          tipps: [m('\\ln\\left(e^{z}\\right)=z') + '.', m(summe([[k, 'x']]) + '=\\ln(' + q + ')') + '.'],
          weg: [eT(k, 0) + '=' + q, summe([[k, 'x']]) + '=\\ln(' + q + ')\\approx ' + dez(lnq, 2), 'x\\approx ' + dez(x, 2)] });
      },
      function (st) {                          /* andere Basis */
        var b = aus([2, 3, 1.5, 1.05, 0.5, 0.8]), c = b > 1 ? aus([5, 10, 20, 100]) : aus([0.1, 0.2, 0.25]), x = Math.log(c) / Math.log(b);
        return aufgabe(st, { text: 'Löse die Gleichung mit dem Logarithmus. Runde auf ' + stellen(2) + '.', gegeben: dez(b) + '^{x}=' + dez(c),
          schritte: [S('Logarithmieren', 'Wende ' + m('\\ln') + ' an. Es gilt ' + m('x\\cdot\\ln(' + dez(b) + ')=\\ln(' + dez(c) + ')') + '. Berechne ' + m('\\ln(' + dez(c) + ')') + '.', rund({ praefix: '\\ln(' + dez(c) + ')\\approx', loesung: Math.log(c), bausteine: [] }, 3)),
                     S('ln der Basis', 'Berechne ' + m('\\ln(' + dez(b) + ')') + '.', rund({ praefix: '\\ln(' + dez(b) + ')\\approx', loesung: Math.log(b), bausteine: [] }, 3))],
          ziel: rund({ titel: 'x berechnen', frage: 'Teile und runde.', praefix: 'x\\approx', loesung: x }),
          tipps: [m('\\ln\\left(b^x\\right)=x\\cdot\\ln(b)') + '.', m('x=\\frac{\\ln(' + dez(c) + ')}{\\ln(' + dez(b) + ')}') + '.'],
          weg: ['x=\\frac{\\ln(' + dez(c) + ')}{\\ln(' + dez(b) + ')}\\approx ' + dez(x, 2)] });
      },
      function (st) {                          /* Schnittpunkt mit einer Parallelen zur x-Achse */
        var a = aus([2, 4, 5, 10]), k = aus([-1, -2, -0.5]), q = aus([2, 4, 5]), y = runde(a / q, 4), x = Math.log(1 / q) / k;
        return aufgabe(st, { text: 'An welcher Stelle hat der Graph von ' + m('f') + ' den Funktionswert ' + m(dez(y)) + '? Runde auf ' + stellen(2) + '.', gegeben: 'f(x)=' + a + eT(k, 0),
          schritte: [S('e-Potenz freistellen', 'Setze ' + m('f(x)=' + dez(y)) + ' und teile durch ' + m(a) + '.', zahl({ praefix: eT(k, 0) + '=', loesung: brTex(Br(1, q)) })),
                     S('Logarithmieren', 'Wende ' + m('\\ln') + ' an. Was steht rechts?', rund({ praefix: summe([[k, 'x']]) + '=', loesung: Math.log(1 / q) }))],
          ziel: rund({ titel: 'x berechnen', frage: 'Löse nach ' + m('x') + ' auf.', praefix: 'x\\approx', loesung: x }),
          tipps: [m(eT(k, 0) + '=\\frac{1}{' + q + '}') + '.', m('\\ln\\left(\\frac{1}{' + q + '}\\right)=-\\ln(' + q + ')') + '.'],
          weg: [eT(k, 0) + '=\\frac{1}{' + q + '}', summe([[k, 'x']]) + '=\\ln\\left(\\frac{1}{' + q + '}\\right)\\approx ' + dez(Math.log(1 / q), 2), 'x\\approx ' + dez(x, 2)] });
      }
    ]
  });

  /* ================= E4 Wachstums- und Zerfallsmodelle ================= */
  A.thema('E4', {
    kurz: 'Modelle mit der e-Funktion: <b>exponentielles Wachstum</b> ' + m('f(t)=a\\cdot e^{kt}') + ' (' + m('k>0') + ') oder <b>Zerfall</b> (' + m('k<0') + '). Verdopplungszeit ' + m('T_2=\\frac{\\ln(2)}{k}') + ', Halbwertszeit ' + m('T_{1/2}=\\frac{\\ln(2)}{\\left|k\\right|}') + '. <b>Begrenztes Wachstum</b> (zum Beispiel Abkühlung): ' + m('f(t)=S-c\\cdot e^{-kt}') + ' mit der Grenze ' + m('S') + '.' + ' Jede Funktion ' + m('a\\cdot q^t') + ' lässt sich als ' + m('a\\cdot e^{\\ln(q)\\cdot t}') + ' schreiben, also ' + m('k=\\ln(q)') + '. Für ' + m('f(t)=a\\cdot e^{kt}') + ' gilt ' + m("f'(t)=k\\cdot f(t)") + ': Die Änderungsrate ist proportional zum Bestand.',
    beispiel: { aufgabe: 'Halbwertszeit von ' + m('f(t)=100\\cdot e^{-0{,}2t}') + '.', loesung: m('e^{-0{,}2t}=\\frac{1}{2}') + ', ' + m('t=\\frac{\\ln(0{,}5)}{-0{,}2}\\approx 3{,}47') + '.' },
    arten: [
      function (st) {                          /* Halbwertszeit / Verdopplungszeit */
        var zer = muenze(), k = zer ? -aus([0.05, 0.1, 0.2, 0.25, 0.5]) : aus([0.02, 0.04, 0.1, 0.2, 0.3]), a = aus([50, 100, 200, 500]);
        var ziel = zer ? 0.5 : 2, T = Math.log(ziel) / k, wort = zer ? 'Halbwertszeit' : 'Verdopplungszeit';
        return aufgabe(st, { text: 'Ein Bestand wird durch ' + m('f(t)=' + a + '\\cdot ' + eT(k, 0, 't')) + ' beschrieben (' + m('t') + ' in Jahren). Berechne die ' + wort + '. Runde auf ' + stellen(2) + '.',
          schritte: [S('Ansatz', 'Für welchen Wert von ' + m(eT(k, 0, 't')) + ' ist der Bestand ' + (zer ? 'halbiert' : 'verdoppelt') + '?', wert({ praefix: eT(k, 0, 't') + '=', loesung: ziel })),
                     S('Logarithmieren', 'Wende ' + m('\\ln') + ' an. Was steht rechts?', rund({ praefix: summe([[k, 't']]) + '=', loesung: Math.log(ziel) }))],
          ziel: rund({ titel: wort + ' berechnen', frage: 'Löse nach ' + m('t') + ' auf.', praefix: 't\\approx', loesung: T, einheit: 'Jahre' }),
          tipps: [zer ? 'Halbiert: ' + m('a\\cdot e^{kt}=\\frac{a}{2}') + ', also ' + m('e^{kt}=0{,}5') + '.' : 'Verdoppelt: ' + m('a\\cdot e^{kt}=2a') + ', also ' + m('e^{kt}=2') + '.', m('t=\\frac{\\ln(' + dez(ziel) + ')}{' + dez(k) + '}') + '.'],
          weg: [eT(k, 0, 't') + '=' + dez(ziel), 't=\\frac{\\ln(' + dez(ziel) + ')}{' + dez(k) + '}\\approx ' + dez(T, 2)] });
      },
      function (st) {                          /* Wachstumskonstante aus zwei Werten */
        var a = aus([100, 200, 500, 1000]), q = aus([2, 3, 4, 1.5]), t1 = aus([2, 4, 5, 10]), y1 = a * q, k = Math.log(q) / t1;
        return aufgabe(st, { text: 'Eine Population hat zu Beginn ' + a + ' Tiere, nach ' + t1 + ' Jahren sind es ' + dez(y1) + '. Bestimme ' + m('k') + ' im Modell ' + m('f(t)=' + a + '\\cdot e^{kt}') + '. Runde auf ' + stellen(3) + '.',
          schritte: [S('Ansatz', 'Setze ' + m('f(' + t1 + ')=' + dez(y1)) + ' und teile durch ' + m(a) + '.', wert({ praefix: 'e^{' + t1 + 'k}=', loesung: q })),
                     S('Logarithmieren', 'Wende ' + m('\\ln') + ' an. Was steht rechts?', rund({ praefix: t1 + 'k=', loesung: Math.log(q) }, 3))],
          ziel: rund({ titel: 'k berechnen', frage: 'Teile durch ' + m(t1) + ' und runde.', praefix: 'k\\approx', loesung: k }, 3),
          tipps: [m(a + '\\cdot e^{' + t1 + 'k}=' + dez(y1)) + '.', m('k=\\frac{\\ln(' + dez(q) + ')}{' + t1 + '}') + '.'],
          weg: ['e^{' + t1 + 'k}=' + dez(q), 'k=\\frac{\\ln(' + dez(q) + ')}{' + t1 + '}\\approx ' + dez(k, 3)] });
      },
      function (st) {                          /* Abkühlung: begrenzte Abnahme */
        var U = aus([18, 20, 22]), c = aus([60, 70, 80]), k = aus([0.05, 0.1, 0.08]), Z = U + aus([10, 20, 30]);
        var q = Br(Z - U, c), t = Math.log((Z - U) / c) / -k;
        return aufgabe(st, { text: 'Die Temperatur eines Tees ist ' + m('T(t)=' + U + '+' + c + '\\cdot ' + eT(-k, 0, 't')) + ' (' + m('t') + ' in Minuten, ' + m('T') + ' in °C). Wann ist der Tee auf ' + Z + ' °C abgekühlt? Runde auf ' + stellen(1) + '.',
          schritte: [S('e-Potenz freistellen', 'Setze ' + m('T(t)=' + Z) + ', ziehe ' + m(U) + ' ab und teile durch ' + m(c) + '. Gib den gekürzten Bruch an.', zahl({ praefix: eT(-k, 0, 't') + '=', loesung: brTex(q) })),
                     S('Logarithmieren', 'Wende ' + m('\\ln') + ' an. Was steht rechts? Runde auf drei Nachkommastellen.', rund({ praefix: summe([[-k, 't']]) + '=', loesung: Math.log(q.n / q.d) }, 3))],
          ziel: rund({ titel: 'Zeit berechnen', frage: 'Löse nach ' + m('t') + ' auf.', praefix: 't\\approx', loesung: t, einheit: 'min' }, 1),
          tipps: [m(eT(-k, 0, 't') + '=\\frac{' + (Z - U) + '}{' + c + '}') + '.', m('t=\\frac{\\ln\\left(' + brTex(q) + '\\right)}{' + dez(-k) + '}') + '.'],
          weg: [eT(-k, 0, 't') + '=' + brTex(q), summe([[-k, 't']]) + '=\\ln\\left(' + brTex(q) + '\\right)', 't\\approx ' + dez(t, 1) + '\\ \\text{min}'] });
      },
      function (st) {                          /* a·q^t in a·e^(kt) umschreiben */
        var a = aus([50, 100, 200, 500]), q = aus([1.05, 1.1, 1.2, 1.5, 2, 0.9, 0.8, 0.5]), k = Math.log(q);
        return aufgabe(st, { text: 'Ein Bestand wird durch ' + m('f(t)=' + a + '\\cdot ' + dez(q) + '^t') + ' beschrieben. Schreibe ihn in der Form ' + m('f(t)=' + a + '\\cdot e^{kt}') + '. Runde ' + m('k') + ' auf ' + stellen(3) + '.',
          schritte: [S('Ansatz', 'Was muss für ' + m('k') + ' gelten?', wahl({ optionen: [{ tex: 'e^{k}=' + dez(q) }, { tex: 'k=e^{' + dez(q) + '}' }, { tex: 'k=' + dez(q) + '-1' }] }))],
          ziel: rund({ titel: 'k berechnen', frage: 'Wende ' + m('\\ln') + ' an und runde.', praefix: 'k=\\ln(' + dez(q) + ')\\approx', loesung: k }, 3),
          tipps: ['Jede positive Zahl lässt sich als e-Potenz schreiben: ' + m('q=e^{\\ln(q)}') + '. Also ist ' + m('q^t=e^{\\ln(q)\\cdot t}') + '.', m('k=\\ln(' + dez(q) + ')') + '. ' + (q < 1 ? 'Bei Abnahme ist ' + m('k') + ' negativ.' : 'Bei Wachstum ist ' + m('k') + ' positiv.')],
          weg: [dez(q) + '=e^{\\ln(' + dez(q) + ')}', 'k=\\ln(' + dez(q) + ')\\approx ' + dez(k, 3), 'f(t)\\approx ' + a + '\\cdot e^{' + dez(k, 3) + 't}'] });
      },
      function (st) {                          /* Änderungsrate proportional zum Bestand */
        var a = aus([100, 200, 500]), k = aus([0.02, 0.05, 0.1, 0.2, -0.05, -0.1]), B = aus([300, 400, 600, 800, 1000]);
        if (k < 0) B = aus([20, 50, 80]);
        return aufgabe(st, { text: 'Ein Bestand wird durch ' + m('f(t)=' + a + '\\cdot ' + eT(k, 0, 't')) + ' beschrieben (' + m('t') + ' in Jahren). Wie groß ist die momentane Änderungsrate in dem Moment, in dem der Bestand ' + B + ' beträgt?',
          schritte: [S('Ableitung', 'Leite ' + m('f') + ' ab.', term({ praefix: "f'(t)=", loesung: dez(runde(a * k, 6)) + eT(k, 0, 't'), variable: 't', bausteine: ['t', 'ehoch', 'bruch'] })),
                     S('Zusammenhang erkennen', 'Vergleiche ' + m("f'(t)") + ' mit ' + m('f(t)') + '. Was gilt?', wahl({ optionen: [{ tex: "f'(t)=" + dez(k) + '\\cdot f(t)' }, { tex: "f'(t)=f(t)" }, { tex: "f'(t)=" + a + '\\cdot f(t)' }] }))],
          ziel: wert({ titel: 'Änderungsrate berechnen', frage: 'Setze ' + m('f(t)=' + B) + ' ein.', praefix: "f'(t)=", loesung: runde(k * B, 6), einheit: 'pro Jahr' }),
          tipps: ['Bei exponentiellem Wachstum ist die Änderungsrate proportional zum Bestand: ' + m("f'(t)=k\\cdot f(t)") + '.', m("f'(t)=" + dez(k) + '\\cdot ' + B) + '.'],
          weg: ["f'(t)=" + dez(runde(a * k, 6)) + eT(k, 0, 't') + '=' + dez(k) + '\\cdot f(t)', "f'(t)=" + dez(k) + '\\cdot ' + B + '=' + dez(runde(k * B, 6))] });
      }
    ]
  });

  /* ================= E5 Zusammengesetzte Funktionen ================= */
  A.thema('E5', {
    kurz: 'Bei Funktionen wie ' + m('f(x)=(x+a)\\cdot e^x') + ' nutzt du die <b>Produktregel</b> und klammerst ' + m('e^x') + ' aus: ' + m("f'(x)=(x+a+1)\\cdot e^x") + '. Weil ' + m('e^x') + ' nie 0 ist, ist ein Produkt mit ' + m('e^x') + ' genau dann 0, wenn der andere Faktor 0 ist (<b>Satz vom Nullprodukt</b>).',
    beispiel: { aufgabe: 'Extremstelle von ' + m('f(x)=x\\cdot e^{-x}') + '.', loesung: m("f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}=0") + ', also ' + m('x=1') + '. Hochpunkt ' + m('(1\\,|\\,e^{-1})') + '.' },
    arten: [
      function (st) {                          /* Produktregel mit e^x */
        var b = aus([1, 2, -1, 3]), a; do { a = ohneNull(-4, 4); } while (a + b === 0); var u = poly([b, a]), f1 = '\\left(' + poly([b, a + b]) + '\\right)e^{x}';
        return aufgabe(st, { text: 'Leite mit der Produktregel ab und klammere ' + m('e^x') + ' aus.', gegeben: 'f(x)=\\left(' + u + '\\right)e^{x}',
          schritte: [S("Erster Teil u'·v", 'Berechne ' + m("u'(x)\\cdot v(x)") + '.', term({ praefix: "u'(x)\\cdot v(x)=", loesung: fk(b) + 'e^{x}', bausteine: EB })),
                     S("Zweiter Teil u·v'", 'Berechne ' + m("u(x)\\cdot v'(x)") + '.', term({ praefix: "u(x)\\cdot v'(x)=", loesung: '\\left(' + u + '\\right)e^{x}', bausteine: EB }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Addiere und klammere ' + m('e^x') + ' aus.', praefix: "f'(x)=", loesung: f1, bausteine: EB, form: ['produkt'], roh: fk(b) + 'e^{x}+\\left(' + u + '\\right)e^{x}' }),
          tipps: [m("u(x)=" + u + ',\\ u\'(x)=' + b + ',\\ v(x)=v\'(x)=e^x') + '.', m("f'(x)=" + b + 'e^x+\\left(' + u + '\\right)e^x') + '.'],
          weg: ["f'(x)=" + fk(b) + 'e^{x}+\\left(' + u + '\\right)e^{x}=' + f1] });
      },
      function (st) {                          /* Nullstelle und Extremstelle */
        var a = ohneNull(-3, 3);
        return aufgabe(st, { text: 'Bestimme die Nullstelle und die Extremstelle von ' + m('f') + '.', gegeben: 'f(x)=' + poly([1, a]).replace(/^/, '\\left(') + '\\right)e^{x}',
          schritte: [S('Satz vom Nullprodukt', 'Warum musst du nur ' + m(poly([1, a]) + '=0') + ' lösen?', wahl({ optionen: [{ html: 'Weil ' + m('e^x') + ' nie 0 ist.' }, { html: 'Weil ' + m('e^x') + ' immer 1 ist.' }, { html: 'Weil ' + m('e^x') + ' für ' + m('x<0') + ' negativ ist.' }] })),
                     S('Nullstelle', 'Gib die Nullstelle an.', wert({ praefix: 'x_N=', loesung: -a }))],
          ziel: wert({ titel: 'Extremstelle', frage: 'Es gilt ' + m("f'(x)=\\left(" + poly([1, a + 1]) + '\\right)e^{x}') + '. Wo ist ' + m("f'(x)=0") + '?', praefix: 'x_E=', loesung: -a - 1 }),
          tipps: [m('e^x>0') + ' für alle ' + m('x') + '.', m("f'(x)=\\left(" + poly([1, a + 1]) + '\\right)e^{x}=0') + ' liefert ' + m(poly([1, a + 1]) + '=0') + '.'],
          weg: ['x_N=' + (-a), "f'(x)=\\left(" + poly([1, a + 1]) + '\\right)e^{x}=0\\ \\Rightarrow\\ x_E=' + (-a - 1)] });
      },
      function (st) {                          /* Hochpunkt von c·x·e^{-x} */
        var c = aus([1, 2, 3, 4, 5, 10]), f1 = (c === 1 ? '' : c) + '\\left(1-x\\right)e^{-x}', y = c / Math.E;
        var bild = Grafik.plot({ x: [-1, 6], y: [-1, Math.max(3, Math.ceil(y) + 1)], einheit: 34, kurven: [{ f: function (x) { return c * x * Math.exp(-x); } }], titel: 'Graph von f' });
        return aufgabe(st, { text: 'Bestimme den Hochpunkt des Graphen. Runde die y-Koordinate auf ' + stellen(2) + '.', gegeben: 'f(x)=' + (c === 1 ? '' : c) + 'x\\cdot e^{-x}', bild: bild,
          schritte: [S('Ableitung', 'Bilde ' + m("f'(x)") + ' mit Produkt- und Kettenregel.', term({ praefix: "f'(x)=", loesung: f1, bausteine: EB })),
                     S('Extremstelle', 'Löse ' + m("f'(x)=0") + '.', wert({ praefix: 'x=', loesung: 1 }))],
          ziel: rund({ titel: 'y-Koordinate', frage: 'Berechne ' + m('f(1)') + '.', praefix: 'f(1)\\approx', loesung: y, bausteine: ['e', 'bruch', 'ehoch'] }),
          tipps: [m("\\left(e^{-x}\\right)'=-e^{-x}") + '. Also ' + m("f'(x)=" + c + 'e^{-x}-' + c + 'xe^{-x}') + '.', m('f(1)=' + c + '\\cdot e^{-1}') + '.'],
          weg: ["f'(x)=" + f1, 'x=1', 'f(1)=' + c + 'e^{-1}\\approx ' + dez(y, 2)] });
      }
    ]
  });

  /* ================= E6 Integrale mit der e-Funktion ================= */
  A.thema('E6', {
    kurz: 'Eine Stammfunktion von ' + m('e^x') + ' ist ' + m('e^x') + '. Bei linearer innerer Funktion teilst du durch die innere Ableitung: ' + m('e^{kx}\\to\\frac{1}{k}e^{kx}') + '. Damit berechnest du Integrale und Flächen wie gewohnt mit ' + m('F(b)-F(a)') + '.' + ' Eine vorgelegte Stammfunktion ' + m('F') + ' weist du nach, indem du ableitest: Es muss ' + m("F'=f") + ' gelten.',
    lk: 'Im LK auch <b>uneigentliche Integrale</b>, zum Beispiel ' + m('\\int_0^{\\infty}e^{-x}\\,\\mathrm{d}x=\\lim_{b\\to\\infty}\\left(1-e^{-b}\\right)=1') + ', und Rotationsvolumen ' + m('V=\\pi\\int_a^b f(x)^2\\,\\mathrm{d}x') + '. Übungen dazu findest du im Thema <b>K3</b>.',
    beispiel: { aufgabe: 'Berechne ' + m('\\int_0^1 2e^{2x}\\,\\mathrm{d}x') + '.', loesung: m('\\left[e^{2x}\\right]_0^1=e^2-1\\approx 6{,}39') + '.' },
    arten: [
      function (st) {                          /* Stammfunktion */
        var a = ohneNull(-6, 6), k = aus([2, 3, -1, -2, 0.5]), c = ohneNull(-4, 4), e = eT(k, 0);
        var Fe = brTex(Br(a * (k === 0.5 ? 2 : 1), k === 0.5 ? 1 : k)); Fe = (Fe === '1' ? '' : Fe === '-1' ? '-' : Fe) + e;
        var hb = Br(c, 2), Fx = (hb.n < 0 ? '-' : '') + (Math.abs(hb.n) === hb.d ? '' : brTex(Br(Math.abs(hb.n), hb.d))) + 'x^2';
        return aufgabe(st, { text: 'Bestimme eine Stammfunktion.', gegeben: 'f(x)=' + plusT(fk(a) + e, summe([[c, 'x']])),
          schritte: [S('e-Teil integrieren', 'Bestimme eine Stammfunktion von ' + m(fk(a) + e) + '.', term({ art: 'stamm', praefix: '', loesung: Fe, bausteine: EB }))],
          ziel: term({ titel: 'Stammfunktion angeben', art: 'stamm', frage: 'Gib ' + m('F(x)') + ' an.', praefix: 'F(x)=', loesung: plusT(Fe, Fx), bausteine: EB }),
          tipps: [m('e^{kx}\\to\\frac{1}{k}e^{kx}') + '. Probe durch Ableiten.', m(summe([[c, 'x']]) + '\\to') + ' Potenzregel.'],
          weg: ['F(x)=' + plusT(Fe, Fx)] });
      },
      function (st) {                          /* bestimmtes Integral */
        var a = aus([1, 2, 3, 4, 5]), b = aus([1, 2, 3]), v = a * (Math.exp(b) - 1);
        return aufgabe(st, { text: 'Berechne das Integral. Runde auf ' + stellen(2) + '.', gegeben: '\\int_{0}^{' + b + '}' + fk(a) + 'e^{x}\\,\\mathrm{d}x',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion.', term({ art: 'stamm', praefix: 'F(x)=', loesung: fk(a) + 'e^{x}', bausteine: EB })),
                     S('Grenzen einsetzen', 'Setze ein. Gib den exakten Wert an.', zahl({ praefix: 'F(' + b + ')-F(0)=', loesung: a + '\\left(e^{' + b + '}-1\\right)', form: [], bausteine: ['ehoch', 'e', 'bruch'] }))],
          ziel: rund({ titel: 'Runden', frage: 'Runde auf ' + stellen(2) + '.', praefix: '\\approx', loesung: v, bausteine: [] }),
          tipps: [m('F(x)=' + fk(a) + 'e^x') + '.', m('F(0)=' + a + '\\cdot e^0=' + a) + '.'],
          weg: ['\\left[' + fk(a) + 'e^{x}\\right]_0^{' + b + '}=' + fk(a) + 'e^{' + b + '}-' + a + '\\approx ' + dez(v, 2)] });
      },
      function (st) {                          /* Mittelwert einer Abnahme */
        var a = aus([10, 20, 40]), k = aus([0.5, 1, 2]), T = aus([1, 2, 4]), I = a / k * (1 - Math.exp(-k * T)), mw = I / T;
        return aufgabe(st, { text: 'Die Leistung einer Solaranlage am Abend wird durch ' + m('P(t)=' + a + '\\cdot ' + eT(-k, 0, 't')) + ' beschrieben (' + m('t') + ' in Stunden, ' + m('P') + ' in kW). Berechne die mittlere Leistung in den ersten ' + T + ' Stunden. Runde auf ' + stellen(2) + '.',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m('P') + '.', term({ art: 'stamm', praefix: 'F(t)=', loesung: brTex(Br(-a * (k === 0.5 ? 2 : 1), k === 0.5 ? 1 : k)) + eT(-k, 0, 't'), variable: 't', nachVariable: 't', bausteine: ['t', 'ehoch', 'bruch'] })),
                     S('Integral', 'Berechne ' + m('\\int_0^{' + T + '}P(t)\\,\\mathrm{d}t') + '.', rund({ praefix: '\\int_0^{' + T + '}P(t)\\,\\mathrm{d}t\\approx', loesung: I }))],
          ziel: rund({ titel: 'Mittelwert', frage: 'Teile durch die Länge des Zeitraums.', praefix: '\\overline{P}\\approx', loesung: mw, einheit: 'kW' }),
          tipps: [m('e^{-kt}\\to-\\frac{1}{k}e^{-kt}') + '.', m('\\overline{P}=\\frac{1}{' + T + '}\\int_0^{' + T + '}P(t)\\,\\mathrm{d}t') + '.'],
          weg: ['\\int_0^{' + T + '}P(t)\\,\\mathrm{d}t\\approx ' + dez(I, 2), '\\overline{P}\\approx ' + dez(mw, 2) + '\\ \\text{kW}'] });
      },
      function (st) {                          /* vorgelegte Stammfunktion nachweisen */
        var k = aus([1, -1, 2]), a = aus([1, 2, -1, 3]), b = ganz(-3, 3), c1 = k * a, c0 = a + k * b, richtig = muenze(), g0 = richtig ? c0 : c0 + aus([-2, -1, 1, 2]);
        var e = eT(k, 0), F = '\\left(' + poly([a, b]) + '\\right)' + e, f = '\\left(' + poly([c1, g0]) + '\\right)' + e, F1 = '\\left(' + poly([c1, c0]) + '\\right)' + e;
        return aufgabe(st, { text: 'Prüfe, ob ' + m('F') + ' eine Stammfunktion von ' + m('f') + ' ist.', gegeben: H.untereinander(['F(x)=' + F, 'f(x)=' + f]),
          schritte: [S('F ableiten', 'Leite ' + m('F') + ' mit der Produktregel ab und klammere ' + m(e) + ' aus.', term({ praefix: "F'(x)=", loesung: F1, bausteine: EB, bereich: { x: [-1.5, 1.5] } }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, F′ = f. F ist eine Stammfunktion von f.', ok: g0 === c0 }, { html: 'Nein, F′ ist nicht gleich f.', ok: g0 !== c0 }] }), 'Vergleichen', 'Vergleiche ' + m("F'(x)") + ' mit ' + m('f(x)') + '.'),
          tipps: ['Eine vorgelegte Stammfunktion weist du durch Ableiten nach: Es muss ' + m("F'=f") + ' gelten.', 'Produktregel: ' + m("\\left(u\\cdot v\\right)'=u'v+uv'") + ' mit ' + m('u=' + poly([a, b])) + ' und ' + m('v=' + e) + '.'],
          weg: ["F'(x)=" + a + '\\cdot ' + e + '+\\left(' + poly([a, b]) + '\\right)\\cdot ' + (k === 1 ? '' : kl(k) + '\\cdot ') + e + '=' + F1, { text: g0 === c0 ? 'F′ stimmt mit f überein.' : 'F′ stimmt nicht mit f überein.' }] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
