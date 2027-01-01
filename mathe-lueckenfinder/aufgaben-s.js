/* Aufgaben – Q2 (und Grundlagen), Bereich „Stochastik“: S1 bis S10
   Wahrscheinlichkeiten werden als gekürzter Bruch oder gerundete Dezimalzahl eingegeben. */
(function (A) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, ohneNull = H.ohneNull, muenze = H.muenze, mische = H.mische,
      dez = H.dez, dezText = H.dezText, kl = H.kl, vz = H.vz, m = H.m, runde = H.runde, Br = H.Br, brTex = H.brTex,
      term = H.term, zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, gerundet = H.gerundet, Grafik = H.Grafik;
  function mitTitel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }
  function wert(o) { o.loesung = Array.isArray(o.loesung) ? o.loesung : dez(o.loesung, 6); o.bausteine = o.bausteine || []; o.form = o.form || ['ausgerechnet']; return zahl(o); }
  function bruch(o) { o.loesung = brTex(o.loesung); return zahl(o); }
  function rund(o, st) { st = st || 4; o.loesung = dez(o.loesung, st); o.toleranz = o.toleranz || 0.6 * Math.pow(10, -st); o.bausteine = o.bausteine || ['bruch']; return gerundet(o); }
  function stellen(st) { return st === 1 ? 'eine Nachkommastelle' : st === 2 ? 'zwei Nachkommastellen' : st === 3 ? 'drei Nachkommastellen' : 'vier Nachkommastellen'; }
  function jaNein(ja, jaText, neinText) { return wahl({ festeReihenfolge: true, optionen: [{ html: jaText, ok: ja }, { html: neinText, ok: !ja }] }); }
  function bw(b) { return b.n / b.d; }
  function bmal(a, b) { return Br(a.n * b.n, a.d * b.d); }
  function bplus(a, b) { return Br(a.n * b.d + b.n * a.d, a.d * b.d); }
  function bc(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function pmf(n, p, k) { return bc(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); }
  function cdf(n, p, k) { var s = 0; for (var i = 0; i <= k; i++) s += pmf(n, p, i); return s; }
  function liste(z) { return z.map(function (x) { return dez(x); }).join(';\\ '); }

  /* ================= S1 Kenngrößen von Stichproben ================= */
  A.thema('S1', {
    kurz: 'Das <b>arithmetische Mittel</b> ist ' + m('\\overline{x}=\\frac{x_1+x_2+\\ldots+x_n}{n}') + '. Der <b>Median</b> ist der mittlere Wert der <b>sortierten</b> Liste (bei gerader Anzahl der Mittelwert der beiden mittleren). Die <b>Spannweite</b> ist größter minus kleinster Wert. Die <b>Standardabweichung</b> ' + m('s=\\sqrt{\\frac{1}{n}\\sum\\left(x_i-\\overline{x}\\right)^2}') + ' misst die Streuung um das Mittel.',
    beispiel: { aufgabe: 'Daten: 2; 4; 4; 5; 10.', loesung: 'Mittel ' + m('\\frac{25}{5}=5') + ', Median 4, Spannweite 8.' },
    arten: [
      function (st) {                          /* Mittelwert */
        var n = aus([5, 6, 8]), z = [], i; for (i = 0; i < n; i++) z.push(ganz(1, 15));
        var sum = z.reduce(function (s, x) { return s + x; }, 0), mw = sum / n;
        return aufgabe(st, { text: 'Bei einem Test erreichen ' + n + ' Personen diese Punktzahlen. Berechne das arithmetische Mittel.', gegeben: liste(z),
          schritte: [S('Summe', 'Addiere alle Werte.', wert({ praefix: '', loesung: sum }))],
          ziel: rund({ titel: 'Mittelwert berechnen', frage: 'Teile durch die Anzahl. Runde, wenn nötig, auf ' + stellen(2) + '.', praefix: '\\overline{x}\\approx', loesung: mw }, 2),
          tipps: ['Es sind ' + n + ' Werte.', m('\\overline{x}=\\frac{' + sum + '}{' + n + '}') + '.'],
          weg: ['\\overline{x}=\\frac{' + sum + '}{' + n + '}=' + dez(mw, 3)] });
      },
      function (st) {                          /* Median und Spannweite */
        var n = aus([5, 6, 7, 8]), z = [], i; for (i = 0; i < n; i++) z.push(ganz(1, 20));
        var s = z.slice().sort(function (a, b) { return a - b; }), med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        return aufgabe(st, { text: 'Bestimme Median und Spannweite der Daten.', gegeben: liste(z),
          schritte: [S('Kleinster Wert', 'Sortiere die Daten. Welcher Wert ist der kleinste?', wert({ praefix: 'x_{\\min}=', loesung: s[0] }))],
          ziel: [wert({ titel: 'Median', frage: 'Bestimme den mittleren Wert der sortierten Liste.', praefix: '\\tilde{x}=', loesung: med }),
                 wert({ titel: 'Spannweite', frage: 'Berechne größter minus kleinster Wert.', praefix: 'R=', loesung: s[n - 1] - s[0] })],
          tipps: ['Sortiert: ' + m(liste(s)) + '.', n % 2 ? 'Bei ' + n + ' Werten ist der ' + ((n + 1) / 2) + '. Wert der Median.' : 'Bei ' + n + ' Werten ist der Median der Mittelwert aus dem ' + (n / 2) + '. und ' + (n / 2 + 1) + '. Wert.'],
          weg: [liste(s), '\\tilde{x}=' + dez(med), 'R=' + s[n - 1] + '-' + s[0] + '=' + (s[n - 1] - s[0])] });
      },
      function (st) {                          /* Standardabweichung */
        var mw = ganz(3, 8), d = aus([[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-4, -2, 0, 2, 4], [-2, -2, 0, 1, 3], [-3, 0, 0, 1, 2]]), z = mische(d.map(function (x) { return mw + x; }));
        var q = d.reduce(function (s, x) { return s + x * x; }, 0), sd = Math.sqrt(q / 5);
        return aufgabe(st, { text: 'Berechne die Standardabweichung der Daten. Runde auf ' + stellen(2) + '.', gegeben: liste(z),
          schritte: [S('Mittelwert', 'Berechne ' + m('\\overline{x}') + '.', wert({ praefix: '\\overline{x}=', loesung: mw })),
                     S('Quadrate der Abweichungen', 'Berechne ' + m('\\sum\\left(x_i-\\overline{x}\\right)^2') + '.', wert({ praefix: '\\sum\\left(x_i-\\overline{x}\\right)^2=', loesung: q }))],
          ziel: rund({ titel: 'Standardabweichung', frage: 'Teile durch ' + m('n=5') + ' und ziehe die Wurzel.', praefix: 's\\approx', loesung: sd, bausteine: ['wurzel', 'bruch'] }, 2),
          tipps: ['Abweichungen vom Mittel: ' + m(liste(z.map(function (x) { return x - mw; }))) + '.', m('s=\\sqrt{\\frac{' + q + '}{5}}') + '.'],
          weg: ['\\overline{x}=' + mw, '\\sum\\left(x_i-\\overline{x}\\right)^2=' + q, 's=\\sqrt{\\frac{' + q + '}{5}}\\approx ' + dez(sd, 2)] });
      }
    ]
  });

  /* ================= S2 Ereignisse und Gegenereignis ================= */
  A.thema('S2', {
    kurz: 'Bei einem <b>Laplace-Experiment</b> sind alle Ergebnisse gleich wahrscheinlich: ' + m('P(E)=\\frac{\\text{Anzahl günstige}}{\\text{Anzahl mögliche}}') + '. Das <b>Gegenereignis</b> ' + m('\\overline{E}') + ' tritt genau dann ein, wenn ' + m('E') + ' nicht eintritt: ' + m('P(\\overline{E})=1-P(E)') + '. Das hilft besonders bei „mindestens einmal“. Ereignisse kannst du verknüpfen: ' + m('A\\cap B') + ' („A und B“), ' + m('A\\cup B') + ' („A oder B“, mindestens eines) und ' + m('A\\setminus B') + ' („A, aber nicht B“). Es gilt ' + m('P(A\\cup B)=P(A)+P(B)-P(A\\cap B)') + '.',
    beispiel: { aufgabe: 'Wie wahrscheinlich ist bei drei Würfen mindestens eine Sechs?', loesung: m('1-\\left(\\frac{5}{6}\\right)^3\\approx 0{,}4213') + '.' },
    arten: [
      function (st) {                          /* Gegenereignis an der Urne */
        var r = ganz(2, 8), b = ganz(1, 7), g = ganz(1, 6), N = r + b + g, F = aus([['rot', r], ['blau', b], ['grün', g]]);
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote, ' + b + ' blaue und ' + g + ' grüne Kugeln. Eine Kugel wird gezogen. Wie wahrscheinlich ist es, dass sie <b>nicht</b> ' + F[0] + ' ist?',
          schritte: [S('Wahrscheinlichkeit des Ereignisses', 'Wie wahrscheinlich ist „' + F[0] + '“?', bruch({ praefix: 'P(\\text{' + F[0] + '})=', loesung: Br(F[1], N) }))],
          ziel: bruch({ titel: 'Gegenereignis', frage: 'Nutze ' + m('P(\\overline{E})=1-P(E)') + '. Gib einen gekürzten Bruch an.', praefix: 'P(\\text{nicht ' + F[0] + '})=', loesung: Br(N - F[1], N) }),
          tipps: ['Insgesamt sind ' + N + ' Kugeln in der Urne.', m('1-\\frac{' + F[1] + '}{' + N + '}') + '.'],
          weg: ['P(\\text{' + F[0] + '})=' + brTex(Br(F[1], N)), 'P(\\text{nicht ' + F[0] + '})=1-' + brTex(Br(F[1], N)) + '=' + brTex(Br(N - F[1], N))] });
      },
      function (st) {                          /* mindestens einmal */
        var art = aus([{ obj: 'einen Würfel', verb: 'wirfst', min: 'mindestens eine Sechs', kein: 'keine Sechs', p: Br(1, 6) }, { obj: 'eine Münze', verb: 'wirfst', min: 'mindestens einmal Kopf', kein: 'kein einziges Mal Kopf', p: Br(1, 2) },
                       { obj: 'ein Los aus einer Lostrommel mit 20 % Gewinnen (mit Zurücklegen)', verb: 'ziehst', min: 'mindestens ein Gewinn', kein: 'kein Gewinn', p: Br(1, 5) }]), n = aus([3, 4, 5, 6]);
        var nb = Br(art.p.d - art.p.n, art.p.d), keins = Math.pow(bw(nb), n);
        return aufgabe(st, { text: 'Du ' + art.verb + ' ' + n + '-mal ' + art.obj + '. Wie wahrscheinlich ist ' + art.min + '? Runde auf ' + stellen(4) + '.',
          schritte: [S('Gegenereignis', 'Wie wahrscheinlich ist das Gegenereignis „' + art.kein + '“?', rund({ praefix: 'P(\\overline{E})=', loesung: keins }))],
          ziel: rund({ titel: 'Mindestens einmal', frage: 'Rechne ' + m('1-P(\\overline{E})') + '.', praefix: 'P(E)\\approx', loesung: 1 - keins }),
          tipps: ['„Mindestens einmal“ ist das Gegenereignis von „kein Mal“.', 'Kein Mal: ' + m('\\left(' + brTex(nb) + '\\right)^{' + n + '}') + '.'],
          weg: ['P(\\overline{E})=\\left(' + brTex(nb) + '\\right)^{' + n + '}\\approx ' + dez(keins, 4), 'P(E)\\approx ' + dez(1 - keins, 4)] });
      },
      function (st) {                          /* Augensumme zweier Würfel */
        var s = ganz(3, 11), anz = 6 - Math.abs(s - 7);
        return aufgabe(st, { text: 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist die Augensumme ' + s + '?',
          schritte: [S('Günstige Ergebnisse zählen', 'Wie viele der 36 Paare haben die Summe ' + s + '?', wert({ praefix: '', loesung: anz }))],
          ziel: bruch({ titel: 'Wahrscheinlichkeit', frage: 'Gib einen gekürzten Bruch an.', praefix: 'P=', loesung: Br(anz, 36) }),
          tipps: ['Schreibe die Paare auf, zum Beispiel ' + m('(1|' + Math.min(6, s - 1) + ')') + ', …', 'Es gibt ' + anz + ' günstige von 36 möglichen Ergebnissen.'],
          weg: ['\\text{' + anz + ' günstige Paare}', 'P=\\frac{' + anz + '}{36}' + (Br(anz, 36).d === 36 ? '' : '=' + brTex(Br(anz, 36)))] });
      },
      function (st) {                          /* Ereignisse verknüpfen: Schnitt, Vereinigung, Differenz */
        var n = aus([10, 12, 20]), k = ganz(3, n - 4), teil = aus([2, 3]);
        var A1 = [], B1 = [], erg = [], op = aus(['cap', 'cup', 'ohne']);
        for (var z = 1; z <= n; z++) { var a = z % teil === 0, b = z > k; if (a) A1.push(z); if (b) B1.push(z); if (op === 'cap' ? a && b : op === 'cup' ? a || b : a && !b) erg.push(z); }
        var Atxt = teil === 2 ? 'gerade Zahl' : 'durch 3 teilbare Zahl', Btxt = 'Zahl größer als ' + k;
        var zeichen = op === 'cap' ? 'A\\cap B' : op === 'cup' ? 'A\\cup B' : 'A\\setminus B';
        var wort = op === 'cap' ? '„A <b>und</b> B“: beide Bedingungen gelten' : op === 'cup' ? '„A <b>oder</b> B“: mindestens eine Bedingung gilt' : '„A, aber <b>nicht</b> B“';
        var schnitt = A1.filter(function (x) { return x > k; }).length;
        return aufgabe(st, { text: 'Ein Glücksrad hat ' + n + ' gleich große Felder mit den Zahlen 1 bis ' + n + '. Es ist ' + m('A') + ': „' + Atxt + '“ und ' + m('B') + ': „' + Btxt + '“. Bestimme ' + m('P(' + zeichen + ')') + '.',
          schritte: [S('Ereignis beschreiben', 'Wie viele Zahlen gehören zu ' + m(zeichen) + ' (' + wort + ')?', wert({ praefix: '', loesung: erg.length }))],
          ziel: bruch({ titel: 'Wahrscheinlichkeit', frage: 'Gib ' + m('P(' + zeichen + ')') + ' als gekürzten Bruch an.', praefix: 'P(' + zeichen + ')=', loesung: Br(erg.length, n) }),
          tipps: [m('A=\\{' + A1.join(';') + '\\}') + ', ' + m('B=\\{' + B1.join(';') + '\\}') + '.', op === 'cup' ? 'Additionssatz: ' + m('P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=\\frac{' + A1.length + '+' + B1.length + '-' + schnitt + '}{' + n + '}') + '.' : op === 'cap' ? 'Nimm nur die Zahlen, die in beiden Mengen stehen.' : 'Nimm die Zahlen aus A und streiche alle, die auch in B stehen.'],
          weg: [zeichen + '=\\{' + erg.join(';') + '\\}', 'P(' + zeichen + ')=\\frac{' + erg.length + '}{' + n + '}' + (Br(erg.length, n).d === n ? '' : '=' + brTex(Br(erg.length, n)))] });
      }
    ]
  });

  /* ================= S3 Baumdiagramme und Pfadregeln ================= */
  A.thema('S3', {
    kurz: 'Ein mehrstufiges Experiment zeichnest du als <b>Baumdiagramm</b>. <b>Pfadmultiplikationsregel</b>: Die Wahrscheinlichkeit eines Pfades ist das Produkt der Wahrscheinlichkeiten entlang des Pfades. <b>Pfadadditionsregel</b>: Gehören mehrere Pfade zu einem Ereignis, addierst du ihre Wahrscheinlichkeiten. <b>Ohne Zurücklegen</b> ändern sich die Wahrscheinlichkeiten auf der zweiten Stufe.',
    beispiel: { aufgabe: '3 rote, 2 blaue Kugeln, zweimal ohne Zurücklegen. P(zwei rote)?', loesung: m('\\frac{3}{5}\\cdot\\frac{2}{4}=\\frac{3}{10}') + '.' },
    arten: [
      function (st) {                          /* mit Zurücklegen, genau eine rote */
        var r = ganz(2, 6), b = ganz(2, 6), N = r + b, p1 = Br(r * b, N * N);
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Du ziehst zweimal <b>mit</b> Zurücklegen. Wie wahrscheinlich ist <b>genau eine</b> rote Kugel?',
          schritte: [S('Pfad rot–blau', 'Berechne die Wahrscheinlichkeit des Pfades „rot, dann blau“.', bruch({ praefix: 'P(rb)=', loesung: p1 })),
                     S('Pfad blau–rot', 'Berechne die Wahrscheinlichkeit des Pfades „blau, dann rot“.', bruch({ praefix: 'P(br)=', loesung: p1 }))],
          ziel: bruch({ titel: 'Pfade addieren', frage: 'Addiere die Pfade. Gib einen gekürzten Bruch an.', praefix: 'P=', loesung: Br(2 * r * b, N * N) }),
          tipps: ['Mit Zurücklegen: In jeder Stufe ist ' + m('P(\\text{rot})=\\frac{' + r + '}{' + N + '}') + '.', 'Zwei Pfade gehören zu „genau eine rote“.'],
          weg: ['P(rb)=\\frac{' + r + '}{' + N + '}\\cdot\\frac{' + b + '}{' + N + '}=' + brTex(p1), 'P=2\\cdot ' + brTex(p1) + '=' + brTex(Br(2 * r * b, N * N))] });
      },
      function (st) {                          /* ohne Zurücklegen, zwei gleiche */
        var r = ganz(3, 7), b = ganz(2, 6), N = r + b;
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Du ziehst zweimal <b>ohne</b> Zurücklegen. Wie wahrscheinlich sind <b>zwei rote</b> Kugeln?',
          schritte: [S('Erste Stufe', 'Wie wahrscheinlich ist „rot“ beim ersten Zug?', bruch({ praefix: 'P(r_1)=', loesung: Br(r, N) })),
                     S('Zweite Stufe', 'Wie wahrscheinlich ist „rot“ beim zweiten Zug, wenn schon eine rote fehlt?', bruch({ praefix: 'P(r_2)=', loesung: Br(r - 1, N - 1) }))],
          ziel: bruch({ titel: 'Pfad multiplizieren', frage: 'Multipliziere. Gib einen gekürzten Bruch an.', praefix: 'P(rr)=', loesung: Br(r * (r - 1), N * (N - 1)) }),
          tipps: ['Nach dem ersten Zug sind nur noch ' + (N - 1) + ' Kugeln da, davon ' + (r - 1) + ' rote.', m('\\frac{' + r + '}{' + N + '}\\cdot\\frac{' + (r - 1) + '}{' + (N - 1) + '}') + '.'],
          weg: ['P(rr)=\\frac{' + r + '}{' + N + '}\\cdot\\frac{' + (r - 1) + '}{' + (N - 1) + '}=' + brTex(Br(r * (r - 1), N * (N - 1)))] });
      },
      function (st) {                          /* ohne Zurücklegen, verschiedene Farben */
        var r = ganz(2, 6), b = ganz(2, 6), N = r + b, p = Br(r * b, N * (N - 1));
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Du ziehst zweimal <b>ohne</b> Zurücklegen. Wie wahrscheinlich sind die beiden Kugeln <b>verschiedenfarbig</b>?',
          schritte: [S('Pfad rot–blau', 'Berechne ' + m('P(rb)') + '.', bruch({ praefix: 'P(rb)=', loesung: p })),
                     S('Pfad blau–rot', 'Berechne ' + m('P(br)') + '.', bruch({ praefix: 'P(br)=', loesung: p }))],
          ziel: bruch({ titel: 'Pfade addieren', frage: 'Addiere. Gib einen gekürzten Bruch an.', praefix: 'P=', loesung: Br(2 * r * b, N * (N - 1)) }),
          tipps: [m('P(rb)=\\frac{' + r + '}{' + N + '}\\cdot\\frac{' + b + '}{' + (N - 1) + '}') + '.', 'Beide Pfade haben dieselbe Wahrscheinlichkeit.'],
          weg: ['P(rb)=\\frac{' + r + '}{' + N + '}\\cdot\\frac{' + b + '}{' + (N - 1) + '}=' + brTex(p), 'P=2\\cdot ' + brTex(p) + '=' + brTex(Br(2 * r * b, N * (N - 1)))] });
      }
    ]
  });

  /* ================= S4 Vierfeldertafel und bedingte Wahrscheinlichkeit ================= */
  A.thema('S4', {
    kurz: 'Die <b>bedingte Wahrscheinlichkeit</b> ' + m('P_B(A)=\\frac{P(A\\cap B)}{P(B)}') + ' ist die Wahrscheinlichkeit von ' + m('A') + ', wenn man schon weiß, dass ' + m('B') + ' eingetreten ist. Eine <b>Vierfeldertafel</b> ordnet die Anteile von ' + m('A,\\ \\overline{A}') + ' und ' + m('B,\\ \\overline{B}') + ' übersichtlich an. Mit einem umgekehrten Baumdiagramm berechnest du Wahrscheinlichkeiten „rückwärts“ (zum Beispiel bei medizinischen Tests).',
    beispiel: { aufgabe: 'Von 200 Schülern sind 80 im Chor, davon 50 Mädchen. Wie wahrscheinlich ist ein Chormitglied ein Mädchen?', loesung: m('P_C(M)=\\frac{50}{80}=\\frac{5}{8}') + '.' },
    arten: [
      function (st) {                          /* Vierfeldertafel mit Anzahlen */
        var ab = ganz(10, 60), anb = ganz(10, 60), nab = ganz(10, 60), nanb = ganz(10, 60), B = ab + nab, N = ab + anb + nab + nanb;
        var tab = H.tafel([['', ['Sport'], ['kein Sport'], ['gesamt']], [['Brille'], ab, anb, ab + anb], [['keine Brille'], nab, '?', ''], [['gesamt'], '', '', N]]);
        return aufgabe(st, { text: 'Die Tafel zeigt eine Befragung. Eine Person, die Sport treibt, wird zufällig ausgewählt. Wie wahrscheinlich trägt sie eine Brille?', bild: tab,
          schritte: [S('Spaltensumme', 'Wie viele Personen treiben Sport?', wert({ praefix: '', loesung: B }))],
          ziel: bruch({ titel: 'Bedingte Wahrscheinlichkeit', frage: 'Berechne ' + m('P_{\\text{Sport}}(\\text{Brille})') + ' als gekürzten Bruch.', praefix: 'P_{\\text{Sport}}(\\text{Brille})=', loesung: Br(ab, B) }),
          tipps: ['Die Bedingung „Sport“ ist schon bekannt: Es zählen nur die ' + B + ' Sportler.', m('\\frac{' + ab + '}{' + B + '}') + ' kürzen.'],
          weg: [ab + '+' + nab + '=' + B, 'P_{\\text{Sport}}(\\text{Brille})=\\frac{' + ab + '}{' + B + '}' + (Br(ab, B).d === B ? '' : '=' + brTex(Br(ab, B)))] });
      },
      function (st) {                          /* medizinischer Test */
        var p = aus([0.01, 0.02, 0.05, 0.1]), se = aus([0.9, 0.95, 0.98, 0.99]), fp = aus([0.02, 0.05, 0.1]);
        var kp = p * se, pos = kp + (1 - p) * fp, erg = kp / pos;
        return aufgabe(st, { text: dezText(p * 100) + ' % der Bevölkerung haben eine bestimmte Krankheit. Ein Test erkennt Kranke mit ' + dezText(se * 100) + ' % Wahrscheinlichkeit als positiv. Gesunde werden mit ' + dezText(fp * 100) + ' % Wahrscheinlichkeit fälschlich positiv getestet. Wie wahrscheinlich ist jemand mit positivem Test wirklich krank? Runde auf ' + stellen(3) + '.',
          schritte: [S('Krank und positiv', 'Berechne ' + m('P(K\\cap +)') + '.', wert({ praefix: 'P(K\\cap +)=', loesung: runde(kp, 6) })),
                     S('Positiv insgesamt', 'Berechne ' + m('P(+)') + ' mit beiden Pfaden.', wert({ praefix: 'P(+)=', loesung: runde(pos, 6) }))],
          ziel: rund({ titel: 'Bedingte Wahrscheinlichkeit', frage: 'Berechne ' + m('P_{+}(K)=\\frac{P(K\\cap +)}{P(+)}') + '.', praefix: 'P_{+}(K)\\approx', loesung: erg }, 3),
          tipps: [m('P(K\\cap +)=' + dez(p) + '\\cdot ' + dez(se)) + '.', m('P(+)=' + dez(p) + '\\cdot ' + dez(se) + '+' + dez(1 - p) + '\\cdot ' + dez(fp)) + '.'],
          weg: ['P(K\\cap +)=' + dez(kp, 6), 'P(+)=' + dez(kp, 6) + '+' + dez((1 - p) * fp, 6) + '=' + dez(pos, 6), 'P_{+}(K)=\\frac{' + dez(kp, 6) + '}{' + dez(pos, 6) + '}\\approx ' + dez(erg, 3)] });
      },
      function (st) {                          /* Aussagen richtig zuordnen */
        var a = aus([20, 30, 40, 60]), b = aus([10, 15, 25, 35]);
        var A1 = { M: ['Mädchen', 'spielen Fußball', 'spielt Fußball', 'ein Mädchen'], T: ['Tablet-Besitzer', 'lesen gern Bücher', 'liest gern Bücher', 'Tablet-Besitzer'] }[aus(['M', 'T'])];
        return aufgabe(st, { text: 'Es geht um Personen einer Schule. ' + m('A') + ': „ist ' + A1[3] + '“, ' + m('B') + ': „' + A1[2] + '“. Ordne die Aussagen zu.',
          schritte: [S('Erste Aussage', '„' + a + ' % der ' + A1[0] + ' ' + A1[1] + '.“ Welche Wahrscheinlichkeit ist das?', wahl({ optionen: [{ tex: 'P_A(B)=' + dez(a / 100) }, { tex: 'P_B(A)=' + dez(a / 100) }, { tex: 'P(A\\cap B)=' + dez(a / 100) }] }))],
          ziel: mitTitel(wahl({ optionen: [{ tex: 'P(A\\cap B)=' + dez(b / 100) }, { tex: 'P_A(B)=' + dez(b / 100) }, { tex: 'P_B(A)=' + dez(b / 100) }] }), 'Zweite Aussage',
            '„' + b + ' % aller Personen sind ' + A1[0] + ' und ' + A1[1] + '.“ Welche Wahrscheinlichkeit ist das?'),
          tipps: ['„… % der ' + A1[0] + ' …“ heißt: Man betrachtet nur ' + A1[0] + '. Das ist eine Bedingung.', '„… % aller …“ bezieht sich auf alle: Das ist eine Schnittwahrscheinlichkeit.'],
          weg: ['P_A(B)=' + dez(a / 100), 'P(A\\cap B)=' + dez(b / 100)] });
      }
    ]
  });

  /* ================= S5 Stochastische Unabhängigkeit ================= */
  A.thema('S5', {
    kurz: 'Zwei Ereignisse heißen <b>stochastisch unabhängig</b>, wenn ' + m('P(A\\cap B)=P(A)\\cdot P(B)') + ' gilt. Dann ist ' + m('P_B(A)=P(A)') + ': Das Wissen über ' + m('B') + ' ändert nichts an der Wahrscheinlichkeit von ' + m('A') + '.',
    beispiel: { aufgabe: m('P(A)=0{,}5,\\ P(B)=0{,}4,\\ P(A\\cap B)=0{,}2') + '. Unabhängig?', loesung: m('0{,}5\\cdot 0{,}4=0{,}2') + ', also ja.' },
    arten: [
      function (st) {                          /* Unabhängigkeit prüfen */
        var pa = aus([0.2, 0.3, 0.4, 0.5, 0.6]), pb = aus([0.1, 0.2, 0.5, 0.7, 0.8]), un = muenze(), prod = runde(pa * pb, 4), pab = un ? prod : runde(prod + aus([-0.04, -0.02, 0.02, 0.05]), 4);
        return aufgabe(st, { text: 'Prüfe, ob ' + m('A') + ' und ' + m('B') + ' stochastisch unabhängig sind.', gegeben: 'P(A)=' + dez(pa) + ',\\quad P(B)=' + dez(pb) + ',\\quad P(A\\cap B)=' + dez(pab, 4),
          schritte: [S('Produkt', 'Berechne ' + m('P(A)\\cdot P(B)') + '.', wert({ praefix: dez(pa) + '\\cdot ' + dez(pb) + '=', loesung: prod }))],
          ziel: mitTitel(jaNein(un, 'Ja, sie sind unabhängig.', 'Nein, sie sind abhängig.'), 'Vergleichen', 'Vergleiche mit ' + m('P(A\\cap B)') + '. Sind ' + m('A') + ' und ' + m('B') + ' unabhängig?'),
          tipps: ['Unabhängig heißt: ' + m('P(A\\cap B)=P(A)\\cdot P(B)') + '.', 'Vergleiche ' + m(dez(prod, 4)) + ' mit ' + m(dez(pab, 4)) + '.'],
          weg: [dez(pa) + '\\cdot ' + dez(pb) + '=' + dez(prod, 4) + (un ? '=' : '\\neq ') + dez(pab, 4)] });
      },
      function (st) {                          /* Tafel bei Unabhängigkeit */
        var pa = aus([0.2, 0.3, 0.4, 0.6]), pb = aus([0.1, 0.25, 0.5, 0.7]);
        return aufgabe(st, { text: m('A') + ' und ' + m('B') + ' sind unabhängig mit ' + m('P(A)=' + dez(pa)) + ' und ' + m('P(B)=' + dez(pb)) + '. Berechne die Felder der Vierfeldertafel.',
          schritte: [S('A und B', 'Berechne ' + m('P(A\\cap B)') + '.', wert({ praefix: 'P(A\\cap B)=', loesung: runde(pa * pb, 4) })),
                     S('A und nicht B', 'Berechne ' + m('P(A\\cap\\overline{B})') + '.', wert({ praefix: 'P(A\\cap\\overline{B})=', loesung: runde(pa * (1 - pb), 4) }))],
          ziel: wert({ titel: 'Weder A noch B', frage: 'Berechne ' + m('P(\\overline{A}\\cap\\overline{B})') + '.', praefix: 'P(\\overline{A}\\cap\\overline{B})=', loesung: runde((1 - pa) * (1 - pb), 4) }),
          tipps: ['Bei Unabhängigkeit multiplizierst du: ' + m('P(A\\cap B)=P(A)\\cdot P(B)') + '.', 'Auch die Gegenereignisse sind unabhängig: ' + m('P(\\overline{A}\\cap\\overline{B})=' + dez(1 - pa) + '\\cdot ' + dez(1 - pb)) + '.'],
          weg: ['P(A\\cap B)=' + dez(pa * pb, 4), 'P(A\\cap\\overline{B})=' + dez(pa) + '\\cdot ' + dez(1 - pb) + '=' + dez(pa * (1 - pb), 4), 'P(\\overline{A}\\cap\\overline{B})=' + dez(1 - pa) + '\\cdot ' + dez(1 - pb) + '=' + dez((1 - pa) * (1 - pb), 4)] });
      }
    ]
  });

  /* ================= S6 Zufallsgrößen und Erwartungswert ================= */
  function vertT(xs, ps) {
    return H.tafel([['x_i'].concat(xs.map(function (x) { return dez(x); })), ['P(X=x_i)'].concat(ps.map(function (p) { return typeof p === 'string' ? p : brTex(p); }))]);
  }
  function erw(xs, ps) { return ps.reduce(function (s, p, i) { return bplus(s, Br(p.n * xs[i], p.d)); }, Br(0, 1)); }
  A.thema('S6', {
    kurz: 'Eine <b>Zufallsgröße</b> ' + m('X') + ' ordnet jedem Ergebnis eine Zahl zu, zum Beispiel einen Gewinn. Die <b>Wahrscheinlichkeitsverteilung</b> gibt an, mit welcher Wahrscheinlichkeit welcher Wert vorkommt (Summe 1). Der <b>Erwartungswert</b> ' + m('E(X)=x_1\\cdot P(X=x_1)+\\ldots+x_n\\cdot P(X=x_n)') + ' ist der Mittelwert auf lange Sicht. Ein Spiel ist <b>fair</b>, wenn der erwartete Gewinn 0 ist.',
    beispiel: { aufgabe: 'Gewinn 5 € mit ' + m('\\frac{1}{10}') + ', sonst 0 €. Einsatz 1 €. Fair?', loesung: m('E=5\\cdot\\frac{1}{10}=0{,}5') + ' € Auszahlung, Gewinn ' + m('-0{,}5') + ' €: nicht fair.' },
    arten: [
      function (st) {                          /* erwarteter Gewinn eines Glücksrads */
        var d = aus([4, 5, 8, 10]), g1 = ganz(1, 2), g2 = ganz(1, d - g1 - 1), a1 = aus([5, 10, 4, 6]), a2 = aus([1, 2]), E = Br(a1 * g1 + a2 * g2, d);
        var einsatz = aus([1, 2, 3]), gew = bplus(E, Br(-einsatz, 1)), lage = gew.n === 0 ? 0 : gew.n > 0 ? 1 : 2;
        return aufgabe(st, { text: 'Ein Glücksrad hat ' + d + ' gleich große Felder. Auf ' + g1 + ' Feld' + (g1 > 1 ? 'ern' : '') + ' gibt es ' + a1 + ' €, auf ' + g2 + ' Feld' + (g2 > 1 ? 'ern' : '') + ' ' + a2 + ' €, sonst nichts. Ein Spiel kostet ' + einsatz + ' €. Wie groß ist der erwartete Gewinn?',
          schritte: [S('Erwartete Auszahlung', 'Berechne den Erwartungswert der Auszahlung.', wert({ praefix: 'E(\\text{Auszahlung})=', loesung: runde(bw(E), 6) }))],
          ziel: [wert({ titel: 'Erwarteter Gewinn', frage: 'Ziehe den Einsatz ab.', praefix: 'E(X)=', loesung: runde(bw(gew), 6), einheit: '€' }),
                 mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Das Spiel ist fair.', ok: lage === 0 }, { html: 'Das Spiel ist günstig für die Spielenden.', ok: lage === 1 }, { html: 'Das Spiel ist ungünstig für die Spielenden.', ok: lage === 2 }] }), 'Fairness beurteilen', 'Ist das Spiel fair?')],
          tipps: [m('E=' + a1 + '\\cdot\\frac{' + g1 + '}{' + d + '}+' + a2 + '\\cdot\\frac{' + g2 + '}{' + d + '}') + '.', 'Gewinn = Auszahlung − Einsatz. Fair heißt: ' + m('E(X)=0') + '.'],
          weg: ['E(\\text{Auszahlung})=' + a1 + '\\cdot\\frac{' + g1 + '}{' + d + '}+' + a2 + '\\cdot\\frac{' + g2 + '}{' + d + '}=' + dez(bw(E), 4), 'E(X)=' + dez(bw(E), 4) + '-' + einsatz + '=' + dez(bw(gew), 4)] });
      },
      function (st) {                          /* fehlende Wahrscheinlichkeit und Erwartungswert */
        var xs = [0, ganz(1, 3), ganz(4, 6), ganz(8, 10)], d = aus([10, 20]), p = [], rest = d, i;
        for (i = 0; i < 3; i++) { var q = ganz(1, Math.max(1, rest - (3 - i))); p.push(q); rest -= q; }
        if (rest <= 0) { p = [d / 2, d / 5, d / 10]; rest = d - p[0] - p[1] - p[2]; }
        var ps = p.map(function (x) { return Br(x, d); }), fehlt = Br(rest, d), alle = ps.concat([fehlt]), E = erw(xs, alle);
        return aufgabe(st, { text: 'Die Tabelle zeigt die Verteilung einer Zufallsgröße ' + m('X') + '. Eine Wahrscheinlichkeit fehlt.', bild: vertT(xs, ps.map(brTex).concat(['?'])),
          schritte: [S('Fehlende Wahrscheinlichkeit', 'Alle Wahrscheinlichkeiten ergeben zusammen 1. Gib den gekürzten Bruch an.', bruch({ praefix: 'P(X=' + xs[3] + ')=', loesung: fehlt }))],
          ziel: wert({ titel: 'Erwartungswert', frage: 'Berechne ' + m('E(X)') + '.', praefix: 'E(X)=', loesung: runde(bw(E), 6) }),
          tipps: [m('1-' + ps.map(brTex).join('-')) + '.', m('E(X)=' + xs.map(function (x, j) { return x + '\\cdot ' + brTex(alle[j]); }).join('+')) + '.'],
          weg: ['P(X=' + xs[3] + ')=' + brTex(fehlt), 'E(X)=' + xs.map(function (x, j) { return x + '\\cdot ' + brTex(alle[j]); }).join('+') + '=' + dez(bw(E), 4)] });
      },
      function (st) {                          /* fairer Einsatz */
        var n = aus([8, 10, 20]), aw = aus([[6, 4, 2], [9, 3, 1], [8, 4, 0], [10, 2, 1]]);
        var E = Br(aw[0] + aw[1] * 2, n);
        return aufgabe(st, { text: 'Bei einem Würfelspiel mit einem ' + n + '-seitigen Würfel gibt es für die höchste Zahl ' + aw[0] + ' €, für die beiden nächstkleineren Zahlen je ' + aw[1] + ' €, sonst nichts. Wie hoch muss der Einsatz sein, damit das Spiel fair ist?',
          schritte: [S('Höchste Zahl', 'Wie wahrscheinlich ist die höchste Zahl?', bruch({ praefix: 'P=', loesung: Br(1, n) })),
                     S('Zwei nächstkleinere Zahlen', 'Wie wahrscheinlich ist eine der beiden nächstkleineren Zahlen?', bruch({ praefix: 'P=', loesung: Br(2, n) }))],
          ziel: zahl({ titel: 'Fairer Einsatz', frage: 'Fair heißt: Einsatz = erwartete Auszahlung. Gib den Einsatz in € an.', praefix: 'e=', loesung: dez(bw(E), 4), einheit: '€', form: ['ausgerechnet'] }),
          tipps: [m('E=' + aw[0] + '\\cdot\\frac{1}{' + n + '}+' + aw[1] + '\\cdot\\frac{2}{' + n + '}') + '.', 'Fair: erwarteter Gewinn ' + m('E-e=0') + '.'],
          weg: ['E=' + aw[0] + '\\cdot\\frac{1}{' + n + '}+' + aw[1] + '\\cdot\\frac{2}{' + n + '}=' + dez(bw(E), 4), 'e=' + dez(bw(E), 4) + '\\ \\text{€}'] });
      }
    ]
  });

  /* ================= S7 Varianz und Standardabweichung ================= */
  A.thema('S7', {
    kurz: 'Die <b>Varianz</b> misst, wie stark eine Zufallsgröße um ihren Erwartungswert ' + m('\\mu') + ' streut: ' + m('V(X)=\\left(x_1-\\mu\\right)^2\\cdot P(X=x_1)+\\ldots+\\left(x_n-\\mu\\right)^2\\cdot P(X=x_n)') + '. Die <b>Standardabweichung</b> ist ' + m('\\sigma=\\sqrt{V(X)}') + '. Bei gleichem Erwartungswert ist ein Spiel mit größerem ' + m('\\sigma') + ' riskanter.',
    beispiel: { aufgabe: m('X') + ' ist 0 oder 2, je mit ' + m('\\frac{1}{2}') + '.', loesung: m('\\mu=1') + ', ' + m('V=1\\cdot\\frac{1}{2}+1\\cdot\\frac{1}{2}=1') + ', ' + m('\\sigma=1') + '.' },
    arten: [
      function (st) {                          /* Varianz und Standardabweichung */
        var mu = ganz(2, 6), d = aus([1, 2, 3]), ps = aus([[Br(1, 4), Br(1, 2), Br(1, 4)], [Br(1, 3), Br(1, 3), Br(1, 3)], [Br(1, 5), Br(3, 5), Br(1, 5)], [Br(1, 10), Br(4, 5), Br(1, 10)]]);
        var xs = [mu - d, mu, mu + d], V = Br(d * d * (ps[0].n * ps[2].d + ps[2].n * ps[0].d), ps[0].d * ps[2].d), sd = Math.sqrt(bw(V));
        return aufgabe(st, { text: 'Berechne Erwartungswert, Varianz und Standardabweichung. Runde ' + m('\\sigma') + ' auf ' + stellen(2) + '.', bild: vertT(xs, ps),
          schritte: [S('Erwartungswert', 'Berechne ' + m('\\mu=E(X)') + '.', wert({ praefix: '\\mu=', loesung: mu })),
                     S('Varianz', 'Berechne ' + m('V(X)') + '.', zahl({ praefix: 'V(X)=', loesung: brTex(V), form: ['ausgerechnet'] }))],
          ziel: rund({ titel: 'Standardabweichung', frage: 'Ziehe die Wurzel.', praefix: '\\sigma\\approx', loesung: sd, bausteine: ['wurzel', 'bruch'] }, 2),
          tipps: ['Die Abweichungen von ' + m('\\mu') + ' sind ' + m('-' + d + ',\\ 0,\\ ' + d) + '.', m('V=' + (d * d) + '\\cdot ' + brTex(ps[0]) + '+0+' + (d * d) + '\\cdot ' + brTex(ps[2])) + '.'],
          weg: ['\\mu=' + mu, 'V=' + (d * d) + '\\cdot ' + brTex(ps[0]) + '+' + (d * d) + '\\cdot ' + brTex(ps[2]) + '=' + brTex(V), '\\sigma=\\sqrt{' + brTex(V) + '}\\approx ' + dez(sd, 2)] });
      },
      function (st) {                          /* zwei Spiele vergleichen */
        var mu = ganz(1, 4), d1 = aus([1, 2]), d2 = d1 + aus([1, 2, 3]), tausch = muenze();
        var V1 = d1 * d1, V2 = d2 * d2, h = Br(1, 2);
        var A1 = tausch ? d2 : d1, B1 = tausch ? d1 : d2;
        return aufgabe(st, { text: 'Zwei Spiele haben denselben Erwartungswert. Bei Spiel A gewinnst du je mit Wahrscheinlichkeit ' + m('\\frac{1}{2}') + ' ' + dezText(mu - A1) + ' € oder ' + (mu + A1) + ' €, bei Spiel B ' + dezText(mu - B1) + ' € oder ' + (mu + B1) + ' €. (Ein negativer Gewinn ist ein Verlust.) Welches Spiel ist riskanter?',
          schritte: [S('Varianz von A', 'Berechne ' + m('V(A)') + '.', wert({ praefix: 'V(A)=', loesung: A1 * A1 })),
                     S('Varianz von B', 'Berechne ' + m('V(B)') + '.', wert({ praefix: 'V(B)=', loesung: B1 * B1 }))],
          ziel: mitTitel(wahl({ festeReihenfolge: true, optionen: [{ html: 'Spiel A, es streut stärker.', ok: A1 > B1 }, { html: 'Spiel B, es streut stärker.', ok: B1 > A1 }] }), 'Vergleichen', 'Welches Spiel ist riskanter?'),
          tipps: ['Beide Spiele haben ' + m('\\mu=' + mu) + '.', 'Abweichungen bei A: ' + m('\\pm ' + A1) + ', bei B: ' + m('\\pm ' + B1) + '.'],
          weg: ['V(A)=' + (A1 * A1) + ',\\quad V(B)=' + (B1 * B1), { text: 'Riskanter ist Spiel ' + (A1 > B1 ? 'A' : 'B') + '.' }] });
      }
    ]
  });

  /* ================= S8 Bernoulli-Ketten und Binomialverteilung ================= */
  var BERN = [
    { text: 'Ein Würfel wird {n}-mal geworfen. ' , X: 'die Anzahl der Sechsen', p: Br(1, 6), tr: 'eine Sechs' },
    { text: 'Eine Münze wird {n}-mal geworfen. ', X: 'die Anzahl von Kopf', p: Br(1, 2), tr: 'Kopf' },
    { text: 'Ein Basketballspieler trifft mit 70 % Wahrscheinlichkeit. Er wirft {n}-mal. ', X: 'die Anzahl der Treffer', p: Br(7, 10), tr: 'ein Treffer' },
    { text: 'In einer Lieferung sind 10 % der Teile defekt. Es werden {n} Teile geprüft. ', X: 'die Anzahl defekter Teile', p: Br(1, 10), tr: 'ein defektes Teil' }
  ];
  A.thema('S8', {
    kurz: 'Eine <b>Bernoulli-Kette</b> besteht aus ' + m('n') + ' unabhängigen Versuchen mit nur zwei Ausgängen (Treffer mit Wahrscheinlichkeit ' + m('p') + '). Die Anzahl ' + m('X') + ' der Treffer ist <b>binomialverteilt</b>: ' + m('P(X=k)=\\binom{n}{k}\\cdot p^k\\cdot(1-p)^{n-k}') + '. Dabei ist ' + m('\\binom{n}{k}') + ' die Anzahl der Pfade mit genau ' + m('k') + ' Treffern (Taschenrechner: nCr).' + ' Das Modell passt nur, wenn ' + m('p') + ' gleich bleibt und die Versuche unabhängig sind. Beim Ziehen ohne Zurücklegen aus einer kleinen Urne ist das nicht so.',
    lk: 'Im LK leitest du den <b>Binomialkoeffizienten</b> ' + m('\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}') + ' als Anzahl der Pfade selbst her.',
    beispiel: { aufgabe: 'Münze 4-mal: ' + m('P(X=2)') + '?', loesung: m('\\binom{4}{2}\\cdot 0{,}5^2\\cdot 0{,}5^2=6\\cdot\\frac{1}{16}=0{,}375') + '.' },
    arten: [
      function (st) {                          /* P(X = k) mit Formel */
        var n = aus([5, 6, 8, 10]), k = ganz(1, n - 2), p = aus([0.2, 0.3, 0.4, 0.6, 0.8]), b = bc(n, k), pfad = Math.pow(p, k) * Math.pow(1 - p, n - k);
        return aufgabe(st, { text: m('X') + ' ist binomialverteilt mit ' + m('n=' + n) + ' und ' + m('p=' + dez(p)) + '. Berechne ' + m('P(X=' + k + ')') + '. Runde auf ' + stellen(4) + '.',
          schritte: [S('Anzahl der Pfade', 'Berechne ' + m('\\binom{' + n + '}{' + k + '}') + '.', wert({ praefix: '\\binom{' + n + '}{' + k + '}=', loesung: b })),
                     S('Wahrscheinlichkeit eines Pfades', 'Berechne ' + m(dez(p) + '^{' + k + '}\\cdot ' + dez(1 - p) + '^{' + (n - k) + '}') + '. Runde auf sechs Nachkommastellen.', rund({ praefix: '', loesung: pfad }, 6))],
          ziel: rund({ titel: 'Wahrscheinlichkeit', frage: 'Multipliziere und runde.', praefix: 'P(X=' + k + ')\\approx', loesung: b * pfad }),
          tipps: [m('P(X=k)=\\binom{n}{k}\\cdot p^k\\cdot(1-p)^{n-k}') + '.', 'Taschenrechner fx-810DE CW: Verteilung, „Binom.Verteilung“ mit ' + m('k=' + k) + ', ' + m('n=' + n) + ', ' + m('p=' + dez(p)) + '. Nutze das als Kontrolle.'],
          weg: ['P(X=' + k + ')=' + b + '\\cdot ' + dez(p) + '^{' + k + '}\\cdot ' + dez(1 - p) + '^{' + (n - k) + '}\\approx ' + dez(b * pfad, 4)] });
      },
      function (st) {                          /* n und p erkennen, kein Treffer */
        var B = aus(BERN), n = aus([4, 5, 6, 8, 10]), p = bw(B.p), w = Math.pow(1 - p, n);
        return aufgabe(st, { text: B.text.replace('{n}', n) + m('X') + ' ist ' + B.X + '. Wie wahrscheinlich ist ' + m('X=0') + '? Runde auf ' + stellen(4) + '.',
          schritte: [S('n bestimmen', 'Wie viele Versuche gibt es?', wert({ praefix: 'n=', loesung: n })),
                     S('p bestimmen', 'Wie groß ist die Trefferwahrscheinlichkeit? (' + B.tr + ')', zahl({ praefix: 'p=', loesung: brTex(B.p), form: ['ausgerechnet'] }))],
          ziel: rund({ titel: 'Kein Treffer', frage: 'Berechne ' + m('P(X=0)=(1-p)^n') + '.', praefix: 'P(X=0)\\approx', loesung: w }),
          tipps: ['Kein Treffer heißt: Jeder der ' + n + ' Versuche ist eine Niete.', m('P(X=0)=\\left(1-' + brTex(B.p) + '\\right)^{' + n + '}') + '.'],
          weg: ['n=' + n + ',\\ p=' + brTex(B.p), 'P(X=0)=\\left(' + brTex(Br(B.p.d - B.p.n, B.p.d)) + '\\right)^{' + n + '}\\approx ' + dez(w, 4)] });
      },
      function (st) {                          /* genau ein Treffer */
        var B = aus(BERN), n = aus([3, 4, 5, 6]), p = bw(B.p), pf = p * Math.pow(1 - p, n - 1);
        return aufgabe(st, { text: B.text.replace('{n}', n) + m('X') + ' ist ' + B.X + '. Wie wahrscheinlich ist ' + m('X=1') + '? Runde auf ' + stellen(4) + '.',
          schritte: [S('Anzahl der Pfade', 'Wie viele Pfade haben genau einen Treffer?', wert({ praefix: '', loesung: n })),
                     S('Ein Pfad', 'Berechne die Wahrscheinlichkeit eines solchen Pfades. Runde auf sechs Nachkommastellen.', rund({ praefix: '', loesung: pf }, 6))],
          ziel: rund({ titel: 'Wahrscheinlichkeit', frage: 'Multipliziere und runde.', praefix: 'P(X=1)\\approx', loesung: n * pf }),
          tipps: ['Der Treffer kann beim 1., 2., …, ' + n + '. Versuch kommen.', 'Ein Pfad: ' + m(brTex(B.p) + '\\cdot\\left(' + brTex(Br(B.p.d - B.p.n, B.p.d)) + '\\right)^{' + (n - 1) + '}') + '.'],
          weg: ['P(X=1)=' + n + '\\cdot ' + brTex(B.p) + '\\cdot\\left(' + brTex(Br(B.p.d - B.p.n, B.p.d)) + '\\right)^{' + (n - 1) + '}\\approx ' + dez(n * pf, 4)] });
      },
      function (st) {                          /* Liegt eine Bernoulli-Kette vor? */
        var GUT = ['Ein Würfel wird 10-mal geworfen. X ist die Anzahl der Sechsen.', 'Bei einem Test mit 12 Fragen und je 4 Antworten wird jede Antwort zufällig geraten. X ist die Anzahl richtiger Antworten.',
                   'Aus einer Urne mit 3 roten und 7 blauen Kugeln wird 5-mal mit Zurücklegen gezogen. X ist die Anzahl roter Kugeln.', 'Ein Glücksrad mit 5 gleich großen Feldern (1 Gewinnfeld) wird 8-mal gedreht. X ist die Anzahl der Gewinne.',
                   'Eine Münze wird 20-mal geworfen. X ist die Anzahl von Kopf.', 'Eine Maschine produziert unabhängig voneinander 2 % Ausschuss. 50 Teile werden geprüft. X ist die Anzahl defekter Teile.'];
        var SCHLECHT = [['Aus einer Urne mit 3 roten und 2 blauen Kugeln werden 3 Kugeln ohne Zurücklegen gezogen. X ist die Anzahl roter Kugeln.', 'Ohne Zurücklegen ändert sich die Trefferwahrscheinlichkeit von Zug zu Zug.'],
                        ['Aus einer Gruppe von 6 Kindern (3 Mädchen) werden nacheinander 3 Kinder ausgelost, niemand doppelt. X ist die Anzahl der Mädchen.', 'Niemand wird doppelt gelost: Die Wahrscheinlichkeit ändert sich von Zug zu Zug.'],
                        ['Eine Basketballspielerin wirft 10 Freiwürfe. Nach jedem Treffer wird sie sicherer und trifft beim nächsten Wurf eher.', 'Die Würfe sind nicht unabhängig, die Trefferwahrscheinlichkeit bleibt nicht gleich.'],
                        ['Ein Würfel wird 6-mal geworfen. X ist die Summe der Augenzahlen.', 'X zählt keine Treffer: Jeder Wurf hat sechs verschiedene Werte, nicht nur Treffer oder Niete.']];
        var s = aus(SCHLECHT), g = mische(GUT).slice(0, 3);
        return aufgabe(st, { text: 'In welcher Situation darfst du nicht mit einer Bernoulli-Kette (Binomialverteilung) rechnen?',
          schritte: [S('Bedingungen', 'Was muss bei einer Bernoulli-Kette gelten?', wahl({ optionen: [{ html: 'Jeder Versuch hat nur zwei Ausgänge (Treffer oder Niete), die Trefferwahrscheinlichkeit bleibt gleich und die Versuche sind unabhängig.' }, { html: 'Alle Ergebnisse sind gleich wahrscheinlich.' }, { html: 'Die Trefferwahrscheinlichkeit ist 0,5.' }] }))],
          ziel: mitTitel(wahl({ optionen: [{ html: s[0] }].concat(g.map(function (t) { return { html: t }; })) }), 'Situation wählen', 'Welche Situation ist keine Bernoulli-Kette?'),
          tipps: ['Prüfe bei jeder Situation: Zählt X Treffer? Bleibt p gleich? Beeinflussen sich die Versuche?', 'Achte auf „ohne Zurücklegen“ bei kleinen Urnen und auf Versuche, die voneinander abhängen.'],
          weg: [{ text: s[1] + ' Deshalb ist das keine Bernoulli-Kette.' }] });
      }
    ]
  });

  /* ================= S9 Kumulierte Binomialverteilung ================= */
  A.thema('S9', {
    kurz: 'Die <b>kumulierte Binomialverteilung</b> ' + m('P(X\\leq k)') + ' addiert alle Wahrscheinlichkeiten von 0 bis ' + m('k') + ' (Taschenrechner fx-810DE CW: Verteilung, „Kumul. Binom.-V.“). Übersetze: „höchstens ' + m('k') + '“ = ' + m('P(X\\leq k)') + ', „weniger als ' + m('k') + '“ = ' + m('P(X\\leq k-1)') + ', „mindestens ' + m('k') + '“ = ' + m('1-P(X\\leq k-1)') + ', „zwischen ' + m('a') + ' und ' + m('b') + '“ = ' + m('P(X\\leq b)-P(X\\leq a-1)') + '.' + ' <b>Mindestanzahl:</b> Damit mindestens ein Treffer mit Wahrscheinlichkeit ' + m('s') + ' kommt, löst du ' + m('1-(1-p)^n\\geq s') + ' mit dem Logarithmus und rundest auf.' + ' <b>Gesuchtes ' + m('k') + ':</b> Lass dir die kumulierten Werte als Liste ausgeben und lies ab, ab welchem ' + m('k') + ' die Schranke erreicht ist.',
    lk: 'Im LK nutzt du die Binomialverteilung auch für <b>Prognose- und Konfidenzintervalle</b> und vergleichst sie mit der Normalverteilung.',
    beispiel: { aufgabe: m('n=10,\\ p=0{,}5') + ': mindestens 7 Treffer?', loesung: m('1-P(X\\leq 6)\\approx 1-0{,}8281=0{,}1719') + '.' },
    arten: [
      function (st) {                          /* Formulierung übersetzen und berechnen */
        var n = aus([10, 12, 15, 20]), p = aus([0.2, 0.3, 0.4, 0.5]), k = ganz(2, Math.round(n * p) + 2), fall = ganz(0, 2);
        var w = [cdf(n, p, k), cdf(n, p, k - 1), 1 - cdf(n, p, k - 1)][fall], wort = ['höchstens', 'weniger als', 'mindestens'][fall];
        var opt = [{ tex: 'P(X\\leq ' + k + ')', ok: fall === 0 }, { tex: 'P(X\\leq ' + (k - 1) + ')', ok: fall === 1 }, { tex: '1-P(X\\leq ' + (k - 1) + ')', ok: fall === 2 }];
        return aufgabe(st, { text: m('X') + ' ist binomialverteilt mit ' + m('n=' + n) + ' und ' + m('p=' + dez(p)) + '. Wie wahrscheinlich sind ' + wort + ' ' + k + ' Treffer? Runde auf ' + stellen(4) + '.',
          schritte: [S('Übersetzen', 'Welcher Ansatz passt zu „' + wort + ' ' + k + '“?', wahl({ festeReihenfolge: true, optionen: opt }))],
          ziel: rund({ titel: 'Berechnen', frage: 'Berechne mit dem Taschenrechner (Kumul. Binom.-V.) und runde.', praefix: 'P\\approx', loesung: w }),
          tipps: ['„' + wort + ' ' + k + '“: ' + ['0 bis ' + k, '0 bis ' + (k - 1), k + ' bis ' + n][fall] + ' Treffer.', 'Taschenrechner fx-810DE CW: Verteilung, „Kumul. Binom.-V.“, untere Grenze ' + (fall === 2 ? k : 0) + ', obere Grenze ' + [k, k - 1, n][fall] + ', ' + m('n=' + n) + ', ' + m('p=' + dez(p)) + '.' + (fall === 2 ? ' Das ist dasselbe wie ' + m('1-P(X\\leq ' + (k - 1) + ')') + '.' : '')],
          weg: [opt[fall].tex + '\\approx ' + dez(w, 4)] });
      },
      function (st) {                          /* zwischen a und b */
        var n = aus([10, 20, 25]), p = aus([0.2, 0.4, 0.5]), mu = Math.round(n * p), a = Math.max(1, mu - ganz(1, 2)), b = mu + ganz(1, 3), Fb = cdf(n, p, b), Fa = cdf(n, p, a - 1);
        return aufgabe(st, { text: m('X') + ' ist binomialverteilt mit ' + m('n=' + n) + ' und ' + m('p=' + dez(p)) + '. Berechne ' + m('P(' + a + '\\leq X\\leq ' + b + ')') + '. Runde auf ' + stellen(4) + '.',
          schritte: [S('Obere Grenze', 'Berechne ' + m('P(X\\leq ' + b + ')') + '.', rund({ praefix: 'P(X\\leq ' + b + ')\\approx', loesung: Fb })),
                     S('Untere Grenze', 'Berechne ' + m('P(X\\leq ' + (a - 1) + ')') + '.', rund({ praefix: 'P(X\\leq ' + (a - 1) + ')\\approx', loesung: Fa }))],
          ziel: rund({ titel: 'Differenz', frage: 'Ziehe ab.', praefix: 'P(' + a + '\\leq X\\leq ' + b + ')\\approx', loesung: Fb - Fa, toleranz: 0.00015 }),
          tipps: ['Von allen Werten bis ' + b + ' ziehst du die Werte bis ' + (a - 1) + ' ab.', m('P(' + a + '\\leq X\\leq ' + b + ')=P(X\\leq ' + b + ')-P(X\\leq ' + (a - 1) + ')') + '.', 'Der fx-810DE CW rechnet das auch direkt: „Kumul. Binom.-V.“ mit unterer Grenze ' + a + ' und oberer Grenze ' + b + '. Nutze das als Kontrolle.'],
          weg: [dez(Fb, 4) + '-' + dez(Fa, 4) + '\\approx ' + dez(Fb - Fa, 4)] });
      },
      function (st) {                          /* Mindestanzahl von Versuchen */
        var p = aus([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), s = aus([0.9, 0.95, 0.99]), gr = Math.log(1 - s) / Math.log(1 - p), n = Math.ceil(gr - 1e-9);
        var K = aus([{ t: 'Bei einem Losstand gewinnt jedes Los mit der Wahrscheinlichkeit ' + dezText(p) + '. Wie viele Lose musst du mindestens kaufen, damit du mit mindestens ' + Math.round(s * 100) + ' % Wahrscheinlichkeit mindestens einen Gewinn hast?', e: 'Lose' },
                     { t: 'Eine Schützin trifft mit der Wahrscheinlichkeit ' + dezText(p) + ' ins Schwarze. Wie oft muss sie mindestens schießen, damit sie mit mindestens ' + Math.round(s * 100) + ' % Wahrscheinlichkeit mindestens einmal ins Schwarze trifft?', e: 'Schüsse' }]);
        return aufgabe(st, { text: K.t,
          schritte: [S('Ungleichung aufstellen', 'Mindestens ein Treffer ist das Gegenereignis von „kein Treffer“. Welche Ungleichung muss gelten?', wahl({ optionen: [{ tex: '1-' + dez(1 - p) + '^n\\geq ' + dez(s) }, { tex: dez(1 - p) + '^n\\geq ' + dez(s) }, { tex: '1-' + dez(p) + '^n\\geq ' + dez(s) }] })),
                     S('Logarithmieren', 'Forme zu ' + m(dez(1 - p) + '^n\\leq ' + dez(runde(1 - s, 4))) + ' um und löse mit dem Logarithmus. Ab welchem Wert gilt die Ungleichung? Runde auf zwei Nachkommastellen.', rund({ praefix: 'n\\geq', loesung: gr }, 2))],
          ziel: wert({ titel: 'Mindestanzahl', frage: 'Wie viele ' + K.e + ' sind mindestens nötig? Gib eine ganze Zahl an.', praefix: 'n=', loesung: n }),
          tipps: [m('P(X\\geq 1)=1-P(X=0)=1-' + dez(1 - p) + '^n') + '.', 'Beim Teilen durch ' + m('\\ln(' + dez(1 - p) + ')<0') + ' dreht sich das Ungleichheitszeichen um: ' + m('n\\geq\\frac{\\ln(' + dez(runde(1 - s, 4)) + ')}{\\ln(' + dez(1 - p) + ')}') + '. Runde dann auf.', 'Kontrolle ohne Logarithmus: Lege im Taschenrechner eine Wertetabelle zu ' + m('f(x)=1-' + dez(1 - p) + '^x') + ' an und suche das erste ' + m('x') + ' mit einem Wert von mindestens ' + m(dez(s)) + '.'],
          weg: ['1-' + dez(1 - p) + '^n\\geq ' + dez(s) + '\\ \\Leftrightarrow\\ ' + dez(1 - p) + '^n\\leq ' + dez(runde(1 - s, 4)), 'n\\geq\\frac{\\ln(' + dez(runde(1 - s, 4)) + ')}{\\ln(' + dez(1 - p) + ')}\\approx ' + dez(gr, 2), { text: 'Also sind mindestens ' + n + ' ' + K.e + ' nötig.' }] });
      },
      function (st) {                          /* k gesucht: kleinstes k mit P(X ≤ k) ≥ s */
        var n, p, s, mu, k;
        do {
          n = aus([20, 40, 50, 80, 100]); p = aus([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); s = aus([0.9, 0.95, 0.99]); mu = runde(n * p, 4);
          for (k = 0; cdf(n, p, k) < s; k++);
        } while (mu % 1 || Math.abs(cdf(n, p, k) - s) < 0.001 || Math.abs(cdf(n, p, k - 1) - s) < 0.001);
        var proz = Math.round(s * 100), K = aus([
          { t: 'Ein Kiosk bekommt an einem Tag ' + n + ' Kunden. Jeder kauft mit der Wahrscheinlichkeit ' + dezText(p) + ' ein belegtes Brötchen. ', f: 'Wie viele Brötchen müssen mindestens bereitliegen, damit sie mit mindestens ' + proz + ' % Wahrscheinlichkeit reichen?', X: 'die Anzahl der verkauften Brötchen', e: 'Brötchen' },
          { t: 'In einer Lieferung sind ' + n + ' Lampen. Jede ist mit der Wahrscheinlichkeit ' + dezText(p) + ' beschädigt. ', f: 'Wie viele Ersatzlampen braucht man mindestens, damit sie mit mindestens ' + proz + ' % Wahrscheinlichkeit reichen?', X: 'die Anzahl der beschädigten Lampen', e: 'Ersatzlampen' }]);
        return aufgabe(st, { text: K.t + m('X') + ' ist ' + K.X + '. ' + K.f,
          schritte: [S('Ansatz', 'Gesucht ist das kleinste ' + m('k') + '. Welche Ungleichung passt?', wahl({ optionen: [{ tex: 'P(X\\leq k)\\geq ' + dez(s) }, { tex: 'P(X=k)\\geq ' + dez(s) }, { tex: 'P(X\\geq k)\\geq ' + dez(s) }] })),
                     S('Erster Versuch mit dem Erwartungswert', 'Berechne ' + m('P(X\\leq ' + mu + ')') + ' mit dem Taschenrechner. Das ist noch zu klein. Runde auf ' + stellen(4) + '.', rund({ praefix: 'P(X\\leq ' + mu + ')\\approx', loesung: cdf(n, p, mu) }))],
          ziel: wert({ titel: 'Kleinstes k ablesen', frage: 'Erhöhe ' + m('k') + ', bis die Schranke ' + m(dez(s)) + ' erreicht ist. Gib das kleinste passende ' + m('k') + ' an.', praefix: 'k=', loesung: k }),
          tipps: ['„Reichen“ heißt: ' + m('X') + ' ist höchstens so groß wie ' + m('k') + '. Gesucht ist das kleinste ' + m('k') + ' mit ' + m('P(X\\leq k)\\geq ' + dez(s)) + '.', 'Taschenrechner fx-810DE CW: Verteilung, „Kumul. Binom.-V.“, als Liste. Untere Grenze immer 0, obere Grenze ab ' + (mu + 1) + ' der Reihe nach.'],
          weg: ['P(X\\leq ' + (k - 1) + ')\\approx ' + dez(cdf(n, p, k - 1), 4) + '<' + dez(s), 'P(X\\leq ' + k + ')\\approx ' + dez(cdf(n, p, k), 4) + '\\geq ' + dez(s), { text: 'Es sind also mindestens ' + k + ' ' + K.e + ' nötig.' }] });
      }
    ]
  });

  /* ================= S10 Erwartungswert und Standardabweichung der Binomialverteilung ================= */
  A.thema('S10', {
    kurz: 'Für eine binomialverteilte Zufallsgröße gilt ' + m('\\mu=n\\cdot p') + ' und ' + m('\\sigma=\\sqrt{n\\cdot p\\cdot(1-p)}') + '. Im Histogramm liegt die höchste Säule bei (oder neben) ' + m('\\mu') + '. Je größer ' + m('n') + ', desto breiter und flacher wird die Verteilung. Ist ' + m('p') + ' unbekannt, nimmst du die <b>relative Häufigkeit</b> aus einer großen Stichprobe als Schätzwert.',
    lk: 'Im LK kommen die <b>Sigma-Regeln</b> dazu: Etwa 68,3 % der Werte liegen in ' + m('[\\mu-\\sigma;\\,\\mu+\\sigma]') + ', etwa 95,4 % in ' + m('[\\mu-2\\sigma;\\,\\mu+2\\sigma]') + ' (wenn ' + m('\\sigma>3') + '). Übungen dazu findest du im Thema <b>K8</b>.',
    beispiel: { aufgabe: m('n=100,\\ p=0{,}2') + '.', loesung: m('\\mu=20') + ', ' + m('\\sigma=\\sqrt{100\\cdot 0{,}2\\cdot 0{,}8}=4') + '.' },
    arten: [
      function (st) {                          /* μ und σ */
        var n = aus([50, 100, 200, 400]), p = aus([0.1, 0.2, 0.25, 0.4, 0.5]), mu = n * p, V = runde(n * p * (1 - p), 6), sd = Math.sqrt(V);
        return aufgabe(st, { text: m('X') + ' ist binomialverteilt mit ' + m('n=' + n) + ' und ' + m('p=' + dez(p)) + '. Berechne Erwartungswert und Standardabweichung.',
          schritte: [S('Varianz', 'Berechne ' + m('n\\cdot p\\cdot(1-p)') + '.', wert({ praefix: 'V(X)=', loesung: V }))],
          ziel: [wert({ titel: 'Erwartungswert', frage: 'Berechne ' + m('\\mu=n\\cdot p') + '.', praefix: '\\mu=', loesung: mu }),
                 rund({ titel: 'Standardabweichung', frage: 'Ziehe die Wurzel aus der Varianz und runde auf ' + stellen(2) + '.', praefix: '\\sigma\\approx', loesung: sd, bausteine: ['wurzel'] }, 2)],
          tipps: [m('V(X)=' + n + '\\cdot ' + dez(p) + '\\cdot ' + dez(1 - p)) + '.', m('\\mu=' + n + '\\cdot ' + dez(p)) + '.'],
          weg: ['V(X)=' + dez(V), '\\mu=' + dez(mu), '\\sigma=\\sqrt{' + dez(V) + '}\\approx ' + dez(sd, 2)] });
      },
      function (st) {                          /* n aus μ */
        var p = aus([0.1, 0.2, 0.25, 0.5]), n = aus([20, 40, 60, 80, 100]), mu = n * p, sd = Math.sqrt(n * p * (1 - p));
        return aufgabe(st, { text: 'Eine binomialverteilte Zufallsgröße hat ' + m('p=' + dez(p)) + ' und den Erwartungswert ' + m('\\mu=' + dez(mu)) + '. Bestimme ' + m('n') + ' und ' + m('\\sigma') + '.',
          schritte: [S('n bestimmen', 'Löse ' + m('n\\cdot ' + dez(p) + '=' + dez(mu)) + '.', wert({ praefix: 'n=', loesung: n }))],
          ziel: rund({ titel: 'Standardabweichung', frage: 'Berechne ' + m('\\sigma') + ' und runde auf ' + stellen(2) + '.', praefix: '\\sigma\\approx', loesung: sd, bausteine: ['wurzel'] }, 2),
          tipps: [m('n=\\frac{\\mu}{p}') + '.', m('\\sigma=\\sqrt{' + n + '\\cdot ' + dez(p) + '\\cdot ' + dez(1 - p) + '}') + '.'],
          weg: ['n=\\frac{' + dez(mu) + '}{' + dez(p) + '}=' + n, '\\sigma\\approx ' + dez(sd, 2)] });
      },
      function (st) {                          /* höchste Säule im Histogramm */
        var n = aus([10, 20]), p = n === 10 ? aus([0.2, 0.3, 0.4, 0.6]) : aus([0.15, 0.25, 0.35, 0.45]), mu = runde(n * p, 4), ks = [];
        var best = 0; for (var k = 1; k <= n; k++) if (pmf(n, p, k) > pmf(n, p, best)) best = k;
        var opt = [best, best + 2, Math.max(0, best - 3), n / 2 === best ? best + 4 : n / 2].filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 3);
        return aufgabe(st, { text: m('X') + ' ist binomialverteilt mit ' + m('n=' + n) + ' und ' + m('p=' + dez(p)) + '. Bei welchem ' + m('k') + ' hat das Histogramm die höchste Säule?',
          schritte: [S('Erwartungswert', 'Berechne ' + m('\\mu=n\\cdot p') + '.', wert({ praefix: '\\mu=', loesung: mu }))],
          ziel: mitTitel(wahl({ optionen: opt.map(function (x, i) { return { tex: 'k=' + x, ok: i === 0 }; }) }), 'Höchste Säule', 'Die höchste Säule liegt bei oder direkt neben ' + m('\\mu') + '. Prüfe mit dem Taschenrechner (Binom.Verteilung). Wo ist sie?'),
          tipps: ['Die wahrscheinlichste Trefferzahl liegt nahe bei ' + m('\\mu') + '.', 'Vergleiche ' + m('P(X=' + Math.floor(mu) + ')') + ' und ' + m('P(X=' + Math.ceil(mu) + ')') + ' mit dem Taschenrechner (Binom.Verteilung).'],
          weg: ['\\mu=' + dez(mu), 'P(X=' + best + ')\\approx ' + dez(pmf(n, p, best), 4) + '\\ \\text{ist am größten}'] });
      },
      function (st) {                          /* p schätzen: relative Häufigkeit, dann erwartete Anzahl */
        var n = aus([50, 80, 100, 200, 250, 400]), p = aus([0.12, 0.18, 0.24, 0.35, 0.42, 0.55, 0.64, 0.76, 0.82]), h = Math.round(n * p), q = h / n, n2 = aus([20, 25, 30, 40, 60]);
        while (n2 === n) n2 = aus([20, 25, 30, 40, 60]);
        var K = aus([{ t: 'Eine Basketballspielerin hat im Training bei {n} Freiwürfen {h}-mal getroffen. Im nächsten Training wirft sie {m}-mal.', w: 'Treffer' },
                     { t: 'Bei einer Umfrage unter {n} zufällig ausgewählten Jugendlichen sagen {h}, dass sie mit dem Rad zur Schule kommen. An einer anderen Schule werden {m} Jugendliche befragt.', w: 'Radfahrende' },
                     { t: 'In einer Stichprobe von {n} Samen sind {h} gekeimt. Eine Gärtnerin sät {m} weitere Samen aus.', w: 'gekeimte Samen' }]);
        return aufgabe(st, { text: K.t.replace('{n}', n).replace('{h}', h).replace('{m}', n2) + ' Schätze ' + m('p') + ' und berechne, wie viele ' + K.w + ' zu erwarten sind.',
          schritte: [],
          ziel: [wert({ titel: 'p schätzen', frage: 'Nutze die relative Häufigkeit als Schätzwert für ' + m('p') + '.', praefix: 'p\\approx', loesung: [brTex(Br(h, n)), dez(q, 6)], form: [] }),
                 rund({ titel: 'Erwartungswert', frage: 'Berechne ' + m('\\mu=n\\cdot p') + ' für ' + m('n=' + n2) + '. Runde, wenn nötig, auf ' + stellen(1) + '.', praefix: '\\mu\\approx', loesung: n2 * q }, 1)],
          tipps: ['Relative Häufigkeit: Anzahl der Treffer durch Anzahl der Versuche, also ' + m('\\frac{' + h + '}{' + n + '}') + '.', 'Rechne mit ' + m('p=' + dez(q, 4)) + ' weiter. Je größer die Stichprobe, desto genauer ist die Schätzung in der Regel.'],
          weg: ['p\\approx\\frac{' + h + '}{' + n + '}=' + dez(q, 4), '\\mu=' + n2 + '\\cdot ' + dez(q, 4) + (runde(n2 * q, 1) === runde(n2 * q, 6) ? '=' : '\\approx ') + dez(n2 * q, 1)] });
      }
    ]
  });
  /* ================= S11 Zählprinzipien und Binomialkoeffizient (GK-S2/LK-S2: Urnenmodelle, Ziehen mit/ohne Zurücklegen, mit/ohne Reihenfolge) ================= */
  function fak(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function fall(n, k) { var r = 1; for (var i = 0; i < k; i++) r *= n - i; return r; }
  var MODELLE = ['mit Reihenfolge, mit Zurücklegen: ' + m('n^k'), 'mit Reihenfolge, ohne Zurücklegen: ' + m('n\\cdot(n-1)\\cdot\\ldots\\cdot(n-k+1)'), 'ohne Reihenfolge, ohne Zurücklegen: ' + m('\\binom{n}{k}')];
  function modellWahl(i) { return wahl({ festeReihenfolge: true, optionen: MODELLE.map(function (t, j) { return { html: t, ok: i === j }; }) }); }
  A.thema('S11', {
    kurz: 'Zählprinzipien im Urnenmodell: Ziehst du ' + m('k') + '-mal aus ' + m('n') + ' Kugeln <b>mit Zurücklegen</b> und achtest auf die Reihenfolge, gibt es ' + m('n^k') + ' Möglichkeiten. <b>Ohne Zurücklegen</b> mit Reihenfolge sind es ' + m('n\\cdot(n-1)\\cdot\\ldots\\cdot(n-k+1)') + ', für ' + m('k=n') + ' also ' + m('n!') + '. Ohne Reihenfolge (gleichzeitig ziehen, auswählen) teilst du noch durch ' + m('k!') + ': Das ist der <b>Binomialkoeffizient</b> ' + m('\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}') + '.',
    beispiel: { aufgabe: 'Wie viele Möglichkeiten gibt es, aus 5 Personen ein Team aus 2 Personen auszuwählen?', loesung: m('\\frac{5\\cdot 4}{2\\cdot 1}=10=\\binom{5}{2}') + '.' },
    arten: [
      function (st) {                          /* mit Reihenfolge, mit Zurücklegen */
        var K = aus([{ t: 'Ein Zahlenschloss hat {k} Ringe mit den Ziffern 0 bis 9.', n: 10, ks: [3, 4], w: 'Einstellungen' }, { t: 'Ein Würfel wird {k}-mal geworfen. Die Augenzahlen werden der Reihe nach notiert.', n: 6, ks: [2, 3, 4], w: 'Ergebnisse' },
                     { t: 'Eine Ampelfolge besteht aus {k} Signalen, jedes ist rot, gelb oder grün.', n: 3, ks: [3, 4, 5], w: 'Folgen' }, { t: 'Ein Code besteht aus {k} Buchstaben aus A, B, C, D und E. Buchstaben dürfen sich wiederholen.', n: 5, ks: [2, 3, 4], w: 'Codes' }]);
        var k = aus(K.ks), N = Math.pow(K.n, k);
        return aufgabe(st, { text: K.t.replace('{k}', k) + ' Wie viele ' + K.w + ' gibt es? Wie wahrscheinlich ist es, durch zufälliges Raten genau ein bestimmtes Ergebnis zu treffen?',
          schritte: [S('Modell wählen', 'Welches Zählprinzip passt?', modellWahl(0))],
          ziel: [wert({ titel: 'Anzahl berechnen', frage: 'Für jede der ' + k + ' Stellen gibt es ' + K.n + ' Möglichkeiten.', praefix: 'N=', loesung: N }),
                 bruch({ titel: 'Wahrscheinlichkeit', frage: 'Gib die Wahrscheinlichkeit als Bruch an.', praefix: 'P=', loesung: Br(1, N) })],
          tipps: ['Die Reihenfolge zählt, und jede Möglichkeit darf mehrfach vorkommen (wie Ziehen mit Zurücklegen).', m(K.n + '^{' + k + '}') + ' Möglichkeiten. Genau eine davon ist die gesuchte.'],
          weg: ['N=' + K.n + '^{' + k + '}=' + N, 'P=\\frac{1}{' + N + '}'] });
      },
      function (st) {                          /* mit Reihenfolge, ohne Zurücklegen */
        var K = aus([{ t: 'Bei einem Lauf starten {n} Kinder. Wie viele Möglichkeiten gibt es für die Plätze 1, 2 und 3?', k: 3 }, { t: 'Aus {n} Bewerbungen werden eine Vorsitzende, eine Stellvertreterin und eine Kassenwartin gewählt. Jede Person kann nur ein Amt haben. Wie viele Möglichkeiten gibt es?', k: 3 },
                     { t: '{n} Bücher werden nebeneinander ins Regal gestellt. Wie viele Reihenfolgen gibt es?', k: 0 }, { t: 'Aus {n} Liedern werden 2 nacheinander abgespielt, kein Lied doppelt. Wie viele Möglichkeiten gibt es?', k: 2 }]);
        var n = K.k === 0 ? aus([4, 5, 6]) : aus([5, 6, 7, 8, 10]), k = K.k || n, N = fall(n, k), fakt = []; for (var i = 0; i < k; i++) fakt.push(n - i);
        return aufgabe(st, { text: K.t.replace('{n}', n),
          schritte: [S('Modell wählen', 'Welches Zählprinzip passt?', modellWahl(1)),
                     S('Erste Stelle', 'Wie viele Möglichkeiten gibt es für die erste Stelle, wie viele noch für die zweite?', wert({ praefix: 'n\\cdot(n-1)=' + n + '\\cdot ' + (n - 1) + '=', loesung: n * (n - 1) }))],
          ziel: wert({ titel: 'Anzahl berechnen', frage: 'Multipliziere für alle ' + k + ' Stellen.', praefix: 'N=', loesung: N }),
          tipps: ['Die Reihenfolge zählt, aber niemand kommt doppelt vor: Mit jeder Stelle gibt es eine Möglichkeit weniger.', m(fakt.join('\\cdot ')) + (k === n ? ' = ' + m(n + '!') : '') + '.'],
          weg: ['N=' + fakt.join('\\cdot ') + '=' + N] });
      },
      function (st) {                          /* ohne Reihenfolge: Binomialkoeffizient */
        var K = aus([{ t: 'Aus {n} Personen wird ein Team aus {k} Personen ausgewählt.', w: 'Teams' }, { t: 'Aus einer Urne mit {n} verschiedenen Kugeln werden {k} Kugeln gleichzeitig gezogen.', w: 'Ziehungen' }, { t: 'Von {n} Wahlpflichtkursen soll man {k} belegen.', w: 'Kombinationen' }]);
        var n = aus([5, 6, 7, 8, 10]), k = aus([2, 3]), geord = fall(n, k), C = bc(n, k);
        return aufgabe(st, { text: K.t.replace('{n}', n).replace('{k}', k) + ' Wie viele ' + K.w + ' gibt es? Rechne ohne Taschenrechner.',
          schritte: [S('Modell wählen', 'Welches Zählprinzip passt?', modellWahl(2)),
                     S('Mit Reihenfolge zählen', 'Zähle zuerst so, als ob die Reihenfolge eine Rolle spielt.', wert({ praefix: n + '\\cdot ' + (n - 1) + (k === 3 ? '\\cdot ' + (n - 2) : '') + '=', loesung: geord })),
                     S('Gleiche Auswahlen', 'Wie oft wurde dabei jede Auswahl gezählt? Das sind die Reihenfolgen von ' + k + ' Elementen.', wert({ praefix: k + '!=', loesung: fak(k) }))],
          ziel: wert({ titel: 'Binomialkoeffizient', frage: 'Teile und gib ' + m('\\binom{' + n + '}{' + k + '}') + ' an.', praefix: '\\binom{' + n + '}{' + k + '}=', loesung: C }),
          tipps: ['Die Reihenfolge spielt keine Rolle: Jede Auswahl wurde beim geordneten Zählen ' + m(k + '!=' + fak(k)) + '-mal gezählt.', m('\\binom{' + n + '}{' + k + '}=\\frac{' + n + '\\cdot ' + (n - 1) + (k === 3 ? '\\cdot ' + (n - 2) : '') + '}{' + (k === 3 ? '3\\cdot 2\\cdot 1' : '2\\cdot 1') + '}') + '.'],
          weg: ['\\binom{' + n + '}{' + k + '}=\\frac{' + geord + '}{' + fak(k) + '}=' + C] });
      },
      function (st) {                          /* Wahrscheinlichkeit beim gleichzeitigen Ziehen */
        var r = aus([3, 4, 5]), b = aus([3, 4, 5, 6]), k = aus([2, 3]), j = ganz(1, k - 1), N = bc(r + b, k), G = bc(r, j) * bc(b, k - j);
        return aufgabe(st, { text: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Es werden ' + k + ' Kugeln gleichzeitig gezogen. Wie wahrscheinlich ist es, dass genau ' + j + (j === 1 ? ' rote Kugel' : ' rote Kugeln') + ' dabei ' + (j === 1 ? 'ist' : 'sind') + '?',
          schritte: [S('Alle Möglichkeiten', 'Wie viele Möglichkeiten gibt es, ' + k + ' von ' + (r + b) + ' Kugeln zu ziehen?', wert({ praefix: '\\binom{' + (r + b) + '}{' + k + '}=', loesung: N })),
                     S('Günstige Möglichkeiten', 'Wähle ' + j + ' von ' + r + ' roten und ' + (k - j) + ' von ' + b + ' blauen Kugeln.', wert({ praefix: '\\binom{' + r + '}{' + j + '}\\cdot\\binom{' + b + '}{' + (k - j) + '}=', loesung: G }))],
          ziel: bruch({ titel: 'Wahrscheinlichkeit', frage: 'Teile günstige durch mögliche Fälle und kürze.', praefix: 'P=', loesung: Br(G, N) }),
          tipps: ['Gleichzeitig ziehen heißt: ohne Zurücklegen, ohne Reihenfolge. Zähle mit Binomialkoeffizienten.', m('P=\\frac{\\binom{' + r + '}{' + j + '}\\cdot\\binom{' + b + '}{' + (k - j) + '}}{\\binom{' + (r + b) + '}{' + k + '}}') + '.'],
          weg: ['P=\\frac{' + bc(r, j) + '\\cdot ' + bc(b, k - j) + '}{' + N + '}=' + brTex(Br(G, N))] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
