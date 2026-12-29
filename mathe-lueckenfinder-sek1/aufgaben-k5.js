/* Aufgaben – Klasse 5: 5.1 bis 5.16 (Schulinterner Lehrplan Jg. 5, Westermann Mathematik 5) */
(function (A) {
  'use strict';
  var H = A.H, U = A.S1, B = U.B, ganz = H.ganz, aus = H.aus, mische = H.mische, muenze = H.muenze, m = H.m,
      wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe, Grafik = H.Grafik,
      tz = U.tz, tt = U.tt, ganzzahl = U.ganzzahl, dzahl = U.dzahl, jaNein = U.jaNein, textWahl = U.textWahl, texte = U.texte;
  function zahlWahl(werte, richtigI) { return wahl({ optionen: werte.map(function (w, i) { return { tex: tz(w), ok: i === richtigI }; }) }); }

  /* ================= 5.1 Große Zahlen ================= */
  A.thema('5.1', {
    kurz: 'Große Zahlen gliederst du von rechts in Dreiergruppen: Einer, Tausender, Millionen, Milliarden. So liest du ' + m('4\\,250\\,300') + ' als „vier Millionen zweihundertfünfzigtausenddreihundert“. Beim Vergleichen hat die Zahl mit mehr Stellen den größeren Wert. Bei gleich vielen Stellen vergleichst du von links Ziffer für Ziffer.',
    beispiel: { aufgabe: 'Schreibe mit Ziffern: dreiundzwanzig Millionen vierzigtausendsieben.', loesung: m('23\\,040\\,007') + '. Fehlende Stellen werden mit 0 aufgefüllt.' },
    arten: [
      function (st) {                          /* Zahlwort -> Ziffern */
        var mio = ganz(1, 99), t = muenze(0.3) ? ganz(1, 9) * 10 : ganz(1, 999), r = muenze(0.3) ? ganz(1, 9) : ganz(1, 999), n = mio * 1e6 + t * 1000 + r;
        return aufgabe(st, { text: 'Schreibe die Zahl mit Ziffern: „' + U.zahlwort(n) + '“.',
          schritte: [S('Millionen ablesen', 'Wie viele Millionen sind es?', ganzzahl({ loesung: String(mio), einheit: 'Millionen' })),
                     S('Tausender ablesen', 'Wie viele Tausender kommen dazu? Gib die Zahl vor „tausend“ an.', ganzzahl({ loesung: String(t), einheit: 'Tausend' }))],
          ziel: ganzzahl({ titel: 'Zahl aufschreiben', frage: 'Schreibe die ganze Zahl. Jede Dreiergruppe hat genau drei Ziffern, fehlende Stellen sind 0.', loesung: String(n) }),
          tipps: ['Teile die Zahl in Millionen, Tausender und den Rest.', 'Die Tausender-Gruppe ist ' + String(t).padStart(3, '0') + ', der Rest ist ' + String(r).padStart(3, '0') + '.'],
          weg: [tz(n)] });
      },
      function (st) {                          /* größte Zahl finden */
        var basis = ganz(1, 9) * 1e6 + ganz(100, 999) * 1000 + ganz(100, 999), l = [basis], k;
        while (l.length < 4) { k = basis + aus([1, -1]) * aus([10, 100, 1000, 10000, 100000]) * ganz(1, 4); if (l.indexOf(k) < 0 && k > 0) l.push(k); }
        var max = Math.max.apply(null, l);
        return aufgabe(st, { text: 'Welche Zahl ist die größte?', gegeben: l.map(tz).join(';\\quad '),
          schritte: [S('Stellen zählen', 'Wie viele Stellen haben die Zahlen?', ganzzahl({ loesung: String(String(max).length), einheit: 'Stellen' })),
                     S('Von links vergleichen', 'Alle Zahlen haben gleich viele Stellen. Vergleiche von links: Ab welcher Stelle unterscheiden sich die Zahlen zum ersten Mal?', textWahl(['an der Millionenstelle', 'weiter rechts'], (function () { var a = l.map(function (x) { return String(x)[0]; }); return a.every(function (x) { return x === a[0]; }) ? 1 : 0; })()))],
          ziel: zahlWahl(l, l.indexOf(max)),
          tipps: ['Haben alle Zahlen gleich viele Stellen, vergleichst du von links Ziffer für Ziffer.', 'Die erste Stelle, an der sich die Zahlen unterscheiden, entscheidet.'],
          weg: [{ text: 'Die größte Zahl ist ' + tt(max) + '.' }] });
      },
      function (st) {                          /* um eine Stufe größer */
        var schritt = aus([1000, 10000, 100000, 1000000]), name = { 1000: 'tausend', 10000: 'zehntausend', 100000: 'hunderttausend', 1000000: 'eine Million' }[schritt];
        var stelle = { 1000: 'Tausenderstelle', 10000: 'Zehntausenderstelle', 100000: 'Hunderttausenderstelle', 1000000: 'Millionenstelle' }[schritt];
        var n = ganz(1, 9) * 1e6 + ganz(0, 999) * 1000 + ganz(0, 999), neun = muenze(0.5);
        if (neun) n = Math.floor(n / (schritt * 10)) * schritt * 10 + 9 * schritt + n % schritt;      // Übergang erzwingen
        return aufgabe(st, { text: 'Welche Zahl ist um ' + name + ' größer?', gegeben: tz(n),
          schritte: [S('Stelle finden', 'An welcher Stelle wird eins dazugezählt?', textWahl(['Tausenderstelle', 'Zehntausenderstelle', 'Hunderttausenderstelle', 'Millionenstelle'], [1000, 10000, 100000, 1000000].indexOf(schritt))),
                     S('Ziffer an dieser Stelle', 'Welche Ziffer steht in ' + m(tz(n)) + ' an der ' + stelle + '?', ganzzahl({ loesung: String(Math.floor(n / schritt) % 10) }))],
          ziel: ganzzahl({ titel: 'Neue Zahl aufschreiben', frage: 'Schreibe die neue Zahl auf.' + (neun ? ' Achtung: Aus 9 wird 10, es gibt einen Übertrag.' : ''), loesung: String(n + schritt) }),
          tipps: ['Nur die ' + stelle + ' wird um 1 größer. Die Ziffern rechts davon bleiben gleich.', neun ? 'Steht dort eine 9, wird sie zu 0 und die nächste Stelle links wird um 1 größer.' : 'Rechne ' + tt(n) + ' + ' + tt(schritt) + '.'],
          weg: [tz(n) + '+' + tz(schritt) + '=' + tz(n + schritt)] });
      }
    ]
  });

  /* ================= 5.2 Runden und Zahlenstrahl ================= */
  var RSTELLE = [[10, 'Zehner'], [100, 'Hunderter'], [1000, 'Tausender'], [10000, 'Zehntausender'], [100000, 'Hunderttausender']];
  function rundeAuf(x, s) { return Math.round(x / s) * s; }
  A.thema('5.2', {
    kurz: 'Beim Runden schaust du auf die Ziffer rechts neben der Rundungsstelle. Ist sie 0, 1, 2, 3 oder 4, rundest du ab. Ist sie 5, 6, 7, 8 oder 9, rundest du auf. Alle Stellen rechts davon werden zu 0. Am Zahlenstrahl bestimmst du zuerst, wie groß ein Schritt von Strich zu Strich ist.',
    beispiel: { aufgabe: 'Runde ' + m('48\\,726') + ' auf Tausender.', loesung: 'Rechts neben der Tausenderstelle steht 7, also aufrunden: ' + m('48\\,726\\approx 49\\,000') + '.' },
    arten: [
      function (st) {                          /* runden */
        var r = aus(RSTELLE), n, rechts;
        do { n = ganz(r[0] * 3, r[0] * 999); rechts = Math.floor(n / (r[0] / 10)) % 10; } while (n % r[0] === 0);
        var erg = rundeAuf(n, r[0]);
        return aufgabe(st, { text: 'Runde auf ' + r[1] + '.', gegeben: tz(n),
          schritte: [S('Ziffer rechts daneben', 'Welche Ziffer steht rechts neben der ' + r[1] + 'stelle?', ganzzahl({ loesung: String(rechts) })),
                     S('Auf- oder abrunden', 'Musst du auf- oder abrunden?', textWahl(['aufrunden', 'abrunden'], rechts >= 5 ? 0 : 1))],
          ziel: ganzzahl({ titel: 'Gerundete Zahl aufschreiben', frage: 'Schreibe die gerundete Zahl auf.', praefix: tz(n) + '\\approx', loesung: String(erg) }),
          tipps: ['Die Ziffer rechts neben der ' + r[1] + 'stelle entscheidet.', 'Bei 0 bis 4 abrunden, bei 5 bis 9 aufrunden. Danach sind alle Stellen rechts davon 0.'],
          weg: [tz(n) + '\\approx ' + tz(erg)] });
      },
      function (st) {                          /* Zahlenstrahl ablesen */
        var sch = aus([2, 5, 10, 20, 25, 50, 100, 250, 500]), start = aus([0, 0, sch * 10]), stellen = ganz(2, 9);
        var x = start + sch * stellen;
        return aufgabe(st, { text: 'Welche Zahl gehört zum Pfeil?', bild: B.zahlenstrahl({ von: start, bis: start + sch * 10, schritt: sch, haupt: 5, zahlen: [start, start + 5 * sch, start + 10 * sch], pfeile: [{ x: x }] }),
          schritte: [S('Schrittweite bestimmen', 'Zwischen ' + tt(start) + ' und ' + tt(start + 5 * sch) + ' liegen 5 Schritte. Wie groß ist ein Schritt?', ganzzahl({ loesung: String(sch) })),
                     S('Schritte zählen', 'Wie viele Schritte liegt der Pfeil rechts von ' + tt(start) + '?', ganzzahl({ loesung: String(stellen), einheit: 'Schritte' }))],
          ziel: ganzzahl({ titel: 'Zahl angeben', frage: 'Welche Zahl gehört zum Pfeil?', loesung: String(x) }),
          tipps: ['Teile den Abstand zwischen zwei beschrifteten Zahlen durch die Anzahl der Schritte.', 'Ein Schritt ist ' + tt(sch) + '. Rechne ' + tt(start) + ' + ' + stellen + ' · ' + tt(sch) + '.'],
          weg: [tz(start) + '+' + stellen + '\\cdot ' + sch + '=' + tz(x)] });
      },
      function (st) {                          /* Überschlag */
        var a = ganz(1100, 9800), b = ganz(1100, 9800), ra = rundeAuf(a, 1000), rb = rundeAuf(b, 1000);
        return aufgabe(st, { text: 'Mache einen Überschlag. Runde dazu beide Zahlen auf Tausender.', gegeben: tz(a) + '+' + tz(b),
          schritte: [S('Erste Zahl runden', 'Runde ' + tt(a) + ' auf Tausender.', ganzzahl({ praefix: tz(a) + '\\approx', loesung: String(ra) })),
                     S('Zweite Zahl runden', 'Runde ' + tt(b) + ' auf Tausender.', ganzzahl({ praefix: tz(b) + '\\approx', loesung: String(rb) }))],
          ziel: ganzzahl({ titel: 'Überschlag berechnen', frage: 'Addiere die gerundeten Zahlen.', praefix: tz(a) + '+' + tz(b) + '\\approx', loesung: String(ra + rb) }),
          tipps: ['Runde jede Zahl einzeln auf Tausender.', 'Rechne dann mit den gerundeten Zahlen: ' + tt(ra) + ' + ' + tt(rb) + '.'],
          weg: [tz(ra) + '+' + tz(rb) + '=' + tz(ra + rb)] });
      }
    ]
  });

  /* ================= 5.3 Daten ================= */
  function strichliste(n) {
    var s = '', x = 14, g = Math.floor(n / 5), r = n % 5;
    for (var i = 0; i < g; i++) { for (var j = 0; j < 4; j++) s += '<path class="d-seite" d="M' + (x + j * 9) + ' 14V54"/>'; s += '<path class="d-seite" d="M' + (x - 5) + ' 48L' + (x + 32) + ' 20"/>'; x += 52; }
    for (var k = 0; k < r; k++) s += '<path class="d-seite" d="M' + (x + k * 9) + ' 14V54"/>';
    var b = x + r * 9 + 14;
    return '<svg class="graf skizze" viewBox="0 0 ' + b + ' 68" role="img" aria-label="Strichliste" style="max-width:' + Math.round(b * 1.3) + 'px">' + s + '</svg>';
  }
  A.thema('5.3', {
    kurz: 'Bei einer Umfrage notierst du die Antworten mit einer Strichliste. Jeder fünfte Strich wird quer gezogen, so zählst du schneller in Fünferbündeln. Die Anzahlen schreibst du in eine Häufigkeitstabelle. In einem Säulendiagramm wird jede Anzahl als Säule dargestellt.',
    beispiel: { aufgabe: 'Eine Strichliste hat drei volle Fünferbündel und zwei einzelne Striche. Wie viele Striche sind es?', loesung: m('3\\cdot 5+2=17') },
    arten: [
      function (st) {                          /* Strichliste zählen */
        var n = ganz(7, 24), g = Math.floor(n / 5), r = n % 5;
        return aufgabe(st, { text: 'Wie viele Kinder haben diese Antwort gegeben? Zähle die Strichliste.', bild: strichliste(n),
          schritte: [S('Fünferbündel zählen', 'Wie viele volle Fünferbündel siehst du?', ganzzahl({ loesung: String(g), einheit: 'Bündel' })),
                     S('Einzelne Striche zählen', 'Wie viele einzelne Striche sind übrig?', ganzzahl({ loesung: String(r), einheit: 'Striche' }))],
          ziel: ganzzahl({ titel: 'Anzahl berechnen', frage: 'Wie viele Striche sind es insgesamt?', loesung: String(n), einheit: 'Kinder' }),
          tipps: ['Ein Bündel mit Querstrich sind 5 Striche.', 'Rechne ' + g + ' · 5 + ' + r + '.'],
          weg: [g + '\\cdot 5+' + r + '=' + n] });
      },
      function (st) {                          /* Häufigkeitstabelle: Summe */
        var kat = aus([['Fußball', 'Schwimmen', 'Turnen', 'Tanzen'], ['Rot', 'Blau', 'Grün', 'Gelb'], ['Pizza', 'Nudeln', 'Reis', 'Salat']]), w = kat.map(function () { return ganz(3, 14); });
        var tafel = H.tafel([[['Antwort'], ['Anzahl']]].concat(kat.map(function (k, i) { return [[k], String(w[i])]; })));
        var s2 = w[0] + w[1], ges = w.reduce(function (a, b) { return a + b; }, 0);
        return aufgabe(st, { text: 'Die Tabelle zeigt das Ergebnis einer Umfrage in einer Klasse. Wie viele Kinder wurden befragt?', bild: tafel,
          schritte: [S('Erste zwei Zeilen addieren', 'Addiere die ersten beiden Anzahlen.', ganzzahl({ praefix: w[0] + '+' + w[1] + '=', loesung: String(s2) })),
                     S('Die anderen Zeilen addieren', 'Addiere die letzten beiden Anzahlen.', ganzzahl({ praefix: w[2] + '+' + w[3] + '=', loesung: String(w[2] + w[3]) }))],
          ziel: ganzzahl({ titel: 'Gesamtzahl angeben', frage: 'Wie viele Kinder wurden insgesamt befragt?', loesung: String(ges), einheit: 'Kinder' }),
          tipps: ['Jedes Kind hat genau eine Antwort gegeben. Addiere alle Anzahlen.', 'Rechne ' + w.join(' + ') + '.'],
          weg: [w.join('+') + '=' + ges] });
      },
      function (st) {                          /* Säulendiagramm mit Zwischenwerten */
        var sch = aus([10, 20]), kat = ['Mo', 'Di', 'Mi', 'Do', 'Fr'], w = kat.map(function () { return sch / 2 * ganz(1, 9); }), i = ganz(0, 4);
        while (w[i] % sch === 0) w[i] += sch / 2;
        var max = Math.ceil(Math.max.apply(null, w) / sch) * sch;
        return aufgabe(st, { text: 'Das Diagramm zeigt, wie viele Brötchen ein Schulkiosk an jedem Tag verkauft hat. Wie viele waren es am ' + { Mo: 'Montag', Di: 'Dienstag', Mi: 'Mittwoch', Do: 'Donnerstag', Fr: 'Freitag' }[kat[i]] + '?',
          bild: B.saeulen({ daten: kat.map(function (k, j) { return [k, w[j]]; }), max: max, schritt: sch, einheit: 'Brötchen' }),
          schritte: [S('Schrittweite der Achse', 'In welchen Schritten ist die Achse beschriftet?', ganzzahl({ loesung: String(sch) })),
                     S('Zwischen zwei Linien', 'Die Säule endet genau zwischen zwei Linien. Wie viel ist ein halber Schritt?', ganzzahl({ loesung: String(sch / 2) }))],
          ziel: ganzzahl({ titel: 'Wert ablesen', frage: 'Wie viele Brötchen wurden verkauft?', loesung: String(w[i]), einheit: 'Brötchen' }),
          tipps: ['Lies die Linie unter der Säulenspitze ab und rechne den halben Schritt dazu.', 'Ein halber Schritt sind ' + (sch / 2) + '.'],
          weg: [{ text: 'Die Säule endet zwischen ' + (w[i] - sch / 2) + ' und ' + (w[i] + sch / 2) + ', also bei ' + w[i] + '.' }] });
      }
    ]
  });

  /* ================= 5.4 Addieren und Subtrahieren ================= */
  var BEGRIFFE_PM = { plus: ['Summe', 'Summand'], minus: ['Differenz', 'Minuend', 'Subtrahend'] };
  A.thema('5.4', {
    kurz: 'Bei ' + m('a+b') + ' heißen ' + m('a') + ' und ' + m('b') + ' Summanden, das Ergebnis ist die Summe. Bei ' + m('a-b') + ' heißt ' + m('a') + ' Minuend, ' + m('b') + ' Subtrahend, das Ergebnis Differenz. Beim Addieren darfst du vertauschen (Kommutativgesetz) und beliebig Klammern setzen (Assoziativgesetz). So rechnest du geschickt.',
    beispiel: { aufgabe: 'Rechne geschickt: ' + m('37+48+63') + '.', loesung: m('(37+63)+48=100+48=148') },
    arten: [
      function (st) {                          /* Begriffe */
        var a = ganz(120, 900), b = ganz(20, 110), plus = muenze(), frage = plus ? aus([0, 1]) : aus([0, 1, 2]);
        var namen = ['Summe', 'Summand', 'Differenz', 'Minuend', 'Subtrahend'], was, richtig;
        if (plus) { was = frage === 0 ? 'das Ergebnis ' + (a + b) : 'die Zahl ' + b; richtig = frage === 0 ? 'Summe' : 'Summand'; }
        else { was = frage === 0 ? 'das Ergebnis ' + (a - b) : frage === 1 ? 'die Zahl ' + a : 'die Zahl ' + b; richtig = ['Differenz', 'Minuend', 'Subtrahend'][frage]; }
        return aufgabe(st, { text: 'Wie heißt ' + was + ' in der Rechnung?', gegeben: a + (plus ? '+' : '-') + b + '=' + (plus ? a + b : a - b),
          schritte: [S('Rechenart erkennen', 'Welche Rechenart ist das?', textWahl(['Addition (plus)', 'Subtraktion (minus)'], plus ? 0 : 1))],
          ziel: wahl({ titel: 'Fachbegriff wählen', frage: 'Welcher Fachbegriff passt?', festeReihenfolge: true, optionen: namen.map(function (n) { return { html: n, ok: n === richtig }; }) }),
          tipps: ['Bei der Addition gibt es Summanden und die Summe, bei der Subtraktion Minuend, Subtrahend und Differenz.', plus ? 'Summand + Summand = Summe.' : 'Minuend − Subtrahend = Differenz.'],
          weg: [{ text: plus ? 'Summand + Summand = Summe.' : 'Minuend − Subtrahend = Differenz.' }, { text: 'Gesucht ist hier: ' + richtig + '.' }] });
      },
      function (st) {                          /* geschickt rechnen */
        var a = ganz(11, 89), c = 100 - a, b = ganz(12, 89);
        if (a % 10 === 0) { a += 3; c = 100 - a; }
        while (b === a || b === c) b = ganz(12, 89);
        return aufgabe(st, { text: 'Rechne geschickt. Vertausche dazu passend.', gegeben: a + '+' + b + '+' + c,
          schritte: [S('Passende Zahlen zusammenfassen', 'Welche beiden Zahlen ergeben zusammen genau 100?', wahl({ optionen: [{ tex: a + '+' + c, ok: true }, { tex: a + '+' + b }, { tex: b + '+' + c }] })),
                     S('Zum vollen Hunderter addieren', 'Rechne ' + m(a + '+' + c) + '.', ganzzahl({ praefix: a + '+' + c + '=', loesung: '100' }))],
          ziel: ganzzahl({ titel: 'Ergebnis berechnen', frage: 'Addiere jetzt die übrige Zahl.', praefix: a + '+' + b + '+' + c + '=', loesung: String(a + b + c) }),
          tipps: ['Suche zwei Zahlen, deren Einer zusammen 10 ergeben.', a + ' + ' + c + ' = 100. Dazu kommt noch ' + b + '.'],
          weg: ['(' + a + '+' + c + ')+' + b + '=100+' + b + '=' + (a + b + c)] });
      },
      function (st) {                          /* Platzhalter mit Umkehraufgabe */
        var x = ganz(120, 860), b = ganz(110, 640), typ = aus(['minus', 'plus']);
        var geg = typ === 'minus' ? '\\square-' + b + '=' + (x - b) : '\\square+' + b + '=' + (x + b);
        var umk = typ === 'minus' ? (x - b) + '+' + b : (x + b) + '-' + b, falsch = typ === 'minus' ? (x - b) + '-' + b : (x + b) + '+' + b;
        return aufgabe(st, { text: 'Welche Zahl gehört in das Kästchen?', gegeben: geg,
          schritte: [S('Umkehraufgabe wählen', 'Mit welcher Rechnung findest du die fehlende Zahl?', wahl({ optionen: [{ tex: umk, ok: true }, { tex: falsch }] }))],
          ziel: ganzzahl({ titel: 'Fehlende Zahl berechnen', frage: 'Rechne die Umkehraufgabe aus.', praefix: '\\square=', loesung: String(x) }),
          tipps: ['Die Umkehrung von Minus ist Plus und umgekehrt.', 'Rechne ' + umk.replace('+', ' + ').replace('-', ' − ') + '.'],
          weg: [umk + '=' + x] });
      }
    ]
  });

  /* ================= 5.5 Schriftlich addieren und subtrahieren ================= */
  A.thema('5.5', {
    kurz: 'Schreibe die Zahlen stellengerecht untereinander, Einer unter Einer. Rechne von rechts nach links. Beim Addieren nimmst du Überträge mit in die nächste Stelle. Beim Subtrahieren musst du entbündeln, wenn oben die kleinere Ziffer steht. Prüfe dein Ergebnis mit einem Überschlag.',
    beispiel: { aufgabe: 'Rechne schriftlich ' + m('24\\,368+9\\,457') + '.', loesung: 'Einer 8 + 7 = 15 (Übertrag 1), Zehner 6 + 5 + 1 = 12 (Übertrag 1), Hunderter 3 + 4 + 1 = 8, Tausender 4 + 9 = 13 (Übertrag 1), Zehntausender 2 + 1 = 3. Ergebnis: ' + m('33\\,825') + '.' },
    arten: [
      function (st) {                          /* drei Zahlen addieren */
        var a = ganz(10000, 69999), b = ganz(1000, 9999), c = ganz(100, 9999), s1 = a + b;
        return aufgabe(st, { text: 'Rechne schriftlich.', bild: U.schriftlich([a, b, c], '+'),
          schritte: [S('Erste zwei Zahlen addieren', 'Addiere zuerst die oberen beiden Zahlen.', ganzzahl({ praefix: tz(a) + '+' + tz(b) + '=', loesung: String(s1) })),
                     S('Dritte Zahl addieren', 'Addiere jetzt die dritte Zahl.', ganzzahl({ praefix: tz(s1) + '+' + tz(c) + '=', loesung: String(s1 + c) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Wie lautet die Summe aller drei Zahlen?', loesung: String(a + b + c) }),
          tipps: ['Addiere Stelle für Stelle von rechts. Bei drei Zahlen kann der Übertrag auch 2 sein.', 'Überschlag: etwa ' + tt(Math.round(a / 1000) * 1000) + ' + ' + tt(Math.round(b / 1000) * 1000) + ' + ' + tt(Math.round(c / 1000) * 1000) + '.'],
          weg: [tz(a) + '+' + tz(b) + '+' + tz(c) + '=' + tz(a + b + c)] });
      },
      function (st) {                          /* fünfstellig subtrahieren */
        var a = ganz(30000, 99999), b = ganz(10000, a - 2000), ra = Math.round(a / 1000) * 1000, rb = Math.round(b / 1000) * 1000;
        return aufgabe(st, { text: 'Rechne schriftlich und prüfe mit einem Überschlag.', bild: U.schriftlich([a, b], '−'),
          schritte: [S('Überschlag rechnen', 'Runde beide Zahlen auf Tausender und subtrahiere.', ganzzahl({ praefix: tz(ra) + '-' + tz(rb) + '=', loesung: String(ra - rb) })),
                     S('Einer rechnen', 'Welche Ziffer steht im Ergebnis an der Einerstelle?', ganzzahl({ loesung: String((a - b) % 10) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Rechne alle Stellen und gib die Differenz an.', praefix: tz(a) + '-' + tz(b) + '=', loesung: String(a - b) }),
          tipps: ['Rechne von rechts nach links. Ist oben die kleinere Ziffer, entbündle einen von der nächsten Stelle.', 'Dein Ergebnis sollte in der Nähe von ' + tt(ra - rb) + ' liegen.'],
          weg: [tz(a) + '-' + tz(b) + '=' + tz(a - b), { text: 'Probe: ' + tt(a - b) + ' + ' + tt(b) + ' = ' + tt(a) + '.' }] });
      },
      function (st) {                          /* Sachaufgabe Kontostand */
        var start = ganz(800, 2500), ein = ganz(1200, 3200), aus1 = ganz(300, 950), aus2 = ganz(150, 700);
        return aufgabe(st, { text: 'Auf dem Konto von Frau Becker sind ' + tt(start) + ' €. Sie bekommt ' + tt(ein) + ' € Lohn. Dann zahlt sie ' + tt(aus1) + ' € Miete und ' + tt(aus2) + ' € für Einkäufe. Wie viel Geld ist danach auf dem Konto?',
          schritte: [S('Einnahme addieren', 'Wie viel ist nach dem Lohn auf dem Konto?', ganzzahl({ praefix: tz(start) + '+' + tz(ein) + '=', loesung: String(start + ein), einheit: '€' })),
                     S('Ausgaben zusammenrechnen', 'Wie viel gibt sie insgesamt aus?', ganzzahl({ praefix: aus1 + '+' + aus2 + '=', loesung: String(aus1 + aus2), einheit: '€' }))],
          ziel: ganzzahl({ titel: 'Neuen Kontostand berechnen', frage: 'Ziehe die Ausgaben ab.', loesung: String(start + ein - aus1 - aus2), einheit: '€' }),
          tipps: ['Rechne zuerst alles, was dazukommt, dann alles, was weggeht.', 'Neuer Stand = ' + tt(start + ein) + ' € − ' + tt(aus1 + aus2) + ' €.'],
          weg: [tz(start) + '+' + tz(ein) + '-' + aus1 + '-' + aus2 + '=' + tz(start + ein - aus1 - aus2)] });
      }
    ]
  });

  /* ================= 5.6 Multiplizieren und Dividieren ================= */
  A.thema('5.6', {
    kurz: 'Bei ' + m('a\\cdot b') + ' heißen ' + m('a') + ' und ' + m('b') + ' Faktoren, das Ergebnis Produkt. Bei ' + m('a:b') + ' heißt ' + m('a') + ' Dividend, ' + m('b') + ' Divisor, das Ergebnis Quotient. Durch 0 kann man nicht teilen. Das Distributivgesetz hilft beim Kopfrechnen: ' + m('7\\cdot 48=7\\cdot 40+7\\cdot 8') + '. Ein Produkt aus gleichen Faktoren schreibst du als Potenz: ' + m('2\\cdot 2\\cdot 2=2^3') + '.',
    beispiel: { aufgabe: 'Rechne geschickt: ' + m('25\\cdot 17\\cdot 4') + '.', loesung: m('25\\cdot 4\\cdot 17=100\\cdot 17=1700') },
    arten: [
      function (st) {                          /* Distributivgesetz */
        var k = ganz(3, 9), z = ganz(2, 9) * 10, e = ganz(1, 9), x = z + e;
        return aufgabe(st, { text: 'Rechne im Kopf. Zerlege dazu die zweite Zahl.', gegeben: k + '\\cdot ' + x,
          schritte: [S('Zehner mal ' + k, 'Rechne ' + m(k + '\\cdot ' + z) + '.', ganzzahl({ praefix: k + '\\cdot ' + z + '=', loesung: String(k * z) })),
                     S('Einer mal ' + k, 'Rechne ' + m(k + '\\cdot ' + e) + '.', ganzzahl({ praefix: k + '\\cdot ' + e + '=', loesung: String(k * e) }))],
          ziel: ganzzahl({ titel: 'Addieren', frage: 'Addiere beide Teilergebnisse.', praefix: k + '\\cdot ' + x + '=', loesung: String(k * x) }),
          tipps: ['Zerlege ' + x + ' in ' + z + ' + ' + e + '.', m(k + '\\cdot ' + x + '=' + k + '\\cdot ' + z + '+' + k + '\\cdot ' + e) + '.'],
          weg: [k + '\\cdot ' + z + '+' + k + '\\cdot ' + e + '=' + (k * z) + '+' + (k * e) + '=' + (k * x)] });
      },
      function (st) {                          /* Begriffe Mal/Geteilt */
        var b = ganz(3, 9), q = ganz(4, 25), a = b * q, mal = muenze(), frage = mal ? aus([0, 1]) : aus([0, 1, 2]), richtig, was;
        if (mal) { was = frage === 0 ? 'das Ergebnis ' + a : 'die Zahl ' + b; richtig = frage === 0 ? 'Produkt' : 'Faktor'; }
        else { was = frage === 0 ? 'das Ergebnis ' + q : frage === 1 ? 'die Zahl ' + a : 'die Zahl ' + b; richtig = ['Quotient', 'Dividend', 'Divisor'][frage]; }
        return aufgabe(st, { text: 'Wie heißt ' + was + ' in der Rechnung?', gegeben: mal ? q + '\\cdot ' + b + '=' + a : a + ':' + b + '=' + q,
          schritte: [S('Rechenart erkennen', 'Welche Rechenart ist das?', textWahl(['Multiplikation (mal)', 'Division (geteilt)'], mal ? 0 : 1))],
          ziel: wahl({ titel: 'Fachbegriff wählen', frage: 'Welcher Fachbegriff passt?', festeReihenfolge: true, optionen: ['Produkt', 'Faktor', 'Quotient', 'Dividend', 'Divisor'].map(function (n) { return { html: n, ok: n === richtig }; }) }),
          tipps: ['Faktor · Faktor = Produkt.', 'Dividend : Divisor = Quotient.'],
          weg: [{ text: mal ? 'Faktor · Faktor = Produkt.' : 'Dividend : Divisor = Quotient.' }, { text: 'Gesucht ist hier: ' + richtig + '.' }] });
      },
      function (st) {                          /* Potenzen */
        var b = ganz(2, 5), e = b === 2 ? ganz(3, 6) : ganz(2, 3), w = Math.pow(b, e), prod = [];
        for (var i = 0; i < e; i++) prod.push(b);
        var falsch1 = b + '\\cdot ' + e, falsch2 = []; for (var j = 0; j < b; j++) falsch2.push(e);
        return aufgabe(st, { text: 'Berechne die Potenz.', gegeben: b + '^' + e,
          schritte: [S('Als Produkt schreiben', 'Welches Produkt ist gemeint?', wahl({ optionen: [{ tex: prod.join('\\cdot '), ok: true }, { tex: falsch1 }].concat(b !== e ? [{ tex: falsch2.join('\\cdot ') }] : []) })),
                     S('Erste Teilrechnung', 'Rechne die ersten beiden Faktoren aus.', ganzzahl({ praefix: b + '\\cdot ' + b + '=', loesung: String(b * b) }))],
          ziel: ganzzahl({ titel: 'Wert berechnen', frage: 'Wie viel ist ' + m(b + '^' + e) + '?', praefix: b + '^' + e + '=', loesung: String(w) }),
          tipps: ['Die Hochzahl ' + e + ' sagt, wie oft die ' + b + ' mit sich selbst multipliziert wird.', m(b + '^' + e + '=' + prod.join('\\cdot ')) + '. Das ist nicht ' + m(b + '\\cdot ' + e) + '.'],
          weg: [b + '^' + e + '=' + prod.join('\\cdot ') + '=' + w] });
      }
    ]
  });

  /* ================= 5.7 Schriftlich multiplizieren und dividieren ================= */
  function divSchritte(a, b) {               // schriftliche Division a : b mit einstelligem b, ohne Rest
    var z = String(a), teil = 0, l = [], i = 0;
    while (i < z.length) {
      teil = teil * 10 + +z[i]; i++;
      if (teil < b && l.length === 0) continue;
      var q = Math.floor(teil / b); l.push({ teil: teil, q: q, rest: teil - q * b }); teil = teil - q * b;
    }
    return l;
  }
  A.thema('5.7', {
    kurz: 'Beim schriftlichen Multiplizieren rechnest du die erste Zahl mal jede Ziffer der zweiten Zahl und schreibst die Teilergebnisse stellengerecht versetzt untereinander. Dann addierst du. Beim schriftlichen Dividieren gehst du von links vor: Wie oft passt der Divisor hinein? Den Rest nimmst du mit zur nächsten Ziffer.',
    beispiel: { aufgabe: 'Rechne ' + m('2\\,736:6') + '.', loesung: '27 : 6 = 4, Rest 3. 33 : 6 = 5, Rest 3. 36 : 6 = 6. Ergebnis: ' + m('456') + '.' },
    arten: [
      function (st) {                          /* dreistellig mal zweistellig */
        var a = ganz(112, 899), b = ganz(12, 89), bz = Math.floor(b / 10) * 10, be = b % 10;
        if (be === 0) { be = 3; b = bz + 3; }
        return aufgabe(st, { text: 'Rechne schriftlich.', gegeben: a + '\\cdot ' + b,
          schritte: [S('Mit den Zehnern rechnen', 'Rechne ' + m(a + '\\cdot ' + bz) + '.', ganzzahl({ praefix: a + '\\cdot ' + bz + '=', loesung: String(a * bz) })),
                     S('Mit den Einern rechnen', 'Rechne ' + m(a + '\\cdot ' + be) + '.', ganzzahl({ praefix: a + '\\cdot ' + be + '=', loesung: String(a * be) }))],
          ziel: ganzzahl({ titel: 'Teilergebnisse addieren', frage: 'Addiere die beiden Teilergebnisse.', praefix: a + '\\cdot ' + b + '=', loesung: String(a * b) }),
          tipps: ['Zerlege ' + b + ' in ' + bz + ' und ' + be + '.', 'Überschlag: etwa ' + Math.round(a / 100) * 100 + ' · ' + Math.round(b / 10) * 10 + ' = ' + tt(Math.round(a / 100) * 100 * Math.round(b / 10) * 10) + '.'],
          weg: [(a * bz) + '+' + (a * be) + '=' + tz(a * b)] });
      },
      function (st) {                          /* schriftlich dividieren durch einstellige Zahl */
        var b = ganz(3, 9), q = ganz(112, 1499), a = b * q, l = divSchritte(a, b);
        return aufgabe(st, { text: 'Rechne schriftlich.', gegeben: tz(a) + ':' + b,
          schritte: [S('Erste Teilrechnung', 'Beginne links: Wie oft passt ' + b + ' in ' + l[0].teil + '?', ganzzahl({ praefix: l[0].teil + ':' + b + '=', loesung: String(l[0].q), einheit: 'Rest ' + l[0].rest })),
                     S('Zweite Teilrechnung', 'Hole die nächste Ziffer herunter. Wie oft passt ' + b + ' in ' + l[1].teil + '?', ganzzahl({ praefix: l[1].teil + ':' + b + '=', loesung: String(l[1].q), einheit: 'Rest ' + l[1].rest }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Rechne bis zum Ende und gib den Quotienten an.', praefix: tz(a) + ':' + b + '=', loesung: String(q) }),
          tipps: ['Gehe von links Ziffer für Ziffer vor. Der Rest wandert zur nächsten Ziffer.', 'Probe: Ergebnis mal ' + b + ' muss ' + tt(a) + ' ergeben.'],
          weg: l.map(function (x) { return { text: x.teil + ' : ' + b + ' = ' + x.q + ', Rest ' + x.rest }; }).concat([tz(a) + ':' + b + '=' + tz(q)]) });
      },
      function (st) {                          /* Sachaufgabe teilen */
        var n = ganz(18, 29), pro = ganz(9, 39) * 5, ges = n * pro;
        return aufgabe(st, { text: 'Eine Klassenfahrt kostet für alle ' + n + ' Kinder zusammen ' + tt(ges) + ' €. Wie viel muss jedes Kind bezahlen?',
          schritte: [S('Rechnung wählen', 'Mit welcher Rechnung bekommst du den Betrag pro Kind?', wahl({ optionen: [{ tex: tz(ges) + ':' + n, ok: true }, { tex: tz(ges) + '\\cdot ' + n }, { tex: tz(ges) + '-' + n }] })),
                     S('Überschlag', 'Überschlage: ' + m(tz(Math.round(ges / 100) * 100) + ':' + (Math.round(n / 10) * 10)) + ' ist ungefähr wie viel? Gib eine ganze Zahl an.', ganzzahl({ loesung: String(Math.round(Math.round(ges / 100) * 100 / (Math.round(n / 10) * 10))) }))],
          ziel: ganzzahl({ titel: 'Betrag berechnen', frage: 'Rechne genau.', loesung: String(pro), einheit: '€' }),
          tipps: ['Der Gesamtpreis wird gerecht auf alle Kinder verteilt: teilen.', 'Rechne ' + tt(ges) + ' : ' + n + '.'],
          weg: [tz(ges) + ':' + n + '=' + pro] });
      }
    ]
  });

  /* ================= 5.8 Rechenregeln ================= */
  A.thema('5.8', {
    kurz: 'Es gelten feste Regeln für die Reihenfolge: Klammern zuerst. Dann Punktrechnung (mal und geteilt) vor Strichrechnung (plus und minus). Sonst rechnest du von links nach rechts.',
    beispiel: { aufgabe: 'Berechne ' + m('(8+4)\\cdot 5-6') + '.', loesung: m('12\\cdot 5-6=60-6=54') },
    arten: [
      function (st) {                          /* Punkt vor Strich */
        var a = ganz(5, 60), b = ganz(3, 12), c = ganz(3, 12), plus = muenze(), w = plus ? a + b * c : a - b * c;
        if (!plus && w < 0) { a += b * c; w = a - b * c; }
        return aufgabe(st, { text: 'Berechne. Beachte die Rechenregeln.', gegeben: a + (plus ? '+' : '-') + b + '\\cdot ' + c,
          schritte: [S('Punktrechnung zuerst', 'Rechne zuerst das Produkt.', ganzzahl({ praefix: b + '\\cdot ' + c + '=', loesung: String(b * c) }))],
          ziel: ganzzahl({ titel: 'Strichrechnung', frage: 'Rechne jetzt die Strichrechnung.', praefix: a + (plus ? '+' : '-') + b + '\\cdot ' + c + '=', loesung: String(w) }),
          tipps: ['Punkt vor Strich: Erst mal, dann ' + (plus ? 'plus' : 'minus') + '.', 'Rechne ' + a + (plus ? ' + ' : ' − ') + (b * c) + '.'],
          weg: [a + (plus ? '+' : '-') + (b * c) + '=' + w] });
      },
      function (st) {                          /* Klammer zuerst */
        var a = ganz(3, 15), b = ganz(2, 15), c = ganz(2, 9), d = ganz(1, 30), w = (a + b) * c - d;
        return aufgabe(st, { text: 'Berechne. Beachte die Rechenregeln.', gegeben: '(' + a + '+' + b + ')\\cdot ' + c + '-' + d,
          schritte: [S('Klammer zuerst', 'Rechne die Klammer aus.', ganzzahl({ praefix: a + '+' + b + '=', loesung: String(a + b) })),
                     S('Punktrechnung', 'Multipliziere das Ergebnis mit ' + c + '.', ganzzahl({ praefix: (a + b) + '\\cdot ' + c + '=', loesung: String((a + b) * c) }))],
          ziel: ganzzahl({ titel: 'Strichrechnung', frage: 'Ziehe zum Schluss ' + d + ' ab.', praefix: '(' + a + '+' + b + ')\\cdot ' + c + '-' + d + '=', loesung: String(w) }),
          tipps: ['Reihenfolge: Klammer, dann Punkt, dann Strich.', m('(' + a + '+' + b + ')\\cdot ' + c + '=' + (a + b) + '\\cdot ' + c) + '.'],
          weg: [(a + b) + '\\cdot ' + c + '-' + d + '=' + ((a + b) * c) + '-' + d + '=' + w] });
      },
      function (st) {                          /* Rechenausdruck aus Text */
        var a = ganz(4, 20), b = ganz(2, 15), c = ganz(2, 9), typ = ganz(0, 1), richtig, falsch, text, w;
        if (typ === 0) { text = 'Multipliziere die Summe aus ' + a + ' und ' + b + ' mit ' + c + '.'; richtig = '(' + a + '+' + b + ')\\cdot ' + c; falsch = a + '+' + b + '\\cdot ' + c; w = (a + b) * c; }
        else { text = 'Addiere zu ' + a + ' das Produkt aus ' + b + ' und ' + c + '.'; richtig = a + '+' + b + '\\cdot ' + c; falsch = '(' + a + '+' + b + ')\\cdot ' + c; w = a + b * c; }
        return aufgabe(st, { text: text,
          schritte: [S('Rechenausdruck wählen', 'Welcher Rechenausdruck passt zum Text?', wahl({ optionen: [{ tex: richtig, ok: true }, { tex: falsch }, { tex: a + '\\cdot ' + b + '+' + c }] }))],
          ziel: ganzzahl({ titel: 'Ausrechnen', frage: 'Berechne den Wert.', praefix: richtig + '=', loesung: String(w) }),
          tipps: ['„Summe“ bedeutet plus, „Produkt“ bedeutet mal. Was zuerst gerechnet werden soll, kommt in Klammern.', typ === 0 ? 'Die Summe muss zuerst gerechnet werden, also braucht sie eine Klammer.' : 'Das Produkt wird wegen Punkt vor Strich sowieso zuerst gerechnet.'],
          weg: [richtig + '=' + w] });
      }
    ]
  });

  /* ================= 5.9 Geraden, senkrecht, parallel, Koordinaten ================= */
  A.thema('5.9', {
    kurz: 'Eine Strecke hat zwei Endpunkte, ein Strahl einen Anfangspunkt, eine Gerade ist nach beiden Seiten unbegrenzt. Zwei Geraden sind senkrecht zueinander, wenn sie einen rechten Winkel bilden. Sie sind parallel, wenn sie überall denselben Abstand haben. Im Koordinatensystem gibst du einen Punkt als ' + m('P(x\\,|\\,y)') + ' an: erst nach rechts, dann nach oben.',
    beispiel: { aufgabe: 'Der Punkt liegt 3 Kästchen rechts und 5 Kästchen oben. Wie heißt er?', loesung: m('P(3\\,|\\,5)') },
    arten: [
      function (st) {                          /* Koordinaten ablesen */
        var x = ganz(1, 8), y = ganz(1, 6), n = aus(['A', 'B', 'P', 'Q']);
        return aufgabe(st, { text: 'Lies die Koordinaten des Punktes ' + n + ' ab.', bild: Grafik.plot({ x: [0, 9], y: [0, 7], punkte: [{ x: x, y: y, name: n }] }),
          ziel: [ganzzahl({ titel: 'x-Koordinate', frage: 'Wie weit liegt ' + n + ' nach rechts?', praefix: 'x=', loesung: String(x) }),
                 ganzzahl({ titel: 'y-Koordinate', frage: 'Wie weit liegt ' + n + ' nach oben?', praefix: 'y=', loesung: String(y) })],
          tipps: ['Zuerst nach rechts (x), dann nach oben (y).', 'Gehe vom Punkt senkrecht nach unten zur x-Achse und waagerecht nach links zur y-Achse.'],
          weg: [n + '(' + x + '\\,|\\,' + y + ')'] });
      },
      function (st) {                          /* parallel/senkrecht im Rechteck */
        var seiten = ['AB', 'BC', 'CD', 'DA'], i = ganz(0, 3), par = seiten[(i + 2) % 4], frage = muenze() ? 'parallel' : 'senkrecht';
        var senk = [seiten[(i + 1) % 4], seiten[(i + 3) % 4]];
        var opts = frage === 'parallel' ? [{ html: par, ok: true }].concat(senk.map(function (s) { return { html: s }; })) : [{ html: senk[0] + ' und ' + senk[1], ok: true }, { html: par + ' und ' + senk[0] }, { html: 'nur ' + par }];
        return aufgabe(st, { text: 'Im Rechteck ABCD: Welche Seite' + (frage === 'senkrecht' ? 'n sind' : ' ist') + ' ' + frage + ' zur Seite ' + seiten[i] + '?', bild: B.vieleck({ punkte: [[0, 0], [6, 0], [6, 3.5], [0, 3.5]], ecken: ['A', 'B', 'C', 'D'], rechte: [0, 1, 2, 3], hervor: [i] }),
          schritte: [S('Bedeutung klären', 'Was bedeutet „' + frage + '“?', textWahl(['Die Seiten bilden einen rechten Winkel.', 'Die Seiten haben überall denselben Abstand.'], frage === 'senkrecht' ? 0 : 1))],
          ziel: wahl({ titel: 'Seite' + (frage === 'senkrecht' ? 'n' : '') + ' wählen', frage: 'Wähle aus.', optionen: opts }),
          tipps: ['Im Rechteck sind gegenüberliegende Seiten parallel und benachbarte Seiten senkrecht zueinander.', 'Die Seite ' + seiten[i] + ' ist markiert.'],
          weg: [{ text: frage === 'parallel' ? par + ' liegt gegenüber von ' + seiten[i] + ' und ist parallel dazu.' : senk.join(' und ') + ' stoßen im rechten Winkel an ' + seiten[i] + '.' }] });
      },
      function (st) {                          /* Strecke, Strahl, Gerade */
        var arten = [['Strecke', 'hat zwei Endpunkte'], ['Strahl', 'hat einen Anfangspunkt und ist nach einer Seite unbegrenzt'], ['Gerade', 'hat keinen Anfang und kein Ende']], i = ganz(0, 2);
        var bild = '<svg class="graf skizze" viewBox="0 0 300 60" role="img" aria-label="Linie" style="max-width:300px">' +
          (i === 0 ? '<path class="d-seite" d="M40 30H260"/><circle class="g-punkt" cx="40" cy="30" r="5"/><circle class="g-punkt" cx="260" cy="30" r="5"/>'
            : i === 1 ? '<path class="d-seite" d="M40 30H270"/><circle class="g-punkt" cx="40" cy="30" r="5"/><path class="g-spitze" d="M284 30l-14 -7v14z"/>'
            : '<path class="d-seite" d="M30 30H270"/><path class="g-spitze" d="M16 30l14 -7v14z"/><path class="g-spitze" d="M284 30l-14 -7v14z"/>') + '</svg>';
        return aufgabe(st, { text: 'Wie heißt diese Linie?', bild: bild,
          schritte: [S('Endpunkte zählen', 'Wie viele Endpunkte hat die Linie?', ganzzahl({ loesung: String(2 - i) }))],
          ziel: wahl({ titel: 'Namen wählen', frage: 'Welcher Name passt?', festeReihenfolge: true, optionen: arten.map(function (a, j) { return { html: a[0], ok: j === i }; }) }),
          tipps: ['Ein Pfeil bedeutet: Die Linie geht unendlich weiter.', 'Strecke: 2 Endpunkte. Strahl: 1 Anfangspunkt. Gerade: keiner.'],
          weg: [{ text: 'Eine ' + arten[i][0] + ' ' + arten[i][1] + '.' }] });
      }
    ]
  });

  /* ================= 5.10 Vierecke ================= */
  var VIERECKE = [
    { n: 'Quadrat', p: [[0, 0], [4, 0], [4, 4], [0, 4]], gleich: 'alle vier', recht: true, par: 2 },
    { n: 'Rechteck', p: [[0, 0], [6, 0], [6, 3], [0, 3]], gleich: 'je zwei gegenüberliegende', recht: true, par: 2 },
    { n: 'Raute', p: [[0, 2], [3, 0], [6, 2], [3, 4]], gleich: 'alle vier', recht: false, par: 2 },
    { n: 'Parallelogramm', p: [[0, 0], [5, 0], [6.5, 3], [1.5, 3]], gleich: 'je zwei gegenüberliegende', recht: false, par: 2 },
    { n: 'Trapez', p: [[0, 0], [7, 0], [5, 3], [1.5, 3]], gleich: 'keine', recht: false, par: 1 },
    { n: 'Drachen', p: [[0, 3], [2, 0], [4, 3], [2, 4.2]], gleich: 'je zwei benachbarte', recht: false, par: 0 }
  ];
  A.thema('5.10', {
    kurz: 'Vierecke unterscheidest du an Seiten und Winkeln. Quadrat: vier gleich lange Seiten, vier rechte Winkel. Rechteck: gegenüberliegende Seiten gleich lang, vier rechte Winkel. Raute: vier gleich lange Seiten. Parallelogramm: gegenüberliegende Seiten parallel. Trapez: mindestens zwei Seiten parallel. Drachen: je zwei benachbarte Seiten gleich lang.',
    beispiel: { aufgabe: 'Ein Viereck hat vier gleich lange Seiten, aber keine rechten Winkel. Was ist es?', loesung: 'Eine Raute.' },
    arten: [
      function (st) {                          /* Viereck erkennen */
        var v = aus(VIERECKE);
        return aufgabe(st, { text: 'Welches Viereck ist abgebildet?', bild: B.vieleck({ punkte: v.p, rechte: v.recht ? [0, 1, 2, 3] : [] }),
          schritte: [S('Rechte Winkel prüfen', 'Hat das Viereck vier rechte Winkel?', jaNein(v.recht)),
                     S('Parallele Seiten zählen', 'Wie viele Paare paralleler Seiten hat es?', ganzzahl({ loesung: String(v.par), einheit: 'Paare' }))],
          ziel: wahl({ titel: 'Viereck benennen', frage: 'Wie heißt das Viereck?', festeReihenfolge: true, optionen: VIERECKE.map(function (x) { return { html: x.n, ok: x.n === v.n }; }) }),
          tipps: ['Prüfe zuerst die Winkel, dann die parallelen Seiten, dann die Seitenlängen.', v.recht ? 'Es gibt vier rechte Winkel: Quadrat oder Rechteck.' : 'Es gibt keine rechten Winkel.'],
          weg: [{ text: 'Rechte Winkel: ' + (v.recht ? 'ja' : 'nein') + '. Parallele Seitenpaare: ' + v.par + '. Gleich lange Seiten: ' + v.gleich + '. Das ist ' + (v.n === 'Raute' ? 'eine ' : 'ein ') + v.n + '.' }] });
      },
      function (st) {                          /* aus Eigenschaften */
        var v = aus(VIERECKE.slice(0, 4));
        var beschr = { Quadrat: 'Alle vier Seiten sind gleich lang und alle Winkel sind rechte Winkel.', Rechteck: 'Alle Winkel sind rechte Winkel, aber nicht alle Seiten sind gleich lang.', Raute: 'Alle vier Seiten sind gleich lang, aber es gibt keine rechten Winkel.', Parallelogramm: 'Gegenüberliegende Seiten sind parallel und gleich lang. Es gibt keine rechten Winkel und nicht alle Seiten sind gleich lang.' }[v.n];
        return aufgabe(st, { text: 'Welches Viereck ist gemeint? ' + beschr,
          schritte: [S('Seiten prüfen', 'Sind alle vier Seiten gleich lang?', jaNein(v.n === 'Quadrat' || v.n === 'Raute')),
                     S('Winkel prüfen', 'Sind alle Winkel rechte Winkel?', jaNein(v.recht))],
          ziel: wahl({ titel: 'Viereck benennen', frage: 'Wie heißt das Viereck?', festeReihenfolge: true, optionen: VIERECKE.slice(0, 4).map(function (x) { return { html: x.n, ok: x.n === v.n }; }) }),
          tipps: ['Gleiche Seiten und rechte Winkel: Quadrat. Nur rechte Winkel: Rechteck. Nur gleiche Seiten: Raute.', 'Weder alle Seiten gleich noch rechte Winkel, aber gegenüber parallel: Parallelogramm.'],
          weg: [{ text: 'Das ist ' + (v.n === 'Raute' ? 'eine ' : 'ein ') + v.n + '.' }] });
      }
    ]
  });

  /* ================= 5.11 Achsensymmetrie ================= */
  A.thema('5.11', {
    kurz: 'Beim Spiegeln an einer Achse liegt der Bildpunkt genau gegenüber: gleich weit von der Achse entfernt, auf der anderen Seite, und die Verbindungslinie steht senkrecht zur Achse. Eine Figur ist achsensymmetrisch, wenn sie beim Spiegeln an ihrer Symmetrieachse auf sich selbst fällt.',
    beispiel: { aufgabe: 'Spiegle ' + m('P(2\\,|\\,3)') + ' an der senkrechten Achse durch ' + m('x=5') + '.', loesung: 'P ist 3 Kästchen links von der Achse. Der Bildpunkt ist 3 Kästchen rechts davon: ' + m("P'(8\\,|\\,3)") + '.' },
    arten: [
      function (st) {                          /* Punkt an senkrechter Achse spiegeln */
        var k = ganz(3, 6), x = ganz(0, 9), y = ganz(1, 6);
        while (x === k || 2 * k - x < 0 || 2 * k - x > 10) x = ganz(0, 9);
        var d = Math.abs(k - x), xs = 2 * k - x;
        return aufgabe(st, { text: 'Spiegle den Punkt P an der senkrechten Achse durch x = ' + k + '. Gib den Bildpunkt P′ an.', bild: Grafik.plot({ x: [0, 10], y: [0, 7], punkte: [{ x: x, y: y, name: 'P' }], strecken: [{ x1: k, y1: -1, x2: k, y2: 8 }] }),
          schritte: [S('Abstand zur Achse', 'Wie viele Kästchen ist P von der Achse entfernt?', ganzzahl({ loesung: String(d), einheit: 'Kästchen' }))],
          ziel: [ganzzahl({ titel: 'x-Koordinate von P′', frage: 'Gehe genauso weit auf die andere Seite der Achse.', praefix: "x'=", loesung: String(xs) }),
                 ganzzahl({ titel: 'y-Koordinate von P′', frage: 'Die Höhe ändert sich bei einer senkrechten Achse nicht.', praefix: "y'=", loesung: String(y) })],
          tipps: ['Zähle die Kästchen von P bis zur Achse.', 'Gehe dieselbe Anzahl Kästchen auf der anderen Seite weiter. Die y-Koordinate bleibt gleich.'],
          weg: ["P'(" + xs + '\\,|\\,' + y + ')'] });
      },
      function (st) {                          /* Symmetrieachsen */
        var f = aus(U.FIGUREN);
        return aufgabe(st, { text: 'Wie viele Symmetrieachsen hat diese Figur (' + f.name + ')?', bild: B.vieleck({ punkte: f.p }),
          schritte: [S('Achsensymmetrie prüfen', 'Ist die Figur überhaupt achsensymmetrisch?', jaNein(f.achsen > 0))],
          ziel: ganzzahl({ titel: 'Achsen zählen', frage: 'Wie viele Symmetrieachsen gibt es?', loesung: String(f.achsen), einheit: 'Achsen' }),
          tipps: ['Prüfe senkrechte, waagerechte und schräge Faltlinien durch die Mitte.', 'Bei regelmäßigen Figuren gibt es so viele Achsen wie Ecken.'],
          weg: [{ text: 'Die Figur hat ' + (f.achsen || 'keine') + ' Symmetrieachse' + (f.achsen === 1 ? '' : 'n') + '.' }] });
      }
    ]
  });

  /* ================= 5.12 Würfel und Quader ================= */
  var NETZE_OK = [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]];
  var NETZE_FALSCH = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 0]]];
  function netzBild(z) {
    var e = 40, s = '', mx = 0, my = 0;
    z.forEach(function (p) { mx = Math.max(mx, p[0]); my = Math.max(my, p[1]); s += '<rect class="d-flaeche d-seite" x="' + (10 + p[0] * e) + '" y="' + (10 + p[1] * e) + '" width="' + e + '" height="' + e + '"/>'; });
    return '<svg class="graf skizze" viewBox="0 0 ' + ((mx + 1) * e + 20) + ' ' + ((my + 1) * e + 20) + '" role="img" aria-label="Netz aus Quadraten" style="max-width:' + ((mx + 1) * e * 1.4 + 20) + 'px">' + s + '</svg>';
  }
  A.thema('5.12', {
    kurz: 'Würfel und Quader haben 8 Ecken, 12 Kanten und 6 Flächen. Beim Würfel sind alle Flächen gleich große Quadrate, beim Quader sind die Flächen Rechtecke, gegenüberliegende sind gleich groß. Ein Netz ist die aufgeklappte Oberfläche. Ein Würfelnetz besteht aus 6 Quadraten, die sich ohne Überlappung zu einem Würfel falten lassen.',
    beispiel: { aufgabe: 'Ein Quader ist 5 cm lang, 3 cm breit und 2 cm hoch. Wie lang sind alle Kanten zusammen?', loesung: 'Jede Länge kommt 4-mal vor: ' + m('4\\cdot(5+3+2)=40') + ', also 40 cm.' },
    arten: [
      function (st) {                          /* Ecken, Kanten, Flächen */
        var k = aus(['Würfel', 'Quader']), was = aus([['Ecken', 8], ['Kanten', 12], ['Flächen', 6]]);
        return aufgabe(st, { text: 'Wie viele ' + was[0] + ' hat ein ' + k + '?', bild: B.quader(k === 'Würfel' ? { a: 3, b: 3, c: 3 } : { a: 5, b: 3, c: 2.5 }),
          schritte: [S('Vorne zählen', 'Schau nur auf die vordere Fläche. Wie viele Ecken hat sie?', ganzzahl({ loesung: '4', einheit: 'Ecken' }))],
          ziel: ganzzahl({ titel: was[0] + ' zählen', frage: 'Zähle alle ' + was[0] + ' des Körpers, auch die verdeckten.', loesung: String(was[1]), einheit: was[0] }),
          tipps: ['Verdeckte Kanten sind gestrichelt gezeichnet.', was[0] === 'Ecken' ? '4 Ecken vorne und 4 Ecken hinten.' : was[0] === 'Kanten' ? '4 Kanten vorne, 4 hinten und 4 verbinden vorne mit hinten.' : 'Vorne und hinten, oben und unten, links und rechts.'],
          weg: [{ text: 'Ein ' + k + ' hat ' + was[1] + ' ' + was[0] + '.' }] });
      },
      function (st) {                          /* Kantenlänge */
        var a = ganz(3, 12), b = ganz(2, 9), c = ganz(2, 9);
        return aufgabe(st, { text: 'Ein Quader ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. Wie lang sind alle Kanten zusammen?', bild: B.quader({ a: a, b: b, c: c, ta: a + ' cm', tb: b + ' cm', tc: c + ' cm' }),
          schritte: [S('Drei Kanten addieren', 'Addiere Länge, Breite und Höhe.', ganzzahl({ praefix: a + '+' + b + '+' + c + '=', loesung: String(a + b + c), einheit: 'cm' })),
                     S('Wie oft kommt jede Länge vor?', 'Wie viele Kanten sind jeweils gleich lang?', ganzzahl({ loesung: '4', einheit: 'Kanten' }))],
          ziel: ganzzahl({ titel: 'Gesamtlänge', frage: 'Wie lang sind alle 12 Kanten zusammen?', loesung: String(4 * (a + b + c)), einheit: 'cm' }),
          tipps: ['Ein Quader hat je 4 gleich lange Kanten in Länge, Breite und Höhe.', 'Rechne ' + m('4\\cdot(' + a + '+' + b + '+' + c + ')') + '.'],
          weg: ['4\\cdot(' + a + '+' + b + '+' + c + ')=4\\cdot ' + (a + b + c) + '=' + 4 * (a + b + c)] });
      },
      function (st) {                          /* Würfelnetz */
        var ok = muenze(), z = ok ? aus(NETZE_OK) : aus(NETZE_FALSCH);
        return aufgabe(st, { text: 'Ist das ein Würfelnetz?', bild: netzBild(z),
          schritte: [S('Quadrate zählen', 'Aus wie vielen Quadraten besteht das Netz?', ganzzahl({ loesung: String(z.length), einheit: 'Quadrate' }))],
          ziel: wahl({ titel: 'Entscheiden', frage: 'Lässt es sich zu einem Würfel falten?', festeReihenfolge: true, optionen: [{ html: 'Ja, es ist ein Würfelnetz.', ok: ok }, { html: 'Nein, beim Falten überlappen Flächen oder eine Seite bleibt offen.', ok: !ok }] }),
          tipps: ['Wähle ein Quadrat als Boden und klappe die anderen in Gedanken hoch.', 'Mehr als 4 Quadrate in einer Reihe oder ein 2×2-Block gehen nie.'],
          weg: [{ text: ok ? 'Beim Falten entsteht ein geschlossener Würfel.' : 'Beim Falten liegen zwei Quadrate aufeinander, dafür bleibt eine Seite offen.' }] });
      }
    ]
  });

  /* ================= 5.13 Längen und Maßstab ================= */
  A.thema('5.13', {
    kurz: 'Längeneinheiten: ' + m('1\\,\\text{km}=1000\\,\\text{m}') + ', ' + m('1\\,\\text{m}=10\\,\\text{dm}=100\\,\\text{cm}') + ', ' + m('1\\,\\text{cm}=10\\,\\text{mm}') + '. Mit Komma: ' + m('3{,}45\\,\\text{m}=3\\,\\text{m}\\;45\\,\\text{cm}') + '. Ein Maßstab 1 : 25 000 bedeutet: 1 cm auf der Karte sind 25 000 cm in Wirklichkeit.',
    beispiel: { aufgabe: 'Auf einer Karte im Maßstab 1 : 50 000 sind zwei Orte 6 cm entfernt. Wie weit ist das in Wirklichkeit?', loesung: m('6\\cdot 50\\,000=300\\,000\\,\\text{cm}=3\\,000\\,\\text{m}=3\\,\\text{km}') },
    arten: [
      function (st) {                          /* m und cm -> m mit Komma */
        var meter = ganz(1, 19), cm = ganz(1, 99);
        return aufgabe(st, { text: 'Schreibe in Meter mit Komma.', gegeben: meter + '\\,\\text{m}\\;' + cm + '\\,\\text{cm}',
          schritte: [S('Zentimeter als Teil eines Meters', '1 m sind 100 cm. ' + cm + ' cm sind also wie viel Meter?', dzahl({ loesung: cm / 100, einheit: 'm' }))],
          ziel: dzahl({ titel: 'Zusammen aufschreiben', frage: 'Schreibe die ganze Länge in Meter.', loesung: meter + cm / 100, einheit: 'm' }),
          tipps: ['Die Zentimeter stehen nach dem Komma, und zwar immer mit zwei Stellen.', cm < 10 ? cm + ' cm = 0,0' + cm + ' m.' : cm + ' cm = 0,' + String(cm).replace(/0$/, '') + ' m.'],
          weg: [meter + '\\,\\text{m}\\;' + cm + '\\,\\text{cm}=' + tz(meter + cm / 100) + '\\,\\text{m}'] });
      },
      function (st) {                          /* Maßstab */
        var mst = aus([10000, 25000, 50000, 100000]), cm = ganz(2, 9), wcm = cm * mst;
        return aufgabe(st, { text: 'Eine Karte hat den Maßstab 1 : ' + tt(mst) + '. Zwei Orte sind auf der Karte ' + cm + ' cm voneinander entfernt. Wie weit sind sie in Wirklichkeit entfernt? Gib das Ergebnis in Metern an.',
          schritte: [S('In Wirklichkeit in cm', 'Multipliziere mit der Maßstabszahl.', ganzzahl({ praefix: cm + '\\cdot ' + tz(mst) + '=', loesung: String(wcm), einheit: 'cm' }))],
          ziel: ganzzahl({ titel: 'In Meter umrechnen', frage: '100 cm sind 1 m. Wie viele Meter sind das?', loesung: String(wcm / 100), einheit: 'm' }),
          tipps: ['1 cm auf der Karte sind ' + tt(mst) + ' cm in Wirklichkeit.', 'Teile die Zentimeter durch 100, dann hast du Meter.'],
          weg: [cm + '\\cdot ' + tz(mst) + '=' + tz(wcm) + '\\,\\text{cm}=' + tz(wcm / 100) + '\\,\\text{m}'] });
      },
      function (st) {                          /* Längen addieren mit verschiedenen Einheiten */
        var km = ganz(1, 4) + ganz(1, 9) / 10, m2 = ganz(15, 95) * 10;
        return aufgabe(st, { text: 'Lea läuft ' + tt(km) + ' km zur Schule und danach noch ' + m2 + ' m zum Sportplatz. Wie viele Meter läuft sie insgesamt?',
          schritte: [S('Kilometer in Meter', 'Wie viele Meter sind ' + tt(km) + ' km?', ganzzahl({ praefix: tz(km) + '\\,\\text{km}=', loesung: String(Math.round(km * 1000)), einheit: 'm' }))],
          ziel: ganzzahl({ titel: 'Addieren', frage: 'Addiere beide Strecken in Metern.', loesung: String(Math.round(km * 1000) + m2), einheit: 'm' }),
          tipps: ['Rechne zuerst alles in dieselbe Einheit um.', '1 km = 1000 m, also ' + tt(km) + ' km = ' + tt(Math.round(km * 1000)) + ' m.'],
          weg: [tz(Math.round(km * 1000)) + '+' + m2 + '=' + tz(Math.round(km * 1000) + m2)] });
      }
    ]
  });

  /* ================= 5.14 Gewichte und Geld ================= */
  A.thema('5.14', {
    kurz: 'Gewichtseinheiten: ' + m('1\\,\\text{t}=1000\\,\\text{kg}') + ', ' + m('1\\,\\text{kg}=1000\\,\\text{g}') + ', ' + m('1\\,\\text{g}=1000\\,\\text{mg}') + '. Die Umrechnungszahl ist immer 1000. Geld: ' + m('1\\,\\text{€}=100\\,\\text{ct}') + ', also ' + m('12{,}05\\,\\text{€}=1205\\,\\text{ct}') + '.',
    beispiel: { aufgabe: 'Wie viel Gramm sind 2,4 kg?', loesung: m('2{,}4\\cdot 1000=2400') + ', also 2400 g.' },
    arten: [
      function (st) {                          /* kg <-> g */
        var kg = ganz(1, 9) + ganz(1, 999) / 1000, g = Math.round(kg * 1000);
        return aufgabe(st, { text: 'Rechne in Gramm um.', gegeben: tz(kg) + '\\,\\text{kg}',
          schritte: [S('Umrechnungszahl', 'Wie viel Gramm sind 1 kg?', ganzzahl({ praefix: '1\\,\\text{kg}=', loesung: '1000', einheit: 'g' }))],
          ziel: ganzzahl({ titel: 'Umrechnen', frage: 'Multipliziere mit 1000: Das Komma rückt drei Stellen nach rechts.', praefix: tz(kg) + '\\,\\text{kg}=', loesung: String(g), einheit: 'g' }),
          tipps: ['Von kg nach g: mal 1000.', 'Fehlen Stellen, ergänze Nullen.'],
          weg: [tz(kg) + '\\cdot 1000=' + tz(g)] });
      },
      function (st) {                          /* ct -> € */
        var ct = ganz(105, 9999);
        return aufgabe(st, { text: 'Schreibe in Euro mit Komma.', gegeben: tz(ct) + '\\,\\text{ct}',
          schritte: [S('Ganze Euro', 'Wie viele ganze Euro stecken in ' + ct + ' ct?', ganzzahl({ loesung: String(Math.floor(ct / 100)), einheit: '€' })),
                     S('Restliche Cent', 'Wie viele Cent bleiben übrig?', ganzzahl({ loesung: String(ct % 100), einheit: 'ct' }))],
          ziel: dzahl({ titel: 'In Euro aufschreiben', frage: 'Schreibe den Betrag mit Komma.', loesung: ct / 100, einheit: '€' }),
          tipps: ['100 ct = 1 €. Die letzten beiden Ziffern sind die Cent.', 'Nach dem Komma stehen bei Euro immer zwei Stellen.'],
          weg: [tz(ct) + '\\,\\text{ct}=' + tz(ct / 100) + '\\,\\text{€}'] });
      },
      function (st) {                          /* t und kg addieren */
        var t = ganz(1, 6) + ganz(1, 9) / 10, kg = ganz(12, 95) * 10, ges = Math.round(t * 1000) + kg;
        return aufgabe(st, { text: 'Ein Lkw wiegt leer ' + tt(t) + ' t. Er wird mit ' + kg + ' kg beladen. Wie viel Kilogramm wiegt er dann?',
          schritte: [S('Tonnen in Kilogramm', 'Wie viel kg sind ' + tt(t) + ' t?', ganzzahl({ praefix: tz(t) + '\\,\\text{t}=', loesung: String(Math.round(t * 1000)), einheit: 'kg' }))],
          ziel: ganzzahl({ titel: 'Addieren', frage: 'Wie schwer ist der beladene Lkw?', loesung: String(ges), einheit: 'kg' }),
          tipps: ['1 t = 1000 kg.', 'Addiere ' + tt(Math.round(t * 1000)) + ' kg und ' + kg + ' kg.'],
          weg: [tz(Math.round(t * 1000)) + '+' + kg + '=' + tz(ges)] });
      }
    ]
  });

  /* ================= 5.15 Zeitspannen ================= */
  function uhrText(h, mi) { return h + ':' + (mi < 10 ? '0' : '') + mi + ' Uhr'; }
  A.thema('5.15', {
    kurz: 'Eine Zeitspanne berechnest du in Sprüngen: erst bis zur nächsten vollen Stunde, dann die vollen Stunden, dann die restlichen Minuten. Wichtig: ' + m('1\\,\\text{h}=60\\,\\text{min}') + ', ' + m('1\\,\\text{min}=60\\,\\text{s}') + ', ' + m('1\\,\\text{d}=24\\,\\text{h}') + '.',
    beispiel: { aufgabe: 'Wie lange dauert es von 8:45 Uhr bis 11:20 Uhr?', loesung: '8:45 → 9:00 sind 15 min, 9:00 → 11:00 sind 2 h, 11:00 → 11:20 sind 20 min. Zusammen 2 h 35 min.' },
    arten: [
      function (st) {                          /* Zeitspanne */
        var h1 = ganz(7, 14), m1 = ganz(1, 11) * 5, h2 = h1 + ganz(1, 4), m2 = ganz(0, 11) * 5;
        var bisVoll = 60 - m1, volle = h2 - h1 - 1, ges = bisVoll + volle * 60 + m2;
        return aufgabe(st, { text: 'Ein Ausflug beginnt um ' + uhrText(h1, m1) + ' und endet um ' + uhrText(h2, m2) + '. Wie lange dauert er?', bild: B.uhr({ h: h1, min: m1 }),
          schritte: [S('Bis zur vollen Stunde', 'Wie viele Minuten sind es von ' + uhrText(h1, m1) + ' bis ' + (h1 + 1) + ':00 Uhr?', ganzzahl({ loesung: String(bisVoll), einheit: 'min' })),
                     S('Volle Stunden', 'Wie viele volle Stunden liegen zwischen ' + (h1 + 1) + ':00 Uhr und ' + h2 + ':00 Uhr?', ganzzahl({ loesung: String(volle), einheit: 'h' }))],
          ziel: [ganzzahl({ titel: 'Stunden der Dauer', frage: 'Fasse alles zusammen. Wie viele ganze Stunden dauert der Ausflug?', loesung: String(Math.floor(ges / 60)), einheit: 'h' }),
                 ganzzahl({ titel: 'Minuten der Dauer', frage: 'Und wie viele Minuten kommen noch dazu?', loesung: String(ges % 60), einheit: 'min' })],
          tipps: ['Rechne in Sprüngen: bis zur vollen Stunde, volle Stunden, Restminuten.', 'Zusammen sind es ' + bisVoll + ' min + ' + volle + ' h + ' + m2 + ' min. 60 min sind 1 h.'],
          weg: [{ text: bisVoll + ' min + ' + volle + ' h + ' + m2 + ' min = ' + Math.floor(ges / 60) + ' h ' + (ges % 60) + ' min' }] });
      },
      function (st) {                          /* Endzeitpunkt */
        var h1 = ganz(8, 15), m1 = ganz(0, 11) * 5, dh = ganz(1, 3), dm = ganz(1, 11) * 5, ende = h1 * 60 + m1 + dh * 60 + dm;
        return aufgabe(st, { text: 'Ein Film beginnt um ' + uhrText(h1, m1) + ' und dauert ' + dh + ' h ' + dm + ' min. Wann endet er?',
          schritte: [S('Stunden dazurechnen', 'Wie spät ist es nach ' + dh + ' h? Gib nur die Stunde an.', ganzzahl({ loesung: String(h1 + dh), einheit: 'Uhr (' + (m1 < 10 ? '0' : '') + m1 + ' min)' })),
                     S('Minuten dazurechnen', 'Addiere ' + dm + ' min zu ' + m1 + ' min. Wie viele Minuten sind das?', ganzzahl({ praefix: m1 + '+' + dm + '=', loesung: String(m1 + dm), einheit: 'min' }))],
          ziel: [ganzzahl({ titel: 'Stunde der Endzeit', frage: 'Um wie viel Uhr endet der Film? Gib die Stunde an. Denk daran: 60 min sind 1 h.', loesung: String(Math.floor(ende / 60)), einheit: 'Uhr' }),
                 ganzzahl({ titel: 'Minuten der Endzeit', frage: 'Gib die Minuten an.', loesung: String(ende % 60), einheit: 'min' })],
          tipps: ['Addiere erst die Stunden, dann die Minuten.', 'Werden es 60 Minuten oder mehr, wird daraus eine Stunde mehr.'],
          weg: [{ text: 'Ende: ' + uhrText(Math.floor(ende / 60), ende % 60) }] });
      },
      function (st) {                          /* umrechnen */
        var art = aus([['d', 'h', 24, 'Tage', 'Stunden'], ['h', 'min', 60, 'Stunden', 'Minuten'], ['min', 's', 60, 'Minuten', 'Sekunden']]), a = ganz(2, 7), b = ganz(1, art[2] - 1);
        return aufgabe(st, { text: 'Rechne in ' + art[4] + ' um.', gegeben: a + '\\,\\text{' + art[0] + '}\\;' + b + '\\,\\text{' + art[1] + '}',
          schritte: [S(art[3] + ' umrechnen', 'Wie viele ' + art[4] + ' sind ' + a + ' ' + art[3] + '?', ganzzahl({ praefix: a + '\\cdot ' + art[2] + '=', loesung: String(a * art[2]), einheit: art[1] }))],
          ziel: ganzzahl({ titel: 'Zusammenrechnen', frage: 'Addiere den Rest.', loesung: String(a * art[2] + b), einheit: art[1] }),
          tipps: ['1 ' + art[0] + ' = ' + art[2] + ' ' + art[1] + '.', 'Rechne ' + a + ' · ' + art[2] + ' + ' + b + '.'],
          weg: [a + '\\cdot ' + art[2] + '+' + b + '=' + (a * art[2] + b)] });
      }
    ]
  });

  /* ================= 5.16 Brüche ================= */
  A.thema('5.16', {
    kurz: 'Ein Bruch beschreibt einen Anteil. Der Nenner (unten) sagt, in wie viele gleich große Teile das Ganze geteilt wird. Der Zähler (oben) sagt, wie viele Teile du nimmst. ' + m('\\frac{3}{4}') + ' von 20 € berechnest du so: 20 € : 4 = 5 €, dann 5 € · 3 = 15 €.',
    beispiel: { aufgabe: 'Wie viel sind ' + m('\\frac{2}{5}') + ' von 30 Schülern?', loesung: m('30:5=6') + ', ' + m('6\\cdot 2=12') + '. Also 12 Schüler.' },
    arten: [
      function (st) {                          /* Anteil ablesen */
        var art = aus(['rechteck', 'kreis']), n = art === 'kreis' ? aus([3, 4, 5, 6, 8]) : aus([3, 4, 5, 6, 8, 10]), k = ganz(1, n - 1);
        return aufgabe(st, { text: 'Welcher Anteil ist gefärbt? Gib ihn als Bruch an.', bild: B.bruchteil({ art: art, teile: n, gefaerbt: k }),
          schritte: [S('Nenner bestimmen', 'In wie viele gleich große Teile ist das Ganze geteilt?', ganzzahl({ loesung: String(n), einheit: 'Teile' })),
                     S('Zähler bestimmen', 'Wie viele Teile sind gefärbt?', ganzzahl({ loesung: String(k), einheit: 'Teile' }))],
          ziel: H.zahl({ titel: 'Bruch aufschreiben', frage: 'Schreibe den Anteil als Bruch: Zähler oben, Nenner unten.', praefix: '', bausteine: ['bruch'], form: ['alsBruch'], loesung: '\\frac{' + k + '}{' + n + '}' }),
          tipps: ['Der Nenner ist die Anzahl aller Teile.', 'Der Zähler ist die Anzahl der gefärbten Teile.'],
          weg: ['\\frac{' + k + '}{' + n + '}'] });
      },
      function (st) {                          /* Bruchteil von einer Größe */
        var n = aus([2, 3, 4, 5, 6, 8, 10]), k = ganz(1, n - 1), ein = ganz(2, 12), g = n * ein, gr = aus([['€', 'Euro'], ['m', 'Meter'], ['kg', 'Kilogramm'], ['min', 'Minuten']]);
        return aufgabe(st, { text: 'Berechne ' + m('\\frac{' + k + '}{' + n + '}') + ' von ' + g + ' ' + gr[0] + '.',
          schritte: [S('Ein Teil', 'Teile das Ganze durch den Nenner.', ganzzahl({ praefix: g + ':' + n + '=', loesung: String(ein), einheit: gr[0] }))],
          ziel: ganzzahl({ titel: 'Mit dem Zähler malnehmen', frage: 'Nimm das Ergebnis mal den Zähler.', praefix: ein + '\\cdot ' + k + '=', loesung: String(ein * k), einheit: gr[0] }),
          tipps: ['Erst durch den Nenner teilen, dann mit dem Zähler malnehmen.', m('\\frac{1}{' + n + '}') + ' von ' + g + ' ' + gr[0] + ' sind ' + ein + ' ' + gr[0] + '.'],
          weg: [g + ':' + n + '=' + ein, ein + '\\cdot ' + k + '=' + (ein * k)] });
      },
      function (st) {                          /* vom Teil zum Ganzen */
        var n = aus([3, 4, 5, 6, 8, 10]), ein = ganz(2, 9), g = n * ein;
        return aufgabe(st, { text: m('\\frac{1}{' + n + '}') + ' einer Klasse fährt mit dem Bus. Das sind ' + ein + ' Kinder. Wie viele Kinder hat die Klasse?',
          schritte: [S('Wie viele Teile hat das Ganze?', 'Aus wie vielen solchen Teilen besteht die ganze Klasse?', ganzzahl({ loesung: String(n), einheit: 'Teile' }))],
          ziel: ganzzahl({ titel: 'Ganzes berechnen', frage: 'Wie viele Kinder sind es insgesamt?', praefix: ein + '\\cdot ' + n + '=', loesung: String(g), einheit: 'Kinder' }),
          tipps: ['Das Ganze besteht aus ' + n + ' gleich großen Teilen.', 'Ein Teil sind ' + ein + ' Kinder. Rechne ' + ein + ' · ' + n + '.'],
          weg: [ein + '\\cdot ' + n + '=' + g] });
      }
    ]
  });

  /* ================= Ergänzung 29.12.2026: Schrägbilder (Checkliste Klasse 6, Nr. 12) ================= */
  A.THEMEN['5.12'].kurz += ' Ein <b>Schrägbild</b> auf Karopapier zeichnest du so: Vorne sind 1 cm immer 2 Kästchen. Kanten nach hinten zeichnest du schräg durch die Kästchen: 1 cm ist dann 1 Kästchen schräg. Verdeckte Kanten sind gestrichelt.';
  function kaestchen(titel, frage, n) { return ganzzahl({ titel: titel, frage: frage, loesung: String(n), einheit: 'Kästchen' }); }
  A.THEMEN['5.12'].arten.push(function (st) {   /* Schrägbild zeichnen: Kästchen berechnen */
    var wuerfel = muenze(0.4), a = ganz(2, 5), b = wuerfel ? a : ganz(1, 4), c = wuerfel ? a : ganz(1, 4);
    return aufgabe(st, { text: 'Zeichne ' + (wuerfel ? 'einen Würfel mit der Kantenlänge ' + a + ' cm' : 'einen Quader, der ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch ist,') + ' als Schrägbild auf Karopapier. Wie viele Kästchen brauchst du für die Kanten?',
      schritte: [S('Kästchen für 1 cm vorne', 'Wie viele Kästchen auf Karopapier sind 1 cm lang?', ganzzahl({ loesung: '2', einheit: 'Kästchen' }))],
      ziel: [kaestchen('Länge vorne', 'Wie viele Kästchen ist die vordere Fläche lang?', 2 * a), kaestchen('Höhe vorne', 'Wie viele Kästchen ist die vordere Fläche hoch?', 2 * c),
             kaestchen('Kanten nach hinten', 'Durch wie viele Kästchen gehen die schrägen Kanten nach hinten?', b)],
      tipps: ['Vorne zeichnest du in echter Größe: 1 cm sind 2 Kästchen.', 'Nach hinten: 1 cm ist 1 Kästchen schräg.'],
      weg: [{ text: 'Länge vorne: ' + a + ' · 2 = ' + 2 * a + ' Kästchen. Höhe vorne: ' + c + ' · 2 = ' + 2 * c + ' Kästchen. Nach hinten: ' + b + ' Kästchen schräg.' }, { text: B.karoQuader({ a: a, b: b, c: c }) }] });
  }, function (st) {                            /* Schrägbild lesen */
    var a = ganz(2, 5), b = ganz(1, 4), c = ganz(1, 4);
    return aufgabe(st, { text: 'Der Quader ist als Schrägbild auf Karopapier gezeichnet. Vorne sind 2 Kästchen 1 cm, nach hinten ist 1 Kästchen schräg 1 cm. Wie groß ist er in Wirklichkeit?', bild: B.karoQuader({ a: a, b: b, c: c }),
      schritte: [S('Vorne zählen', 'Wie viele Kästchen ist die vordere Fläche lang?', ganzzahl({ loesung: String(2 * a), einheit: 'Kästchen' })),
                 S('Schräge Kante zählen', 'Durch wie viele Kästchen geht eine schräge Kante nach hinten?', ganzzahl({ loesung: String(b), einheit: 'Kästchen' }))],
      ziel: [ganzzahl({ titel: 'Länge', frage: 'Wie lang ist der Quader?', loesung: String(a), einheit: 'cm' }), ganzzahl({ titel: 'Breite', frage: 'Wie breit ist der Quader, also von vorne nach hinten?', loesung: String(b), einheit: 'cm' }),
             ganzzahl({ titel: 'Höhe', frage: 'Wie hoch ist der Quader?', loesung: String(c), einheit: 'cm' })],
      tipps: ['Zähle die Kästchen vorne und teile durch 2.', 'Bei den schrägen Kanten ist jedes Kästchen 1 cm.'],
      weg: [{ text: 'Länge: ' + 2 * a + ' : 2 = ' + a + ' cm. Breite: ' + b + ' Kästchen schräg, also ' + b + ' cm. Höhe: ' + 2 * c + ' : 2 = ' + c + ' cm.' }] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
