/* Aufgaben – EF, Bereich „Vektoren und Geraden“: V1 bis V5
   Vektoren werden mit dem Vektor-Baustein eingegeben (art 'vektor'). */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, vzv = function (c, v) { return c === 1 ? '+' + v : c === -1 ? '-' + v : vz(c) + v; }, m = H.m, Br = H.Br, brTex = H.brTex,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function jaNein(ja) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }); }

  /* ---------- Vektoren ---------- */
  function vT(v) { return '\\begin{pmatrix}' + v.map(function (x) { return dez(x, 4); }).join('\\\\') + '\\end{pmatrix}'; }
  function pT(name, v) { return name + '(' + v.map(function (x) { return dez(x, 4); }).join('\\,|\\,') + ')'; }
  function plus(a, b) { return a.map(function (x, i) { return x + b[i]; }); }
  function minus(a, b) { return a.map(function (x, i) { return x - b[i]; }); }
  function mal(k, a) { return a.map(function (x) { return H.runde(k * x, 6); }); }
  function skal(a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); }
  function zufallsV(g) { g = g || 5; return [ganz(-g, g), ganz(-g, g), ganz(-g, g)]; }
  function nichtNull(g) { var v; do { v = zufallsV(g); } while (!v[0] && !v[1] && !v[2]); return v; }
  function kollinear(a, b) { return a[1] * b[2] - a[2] * b[1] === 0 && a[2] * b[0] - a[0] * b[2] === 0 && a[0] * b[1] - a[1] * b[0] === 0; }
  /* Eingabe eines Vektors; o.parallel: jedes Vielfache zählt (Richtungs-, Normalenvektor) */
  function vek(o) { var a = { typ: 'term', art: 'vektor', bausteine: ['vektor'], variable: null, praefix: '=', tipps: [], weg: [] }; for (var k in o) a[k] = o[k]; return a; }
  var LAENGEN = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7], [3, 4, 12], [6, 6, 7], [2, 10, 11], [1, 2, 2], [2, 2, 1]];
  function laengenV() { var v = mische(aus(LAENGEN)).map(function (x) { return muenze() ? -x : x; }); return v; }
  H.vek = vek; H.vT = vT; H.pT = pT; H.vplus = plus; H.vminus = minus; H.vmal = mal; H.skal = skal; H.zufallsV = zufallsV; H.nichtNull = nichtNull; H.kollinear = kollinear; H.laengenV = laengenV;
  var K3 = ['x', 'y', 'z'];

  /* ================= V1 Punkte und Vektoren im Raum ================= */
  A.thema('V1', {
    kurz: 'Im räumlichen Koordinatensystem hat jeder Punkt drei Koordinaten: ' + m('P(x\\,|\\,y\\,|\\,z)') + '. Ein Vektor beschreibt eine Verschiebung und wird als Spalte geschrieben. Der Verbindungsvektor von ' + m('A') + ' nach ' + m('B') + ' ist „Spitze minus Fuß“: ' + m('\\overrightarrow{AB}=\\vec{b}-\\vec{a}') + '. Der Ortsvektor ' + m('\\vec{p}') + ' eines Punktes ' + m('P') + ' zeigt vom Ursprung zu ' + m('P') + '.',
    beispiel: { aufgabe: 'Bestimme ' + m('\\overrightarrow{AB}') + ' für ' + m('A(1\\,|\\,2\\,|\\,-3)') + ' und ' + m('B(4\\,|\\,0\\,|\\,5)') + '.', loesung: m('\\overrightarrow{AB}=\\begin{pmatrix}4-1\\\\0-2\\\\5-(-3)\\end{pmatrix}=\\begin{pmatrix}3\\\\-2\\\\8\\end{pmatrix}') },
    arten: [
      function (st) {                          /* Verbindungsvektor */
        var a = zufallsV(), b = zufallsV(), d = minus(b, a);
        return aufgabe(st, { text: 'Bestimme den Verbindungsvektor ' + m('\\overrightarrow{AB}') + ' für ' + m(pT('A', a)) + ' und ' + m(pT('B', b)) + '.',
          schritte: K3.map(function (k, i) { return S(k + '-Koordinate', 'Rechne ' + k + '-Koordinate von ' + m('B') + ' minus ' + k + '-Koordinate von ' + m('A') + '.', wert({ praefix: b[i] + '-' + kl(a[i]) + '=', loesung: d[i] })); }),
          ziel: vek({ titel: 'Vektor aufschreiben', frage: 'Schreibe die drei Ergebnisse als Spaltenvektor.', praefix: '\\overrightarrow{AB}=', loesung: vT(d) }),
          tipps: ['„Spitze minus Fuß“: ' + m('\\overrightarrow{AB}=\\vec{b}-\\vec{a}') + '.', 'Rechne jede Koordinate einzeln: zum Beispiel ' + m(b[0] + '-' + kl(a[0]) + '=' + d[0]) + '.'],
          weg: ['\\overrightarrow{AB}=\\begin{pmatrix}' + K3.map(function (k, i) { return b[i] + '-' + kl(a[i]); }).join('\\\\') + '\\end{pmatrix}=' + vT(d)] });
      },
      function (st) {                          /* Endpunkt einer Verschiebung */
        var a = zufallsV(), v = nichtNull(4), b = plus(a, v);
        return aufgabe(st, { text: 'Der Punkt ' + m(pT('A', a)) + ' wird um den Vektor ' + m('\\vec{v}=' + vT(v)) + ' verschoben. Gib den Ortsvektor des Bildpunkts ' + m('B') + ' an.',
          schritte: [S('Ansatz wählen', 'Wie erhältst du den Ortsvektor von ' + m('B') + '?', wahl({ optionen: [{ tex: '\\vec{b}=\\vec{a}+\\vec{v}' }, { tex: '\\vec{b}=\\vec{v}-\\vec{a}' }, { tex: '\\vec{b}=\\vec{a}-\\vec{v}' }] }))],
          ziel: vek({ titel: 'Ortsvektor berechnen', frage: 'Addiere koordinatenweise.', praefix: '\\vec{b}=', loesung: vT(b) }),
          tipps: ['Verschieben heißt: den Vektor addieren.', 'Rechne ' + m('\\vec{a}+\\vec{v}') + ' Koordinate für Koordinate.'],
          weg: ['\\vec{b}=' + vT(a) + '+' + vT(v) + '=' + vT(b), { text: 'Der Bildpunkt ist B(' + b.map(dezText).join(' | ') + ').' }] });
      },
      function (st) {                          /* Lage eines Punktes erkennen */
        var art = ganz(0, 4), p = [ohneNull(-6, 6), ohneNull(-6, 6), ohneNull(-6, 6)];
        if (art === 0) p[2] = 0; else if (art === 1) p[0] = 0; else if (art === 2) p[1] = 0; else if (art === 3) { p[1] = 0; p[2] = 0; } else { p[0] = 0; p[1] = 0; }
        var L = ['in der x-y-Ebene', 'in der y-z-Ebene', 'in der x-z-Ebene', 'auf der x-Achse', 'auf der z-Achse'];
        var NULL = ['nur die z-Koordinate', 'nur die x-Koordinate', 'nur die y-Koordinate', 'die y- und die z-Koordinate', 'die x- und die y-Koordinate'];
        var andere = mische([0, 1, 2, 3, 4].filter(function (i) { return i !== art; })).slice(0, 3);
        return aufgabe(st, { text: 'Wo liegt der Punkt ' + m(pT('P', p)) + '?',
          schritte: [S('Nullen suchen', 'Welche Koordinaten von ' + m('P') + ' sind 0?', wahl({ optionen: [{ html: NULL[art] }].concat(andere.slice(0, 2).map(function (i) { return { html: NULL[i] }; })) }))],
          ziel: mitTitel(wahl({ optionen: [{ html: 'P liegt ' + L[art] + '.' }].concat(andere.map(function (i) { return { html: 'P liegt ' + L[i] + '.' }; })) }), 'Lage angeben', 'Wo liegt der Punkt?'),
          tipps: ['Ist die z-Koordinate 0, liegt der Punkt in der x-y-Ebene (dem „Boden“).', 'Sind zwei Koordinaten 0, liegt der Punkt auf der Achse der dritten Koordinate.'],
          weg: [{ text: 'Bei P ' + (NULL[art].indexOf(' und ') >= 0 ? 'sind ' : 'ist ') + NULL[art] + ' gleich 0. Also liegt P ' + L[art] + '.' }] });
      }
    ]
  });

  /* ================= V2 Rechnen mit Vektoren ================= */
  A.thema('V2', {
    kurz: 'Vektoren addierst und subtrahierst du koordinatenweise. Bei der Multiplikation mit einer Zahl (Skalar) wird jede Koordinate mit der Zahl multipliziert: Der Pfeil wird gestreckt, bei negativer Zahl umgedreht. Eine Summe von Vielfachen wie ' + m('2\\vec{a}-3\\vec{b}') + ' heißt Linearkombination. Den Mittelpunkt einer Strecke erhältst du mit ' + m('\\vec{m}=\\frac{1}{2}(\\vec{a}+\\vec{b})') + '.' + ' Ein Punkt ' + m('T') + ', der ' + m('\\overline{AB}') + ' im Verhältnis ' + m('k:l') + ' teilt, hat den Ortsvektor ' + m('\\vec{t}=\\vec{a}+\\frac{k}{k+l}\\cdot\\overrightarrow{AB}') + '.',
    beispiel: { aufgabe: 'Berechne ' + m('2\\vec{a}-\\vec{b}') + ' für ' + m('\\vec{a}=\\begin{pmatrix}1\\\\0\\\\3\\end{pmatrix}') + ' und ' + m('\\vec{b}=\\begin{pmatrix}4\\\\-1\\\\2\\end{pmatrix}') + '.', loesung: m('\\begin{pmatrix}2\\\\0\\\\6\\end{pmatrix}-\\begin{pmatrix}4\\\\-1\\\\2\\end{pmatrix}=\\begin{pmatrix}-2\\\\1\\\\4\\end{pmatrix}') },
    arten: [
      function (st) {                          /* Linearkombination */
        var a = zufallsV(4), b = zufallsV(4), r = aus([2, 3, -2]), s = aus([2, 3, -1, -3]), ra = mal(r, a), sb = mal(s, b), e = plus(ra, sb);
        var ausdr = r + '\\vec{a}' + (s < 0 ? '-' : '+') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + '\\vec{b}';
        return aufgabe(st, { text: 'Berechne ' + m(ausdr) + ' für ' + m('\\vec{a}=' + vT(a)) + ' und ' + m('\\vec{b}=' + vT(b)) + '.',
          schritte: [S('Ersten Vektor vervielfachen', 'Berechne ' + m(r + '\\vec{a}') + '.', vek({ praefix: r + '\\vec{a}=', loesung: vT(ra) })),
                     S('Zweiten Vektor vervielfachen', 'Berechne ' + m(s + '\\vec{b}') + '.', vek({ praefix: (s === -1 ? '-' : s) + '\\vec{b}=', loesung: vT(sb) }))],
          ziel: vek({ titel: 'Addieren', frage: 'Addiere die beiden Vektoren koordinatenweise.', praefix: ausdr + '=', loesung: vT(e) }),
          tipps: ['Multipliziere zuerst jede Koordinate mit der Zahl davor.', 'Addiere dann ' + m(vT(ra)) + ' und ' + m(vT(sb)) + ' koordinatenweise.'],
          weg: [ausdr + '=' + vT(ra) + '+' + vT(sb) + '=' + vT(e)] });
      },
      function (st) {                          /* Mittelpunkt */
        var a = zufallsV(), b, M;
        do { b = zufallsV(); } while ((a[0] + b[0]) % 2 || (a[1] + b[1]) % 2 || (a[2] + b[2]) % 2 || (a[0] === b[0] && a[1] === b[1] && a[2] === b[2]));
        M = mal(0.5, plus(a, b));
        return aufgabe(st, { text: 'Bestimme den Mittelpunkt ' + m('M') + ' der Strecke von ' + m(pT('A', a)) + ' nach ' + m(pT('B', b)) + '. Gib seinen Ortsvektor an.',
          schritte: [S('Ortsvektoren addieren', 'Berechne ' + m('\\vec{a}+\\vec{b}') + '.', vek({ praefix: '\\vec{a}+\\vec{b}=', loesung: vT(plus(a, b)) }))],
          ziel: vek({ titel: 'Halbieren', frage: 'Multipliziere mit ' + m('\\frac{1}{2}') + '.', praefix: '\\vec{m}=', loesung: vT(M) }),
          tipps: [m('\\vec{m}=\\frac{1}{2}\\left(\\vec{a}+\\vec{b}\\right)') + '.', 'Jede Koordinate von ' + m('M') + ' ist der Mittelwert der Koordinaten von ' + m('A') + ' und ' + m('B') + '.'],
          weg: ['\\vec{m}=\\frac{1}{2}' + vT(plus(a, b)) + '=' + vT(M)] });
      },
      function (st) {                          /* vierter Punkt eines Parallelogramms */
        var a = zufallsV(4), b = plus(a, nichtNull(4)), c, d;
        do { c = plus(b, nichtNull(4)); } while (kollinear(minus(b, a), minus(c, b)));
        d = plus(a, minus(c, b));
        return aufgabe(st, { text: 'Die Punkte ' + m(pT('A', a)) + ', ' + m(pT('B', b)) + ' und ' + m(pT('C', c)) + ' sind Ecken des Parallelogramms ' + m('ABCD') + '. Bestimme den Ortsvektor von ' + m('D') + '.',
          schritte: [S('Verschiebung bestimmen', 'Im Parallelogramm gilt ' + m('\\overrightarrow{AD}=\\overrightarrow{BC}') + '. Berechne ' + m('\\overrightarrow{BC}') + '.', vek({ praefix: '\\overrightarrow{BC}=', loesung: vT(minus(c, b)) }))],
          ziel: vek({ titel: 'D berechnen', frage: 'Gehe von ' + m('A') + ' aus um ' + m('\\overrightarrow{BC}') + ' weiter.', praefix: '\\vec{d}=', loesung: vT(d) }),
          tipps: ['Gegenüberliegende Seiten eines Parallelogramms sind gleich lang und parallel: ' + m('\\overrightarrow{AD}=\\overrightarrow{BC}') + '.', m('\\vec{d}=\\vec{a}+\\overrightarrow{BC}') + '.'],
          weg: ['\\overrightarrow{BC}=' + vT(minus(c, b)), '\\vec{d}=' + vT(a) + '+' + vT(minus(c, b)) + '=' + vT(d)] });
      },
      function (st) {                          /* Teilungspunkt einer Strecke */
        var v = aus([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [1, 1]]), k = v[0], l = v[1], s = k + l, a = zufallsV(4), d = mal(s, nichtNull(2)), b = plus(a, d), at = mal(k / s, d), t = plus(a, at), r = Br(k, s);
        return aufgabe(st, { text: 'Der Punkt ' + m('T') + ' liegt auf der Strecke ' + m('\\overline{AB}') + ' mit ' + m(pT('A', a)) + ' und ' + m(pT('B', b)) + '. Er teilt die Strecke von ' + m('A') + ' aus im Verhältnis ' + m(k + ':' + l) + '. Bestimme den Ortsvektor von ' + m('T') + '.',
          schritte: [S('Verbindungsvektor', 'Berechne ' + m('\\overrightarrow{AB}') + '.', vek({ praefix: '\\overrightarrow{AB}=', loesung: vT(d) })),
                     S('Anteil bestimmen', 'Welcher Bruchteil von ' + m('\\overrightarrow{AB}') + ' führt von ' + m('A') + ' zu ' + m('T') + '?', zahl({ praefix: 'r=', loesung: brTex(r) })),
                     S('Teilstück berechnen', 'Berechne ' + m('\\overrightarrow{AT}=' + brTex(r) + '\\cdot\\overrightarrow{AB}') + '.', vek({ praefix: '\\overrightarrow{AT}=', loesung: vT(at) }))],
          ziel: vek({ titel: 'Ortsvektor von T', frage: 'Gehe von ' + m('A') + ' aus um ' + m('\\overrightarrow{AT}') + ' weiter.', praefix: '\\vec{t}=', loesung: vT(t) }),
          tipps: ['Beim Verhältnis ' + m(k + ':' + l) + ' wird die Strecke in ' + s + ' gleiche Teile zerlegt. Von ' + m('A') + ' bis ' + m('T') + ' sind es ' + k + ' davon.', m('\\vec{t}=\\vec{a}+' + brTex(r) + '\\cdot\\overrightarrow{AB}') + '.'],
          weg: ['\\overrightarrow{AB}=' + vT(d), '\\vec{t}=' + vT(a) + '+' + brTex(r) + '\\cdot ' + vT(d) + '=' + vT(t)] });
      }
    ]
  });

  /* ================= V3 Länge und Kollinearität ================= */
  A.thema('V3', {
    kurz: 'Die Länge (der Betrag) eines Vektors folgt aus dem Satz des Pythagoras: ' + m('\\left|\\vec{v}\\right|=\\sqrt{v_1^2+v_2^2+v_3^2}') + '. Der Abstand zweier Punkte ist die Länge ihres Verbindungsvektors. Zwei Vektoren heißen kollinear (parallel), wenn einer ein Vielfaches des anderen ist: ' + m('\\vec{b}=r\\cdot\\vec{a}') + '.',
    beispiel: { aufgabe: 'Berechne die Länge von ' + m('\\vec{v}=\\begin{pmatrix}2\\\\-3\\\\6\\end{pmatrix}') + '.', loesung: m('\\left|\\vec{v}\\right|=\\sqrt{4+9+36}=\\sqrt{49}=7') },
    arten: [
      function (st) {                          /* Länge */
        var v = laengenV(), q = skal(v, v), L = Math.sqrt(q);
        return aufgabe(st, { text: 'Berechne die Länge des Vektors ' + m('\\vec{v}=' + vT(v)) + '.',
          schritte: [S('Quadrate addieren', 'Berechne ' + m('v_1^2+v_2^2+v_3^2') + '.', wert({ praefix: kl(v[0]) + '^2+' + kl(v[1]) + '^2+' + kl(v[2]) + '^2=', loesung: q }))],
          ziel: wert({ titel: 'Wurzel ziehen', frage: 'Ziehe die Wurzel.', praefix: '\\left|\\vec{v}\\right|=', loesung: L }),
          tipps: [m('\\left|\\vec{v}\\right|=\\sqrt{v_1^2+v_2^2+v_3^2}') + '.', 'Achtung: Auch negative Zahlen ergeben quadriert eine positive Zahl.'],
          weg: ['\\left|\\vec{v}\\right|=\\sqrt{' + v.map(function (x) { return x * x; }).join('+') + '}=\\sqrt{' + q + '}=' + L] });
      },
      function (st) {                          /* Abstand zweier Punkte */
        var a = zufallsV(4), d = laengenV(), b = plus(a, d), q = skal(d, d), L = Math.sqrt(q);
        return aufgabe(st, { text: 'Berechne den Abstand der Punkte ' + m(pT('A', a)) + ' und ' + m(pT('B', b)) + '.',
          schritte: [S('Verbindungsvektor', 'Berechne ' + m('\\overrightarrow{AB}') + '.', vek({ praefix: '\\overrightarrow{AB}=', loesung: vT(d) })),
                     S('Quadrate addieren', 'Addiere die Quadrate der Koordinaten von ' + m('\\overrightarrow{AB}') + '.', wert({ praefix: kl(d[0]) + '^2+' + kl(d[1]) + '^2+' + kl(d[2]) + '^2=', loesung: q }))],
          ziel: wert({ titel: 'Länge berechnen', frage: 'Ziehe die Wurzel.', praefix: '\\left|\\overrightarrow{AB}\\right|=', loesung: L }),
          tipps: ['Der Abstand ist die Länge von ' + m('\\overrightarrow{AB}') + '.', m('\\overrightarrow{AB}=' + vT(d)) + '. Berechne seine Länge.'],
          weg: ['\\overrightarrow{AB}=' + vT(d), '\\left|\\overrightarrow{AB}\\right|=\\sqrt{' + q + '}=' + L] });
      },
      function (st) {                          /* Parameter für Kollinearität */
        var a = nichtNull(4), r = aus([2, 3, -2, -1, 4]), b = mal(r, a), i = [0, 1, 2].filter(function (k) { return a[k] !== 0; }), j = aus(i), kk = i.filter(function (k) { return k !== j; });
        if (!kk.length) { a[(j + 1) % 3] = ohneNull(-4, 4); b = mal(r, a); kk = [(j + 1) % 3]; }
        var bek = kk[0], bt = b.map(function (x, q) { return q === j ? 't' : dez(x, 4); });
        return aufgabe(st, { text: 'Bestimme ' + m('t') + ' so, dass ' + m('\\vec{a}=' + vT(a)) + ' und ' + m('\\vec{b}=\\begin{pmatrix}' + bt.join('\\\\') + '\\end{pmatrix}') + ' kollinear sind.',
          schritte: [S('Faktor bestimmen', 'Es soll ' + m('\\vec{b}=r\\cdot\\vec{a}') + ' gelten. Bestimme ' + m('r') + ' aus der ' + K3[bek] + '-Koordinate.', wert({ praefix: 'r=', loesung: r }))],
          ziel: wert({ titel: 't berechnen', frage: 'Dann muss auch ' + m('t=r\\cdot a_' + (j + 1)) + ' gelten.', praefix: 't=', loesung: b[j] }),
          tipps: ['Kollinear heißt: ' + m('\\vec{b}=r\\cdot\\vec{a}') + ' für alle drei Koordinaten mit demselben ' + m('r') + '.', 'Aus der ' + K3[bek] + '-Koordinate: ' + m(dez(b[bek]) + '=r\\cdot ' + kl(a[bek])) + '.'],
          weg: ['r=\\frac{' + dez(b[bek]) + '}{' + dez(a[bek]) + '}=' + r, 't=' + r + '\\cdot ' + kl(a[j]) + '=' + b[j]].concat(a.some(function (x, q) { return q !== j && q !== bek && x === 0 && b[q] !== 0; }) ? [] : []) });
      }
    ]
  });

  /* ================= V4 Geraden in Parameterform ================= */
  function gT(name, a, u, p) { return name + ':\\ \\vec{x}=' + vT(a) + '+' + (p || 'r') + '\\cdot ' + vT(u); }
  H.gT = gT;
  A.thema('V4', {
    kurz: 'Eine Gerade im Raum beschreibst du in Parameterform: ' + m('g:\\ \\vec{x}=\\vec{p}+r\\cdot\\vec{u}') + '. Der Stützvektor ' + m('\\vec{p}') + ' führt zu einem Punkt der Geraden, der Richtungsvektor ' + m('\\vec{u}') + ' gibt die Richtung an. Jeder Wert von ' + m('r') + ' liefert einen Punkt. Durch zwei Punkte ' + m('A') + ' und ' + m('B') + ' geht ' + m('\\vec{x}=\\vec{a}+r\\cdot\\overrightarrow{AB}') + '. Für ' + m('0\\leq r\\leq 1') + ' erhältst du die Strecke ' + m('\\overline{AB}') + '.' + ' Bei <b>Bewegungen</b> ist der Parameter die Zeit: ' + m('\\vec{x}(t)=\\vec{p}+t\\cdot\\vec{v}') + ' mit Startpunkt ' + m('\\vec{p}') + ' und Geschwindigkeitsvektor ' + m('\\vec{v}') + '. Die Geschwindigkeit ist ' + m('\\left|\\vec{v}\\right|') + '.',
    beispiel: { aufgabe: 'Liegt ' + m('P(5\\,|\\,1\\,|\\,7)') + ' auf ' + m('g:\\ \\vec{x}=\\begin{pmatrix}1\\\\3\\\\1\\end{pmatrix}+r\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}') + '?', loesung: 'Aus ' + m('1+2r=5') + ' folgt ' + m('r=2') + '. Probe: ' + m('3-2=1') + ' und ' + m('1+6=7') + '. Also ja.' },
    arten: [
      function (st) {                          /* Gerade durch zwei Punkte */
        var a = zufallsV(), b; do { b = zufallsV(); } while (!minus(b, a).some(Boolean));
        var u = minus(b, a);
        return aufgabe(st, { text: 'Stelle eine Gleichung der Geraden ' + m('g') + ' durch ' + m(pT('A', a)) + ' und ' + m(pT('B', b)) + ' auf.',
          schritte: [S('Stützvektor wählen', 'Nimm den Ortsvektor von ' + m('A') + ' als Stützvektor.', vek({ praefix: '\\vec{p}=', loesung: vT(a) }))],
          ziel: [vek({ titel: 'Richtungsvektor', frage: 'Berechne einen Richtungsvektor, zum Beispiel ' + m('\\overrightarrow{AB}') + '.', praefix: '\\vec{u}=', loesung: vT(u), parallel: true })],
          tipps: ['Stützvektor: Ortsvektor eines Punktes, zum Beispiel ' + m('\\vec{a}') + '. Richtungsvektor: ' + m('\\overrightarrow{AB}=\\vec{b}-\\vec{a}') + '.', 'Jedes Vielfache von ' + m('\\overrightarrow{AB}') + ' ist auch ein Richtungsvektor.'],
          weg: [gT('g', a, u)] });
      },
      function (st) {                          /* Punktprobe */
        var a = zufallsV(), u = nichtNull(3), r0 = ohneNull(-3, 3), p = plus(a, mal(r0, u)), drauf = muenze(), i = [0, 1, 2].filter(function (k) { return u[k] !== 0; })[0];
        if (!drauf) { var q = (i + 1) % 3; p[q] += aus([-2, -1, 1, 2]); }
        var r1 = (p[i] - a[i]) / u[i];
        return aufgabe(st, { text: 'Prüfe, ob der Punkt ' + m(pT('P', p)) + ' auf der Geraden liegt.', gegeben: gT('g', a, u),
          schritte: [S('Parameter aus einer Koordinate', 'Setze ' + m('\\vec{p}') + ' gleich der Geradengleichung und löse die ' + K3[i] + '-Zeile nach ' + m('r') + ' auf.', wert({ praefix: 'r=', loesung: r1 }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, mit diesem r stimmen auch die anderen Zeilen.', ok: drauf }, { html: 'Nein, mindestens eine andere Zeile stimmt nicht.', ok: !drauf }] }), 'Probe in den anderen Zeilen', 'Setze ' + m('r') + ' in die beiden anderen Zeilen ein. Liegt ' + m('P') + ' auf ' + m('g') + '?'),
          tipps: ['Punktprobe: ' + m('\\vec{p}=\\vec{a}+r\\cdot\\vec{u}') + ' muss mit einem einzigen ' + m('r') + ' in allen drei Zeilen stimmen.', 'Aus der ' + K3[i] + '-Zeile: ' + m(dez(a[i]) + vzv(u[i], 'r') + '=' + dez(p[i])) + '.'],
          weg: [dez(a[i]) + vzv(u[i], 'r') + '=' + dez(p[i]) + '\\ \\Rightarrow\\ r=' + dez(r1), { text: drauf ? 'Mit diesem r stimmen alle drei Zeilen: P liegt auf g.' : 'Mit diesem r stimmt eine andere Zeile nicht: P liegt nicht auf g.' }] });
      },
      function (st) {                          /* Punkt zu einem Parameter */
        var a = zufallsV(), u = nichtNull(3), r = ohneNull(-3, 3), ru = mal(r, u), p = plus(a, ru);
        return aufgabe(st, { text: 'Bestimme den Punkt der Geraden, der zum Parameter ' + m('r=' + r) + ' gehört. Gib seinen Ortsvektor an.', gegeben: gT('g', a, u),
          schritte: [S('Richtungsvektor vervielfachen', 'Berechne ' + m(r + '\\cdot\\vec{u}') + '.', vek({ praefix: r + '\\cdot\\vec{u}=', loesung: vT(ru) }))],
          ziel: vek({ titel: 'Stützvektor addieren', frage: 'Addiere den Stützvektor.', praefix: '\\vec{x}=', loesung: vT(p) }),
          tipps: ['Setze ' + m('r=' + r) + ' in die Geradengleichung ein.', 'Rechne ' + m(vT(a) + '+' + kl(r) + '\\cdot' + vT(u)) + '.'],
          weg: ['\\vec{x}=' + vT(a) + '+' + vT(ru) + '=' + vT(p)] });
      },
      function (st) {                          /* geradlinige Bewegung mit Zeitparameter */
        var p = [ganz(-20, 20), ganz(-20, 20), aus([20, 30, 40, 50])], v = laengenV(), t0 = aus([2, 3, 4, 5]), q2 = skal(v, v), L = Math.sqrt(q2);
        if (v[2] < 0 && p[2] + t0 * v[2] < 0) v[2] = -v[2];
        var tv = mal(t0, v), q = plus(p, tv);
        return aufgabe(st, { text: 'Eine Drohne fliegt geradlinig mit gleichbleibender Geschwindigkeit. Ihre Position nach ' + m('t') + ' Sekunden ist ' + m('\\vec{x}(t)=' + vT(p) + '+t\\cdot ' + vT(v)) + ' (Angaben in Metern). Wo ist die Drohne nach ' + t0 + ' Sekunden, und wie schnell fliegt sie?',
          schritte: [S('Weg in ' + t0 + ' Sekunden', 'Berechne ' + m(t0 + '\\cdot\\vec{v}') + '.', vek({ praefix: t0 + '\\cdot\\vec{v}=', loesung: vT(tv) })),
                     S('Quadrate addieren', 'Die Geschwindigkeit ist die Länge von ' + m('\\vec{v}') + '. Berechne zuerst ' + m('v_1^2+v_2^2+v_3^2') + '.', wert({ praefix: kl(v[0]) + '^2+' + kl(v[1]) + '^2+' + kl(v[2]) + '^2=', loesung: q2 }))],
          ziel: [vek({ titel: 'Position nach ' + t0 + ' Sekunden', frage: 'Setze ' + m('t=' + t0) + ' ein.', praefix: '\\vec{x}(' + t0 + ')=', loesung: vT(q) }),
                 wert({ titel: 'Geschwindigkeit', frage: 'Wie viele Meter legt die Drohne pro Sekunde zurück?', praefix: '\\left|\\vec{v}\\right|=', loesung: L, einheit: 'm/s' })],
          tipps: ['Der Stützvektor ist die Startposition (' + m('t=0') + '). In jeder Sekunde kommt einmal ' + m('\\vec{v}') + ' dazu.', 'Die Geschwindigkeit ist der Betrag ' + m('\\left|\\vec{v}\\right|=\\sqrt{v_1^2+v_2^2+v_3^2}') + '.'],
          weg: ['\\vec{x}(' + t0 + ')=' + vT(p) + '+' + vT(tv) + '=' + vT(q), '\\left|\\vec{v}\\right|=\\sqrt{' + q2 + '}=' + L + '\\ \\text{m/s}'] });
      },
      function (st) {                          /* Punkt auf der Strecke? */
        var a = zufallsV(4), w = nichtNull(2), d = mal(4, w), b = plus(a, d), r0 = aus([0.25, 0.5, 0.75, 0.5, -0.5, 1.25, 1.5, 2, -1]), p = plus(a, mal(r0, d)), drauf = r0 >= 0 && r0 <= 1;
        var i = [0, 1, 2].filter(function (k) { return d[k] !== 0; })[0];
        return aufgabe(st, { text: 'Liegt der Punkt ' + m(pT('P', p)) + ' auf der Strecke ' + m('\\overline{AB}') + ' mit ' + m(pT('A', a)) + ' und ' + m(pT('B', b)) + '?',
          schritte: [S('Richtungsvektor', 'Die Gerade durch ' + m('A') + ' und ' + m('B') + ' ist ' + m('\\vec{x}=\\vec{a}+r\\cdot\\overrightarrow{AB}') + '. Berechne ' + m('\\overrightarrow{AB}') + '.', vek({ praefix: '\\overrightarrow{AB}=', loesung: vT(d) })),
                     S('Parameter bestimmen', 'Setze ' + m('\\vec{p}') + ' ein und löse die ' + K3[i] + '-Zeile nach ' + m('r') + ' auf. Die anderen Zeilen liefern dasselbe ' + m('r') + '.', zahl({ praefix: 'r=', loesung: brTex(Br(r0 * 4, 4)) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, denn r liegt zwischen 0 und 1.', ok: drauf }, { html: 'Nein. P liegt zwar auf der Geraden AB, aber nicht zwischen A und B.', ok: !drauf }] }), 'Entscheiden', 'Zur Strecke gehören nur die Punkte mit ' + m('0\\leq r\\leq 1') + '. Liegt ' + m('P') + ' auf ' + m('\\overline{AB}') + '?'),
          tipps: ['Für ' + m('r=0') + ' erhältst du ' + m('A') + ', für ' + m('r=1') + ' erhältst du ' + m('B') + '.', K3[i] + '-Zeile: ' + m(dez(a[i]) + vzv(d[i], 'r') + '=' + dez(p[i])) + '.'],
          weg: ['\\overrightarrow{AB}=' + vT(d), dez(a[i]) + vzv(d[i], 'r') + '=' + dez(p[i]) + '\\ \\Rightarrow\\ r=' + brTex(Br(r0 * 4, 4)), { text: drauf ? 'r liegt zwischen 0 und 1, also liegt P auf der Strecke.' : 'r liegt nicht zwischen 0 und 1. P liegt auf der Geraden, aber außerhalb der Strecke.' }] });
      }
    ]
  });

  /* ================= V5 Lagebeziehungen von Geraden ================= */
  function nichtKoll(g, z) { var u, v; do { u = nichtNull(g); v = nichtNull(g); } while (kollinear(u, v) || u[0] * v[1] - u[1] * v[0] === 0 || (z && (u[2] === 0 || v[2] === 0))); return [u, v]; }
  A.thema('V5', {
    kurz: 'Zwei Geraden im Raum können <b>identisch</b>, <b>echt parallel</b>, <b>sich schneidend</b> oder <b>windschief</b> sein. Zuerst prüfst du, ob die Richtungsvektoren kollinear sind. Wenn ja, sind die Geraden parallel oder identisch (Punktprobe). Wenn nein, setzt du die Gleichungen gleich und löst das Gleichungssystem für ' + m('r') + ' und ' + m('s') + ': Gibt es eine Lösung, schneiden sie sich, sonst sind sie windschief.',
    beispiel: { aufgabe: 'Schneiden sich ' + m('g:\\ \\vec{x}=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}+r\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}') + ' und ' + m('h:\\ \\vec{x}=\\begin{pmatrix}0\\\\3\\\\0\\end{pmatrix}+s\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}') + '?', loesung: 'Aus ' + m('r=3') + ' (y-Zeile) und ' + m('1+r=s') + ' folgt ' + m('s=4') + '. Die z-Zeile stimmt. Schnittpunkt ' + m('S(4\\,|\\,3\\,|\\,0)') + '.' },
    arten: [
      function (st) {                          /* parallel oder identisch */
        var a = zufallsV(), u = nichtNull(3), k = aus([2, -1, -2, 3]), v = mal(k, u), ident = muenze(), s0 = ohneNull(-2, 2), b = plus(a, mal(s0, u));
        if (!ident) { var q = ganz(0, 2); b[q] += aus([-2, -1, 1, 2]); if (kollinear(minus(b, a), u)) b[(q + 1) % 3] += 1; }
        return aufgabe(st, { text: 'Untersuche die Lage der Geraden ' + m('g') + ' und ' + m('h') + '.', gegeben: H.untereinander([gT('g', a, u), gT('h', b, v, 's')]),
          schritte: [S('Richtungsvektoren vergleichen', 'Welches Vielfache des Richtungsvektors von ' + m('g') + ' ist der Richtungsvektor von ' + m('h') + '?', wert({ praefix: '\\vec{v}=k\\cdot\\vec{u},\\quad k=', loesung: k }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'identisch: der Stützpunkt von h liegt auf g', ok: ident }, { html: 'echt parallel: der Stützpunkt von h liegt nicht auf g', ok: !ident }] }), 'Punktprobe', 'Mache die Punktprobe mit dem Stützpunkt von ' + m('h') + ' in ' + m('g') + '. Was gilt?'),
          tipps: ['Die Richtungsvektoren sind kollinear. Die Geraden sind also parallel oder identisch.', 'Prüfe, ob ' + m(pT('B', b)) + ' auf ' + m('g') + ' liegt.'],
          weg: ['\\vec{v}=' + k + '\\cdot\\vec{u}', { text: ident ? 'B liegt auf g (r = ' + s0 + '). Die Geraden sind identisch.' : 'B liegt nicht auf g. Die Geraden sind echt parallel.' }] });
      },
      function (st) {                          /* Schnittpunkt */
        var uv = nichtKoll(3), u = uv[0], v = uv[1], Sp = zufallsV(4), r0 = ohneNull(-2, 2), s0 = ohneNull(-2, 2), a = minus(Sp, mal(r0, u)), b = minus(Sp, mal(s0, v));
        return aufgabe(st, { text: 'Die Geraden ' + m('g') + ' und ' + m('h') + ' schneiden sich. Bestimme den Schnittpunkt.', gegeben: H.untereinander([gT('g', a, u), gT('h', b, v, 's')]),
          schritte: [S('Gleichsetzen und r bestimmen', 'Setze die Geradengleichungen gleich und löse das System aus der x- und der y-Zeile. Wie groß ist ' + m('r') + '?', wert({ praefix: 'r=', loesung: r0 })),
                     S('s bestimmen', 'Wie groß ist ' + m('s') + '?', wert({ praefix: 's=', loesung: s0 }))],
          ziel: vek({ titel: 'Schnittpunkt berechnen', frage: 'Setze ' + m('r') + ' in ' + m('g') + ' ein (oder ' + m('s') + ' in ' + m('h') + ').', praefix: '\\vec{s}=', loesung: vT(Sp) }),
          tipps: ['Gleichsetzen: ' + m(vT(a) + '+r' + vT(u) + '=' + vT(b) + '+s' + vT(v)) + '.', 'x-Zeile: ' + m(dez(a[0]) + vzv(u[0], 'r') + '=' + dez(b[0]) + vzv(v[0], 's') + '') + '. y-Zeile: ' + m(dez(a[1]) + vzv(u[1], 'r') + '=' + dez(b[1]) + vzv(v[1], 's') + '') + '.'],
          weg: ['r=' + r0 + ',\\quad s=' + s0 + '\\ (\\text{z-Zeile stimmt})', '\\vec{s}=' + vT(a) + vz(r0) + '\\cdot' + vT(u) + '=' + vT(Sp), { text: 'S(' + Sp.map(dezText).join(' | ') + ')' }] });
      },
      function (st) {                          /* schneidend oder windschief */
        var uv = nichtKoll(3, true), u = uv[0], v = uv[1], Sp = zufallsV(4), r0 = ohneNull(-2, 2), s0 = ohneNull(-2, 2), a = minus(Sp, mal(r0, u)), b = minus(Sp, mal(s0, v)), schn = muenze();
        if (!schn) b[2] += aus([-3, -2, -1, 1, 2, 3]);
        var links = a[2] + r0 * u[2], rechts = b[2] + s0 * v[2];
        return aufgabe(st, { text: 'Die Richtungsvektoren von ' + m('g') + ' und ' + m('h') + ' sind nicht kollinear. Schneiden sich die Geraden, oder sind sie windschief?', gegeben: H.untereinander([gT('g', a, u), gT('h', b, v, 's')]),
          schritte: [S('r aus x- und y-Zeile', 'Löse das System aus der x- und der y-Zeile. Wie groß ist ' + m('r') + '?', wert({ praefix: 'r=', loesung: r0 })),
                     S('s aus x- und y-Zeile', 'Wie groß ist ' + m('s') + '?', wert({ praefix: 's=', loesung: s0 }))],
          ziel: [wert({ titel: 'z-Zeile links', frage: 'Setze ' + m('r') + ' in die linke Seite der z-Zeile ein.', praefix: dez(a[2]) + vz(u[2]) + '\\cdot' + kl(r0) + '=', loesung: links }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Die z-Zeile stimmt: Die Geraden schneiden sich.', ok: schn }, { html: 'Die z-Zeile stimmt nicht: Die Geraden sind windschief.', ok: !schn }] }), 'Entscheiden', 'Vergleiche mit der rechten Seite ' + m(dez(b[2]) + vzv(v[2], 's')) + '.')],
          tipps: ['Bestimme ' + m('r') + ' und ' + m('s') + ' aus zwei Zeilen und mache die Probe in der dritten.', 'Stimmt die dritte Zeile, schneiden sich die Geraden. Sonst sind sie windschief.'],
          weg: ['r=' + r0 + ',\\quad s=' + s0, '\\text{z-Zeile: }' + dez(links) + (schn ? '=' : '\\neq ') + dez(rechts), { text: schn ? 'Die Geraden schneiden sich.' : 'Die Geraden sind windschief.' }] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
