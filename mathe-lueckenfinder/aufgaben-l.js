/* Aufgaben – Q1, Bereich „Ebenen, Skalarprodukt und Gleichungssysteme“: L1 bis L8
   Nutzt die Vektor-Helfer aus aufgaben-v.js (H.vek, H.vT …), muss also danach geladen werden. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, summe = H.summe, m = H.m, runde = H.runde,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, gerundet = H.gerundet,
      vek = H.vek, vT = H.vT, pT = H.pT, plus = H.vplus, minus = H.vminus, mal = H.vmal, skal = H.skal,
      zufallsV = H.zufallsV, nichtNull = H.nichtNull, kollinear = H.kollinear, laengenV = H.laengenV;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 4); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function jaNein(ja, jaText, neinText) { return wahl({ festeReihenfolge: true, optionen: [{ html: jaText || 'Ja', ok: ja }, { html: neinText || 'Nein', ok: !ja }] }); }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function betrag(a) { return Math.sqrt(skal(a, a)); }
  function ebT(n, d) { return summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=' + dez(d, 4); }
  function eT(name, p, u, v) { return name + ':\\ \\vec{x}=' + vT(p) + '+r\\cdot ' + vT(u) + '+s\\cdot ' + vT(v); }
  function skT(a, b) { return a.map(function (x, i) { return kl(x) + '\\cdot ' + kl(b[i]); }).join('+'); }
  function grad(c) { return runde(Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, 1); }
  var XYZ = ['x', 'y', 'z'];

  /* ================= L1 Lineare Gleichungssysteme ================= */
  function glT(k, r, vars) { vars = vars || XYZ; return summe(k.map(function (c, i) { return [c, vars[i]]; })) + '=' + r; }
  function lgsT(zeilen) { return '\\begin{array}{ll}' + zeilen.map(function (z, i) { return ['\\text{I}', '\\text{II}', '\\text{III}'][i] + ': & ' + z; }).join('\\\\') + '\\end{array}'; }
  A.thema('L1', {
    kurz: 'Beim <b>Gauß-Verfahren</b> bringst du das Gleichungssystem auf <b>Stufenform</b>: Du ziehst Vielfache einer Gleichung von den anderen ab, bis unten nur noch eine Variable übrig ist. Dann rechnest du von unten nach oben zurück. Entsteht eine falsche Aussage wie ' + m('0=3') + ', gibt es keine Lösung. Entsteht ' + m('0=0') + ', gibt es unendlich viele.',
    beispiel: { aufgabe: 'Löse ' + m('x+y+z=6,\\ y+z=5,\\ 2z=6') + '.', loesung: m('z=3') + ', dann ' + m('y=2') + ', dann ' + m('x=1') + '.' },
    arten: [
      function (st) {                          /* Stufenform rückwärts lösen */
        var x = ganz(-4, 4), y = ganz(-4, 4), z = ganz(-4, 4), a = [1, ohneNull(-3, 3), ganz(-3, 3)], b = ohneNull(-3, 3), c = ganz(-3, 3), e = aus([1, 2, 3, -2]);
        var r1 = a[0] * x + a[1] * y + a[2] * z, r2 = b * y + c * z, r3 = e * z;
        return aufgabe(st, { text: 'Löse das Gleichungssystem in Stufenform.', gegeben: lgsT([glT(a, r1), glT([0, b, c], r2), glT([0, 0, e], r3)]),
          schritte: [],
          ziel: [wert({ titel: 'z aus III', frage: 'Berechne ' + m('z') + ' aus Gleichung III.', praefix: 'z=', loesung: z }),
                 wert({ titel: 'y aus II', frage: 'Setze ' + m('z') + ' in II ein und berechne ' + m('y') + '.', praefix: 'y=', loesung: y }),
                 wert({ titel: 'x aus I', frage: 'Setze ' + m('y') + ' und ' + m('z') + ' in I ein und berechne ' + m('x') + '.', praefix: 'x=', loesung: x })],
          tipps: ['Fange unten an: In III steht nur ' + m('z') + '.', 'Setze die gefundenen Werte jeweils in die Zeile darüber ein.'],
          weg: [(e === 1 ? 'z' : 'z=\\frac{' + r3 + '}{' + e + '}') + '=' + z, glT([0, b, 0], r2 - c * z) + '\\ \\Rightarrow\\ y=' + y, 'x=' + x, '\\text{Lösung: }(' + x + '\\,|\\,' + y + '\\,|\\,' + z + ')'] });
      },
      function (st) {                          /* eliminieren, dann lösen */
        var x, y, z, a, k2, k3, B, C, det;
        do {
          x = ganz(-3, 3); y = ganz(-3, 3); z = ganz(-3, 3); a = [1, ohneNull(-2, 2), ohneNull(-2, 2)]; k2 = aus([2, 3, -1, -2]); k3 = aus([2, 3, -1, -2, 1]);
          B = [0, ohneNull(-3, 3), ohneNull(-3, 3)]; C = [0, ohneNull(-3, 3), ohneNull(-3, 3)]; det = B[1] * C[2] - B[2] * C[1];
        } while (det === 0 || k2 === k3 || Math.abs(det) > 6 || (C[2] * B[1] - 0) === 0 || (B[2] * C[1] === 0));
        var z1 = a, z2 = plus(mal(k2, a), B), z3 = plus(mal(k3, a), C), L = [x, y, z];
        var r1 = skal(z1, L), r2 = skal(z2, L), r3 = skal(z3, L), rb = skal(B, L), rc = skal(C, L);
        var YZ = ['y', 'z'], bau = ['y', 'z'];
        return aufgabe(st, { text: 'Löse das Gleichungssystem mit dem Gauß-Verfahren.', gegeben: lgsT([glT(z1, r1), glT(z2, r2), glT(z3, r3)]),
          schritte: [S('x aus II entfernen', 'Rechne ' + m('\\text{II}-' + kl(k2) + '\\cdot\\text{I}') + '. Welche linke Seite entsteht? (rechts steht ' + m(rb) + ')', term({ praefix: '', einheit: '= ' + dezText(rb), loesung: summe([[B[1], 'y'], [B[2], 'z']]), variable: null, variablen: YZ, bausteine: bau, form: ['zusammengefasst'] })),
                     S('x aus III entfernen', 'Rechne ' + m('\\text{III}-' + kl(k3) + '\\cdot\\text{I}') + '. Welche linke Seite entsteht? (rechts steht ' + m(rc) + ')', term({ praefix: '', einheit: '= ' + dezText(rc), loesung: summe([[C[1], 'y'], [C[2], 'z']]), variable: null, variablen: YZ, bausteine: bau, form: ['zusammengefasst'] }))],
          ziel: [wert({ titel: 'z bestimmen', frage: 'Löse das System aus den beiden neuen Gleichungen. Wie groß ist ' + m('z') + '?', praefix: 'z=', loesung: z }),
                 wert({ titel: 'y bestimmen', frage: 'Wie groß ist ' + m('y') + '?', praefix: 'y=', loesung: y }),
                 wert({ titel: 'x bestimmen', frage: 'Setze in I ein. Wie groß ist ' + m('x') + '?', praefix: 'x=', loesung: x })],
          tipps: ['Neue Gleichungen: ' + m(glT([B[1], B[2]], rb, YZ)) + ' und ' + m(glT([C[1], C[2]], rc, YZ)) + '.', 'Eliminiere jetzt ' + m('y') + ' aus den beiden neuen Gleichungen und rechne dann zurück.'],
          weg: [glT([B[1], B[2]], rb, YZ) + ',\\quad ' + glT([C[1], C[2]], rc, YZ), 'z=' + z + ',\\ y=' + y + ',\\ x=' + x] });
      },
      function (st) {                          /* Anzahl der Lösungen */
        var fall = ganz(0, 2), b = ohneNull(-3, 3), c = ohneNull(-3, 3), d = ohneNull(-5, 5), k = aus([2, 3, -2]);
        var drei = fall === 0 ? glT([0, 0, k], d) : fall === 1 ? '0=' + d : '0=0';
        var aus3 = ['Sie legt ' + m('z') + ' eindeutig fest.', 'Sie ist nie erfüllt.', 'Sie ist für alle Werte erfüllt.'];
        var anz = ['genau eine Lösung', 'keine Lösung', 'unendlich viele Lösungen'];
        return aufgabe(st, { text: 'Das Gauß-Verfahren hat diese Stufenform ergeben. Wie viele Lösungen hat das Gleichungssystem?', gegeben: lgsT([glT([1, b, c], ganz(-6, 6)), glT([0, ohneNull(-3, 3), ohneNull(-3, 3)], ganz(-6, 6)), drei]),
          schritte: [S('Letzte Zeile deuten', 'Was sagt Gleichung III?', wahl({ optionen: aus3.map(function (t, i) { return { html: t, ok: i === fall }; }) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: anz.map(function (t, i) { return { html: 'Das System hat ' + t + '.', ok: i === fall }; }) }), 'Lösungsmenge', 'Wie viele Lösungen gibt es?'),
          tipps: ['Eine falsche Aussage (wie ' + m('0=5') + ') heißt: keine Lösung.', 'Eine wahre Aussage ' + m('0=0') + ' heißt: eine Variable ist frei wählbar.'],
          weg: [{ text: 'Gleichung III: ' + aus3[fall].replace(/<[^>]+>/g, '') + ' Also hat das System ' + anz[fall] + '.' }] });
      }
    ]
  });

  /* ================= L2 Skalarprodukt ================= */
  A.thema('L2', {
    kurz: 'Das <b>Skalarprodukt</b> ist ' + m('\\vec{a}\\cdot\\vec{b}=a_1b_1+a_2b_2+a_3b_3') + '. Ist es 0, stehen die Vektoren <b>senkrecht</b> (orthogonal) aufeinander. Für den Winkel gilt ' + m('\\cos(\\alpha)=\\frac{\\vec{a}\\cdot\\vec{b}}{\\left|\\vec{a}\\right|\\cdot\\left|\\vec{b}\\right|}') + '.' + ' Ein Dreieck ' + m('ABC') + ' hat bei ' + m('A') + ' einen rechten Winkel, wenn ' + m('\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0') + '.',
    beispiel: { aufgabe: 'Sind ' + m('\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}') + ' und ' + m('\\begin{pmatrix}4\\\\1\\\\-2\\end{pmatrix}') + ' orthogonal?', loesung: m('4+2-6=0') + ', also ja.' },
    arten: [
      function (st) {                          /* Orthogonalität prüfen */
        var a = nichtNull(4), b, orth = muenze();
        do { b = nichtNull(4); } while ((skal(a, b) === 0) !== orth || kollinear(a, b));
        return aufgabe(st, { text: 'Prüfe, ob die Vektoren orthogonal sind.', gegeben: '\\vec{a}=' + vT(a) + ',\\quad \\vec{b}=' + vT(b),
          schritte: [S('Skalarprodukt', 'Berechne ' + m('\\vec{a}\\cdot\\vec{b}') + '.', wert({ praefix: skT(a, b) + '=', loesung: skal(a, b) }))],
          ziel: mitTitel(jaNein(orth, 'Ja, sie sind orthogonal.', 'Nein, sie sind nicht orthogonal.'), 'Entscheiden', 'Sind die Vektoren orthogonal?'),
          tipps: ['Multipliziere die Koordinaten paarweise und addiere.', 'Orthogonal heißt: Skalarprodukt gleich 0.'],
          weg: ['\\vec{a}\\cdot\\vec{b}=' + skT(a, b) + '=' + skal(a, b), { text: orth ? 'Das Skalarprodukt ist 0: orthogonal.' : 'Das Skalarprodukt ist nicht 0: nicht orthogonal.' }] });
      },
      function (st) {                          /* Winkel zwischen Vektoren */
        var a, b, sk;
        do { a = laengenV(); b = laengenV(); sk = skal(a, b); } while (sk === 0 || kollinear(a, b));
        var la = betrag(a), lb = betrag(b), w = grad(sk / (la * lb));
        return aufgabe(st, { text: 'Berechne den Winkel zwischen den Vektoren.', gegeben: '\\vec{a}=' + vT(a) + ',\\quad \\vec{b}=' + vT(b),
          schritte: [S('Skalarprodukt', 'Berechne ' + m('\\vec{a}\\cdot\\vec{b}') + '.', wert({ praefix: '\\vec{a}\\cdot\\vec{b}=', loesung: sk })),
                     S('Länge von a', 'Berechne ' + m('\\left|\\vec{a}\\right|') + '.', wert({ praefix: '\\left|\\vec{a}\\right|=', loesung: la, bausteine: ['wurzel'] })),
                     S('Länge von b', 'Berechne ' + m('\\left|\\vec{b}\\right|') + '.', wert({ praefix: '\\left|\\vec{b}\\right|=', loesung: lb, bausteine: ['wurzel'] }))],
          ziel: gerundet({ titel: 'Winkel berechnen', frage: 'Berechne ' + m('\\alpha') + ' mit ' + m('\\cos^{-1}') + ' und runde auf eine Nachkommastelle.', praefix: '\\alpha\\approx', einheit: '°', loesung: dez(w, 1), toleranz: 0.06 }),
          tipps: [m('\\cos(\\alpha)=\\frac{\\vec{a}\\cdot\\vec{b}}{\\left|\\vec{a}\\right|\\cdot\\left|\\vec{b}\\right|}') + '.', m('\\cos(\\alpha)=\\frac{' + sk + '}{' + la + '\\cdot ' + lb + '}') + '.'],
          weg: ['\\cos(\\alpha)=\\frac{' + sk + '}{' + la + '\\cdot ' + lb + '}', '\\alpha\\approx ' + dez(w, 1) + '^{\\circ}'] });
      },
      function (st) {                          /* Parameter für Orthogonalität */
        var a, b, t;
        do { a = nichtNull(4); a[2] = ohneNull(-3, 3); b = [ganz(-4, 4), ganz(-4, 4), 0]; } while ((a[0] * b[0] + a[1] * b[1]) % a[2] !== 0 || (a[0] * b[0] + a[1] * b[1]) === 0);
        t = -(a[0] * b[0] + a[1] * b[1]) / a[2];
        var bt = '\\begin{pmatrix}' + b[0] + '\\\\' + b[1] + '\\\\t\\end{pmatrix}', ins = summe([[a[2], 't'], [a[0] * b[0] + a[1] * b[1], '']]);
        return aufgabe(st, { text: 'Bestimme ' + m('t') + ' so, dass die Vektoren orthogonal sind.', gegeben: '\\vec{a}=' + vT(a) + ',\\quad \\vec{b}=' + bt,
          schritte: [S('Skalarprodukt aufstellen', 'Berechne ' + m('\\vec{a}\\cdot\\vec{b}') + ' und fasse zusammen.', term({ praefix: '\\vec{a}\\cdot\\vec{b}=', loesung: ins, variable: 't', bausteine: ['t'], form: ['zusammengefasst'] }))],
          ziel: wert({ titel: 't bestimmen', frage: 'Löse ' + m('\\vec{a}\\cdot\\vec{b}=0') + '.', praefix: 't=', loesung: t }),
          tipps: ['Orthogonal: ' + m('\\vec{a}\\cdot\\vec{b}=0') + '.', m(ins + '=0') + '.'],
          weg: ['\\vec{a}\\cdot\\vec{b}=' + ins + '=0', 't=' + t] });
      },
      function (st) {                          /* rechter Winkel im Dreieck */
        var u, w, v;
        do { u = nichtNull(2); w = nichtNull(2); v = kreuz(u, w); var g = v.reduce(function (s, x) { return H.ggt(s, x); }, 0) || 1; v = v.map(function (x) { return x / g; }); } while (kollinear(u, w) || Math.max.apply(null, v.map(Math.abs)) > 6);
        var R = zufallsV(3), rv = ganz(0, 2), N = ['A', 'B', 'C'], P = [];
        P[rv] = R; P[(rv + 1) % 3] = plus(R, u); P[(rv + 2) % 3] = plus(R, v);
        var sp = [0, 1, 2].map(function (i) { return skal(minus(P[(i + 1) % 3], P[i]), minus(P[(i + 2) % 3], P[i])); });
        var vek2 = function (i, j) { return '\\overrightarrow{' + N[i] + N[j] + '}'; };
        return aufgabe(st, { text: 'Das Dreieck ' + m('ABC') + ' hat einen rechten Winkel. Bestimme, in welcher Ecke er liegt.', gegeben: pT('A', P[0]) + ',\\ ' + pT('B', P[1]) + ',\\ ' + pT('C', P[2]),
          schritte: [0, 1, 2].map(function (i) { return S('Winkel bei ' + N[i], 'Berechne ' + m(vek2(i, (i + 1) % 3) + '\\cdot ' + vek2(i, (i + 2) % 3)) + '.', wert({ praefix: vek2(i, (i + 1) % 3) + '\\cdot ' + vek2(i, (i + 2) % 3) + '=', loesung: sp[i] })); }),
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: N.map(function (n, i) { return { html: 'Der rechte Winkel liegt bei ' + n + '.', ok: i === rv }; }) }), 'Rechten Winkel angeben', 'Bei welcher Ecke ist das Skalarprodukt der beiden Seitenvektoren 0?'),
          tipps: ['Bei der Ecke ' + m('A') + ' treffen sich die Seiten ' + m('\\overrightarrow{AB}') + ' und ' + m('\\overrightarrow{AC}') + '. Ist ihr Skalarprodukt 0, ist der Winkel bei ' + m('A') + ' ein rechter.', 'Prüfe die drei Ecken nacheinander.'],
          weg: [0, 1, 2].map(function (i) { return vek2(i, (i + 1) % 3) + '\\cdot ' + vek2(i, (i + 2) % 3) + '=' + sp[i]; }).concat([{ text: 'Das Skalarprodukt ist bei ' + N[rv] + ' gleich 0. Dort liegt der rechte Winkel.' }]) });
      }
    ]
  });

  /* ================= L3 Ebenen in Parameterform ================= */
  A.thema('L3', {
    kurz: 'Eine Ebene in <b>Parameterform</b>: ' + m('E:\\ \\vec{x}=\\vec{p}+r\\cdot\\vec{u}+s\\cdot\\vec{v}') + '. ' + m('\\vec{p}') + ' ist der Stützvektor, ' + m('\\vec{u}') + ' und ' + m('\\vec{v}') + ' sind Spannvektoren (nicht kollinear). Durch drei Punkte ' + m('A,B,C') + ' geht ' + m('\\vec{x}=\\vec{a}+r\\cdot\\overrightarrow{AB}+s\\cdot\\overrightarrow{AC}') + '.',
    beispiel: { aufgabe: 'Ebene durch ' + m('A(1\\,|\\,0\\,|\\,0)') + ', ' + m('B(0\\,|\\,1\\,|\\,0)') + ', ' + m('C(0\\,|\\,0\\,|\\,1)') + '.', loesung: m('\\vec{x}=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}+r\\begin{pmatrix}-1\\\\1\\\\0\\end{pmatrix}+s\\begin{pmatrix}-1\\\\0\\\\1\\end{pmatrix}') },
    arten: [
      function (st) {                          /* Ebene durch drei Punkte */
        var a = zufallsV(4), u, v;
        do { u = nichtNull(3); v = nichtNull(3); } while (kollinear(u, v));
        var b = plus(a, u), c = plus(a, v);
        return aufgabe(st, { text: 'Stelle eine Parametergleichung der Ebene durch ' + m(pT('A', a)) + ', ' + m(pT('B', b)) + ' und ' + m(pT('C', c)) + ' auf.',
          schritte: [S('Stützvektor', 'Nimm den Ortsvektor von ' + m('A') + '.', vek({ praefix: '\\vec{p}=', loesung: vT(a) }))],
          ziel: [vek({ titel: 'Erster Spannvektor', frage: 'Berechne ' + m('\\overrightarrow{AB}') + '.', praefix: '\\vec{u}=', loesung: vT(u), parallel: true }),
                 vek({ titel: 'Zweiter Spannvektor', frage: 'Berechne ' + m('\\overrightarrow{AC}') + '.', praefix: '\\vec{v}=', loesung: vT(v), parallel: true })],
          tipps: ['Spannvektoren sind Verbindungsvektoren: „Spitze minus Fuß“.', m('\\overrightarrow{AB}=\\vec{b}-\\vec{a}') + ', ' + m('\\overrightarrow{AC}=\\vec{c}-\\vec{a}') + '.'],
          weg: [eT('E', a, u, v)] });
      },
      function (st) {                          /* Punkt zu Parametern */
        var p = zufallsV(4), u = nichtNull(3), v, r = ohneNull(-3, 3), s = ohneNull(-3, 3);
        do { v = nichtNull(3); } while (kollinear(u, v));
        var P = plus(p, plus(mal(r, u), mal(s, v)));
        return aufgabe(st, { text: 'Bestimme den Punkt der Ebene mit ' + m('r=' + r) + ' und ' + m('s=' + s) + '. Gib seinen Ortsvektor an.', gegeben: eT('E', p, u, v),
          schritte: [S('Erster Spannvektor', 'Berechne ' + m(r + '\\cdot\\vec{u}') + '.', vek({ praefix: r + '\\cdot\\vec{u}=', loesung: vT(mal(r, u)) })),
                     S('Zweiter Spannvektor', 'Berechne ' + m(s + '\\cdot\\vec{v}') + '.', vek({ praefix: s + '\\cdot\\vec{v}=', loesung: vT(mal(s, v)) }))],
          ziel: vek({ titel: 'Punkt berechnen', frage: 'Addiere alles zum Stützvektor.', praefix: '\\vec{x}=', loesung: vT(P) }),
          tipps: ['Setze ' + m('r') + ' und ' + m('s') + ' ein.', m('\\vec{x}=' + vT(p) + '+' + vT(mal(r, u)) + '+' + vT(mal(s, v))) + '.'],
          weg: ['\\vec{x}=' + vT(p) + '+' + vT(mal(r, u)) + '+' + vT(mal(s, v)) + '=' + vT(P)] });
      },
      function (st) {                          /* Punktprobe */
        var p = zufallsV(4), u = [1, 0, ohneNull(-3, 3)], v = [0, 1, ohneNull(-3, 3)], r = ganz(-3, 3), s = ganz(-3, 3), drauf = muenze();
        var P = plus(p, plus(mal(r, u), mal(s, v)));
        if (!drauf) P[2] += aus([-2, -1, 1, 2]);
        return aufgabe(st, { text: 'Prüfe, ob ' + m(pT('P', P)) + ' in der Ebene liegt.', gegeben: eT('E', p, u, v),
          schritte: [S('r aus der x-Zeile', 'Setze ' + m('\\vec{p}') + ' gleich der Ebenengleichung. Was liefert die x-Zeile für ' + m('r') + '?', wert({ praefix: 'r=', loesung: r })),
                     S('s aus der y-Zeile', 'Was liefert die y-Zeile für ' + m('s') + '?', wert({ praefix: 's=', loesung: s }))],
          ziel: mitTitel(jaNein(drauf, 'Ja, auch die z-Zeile stimmt.', 'Nein, die z-Zeile stimmt nicht.'), 'z-Zeile prüfen', 'Setze ' + m('r') + ' und ' + m('s') + ' in die z-Zeile ein. Liegt ' + m('P') + ' in ' + m('E') + '?'),
          tipps: ['x-Zeile: ' + m(dez(p[0]) + '+r=' + dez(P[0])) + '. y-Zeile: ' + m(dez(p[1]) + '+s=' + dez(P[1])) + '.', 'z-Zeile: ' + m(dez(p[2]) + vz(u[2]) + 'r' + vz(v[2]) + 's') + ' muss ' + m(dez(P[2])) + ' ergeben.'],
          weg: ['r=' + r + ',\\ s=' + s, '\\text{z-Zeile: }' + dez(p[2]) + vz(u[2]) + '\\cdot ' + kl(r) + vz(v[2]) + '\\cdot ' + kl(s) + '=' + dez(p[2] + u[2] * r + v[2] * s) + (drauf ? '=' : '\\neq ') + dez(P[2])] });
      }
    ]
  });

  /* ================= L4 Koordinatenform und Normalenvektor ================= */
  A.thema('L4', {
    kurz: 'Ein <b>Normalenvektor</b> ' + m('\\vec{n}') + ' steht senkrecht auf der Ebene. Aus den Spannvektoren erhältst du ihn mit dem Kreuzprodukt ' + m('\\vec{n}=\\vec{u}\\times\\vec{v}') + '. Die <b>Koordinatenform</b> lautet ' + m('n_1x+n_2y+n_3z=d') + '. ' + m('d') + ' bekommst du, indem du einen Punkt der Ebene einsetzt.' + ' Ohne Kreuzprodukt: Setze drei Punkte in ' + m('n_1x+n_2y+n_3z=d') + ' ein (mit einem festen ' + m('d') + ', zum Beispiel ' + m('d=1') + ') und löse das Gleichungssystem wie bei einer Steckbriefaufgabe.',
    lk: 'Im LK auch die <b>Normalenform</b> ' + m('\\left(\\vec{x}-\\vec{p}\\right)\\cdot\\vec{n}=0') + ' und die Hessesche Normalenform für Abstände.',
    beispiel: { aufgabe: 'Ebene durch ' + m('P(1\\,|\\,2\\,|\\,3)') + ' mit ' + m('\\vec{n}=\\begin{pmatrix}2\\\\-1\\\\1\\end{pmatrix}') + '.', loesung: m('2x-y+z=d') + ', ' + m('d=2-2+3=3') + ', also ' + m('2x-y+z=3') + '.' },
    arten: [
      function (st) {                          /* Kreuzprodukt */
        var u, v, n;
        do { u = nichtNull(3); v = nichtNull(3); n = kreuz(u, v); } while (kollinear(u, v) || n.some(function (x) { return x === 0; }));
        return aufgabe(st, { text: 'Bestimme einen Normalenvektor der Ebene mit den Spannvektoren ' + m('\\vec{u}') + ' und ' + m('\\vec{v}') + '.', gegeben: '\\vec{u}=' + vT(u) + ',\\quad \\vec{v}=' + vT(v),
          schritte: [S('Erste Koordinate', 'Berechne ' + m('n_1=u_2v_3-u_3v_2') + '.', wert({ praefix: kl(u[1]) + '\\cdot ' + kl(v[2]) + '-' + kl(u[2]) + '\\cdot ' + kl(v[1]) + '=', loesung: n[0] })),
                     S('Zweite Koordinate', 'Berechne ' + m('n_2=u_3v_1-u_1v_3') + '.', wert({ praefix: kl(u[2]) + '\\cdot ' + kl(v[0]) + '-' + kl(u[0]) + '\\cdot ' + kl(v[2]) + '=', loesung: n[1] })),
                     S('Dritte Koordinate', 'Berechne ' + m('n_3=u_1v_2-u_2v_1') + '.', wert({ praefix: kl(u[0]) + '\\cdot ' + kl(v[1]) + '-' + kl(u[1]) + '\\cdot ' + kl(v[0]) + '=', loesung: n[2] }))],
          ziel: vek({ titel: 'Normalenvektor angeben', frage: 'Gib einen Normalenvektor an.', praefix: '\\vec{n}=', loesung: vT(n), parallel: true }),
          tipps: [m('\\vec{u}\\times\\vec{v}=\\begin{pmatrix}u_2v_3-u_3v_2\\\\u_3v_1-u_1v_3\\\\u_1v_2-u_2v_1\\end{pmatrix}') + '.', 'Probe: ' + m('\\vec{n}\\cdot\\vec{u}=0') + ' und ' + m('\\vec{n}\\cdot\\vec{v}=0') + '.'],
          weg: ['\\vec{n}=\\vec{u}\\times\\vec{v}=' + vT(n)] });
      },
      function (st) {                          /* Parameterform -> Koordinatenform */
        var p = zufallsV(4), u, v, n;
        do { u = nichtNull(3); v = nichtNull(3); n = kreuz(u, v); } while (kollinear(u, v) || n.filter(function (x) { return x === 0; }).length > 1);
        var d = skal(n, p);
        return aufgabe(st, { text: 'Bestimme eine Koordinatengleichung ' + m('n_1x+n_2y+n_3z=d') + ' der Ebene. Nimm ' + m('\\vec{n}=\\vec{u}\\times\\vec{v}') + ' und gib ' + m('d') + ' an.', gegeben: 'E:\\ \\vec{x}=' + vT(p) + '+r\\cdot ' + vT(u) + '+s\\cdot ' + vT(v),
          schritte: [S('Normalenvektor', 'Berechne ' + m('\\vec{n}=\\vec{u}\\times\\vec{v}') + '.', vek({ praefix: '\\vec{n}=', loesung: vT(n) }))],
          ziel: wert({ titel: 'd berechnen', frage: 'Setze den Stützpunkt in ' + m(summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=d') + ' ein.', praefix: 'd=', loesung: d }),
          tipps: ['Kreuzprodukt: ' + m('\\vec{n}=\\begin{pmatrix}u_2v_3-u_3v_2\\\\u_3v_1-u_1v_3\\\\u_1v_2-u_2v_1\\end{pmatrix}') + '.', m('d=\\vec{n}\\cdot\\vec{p}=' + skT(n, p)) + '.'],
          weg: ['\\vec{n}=' + vT(n), 'd=' + skT(n, p) + '=' + d, 'E:\\ ' + ebT(n, d)] });
      },
      function (st) {                          /* Punktprobe mit Koordinatenform */
        var n = nichtNull(3), P = zufallsV(3), Q = zufallsV(4), d = skal(n, P), drin = muenze();
        if (drin) { var i = n[0] ? 0 : n[1] ? 1 : 2; Q[i] = 0; var rest = d - skal(n, Q); if (rest % n[i] !== 0) { Q = P.slice(); } else Q[i] = rest / n[i]; }
        else if (skal(n, Q) === d) Q[n[0] ? 0 : n[1] ? 1 : 2] += 1;
        return aufgabe(st, { text: 'Die Ebene ' + m('E') + ' geht durch ' + m(pT('P', P)) + ' und hat den Normalenvektor ' + m('\\vec{n}=' + vT(n)) + '. Liegt ' + m(pT('Q', Q)) + ' in ' + m('E') + '?',
          schritte: [S('d bestimmen', 'Setze ' + m('P') + ' in ' + m(summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=d') + ' ein.', wert({ praefix: 'd=', loesung: d })),
                     S('Q einsetzen', 'Setze ' + m('Q') + ' in die linke Seite ein.', wert({ praefix: skT(n, Q) + '=', loesung: skal(n, Q) }))],
          ziel: mitTitel(jaNein(skal(n, Q) === d, 'Ja, Q liegt in E.', 'Nein, Q liegt nicht in E.'), 'Entscheiden', 'Liegt ' + m('Q') + ' in ' + m('E') + '?'),
          tipps: ['Koordinatenform: ' + m(summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=d') + '.', m('Q') + ' liegt in ' + m('E') + ', wenn beim Einsetzen ' + m('d') + ' herauskommt.'],
          weg: ['E:\\ ' + ebT(n, d), skT(n, Q) + '=' + skal(n, Q) + (skal(n, Q) === d ? '=d' : '\\neq d')] });
      },
      function (st) {                          /* Ebene durch drei Punkte mit einem Gleichungssystem */
        var n, P, d, det;
        do {
          n = [ohneNull(-3, 3), ohneNull(-3, 3), aus([1, -1])]; P = [];
          for (var i = 0; i < 3; i++) { var x = ganz(-2, 2), y = ganz(-2, 2); P.push([x, y, 0]); }
          d = ohneNull(-6, 6);
          P.forEach(function (p) { p[2] = (d - n[0] * p[0] - n[1] * p[1]) / n[2]; });
          det = kreuz(minus(P[1], P[0]), minus(P[2], P[0]));
        } while (!det.some(Boolean) || P.some(function (p) { return Math.abs(p[2]) > 9; }));
        var N3 = ['A', 'B', 'C'], gl = function (p) { return summe([[p[0], 'n_1'], [p[1], 'n_2'], [p[2], 'n_3']]) + '=' + d; };
        var falsch = P[0].slice(); falsch.reverse();
        return aufgabe(st, { text: 'Bestimme eine Koordinatengleichung ' + m('n_1x+n_2y+n_3z=' + d) + ' der Ebene durch ' + m(pT('A', P[0])) + ', ' + m(pT('B', P[1])) + ' und ' + m(pT('C', P[2])) + '. Setze dazu die Punkte ein und löse das Gleichungssystem.',
          schritte: [S('Gleichung für A', 'Setze ' + m('A') + ' in ' + m('n_1x+n_2y+n_3z=' + d) + ' ein. Welche Gleichung entsteht?', wahl({ optionen: [{ tex: gl(P[0]) }, { tex: gl(falsch) === gl(P[0]) ? summe([[P[0][0], 'n_1'], [P[0][1], 'n_2'], [P[0][2], 'n_3']]) + '=0' : gl(falsch) }, { tex: summe([[P[0][0], 'n_1'], [P[0][1], 'n_2'], [P[0][2], 'n_3']]) + '=' + (-d) }] })),
                     S('Erste Unbekannte', 'Stelle die Gleichungen für ' + m('B') + ' und ' + m('C') + ' genauso auf und löse das System mit dem Gauß-Verfahren. Wie groß ist ' + m('n_3') + '?', wert({ praefix: 'n_3=', loesung: n[2] }))],
          ziel: vek({ titel: 'Normalenvektor angeben', frage: 'Gib ' + m('n_1') + ', ' + m('n_2') + ' und ' + m('n_3') + ' als Vektor an.', praefix: '\\vec{n}=', loesung: vT(n) }),
          tipps: ['Gleichungssystem: ' + m(lgsT(P.map(gl))) + '.', 'Ziehe Gleichungen voneinander ab, damit Unbekannte wegfallen. Probe: Jeder Punkt muss die Gleichung erfüllen.'],
          weg: [lgsT(P.map(gl)), 'n_1=' + n[0] + ',\\ n_2=' + n[1] + ',\\ n_3=' + n[2], 'E:\\ ' + ebT(n, d)] });
      }
    ]
  });

  /* ================= L5 Spurpunkte ================= */
  function ggT(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var h = a % b; a = b; b = h; } return a; }
  A.thema('L5', {
    kurz: 'Die <b>Spurpunkte</b> sind die Schnittpunkte einer Ebene mit den Koordinatenachsen. Für den Spurpunkt auf der x-Achse setzt du ' + m('y=0') + ' und ' + m('z=0') + '. Mit den drei Spurpunkten kannst du die Ebene zeichnen. Fehlt eine Variable in der Koordinatenform, ist die Ebene parallel zu dieser Achse.' + ' Mit den Achsenabschnitten ' + m('a') + ', ' + m('b') + ', ' + m('c') + ' lautet die <b>Achsenabschnittsform</b> ' + m('\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1') + '. Die <b>Spurgerade</b> in der x-y-Ebene geht durch ' + m('S_x') + ' und ' + m('S_y') + '.',
    beispiel: { aufgabe: 'Spurpunkte von ' + m('2x+3y+6z=6') + '.', loesung: m('S_x(3\\,|\\,0\\,|\\,0)') + ', ' + m('S_y(0\\,|\\,2\\,|\\,0)') + ', ' + m('S_z(0\\,|\\,0\\,|\\,1)') + '.' },
    arten: [
      function (st) {                          /* drei Spurpunkte */
        var q = [ohneNull(-4, 4), ohneNull(-4, 4), ohneNull(-4, 4)], L = Math.abs(q[0] * q[1] * q[2]) / ggT(ggT(q[0] * q[1], q[1] * q[2]), q[0] * q[2]);
        var n = q.map(function (x) { return L / x; }), g = ggT(ggT(n[0], n[1]), n[2]); n = n.map(function (x) { return x / g; }); var d = L / g;
        var namen = ['S_x', 'S_y', 'S_z'];
        return aufgabe(st, { text: 'Bestimme die Spurpunkte der Ebene. Gib jeweils die Koordinate auf der Achse an.', gegeben: 'E:\\ ' + ebT(n, d),
          schritte: [],
          ziel: [0, 1, 2].map(function (i) { return wert({ titel: 'Spurpunkt ' + namen[i].replace('_', ''), frage: 'Setze die anderen beiden Koordinaten 0. Welche ' + XYZ[i] + '-Koordinate hat ' + m(namen[i]) + '?', praefix: XYZ[i] + '=', loesung: q[i] }); }),
          tipps: ['Für ' + m('S_x') + ': ' + m('y=z=0') + ', also ' + m(n[0] + 'x=' + d) + '.', 'Genauso für ' + m('S_y') + ' und ' + m('S_z') + '.'],
          weg: [namen.map(function (nm, i) { return nm + '(' + [0, 1, 2].map(function (j) { return j === i ? q[i] : 0; }).join('\\,|\\,') + ')'; }).join(',\\ ')] });
      },
      function (st) {                          /* Lage einer besonderen Ebene */
        var fehlt = ganz(0, 2), zwei = muenze(), n = [ohneNull(-4, 4), ohneNull(-4, 4), ohneNull(-4, 4)], d = ohneNull(-8, 8), bleibt = ganz(0, 2);
        n[fehlt] = 0; if (zwei) { bleibt = (fehlt + 1 + ganz(0, 1)) % 3; n = n.map(function (x, i) { return i === bleibt ? x : 0; }); }
        var fehlen = XYZ.filter(function (x, i) { return n[i] === 0; });
        var opt1 = zwei ? [fehlen.join(' und '), XYZ[bleibt], 'keine'] : [XYZ[fehlt], XYZ[(fehlt + 1) % 3], 'keine'];
        var ebene = zwei ? fehlen.join('') + '-Ebene' : '';
        var lagen = zwei ? ['Sie ist parallel zur ' + fehlen.join('-') + '-Ebene.', 'Sie ist parallel zur ' + XYZ[bleibt] + '-Achse.', 'Sie enthält die ' + XYZ[bleibt] + '-Achse.']
                         : ['Sie ist parallel zur ' + XYZ[fehlt] + '-Achse.', 'Sie ist parallel zur ' + XYZ[(fehlt + 1) % 3] + '-Achse.', 'Sie ist parallel zu keiner Achse.'];
        return aufgabe(st, { text: 'Beschreibe die besondere Lage der Ebene im Koordinatensystem.', gegeben: 'E:\\ ' + ebT(n, d),
          schritte: [S('Fehlende Variablen', 'Welche Variable kommt in der Gleichung nicht vor?', wahl({ optionen: opt1.map(function (t, i) { return { html: t === 'keine' ? 'Es fehlt keine.' : t.indexOf('und') > 0 ? t : t, ok: i === 0 }; }) }))],
          ziel: mitTitel(wahl({ optionen: lagen.map(function (t, i) { return { html: t, ok: i === 0 }; }) }), 'Lage deuten', 'Welche Aussage stimmt?'),
          tipps: ['Fehlt ' + m('x') + ', darf ' + m('x') + ' beliebig sein: Die Ebene läuft parallel zur x-Achse.', zwei ? 'Fehlen zwei Variablen, ist die Ebene parallel zur Koordinatenebene dieser beiden.' : 'Prüfe, welche Koordinate beliebig sein darf.'],
          weg: [{ text: (zwei ? 'Es fehlen ' + fehlen.join(' und ') + '. ' : 'Es fehlt ' + XYZ[fehlt] + '. ') + lagen[0] }] });
      },
      function (st) {                          /* Achsenabschnittsform */
        var q = [ohneNull(-6, 6), ohneNull(-6, 6), ohneNull(-6, 6)], L = Math.abs(q[0]), namen = ['S_x', 'S_y', 'S_z'];
        L = Math.abs(L * q[1]) / ggT(L, q[1]); L = Math.abs(L * q[2]) / ggT(L, q[2]);
        var n = q.map(function (x) { return L / x; }), aa = '\\frac{x}{' + q[0] + '}+\\frac{y}{' + q[1] + '}+\\frac{z}{' + q[2] + '}=1';
        return aufgabe(st, { text: 'Eine Ebene schneidet die Koordinatenachsen in ' + m('S_x(' + q[0] + '\\,|\\,0\\,|\\,0)') + ', ' + m('S_y(0\\,|\\,' + q[1] + '\\,|\\,0)') + ' und ' + m('S_z(0\\,|\\,0\\,|\\,' + q[2] + ')') + '. Bestimme eine Koordinatengleichung der Form ' + m('n_1x+n_2y+n_3z=' + L) + '.',
          schritte: [S('Achsenabschnittsform', 'Welche Gleichung hat die Ebene in Achsenabschnittsform?', wahl({ optionen: [{ tex: aa }, { tex: q[0] + 'x' + vz(q[1]) + 'y' + vz(q[2]) + 'z=1' }, { tex: '\\frac{x}{' + q[0] + '}+\\frac{y}{' + q[1] + '}+\\frac{z}{' + q[2] + '}=0' }] })),
                     S('Mit ' + L + ' multiplizieren', 'Multipliziere die Gleichung mit ' + m(String(L)) + '. Welche Zahl steht dann vor ' + m('x') + '?', wert({ praefix: 'n_1=', loesung: n[0] }))],
          ziel: vek({ titel: 'Koordinatengleichung', frage: 'Gib die Zahlen vor ' + m('x') + ', ' + m('y') + ' und ' + m('z') + ' als Vektor an.', praefix: '\\vec{n}=', loesung: vT(n) }),
          tipps: ['Achsenabschnittsform: ' + m('\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1') + ', wobei ' + m('a') + ', ' + m('b') + ', ' + m('c') + ' die Achsenabschnitte sind.', 'Probe: ' + m('S_x') + ' eingesetzt ergibt ' + m(n[0] + '\\cdot ' + kl(q[0]) + '=' + L) + '.'],
          weg: [aa, '\\left|\\cdot ' + L + '\\right.:\\quad ' + ebT(n, L)] });
      }
    ]
  });

  /* ================= L6 Schnittpunkt Gerade–Ebene ================= */
  A.thema('L6', {
    kurz: 'Den <b>Schnittpunkt</b> einer Geraden ' + m('g:\\ \\vec{x}=\\vec{p}+t\\cdot\\vec{u}') + ' mit einer Ebene in Koordinatenform findest du so: Setze die Koordinaten der Geraden in die Ebenengleichung ein, löse nach ' + m('t') + ' auf und setze ' + m('t') + ' in die Gerade ein. Ist ' + m('\\vec{n}\\cdot\\vec{u}=0') + ', ist die Gerade parallel zur Ebene oder liegt in ihr.',
    beispiel: { aufgabe: 'Schnittpunkt von ' + m('g:\\ \\vec{x}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}+t\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}') + ' mit ' + m('x+y+z=7') + '.', loesung: m('(1+t)+t+2=7') + ', also ' + m('t=2') + '. ' + m('S(3\\,|\\,2\\,|\\,2)') + '.' },
    arten: [
      function (st) {                          /* Schnittpunkt berechnen */
        var n = nichtNull(3), u, p = zufallsV(4), t = ohneNull(-3, 3);
        do { u = nichtNull(3); } while (skal(n, u) === 0);
        var Sp = plus(p, mal(t, u)), d = skal(n, Sp), ins = summe([[skal(n, u), 't'], [skal(n, p), '']]);
        return aufgabe(st, { text: 'Berechne den Schnittpunkt der Geraden mit der Ebene.', gegeben: H.untereinander(['g:\\ \\vec{x}=' + vT(p) + '+t\\cdot ' + vT(u), 'E:\\ ' + ebT(n, d)]),
          schritte: [S('Einsetzen', 'Setze die Koordinaten der Geraden in die linke Seite von ' + m('E') + ' ein und fasse zusammen.', term({ praefix: '', einheit: '= ' + dezText(d), loesung: ins, variable: 't', bausteine: ['t'], form: ['zusammengefasst'] })),
                     S('t bestimmen', 'Löse nach ' + m('t') + ' auf.', wert({ praefix: 't=', loesung: t }))],
          ziel: vek({ titel: 'Schnittpunkt angeben', frage: 'Setze ' + m('t') + ' in die Gerade ein. Gib den Ortsvektor an.', praefix: '\\vec{s}=', loesung: vT(Sp) }),
          tipps: ['Koordinaten von ' + m('g') + ': ' + m('x=' + dez(p[0]) + vz(u[0]) + 't') + ', ' + m('y=' + dez(p[1]) + vz(u[1]) + 't') + ', ' + m('z=' + dez(p[2]) + vz(u[2]) + 't') + '.', m(ins + '=' + d) + '.'],
          weg: [ins + '=' + d + '\\ \\Rightarrow\\ t=' + t, '\\vec{s}=' + vT(p) + vz(t) + '\\cdot ' + vT(u) + '=' + vT(Sp)] });
      },
      function (st) {                          /* Lage von Gerade und Ebene */
        var n = nichtNull(3), u, p = zufallsV(4), fall = ganz(0, 2), d;
        do { u = nichtNull(3); } while ((skal(n, u) === 0) !== (fall > 0));
        d = fall === 1 ? skal(n, p) : skal(n, p) + (fall === 2 ? aus([-3, -2, -1, 1, 2, 3]) : ganz(-4, 4));
        var lagen = ['Die Gerade schneidet die Ebene.', 'Die Gerade liegt in der Ebene.', 'Die Gerade ist echt parallel zur Ebene.'];
        return aufgabe(st, { text: 'Untersuche die Lage der Geraden zur Ebene.', gegeben: H.untereinander(['g:\\ \\vec{x}=' + vT(p) + '+t\\cdot ' + vT(u), 'E:\\ ' + ebT(n, d)]),
          schritte: [S('Richtung prüfen', 'Berechne ' + m('\\vec{n}\\cdot\\vec{u}') + '.', wert({ praefix: '\\vec{n}\\cdot\\vec{u}=', loesung: skal(n, u) })),
                     S('Stützpunkt prüfen', 'Setze den Stützpunkt von ' + m('g') + ' in die linke Seite von ' + m('E') + ' ein.', wert({ praefix: '', loesung: skal(n, p) }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: lagen.map(function (t, i) { return { html: t, ok: i === fall }; }) }), 'Lage angeben', 'Welche Lage liegt vor?'),
          tipps: [m('\\vec{n}\\cdot\\vec{u}\\neq 0') + ': Die Gerade schneidet die Ebene.', 'Ist ' + m('\\vec{n}\\cdot\\vec{u}=0') + ', entscheidet die Punktprobe: Liegt der Stützpunkt in ' + m('E') + '?'],
          weg: ['\\vec{n}\\cdot\\vec{u}=' + skal(n, u) + ',\\quad \\vec{n}\\cdot\\vec{p}=' + skal(n, p) + (skal(n, p) === d ? '=' : '\\neq ') + d, { text: lagen[fall] }] });
      }
    ]
  });

  /* ================= L7 Schnittwinkel ================= */
  function winkelPaar(art) {
    var a, b, sk;
    do { a = laengenV(); b = laengenV(); sk = skal(a, b); } while (sk === 0 || kollinear(a, b) || Math.abs(sk) === betrag(a) * betrag(b));
    return { a: a, b: b, sk: sk, la: betrag(a), lb: betrag(b) };
  }
  function l7Art(art) {
    var namen = [['\\vec{u}', '\\vec{v}', 'zwischen den Geraden', '\\cos'], ['\\vec{n}', '\\vec{u}', 'zwischen der Geraden und der Ebene', '\\sin'], ['\\vec{n}_1', '\\vec{n}_2', 'zwischen den Ebenen', '\\cos']][art];
    return function (st) {
      var W = winkelPaar(), q = Math.abs(W.sk) / (W.la * W.lb), w = art === 1 ? runde(Math.asin(q) * 180 / Math.PI, 1) : grad(q);
      var p1 = zufallsV(3), p2 = zufallsV(3), d1 = ganz(-6, 6), d2 = ganz(-6, 6);
      var geg = art === 0 ? H.untereinander(['g:\\ \\vec{x}=' + vT(p1) + '+r\\cdot ' + vT(W.a), 'h:\\ \\vec{x}=' + vT(p2) + '+s\\cdot ' + vT(W.b)])
              : art === 1 ? H.untereinander(['E:\\ ' + ebT(W.a, d1), 'g:\\ \\vec{x}=' + vT(p1) + '+t\\cdot ' + vT(W.b)])
              : 'E_1:\\ ' + ebT(W.a, d1) + ',\\quad E_2:\\ ' + ebT(W.b, d2);
      var formel = namen[3] + '(\\alpha)=\\frac{\\left|' + namen[0] + '\\cdot ' + namen[1] + '\\right|}{\\left|' + namen[0] + '\\right|\\cdot\\left|' + namen[1] + '\\right|}';
      return aufgabe(st, { text: 'Berechne den Schnittwinkel ' + namen[2] + '.', gegeben: geg,
        schritte: [S('Skalarprodukt', 'Berechne ' + m(namen[0] + '\\cdot ' + namen[1]) + '.', wert({ praefix: namen[0] + '\\cdot ' + namen[1] + '=', loesung: W.sk })),
                   S('Längen multiplizieren', 'Berechne ' + m('\\left|' + namen[0] + '\\right|\\cdot\\left|' + namen[1] + '\\right|') + '.', wert({ praefix: '\\left|' + namen[0] + '\\right|\\cdot\\left|' + namen[1] + '\\right|=', loesung: W.la * W.lb, bausteine: ['wurzel'] }))],
        ziel: gerundet({ titel: 'Winkel berechnen', frage: 'Nutze ' + m(formel) + ' und runde auf eine Nachkommastelle.', praefix: '\\alpha\\approx', einheit: '°', loesung: dez(w, 1), toleranz: 0.06 }),
        tipps: [art === 1 ? 'Zwischen Gerade und Ebene nimmst du den Sinus, weil ' + m('\\vec{n}') + ' senkrecht auf der Ebene steht.' : 'Der Betrag im Zähler sorgt dafür, dass der Winkel höchstens 90° ist.', m(namen[3] + '(\\alpha)=\\frac{' + Math.abs(W.sk) + '}{' + (W.la * W.lb) + '}') + '.'],
        weg: [namen[3] + '(\\alpha)=\\frac{\\left|' + W.sk + '\\right|}{' + W.la + '\\cdot ' + W.lb + '}', '\\alpha\\approx ' + dez(w, 1) + '^{\\circ}'] });
    };
  }
  A.thema('L7', {
    kurz: 'Schnittwinkel berechnest du mit Richtungs- und Normalenvektoren. Zwei Geraden: ' + m('\\cos(\\alpha)=\\frac{\\left|\\vec{u}\\cdot\\vec{v}\\right|}{\\left|\\vec{u}\\right|\\cdot\\left|\\vec{v}\\right|}') + '. Zwei Ebenen: dasselbe mit den Normalenvektoren. Gerade und Ebene: ' + m('\\sin(\\alpha)=\\frac{\\left|\\vec{n}\\cdot\\vec{u}\\right|}{\\left|\\vec{n}\\right|\\cdot\\left|\\vec{u}\\right|}') + '.',
    beispiel: { aufgabe: 'Winkel zwischen ' + m('x+2y+2z=1') + ' und ' + m('2x+y-2z=0') + '.', loesung: m('\\cos(\\alpha)=\\frac{\\left|2+2-4\\right|}{3\\cdot 3}=0') + ', also ' + m('\\alpha=90^{\\circ}') + '.' },
    arten: [l7Art(0), l7Art(1), l7Art(2)]
  });

  /* ================= L8 Spiegeln an Ebenen ================= */
  A.thema('L8', {
    kurz: 'So spiegelst du einen Punkt ' + m('P') + ' an einer Ebene: 1. Lotgerade ' + m('\\vec{x}=\\vec{p}+t\\cdot\\vec{n}') + ' aufstellen. 2. Mit der Ebene schneiden: Das liefert ' + m('t') + ' und den Lotfußpunkt ' + m('F') + '. 3. Doppelt so weit gehen: ' + m("\\vec{p}\\,'=\\vec{p}+2t\\cdot\\vec{n}") + '.',
    lk: 'Im LK berechnest du auch den <b>Abstand</b> eines Punktes von einer Ebene, zum Beispiel mit der Hesseschen Normalenform ' + m('d=\\frac{\\left|n_1p_1+n_2p_2+n_3p_3-d\\right|}{\\left|\\vec{n}\\right|}') + '. Übungen dazu findest du im Thema <b>K4</b>.',
    beispiel: { aufgabe: 'Spiegle ' + m('P(1\\,|\\,1\\,|\\,5)') + ' an ' + m('z=2') + '.', loesung: 'Lotfußpunkt ' + m('F(1\\,|\\,1\\,|\\,2)') + ', Spiegelpunkt ' + m("P'(1\\,|\\,1\\,|\\,-1)") + '.' },
    arten: [
      function (st) {                          /* Spiegeln an einer schrägen Ebene */
        var n = nichtNull(2), F = zufallsV(3), t0 = aus([-2, -1, 1, 2]), P = minus(F, mal(t0, n)), d = skal(n, F), P2 = plus(P, mal(2 * t0, n));
        var ins = summe([[skal(n, n), 't'], [skal(n, P), '']]);
        return aufgabe(st, { text: 'Spiegle den Punkt ' + m(pT('P', P)) + ' an der Ebene. Gib den Ortsvektor des Spiegelpunkts an.', gegeben: 'E:\\ ' + ebT(n, d),
          schritte: [S('Lotgerade einsetzen', 'Setze die Lotgerade ' + m('\\vec{x}=\\vec{p}+t\\cdot\\vec{n}') + ' in ' + m('E') + ' ein. Wie groß ist ' + m('t') + '?', wert({ praefix: 't=', loesung: t0 })),
                     S('Lotfußpunkt', 'Berechne den Lotfußpunkt ' + m('F') + '.', vek({ praefix: '\\vec{f}=', loesung: vT(F) }))],
          ziel: vek({ titel: 'Spiegelpunkt angeben', frage: 'Gehe von ' + m('P') + ' aus doppelt so weit: ' + m('\\vec{p}+2t\\cdot\\vec{n}') + '.', praefix: "\\vec{p}\\,'=", loesung: vT(P2) }),
          tipps: ['Lotgerade: ' + m('\\vec{x}=' + vT(P) + '+t\\cdot ' + vT(n)) + '. Eingesetzt: ' + m(ins + '=' + d) + '.', m('\\vec{f}=\\vec{p}+t\\cdot\\vec{n}') + ', ' + m("\\vec{p}\\,'=\\vec{p}+2t\\cdot\\vec{n}") + '.'],
          weg: [ins + '=' + d + '\\ \\Rightarrow\\ t=' + t0, '\\vec{f}=' + vT(F), "\\vec{p}\\,'=" + vT(P) + vz(2 * t0) + '\\cdot ' + vT(n) + '=' + vT(P2)] });
      },
      function (st) {                          /* Spiegeln an einer achsenparallelen Ebene */
        var i = ganz(0, 2), k = ganz(-3, 3), P = zufallsV(5); if (P[i] === k) P[i] += aus([-2, 2]);
        var P2 = P.slice(); P2[i] = 2 * k - P[i];
        return aufgabe(st, { text: 'Spiegle ' + m(pT('P', P)) + ' an der Ebene ' + m('E:\\ ' + XYZ[i] + '=' + k) + '. Gib den Ortsvektor des Spiegelpunkts an.',
          schritte: [S('Abstand bestimmen', 'Wie weit ist ' + m('P') + ' von der Ebene entfernt?', wert({ praefix: '', loesung: Math.abs(P[i] - k), einheit: 'LE' }))],
          ziel: vek({ titel: 'Spiegelpunkt angeben', frage: 'Nur die ' + XYZ[i] + '-Koordinate ändert sich.', praefix: "\\vec{p}\\,'=", loesung: vT(P2) }),
          tipps: ['Die Ebene ' + m(XYZ[i] + '=' + k) + ' ist parallel zu einer Koordinatenebene. Der Normalenvektor zeigt in ' + XYZ[i] + '-Richtung.', 'Neue ' + XYZ[i] + '-Koordinate: ' + m('2\\cdot ' + kl(k) + '-' + kl(P[i]) + '=' + P2[i]) + '.'],
          weg: ['\\text{Abstand: }\\left|' + P[i] + '-' + kl(k) + '\\right|=' + Math.abs(P[i] - k), "\\vec{p}\\,'=" + vT(P2)] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
