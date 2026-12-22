/* Aufgaben – nur Leistungskurs: K1 bis K5 (Q1) und K6 bis K10 (Q2)
   Grundlage: schulinternes Curriculum SII (LK-A1, LK-A4, LK-G2, LK-G4, LK-A6, LK-A7, LK-S3, LK-S4, LK-S5).
   Nutzt die Vektor-Helfer aus aufgaben-v.js, muss also danach geladen werden. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze,
      dez = H.dez, kl = H.kl, vz = H.vz, summe = H.summe, poly = H.poly, m = H.m, runde = H.runde, Br = H.Br, brTex = H.brTex, linTex = H.linTex,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, gerundet = H.gerundet,
      vek = H.vek, vT = H.vT, pT = H.pT, plus = H.vplus, minus = H.vminus, mal = H.vmal, skal = H.skal,
      zufallsV = H.zufallsV, nichtNull = H.nichtNull, kollinear = H.kollinear, laengenV = H.laengenV;
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 6); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function rund(o, st, tol) { st = st || 2; o.loesung = dez(o.loesung, st); o.toleranz = tol || 0.6 * Math.pow(10, -st); o.bausteine = o.bausteine || ['bruch', 'wurzel']; return gerundet(o); }
  function stellen(st) { return st === 1 ? 'eine Nachkommastelle' : st === 2 ? 'zwei Nachkommastellen' : st === 3 ? 'drei Nachkommastellen' : 'vier Nachkommastellen'; }
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function termIn(v, o) { o.variable = v; o.bausteine = o.bausteine || [v, 'hoch2', 'hoch', 'bruch']; return term(o); }
  function fk(a) { return a === 1 ? '' : a === -1 ? '-' : dez(a, 4); }
  function plusT(s, t) { if (!s || s === '0') return t; if (!t || t === '0') return s; return s + (t.charAt(0) === '-' ? '' : '+') + t; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function betrag(a) { return Math.sqrt(skal(a, a)); }
  function gekuerzt(v) { var g = v.reduce(function (s, x) { return H.ggt(s, x); }, 0) || 1; return v.map(function (x) { return x / g; }); }
  function ebT(n, d) { return summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=' + dez(d, 4); }
  function gT(name, p, u, par) { return name + ':\\ \\vec{x}=' + vT(p) + '+' + (par || 't') + '\\cdot ' + vT(u); }
  /* Standardnormalverteilung (Näherung von Abramowitz/Stegun, Fehler < 2·10⁻⁷) */
  function Phi(z) {
    var t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
    var e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
    return z >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e);
  }
  var EB = ['x', 'ehoch', 'hoch2', 'hoch', 'bruch'], TRIG = ['x', 'sin', 'cos', 'bruch'], LN = ['x', 'ln', 'hoch2', 'hoch', 'bruch'];
  var SIGMA = [{ p: 90, c: 1.64 }, { p: 95, c: 1.96 }, { p: 99, c: 2.58 }];

  /* ================= K1 Kettenregel ================= */
  A.thema('K1', {
    kurz: 'Eine <b>verkettete Funktion</b> ' + m('f(x)=u(v(x))') + ' hat eine äußere Funktion ' + m('u') + ' und eine innere Funktion ' + m('v') + '. <b>Kettenregel:</b> ' + m("f'(x)=u'(v(x))\\cdot v'(x)") + ', also „äußere Ableitung mal innere Ableitung“. Die innere Funktion bleibt beim Ableiten der äußeren unverändert stehen.' + ' <b>Lineare Näherung:</b> Nahe bei ' + m('x_0') + ' gilt ' + m("f(x)\\approx f(x_0)+f'(x_0)\\cdot(x-x_0)") + '. Die Potenzregel gilt auch für <b>rationale Exponenten</b>: ' + m("\\left(x^{\\frac{p}{q}}\\right)'=\\frac{p}{q}x^{\\frac{p}{q}-1}") + ', zum Beispiel ' + m('\\sqrt[3]{x^2}=x^{\\frac{2}{3}}') + '.',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=(3x-1)^4') + ' ab.', loesung: m("f'(x)=4(3x-1)^3\\cdot 3=12(3x-1)^3") + '.' },
    arten: [
      function (st) {                          /* Potenz einer linearen Funktion */
        var a = aus([1, 1, 2, -1, 3]), b = aus([2, 3, 4, -2, 5]), c = ohneNull(-5, 5), n = aus([2, 3, 4, 5]);
        var inn = poly([b, c]), pot = function (e) { return e === 1 ? '\\left(' + inn + '\\right)' : '\\left(' + inn + '\\right)^{' + e + '}'; };
        var f = fk(a) + pot(n), aussen = fk(a * n) + pot(n - 1), f1 = fk(a * n * b) + pot(n - 1);
        return aufgabe(st, { text: 'Leite mit der Kettenregel ab.', gegeben: 'f(x)=' + f,
          schritte: [S('Innere Ableitung', 'Leite die innere Funktion ' + m('v(x)=' + inn) + ' ab.', wert({ praefix: "v'(x)=", loesung: b })),
                     S('Äußere Ableitung', 'Leite die äußere Funktion ab. Die Klammer bleibt stehen.', term({ praefix: "u'(v(x))=", loesung: aussen }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Multipliziere äußere und innere Ableitung und fasse die Faktoren vor der Klammer zusammen.', praefix: "f'(x)=", loesung: f1 }),
          tipps: ['Äußere Funktion: ' + m(fk(a) + 'z^{' + n + '}') + ', innere Funktion: ' + m(inn) + '.', m("f'(x)=" + aussen + '\\cdot ' + kl(b)) + '.'],
          weg: ["v'(x)=" + b, "u'(v(x))=" + aussen, "f'(x)=" + f1] });
      },
      function (st) {                          /* e-Funktion mit quadratischem Exponenten */
        var a = aus([1, 2, 3, -1, -2]), p = aus([1, -1, 0.5, -0.5]), q = ganz(-3, 3), ex = summe([[p, 'x^2'], [q, 'x']]), e = 'e^{' + ex + '}';
        var inn1 = summe([[2 * p, 'x'], [q, '']]), f1 = (a === 1 ? '' : a === -1 ? '-' : a) + '\\left(' + inn1 + '\\right)' + e;
        return aufgabe(st, { text: 'Leite mit der Kettenregel ab.', gegeben: 'f(x)=' + fk(a) + e,
          schritte: [S('Innere Ableitung', 'Leite den Exponenten ' + m(ex) + ' ab.', term({ praefix: "v'(x)=", loesung: inn1, bausteine: EB }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Multipliziere mit der inneren Ableitung.', praefix: "f'(x)=", loesung: f1, bausteine: EB, bereich: { x: [-1.5, 1.5] } }),
          tipps: ['Die äußere Funktion ' + m('e^{z}') + ' bleibt beim Ableiten gleich.', m("f'(x)=" + fk(a) + e + '\\cdot\\left(' + inn1 + '\\right)') + '.'],
          weg: ["v'(x)=" + inn1, "f'(x)=" + f1] });
      },
      function (st) {                          /* Sinus und Kosinus mit linearer innerer Funktion */
        var a = aus([1, 2, 3, -1, -2, 4]), b = aus([2, 3, 4, -2, 0.5]), c = ganz(-3, 3), sinus = muenze(), inn = summe([[b, 'x'], [c, '']]);
        var fn = sinus ? '\\sin' : '\\cos', fn1 = sinus ? '\\cos' : '\\sin', k = sinus ? a * b : -a * b;
        var f = fk(a) + fn + '\\left(' + inn + '\\right)', f1 = fk(runde(k, 4)) + fn1 + '\\left(' + inn + '\\right)';
        return aufgabe(st, { text: 'Leite mit der Kettenregel ab.', gegeben: 'f(x)=' + f,
          schritte: [S('Innere Ableitung', 'Leite das Argument ' + m(inn) + ' ab.', wert({ praefix: "v'(x)=", loesung: b })),
                     S('Äußere Ableitung', 'Leite ' + m(fk(a) + fn + '(z)') + ' nach ' + m('z') + ' ab und setze ' + m('z=' + inn) + ' ein.', term({ praefix: '', loesung: (sinus ? fk(a) : fk(-a)) + fn1 + '\\left(' + inn + '\\right)', bausteine: TRIG }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Multipliziere mit der inneren Ableitung.', praefix: "f'(x)=", loesung: f1, bausteine: TRIG }),
          tipps: [m("\\left(\\sin(z)\\right)'=\\cos(z)") + ' und ' + m("\\left(\\cos(z)\\right)'=-\\sin(z)") + '.', 'Die innere Ableitung ' + m(dez(b)) + ' kommt als Faktor dazu.'],
          weg: ["v'(x)=" + dez(b), "f'(x)=" + f1] });
      },
      function (st) {                          /* lokale lineare Approximation */
        var w = aus([2, 3, 4, 5]), a = aus([1, 2, 3, 4]), x0 = ganz(-2, 3), b = w * w - a * x0, h = aus([0.1, -0.1, 0.2, 0.05]), x1 = runde(x0 + h, 4);
        var inn = poly([a, b]), f1 = Br(a, 2 * w), naeh = w + a * h / (2 * w), echt = Math.sqrt(a * x1 + b);
        return aufgabe(st, { text: 'Nähere ' + m('f(' + dez(x1) + ')') + ' mit der Tangente an der Stelle ' + m('x_0=' + x0) + ' an (lokale lineare Näherung). Runde auf ' + stellen(4) + '.', gegeben: 'f(x)=\\sqrt{' + inn + '}',
          schritte: [S('Funktionswert', 'Berechne ' + m('f(' + x0 + ')') + '.', wert({ praefix: 'f(' + x0 + ')=', loesung: w })),
                     S('Ableitung an der Stelle', 'Leite mit der Kettenregel ab: ' + m("f'(x)=\\frac{" + a + '}{2\\sqrt{' + inn + '}}') + '. Berechne ' + m("f'(" + x0 + ')') + '.', zahl({ praefix: "f'(" + x0 + ')=', loesung: brTex(f1) }))],
          ziel: rund({ titel: 'Näherungswert', frage: 'Rechne ' + m("f(x_0+h)\\approx f(x_0)+f'(x_0)\\cdot h") + ' mit ' + m('h=' + dez(h)) + '.', praefix: 'f(' + dez(x1) + ')\\approx', loesung: naeh }, 4, 0.0006),
          tipps: ['Nahe bei ' + m('x_0') + ' liegt der Graph fast auf der Tangente: ' + m("f(x)\\approx f(x_0)+f'(x_0)\\cdot(x-x_0)") + '.', m(w + '+' + brTex(f1) + '\\cdot ' + kl(h)) + '.'],
          weg: ['f(' + x0 + ')=\\sqrt{' + (w * w) + '}=' + w + ',\\quad f\'(' + x0 + ')=' + brTex(f1), 'f(' + dez(x1) + ')\\approx ' + w + '+' + brTex(f1) + '\\cdot ' + kl(h) + '\\approx ' + dez(naeh, 4), { text: 'Zum Vergleich: Der genaue Wert ist etwa ' + String(runde(echt, 4)).replace('.', ',') + '.' }] });
      },
      function (st) {                          /* Potenzen mit rationalen Exponenten ableiten */
        var F = aus([{ w: '\\sqrt[3]{x^2}', p: 2, q: 3, x0: [8, 27] }, { w: '\\sqrt{x^3}', p: 3, q: 2, x0: [4, 9] }, { w: '\\sqrt[4]{x}', p: 1, q: 4, x0: [16, 81] }, { w: '\\frac{1}{\\sqrt{x}}', p: -1, q: 2, x0: [4, 9] }, { w: '\\sqrt[3]{x}', p: 1, q: 3, x0: [8, 27] }]);
        var c = aus([1, 2, 3, 6]), r = Br(F.p, F.q), r1 = Br(F.p - F.q, F.q), x0 = aus(F.x0), wurzel = Math.round(Math.pow(x0, 1 / F.q));
        var cr = Br(c * F.p, F.q), wert0 = Br(c * F.p * Math.pow(wurzel, F.p - F.q) * (F.p - F.q < 0 ? 1 : 1), F.q);
        if (F.p - F.q < 0) wert0 = Br(c * F.p, F.q * Math.pow(wurzel, F.q - F.p));
        var ex = function (b) { return b.d === 1 ? String(b.n) : (b.n < 0 ? '-' : '') + '\\frac{' + Math.abs(b.n) + '}{' + b.d + '}'; };
        var fT = (c === 1 ? '' : c) + (F.p < 0 ? '\\cdot ' : '') + F.w, pot = (c === 1 ? '' : c) + 'x^{' + ex(r) + '}', d1 = brTex(cr).replace(/^1$/, '') + 'x^{' + ex(r1) + '}';
        var optionen = [{ tex: 'x^{' + ex(r) + '}' }, { tex: 'x^{' + ex(Br(F.q, F.p)) + '}' }, { tex: 'x^{' + ex(Br(-F.p, F.q)) + '}' }];
        return aufgabe(st, { text: 'Bestimme die Steigung des Graphen an der Stelle ' + m('x=' + x0) + '.', gegeben: 'f(x)=' + fT,
          schritte: [S('Als Potenz schreiben', 'Welche Potenz ist ' + m(F.w) + '?', wahl({ optionen: optionen })),
                     S('Ableiten', 'Leite ' + m(pot) + ' mit der Potenzregel ab.', term({ praefix: "f'(x)=", loesung: d1, bereich: { x: [0.5, 4] }, bausteine: ['x', 'hoch', 'bruch', 'wurzel'] }))],
          ziel: zahl({ titel: 'Steigung berechnen', frage: 'Setze ' + m('x=' + x0) + ' ein. Es gilt ' + m((F.q === 2 ? '\\sqrt{' : '\\sqrt[' + F.q + ']{') + x0 + '}=' + wurzel) + '.', praefix: "f'(" + x0 + ')=', loesung: brTex(wert0) }),
          tipps: [m('\\sqrt[q]{x^p}=x^{\\frac{p}{q}}') + ' und ' + m('\\frac{1}{x^r}=x^{-r}') + '. Die Potenzregel ' + m("\\left(x^r\\right)'=r\\cdot x^{r-1}") + ' gilt auch für rationale ' + m('r') + '.', m("f'(x)=" + d1) + '.'],
          weg: ['f(x)=' + pot, "f'(x)=" + brTex(cr) + '\\cdot x^{' + ex(r) + '-1}=' + d1, "f'(" + x0 + ')=' + brTex(wert0)] });
      }
    ]
  });

  /* ================= K2 Funktionenscharen und Ortskurven ================= */
  function scharT(k, d, a) { return summe([[k, 'x^2']]) + (a ? '+' + a + 'x' : '') + (d ? vz(d) : ''); }
  A.thema('K2', {
    kurz: 'Eine <b>Funktionenschar</b> ' + m('f_a') + ' enthält einen Parameter ' + m('a') + '. Du rechnest mit ' + m('a') + ' wie mit einer festen Zahl und bekommst Extrem- oder Wendepunkte in Abhängigkeit von ' + m('a') + '. Die <b>Ortskurve</b> dieser Punkte findest du so: ' + m('x') + '-Koordinate nach ' + m('a') + ' auflösen und in die ' + m('y') + '-Koordinate einsetzen. <b>Gemeinsame Punkte</b> aller Graphen: ' + m('f_a(x)=f_b(x)') + ' für ' + m('a\\neq b') + ' lösen.',
    beispiel: { aufgabe: m('f_a(x)=x^2-ax') + ': Tiefpunkt und Ortskurve.', loesung: m("f_a'(x)=2x-a=0") + ', also ' + m('x=\\frac{a}{2}') + ', ' + m('T\\left(\\frac{a}{2}\\,\\middle|\\,-\\frac{a^2}{4}\\right)') + '. Aus ' + m('a=2x') + ' folgt die Ortskurve ' + m('y=-x^2') + '.' },
    arten: [
      function (st) {                          /* Extrempunkt in Abhängigkeit von a */
        var k = aus([1, -1, 2, -2]), xE = linTex(Br(-1, 2 * k), Br(0, 1), 'a'), yE = linTex(Br(-1, 4 * k), Br(0, 1), 'a^{2}'), art = k < 0 ? 'Hochpunkt' : 'Tiefpunkt';
        var AB = ['a', 'x', 'hoch2', 'bruch'];
        return aufgabe(st, { text: 'Bestimme den ' + art + ' des Graphen in Abhängigkeit von ' + m('a') + ' (' + m('a\\neq 0') + ').', gegeben: 'f_a(x)=' + scharT(k, 0, 'a'),
          schritte: [S('Ableitung', 'Leite nach ' + m('x') + ' ab. ' + m('a') + ' ist dabei eine feste Zahl.', term({ praefix: "f_a'(x)=", loesung: summe([[2 * k, 'x']]) + '+a', bausteine: AB }))],
          ziel: [term({ titel: 'x-Koordinate', frage: 'Löse ' + m("f_a'(x)=0") + ' nach ' + m('x') + ' auf.', praefix: 'x_E=', loesung: xE, variable: 'a', bausteine: AB }),
                 term({ titel: 'y-Koordinate', frage: 'Setze ' + m('x_E') + ' in ' + m('f_a') + ' ein und fasse zusammen.', praefix: 'y_E=', loesung: yE, variable: 'a', bausteine: AB })],
          tipps: [m("f_a'(x)=" + summe([[2 * k, 'x']]) + '+a=0') + '.', m('f_a\\left(' + xE + '\\right)') + ' ausrechnen: Quadrat zuerst, dann zusammenfassen.'],
          weg: ["f_a'(x)=" + summe([[2 * k, 'x']]) + '+a', 'x_E=' + xE, 'y_E=' + yE] });
      },
      function (st) {                          /* Ortskurve der Extrempunkte */
        var k = aus([1, -1, 2, -2, 0.5]), d = ganz(-3, 3);
        var xE = linTex(Br(-1, 2 * k), Br(0, 1), 'a'), yE = linTex(Br(-1, 4 * k), Br(d, 1), 'a^{2}');
        var aVonX = summe([[-2 * k, 'x']]), ort = summe([[-k, 'x^2'], [d, '']]);
        return aufgabe(st, { text: 'Die Graphen der Schar ' + m('f_a(x)=' + scharT(k, d, 'a')) + ' haben die Extrempunkte ' + m('E_a\\left(' + xE + '\\,\\middle|\\,' + yE + '\\right)') + '. Bestimme die Ortskurve, auf der alle Extrempunkte liegen.',
          schritte: [S('Nach a auflösen', 'Löse ' + m('x=' + xE) + ' nach ' + m('a') + ' auf.', term({ praefix: 'a=', loesung: aVonX, bausteine: ['x', 'bruch'] }))],
          ziel: term({ titel: 'Ortskurve angeben', frage: 'Setze ' + m('a') + ' in die ' + m('y') + '-Koordinate ein.', praefix: 'y=', loesung: ort }),
          tipps: ['Multipliziere ' + m('x=' + xE) + ' so, dass ' + m('a') + ' allein steht.', 'Ersetze in ' + m('y=' + yE) + ' das ' + m('a') + ' durch ' + m(aVonX) + '.'],
          weg: ['a=' + aVonX, 'y=' + ort] });
      },
      function (st) {                          /* gemeinsamer Punkt aller Graphen */
        var k = aus([1, -1, 2, 0.5]), p = ohneNull(-3, 3), d = ganz(-4, 4), f = summe([[k, 'x^2']]) + '+a' + H.linf(p) + (d ? vz(d) : ''), y = runde(k * p * p + d, 4);
        return aufgabe(st, { text: 'Alle Graphen der Schar haben einen Punkt gemeinsam. Bestimme ihn.', gegeben: 'f_a(x)=' + f,
          schritte: [S('Gleichsetzen', 'Setze ' + m('f_a(x)=f_b(x)') + ' mit ' + m('a\\neq b') + '. Was bleibt nach dem Vereinfachen übrig? Gib ' + m('f_a(x)-f_b(x)') + ' an.', term({ praefix: 'f_a(x)-f_b(x)=', loesung: '(a-b)' + H.linf(p), bausteine: ['x', 'a', 'b', 'auf', 'zu'] }))],
          ziel: [wert({ titel: 'x-Koordinate', frage: 'Für welches ' + m('x') + ' ist das null, egal wie ' + m('a') + ' und ' + m('b') + ' gewählt sind?', praefix: 'x=', loesung: p }),
                 wert({ titel: 'y-Koordinate', frage: 'Berechne den Funktionswert an dieser Stelle.', praefix: 'y=', loesung: y })],
          tipps: ['Die Terme ohne ' + m('a') + ' bzw. ' + m('b') + ' heben sich weg.', 'An der Stelle ' + m('x=' + p) + ' fällt der Parameter weg, weil ' + m(H.linf(p)) + ' dort null ist.'],
          weg: ['f_a(x)-f_b(x)=(a-b)' + H.linf(p), 'x=' + p, 'y=f_a(' + p + ')=' + dez(y), 'P(' + p + '\\,|\\,' + dez(y) + ')'] });
      }
    ]
  });

  /* ================= K3 Rotationsvolumen und uneigentliche Integrale ================= */
  var PI = ['x', 'hoch2', 'hoch', 'bruch', 'pi'];
  function stammT(o) { o.art = 'stamm'; o.bausteine = o.bausteine || ['x', 'hoch2', 'hoch', 'bruch']; return term(o); }
  function piT(b) { return b.n === 0 ? '0' : (b.d === 1 ? (b.n === 1 ? '' : String(b.n)) : '\\frac{' + b.n + '}{' + b.d + '}') + '\\pi'; }
  function volZiel(b) { var a = gerundet({ titel: 'Volumen berechnen', frage: 'Multipliziere mit ' + m('\\pi') + '. Gib das Ergebnis exakt (mit ' + m('\\pi') + ') oder auf zwei Nachkommastellen gerundet an.', praefix: 'V=', loesung: piT(b), toleranz: 0.006, bausteine: ['bruch', 'pi'] }); return a; }
  A.thema('K3', {
    kurz: 'Dreht sich der Graph von ' + m('f') + ' zwischen ' + m('a') + ' und ' + m('b') + ' um die ' + m('x') + '-Achse, entsteht ein <b>Rotationskörper</b> mit dem Volumen ' + m('V=\\pi\\int_a^b\\left(f(x)\\right)^2\\,dx') + '. Bei einem <b>uneigentlichen Integral</b> ist eine Grenze unendlich: Du rechnest mit einer Variablen ' + m('b') + ' als Grenze und lässt dann ' + m('b\\to\\infty') + ' gehen, zum Beispiel ' + m('\\int_1^{\\infty}\\frac{1}{x^2}\\,dx=\\lim_{b\\to\\infty}\\left(1-\\frac{1}{b}\\right)=1') + '.',
    beispiel: { aufgabe: m('f(x)=\\sqrt{x}') + ' dreht sich zwischen 0 und 2 um die ' + m('x') + '-Achse.', loesung: m('V=\\pi\\int_0^2 x\\,dx=\\pi\\left[\\frac{1}{2}x^2\\right]_0^2=2\\pi\\approx 6{,}28') + '.' },
    arten: [
      function (st) {                          /* Paraboloid: f(x) = a·√x */
        var a = aus([1, 2, 3, 0.5]), b = aus([2, 3, 4, 5]), a2 = runde(a * a, 4), f = (a === 1 ? '' : dez(a)) + '\\sqrt{x}', V = Br(Math.round(a2 * 4) * b * b, 8);
        return aufgabe(st, { text: 'Ein Glas entsteht, wenn sich der Graph von ' + m('f') + ' für ' + m('0\\leq x\\leq ' + b) + ' um die ' + m('x') + '-Achse dreht (Angaben in cm). Berechne das Volumen.', gegeben: 'f(x)=' + f,
          schritte: [S('Quadrieren', 'Berechne ' + m('\\left(f(x)\\right)^2') + '.', term({ praefix: '\\left(f(x)\\right)^2=', loesung: summe([[a2, 'x']]), bereich: { x: [0.5, 4] } })),
                     S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m(summe([[a2, 'x']])) + '.', stammT({ praefix: '', loesung: summe([[runde(a2 / 2, 4), 'x^2']]) }))],
          ziel: volZiel(V),
          tipps: [m('\\left(a\\sqrt{x}\\right)^2=a^2\\cdot x') + '.', m('V=\\pi\\left[' + summe([[runde(a2 / 2, 4), 'x^2']]) + '\\right]_0^{' + b + '}') + '.'],
          weg: ['\\left(f(x)\\right)^2=' + summe([[a2, 'x']]), 'V=\\pi\\left[' + summe([[runde(a2 / 2, 4), 'x^2']]) + '\\right]_0^{' + b + '}=' + piT(V) + '\\approx ' + dez(V.n / V.d * Math.PI, 2)] });
      },
      function (st) {                          /* Kegelstumpf: f(x) = a·x + c */
        var a = aus([1, 2, 0.5]), c = aus([1, 2, 3]), b = aus([2, 3, 4]), f = summe([[a, 'x'], [c, '']]);
        var q = [runde(a * a, 4), runde(2 * a * c, 4), c * c], F = [Br(Math.round(q[0] * 4), 12), Br(Math.round(q[1] * 4), 8), Br(q[2], 1)];
        var V = Br(F[0].n * 24 / F[0].d * b * b * b + F[1].n * 24 / F[1].d * b * b + F[2].n * 24 * b, 24);
        var Ft = H.summe([[1, F[0].d === 1 ? F[0].n + 'x^3' : '\\frac{' + F[0].n + '}{' + F[0].d + '}x^3'], [1, F[1].d === 1 ? F[1].n + 'x^2' : '\\frac{' + F[1].n + '}{' + F[1].d + '}x^2'], [q[2], 'x']]);
        return aufgabe(st, { text: 'Ein Blumentopf entsteht, wenn sich der Graph von ' + m('f') + ' für ' + m('0\\leq x\\leq ' + b) + ' um die ' + m('x') + '-Achse dreht (Angaben in dm). Berechne das Volumen.', gegeben: 'f(x)=' + f,
          schritte: [S('Quadrieren', 'Berechne ' + m('\\left(f(x)\\right)^2') + ' mit der binomischen Formel.', term({ praefix: '\\left(f(x)\\right)^2=', loesung: poly(q), form: ['ausmultipliziert'], roh: '\\left(' + f + '\\right)^2' })),
                     S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m(poly(q)) + '.', stammT({ praefix: '', loesung: Ft }))],
          ziel: volZiel(V),
          tipps: [m('(u+v)^2=u^2+2uv+v^2') + '.', 'Setze ' + m(b) + ' und ' + m('0') + ' in die Stammfunktion ein und multipliziere mit ' + m('\\pi') + '.'],
          weg: ['\\left(f(x)\\right)^2=' + poly(q), 'V=\\pi\\left[' + Ft + '\\right]_0^{' + b + '}=' + piT(V) + '\\approx ' + dez(V.n / V.d * Math.PI, 2)] });
      },
      function (st) {                          /* uneigentliches Integral */
        var a = aus([1, 2, 3, 4, 6]), n = aus([2, 3]), k = n - 1, f = '\\frac{' + a + '}{x^{' + n + '}}';
        var c = Br(a, k), Fneu = '-\\frac{' + c.n + '}{' + (c.d === 1 ? '' : c.d) + 'x' + (k === 1 ? '' : '^{' + k + '}') + '}';
        var Ab = brTex(c) + '-\\frac{' + c.n + '}{' + (c.d === 1 ? '' : c.d) + 'b' + (k === 1 ? '' : '^{' + k + '}') + '}';
        return aufgabe(st, { text: 'Berechne das uneigentliche Integral.', gegeben: '\\int_1^{\\infty}' + f + '\\,dx',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m(f) + '. Schreibe dazu ' + m(f + '=' + a + 'x^{-' + n + '}') + '.', stammT({ praefix: 'F(x)=', loesung: Fneu, bereich: { x: [0.5, 4] } })),
                     S('Integral bis b', 'Berechne ' + m('\\int_1^{b}' + f + '\\,dx=F(b)-F(1)') + '.', termIn('b', { praefix: '', loesung: Ab, bausteine: ['b', 'hoch', 'bruch'], bereich: { b: [1.5, 5] } }))],
          ziel: zahl({ titel: 'Grenzwert', frage: 'Was passiert für ' + m('b\\to\\infty') + '? Gib den Grenzwert an.', praefix: '\\int_1^{\\infty}' + f + '\\,dx=', loesung: brTex(c) }),
          tipps: [m('\\int x^{-' + n + '}\\,dx=\\frac{x^{-' + k + '}}{-' + k + '}') + '.', 'Der Bruch mit ' + m('b') + ' im Nenner geht gegen 0.'],
          weg: ['F(x)=' + Fneu, '\\int_1^{b}' + f + '\\,dx=' + Ab, '\\lim_{b\\to\\infty}\\left(' + Ab + '\\right)=' + brTex(c)] });
      }
    ]
  });

  /* ================= K4 Normalenform und Abstand Punkt–Ebene ================= */
  A.thema('K4', {
    kurz: '<b>Normalenform</b> einer Ebene: ' + m('\\left(\\vec{x}-\\vec{p}\\right)\\cdot\\vec{n}=0') + ' mit Stützvektor ' + m('\\vec{p}') + ' und Normalenvektor ' + m('\\vec{n}') + '. Ausmultipliziert ergibt sich die Koordinatenform ' + m('n_1x+n_2y+n_3z=d') + ' mit ' + m('d=\\vec{n}\\cdot\\vec{p}') + '. <b>Abstand</b> eines Punktes ' + m('P') + ' von der Ebene (Hessesche Normalenform): ' + m('d(P,E)=\\frac{\\left|n_1p_1+n_2p_2+n_3p_3-d\\right|}{\\left|\\vec{n}\\right|}') + '.',
    beispiel: { aufgabe: 'Abstand von ' + m('P(3\\,|\\,1\\,|\\,4)') + ' zu ' + m('E:\\ x+2y+2z=4') + '.', loesung: m('\\left|\\vec{n}\\right|=3') + ', ' + m('\\frac{\\left|3+2+8-4\\right|}{3}=3') + '.' },
    arten: [
      function (st) {                          /* Normalenform -> Koordinatenform */
        var n = nichtNull(4), p = zufallsV(4), d = skal(n, p);
        return aufgabe(st, { text: 'Wandle die Normalenform in die Koordinatenform um.', gegeben: 'E:\\ \\left(\\vec{x}-' + vT(p) + '\\right)\\cdot ' + vT(n) + '=0',
          schritte: [S('Linke Seite', 'Schreibe ' + m('\\vec{n}\\cdot\\vec{x}') + ' mit ' + m('\\vec{x}=\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}') + ' aus.', term({ praefix: '\\vec{n}\\cdot\\vec{x}=', loesung: summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]), bausteine: ['x', 'y', 'z'] }))],
          ziel: wert({ titel: 'Rechte Seite d', frage: 'Berechne ' + m('d=\\vec{n}\\cdot\\vec{p}') + '.', praefix: summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=', loesung: d }),
          tipps: ['Aus ' + m('\\left(\\vec{x}-\\vec{p}\\right)\\cdot\\vec{n}=0') + ' wird ' + m('\\vec{n}\\cdot\\vec{x}=\\vec{n}\\cdot\\vec{p}') + '.', m('d=' + n.map(function (x, i) { return kl(x) + '\\cdot ' + kl(p[i]); }).join('+')) + '.'],
          weg: ['E:\\ ' + ebT(n, d)] });
      },
      function (st) {                          /* Abstand Punkt–Ebene */
        var n = laengenV(), L = betrag(n), q = zufallsV(3), d = skal(n, q), P, w;
        do { P = zufallsV(5); w = skal(n, P) - d; } while (w === 0);
        return aufgabe(st, { text: 'Berechne den Abstand des Punktes ' + m(pT('P', P)) + ' von der Ebene ' + m('E') + '.', gegeben: 'E:\\ ' + ebT(n, d),
          schritte: [S('Länge des Normalenvektors', 'Berechne ' + m('\\left|\\vec{n}\\right|') + '.', wert({ praefix: '\\left|\\vec{n}\\right|=', loesung: L })),
                     S('Punkt einsetzen', 'Setze ' + m('P') + ' in die linke Seite ein und ziehe ' + m(dez(d)) + ' ab.', wert({ praefix: '', loesung: w }))],
          ziel: zahl({ titel: 'Abstand berechnen', frage: 'Teile den Betrag durch ' + m('\\left|\\vec{n}\\right|') + '.', praefix: 'd(P,E)=', loesung: brTex(Br(Math.abs(w), L)) }),
          tipps: [m('\\left|\\vec{n}\\right|=\\sqrt{' + n.map(function (x) { return kl(x) + '^2'; }).join('+') + '}') + '.', m('d(P,E)=\\frac{\\left|' + w + '\\right|}{' + L + '}') + '.'],
          weg: ['\\left|\\vec{n}\\right|=' + L, 'd(P,E)=\\frac{\\left|' + w + '\\right|}{' + L + '}=' + brTex(Br(Math.abs(w), L))] });
      },
      function (st) {                          /* Abstand paralleler Ebenen */
        var n = laengenV(), L = betrag(n), d1 = ganz(-12, 12), d2, f = aus([2, 3, -1, -2]);
        do { d2 = ganz(-12, 12); } while (d2 === d1);
        var n2 = mal(f, n);
        return aufgabe(st, { text: 'Die Ebenen ' + m('E_1') + ' und ' + m('E_2') + ' sind parallel. Berechne ihren Abstand.', gegeben: H.untereinander(['E_1:\\ ' + ebT(n, d1), 'E_2:\\ ' + ebT(n2, d2 * f)]),
          schritte: [S('Gleicher Normalenvektor', 'Teile die Gleichung von ' + m('E_2') + ' durch ' + m(f) + '. Welche Zahl steht dann rechts?', wert({ praefix: summe([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]) + '=', loesung: d2 })),
                     S('Länge des Normalenvektors', 'Berechne ' + m('\\left|\\vec{n}\\right|') + ' für ' + m('\\vec{n}=' + vT(n)) + '.', wert({ praefix: '\\left|\\vec{n}\\right|=', loesung: L }))],
          ziel: zahl({ titel: 'Abstand berechnen', frage: 'Teile den Unterschied der rechten Seiten (als Betrag) durch ' + m('\\left|\\vec{n}\\right|') + '.', praefix: 'd=', loesung: brTex(Br(Math.abs(d1 - d2), L)) }),
          tipps: ['Beide Gleichungen brauchen denselben Normalenvektor, erst dann kannst du die rechten Seiten vergleichen.', m('d=\\frac{\\left|' + d1 + '-' + kl(d2) + '\\right|}{' + L + '}') + '.'],
          weg: ['E_2:\\ ' + ebT(n, d2), '\\left|\\vec{n}\\right|=' + L, 'd=\\frac{\\left|' + d1 + '-' + kl(d2) + '\\right|}{' + L + '}=' + brTex(Br(Math.abs(d1 - d2), L))] });
      }
    ]
  });

  /* ================= K5 Abstände von Geraden ================= */
  A.thema('K5', {
    kurz: '<b>Punkt–Gerade:</b> Suche den Lotfußpunkt ' + m('F') + ' auf ' + m('g') + ' mit ' + m('\\overrightarrow{PF}\\cdot\\vec{u}=0') + '. Der Abstand ist ' + m('\\left|\\overrightarrow{PF}\\right|') + '. <b>Windschiefe Geraden:</b> Bestimme einen Vektor ' + m('\\vec{n}') + ', der zu beiden Richtungsvektoren orthogonal ist. Dann ist ' + m('d=\\frac{\\left|\\left(\\vec{q}-\\vec{p}\\right)\\cdot\\vec{n}\\right|}{\\left|\\vec{n}\\right|}') + '. <b>Bewegte Objekte:</b> Der Abstand ' + m('\\left|\\vec{w}+t\\cdot\\vec{r}\\right|') + ' ist am kleinsten, wenn ' + m('\\left(\\vec{w}+t\\cdot\\vec{r}\\right)\\cdot\\vec{r}=0') + '.',
    beispiel: { aufgabe: 'Abstand von ' + m('P(0\\,|\\,0\\,|\\,3)') + ' zur ' + m('x') + '-Achse.', loesung: 'Lotfußpunkt ' + m('F(0\\,|\\,0\\,|\\,0)') + ', Abstand 3.' },
    arten: [
      function (st) {                          /* Punkt–Gerade mit Lotfußpunkt */
        var u, w, a = zufallsV(4), t0 = ohneNull(-2, 2);
        do { u = nichtNull(2); w = kreuz(u, nichtNull(2)); } while (!w[0] && !w[1] && !w[2] || betrag(w) > 12);
        var F = plus(a, mal(t0, u)), P = plus(F, w), dist = betrag(w), ap = minus(a, P);
        return aufgabe(st, { text: 'Berechne den Abstand des Punktes ' + m(pT('P', P)) + ' von der Geraden ' + m('g') + '. Runde auf ' + stellen(2) + '.', gegeben: gT('g', a, u),
          schritte: [S('Parameter des Lotfußpunkts', 'Setze ' + m('\\left(' + vT(a) + '+t\\cdot ' + vT(u) + '-\\vec{p}\\right)\\cdot\\vec{u}=0') + ' und löse nach ' + m('t') + ' auf.', wert({ praefix: 't=', loesung: t0 })),
                     S('Lotfußpunkt', 'Setze ' + m('t') + ' in ' + m('g') + ' ein.', vek({ praefix: '\\vec{f}=', loesung: vT(F) }))],
          ziel: rund({ titel: 'Abstand berechnen', frage: 'Berechne ' + m('\\left|\\overrightarrow{PF}\\right|') + '.', praefix: 'd\\approx', loesung: dist }, 2),
          tipps: [m(skal(ap, u) + vz(skal(u, u)) + 't=0') + '.', m('\\overrightarrow{PF}=' + vT(mal(-1, w))) + '.'],
          weg: [skal(ap, u) + vz(skal(u, u)) + 't=0\\ \\Rightarrow\\ t=' + t0, pT('F', F), 'd=\\sqrt{' + skal(w, w) + '}\\approx ' + dez(dist, 2)] });
      },
      function (st) {                          /* windschiefe Geraden */
        var u, v, n, p, q, w;
        do { u = nichtNull(2); v = nichtNull(2); n = kreuz(u, v); p = zufallsV(3); q = zufallsV(3); w = skal(minus(q, p), n); } while (kollinear(u, v) || w === 0);
        n = gekuerzt(n); w = skal(minus(q, p), n);
        var dist = Math.abs(w) / betrag(n);
        return aufgabe(st, { text: 'Die Geraden ' + m('g') + ' und ' + m('h') + ' sind windschief. Berechne ihren Abstand. Runde auf ' + stellen(2) + '.', gegeben: H.untereinander([gT('g', p, u, 's'), gT('h', q, v, 't')]),
          schritte: [S('Gemeinsamer Normalenvektor', 'Bestimme einen Vektor ' + m('\\vec{n}') + ', der zu beiden Richtungsvektoren orthogonal ist.', vek({ praefix: '\\vec{n}=', loesung: vT(n), parallel: true })),
                     S('Skalarprodukt', 'Rechne mit ' + m('\\vec{n}=' + vT(n)) + ' weiter. Berechne ' + m('\\left(\\vec{q}-\\vec{p}\\right)\\cdot\\vec{n}') + '.', wert({ praefix: '', loesung: w }))],
          ziel: rund({ titel: 'Abstand berechnen', frage: 'Teile den Betrag durch ' + m('\\left|\\vec{n}\\right|') + '.', praefix: 'd\\approx', loesung: dist }, 2),
          tipps: ['Löse ' + m('\\vec{n}\\cdot\\vec{u}=0') + ' und ' + m('\\vec{n}\\cdot\\vec{v}=0') + ' oder nutze das Vektorprodukt.', m('\\vec{q}-\\vec{p}=' + vT(minus(q, p))) + ', ' + m('\\left|\\vec{n}\\right|=\\sqrt{' + skal(n, n) + '}') + '.'],
          weg: ['\\vec{n}=' + vT(n), '\\left(\\vec{q}-\\vec{p}\\right)\\cdot\\vec{n}=' + w, 'd=\\frac{\\left|' + w + '\\right|}{\\sqrt{' + skal(n, n) + '}}\\approx ' + dez(dist, 2)] });
      },
      function (st) {                          /* geringster Abstand zweier bewegter Objekte */
        var r, s, perp, t0 = ganz(1, 5);
        do { r = nichtNull(2); perp = kreuz(r, nichtNull(2)); } while (!perp[0] && !perp[1] && !perp[2] || betrag(perp) > 10);
        var w = plus(mal(-t0, r), perp), A0 = [ganz(0, 6), ganz(0, 6), aus([1, 2, 3])], u = [ganz(-3, 3), ganz(-3, 3), ganz(0, 1)], v = plus(u, r), B0 = plus(A0, w), dist = betrag(perp);
        return aufgabe(st, { text: 'Zwei Drohnen fliegen geradlinig. Ihre Positionen nach ' + m('t') + ' Minuten sind ' + m('\\vec{a}(t)') + ' und ' + m('\\vec{b}(t)') + ' (Angaben in 100 m). Wann sind sie sich am nächsten, und wie nah kommen sie sich? Runde auf ' + stellen(2) + '.', gegeben: H.untereinander(['\\vec{a}(t)=' + vT(A0) + '+t\\cdot ' + vT(u), '\\vec{b}(t)=' + vT(B0) + '+t\\cdot ' + vT(v)]),
          schritte: [S('Differenz der Richtungen', 'Berechne ' + m('\\vec{r}=\\vec{v}-\\vec{u}') + ', also wie sich der Verbindungsvektor pro Minute ändert.', vek({ praefix: '\\vec{r}=', loesung: vT(r) }))],
          ziel: [wert({ titel: 'Zeitpunkt', frage: 'Bestimme ' + m('t') + ' aus ' + m('\\left(\\vec{w}+t\\cdot\\vec{r}\\right)\\cdot\\vec{r}=0') + ' mit ' + m('\\vec{w}=' + vT(w)) + '.', praefix: 't=', loesung: t0 }),
                 rund({ titel: 'Geringster Abstand', frage: 'Berechne den Abstand zu diesem Zeitpunkt.', praefix: 'd\\approx', loesung: dist }, 2)],
          tipps: ['Der Verbindungsvektor ist ' + m('\\vec{b}(t)-\\vec{a}(t)=\\vec{w}+t\\cdot\\vec{r}') + '.', m(skal(w, r) + vz(skal(r, r)) + 't=0') + '.'],
          weg: ['\\vec{r}=' + vT(r), skal(w, r) + vz(skal(r, r)) + 't=0\\ \\Rightarrow\\ t=' + t0, '\\vec{w}+' + t0 + '\\vec{r}=' + vT(perp), 'd=\\sqrt{' + skal(perp, perp) + '}\\approx ' + dez(dist, 2)] });
      }
    ]
  });

  /* ================= K11 Lagebeziehungen von Ebenen und Schnittgerade ================= */
  function jaNein(ja, jaText, neinText) { return wahl({ festeReihenfolge: true, optionen: [{ html: jaText, ok: ja }, { html: neinText, ok: !ja }] }); }
  function zweiEbenen() {                  /* zwei sich schneidende Ebenen mit ganzzahligem Punkt P (z = 0) auf der Schnittgeraden */
    var u, n1, n2, P;
    do { u = nichtNull(2); n1 = gekuerzt(kreuz(u, nichtNull(2))); n2 = gekuerzt(kreuz(u, nichtNull(2))); }
    while (!u[2] || !n1[0] && !n1[1] && !n1[2] || !n2[0] && !n2[1] && !n2[2] || kollinear(n1, n2) || betrag(n1) > 8 || betrag(n2) > 8);
    P = [ganz(-4, 4), ganz(-4, 4), 0];
    return { u: u, n1: n1, n2: n2, P: P, d1: skal(n1, P), d2: skal(n2, P) };
  }
  A.thema('K11', {
    kurz: 'Zwei Ebenen sind <b>parallel</b>, <b>identisch</b> oder sie <b>schneiden</b> sich in einer Geraden. In Koordinatenform siehst du es an den Normalenvektoren: Sind ' + m('\\vec{n}_1') + ' und ' + m('\\vec{n}_2') + ' Vielfache voneinander, sind die Ebenen parallel (oder identisch, wenn auch die rechte Seite im selben Verhältnis steht). Sonst schneiden sie sich. Die <b>Schnittgerade</b> findest du, indem du die beiden Gleichungen als LGS löst: Eine Variable wird Parameter, zum Beispiel ' + m('z=t') + '. Ihr Richtungsvektor ist orthogonal zu beiden Normalenvektoren.',
    beispiel: { aufgabe: 'Schnittgerade von ' + m('E_1:\\ x+y+z=2') + ' und ' + m('E_2:\\ x-y=0') + '.', loesung: 'Mit ' + m('z=t') + ': ' + m('x=y') + ' und ' + m('2x+t=2') + ', also ' + m('x=1-\\frac{t}{2}') + '. ' + m('g:\\ \\vec{x}=\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}+t\\cdot\\begin{pmatrix}-0{,}5\\\\-0{,}5\\\\1\\end{pmatrix}') + ', also Richtung ' + m('\\begin{pmatrix}1\\\\1\\\\-2\\end{pmatrix}') + '.' },
    arten: [
      function (st) {                          /* Lage zweier Ebenen erkennen */
        var n = laengenV(), d = ganz(-8, 8), f = aus([2, 3, -1, -2]), fall = ganz(0, 2), n2, d2;
        if (fall === 2) { var z = zweiEbenen(); n = z.n1; d = z.d1; n2 = z.n2; d2 = z.d2; }
        else { n2 = mal(f, n); d2 = fall === 1 ? f * d : f * d + aus([-3, -2, -1, 1, 2, 3]) * Math.abs(f); }
        var lagen = ['Die Ebenen sind identisch.', 'Die Ebenen sind echt parallel.', 'Die Ebenen schneiden sich in einer Geraden.'], richtig = fall === 1 ? 0 : fall === 0 ? 1 : 2;
        var koll = fall !== 2;
        return aufgabe(st, { text: 'Untersuche die Lage der beiden Ebenen zueinander.', gegeben: H.untereinander(['E_1:\\ ' + ebT(n, d), 'E_2:\\ ' + ebT(n2, d2)]),
          schritte: [S('Normalenvektoren vergleichen', 'Sind ' + m('\\vec{n}_1=' + vT(n)) + ' und ' + m('\\vec{n}_2=' + vT(n2)) + ' Vielfache voneinander?', jaNein(koll, 'Ja, sie sind Vielfache.', 'Nein, sie sind keine Vielfachen.'))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: lagen.map(function (t, i) { return { html: t, ok: i === richtig }; }) }), 'Lage angeben', 'Welche Lage liegt vor?'),
          tipps: ['Gilt ' + m('\\vec{n}_2=k\\cdot\\vec{n}_1') + ', sind die Ebenen parallel oder identisch.', 'Bei Vielfachen: Steht auch die rechte Seite im selben Verhältnis, sind die Ebenen identisch.'],
          weg: [koll ? '\\vec{n}_2=' + kl(f) + '\\cdot\\vec{n}_1' : '\\vec{n}_1,\\ \\vec{n}_2\\ \\text{nicht kollinear}', '\\text{' + lagen[richtig].replace('Die Ebenen ', '').replace('.', '') + '}'] });
      },
      function (st) {                          /* Schnittgerade bestimmen */
        var z = zweiEbenen(), r = gekuerzt(kreuz(z.n1, z.n2));
        return aufgabe(st, { text: 'Die Ebenen schneiden sich. Bestimme eine Gleichung der Schnittgeraden ' + m('g') + '. Nimm als Stützpunkt den Punkt mit ' + m('z=0') + '.', gegeben: H.untereinander(['E_1:\\ ' + ebT(z.n1, z.d1), 'E_2:\\ ' + ebT(z.n2, z.d2)]),
          schritte: [S('x-Koordinate', 'Setze ' + m('z=0') + ' und löse das LGS aus beiden Gleichungen. Wie groß ist ' + m('x') + '?', wert({ praefix: 'x=', loesung: z.P[0] }))],
          ziel: [vek({ titel: 'Stützpunkt', frage: 'Gib den Punkt der Schnittgeraden mit ' + m('z=0') + ' als Vektor an.', praefix: '\\vec{p}=', loesung: vT(z.P) }),
                 vek({ titel: 'Richtungsvektor', frage: 'Bestimme einen Richtungsvektor: Er ist orthogonal zu ' + m('\\vec{n}_1') + ' und ' + m('\\vec{n}_2') + '.', praefix: '\\vec{u}=', loesung: vT(r), parallel: true })],
          tipps: ['Mit ' + m('z=0') + ' bleiben zwei Gleichungen mit ' + m('x') + ' und ' + m('y') + '.', 'Richtungsvektor: Löse ' + m('\\vec{n}_1\\cdot\\vec{u}=0') + ' und ' + m('\\vec{n}_2\\cdot\\vec{u}=0') + ' oder nutze das Vektorprodukt ' + m('\\vec{n}_1\\times\\vec{n}_2') + '.'],
          weg: [pT('P', z.P), '\\vec{u}=' + vT(r), 'g:\\ \\vec{x}=' + vT(z.P) + '+t\\cdot ' + vT(r)] });
      },
      function (st) {                          /* Liegt ein Punkt auf der Schnittgeraden? */
        var z = zweiEbenen(), drauf = muenze(), Q = plus(z.P, mal(ohneNull(-2, 2), z.u));
        if (!drauf) { var w; do { w = nichtNull(1); } while (!skal(w, z.n1) || kollinear(w, z.u)); Q = plus(Q, w); }
        var w1 = skal(z.n1, Q), w2 = skal(z.n2, Q), auf1 = w1 === z.d1;
        return aufgabe(st, { text: 'Liegt der Punkt ' + m(pT('Q', Q)) + ' auf der Schnittgeraden der beiden Ebenen?', gegeben: H.untereinander(['E_1:\\ ' + ebT(z.n1, z.d1), 'E_2:\\ ' + ebT(z.n2, z.d2)]),
          schritte: [S('In E₁ einsetzen', 'Setze ' + m('Q') + ' in die linke Seite von ' + m('E_1') + ' ein.', wert({ praefix: '', loesung: w1 })),
                     S('In E₂ einsetzen', 'Setze ' + m('Q') + ' in die linke Seite von ' + m('E_2') + ' ein.', wert({ praefix: '', loesung: w2 }))],
          ziel: mitTitel(jaNein(drauf, 'Ja, Q liegt in beiden Ebenen.', 'Nein, Q liegt nicht in beiden Ebenen.'), 'Entscheiden', 'Liegt ' + m('Q') + ' auf der Schnittgeraden?'),
          tipps: ['Die Schnittgerade besteht aus allen Punkten, die in <b>beiden</b> Ebenen liegen.', 'Vergleiche ' + m(String(w1)) + ' mit ' + m(String(z.d1)) + ' und ' + m(String(w2)) + ' mit ' + m(String(z.d2)) + '.'],
          weg: ['E_1:\\ ' + w1 + (auf1 ? '=' : '\\neq ') + z.d1, 'E_2:\\ ' + w2 + (w2 === z.d2 ? '=' : '\\neq ') + z.d2] });
      }
    ]
  });

  /* ================= K6 Natürliche Logarithmusfunktion ================= */
  A.thema('K6', {
    kurz: 'Die <b>natürliche Logarithmusfunktion</b> ' + m('f(x)=\\ln(x)') + ' ist für ' + m('x>0') + ' definiert und die Umkehrfunktion von ' + m('e^x') + '. Ableitung: ' + m("\\left(\\ln(x)\\right)'=\\frac{1}{x}") + '. Mit Kettenregel: ' + m("\\left(\\ln(v(x))\\right)'=\\frac{v'(x)}{v(x)}") + '. Umgekehrt ist ' + m('\\ln(x)') + ' eine Stammfunktion von ' + m('\\frac{1}{x}') + ' (für ' + m('x>0') + ').',
    beispiel: { aufgabe: 'Leite ' + m('f(x)=\\ln(x^2+1)') + ' ab.', loesung: m("f'(x)=\\frac{2x}{x^2+1}") + '.' },
    arten: [
      function (st) {                          /* a·ln(x) + Potenz */
        var a = ohneNull(-5, 5), c = ohneNull(-3, 3), n = aus([2, 3]), pt = summe([[c, 'x' + H.hoch(n)]]), lnT = fk(a) + '\\ln(x)';
        var d1 = (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{x}', d2 = summe([[c * n, 'x' + H.hoch(n - 1)]]), ber = { x: [0.5, 4] };
        return aufgabe(st, { text: 'Leite ab (' + m('x>0') + ').', gegeben: 'f(x)=' + plusT(lnT, pt),
          schritte: [S('ln-Teil ableiten', 'Leite ' + m(lnT) + ' ab.', term({ praefix: '', loesung: d1, bausteine: LN, bereich: ber })),
                     S('Potenz ableiten', 'Leite ' + m(pt) + ' ab.', term({ praefix: '', loesung: d2, bausteine: LN, bereich: ber }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Gib ' + m("f'(x)") + ' an.', praefix: "f'(x)=", loesung: plusT(d1, d2), bausteine: LN, bereich: ber }),
          tipps: [m("\\left(\\ln(x)\\right)'=\\frac{1}{x}") + '. Der Faktor bleibt stehen.', 'Potenzregel: ' + m("\\left(x^n\\right)'=n\\cdot x^{n-1}") + '.'],
          weg: ["f'(x)=" + plusT(d1, d2)] });
      },
      function (st) {                          /* ln(v(x)) mit Kettenregel */
        var quad = muenze(), b = aus([1, 2, 3, 4]), c = ganz(1, 5), inn = quad ? summe([[b, 'x^2'], [c, '']]) : summe([[b, 'x'], [c, '']]), inn1 = quad ? summe([[2 * b, 'x']]) : String(b);
        var ber = { x: [0.3, 4] }, f1 = '\\frac{' + inn1 + '}{' + inn + '}';
        return aufgabe(st, { text: 'Leite mit der Kettenregel ab.', gegeben: 'f(x)=\\ln\\left(' + inn + '\\right)',
          schritte: [S('Innere Ableitung', 'Leite ' + m('v(x)=' + inn) + ' ab.', term({ praefix: "v'(x)=", loesung: inn1, bausteine: LN }))],
          ziel: term({ titel: 'Ableitung angeben', frage: 'Gib ' + m("f'(x)") + ' als einen Bruch an.', praefix: "f'(x)=", loesung: f1, bausteine: LN, bereich: ber }),
          tipps: [m("\\left(\\ln(v(x))\\right)'=\\frac{1}{v(x)}\\cdot v'(x)") + '.', 'Die innere Ableitung kommt in den Zähler.'],
          weg: ["v'(x)=" + inn1, "f'(x)=" + f1] });
      },
      function (st) {                          /* Integral von a/x */
        var a = aus([1, 2, 3, 4, 5, -2]), b = aus([2, 3, 4, 5, 10]), F = fk(a) + '\\ln(x)', w = a * Math.log(b);
        return aufgabe(st, { text: 'Berechne das Integral. Runde auf ' + stellen(2) + '.', gegeben: '\\int_{1}^{' + b + '}\\frac{' + a + '}{x}\\,dx',
          schritte: [S('Stammfunktion', 'Bestimme eine Stammfunktion von ' + m('\\frac{' + a + '}{x}') + ' für ' + m('x>0') + '.', term({ art: 'stamm', praefix: 'F(x)=', loesung: F, bausteine: LN, bereich: { x: [0.5, 4] } })),
                     S('Grenzen einsetzen', 'Berechne ' + m('F(1)') + '.', wert({ praefix: 'F(1)=', loesung: 0, form: [] }))],
          ziel: rund({ titel: 'Integral berechnen', frage: 'Berechne ' + m('F(' + b + ')-F(1)') + '.', praefix: '\\approx', loesung: w, bausteine: ['ln', 'bruch'] }, 2),
          tipps: [m('\\ln(x)') + ' ist eine Stammfunktion von ' + m('\\frac{1}{x}') + '.', m('\\ln(1)=0') + ', also bleibt ' + m(fk(a) + '\\ln(' + b + ')') + '.'],
          weg: ['F(x)=' + F, 'F(' + b + ')-F(1)=' + fk(a) + '\\ln(' + b + ')-0\\approx ' + dez(w, 2)] });
      }
    ]
  });

  /* ================= K7 Umkehrfunktionen ================= */
  A.thema('K7', {
    kurz: 'Eine Funktion ist <b>umkehrbar</b>, wenn jeder Funktionswert nur einmal angenommen wird (zum Beispiel, wenn sie streng monoton ist). So bestimmst du die <b>Umkehrfunktion</b> ' + m('\\overline{f}') + ': Löse ' + m('y=f(x)') + ' nach ' + m('x') + ' auf und vertausche dann ' + m('x') + ' und ' + m('y') + '. Der Graph von ' + m('\\overline{f}') + ' ist der an der Geraden ' + m('y=x') + ' gespiegelte Graph von ' + m('f') + '. Definitions- und Wertebereich tauschen die Rollen.',
    beispiel: { aufgabe: 'Umkehrfunktion von ' + m('f(x)=e^{2x}') + '.', loesung: m('y=e^{2x}') + ', ' + m('x=\\frac{\\ln(y)}{2}') + ', also ' + m('\\overline{f}(x)=\\frac{\\ln(x)}{2}') + ' für ' + m('x>0') + '.' },
    arten: [
      function (st) {                          /* lineare Funktion */
        var mm = aus([2, 3, 4, -2, 5, 0.5]), b = ohneNull(-6, 6), f = summe([[mm, 'x'], [b, '']]);
        var invY = '\\frac{' + summe([[1, 'y'], [-b, '']]) + '}{' + dez(mm) + '}', inv = '\\frac{' + summe([[1, 'x'], [-b, '']]) + '}{' + dez(mm) + '}';
        return aufgabe(st, { text: 'Bestimme die Umkehrfunktion.', gegeben: 'f(x)=' + f,
          schritte: [S('Nach x auflösen', 'Löse ' + m('y=' + f) + ' nach ' + m('x') + ' auf.', termIn('y', { praefix: 'x=', loesung: invY, bausteine: ['y', 'bruch'] }))],
          ziel: term({ titel: 'Umkehrfunktion angeben', frage: 'Vertausche ' + m('x') + ' und ' + m('y') + '.', praefix: '\\overline{f}(x)=', loesung: inv, bausteine: ['x', 'bruch'] }),
          tipps: ['Bringe ' + m(dez(b)) + ' auf die andere Seite und teile durch ' + m(dez(mm)) + '.', 'Am Ende heißt die Variable wieder ' + m('x') + '.'],
          weg: ['x=' + invY, '\\overline{f}(x)=' + inv] });
      },
      function (st) {                          /* a·e^{kx} + c */
        var a = aus([1, 2, 3, 4]), k = aus([1, 2, -1, 0.5, 3]), c = ganz(-3, 3), f = fk(a) + 'e^{' + summe([[k, 'x']]) + '}' + (c ? vz(c) : '');
        function arg(v) { var z = c ? summe([[1, v], [-c, '']]) : v; return a === 1 ? z : '\\frac{' + z + '}{' + a + '}'; }
        function inv(v) { var l = '\\ln\\left(' + arg(v) + '\\right)'; return k === 1 ? l : k === -1 ? '-' + l : '\\frac{' + l + '}{' + dez(k) + '}'; }
        return aufgabe(st, { text: 'Die Funktion ' + m('f') + ' ist umkehrbar. Bestimme die Umkehrfunktion und ihren Definitionsbereich.', gegeben: 'f(x)=' + f,
          schritte: [S('e-Potenz freistellen', 'Löse ' + m('y=' + f) + ' nach der e-Potenz auf.', termIn('y', { praefix: 'e^{' + summe([[k, 'x']]) + '}=', loesung: arg('y'), bausteine: ['y', 'bruch'] })),
                     S('Nach x auflösen', 'Wende ' + m('\\ln') + ' an und löse nach ' + m('x') + ' auf.', termIn('y', { praefix: 'x=', loesung: inv('y'), bausteine: ['y', 'ln', 'bruch'], bereich: { y: [c + 0.5, c + 6] } }))],
          ziel: [term({ titel: 'Umkehrfunktion angeben', frage: 'Vertausche ' + m('x') + ' und ' + m('y') + '.', praefix: '\\overline{f}(x)=', loesung: inv('x'), bausteine: ['x', 'ln', 'bruch'], bereich: { x: [c + 0.5, c + 6] } }),
                 wert({ titel: 'Definitionsbereich', frage: 'Das Argument von ' + m('\\ln') + ' muss positiv sein. Ab welcher Grenze ist ' + m('\\overline{f}') + ' definiert?', praefix: 'x>', loesung: c })],
          tipps: [m('y' + (c ? vz(-c) : '') + '=' + fk(a) + 'e^{' + summe([[k, 'x']]) + '}') + '.', 'Der Wertebereich von ' + m('f') + ' ist ' + m('y>' + c) + '. Er wird zum Definitionsbereich von ' + m('\\overline{f}') + '.'],
          weg: ['e^{' + summe([[k, 'x']]) + '}=' + arg('y'), 'x=' + inv('y'), '\\overline{f}(x)=' + inv('x') + '\\ \\text{für}\\ x>' + c] });
      },
      function (st) {                          /* ln(x − c) + d */
        var c = ganz(-3, 3), d = ohneNull(-3, 3), g = c ? summe([[1, 'x'], [-c, '']]) : 'x', f = '\\ln\\left(' + g + '\\right)' + vz(d);
        var invY = 'e^{' + summe([[1, 'y'], [-d, '']]) + '}' + (c ? vz(c) : ''), inv = 'e^{' + summe([[1, 'x'], [-d, '']]) + '}' + (c ? vz(c) : '');
        return aufgabe(st, { text: 'Bestimme die Umkehrfunktion von ' + m('f') + ' (' + m('x>' + c) + ') und ihren Wertebereich.', gegeben: 'f(x)=' + f,
          schritte: [S('Nach x auflösen', 'Löse ' + m('y=' + f) + ' nach ' + m('x') + ' auf.', termIn('y', { praefix: 'x=', loesung: invY, bausteine: ['y', 'ehoch', 'bruch'], bereich: { y: [-2, 2] } }))],
          ziel: [term({ titel: 'Umkehrfunktion angeben', frage: 'Vertausche ' + m('x') + ' und ' + m('y') + '.', praefix: '\\overline{f}(x)=', loesung: inv, bausteine: EB, bereich: { x: [-2, 2] } }),
                 wert({ titel: 'Wertebereich', frage: 'Welche Werte nimmt ' + m('\\overline{f}') + ' an? Gib die Grenze an.', praefix: 'y>', loesung: c })],
          tipps: [m('y' + vz(-d) + '=\\ln\\left(' + g + '\\right)') + ', dann ' + m('e') + ' hoch beide Seiten.', 'Der Definitionsbereich ' + m('x>' + c) + ' von ' + m('f') + ' wird zum Wertebereich von ' + m('\\overline{f}') + '.'],
          weg: ['x=' + invY, '\\overline{f}(x)=' + inv, 'W=\\left\\{y\\in\\mathbb{R}\\mid y>' + c + '\\right\\}'] });
      }
    ]
  });

  /* ================= K8 Prognoseintervalle mit den σ-Regeln ================= */
  function binomPassend() {
    var n, p, sd;
    do { n = aus([100, 200, 250, 400, 500, 800, 1000]); p = aus([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]); sd = Math.sqrt(n * p * (1 - p)); } while (sd <= 3);
    return { n: n, p: p, mu: runde(n * p, 4), sd: sd };
  }
  A.thema('K8', {
    kurz: 'Ist ' + m('X') + ' binomialverteilt mit ' + m('\\sigma>3') + ', so liegen die Werte von ' + m('X') + ' mit etwa diesen Wahrscheinlichkeiten in einer Umgebung von ' + m('\\mu') + ' (<b>σ-Regeln</b>): 90 % in ' + m('[\\mu-1{,}64\\sigma;\\,\\mu+1{,}64\\sigma]') + ', 95 % in ' + m('[\\mu-1{,}96\\sigma;\\,\\mu+1{,}96\\sigma]') + ', 99 % in ' + m('[\\mu-2{,}58\\sigma;\\,\\mu+2{,}58\\sigma]') + '. Das ist das <b>Prognoseintervall</b>. Für die relative Häufigkeit gilt ' + m('\\left[p-c\\cdot\\sqrt{\\frac{p(1-p)}{n}};\\,p+c\\cdot\\sqrt{\\frac{p(1-p)}{n}}\\right]') + '.',
    beispiel: { aufgabe: m('n=400,\\ p=0{,}5') + ', 95 %.', loesung: m('\\mu=200') + ', ' + m('\\sigma=10') + ', Intervall ' + m('[180{,}4;\\,219{,}6]') + '.' },
    arten: [
      function (st) {                          /* absolute Häufigkeit */
        var b = binomPassend(), s = aus(SIGMA), lo = b.mu - s.c * b.sd, hi = b.mu + s.c * b.sd;
        return aufgabe(st, { text: 'Ein Zufallsexperiment wird ' + b.n + '-mal unabhängig durchgeführt. Ein Treffer tritt jeweils mit ' + m('p=' + dez(b.p)) + ' ein. Bestimme das ' + s.p + '-%-Prognoseintervall für die Anzahl der Treffer. Runde die Grenzen auf ' + stellen(1) + '.',
          schritte: [S('Erwartungswert', 'Berechne ' + m('\\mu=n\\cdot p') + '.', wert({ praefix: '\\mu=', loesung: b.mu })),
                     S('Standardabweichung', 'Berechne ' + m('\\sigma') + ' und runde auf ' + stellen(2) + '.', rund({ praefix: '\\sigma\\approx', loesung: b.sd }, 2))],
          ziel: [rund({ titel: 'Untere Grenze', frage: 'Berechne ' + m('\\mu-' + dez(s.c) + '\\sigma') + '.', praefix: '\\approx', loesung: lo }, 1),
                 rund({ titel: 'Obere Grenze', frage: 'Berechne ' + m('\\mu+' + dez(s.c) + '\\sigma') + '.', praefix: '\\approx', loesung: hi }, 1)],
          tipps: [m('\\sigma=\\sqrt{n\\cdot p\\cdot(1-p)}') + '.', s.p + ' % gehört zu ' + m(dez(s.c) + '\\sigma') + '.'],
          weg: ['\\mu=' + dez(b.mu), '\\sigma=\\sqrt{' + b.n + '\\cdot ' + dez(b.p) + '\\cdot ' + dez(1 - b.p) + '}\\approx ' + dez(b.sd, 2), '[' + dez(lo, 1) + ';\\,' + dez(hi, 1) + ']'] });
      },
      function (st) {                          /* relative Häufigkeit */
        var b = binomPassend(), s = aus(SIGMA), sr = Math.sqrt(b.p * (1 - b.p) / b.n), lo = b.p - s.c * sr, hi = b.p + s.c * sr;
        return aufgabe(st, { text: 'Laut Hersteller sind ' + Math.round(b.p * 100) + ' % der Teile einer Lieferung fehlerhaft. Es werden ' + b.n + ' Teile geprüft. Bestimme das ' + s.p + '-%-Prognoseintervall für die relative Häufigkeit fehlerhafter Teile. Runde die Grenzen auf ' + stellen(3) + '.',
          schritte: [S('Standardabweichung der relativen Häufigkeit', 'Berechne ' + m('\\sqrt{\\frac{p(1-p)}{n}}') + ' und runde auf ' + stellen(4) + '.', rund({ praefix: '\\approx', loesung: sr }, 4))],
          ziel: [rund({ titel: 'Untere Grenze', frage: 'Berechne ' + m('p-' + dez(s.c) + '\\cdot\\sqrt{\\frac{p(1-p)}{n}}') + '.', praefix: '\\approx', loesung: lo }, 3),
                 rund({ titel: 'Obere Grenze', frage: 'Berechne ' + m('p+' + dez(s.c) + '\\cdot\\sqrt{\\frac{p(1-p)}{n}}') + '.', praefix: '\\approx', loesung: hi }, 3)],
          tipps: [m('\\sqrt{\\frac{' + dez(b.p) + '\\cdot ' + dez(1 - b.p) + '}{' + b.n + '}}') + '.', s.p + ' % gehört zu ' + m('c=' + dez(s.c)) + '.'],
          weg: ['\\sqrt{\\frac{' + dez(b.p) + '\\cdot ' + dez(1 - b.p) + '}{' + b.n + '}}\\approx ' + dez(sr, 4), '[' + dez(lo, 3) + ';\\,' + dez(hi, 3) + ']'] });
      },
      function (st) {                          /* Liegt ein Ergebnis im Prognoseintervall? */
        var b = binomPassend(), s = SIGMA[1], lo = b.mu - s.c * b.sd, hi = b.mu + s.c * b.sd, drin = muenze(), k;
        do { k = drin ? ganz(Math.ceil(lo), Math.floor(hi)) : (muenze() ? ganz(Math.ceil(lo - 2 * b.sd), Math.floor(lo)) : ganz(Math.ceil(hi), Math.floor(hi + 2 * b.sd))); } while (k < 0 || Math.abs(k - lo) < 1 || Math.abs(k - hi) < 1);
        drin = k > lo && k < hi;
        return aufgabe(st, { text: 'Ein Glücksrad zeigt laut Hersteller mit ' + m('p=' + dez(b.p)) + ' „Gewinn“. Bei ' + b.n + ' Drehungen erscheint ' + k + '-mal „Gewinn“. Liegt das Ergebnis im 95-%-Prognoseintervall? Runde die Grenzen auf ' + stellen(1) + '.',
          schritte: [S('Untere Grenze', 'Berechne ' + m('\\mu-1{,}96\\sigma') + '.', rund({ praefix: '\\approx', loesung: lo }, 1)),
                     S('Obere Grenze', 'Berechne ' + m('\\mu+1{,}96\\sigma') + '.', rund({ praefix: '\\approx', loesung: hi }, 1))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, ' + k + ' liegt im Prognoseintervall. Das Ergebnis passt zur Angabe des Herstellers.', ok: drin }, { html: 'Nein, ' + k + ' liegt außerhalb. Das spricht gegen die Angabe des Herstellers.', ok: !drin }] }), 'Entscheiden', 'Vergleiche ' + m(k) + ' mit den Grenzen.'),
          tipps: [m('\\mu=' + dez(b.mu)) + ', ' + m('\\sigma\\approx ' + dez(b.sd, 2)) + '.', 'Intervall ' + m('[' + dez(lo, 1) + ';\\,' + dez(hi, 1) + ']') + '.'],
          weg: ['[' + dez(lo, 1) + ';\\,' + dez(hi, 1) + ']', k + (drin ? '\\in' : '\\notin') + '[' + dez(lo, 1) + ';\\,' + dez(hi, 1) + ']'] });
      }
    ]
  });

  /* ================= K9 Konfidenzintervalle ================= */
  A.thema('K9', {
    kurz: 'Ist ' + m('p') + ' unbekannt, schätzt du es aus einer Stichprobe: Bei ' + m('k') + ' Treffern unter ' + m('n') + ' ist ' + m('h=\\frac{k}{n}') + '. Das <b>Konfidenzintervall</b> enthält alle ' + m('p') + ', zu deren Prognoseintervall ' + m('h') + ' passt. Für große ' + m('n') + ' gilt näherungsweise ' + m('\\left[h-c\\cdot\\sqrt{\\frac{h(1-h)}{n}};\\,h+c\\cdot\\sqrt{\\frac{h(1-h)}{n}}\\right]') + ' (95 %: ' + m('c=1{,}96') + '). Für eine Halbbreite ' + m('\\varepsilon') + ' brauchst du höchstens ' + m('n\\geq\\frac{c^2}{4\\varepsilon^2}') + ' (ungünstigster Fall ' + m('h=0{,}5') + ').',
    beispiel: { aufgabe: m('n=400') + ', ' + m('k=100') + ', 95 %.', loesung: m('h=0{,}25') + ', ' + m('\\sqrt{\\frac{0{,}25\\cdot 0{,}75}{400}}\\approx 0{,}0217') + ', Intervall etwa ' + m('[0{,}208;\\,0{,}292]') + '.' },
    arten: [
      function (st) {                          /* Konfidenzintervall aus einer Stichprobe */
        var n = aus([200, 400, 500, 800, 1000, 1200]), h = aus([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6]), k = Math.round(n * h); h = k / n;
        var s = aus(SIGMA), sh = Math.sqrt(h * (1 - h) / n), lo = h - s.c * sh, hi = h + s.c * sh;
        return aufgabe(st, { text: 'Bei einer Umfrage unter ' + n + ' zufällig ausgewählten Personen sagen ' + k + ', dass sie mit dem Rad zur Arbeit fahren. Bestimme näherungsweise das ' + s.p + '-%-Konfidenzintervall für den Anteil ' + m('p') + ' in der Bevölkerung. Runde die Grenzen auf ' + stellen(3) + '.',
          schritte: [S('Relative Häufigkeit', 'Berechne ' + m('h=\\frac{k}{n}') + '.', wert({ praefix: 'h=', loesung: h })),
                     S('Standardabweichung schätzen', 'Berechne ' + m('\\sqrt{\\frac{h(1-h)}{n}}') + ' und runde auf ' + stellen(4) + '.', rund({ praefix: '\\approx', loesung: sh }, 4))],
          ziel: [rund({ titel: 'Untere Grenze', frage: 'Berechne ' + m('h-' + dez(s.c) + '\\cdot\\sqrt{\\frac{h(1-h)}{n}}') + '.', praefix: '\\approx', loesung: lo }, 3),
                 rund({ titel: 'Obere Grenze', frage: 'Berechne ' + m('h+' + dez(s.c) + '\\cdot\\sqrt{\\frac{h(1-h)}{n}}') + '.', praefix: '\\approx', loesung: hi }, 3)],
          tipps: [m('h=\\frac{' + k + '}{' + n + '}=' + dez(h, 4)) + '.', s.p + ' % gehört zu ' + m('c=' + dez(s.c)) + '.'],
          weg: ['h=' + dez(h, 4), '\\sqrt{\\frac{' + dez(h, 4) + '\\cdot ' + dez(1 - h, 4) + '}{' + n + '}}\\approx ' + dez(sh, 4), '[' + dez(lo, 3) + ';\\,' + dez(hi, 3) + ']'] });
      },
      function (st) {                          /* nötiger Stichprobenumfang */
        var eps = aus([0.01, 0.02, 0.025, 0.03, 0.04, 0.05]), c = 1.96, mitH = muenze(), h = mitH ? aus([0.1, 0.2, 0.3]) : 0.5, q = h * (1 - h), roh = c * c * q / (eps * eps);
        if (Math.abs(roh - Math.round(roh)) < 0.05) { eps = 0.03; roh = c * c * q / (eps * eps); }
        var n = Math.ceil(roh - 1e-9);
        return aufgabe(st, { text: 'Ein Meinungsforschungsinstitut möchte einen Anteil mit 95 % Sicherheit auf ' + m('\\pm ' + dez(eps, 3)) + ' genau schätzen' + (mitH ? '. Aus früheren Umfragen weiß es, dass der Anteil etwa bei ' + m(dez(h)) + ' liegt' : ' und weiß nichts über den Anteil') + '. Wie viele Personen muss es mindestens befragen?',
          schritte: [S('Ansatz', 'Aus ' + m('1{,}96\\cdot\\sqrt{\\frac{' + dez(h) + '\\cdot ' + dez(1 - h) + '}{n}}\\leq ' + dez(eps, 3)) + ' folgt ' + m('n\\geq\\frac{1{,}96^2\\cdot ' + dez(q, 4) + '}{' + dez(eps, 3) + '^2}') + '. Berechne die rechte Seite und runde auf ' + stellen(2) + '.', rund({ praefix: 'n\\geq', loesung: roh }, 2, 0.02))],
          ziel: wert({ titel: 'Mindestanzahl', frage: 'Runde auf die nächste ganze Zahl auf.', praefix: 'n=', loesung: n, einheit: 'Personen' }),
          tipps: [mitH ? 'Setze ' + m('h=' + dez(h)) + ' ein.' : 'Ohne Vorwissen rechnest du mit dem ungünstigsten Fall ' + m('h=0{,}5') + '.', 'Weil ' + m('n') + ' mindestens so groß sein muss, wird immer aufgerundet.'],
          weg: ['n\\geq\\frac{1{,}96^2\\cdot ' + dez(q, 4) + '}{' + dez(eps, 3) + '^2}\\approx ' + dez(roh, 2), 'n=' + n] });
      },
      function (st) {                          /* Behauptung prüfen */
        var n = aus([400, 500, 800, 1000]), h = aus([0.2, 0.25, 0.3, 0.4, 0.45]), k = Math.round(n * h); h = k / n;
        var sh = Math.sqrt(h * (1 - h) / n), lo = h - 1.96 * sh, hi = h + 1.96 * sh, drin = muenze(), p0;
        do { p0 = runde(drin ? lo + Math.random() * (hi - lo) : (muenze() ? lo - 0.01 - Math.random() * 0.05 : hi + 0.01 + Math.random() * 0.05), 2); } while (Math.abs(p0 - lo) < 0.006 || Math.abs(p0 - hi) < 0.006 || p0 <= 0);
        drin = p0 > lo && p0 < hi;
        return aufgabe(st, { text: 'Eine Partei behauptet, ' + Math.round(p0 * 100) + ' % der Wählerinnen und Wähler zu erreichen. In einer Umfrage unter ' + n + ' Personen sind es ' + k + '. Passt die Behauptung zum 95-%-Konfidenzintervall? Runde die Grenzen auf ' + stellen(3) + '.',
          schritte: [S('Untere Grenze', 'Berechne mit ' + m('h=' + dez(h, 4)) + ' die untere Grenze ' + m('h-1{,}96\\cdot\\sqrt{\\frac{h(1-h)}{n}}') + '.', rund({ praefix: '\\approx', loesung: lo }, 3)),
                     S('Obere Grenze', 'Berechne die obere Grenze.', rund({ praefix: '\\approx', loesung: hi }, 3))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja, ' + m(dez(p0)) + ' liegt im Konfidenzintervall. Die Behauptung ist mit der Umfrage verträglich.', ok: drin }, { html: 'Nein, ' + m(dez(p0)) + ' liegt außerhalb. Die Umfrage spricht gegen die Behauptung.', ok: !drin }] }), 'Entscheiden', 'Liegt ' + m('p=' + dez(p0)) + ' im Intervall?'),
          tipps: [m('h=\\frac{' + k + '}{' + n + '}=' + dez(h, 4)) + ', ' + m('\\sqrt{\\frac{h(1-h)}{n}}\\approx ' + dez(sh, 4)) + '.', 'Intervall ' + m('[' + dez(lo, 3) + ';\\,' + dez(hi, 3) + ']') + '.'],
          weg: ['[' + dez(lo, 3) + ';\\,' + dez(hi, 3) + ']', dez(p0) + (drin ? '\\in' : '\\notin') + '[' + dez(lo, 3) + ';\\,' + dez(hi, 3) + ']'] });
      }
    ]
  });

  /* ================= K10 Normalverteilung ================= */
  var ZW = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 1.25, -1.25, 0.75, -0.75, 2.5];
  function nvKontext() {
    return aus([{ was: 'Die Körpergröße von Jugendlichen', ein: 'cm', mu: aus([165, 170, 175]), sd: aus([4, 6, 8, 10]) },
                { was: 'Die Füllmenge von Saftflaschen', ein: 'ml', mu: aus([500, 750, 1000]), sd: aus([2, 4, 5, 8]) },
                { was: 'Die Masse von Äpfeln', ein: 'g', mu: aus([150, 180, 200]), sd: aus([10, 12, 20]) }]);
  }
  A.thema('K10', {
    kurz: 'Eine <b>stetige</b> Zufallsgröße ' + m('X') + ' heißt <b>normalverteilt</b> mit Erwartungswert ' + m('\\mu') + ' und Standardabweichung ' + m('\\sigma') + ', wenn ihre Dichtefunktion die Glockenkurve ' + m('\\varphi(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}') + ' ist. Wahrscheinlichkeiten sind Flächen unter der Kurve: ' + m('P(a\\leq X\\leq b)=\\int_a^b\\varphi(x)\\,dx') + ' (Taschenrechner: normalcdf). Das Maximum liegt bei ' + m('\\mu') + ', die Wendestellen bei ' + m('\\mu\\pm\\sigma') + '. Größeres ' + m('\\sigma') + ': breitere, flachere Kurve.' + ' Die <b>Verteilungsfunktion</b> ' + m('F(x)=P(X\\leq x)') + ' steigt von 0 bis 1. Einzelne Werte haben die Wahrscheinlichkeit 0.',
    beispiel: { aufgabe: m('\\mu=170,\\ \\sigma=10') + ': ' + m('P(X\\leq 180)') + '.', loesung: m('P(X\\leq 180)\\approx 0{,}8413') + ' (eine Standardabweichung über ' + m('\\mu') + ').' },
    arten: [
      function (st) {                          /* P(X ≤ a) oder P(X ≥ a) */
        var K = nvKontext(), z = aus(ZW), a = K.mu + z * K.sd, kleiner = muenze(), P = kleiner ? Phi(z) : 1 - Phi(z), zeichen = kleiner ? '\\leq' : '\\geq';
        return aufgabe(st, { text: K.was + ' ist normalverteilt mit ' + m('\\mu=' + K.mu) + ' ' + K.ein + ' und ' + m('\\sigma=' + K.sd) + ' ' + K.ein + '. Berechne ' + m('P(X' + zeichen + dez(a) + ')') + '. Runde auf ' + stellen(4) + '.',
          schritte: [S('Abstand in σ', 'Wie viele Standardabweichungen liegt ' + m(dez(a)) + ' von ' + m('\\mu') + ' entfernt? Berechne ' + m('z=\\frac{a-\\mu}{\\sigma}') + '.', wert({ praefix: 'z=', loesung: z }))],
          ziel: rund({ titel: 'Wahrscheinlichkeit', frage: 'Berechne die Wahrscheinlichkeit mit normalcdf' + (kleiner ? '' : ' oder über das Gegenereignis') + '.', praefix: '\\approx', loesung: P }, 4),
          tipps: ['normalcdf mit untere Grenze ' + (kleiner ? m('-10^{99}') + ', obere ' + m(dez(a)) : m(dez(a)) + ', obere ' + m('10^{99}')) + ', ' + m('\\mu=' + K.mu) + ', ' + m('\\sigma=' + K.sd) + '.', kleiner ? 'Die Kurve ist symmetrisch zu ' + m('\\mu') + '.' : m('P(X\\geq a)=1-P(X\\leq a)') + '.'],
          weg: ['z=\\frac{' + dez(a) + '-' + K.mu + '}{' + K.sd + '}=' + dez(z), 'P(X' + zeichen + dez(a) + ')\\approx ' + dez(P, 4)] });
      },
      function (st) {                          /* P(a ≤ X ≤ b) */
        var K = nvKontext(), za, zb;
        do { za = aus(ZW); zb = aus(ZW); } while (zb <= za);
        var a = K.mu + za * K.sd, b = K.mu + zb * K.sd, P = Phi(zb) - Phi(za);
        return aufgabe(st, { text: K.was + ' ist normalverteilt mit ' + m('\\mu=' + K.mu) + ' ' + K.ein + ' und ' + m('\\sigma=' + K.sd) + ' ' + K.ein + '. Mit welcher Wahrscheinlichkeit liegt ein Wert zwischen ' + dez(a).replace('{,}', ',') + ' ' + K.ein + ' und ' + dez(b).replace('{,}', ',') + ' ' + K.ein + '? Runde auf ' + stellen(4) + '.',
          schritte: [S('Bis zur oberen Grenze', 'Berechne ' + m('P(X\\leq ' + dez(b) + ')') + '.', rund({ praefix: '\\approx', loesung: Phi(zb) }, 4)),
                     S('Bis zur unteren Grenze', 'Berechne ' + m('P(X\\leq ' + dez(a) + ')') + '.', rund({ praefix: '\\approx', loesung: Phi(za) }, 4))],
          ziel: rund({ titel: 'Wahrscheinlichkeit', frage: 'Berechne ' + m('P(' + dez(a) + '\\leq X\\leq ' + dez(b) + ')') + '.', praefix: '\\approx', loesung: P }, 4, 1.6e-4),
          tipps: [m('P(a\\leq X\\leq b)=P(X\\leq b)-P(X\\leq a)') + '.', 'Oder direkt: normalcdf(' + dez(a).replace('{,}', ',') + '; ' + dez(b).replace('{,}', ',') + '; ' + K.mu + '; ' + K.sd + ').'],
          weg: ['P(X\\leq ' + dez(b) + ')\\approx ' + dez(Phi(zb), 4), 'P(X\\leq ' + dez(a) + ')\\approx ' + dez(Phi(za), 4), 'P\\approx ' + dez(P, 4)] });
      },
      function (st) {                          /* Hochpunkt und Wendestellen der Glockenkurve */
        var K = nvKontext(), hoehe = 1 / (K.sd * Math.sqrt(2 * Math.PI));
        return aufgabe(st, { text: K.was + ' ist normalverteilt mit ' + m('\\mu=' + K.mu) + ' und ' + m('\\sigma=' + K.sd) + '. Bestimme die Maximalstelle und die Wendestellen der Glockenkurve ' + m('\\varphi') + '.',
          schritte: [S('Maximalstelle', 'An welcher Stelle ist die Glockenkurve am höchsten?', wert({ praefix: 'x_{max}=', loesung: K.mu })),
                     S('Höhe des Maximums', 'Berechne ' + m('\\varphi(\\mu)=\\frac{1}{\\sigma\\sqrt{2\\pi}}') + ' und runde auf ' + stellen(4) + '.', rund({ praefix: '\\varphi(\\mu)\\approx', loesung: hoehe, bausteine: ['bruch', 'wurzel', 'pi'] }, 4))],
          ziel: H.loesungen([K.mu - K.sd, K.mu + K.sd], { was: 'Wendestelle' }).map(function (z, i) { z.titel = i ? 'Rechte Wendestelle' : 'Linke Wendestelle'; return z; }),
          tipps: ['Die Glockenkurve ist symmetrisch zu ' + m('x=\\mu') + '.', 'Die Wendestellen liegen eine Standardabweichung links und rechts von ' + m('\\mu') + '.'],
          weg: ['x_{max}=' + K.mu, '\\varphi(\\mu)\\approx ' + dez(hoehe, 4), 'x_{W1}=' + (K.mu - K.sd) + ',\\ x_{W2}=' + (K.mu + K.sd)] });
      },
      function (st) {                          /* stetige Zufallsgröße und Verteilungsfunktion */
        var K = nvKontext(), z = aus([1, 2]), a = K.mu + z * K.sd, F = Phi(z), fall = ganz(0, 2);
        var FR = [{ f: 'Wie groß ist ' + m('P(X=' + dez(K.mu) + ')') + '?', o: ['0, denn bei einer stetigen Zufallsgröße hat ein einzelner Wert keine Fläche unter der Dichtefunktion.', 'Die Höhe der Glockenkurve an der Stelle μ.', '0,5, denn μ liegt in der Mitte.'] },
                  { f: 'Was gibt der Wert ' + m('F(' + dez(a) + ')\\approx ' + dez(F, 4)) + ' der Verteilungsfunktion an?', o: ['P(X ≤ ' + H.dezText(a) + '), also die Fläche unter der Glockenkurve links von ' + H.dezText(a) + '.', 'Die Höhe der Glockenkurve an der Stelle ' + H.dezText(a) + '.', 'P(X ≥ ' + H.dezText(a) + '), also die Fläche rechts von ' + H.dezText(a) + '.'] },
                  { f: 'Wie sieht der Graph der Verteilungsfunktion ' + m('F(x)=P(X\\leq x)') + ' aus?', o: ['Er steigt von 0 bis 1 an, am stärksten bei x = μ, und ist punktsymmetrisch zu (μ | 0,5).', 'Er ist eine Glockenkurve mit dem Hochpunkt bei x = μ.', 'Er fällt von 1 auf 0, am stärksten bei x = μ.'] }][fall];
        return aufgabe(st, { text: K.was + ' ist normalverteilt mit ' + m('\\mu=' + K.mu) + ' und ' + m('\\sigma=' + K.sd) + '. ' + FR.f,
          schritte: [S('Grundidee', 'Wie werden Wahrscheinlichkeiten bei einer stetigen Zufallsgröße bestimmt?', wahl({ optionen: [{ html: 'Als Fläche unter der Dichtefunktion, also mit einem Integral.' }, { html: 'Als Höhe der Dichtefunktion an einer Stelle.' }, { html: 'Durch Abzählen der möglichen Werte.' }] }))],
          ziel: mitTitel(wahl({ optionen: FR.o.map(function (t) { return { html: t }; }) }), 'Antwort wählen', 'Welche Aussage stimmt?'),
          tipps: [m('P(a\\leq X\\leq b)=\\int_a^b\\varphi(x)\\,dx') + '. Die Verteilungsfunktion ist ' + m('F(x)=P(X\\leq x)=\\int_{-\\infty}^{x}\\varphi(t)\\,dt') + '.', 'Ein Integral über ein Intervall der Länge 0 ist 0. ' + m('F') + ' ist eine Stammfunktion von ' + m('\\varphi') + ': Wo ' + m('\\varphi') + ' am größten ist, steigt ' + m('F') + ' am stärksten.'],
          weg: [{ text: FR.o[0] }] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
