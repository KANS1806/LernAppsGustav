/* Aufgaben – EF, Bereich „Eigenschaften von Funktionen“: A1.1 bis A1.7
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe).
   Nutzt die p-q-Helfer aus aufgaben-grundlagen.js (H.pqSchritte, H.pqWeg, H.nullprodukt), muss also danach geladen werden. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische, ggt = H.ggt, Br = H.Br, brTex = H.brTex,
      dezText = H.dezText, kl = H.kl, vz = H.vz, hoch = H.hoch, summe = H.summe, poly = H.poly, m = H.m,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik,
      loesungen = H.loesungen, linf = H.linf, faktor = H.faktor, alsBr = H.alsBr;
  function klammer(t) { return '\\left(' + t + '\\right)'; }
  function ganzzahl(o) { o.bausteine = o.bausteine || []; return zahl(o); }
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function jaNein(ja) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }); }
  function wert(b) { b = alsBr(b); return b.n / b.d; }
  function mal(a, b) { a = alsBr(a); b = alsBr(b); return Br(a.n * b.n, a.d * b.d); }
  function hochBr(b, n) {                     // Bruch hoch ganze Zahl
    b = alsBr(b);
    var z = Math.pow(b.n, Math.abs(n)), d = Math.pow(b.d, Math.abs(n));
    return n >= 0 ? Br(z, d) : Br(d, z);
  }
  function polyMal(p, q) {                    // Koeffizienten, höchster zuerst
    var r = []; for (var i = 0; i < p.length + q.length - 1; i++) r.push(0);
    p.forEach(function (a, i) { q.forEach(function (b, j) { r[i + j] += a * b; }); });
    return r;
  }
  function pwert(k, x) { return k.reduce(function (s, c) { return s * x + c; }, 0); }
  function xn(n) { return 'x' + hoch(n); }
  var F4 = { x: [-4, 4], y: [-4, 4] };
  function klein(f) { return Grafik.plot({ x: F4.x, y: F4.y, kurven: [{ f: f }], klein: true }); }
  function gross(f, titel) { return Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: f }], titel: titel || 'Graph von f' }); }

  /* ================= A1.1 Potenzfunktionen ================= */
  var KLASSEN = [{ n: [2, 4], name: 'gerade und positiv' }, { n: [3, 5], name: 'ungerade und positiv' }, { n: [-2], name: 'gerade und negativ' }, { n: [-1, -3], name: 'ungerade und negativ' }];
  function klasse(n) { return n > 0 ? (n % 2 ? 1 : 0) : (n % 2 ? 3 : 2); }
  function potF(n, a) { a = a === undefined ? 1 : a; return function (x) { return a * Math.pow(x, n); }; }
  function klassenWahl(n) { return wahl({ festeReihenfolge: true, optionen: KLASSEN.map(function (k, i) { return { html: 'Der Exponent ist ' + k.name + '.', ok: i === klasse(n) }; }) }); }
  A.thema('A1.1', {
    kurz: 'Funktionen der Form ' + m('f(x)=a\\cdot x^n') + ' mit einer ganzen Zahl ' + m('n') + ' heißen Potenzfunktionen. Der Exponent bestimmt den Verlauf: Ist ' + m('n') + ' gerade, ist der Graph achsensymmetrisch zur y-Achse, ist ' + m('n') + ' ungerade, punktsymmetrisch zum Ursprung. Bei negativem Exponenten gilt ' + m('x^{-n}=\\frac{1}{x^n}') + ': Der Graph ist eine Hyperbel mit einer Lücke bei ' + m('x=0') + '.',
    beispiel: { aufgabe: 'Berechne ' + m('f(2)') + ' für ' + m('f(x)=3x^{-2}') + '.', loesung: m('f(2)=3\\cdot 2^{-2}=3\\cdot\\frac{1}{4}=\\frac{3}{4}') },
    arten: [
      function (st) {                          /* Term und Graph zuordnen */
        var ns = KLASSEN.map(function (k) { return aus(k.n); }), ri = ganz(0, 3), n = ns[ri];
        var weg = [{ text: 'Der Exponent ' + dezText(n) + ' ist ' + KLASSEN[ri].name + '. ' + (n % 2 ? 'Der Graph ist punktsymmetrisch zum Ursprung' : 'Der Graph ist achsensymmetrisch zur y-Achse') + (n > 0 ? ' und geht durch den Ursprung.' : ' und hat bei x = 0 eine Lücke.') }];
        if (muenze()) {
          var z1 = mitTitel(wahl({ optionen: ns.map(function (k, i) { return { tex: 'f(x)=' + xn(k), _f: potF(k), ok: i === ri }; }) }), 'Passenden Term wählen', 'Welcher Term passt zu Symmetrie und Verlauf?');
          return aufgabe(st, { text: 'Welcher Funktionsterm gehört zu diesem Graphen?', bild: gross(potF(n)),
            schritte: [
              S('Symmetrie erkennen', 'Wie ist der Graph symmetrisch?', wahl({ festeReihenfolge: true, optionen: [{ html: 'achsensymmetrisch zur y-Achse', ok: n % 2 === 0 }, { html: 'punktsymmetrisch zum Ursprung', ok: n % 2 !== 0 }] })),
              S('Verlauf bei x = 0 erkennen', 'Was passiert an der Stelle ' + m('x=0') + '?', wahl({ festeReihenfolge: true, optionen: [{ html: 'Der Graph geht durch den Ursprung.', ok: n > 0 }, { html: 'Der Graph hat bei x = 0 eine Lücke.', ok: n < 0 }] }))
            ],
            ziel: z1,
            tipps: ['Achsensymmetrisch zur y-Achse heißt: gerader Exponent. Punktsymmetrisch zum Ursprung heißt: ungerader Exponent.', 'Geht der Graph durch den Ursprung, ist der Exponent positiv. Hat er bei x = 0 eine Lücke, ist er negativ.'], weg: weg });
        }
        var z2 = mitTitel(wahl({ optionen: ns.map(function (k, i) { return { svg: klein(potF(k)), _f: potF(k), ok: i === ri }; }) }), 'Passenden Graphen wählen', 'Welcher Graph hat diese Symmetrie und diesen Verlauf?');
        return aufgabe(st, { text: 'Welcher Graph gehört zu dieser Funktion?', gegeben: 'f(x)=' + xn(n),
          schritte: [S('Exponent einordnen', 'Was gilt für den Exponenten ' + m(String(n)) + '?', klassenWahl(n))],
          ziel: z2,
          tipps: ['Gerader Exponent: achsensymmetrisch zur y-Achse. Ungerader Exponent: punktsymmetrisch zum Ursprung.', 'Positiver Exponent: Der Graph geht durch den Ursprung. Negativer Exponent: Der Graph hat bei x = 0 eine Lücke.'], weg: weg });
      },
      function (st) {                          /* Funktionswert, auch negativer Exponent */
        var n = aus([-1, -2, -3, -1, -2, 2, 3]), k = aus(n === -3 || n === 3 ? [-2, 2] : [-3, -2, 2, 3]), a = aus([2, 3, 4, 5, -2, -3, 6]);
        var p = hochBr(k, n), w = mal(a, p), pot = kl(k) + '^{' + n + '}';
        return aufgabe(st, { text: 'Berechne den Funktionswert ' + m('f(' + k + ')') + '.' + (n < 0 ? ' Gib das Ergebnis als gekürzten Bruch an.' : ''), gegeben: 'f(x)=' + a + xn(n),
          schritte: [S(n < 0 ? 'Potenz mit negativem Exponenten berechnen' : 'Potenz berechnen', n < 0 ? 'Ein negativer Exponent bedeutet Kehrwert: ' + m(pot + '=\\frac{1}{' + kl(k) + '^{' + (-n) + '}}') + '. Rechne aus.' : 'Berechne die Potenz. Achte auf das Vorzeichen.', zahl({ praefix: pot + '=', loesung: brTex(p) }))],
          ziel: zahl({ titel: 'Mit dem Faktor multiplizieren', frage: 'Multipliziere dein Ergebnis mit ' + m(String(a)) + '.', praefix: 'f(' + k + ')=', loesung: brTex(w) }),
          tipps: [n < 0 ? 'Schreibe die Potenz als Bruch: ' + m(pot + '=\\frac{1}{' + kl(k) + '^{' + (-n) + '}}') + '.' : 'Berechne zuerst ' + m(pot) + '.', 'Multipliziere danach mit ' + m(String(a)) + ' und kürze.'],
          weg: ['f(' + k + ')=' + a + '\\cdot ' + pot, '=' + a + '\\cdot ' + brTex(p), '=' + brTex(w)] });
      },
      function (st) {                          /* Eigenschaften erkennen */
        var n = aus([2, 3, 4, 5, -1, -2, -3]), q = ganz(0, 2), ger = n % 2 === 0, ziel;
        if (q === 0) ziel = mitTitel(wahl({ optionen: [{ tex: 'P(-1\\,|\\,1)', ok: ger }, { tex: 'P(-1\\,|\\,-1)', ok: !ger }, { tex: 'P(1\\,|\\,-1)', ok: false }] }), 'Punkt auswählen', 'Jeder Graph von ' + m('f(x)=x^n') + ' geht durch ' + m('(1\\,|\\,1)') + '. Durch welchen dieser Punkte geht der Graph von ' + m('f(x)=' + xn(n)) + '?');
        else if (q === 1) ziel = mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'achsensymmetrisch zur y-Achse', ok: ger }, { html: 'punktsymmetrisch zum Ursprung', ok: !ger }, { html: 'keine dieser Symmetrien', ok: false }] }), 'Symmetrie angeben', 'Wie ist der Graph von ' + m('f(x)=' + xn(n)) + ' symmetrisch?');
        else ziel = mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'im I. und II. Quadranten', ok: ger }, { html: 'im I. und III. Quadranten', ok: !ger }, { html: 'im I. und IV. Quadranten', ok: false }] }), 'Lage angeben', 'In welchen Quadranten verläuft der Graph von ' + m('f(x)=' + xn(n)) + '?');
        return aufgabe(st, { text: 'Beschreibe den Graphen der Potenzfunktion.', gegeben: 'f(x)=' + xn(n),
          schritte: [S('Exponent einordnen', 'Was gilt für den Exponenten ' + m(String(n)) + '?', klassenWahl(n))],
          ziel: ziel,
          tipps: ['Setze ' + m('x=-1') + ' ein: ' + m('(-1)^{' + n + '}=' + (ger ? '1' : '-1')) + '.', ger ? 'Bei geradem Exponenten sind alle Funktionswerte positiv. Der Graph ist achsensymmetrisch zur y-Achse.' : 'Bei ungeradem Exponenten haben negative x auch negative Funktionswerte. Der Graph ist punktsymmetrisch zum Ursprung.'],
          weg: [{ text: 'Der Exponent ' + dezText(n) + ' ist ' + (ger ? 'gerade' : 'ungerade') + '. ' + (ger ? 'Also gilt f(−1) = 1, der Graph ist achsensymmetrisch zur y-Achse und verläuft im I. und II. Quadranten.' : 'Also gilt f(−1) = −1, der Graph ist punktsymmetrisch zum Ursprung und verläuft im I. und III. Quadranten.') }] });
      },
      function (st) {                          /* Faktor a bestimmen */
        var n = aus([2, 3, -1, -2]), k = aus([-3, -2, 2, 3]), a = aus([2, 3, 4, 5, -1, -2, -3, Br(1, 2), Br(-1, 2)]);
        if (n === 3 && Math.abs(k) === 3) k = k / 3 * 2;
        var p = hochBr(k, n), y = mal(a, p), pot = kl(k) + '^{' + n + '}';
        return aufgabe(st, { text: 'Der Graph von ' + m('f(x)=a\\cdot ' + xn(n)) + ' verläuft durch den Punkt ' + m('P(' + k + '\\,|\\,' + brTex(y) + ')') + '. Bestimme ' + m('a') + '.',
          schritte: [S('Potenz berechnen', 'Setze den Punkt ein: ' + m(brTex(y) + '=a\\cdot ' + pot) + '. Berechne zuerst die Potenz.', zahl({ praefix: pot + '=', loesung: brTex(p) }))],
          ziel: zahl({ titel: 'Nach a auflösen', frage: 'Jetzt steht da ' + m(brTex(y) + '=a\\cdot ' + brTex(p)) + '. Teile durch ' + m(brTex(p)) + '.', praefix: 'a=', loesung: brTex(alsBr(a)) }),
          tipps: ['Setze die Koordinaten des Punktes ein: ' + m(brTex(y) + '=a\\cdot ' + pot) + '.', 'Berechne die Potenz und teile dann durch sie.'],
          weg: [brTex(y) + '=a\\cdot ' + pot, brTex(y) + '=a\\cdot ' + brTex(p), 'a=' + brTex(alsBr(a))] });
      }
    ]
  });

  /* ================= A1.2 Ganzrationale Funktionen ================= */
  function zufallsPoly() {                    // Koeffizienten (höchster zuerst) und ungeordnete Darstellung
    var n = ganz(3, 5), k = [ohneNull(-6, 6)];
    for (var i = 1; i <= n; i++) k.push(muenze(0.45) ? 0 : ohneNull(-9, 9));
    var teile = [];
    k.forEach(function (c, i) { var e = n - i; if (c) teile.push([c, e === 0 ? '' : xn(e)]); });
    if (teile.length < 3) return zufallsPoly();
    var gemischt;
    do { gemischt = mische(teile); } while (gemischt[0] === teile[0]);
    return { n: n, k: k, tex: summe(gemischt), teile: teile };
  }
  /* Produktform a·(px−q)^m·(x−r)^m…, mit Leitterm */
  function produktForm() {
    var a = aus([1, 2, 3, -1, -2, Br(1, 2), -3]), anzahl = ganz(2, 3), roots = [], teile = [], N = 0, K = alsBr(a), tex = '';
    while (roots.length < anzahl) { var r = ganz(-5, 5); if (roots.indexOf(r) < 0) roots.push(r); }
    roots.forEach(function (r, i) {
      var mm = i === 0 ? aus([1, 2, 2, 3]) : aus([1, 1, 2]), p = 1;
      if (i === anzahl - 1 && r !== 0 && muenze(0.4)) p = aus([2, 3, -1]);
      var f = r === 0 ? 'x' : (p === 1 ? linf(r) : klammer(poly([p, -r])));
      tex += f + (mm > 1 ? '^' + mm : '');
      N += mm; K = mal(K, Math.pow(p, mm));
      teile.push({ f: f, m: mm, p: p, r: r });
    });
    return { tex: faktor(a) + tex, N: N, K: K, a: a, teile: teile, leit: faktor(K) + xn(N) };
  }
  var GANZ = ['2x^3-x+4', '\\frac{1}{2}x^4-3x^2', '-x^5+2x', '\\left(x-1\\right)\\left(x+3\\right)', '3x^2+\\frac{x}{4}', '7-x^3', 'x^6'];
  var NICHT = ['\\frac{2}{x}+1', 'x^{-2}+x', '\\sqrt{x}+3', '2^x', 'x^3+\\frac{1}{x^2}', '\\sin(x)', '\\frac{x+1}{x-1}'];
  function merkmal() {
    return wahl({ optionen: [{ html: 'Es kommen nur Potenzen von x mit natürlichen Exponenten vor, mit Zahlen multipliziert und addiert.' }, { html: 'x darf auch im Nenner eines Bruchs stehen.' }, { html: 'x darf auch im Exponenten stehen.' }] });
  }
  A.thema('A1.2', {
    kurz: 'Eine ganzrationale Funktion ist eine Summe von Potenzfunktionen mit natürlichen Exponenten: ' + m('f(x)=a_nx^n+\\dots+a_1x+a_0') + '. Der höchste Exponent ' + m('n') + ' ist der Grad, die Zahl ' + m('a_n') + ' davor heißt Leitkoeffizient und ' + m('a_0') + ' absolutes Glied. Das absolute Glied ist der y-Achsenabschnitt.',
    beispiel: { aufgabe: 'Bestimme Grad und Leitkoeffizient von ' + m('f(x)=4x-2x^3+7') + '.', loesung: 'Sortiert: ' + m('f(x)=-2x^3+4x+7') + '. Der Grad ist 3, der Leitkoeffizient ist ' + m('-2') + ', das absolute Glied ist 7.' },
    arten: [
      function (st) {                          /* Grad, Leitkoeffizient, absolutes Glied */
        var P = zufallsPoly(), leit = P.teile[0], andere = mische(P.teile.slice(1)).slice(0, 2);
        return aufgabe(st, { text: 'Bestimme Grad, Leitkoeffizient und absolutes Glied.', gegeben: 'f(x)=' + P.tex,
          schritte: [S('Summanden mit dem höchsten Exponenten finden', 'Welcher Summand hat den höchsten Exponenten?', wahl({ optionen: [leit].concat(andere).map(function (t) { return { tex: summe([t]) }; }) }))],
          ziel: [ganzzahl({ titel: 'Grad angeben', frage: 'Der Grad ist der höchste Exponent.', praefix: 'n=', loesung: String(P.n) }),
                 ganzzahl({ titel: 'Leitkoeffizient angeben', frage: 'Der Leitkoeffizient ist die Zahl vor der höchsten Potenz, mit Vorzeichen.', praefix: 'a_n=', loesung: String(P.k[0]) }),
                 ganzzahl({ titel: 'Absolutes Glied angeben', frage: 'Das absolute Glied ist die Zahl ohne ' + m('x') + '. Fehlt sie, ist es 0.', praefix: 'a_0=', loesung: String(P.k[P.n]) })],
          tipps: ['Sortiere die Summanden nach fallenden Exponenten: ' + m('f(x)=' + poly(P.k)) + '.', 'Grad: höchster Exponent. Leitkoeffizient: Zahl davor. Absolutes Glied: Zahl ohne ' + m('x') + '.'],
          weg: ['f(x)=' + poly(P.k), { text: 'Grad ' + P.n + ', Leitkoeffizient ' + dezText(P.k[0]) + ', absolutes Glied ' + dezText(P.k[P.n]) + '.' }] });
      },
      function (st) {                          /* ganzrational erkennen */
        var gesucht = muenze(), richtige = aus(gesucht ? GANZ : NICHT), rest = mische(gesucht ? NICHT : GANZ).slice(0, 3);
        var z = mitTitel(wahl({ optionen: [{ tex: 'f(x)=' + richtige }].concat(rest.map(function (t) { return { tex: 'f(x)=' + t }; })) }), 'Funktion auswählen', gesucht ? 'Welche Funktion ist ganzrational?' : 'Welche Funktion ist nicht ganzrational?');
        return aufgabe(st, { text: gesucht ? 'Nur eine der Funktionen ist ganzrational. Welche?' : 'Nur eine der Funktionen ist nicht ganzrational. Welche?',
          schritte: [S('Merkmal klären', 'Was gilt für ganzrationale Funktionen?', merkmal())],
          ziel: z,
          tipps: ['Ganzrational: nur Potenzen ' + m('x^0,\\ x^1,\\ x^2,\\ \\dots') + ' mit Zahlen davor, addiert.', 'Nicht erlaubt sind ' + m('x') + ' im Nenner, negative Exponenten, Wurzeln aus ' + m('x') + ' und ' + m('x') + ' im Exponenten. Klammern darf man ausmultiplizieren.'],
          weg: [{ text: gesucht ? 'Nur bei ' : 'Bei ' }, 'f(x)=' + richtige, { text: gesucht ? 'kommen ausschließlich Potenzen von x mit natürlichen Exponenten vor (Klammern kann man ausmultiplizieren).' : 'steht x im Nenner, unter einer Wurzel, im Exponenten oder in einer anderen Funktion. Das ist nicht ganzrational.' }] });
      },
      function (st) {                          /* Grad und Leitkoeffizient aus der Produktform */
        var P = produktForm();
        return aufgabe(st, { text: 'Bestimme Grad und Leitkoeffizient, ohne auszumultiplizieren.', gegeben: 'f(x)=' + P.tex,
          schritte: [
            S('Vorgehen wählen', 'Wie findest du den Summanden mit der höchsten Potenz?', wahl({ optionen: [{ html: 'Ich multipliziere die höchsten Potenzen aller Faktoren.' }, { html: 'Ich multipliziere alle Zahlen in den Klammern.' }, { html: 'Ich schaue nur auf den ersten Faktor.' }] })),
            S('Höchste Potenz bestimmen', 'Multipliziere den Faktor vorne und aus jeder Klammer nur den Teil mit ' + m('x') + '. Beachte die Hochzahlen der Klammern.', term({ praefix: '', loesung: P.leit, form: ['vereinfacht'] }))
          ],
          ziel: [ganzzahl({ titel: 'Grad angeben', frage: 'Welchen Grad hat die Funktion?', praefix: 'n=', loesung: String(P.N) }),
                 zahl({ titel: 'Leitkoeffizient angeben', frage: 'Wie lautet der Leitkoeffizient?', praefix: 'a_n=', loesung: brTex(P.K) })],
          tipps: ['Beim Ausmultiplizieren entsteht die höchste Potenz nur aus den Teilen mit ' + m('x') + ' in jeder Klammer.', 'Hier ergibt sich ' + m(P.leit) + '.'],
          weg: [{ text: 'Höchste Potenz:' }, P.leit, { text: 'Grad ' + P.N + ', Leitkoeffizient ' + dezText(wert(P.K), 4) + '.' }] });
      },
      function (st) {                          /* Produktform ausmultiplizieren */
        var r = ohneNull(-6, 6), s = ohneNull(-6, 6), mitX = muenze(), a = mitX ? 1 : aus([2, 3, -1, -2]);
        var q = [1, -(r + s), r * s], erg = mitX ? polyMal([1, 0], q) : q.map(function (c) { return a * c; }), geg = (mitX ? 'x' : faktor(a)) + linf(r) + linf(s);
        return aufgabe(st, { text: 'Bringe die Funktion in die Normalform und gib das absolute Glied an.', gegeben: 'f(x)=' + geg,
          schritte: [S('Klammern ausmultiplizieren', 'Multipliziere die beiden Klammern aus und fasse zusammen.', term({ praefix: linf(r) + linf(s) + '=', loesung: poly(q), form: ['ausmultipliziert', 'zusammengefasst'] }))],
          ziel: [term({ titel: mitX ? 'Mit x multiplizieren' : 'Mit dem Faktor multiplizieren', frage: 'Multipliziere jeden Summanden mit ' + m(mitX ? 'x' : String(a)) + '.', praefix: 'f(x)=', loesung: poly(erg), form: ['ausmultipliziert', 'zusammengefasst'], roh: geg }),
                 ganzzahl({ titel: 'Absolutes Glied angeben', frage: 'Welche Zahl steht ohne ' + m('x') + ' da?', praefix: 'a_0=', loesung: String(erg[erg.length - 1]) })],
          tipps: ['Multipliziere zuerst die beiden Klammern: ' + m(linf(r) + linf(s) + '=' + poly(q)) + '.', 'Multipliziere dann jeden Summanden mit ' + m(mitX ? 'x' : String(a)) + '.' + (mitX ? ' Dann gibt es keine Zahl ohne x mehr.' : '')],
          weg: ['f(x)=' + (mitX ? 'x' : kl(a) + '\\cdot ') + klammer(poly(q)), '=' + poly(erg)] });
      }
    ]
  });

  /* ================= A1.3 Verhalten für x → ±∞ ================= */
  function pfeil(l, r) {
    return 'Für ' + m('x\\to-\\infty') + ' gilt ' + m('f(x)\\to' + l + '\\infty') + ', für ' + m('x\\to+\\infty') + ' gilt ' + m('f(x)\\to' + r + '\\infty') + '.';
  }
  var VERHALTEN = [pfeil('+', '+') + ' (von links oben nach rechts oben)', pfeil('-', '+') + ' (von links unten nach rechts oben)', pfeil('+', '-') + ' (von links oben nach rechts unten)', pfeil('-', '-') + ' (von links unten nach rechts unten)'];
  function vIndex(n, a) { return n % 2 === 0 ? (a > 0 ? 0 : 3) : (a > 0 ? 1 : 2); }
  function verhaltenWahl(n, a) { return wahl({ festeReihenfolge: true, optionen: VERHALTEN.map(function (t, i) { return { html: t, ok: i === vIndex(n, a) }; }) }); }
  function vText(n, a) { return 'Der Grad ' + n + ' ist ' + (n % 2 ? 'ungerade' : 'gerade') + ', der Leitkoeffizient ist ' + (a > 0 ? 'positiv' : 'negativ') + '. ' + VERHALTEN[vIndex(n, a)].replace(/<[^>]+>/g, function (t) { return t; }); }
  A.thema('A1.3', {
    kurz: 'Für sehr große und sehr kleine ' + m('x') + ' bestimmt allein der Summand mit der höchsten Potenz, der Leitterm ' + m('a_nx^n') + ', den Verlauf. Bei geradem Grad laufen beide Enden in dieselbe Richtung, bei ungeradem in entgegengesetzte. Ist ' + m('a_n') + ' positiv, geht der Graph rechts nach oben, ist es negativ, nach unten. Zur Kontrolle kannst du große x-Werte einsetzen.',
    beispiel: { aufgabe: 'Wie verhält sich ' + m('f(x)=-2x^3+5x^2-1') + ' für ' + m('x\\to\\pm\\infty') + '?', loesung: 'Leitterm ' + m('-2x^3') + ': Grad ungerade, Leitkoeffizient negativ. ' + pfeil('+', '-') },
    arten: [
      function (st) {                          /* aus der Normalform */
        var P = zufallsPoly(), a = P.k[0], n = P.n;
        return aufgabe(st, { text: 'Beschreibe das Verhalten des Graphen für ' + m('x\\to\\pm\\infty') + '.', gegeben: 'f(x)=' + P.tex,
          schritte: [
            S('Grad bestimmen', 'Welcher ist der höchste Exponent?', ganzzahl({ praefix: 'n=', loesung: String(n) })),
            S('Leitkoeffizient bestimmen', 'Welche Zahl steht vor der höchsten Potenz?', ganzzahl({ praefix: 'a_n=', loesung: String(a) }))
          ],
          ziel: mitTitel(verhaltenWahl(n, a), 'Verhalten angeben', 'Grad ' + (st === 1 ? m(String(n)) : 'gerade oder ungerade') + ', Leitkoeffizient positiv oder negativ: Wie verläuft der Graph?'),
          tipps: ['Entscheidend ist nur der Leitterm ' + m(summe([P.teile[0]])) + '.', 'Setze zur Kontrolle große Zahlen ein, zum Beispiel ' + m('x=100') + ' und ' + m('x=-100') + ', und achte nur auf das Vorzeichen des Leitterms.'],
          weg: ['f(x)=' + poly(P.k), { text: vText(n, a) }] });
      },
      function (st) {                          /* aus der Produktform */
        var P = produktForm(), a = wert(P.K);
        return aufgabe(st, { text: 'Beschreibe das Verhalten des Graphen für ' + m('x\\to\\pm\\infty') + '.', gegeben: 'f(x)=' + P.tex,
          schritte: [S('Vorgehen wählen', 'Wie findest du den Leitterm, ohne alles auszumultiplizieren?', wahl({ optionen: [{ html: 'Ich multipliziere die höchsten Potenzen aller Faktoren.' }, { html: 'Ich multipliziere alle Zahlen in den Klammern.' }, { html: 'Ich schaue nur auf den ersten Faktor.' }] }))],
          ziel: [term({ titel: 'Leitterm bestimmen', frage: 'Multipliziere den Faktor vorne und aus jeder Klammer nur den Teil mit ' + m('x') + '.', praefix: '', loesung: P.leit, form: ['vereinfacht'] }),
                 mitTitel(verhaltenWahl(P.N, a), 'Verhalten angeben', 'Wie verläuft der Graph für sehr kleine und sehr große ' + m('x') + '?')],
          tipps: ['Der Leitterm entsteht aus dem Faktor vorne und den Teilen mit ' + m('x') + ' in jeder Klammer, mit ihren Hochzahlen.', 'Hier ist der Leitterm ' + m(P.leit) + '. Achte auf Grad und Vorzeichen.'],
          weg: [{ text: 'Leitterm:' }, P.leit, { text: vText(P.N, a) }] });
      },
      function (st) {                          /* Term und Graph zuordnen */
        var rs = mische([-3, -2, -1, 0, 1, 2, 3]).slice(0, 4), N = aus([3, 4]), sg = aus([1, -1]);
        function bau(grad, s) {
          var r = rs.slice(0, grad), c = s * (grad === 3 ? 0.25 : 0.125);
          return { r: r, c: c, f: function (x) { return r.reduce(function (p, q) { return p * (x - q); }, c); } };
        }
        var opt = [bau(N, sg), bau(N, -sg), bau(7 - N, sg), bau(7 - N, -sg)], R = opt[0], cB = Br(sg, N === 3 ? 4 : 8);
        var tex = 'f(x)=' + faktor(cB) + R.r.map(function (r) { return linf(r); }).join('');
        return aufgabe(st, { text: 'Welcher Graph gehört zu dieser Funktion? Achte auf das Verhalten für ' + m('x\\to\\pm\\infty') + '.', gegeben: tex,
          schritte: [
            S('Leitterm bestimmen', 'Multipliziere den Faktor vorne und aus jeder Klammer nur ' + m('x') + '.', term({ praefix: '', loesung: faktor(cB) + xn(N), form: ['vereinfacht'] })),
            S('Verhalten angeben', 'Wie verläuft der Graph ganz links und ganz rechts?', verhaltenWahl(N, sg))
          ],
          ziel: mitTitel(wahl({ optionen: opt.map(function (o) { return { svg: klein(o.f), _f: o.f }; }) }), 'Passenden Graphen wählen', 'Welcher Graph verläuft an den Enden so?'),
          tipps: ['Der Leitterm ist ' + m(faktor(cB) + xn(N)) + '.', 'Grad ' + (N % 2 ? 'ungerade' : 'gerade') + ' und Leitkoeffizient ' + (sg > 0 ? 'positiv' : 'negativ') + ': ' + VERHALTEN[vIndex(N, sg)]],
          weg: [{ text: vText(N, sg) }] });
      }
    ]
  });

  /* ================= A1.4 Symmetrie ================= */
  var SYM = ['achsensymmetrisch zur y-Achse', 'punktsymmetrisch zum Ursprung', 'weder achsensymmetrisch zur y-Achse noch punktsymmetrisch zum Ursprung'];
  function symWahl(t) { return wahl({ festeReihenfolge: true, optionen: SYM.map(function (x, i) { return { html: x, ok: i === t }; }) }); }
  function symTyp(f) {
    var gerade = true, ungerade = true;
    for (var x = 0.3; x < 4; x += 0.37) { if (Math.abs(f(-x) - f(x)) > 1e-9) gerade = false; if (Math.abs(f(-x) + f(x)) > 1e-9) ungerade = false; }
    return gerade ? 0 : ungerade ? 1 : 2;
  }
  function symPoly(t) {                       // Koeffizienten bis Grad 4 oder 5 mit gewünschter Symmetrie
    var n = aus(t === 0 ? [2, 4, 4] : t === 1 ? [3, 3, 5] : [3, 4, 5]), k;
    do {
      k = [];
      for (var e = n; e >= 0; e--) {
        var passt = t === 2 || (t === 0 ? e % 2 === 0 : e % 2 === 1);
        k.push(e === n ? ohneNull(-5, 5) : passt && muenze(0.7) ? ohneNull(-9, 9) : 0);
      }
    } while (k[0] === 0 || symTyp(function (x) { return pwert(k, x); }) !== t || k.filter(Boolean).length < 2);
    return k;
  }
  function minusX(k) { var n = k.length - 1; return k.map(function (c, i) { return (n - i) % 2 ? -c : c; }); }
  function minusXroh(k) {
    var n = k.length - 1;
    return summe(k.map(function (c, i) { var e = n - i; return [c, e === 0 ? '' : '\\left(-x\\right)' + hoch(e)]; }));
  }
  A.thema('A1.4', {
    kurz: 'Ein Graph ist achsensymmetrisch zur y-Achse, wenn ' + m('f(-x)=f(x)') + ' für alle ' + m('x') + ' gilt, und punktsymmetrisch zum Ursprung, wenn ' + m('f(-x)=-f(x)') + ' gilt. Bei ganzrationalen Funktionen siehst du es an den Exponenten: nur gerade Exponenten heißt achsensymmetrisch, nur ungerade heißt punktsymmetrisch. Eine Zahl ohne ' + m('x') + ' zählt als ' + m('x^0') + ', also gerade.',
    beispiel: { aufgabe: 'Untersuche ' + m('f(x)=x^3-4x') + ' auf Symmetrie.', loesung: m('f(-x)=(-x)^3-4(-x)=-x^3+4x=-f(x)') + '. Der Graph ist punktsymmetrisch zum Ursprung.' },
    arten: [
      function (st) {                          /* am Graphen erkennen */
        var t = ganz(0, 2), f, s = aus([1, -1]);
        if (t === 0) { var p = aus([1, 2, 3, 4]); f = muenze() ? function (x) { return s * (x * x - p) / 2; } : function (x) { return s * x * x * (x * x - p) / 4; }; }
        else if (t === 1) { var p1 = aus([1, 2, 3, 4]); f = muenze(0.7) ? function (x) { return s * x * (x * x - p1) / 2; } : function (x) { return s * x * x * x / 4; }; }
        else {
          var d = ohneNull(-2, 2), e = ganz(-3, 1), r = mische([-3, -2, -1, 0, 1, 2, 3]).slice(0, 3);
          f = muenze() ? function (x) { return s * ((x - d) * (x - d) + e); } : function (x) { return s * (x - r[0]) * (x - r[1]) * (x - r[2]) / 4; };
          if (symTyp(f) !== 2) f = function (x) { return s * ((x - 1) * (x - 1) - 2); };
        }
        return aufgabe(st, { text: 'Welche Symmetrie hat der Graph?', bild: Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: f }], titel: 'Graph von f' }),
          schritte: [
            S('An der y-Achse spiegeln', 'Stell dir vor, du spiegelst den Graphen an der y-Achse. Sieht er danach genauso aus?', jaNein(t === 0)),
            S('Um den Ursprung drehen', 'Stell dir vor, du drehst den Graphen um 180° um den Ursprung. Sieht er danach genauso aus?', jaNein(t === 1))
          ],
          ziel: mitTitel(symWahl(t), 'Symmetrie angeben', 'Welche Symmetrie hat der Graph?'),
          tipps: ['Achsensymmetrisch zur y-Achse: Die linke Hälfte ist das Spiegelbild der rechten.', 'Punktsymmetrisch zum Ursprung: Dreht man den Graphen um 180° um den Ursprung, liegt er wieder auf sich selbst.'],
          weg: [{ text: t === 0 ? 'Die linke Hälfte ist das Spiegelbild der rechten Hälfte. Der Graph ist achsensymmetrisch zur y-Achse.' : t === 1 ? 'Dreht man den Graphen um 180° um den Ursprung, liegt er wieder auf sich selbst. Der Graph ist punktsymmetrisch zum Ursprung.' : 'Weder Spiegeln an der y-Achse noch Drehen um den Ursprung bildet den Graphen auf sich selbst ab.' }] });
      },
      function (st) {                          /* an den Exponenten erkennen */
        var t = ganz(0, 2), k = symPoly(t), n = k.length - 1;
        var ex = k.map(function (c, i) { return c ? n - i : null; }).filter(function (e) { return e !== null; });
        return aufgabe(st, { text: 'Entscheide an den Exponenten, welche Symmetrie der Graph hat.', gegeben: 'f(x)=' + poly(k),
          schritte: [S('Exponenten untersuchen', 'Welche Exponenten kommen vor? Eine Zahl ohne ' + m('x') + ' hat den Exponenten 0.', wahl({ festeReihenfolge: true, optionen: [{ html: 'nur gerade Exponenten', ok: t === 0 }, { html: 'nur ungerade Exponenten', ok: t === 1 }, { html: 'gerade und ungerade Exponenten', ok: t === 2 }] }))],
          ziel: mitTitel(symWahl(t), 'Symmetrie angeben', 'Welche Symmetrie folgt daraus?'),
          tipps: ['Schreibe die Exponenten auf: ' + ex.join(', ').replace(/-/g, '−') + '. Die Zahl ohne x hat den Exponenten 0.', 'Nur gerade: achsensymmetrisch zur y-Achse. Nur ungerade: punktsymmetrisch zum Ursprung. Gemischt: keine dieser Symmetrien.'],
          weg: [{ text: 'Die Exponenten sind ' + ex.join(', ') + '. ' + (t === 0 ? 'Alle gerade: achsensymmetrisch zur y-Achse.' : t === 1 ? 'Alle ungerade: punktsymmetrisch zum Ursprung.' : 'Gerade und ungerade gemischt: keine dieser Symmetrien.') }] });
      },
      function (st) {                          /* rechnerisch mit f(−x) */
        var t = ganz(0, 2), k = symPoly(t), n = k.length - 1, mk = minusX(k), e = aus([2, 3]);
        var vergleich = wahl({ festeReihenfolge: true, optionen: [{ html: m('f(-x)=f(x)') + ', also achsensymmetrisch zur y-Achse', ok: t === 0 }, { html: m('f(-x)=-f(x)') + ', also punktsymmetrisch zum Ursprung', ok: t === 1 }, { html: 'weder noch, also keine dieser Symmetrien', ok: t === 2 }] });
        return aufgabe(st, { text: 'Untersuche rechnerisch, ob der Graph symmetrisch ist. Berechne dazu ' + m('f(-x)') + '.', gegeben: 'f(x)=' + poly(k),
          schritte: [S('Vorzeichenregel klären', 'Was ergibt ' + m('(-x)^' + e) + '?', wahl({ festeReihenfolge: true, optionen: [{ tex: 'x^' + e, ok: e % 2 === 0 }, { tex: '-x^' + e, ok: e % 2 === 1 }] }))],
          ziel: [term({ titel: 'f(−x) berechnen und vereinfachen', frage: 'Ersetze jedes ' + m('x') + ' durch ' + m('(-x)') + ' und vereinfache ohne Klammern.', praefix: 'f(-x)=', loesung: poly(mk), form: ['ohneKlammer', 'vereinfacht'], roh: minusXroh(k) }),
                 mitTitel(vergleich, 'Mit f(x) vergleichen', 'Vergleiche ' + m('f(-x)') + ' mit ' + m('f(x)') + ' und mit ' + m('-f(x)=' + poly(k.map(function (c) { return -c; }))) + '.')],
          tipps: ['Gerade Potenz: ' + m('(-x)^2=x^2') + '. Ungerade Potenz: ' + m('(-x)^3=-x^3') + '.', 'Vergleiche ' + m('f(-x)') + ' mit ' + m('f(x)') + ' und mit ' + m('-f(x)') + '.'],
          weg: ['f(-x)=' + minusXroh(k), '=' + poly(mk), { text: t === 0 ? 'Das ist f(x). Der Graph ist achsensymmetrisch zur y-Achse.' : t === 1 ? 'Das ist −f(x). Der Graph ist punktsymmetrisch zum Ursprung.' : 'Das ist weder f(x) noch −f(x). Der Graph hat keine dieser Symmetrien.' }] });
      },
      function (st) {                          /* Symmetrie nutzen */
        var t = ganz(0, 1), k = ganz(1, 5), w = ohneNull(-9, 9), ziel = t === 0 ? w : -w;
        return aufgabe(st, { text: 'Der Graph von ' + m('f') + ' ist ' + SYM[t] + '. Es gilt ' + m('f(' + k + ')=' + w) + '. Bestimme ' + m('f(' + (-k) + ')') + '.',
          schritte: [S('Passende Regel wählen', 'Was gilt bei dieser Symmetrie?', wahl({ festeReihenfolge: true, optionen: [{ tex: 'f(-x)=f(x)', ok: t === 0 }, { tex: 'f(-x)=-f(x)', ok: t === 1 }] }))],
          ziel: ganzzahl({ titel: 'Funktionswert angeben', frage: 'Wende die Regel mit ' + m('x=' + k) + ' an.', praefix: 'f(' + (-k) + ')=', loesung: String(ziel) }),
          tipps: [t === 0 ? 'Achsensymmetrisch zur y-Achse: ' + m('f(-x)=f(x)') + '.' : 'Punktsymmetrisch zum Ursprung: ' + m('f(-x)=-f(x)') + '.', t === 0 ? 'Der Punkt wird an der y-Achse gespiegelt, die Höhe bleibt gleich.' : 'Der Punkt wird am Ursprung gespiegelt, beide Koordinaten wechseln das Vorzeichen.'],
          weg: ['f(' + (-k) + ')=' + (t === 0 ? 'f(' + k + ')' : '-f(' + k + ')') + '=' + ziel] });
      }
    ]
  });

  /* ================= A1.5 Nullstellen ================= */
  function zwei(grenze, ohne0) {
    var a, b;
    do { a = ganz(-grenze, grenze); b = ganz(-grenze, grenze); } while (a >= b || a + b === 0 || (ohne0 && a * b === 0));
    return [a, b];
  }
  A.thema('A1.5', {
    kurz: 'Nullstellen sind die Stellen, an denen der Graph die x-Achse schneidet oder berührt. Du setzt ' + m('f(x)=0') + ' und löst die Gleichung. Kommt in jedem Summanden ' + m('x') + ' vor, klammerst du die höchstmögliche Potenz von ' + m('x') + ' aus und nutzt den Satz vom Nullprodukt. Quadratische Gleichungen löst du mit der p-q-Formel.',
    beispiel: { aufgabe: 'Bestimme die Nullstellen von ' + m('f(x)=x^3-x^2-6x') + '.', loesung: m('x(x^2-x-6)=0') + ', also ' + m('x=0') + ' oder ' + m('x^2-x-6=0') + '. Mit der p-q-Formel: ' + m('x=-2') + ' und ' + m('x=3') + '.' },
    lk: '<p><b>Substitution</b> hilft bei Gleichungen, in denen nur ' + m('x^4') + ' und ' + m('x^2') + ' vorkommen (biquadratische Gleichungen). Du ersetzt ' + m('x^2') + ' durch ' + m('z') + ' und erhältst eine quadratische Gleichung.</p>' +
        '<p>Beispiel: ' + m('x^4-5x^2+4=0') + '. Mit ' + m('z=x^2') + ' wird daraus ' + m('z^2-5z+4=0') + '. Die p-q-Formel liefert ' + m('z_1=1') + ' und ' + m('z_2=4') + '.</p>' +
        '<p>Rücksubstitution: ' + m('x^2=1') + ' ergibt ' + m('x=\\pm 1') + ', ' + m('x^2=4') + ' ergibt ' + m('x=\\pm 2') + '. Die Nullstellen sind ' + m('-2,\\ -1,\\ 1,\\ 2') + '. Ist ein ' + m('z') + ' negativ, gibt es dazu keine Lösung.</p>',
    arten: [
      function (st) {                          /* quadratische Funktion */
        var xs = zwei(6, true), p = -(xs[0] + xs[1]), q = xs[0] * xs[1], a = aus([1, 2, -1, -2, 3]);
        var geg = poly([a, a * p, a * q]);
        return aufgabe(st, { text: 'Bestimme die Nullstellen von ' + m('f') + '.', gegeben: 'f(x)=' + geg,
          schritte: [a === 1 ? null : S('f(x) = 0 setzen und durch den Faktor teilen', 'Setze ' + m(geg + '=0') + ' und teile durch ' + m(String(a)) + '. Wie lautet die linke Seite?', term({ praefix: '', loesung: poly([1, p, q]), form: ['ausmultipliziert', 'zusammengefasst'] }))].concat(H.pqSchritte(p, q, xs[0], xs[1], false)),
          ziel: loesungen(xs, { was: 'Nullstelle' }),
          tipps: ['Setze ' + m('f(x)=0') + (a === 1 ? '' : ' und teile durch ' + m(String(a))) + ': ' + m(poly([1, p, q]) + '=0') + '.', 'Nutze die p-q-Formel mit ' + m('p=' + p) + ' und ' + m('q=' + q) + '.'],
          weg: [poly([1, p, q]) + '=0'].concat(H.pqWeg(p, q, xs[0], xs[1])) });
      },
      function (st) {                          /* x ausklammern */
        var xs = zwei(5, true), p = -(xs[0] + xs[1]), q = xs[0] * xs[1], innen = poly([1, p, q]);
        return aufgabe(st, { text: 'Bestimme die Nullstellen von ' + m('f') + '.', gegeben: 'f(x)=' + poly([1, p, q, 0]),
          schritte: [
            S('x ausklammern', 'Setze ' + m('f(x)=0') + '. In jedem Summanden steckt ' + m('x') + '. Klammere ' + m('x') + ' aus.', term({ praefix: '', loesung: 'x' + klammer(innen), form: ['ausgeklammert'], faktor: 'x', roh: poly([1, p, q, 0]) })),
            S('Satz vom Nullprodukt anwenden', 'Jetzt steht da ein Produkt gleich 0. Was folgt daraus?', H.nullprodukt())
          ].concat(H.pqSchritte(p, q, xs[0], xs[1], false)),
          ziel: loesungen([0, xs[0], xs[1]], { was: 'Nullstelle' }),
          tipps: ['Klammere ' + m('x') + ' aus: ' + m('x' + klammer(innen) + '=0') + '. Eine Nullstelle ist ' + m('x=0') + '.', 'Löse ' + m(innen + '=0') + ' mit der p-q-Formel.'],
          weg: ['x' + klammer(innen) + '=0', { text: 'x = 0 oder' }, innen + '=0'].concat(H.pqWeg(p, q, xs[0], xs[1])) });
      },
      function (st) {                          /* x² ausklammern */
        if (muenze()) {
          var r = ganz(1, 5), s = aus([1, -1]), innen = poly([s, 0, -s * r * r]);
          return aufgabe(st, { text: 'Bestimme die Nullstellen von ' + m('f') + '.', gegeben: 'f(x)=' + poly([s, 0, -s * r * r, 0, 0]),
            schritte: [
              S('x² ausklammern', 'Setze ' + m('f(x)=0') + '. Klammere die höchstmögliche Potenz von ' + m('x') + ' aus.', term({ praefix: '', loesung: 'x^2' + klammer(innen), form: ['ausgeklammert'], faktor: 'x^2', roh: poly([s, 0, -s * r * r, 0, 0]) })),
              S('Zweiten Faktor gleich 0 setzen', 'Aus ' + m(innen + '=0') + ' folgt …', ganzzahl({ praefix: 'x^2=', loesung: String(r * r) }))
            ],
            ziel: loesungen([0, -r, r], { was: 'Nullstelle' }),
            tipps: ['Klammere ' + m('x^2') + ' aus: ' + m('x^2' + klammer(innen) + '=0') + '. Aus ' + m('x^2=0') + ' folgt ' + m('x=0') + '.', 'Löse ' + m(innen + '=0') + ': ' + m('x^2=' + r * r) + ', also ' + m('x=\\pm ' + r) + '.'],
            weg: ['x^2' + klammer(innen) + '=0', 'x=0\\quad\\text{oder}\\quad x^2=' + r * r, 'x_1=-' + r + ',\\quad x_2=0,\\quad x_3=' + r] });
        }
        var a, b;
        do { a = aus([1, 1, 2, 3, -1, -2]); b = ohneNull(-8, 8); } while (ggt(a, b) !== 1);
        var z = Br(-b, a), innen2 = poly([a, b]);
        return aufgabe(st, { text: 'Bestimme die Nullstellen von ' + m('f') + '.', gegeben: 'f(x)=' + poly([a, b, 0, 0]),
          schritte: [
            S('x² ausklammern', 'Setze ' + m('f(x)=0') + '. Klammere die höchstmögliche Potenz von ' + m('x') + ' aus.', term({ praefix: '', loesung: 'x^2' + klammer(innen2), form: ['ausgeklammert'], faktor: 'x^2', roh: poly([a, b, 0, 0]) })),
            S('Satz vom Nullprodukt anwenden', 'Jetzt steht da ein Produkt gleich 0. Was folgt daraus?', H.nullprodukt())
          ],
          ziel: loesungen([0, z], { was: 'Nullstelle' }),
          tipps: ['Klammere ' + m('x^2') + ' aus: ' + m('x^2' + klammer(innen2) + '=0') + '.', 'Aus ' + m('x^2=0') + ' folgt ' + m('x=0') + '. Löse dann ' + m(innen2 + '=0') + '.'],
          weg: ['x^2' + klammer(innen2) + '=0', 'x=0\\quad\\text{oder}\\quad ' + innen2 + '=0\\;\\Rightarrow\\; x=' + brTex(z)] });
      },
      function (st) {                          /* Produkt mit quadratischem Faktor */
        var s = ganz(1, 5), r, loesbar = muenze(0.75);
        do { r = ganz(-6, 6); } while (Math.abs(r) === s);
        var q = loesbar ? poly([1, 0, -s * s]) : poly([1, 0, s * s]), werte = loesbar ? [r, -s, s] : [r];
        return aufgabe(st, { text: 'Bestimme alle Nullstellen von ' + m('f') + '.', gegeben: 'f(x)=' + linf(r) + klammer(q),
          schritte: [
            S('Satz vom Nullprodukt anwenden', 'Setze ' + m('f(x)=0') + '. Links steht ein Produkt. Was folgt daraus?', H.nullprodukt()),
            S('Zweiten Faktor gleich 0 setzen', 'Löse ' + m(q + '=0') + ' nach ' + m('x^2') + ' auf.', ganzzahl({ praefix: 'x^2=', loesung: String(loesbar ? s * s : -s * s) })),
            S('Lösbarkeit prüfen', 'Hat ' + m('x^2=' + (loesbar ? s * s : -s * s)) + ' eine Lösung?', jaNein(loesbar))
          ],
          ziel: loesungen(werte, { was: 'Nullstelle' }),
          tipps: ['Ein Produkt ist 0, wenn ein Faktor 0 ist: ' + m(poly([1, -r]) + '=0') + ' oder ' + m(q + '=0') + '.', loesbar ? 'Aus ' + m('x^2=' + s * s) + ' folgt ' + m('x=\\pm ' + s) + '.' : m('x^2') + ' kann nie negativ sein. Der zweite Faktor liefert keine Nullstelle.'],
          weg: [r === 0 ? 'x=0' : poly([1, -r]) + '=0\\;\\Rightarrow\\; x=' + r, loesbar ? q + '=0\\;\\Rightarrow\\; x=\\pm ' + s : { text: 'Die Gleichung x² = ' + dezText(-s * s) + ' hat keine Lösung.' }] });
      }
    ]
  });

  /* ================= A1.6 Linearfaktoren und Vielfachheit ================= */
  function lfForm(min, max) {                 // Nullstellen mit Vielfachheiten, mindestens eine mehrfach
    var anzahl = ganz(min || 2, max || 3), rs = mische([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, anzahl).sort(function (p, q) { return (p !== 0) - (q !== 0); }), ks = rs.map(function () { return aus([1, 1, 2, 3]); });
    if (ks.every(function (k) { return k === 1; })) ks[0] = 2;
    var a = aus([1, 2, -1, -2, 3, Br(1, 2)]);
    var tex = faktor(a) + rs.map(function (r, i) { return (r === 0 ? 'x' : linf(r)) + (ks[i] > 1 ? '^' + ks[i] : ''); }).join('');
    return { rs: rs, ks: ks, a: a, tex: tex };
  }
  function lfF(c, rs, ks) { return function (x) { return rs.reduce(function (p, r, i) { return p * Math.pow(x - r, ks[i]); }, c); }; }
  function regelWahl() { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Bei gerader Vielfachheit berührt der Graph die x-Achse, bei ungerader schneidet er sie.', ok: true }, { html: 'Bei gerader Vielfachheit schneidet der Graph die x-Achse, bei ungerader berührt er sie.', ok: false }] }); }
  A.thema('A1.6', {
    kurz: 'Ist ' + m('x_0') + ' eine Nullstelle, steckt im Funktionsterm der Linearfaktor ' + m('(x-x_0)') + '. In der Linearfaktorform ' + m('f(x)=a(x-x_1)^{k_1}(x-x_2)^{k_2}\\dots') + ' liest du die Nullstellen und ihre Vielfachheiten ' + m('k') + ' direkt ab. Bei gerader Vielfachheit berührt der Graph die x-Achse (kein Vorzeichenwechsel), bei ungerader schneidet er sie.',
    beispiel: { aufgabe: 'Beschreibe die Nullstellen von ' + m('f(x)=2(x-1)^2(x+3)') + '.', loesung: m('x=1') + ' ist eine doppelte Nullstelle: Der Graph berührt die x-Achse. ' + m('x=-3') + ' ist eine einfache Nullstelle: Der Graph schneidet die x-Achse.' },
    arten: [
      function (st) {                          /* Nullstellen und Vielfachheit ablesen */
        var L = lfForm(), j = L.ks.indexOf(Math.max.apply(null, L.ks)), fokus = L.rs.filter(function (r) { return r !== 0; })[0];
        var vf = ganzzahl({ titel: 'Vielfachheit angeben', frage: 'Welche Vielfachheit hat die Nullstelle ' + m('x=' + L.rs[j]) + '?', praefix: 'k=', loesung: String(L.ks[j]) });
        return aufgabe(st, { text: 'Gib alle Nullstellen an und bestimme die Vielfachheit der Nullstelle ' + m('x=' + L.rs[j]) + '.', gegeben: 'f(x)=' + L.tex,
          schritte: [S('Linearfaktor deuten', 'Für welches ' + m('x') + ' wird der Faktor ' + m(linf(fokus)) + ' gleich 0?', wahl({ festeReihenfolge: true, optionen: [{ tex: 'x=' + fokus, ok: true }, { tex: 'x=' + (-fokus), ok: false }].sort(function (p, q) { return parseInt(p.tex.slice(2), 10) - parseInt(q.tex.slice(2), 10); }) }))],
          ziel: loesungen(L.rs, { was: 'Nullstelle' }).concat([vf]),
          tipps: ['Jeder Faktor ' + m('(x-x_0)') + ' wird bei ' + m('x=x_0') + ' null. Achte auf das Vorzeichen: ' + m('(x+3)') + ' gehört zu ' + m('x=-3') + '.', 'Die Hochzahl über einer Klammer ist die Vielfachheit der Nullstelle.'],
          weg: [{ text: 'Nullstellen: ' + L.rs.slice().sort(function (p, q) { return p - q; }).map(function (r) { return dezText(r); }).join('; ') + '. Die Nullstelle ' + dezText(L.rs[j]) + ' hat die Vielfachheit ' + L.ks[j] + '.' }] });
      },
      function (st) {                          /* schneiden oder berühren */
        var L = lfForm(), j = ganz(0, L.rs.length - 1), k = L.ks[j], beruehrt = k % 2 === 0;
        return aufgabe(st, { text: 'Schneidet oder berührt der Graph die x-Achse an der Stelle ' + m('x=' + L.rs[j]) + '?', gegeben: 'f(x)=' + L.tex,
          schritte: [S('Regel klären', 'Was gilt für die Vielfachheit einer Nullstelle?', regelWahl())],
          ziel: [ganzzahl({ titel: 'Vielfachheit ablesen', frage: 'Welche Vielfachheit hat die Nullstelle ' + m('x=' + L.rs[j]) + '?', praefix: 'k=', loesung: String(k) }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Der Graph schneidet die x-Achse (mit Vorzeichenwechsel).', ok: !beruehrt }, { html: 'Der Graph berührt die x-Achse (ohne Vorzeichenwechsel).', ok: beruehrt }] }), 'Verlauf angeben', 'Was macht der Graph an dieser Stelle?')],
          tipps: ['Die Vielfachheit ist die Hochzahl über dem Linearfaktor ' + m(L.rs[j] === 0 ? 'x' : linf(L.rs[j])) + '.', 'Gerade Vielfachheit: berühren. Ungerade Vielfachheit: schneiden.'],
          weg: [{ text: 'Die Nullstelle ' + dezText(L.rs[j]) + ' hat die Vielfachheit ' + k + '. ' + (beruehrt ? 'Das ist gerade, der Graph berührt die x-Achse.' : 'Das ist ungerade, der Graph schneidet die x-Achse.') }] });
      },
      function (st) {                          /* Term aufstellen */
        var rs, r1, r2, a = aus([1, 2, -1, -2, 3, -3]), mitPunkt = muenze(0.4), grad3 = muenze();
        do { rs = mische([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 2); r1 = rs[0]; r2 = rs[1]; } while (!(r1 < 0 || r2 < 0));
        var ks = grad3 ? [2, 1] : [2, 2], tex = faktor(a) + linf(r1) + '^2' + linf(r2) + (ks[1] > 1 ? '^2' : ''), neg = r1 < 0 ? r1 : r2;
        var y0 = a * r1 * r1 * Math.pow(-r2, ks[1]), expand = polyMal(polyMal([1, -r1], [1, -r1]), ks[1] > 1 ? [1, -2 * r2, r2 * r2] : [1, -r2]).map(function (c) { return a * c; });
        var beschr = 'Eine ganzrationale Funktion ' + (grad3 ? 'dritten' : 'vierten') + ' Grades hat bei ' + m('x=' + r1) + ' eine doppelte Nullstelle und bei ' + m('x=' + r2) + ' eine ' + (grad3 ? 'einfache' : 'doppelte') + ' Nullstelle. ' +
          (mitPunkt ? 'Ihr Graph schneidet die y-Achse bei ' + m('y=' + y0) + '.' : 'Der Leitkoeffizient ist ' + m(String(a)) + '.');
        return aufgabe(st, { text: beschr + ' Gib den Funktionsterm in Linearfaktorform an.',
          schritte: [
            S('Linearfaktor aufschreiben', 'Welcher Linearfaktor gehört zur Nullstelle ' + m('x=' + neg) + '?', term({ praefix: '', loesung: poly([1, -neg]), form: ['vereinfacht'] })),
            mitPunkt ? S('Faktor a bestimmen', 'Ansatz: ' + m('f(x)=a' + linf(r1) + '^2' + linf(r2) + (ks[1] > 1 ? '^2' : '')) + '. Setze ' + m('x=0') + ' ein: ' + m('f(0)=a\\cdot ' + kl(-r1) + '^2\\cdot ' + kl(-r2) + (ks[1] > 1 ? '^2' : '') + '=' + y0) + '. Löse nach ' + m('a') + ' auf.', ganzzahl({ praefix: 'a=', loesung: String(a) })) : null
          ],
          ziel: term({ titel: 'Funktionsterm aufschreiben', frage: 'Schreibe ' + m('f(x)') + ' als Produkt aus ' + m('a') + ' und den Linearfaktoren.', praefix: 'f(x)=', loesung: tex, form: ['produkt'], roh: poly(expand) }),
          tipps: ['Zu jeder Nullstelle ' + m('x_0') + ' gehört ein Linearfaktor ' + m('(x-x_0)') + '. Eine doppelte Nullstelle bekommt die Hochzahl 2.', mitPunkt ? 'Bestimme ' + m('a') + ' über ' + m('f(0)=' + y0) + '.' : 'Der Leitkoeffizient steht als Faktor vorne.'],
          weg: ['f(x)=a' + linf(r1) + '^2' + linf(r2) + (ks[1] > 1 ? '^2' : ''), mitPunkt ? 'f(0)=a\\cdot ' + (r1 * r1 * Math.pow(-r2, ks[1])) + '=' + y0 + '\\;\\Rightarrow\\; a=' + a : 'a=' + a, 'f(x)=' + tex] });
      },
      function (st) {                          /* Graph und Term zuordnen */
        var r1, r2;
        do { r1 = ganz(-3, 3); r2 = ganz(-3, 3); } while (r1 === r2 || (r1 === 0 && r2 === 0) || r1 === -r2);
        var s = aus([1, -1]), c = 1;
        [1, 0.5, 0.25, 0.125].some(function (cc) {
          c = cc; var mx = 0;
          for (var x = Math.min(r1, r2) - 0.3; x <= Math.max(r1, r2) + 0.3; x += 0.05) mx = Math.max(mx, Math.abs(cc * (x - r1) * (x - r1) * (x - r2)));
          return mx <= 3.6;
        });
        var cB = Br(s * Math.round(c * 8), 8);
        var var_ = [{ c: s * c, r: [r1, r2], k: [2, 1] }, { c: s * c, r: [r1, r2], k: [1, 2] }, { c: -s * c, r: [r1, r2], k: [2, 1] }, { c: s * c, r: [-r1, -r2], k: [2, 1] }];
        var opt = var_.map(function (v) { var cc = Br(Math.round(v.c * 8), 8); return { tex: 'f(x)=' + faktor(cc) + linf(v.r[0]) + (v.k[0] > 1 ? '^2' : '') + linf(v.r[1]) + (v.k[1] > 1 ? '^2' : ''), _f: lfF(v.c, v.r, v.k) }; });
        return aufgabe(st, { text: 'Welcher Funktionsterm gehört zu diesem Graphen?', bild: Grafik.plot({ x: [-4, 4], y: [-4, 4], einheit: 40, kurven: [{ f: lfF(s * c, [r1, r2], [2, 1]) }], titel: 'Graph von f' }),
          schritte: [
            S('Berührstelle ablesen', 'An welcher Stelle berührt der Graph die x-Achse?', ganzzahl({ praefix: 'x=', loesung: String(r1) })),
            S('Schnittstelle ablesen', 'An welcher Stelle schneidet der Graph die x-Achse?', ganzzahl({ praefix: 'x=', loesung: String(r2) }))
          ],
          ziel: mitTitel(wahl({ optionen: opt }), 'Passenden Term wählen', 'Welcher Term hat diese Nullstellen mit der passenden Vielfachheit und das richtige Vorzeichen?'),
          tipps: ['Wo der Graph die x-Achse berührt, liegt eine doppelte Nullstelle. Wo er sie schneidet, eine einfache.', 'Prüfe zuletzt das Vorzeichen: Ganz rechts verläuft der Graph ' + (s > 0 ? 'nach oben, der Faktor vorne ist also positiv.' : 'nach unten, der Faktor vorne ist also negativ.')],
          weg: [{ text: 'Doppelte Nullstelle bei ' + dezText(r1) + ', einfache bei ' + dezText(r2) + '. Rechts verläuft der Graph nach ' + (s > 0 ? 'oben.' : 'unten.') }, 'f(x)=' + faktor(cB) + linf(r1) + '^2' + linf(r2)] });
      }
    ]
  });

  /* ================= A1.7 Definitions- und Wertebereich ================= */
  var R = '\\mathbb{R}';
  function ohne(z) { return R + '\\setminus\\{' + z + '\\}'; }
  function Wmenge(rel, z) { return 'W=\\{y\\in' + R + '\\mid y' + rel + z + '\\}'; }
  A.thema('A1.7', {
    kurz: 'Der Definitionsbereich ' + m('D') + ' enthält alle ' + m('x') + ', die man in den Funktionsterm einsetzen darf. Bei ganzrationalen Funktionen ist das ganz ' + m(R) + '. Steht ' + m('x') + ' im Nenner, fallen die Stellen weg, an denen der Nenner 0 wird. Der Wertebereich ' + m('W') + ' enthält alle Funktionswerte, die tatsächlich vorkommen, zum Beispiel bei einer nach oben geöffneten Parabel alle ' + m('y') + ' ab der Höhe des Scheitelpunkts.',
    beispiel: { aufgabe: 'Gib ' + m('D') + ' und ' + m('W') + ' für ' + m('f(x)=(x-1)^2+2') + ' und ' + m('D') + ' für ' + m('g(x)=\\frac{3}{x+4}') + ' an.', loesung: m('D_f=' + R) + ', ' + m(Wmenge('\\geq ', 2).replace('W=', 'W_f=')) + ', ' + m('D_g=' + ohne(-4)) + '.' },
    arten: [
      function (st) {                          /* Definitionslücke */
        var v = ganz(0, 2), a = ohneNull(-6, 6), r, nenner;
        if (v === 2) { var b = aus([2, 3, -2]), q; do { q = ohneNull(-7, 7); } while (ggt(b, q) !== 1); r = Br(q, b); nenner = poly([b, -q]); }
        else { r = Br(ohneNull(-6, 6), 1); nenner = poly([1, -r.n]); if (v === 1) nenner = klammer(nenner) + '^2'; }
        var rt = brTex(r), cands = [ohne(rt), ohne(brTex(Br(-r.n, r.d))), R, ohne(String(a))], opt = [], seen = {};
        cands.forEach(function (t, i) { if (!seen[t]) { seen[t] = 1; opt.push({ tex: 'D=' + t, ok: i === 0 }); } });
        return aufgabe(st, { text: 'Bestimme den Definitionsbereich von ' + m('f') + '.', gegeben: 'f(x)=\\frac{' + a + '}{' + nenner + '}',
          schritte: [S('Problemstelle klären', 'Was darf beim Einsetzen nicht passieren?', wahl({ optionen: [{ html: 'Der Nenner darf nicht 0 werden.' }, { html: 'Der Zähler darf nicht 0 werden.' }, { html: 'x darf nicht negativ sein.' }] }))],
          ziel: [zahl({ titel: 'Nenner gleich 0 setzen', frage: 'Für welches ' + m('x') + ' wird der Nenner 0?', praefix: 'x=', loesung: rt }),
                 mitTitel(wahl({ optionen: opt }), 'Definitionsbereich angeben', 'Welcher Definitionsbereich ist richtig?')],
          tipps: ['Durch 0 darf man nicht teilen. Setze den Nenner gleich 0: ' + m(nenner + '=0') + '.', 'Alle anderen Zahlen darf man einsetzen. Schreibe ' + m(R + '\\setminus\\{\\dots\\}') + '.'],
          weg: [nenner + '=0\\;\\Rightarrow\\; x=' + rt, 'D=' + ohne(rt)] });
      },
      function (st) {                          /* Wertebereich einer Parabel */
        var a = aus([1, -1, 2, -2, 3, Br(1, 2), Br(-1, 2)]), d, e;
        do { d = ganz(-6, 6); e = ohneNull(-6, 6); } while (d === e);
        var oben = wert(a) > 0, sT = faktor(a) + (d === 0 ? 'x' : linf(d)) + '^2' + vz(e);
        var opt = [{ tex: Wmenge('\\geq ', e), ok: oben }, { tex: Wmenge('\\leq ', e), ok: !oben }, { tex: Wmenge('\\geq ', d), ok: false }, { tex: Wmenge('\\leq ', d), ok: false }];
        return aufgabe(st, { text: 'Bestimme den Wertebereich von ' + m('f') + '.', gegeben: 'f(x)=' + sT,
          schritte: [S('Öffnung bestimmen', 'Der Faktor vor der Klammer ist ' + m(brTex(alsBr(a))) + '. Wie ist die Parabel geöffnet?', wahl({ festeReihenfolge: true, optionen: [{ html: 'nach oben geöffnet', ok: oben }, { html: 'nach unten geöffnet', ok: !oben }] }))],
          ziel: [ganzzahl({ titel: 'Höhe des Scheitelpunkts ablesen', frage: 'Welche y-Koordinate hat der Scheitelpunkt?', praefix: 'y_S=', loesung: String(e) }),
                 mitTitel(wahl({ optionen: opt }), 'Wertebereich angeben', 'Welche Funktionswerte kommen vor?')],
          tipps: ['Der Scheitelpunkt ist ' + m('S(' + d + '\\,|\\,' + e + ')') + '. Er ist der ' + (oben ? 'tiefste' : 'höchste') + ' Punkt der Parabel.', oben ? 'Alle Werte ab ' + m(String(e)) + ' aufwärts kommen vor.' : 'Alle Werte bis ' + m(String(e)) + ' abwärts kommen vor.'],
          weg: [{ text: 'Der Scheitelpunkt S(' + dezText(d) + ' | ' + dezText(e) + ') ist der ' + (oben ? 'tiefste' : 'höchste') + ' Punkt.' }, oben ? Wmenge('\\geq ', e) : Wmenge('\\leq ', e)] });
      },
      function (st) {                          /* D und W von Potenzfunktionen */
        var n = aus([2, 3, 4, 5, -1, -2, -3]), a = aus([1, 1, -1, 2, -2]), fragD = muenze(0.4), pos = a > 0, opt, richtig;
        var Dopt = ['D=' + R, 'D=' + ohne(0), 'D=\\{x\\in' + R + '\\mid x>0\\}'];
        if (fragD) { richtig = n > 0 ? 0 : 1; opt = Dopt.map(function (t, i) { return { tex: t, ok: i === richtig }; }); }
        else {
          var W = n > 0 ? (n % 2 ? 'W=' + R : Wmenge(pos ? '\\geq ' : '\\leq ', 0)) : (n % 2 ? 'W=' + ohne(0) : Wmenge(pos ? '>' : '<', 0));
          var alle = ['W=' + R, 'W=' + ohne(0), Wmenge(pos ? '\\geq ' : '\\leq ', 0), Wmenge(pos ? '>' : '<', 0)];
          opt = alle.map(function (t) { return { tex: t, ok: t === W }; });
        }
        var fx = 'f(x)=' + (a === 1 ? '' : a === -1 ? '-' : a) + xn(n);
        return aufgabe(st, { text: 'Gib den ' + (fragD ? 'Definitionsbereich' : 'Wertebereich') + ' der Funktion an.', gegeben: fx,
          schritte: [S('Exponent einordnen', 'Was gilt für den Exponenten ' + m(String(n)) + '?', klassenWahl(n))],
          ziel: mitTitel(wahl({ optionen: opt }), fragD ? 'Definitionsbereich angeben' : 'Wertebereich angeben', fragD ? 'Welche Zahlen darf man für ' + m('x') + ' einsetzen?' : 'Welche Funktionswerte kommen vor?'),
          tipps: [n < 0 ? 'Negativer Exponent: ' + m('x^{' + n + '}=\\frac{1}{x^{' + (-n) + '}}') + '. Die 0 darf man nicht einsetzen, und der Funktionswert 0 kommt nie vor.' : 'Positiver Exponent: Man darf jede Zahl einsetzen.', n % 2 ? 'Ungerader Exponent: Es kommen positive und negative Funktionswerte vor.' : 'Gerader Exponent: Die Potenz ist nie negativ. Das Vorzeichen von ' + m(String(a)) + ' entscheidet über das Vorzeichen der Funktionswerte.'],
          weg: [opt.filter(function (o) { return o.ok; })[0].tex] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
