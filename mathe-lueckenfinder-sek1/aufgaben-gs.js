/* Aufgaben – Grundschul-Basis GS1 bis GS8 und gemeinsame Helfer für alle Sek-I-Dateien (A.S1).
   Jede Aufgabenart gibt es in drei Stufen: Schritt für Schritt, mit Plan, allein (siehe H.aufgabe in aufgaben-kern.js). */
(function (A, B) {
  'use strict';
  var H = A.H, ganz = H.ganz, aus = H.aus, mische = H.mische, muenze = H.muenze, runde = H.runde, m = H.m,
      zahl = H.zahl, wahl = H.wahl, S = H.schritt, aufgabe = H.aufgabe;

  /* ================= Gemeinsame Helfer ================= */
  /* Zahl als TeX mit Tausenderlücken ab 10 000 und Dezimalkomma: tz(1234567.5) -> 1\,234\,567{,}5 */
  function gruppen(s, tr) { return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, tr) : s; }
  function tz(x, st) {
    var w = runde(x, st === undefined ? 6 : st), neg = w < 0, t = String(Math.abs(w)).split('.');
    return (neg ? '-' : '') + gruppen(t[0], '\\,') + (t[1] ? '{,}' + t[1] : '');
  }
  /* dieselbe Zahl als Fließtext: 1 234 567,5 (schmale Leerzeichen) */
  function tt(x, st) {
    var w = runde(x, st === undefined ? 6 : st), neg = w < 0, t = String(Math.abs(w)).split('.');
    return (neg ? '−' : '') + gruppen(t[0], ' ') + (t[1] ? ',' + t[1] : '');
  }
  function ganzzahl(o) { if (o.praefix === undefined) o.praefix = ''; o.bausteine = o.bausteine || []; o.form = o.form || ['nurZahl']; return zahl(o); }
  /* Dezimalzahl als Ergebnis: kein Bruch erlaubt */
  function dzahl(o) { if (o.praefix === undefined) o.praefix = ''; o.bausteine = o.bausteine || []; o.form = o.form || ['nurZahl']; if (typeof o.loesung === 'number') o.loesung = tz(o.loesung); return zahl(o); }
  /* Bruch als Ergebnis (gekürzt, als ein Bruch) */
  function bzahl(o) { if (o.praefix === undefined) o.praefix = ''; o.bausteine = o.bausteine || ['bruch']; o.form = o.form || ['alsBruch', 'gekuerzt']; return zahl(o); }
  /* gerundetes Ergebnis mit Toleranz (st Nachkommastellen) */
  function rund(o, st) { st = st === undefined ? 2 : st; if (o.praefix === undefined) o.praefix = ''; o.loesung = tz(o.loesung, st); o.toleranz = 0.6 * Math.pow(10, -st); o.bausteine = o.bausteine || []; o.form = o.form || ['nurZahl']; return zahl(o); }
  function jaNein(ja) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }); }
  function texte(liste, richtig) { return wahl({ optionen: liste.map(function (t, i) { return { html: t, ok: i === richtig }; }) }); }
  function textWahl(liste, richtig) { return wahl({ festeReihenfolge: true, optionen: liste.map(function (t, i) { return { html: t, ok: i === richtig }; }) }); }

  /* Zahlwörter bis unter eine Milliarde */
  var EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  var ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function u100(n) { return n < 20 ? EIN[n] : (n % 10 ? EIN[n % 10] + 'und' : '') + ZEHN[Math.floor(n / 10)]; }
  function u1000(n) { var h = Math.floor(n / 100); return (h ? EIN[h] + 'hundert' : '') + u100(n % 100); }
  function zahlwort(n) {
    if (n === 0) return 'null';
    var mio = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, r = n % 1000, s = '';
    if (mio) s += (mio === 1 ? 'eine Million' : u1000(mio) + ' Millionen') + (t || r ? ' ' : '');
    if (t) s += u1000(t) + 'tausend';
    if (r) s += u1000(r);
    if (r % 100 === 1) s += 's';
    return s;
  }

  /* Schriftliches Rechnen stellenweise: liefert Schritte für jede Stelle (Einer zuerst) */
  var STELLE = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Millionen'];
  function spaltenAdd(a, b) {
    var l = [], ue = 0, i = 0, x = a, y = b;
    while (x > 0 || y > 0 || ue) {
      var za = x % 10, zb = y % 10, s = za + zb + ue;
      l.push({ stelle: STELLE[i] || (i + 1) + '. Stelle', rechnung: za + '+' + zb + (ue ? '+' + ue : ''), summe: s, ziffer: s % 10, ue: Math.floor(s / 10), alt: ue });
      ue = Math.floor(s / 10); x = Math.floor(x / 10); y = Math.floor(y / 10); i++;
    }
    return l;
  }
  /* Schriftliche Rechnung untereinander als HTML-Tabelle (Ziffern stellengerecht) */
  function schriftlich(zahlen, op) {
    var breite = Math.max.apply(null, zahlen.map(function (z) { return String(z).length; })) + 1;
    return '<table class="schriftlich">' + zahlen.map(function (z, i) {
      var t = String(z), zellen = [];
      for (var k = 0; k < breite; k++) { var j = k - (breite - t.length); zellen.push(j >= 0 ? t[j] : (k === 0 && i === zahlen.length - 1 && op ? op : '')); }
      return '<tr' + (i === zahlen.length - 1 ? ' class="strich"' : '') + '>' + zellen.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '<tr>' + new Array(breite + 1).join('<td>&nbsp;</td>') + '</tr></table>';
  }
  /* Stellenwerttafel: kopf = ['T','H','Z','E'], zeilen = [[3,0,4,7], …] */
  function stellenTafel(kopf, zeilen) {
    return '<table class="tafel stellen"><tr>' + kopf.map(function (k) { return '<th>' + k + '</th>'; }).join('') + '</tr>' +
      zeilen.map(function (z) { return '<tr>' + z.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }

  A.S1 = { rund: rund, tz: tz, tt: tt, ganzzahl: ganzzahl, dzahl: dzahl, bzahl: bzahl, jaNein: jaNein, texte: texte, textWahl: textWahl, zahlwort: zahlwort, spaltenAdd: spaltenAdd, STELLE: STELLE, B: B, schriftlich: schriftlich, stellenTafel: stellenTafel };

  /* ================= GS1 Stellenwerte ================= */
  var STW = [['E', 'Einer', 1], ['Z', 'Zehner', 10], ['H', 'Hunderter', 100], ['T', 'Tausender', 1000], ['ZT', 'Zehntausender', 10000], ['HT', 'Hunderttausender', 100000]];
  function zufallszahl(stellen, nullen) {
    var z = [ganz(1, 9)];
    for (var i = 1; i < stellen; i++) z.push(nullen && muenze(0.25) ? 0 : ganz(0, 9));
    return +z.join('');
  }
  A.thema('GS1', {
    kurz: 'In unserem Zahlsystem hat jede Ziffer einen Stellenwert. Von rechts nach links: Einer (E), Zehner (Z), Hunderter (H), Tausender (T), Zehntausender (ZT), Hunderttausender (HT). Zehn von einer Stelle ergeben eins der nächsten Stelle. Große Zahlen schreibst du in Dreiergruppen von rechts: ' + m('345\\,072') + '.',
    beispiel: { aufgabe: 'Welchen Wert hat die Ziffer 5 in ' + m('45\\,310') + '?', loesung: 'Die 5 steht an der Tausenderstelle. Sie bedeutet 5 Tausender, also ' + m('5\\,000') + '.' },
    arten: [
      function (st) {                          /* Zahl aus Stellenwerttafel */
        var n = ganz(4, 6), zahlv = zufallszahl(n, true), ziff = String(zahlv).split('').reverse().map(Number);
        var kopf = [], zeile = [];
        for (var i = n - 1; i >= 0; i--) { kopf.push(STW[i][0]); zeile.push(String(ziff[i])); }
        var hoechste = STW[n - 1][1];
        return aufgabe(st, { text: 'Welche Zahl steht in der Stellenwerttafel? Schreibe sie mit Ziffern.', bild: stellenTafel(kopf, [zeile]),
          schritte: [
            S('Höchste Stelle finden', 'Ganz links steht die höchste Stelle. Wie viele ' + hoechste + ' hat die Zahl?', ganzzahl({ praefix: '', loesung: String(ziff[n - 1]), einheit: hoechste })),
            S('Anzahl der Stellen bestimmen', 'Wie viele Ziffern hat die Zahl? Auch eine 0 zählt mit.', ganzzahl({ praefix: '', loesung: String(n), einheit: 'Ziffern' }))
          ],
          ziel: ganzzahl({ titel: 'Zahl aufschreiben', frage: 'Schreibe die Ziffern von links nach rechts ab. Bei einer leeren Stelle steht 0.', loesung: String(zahlv) }),
          tipps: ['Lies die Tafel von links nach rechts: ' + STW.slice(0, n).reverse().map(function (s) { return s[0]; }).join(', ') + '.', 'Jede Spalte ist genau eine Ziffer der Zahl.'],
          weg: [tz(zahlv)] });
      },
      function (st) {                          /* Zerlegung zusammensetzen */
        var n = ganz(4, 6), teile = [], wert = 0;
        for (var i = n - 1; i >= 0; i--) { var d = i === n - 1 ? ganz(1, 9) : (muenze(0.3) ? 0 : ganz(1, 9)); if (d) { teile.push([d, STW[i]]); wert += d * STW[i][2]; } }
        var gegeben = teile.map(function (t) { return t[0] + '\\,\\text{' + t[1][0] + '}'; }).join('+');
        var erster = teile[0], luecke = n - 1 - teile.length > 0 || teile.length < n;
        return aufgabe(st, { text: 'Schreibe die Zahl mit Ziffern. (' + STW.slice(0, n).reverse().map(function (s) { return s[0] + ' = ' + s[1]; }).join(', ') + ')', gegeben: gegeben,
          schritte: [
            S('Wert des ersten Teils berechnen', 'Wie viel sind ' + erster[0] + ' ' + erster[1][1] + '?', ganzzahl({ praefix: erster[0] + '\\,\\text{' + erster[1][0] + '}=', loesung: String(erster[0] * erster[1][2]) })),
            S('Fehlende Stellen prüfen', 'Fehlt in der Zerlegung eine Stelle? Dann steht dort in der Zahl eine 0.', jaNein(teile.length < n))
          ],
          ziel: ganzzahl({ titel: 'Zahl aufschreiben', frage: 'Setze alle Teile zu einer Zahl zusammen.', loesung: String(wert) }),
          tipps: ['Schreibe die Zahl in eine Stellenwerttafel. Jede fehlende Stelle bekommt eine 0.', 'Addiere die Werte: ' + teile.map(function (t) { return tt(t[0] * t[1][2]); }).join(' + ') + '.'],
          weg: [teile.map(function (t) { return tz(t[0] * t[1][2]); }).join('+') + '=' + tz(wert)] });
        void luecke;
      },
      function (st) {                          /* Wert einer Ziffer */
        var n = ganz(5, 6), zahlv, ziff, pos;
        do { zahlv = zufallszahl(n, false); ziff = String(zahlv).split('').reverse().map(Number); pos = ganz(1, n - 1); }
        while (ziff.filter(function (z) { return z === ziff[pos]; }).length > 1 || ziff[pos] === 0);
        var d = ziff[pos];
        return aufgabe(st, { text: 'Welchen Wert hat die Ziffer ' + d + ' in der Zahl?', gegeben: tz(zahlv),
          schritte: [
            S('Stelle bestimmen', 'An welcher Stelle steht die ' + d + '? Zähle von rechts: Einer, Zehner, Hunderter, …', textWahl(STW.slice(0, n).map(function (s) { return s[1]; }), pos))
          ].concat([S('Bedeutung aufschreiben', 'Die ' + d + ' bedeutet ' + d + ' ' + STW[pos][1] + '. Wie viel ist ein ' + STW[pos][1].replace(/er$/, 'er') + '?', ganzzahl({ praefix: '1\\,\\text{' + STW[pos][0] + '}=', loesung: String(STW[pos][2]) }))]),
          ziel: ganzzahl({ titel: 'Wert angeben', frage: 'Welchen Wert hat die Ziffer ' + d + '?', loesung: String(d * STW[pos][2]) }),
          tipps: ['Zähle die Stellen von rechts ab: Die rechte Ziffer sind die Einer.', 'Die ' + d + ' steht an der ' + STW[pos][1] + 'stelle. Ihr Wert ist ' + d + ' · ' + tt(STW[pos][2]) + '.'],
          weg: [d + '\\cdot ' + tz(STW[pos][2]) + '=' + tz(d * STW[pos][2])] });
      }
    ]
  });

  /* ================= GS2 Kopfrechnen Plus und Minus ================= */
  A.thema('GS2', {
    kurz: 'Beim Kopfrechnen zerlegst du eine Zahl in Zehner und Einer und rechnest in Teilschritten. Beim Plus erst die Zehner, dann die Einer. Beim Minus genauso. Beim Ergänzen rechnest du erst bis zum nächsten vollen Zehner oder Hunderter.',
    beispiel: { aufgabe: 'Rechne ' + m('47+38') + '.', loesung: m('47+30=77') + ', dann ' + m('77+8=85') + '.' },
    arten: [
      function (st) {                          /* zweistellig plus zweistellig */
        var a = ganz(15, 79), b = ganz(12, 59), z = Math.floor(b / 10) * 10, e = b % 10;
        if (e === 0) e = 7, b = z + 7;
        return aufgabe(st, { text: 'Rechne im Kopf.', gegeben: a + '+' + b,
          schritte: [S('Zehner addieren', 'Addiere zuerst die Zehner von ' + b + '.', ganzzahl({ praefix: a + '+' + z + '=', loesung: String(a + z) })),
                     S('Einer addieren', 'Addiere jetzt die Einer.', ganzzahl({ praefix: (a + z) + '+' + e + '=', loesung: String(a + b) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Wie lautet das Ergebnis?', praefix: a + '+' + b + '=', loesung: String(a + b) }),
          tipps: ['Zerlege ' + b + ' in ' + z + ' und ' + e + '.', 'Rechne ' + a + ' + ' + z + ' und dann + ' + e + '.'],
          weg: [a + '+' + z + '=' + (a + z), (a + z) + '+' + e + '=' + (a + b)] });
      },
      function (st) {                          /* dreistellig minus zweistellig */
        var a = ganz(120, 980), b = ganz(13, 89), z = Math.floor(b / 10) * 10, e = b % 10;
        if (e === 0) e = 4, b = z + 4;
        return aufgabe(st, { text: 'Rechne im Kopf.', gegeben: a + '-' + b,
          schritte: [S('Zehner abziehen', 'Ziehe zuerst die Zehner von ' + b + ' ab.', ganzzahl({ praefix: a + '-' + z + '=', loesung: String(a - z) })),
                     S('Einer abziehen', 'Ziehe jetzt die Einer ab.', ganzzahl({ praefix: (a - z) + '-' + e + '=', loesung: String(a - b) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Wie lautet das Ergebnis?', praefix: a + '-' + b + '=', loesung: String(a - b) }),
          tipps: ['Zerlege ' + b + ' in ' + z + ' und ' + e + '.', 'Rechne ' + a + ' − ' + z + ' und dann − ' + e + '.'],
          weg: [a + '-' + z + '=' + (a - z), (a - z) + '-' + e + '=' + (a - b)] });
      },
      function (st) {                          /* ergänzen bis 1000 */
        var ziel = aus([100, 1000, 1000]), a = ziel === 100 ? ganz(11, 89) : ganz(11, 98) * 10 + (muenze(0.4) ? ganz(1, 9) : 0);
        if (a % (ziel === 100 ? 10 : 100) === 0) a += ziel === 100 ? 3 : 30;
        var schrittw = ziel === 100 ? 10 : 100, voll = Math.ceil(a / schrittw) * schrittw;
        return aufgabe(st, { text: 'Ergänze bis ' + ziel + '. Welche Zahl fehlt?', gegeben: a + '+\\square=' + ziel,
          schritte: [S('Bis zum nächsten vollen ' + (ziel === 100 ? 'Zehner' : 'Hunderter'), 'Wie viel fehlt von ' + a + ' bis ' + voll + '?', ganzzahl({ praefix: a + '+\\square=' + voll + '\\quad\\square=', loesung: String(voll - a) })),
                     S('Den Rest bis ' + ziel, 'Wie viel fehlt von ' + voll + ' bis ' + ziel + '?', ganzzahl({ praefix: voll + '+\\square=' + ziel + '\\quad\\square=', loesung: String(ziel - voll) }))],
          ziel: ganzzahl({ titel: 'Beide Teile addieren', frage: 'Addiere die beiden Teile. Das ist die fehlende Zahl.', praefix: '\\square=', loesung: String(ziel - a) }),
          tipps: ['Rechne in zwei Sprüngen: erst bis ' + voll + ', dann bis ' + ziel + '.', 'Du kannst auch rechnen: ' + ziel + ' − ' + a + '.'],
          weg: [(voll - a) + '+' + (ziel - voll) + '=' + (ziel - a)] });
      }
    ]
  });

  /* ================= GS3 Einmaleins und Teilen ================= */
  A.thema('GS3', {
    kurz: 'Das Einmaleins kannst du dir aus leichten Kernaufgaben herleiten: ' + m('7\\cdot 8') + ' ist ' + m('5\\cdot 8') + ' plus ' + m('2\\cdot 8') + '. Teilen ist die Umkehrung: ' + m('56:8=7') + ', weil ' + m('7\\cdot 8=56') + '. Geht es nicht auf, bleibt ein Rest: ' + m('30:7=4') + ' Rest 2.',
    beispiel: { aufgabe: 'Rechne ' + m('47:6') + '.', loesung: m('7\\cdot 6=42') + ', es bleiben 5 übrig. Also ' + m('47:6=7') + ' Rest 5.' },
    arten: [
      function (st) {                          /* Malaufgabe aus Kernaufgaben */
        var a = ganz(6, 9), b = ganz(3, 9);
        return aufgabe(st, { text: 'Rechne mit einer Kernaufgabe.', gegeben: a + '\\cdot ' + b,
          schritte: [S('Kernaufgabe mit 5', 'Rechne zuerst ' + m('5\\cdot ' + b) + '.', ganzzahl({ praefix: '5\\cdot ' + b + '=', loesung: String(5 * b) })),
                     S('Den Rest dazurechnen', 'Rechne jetzt ' + m((a - 5) + '\\cdot ' + b) + '.', ganzzahl({ praefix: (a - 5) + '\\cdot ' + b + '=', loesung: String((a - 5) * b) }))],
          ziel: ganzzahl({ titel: 'Teilergebnisse addieren', frage: 'Addiere beide Ergebnisse.', praefix: a + '\\cdot ' + b + '=', loesung: String(a * b) }),
          tipps: [m(a + '\\cdot ' + b) + ' ist dasselbe wie ' + m('5\\cdot ' + b) + ' plus ' + m((a - 5) + '\\cdot ' + b) + '.', 'Rechne ' + (5 * b) + ' + ' + ((a - 5) * b) + '.'],
          weg: [(5 * b) + '+' + ((a - 5) * b) + '=' + (a * b)] });
      },
      function (st) {                          /* Teilen mit Umkehraufgabe */
        var b = ganz(3, 9), q = ganz(3, 10), a = b * q;
        return aufgabe(st, { text: 'Rechne. Nutze die Umkehraufgabe.', gegeben: a + ':' + b,
          schritte: [S('Umkehraufgabe aufschreiben', 'Welche Zahl mal ' + b + ' ergibt ' + a + '?', ganzzahl({ praefix: '\\square\\cdot ' + b + '=' + a + '\\quad\\square=', loesung: String(q) })),
                     S('Probe rechnen', 'Prüfe: Wie viel ist ' + m(q + '\\cdot ' + b) + '?', ganzzahl({ praefix: q + '\\cdot ' + b + '=', loesung: String(a) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Wie lautet das Ergebnis der Geteiltaufgabe?', praefix: a + ':' + b + '=', loesung: String(q) }),
          tipps: ['Teilen ist die Umkehrung vom Malnehmen.', 'Suche in der ' + b + 'er-Reihe die Zahl ' + a + '.'],
          weg: [q + '\\cdot ' + b + '=' + a, a + ':' + b + '=' + q] });
      },
      function (st) {                          /* Teilen mit Rest */
        var b = ganz(3, 9), q = ganz(3, 9), r = ganz(1, b - 1), a = b * q + r;
        return aufgabe(st, { text: 'Teile mit Rest.', gegeben: a + ':' + b,
          schritte: [S('Passende Malaufgabe finden', 'Welche Zahl aus der ' + b + 'er-Reihe ist am nächsten unter ' + a + '?', ganzzahl({ praefix: '', loesung: String(b * q) }))],
          ziel: [ganzzahl({ titel: 'Ergebnis angeben', frage: 'Wie oft passt die ' + b + ' ganz in ' + a + '?', praefix: a + ':' + b + '=', loesung: String(q) }),
                 ganzzahl({ titel: 'Rest angeben', frage: 'Wie viel bleibt übrig?', praefix: '\\text{Rest }', loesung: String(r) })],
          tipps: ['Gehe die ' + b + 'er-Reihe durch, bis du über ' + a + ' kommst. Nimm die Zahl davor.', m(q + '\\cdot ' + b + '=' + (b * q)) + '. Von ' + a + ' bleiben dann noch ' + r + ' übrig.'],
          weg: [q + '\\cdot ' + b + '=' + (b * q), a + '-' + (b * q) + '=' + r, a + ':' + b + '=' + q + '\\text{ Rest }' + r] });
      }
    ]
  });

  /* ================= GS4 Schriftlich addieren und subtrahieren ================= */
  function addSchritte(a, b) {
    return spaltenAdd(a, b).filter(function (s, i, l) { return i < l.length; }).map(function (s) {
      return S(s.stelle + ' addieren', 'Rechne die ' + s.stelle + (s.alt ? ' mit dem Übertrag ' + s.alt : '') + '. Gib die ganze Summe an.', ganzzahl({ praefix: s.rechnung + '=', loesung: String(s.summe) }));
    });
  }
  A.S1.addSchritte = addSchritte;
  A.thema('GS4', {
    kurz: 'Beim schriftlichen Rechnen schreibst du die Zahlen stellengerecht untereinander: Einer unter Einer, Zehner unter Zehner. Du rechnest von rechts nach links. Wird eine Summe 10 oder größer, schreibst du die Einerziffer hin und merkst dir den Übertrag für die nächste Stelle.',
    beispiel: { aufgabe: 'Rechne schriftlich ' + m('457+386') + '.', loesung: 'Einer: 7 + 6 = 13, schreibe 3, Übertrag 1. Zehner: 5 + 8 + 1 = 14, schreibe 4, Übertrag 1. Hunderter: 4 + 3 + 1 = 8. Ergebnis: ' + m('843') + '.' },
    arten: [
      function (st) {                          /* schriftlich addieren */
        var a = ganz(1200, 8999), b = ganz(300, 8999 - Math.min(a, 8000));
        var sp = spaltenAdd(a, b);
        return aufgabe(st, { text: 'Rechne schriftlich.', bild: schriftlich([a, b], '+'),
          schritte: addSchritte(a, b).slice(0, 2),
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Rechne alle Stellen bis zum Ende und gib das Ergebnis an.', praefix: a + '+' + b + '=', loesung: String(a + b) }),
          tipps: ['Beginne rechts bei den Einern. Ist eine Summe 10 oder mehr, schreibe nur die Einerziffer und nimm 1 als Übertrag mit.', 'Einer: ' + sp[0].rechnung.replace(/\+/g, ' + ') + ' = ' + sp[0].summe + '.'],
          weg: sp.map(function (s) { return { text: s.stelle + ': ' + s.rechnung.replace(/\+/g, ' + ') + ' = ' + s.summe + (s.summe >= 10 ? ', schreibe ' + s.ziffer + ', Übertrag ' + s.ue : '') + '.' }; }).concat([a + '+' + b + '=' + (a + b)]) });
      },
      function (st) {                          /* schriftlich subtrahieren */
        var a = ganz(2000, 9999), b = ganz(300, a - 200), d = a - b;
        var e1 = a % 10, e2 = b % 10, borg = e1 < e2;
        return aufgabe(st, { text: 'Rechne schriftlich.', bild: schriftlich([a, b], '−'),
          schritte: [S('Einer rechnen', 'Rechne an der Einerstelle. ' + (borg ? 'Hier musst du einen Zehner entbündeln, also mit ' + (e1 + 10) + ' rechnen.' : '') + ' Welche Ziffer kommt an die Einerstelle?', ganzzahl({ praefix: (borg ? e1 + 10 : e1) + '-' + e2 + '=', loesung: String((borg ? e1 + 10 : e1) - e2) })),
                     S('Probe vorbereiten', 'Zur Probe rechnest du rückwärts: Ergebnis plus ' + b + ' muss ' + a + ' sein. Wie heißt die Einerziffer von ' + a + '?', ganzzahl({ praefix: '', loesung: String(e1) }))],
          ziel: ganzzahl({ titel: 'Ergebnis aufschreiben', frage: 'Rechne alle Stellen und gib das Ergebnis an.', praefix: a + '-' + b + '=', loesung: String(d) }),
          tipps: ['Beginne rechts bei den Einern. Ist die obere Ziffer zu klein, entbündle: Nimm einen von der nächsten Stelle.', 'Mach die Probe mit Plus: ' + tt(d) + ' + ' + tt(b) + ' muss ' + tt(a) + ' ergeben.'],
          weg: [a + '-' + b + '=' + d, { text: 'Probe: ' + tt(d) + ' + ' + tt(b) + ' = ' + tt(a) + '.' }] });
      },
      function (st) {                          /* Sachaufgabe */
        var p1 = ganz(120, 480), p2 = ganz(150, 520), budget = Math.ceil((p1 + p2) / 100) * 100 + aus([0, 100, 200]);
        var dinge = aus([['Fahrrad', 'Helm'], ['Tablet', 'Hülle'], ['Zelt', 'Schlafsack'], ['Sofa', 'Tisch']]);
        return aufgabe(st, { text: 'Familie Yilmaz kauft ein ' + dinge[0] + ' für ' + p1 + ' € und ' + (dinge[1] === 'Helm' || dinge[1] === 'Tisch' || dinge[1] === 'Schlafsack' ? 'einen ' : 'eine ') + dinge[1] + ' für ' + p2 + ' €. Sie hat ' + budget + ' € dabei. Wie viel Geld bleibt übrig?',
          schritte: [S('Gesamtpreis berechnen', 'Wie viel kosten beide Sachen zusammen?', ganzzahl({ praefix: p1 + '+' + p2 + '=', loesung: String(p1 + p2), einheit: '€' }))],
          ziel: ganzzahl({ titel: 'Restgeld berechnen', frage: 'Ziehe den Gesamtpreis vom mitgebrachten Geld ab.', praefix: '', loesung: String(budget - p1 - p2), einheit: '€' }),
          tipps: ['Rechne zuerst aus, wie viel alles zusammen kostet.', 'Dann: ' + budget + ' € minus Gesamtpreis.'],
          weg: [p1 + '+' + p2 + '=' + (p1 + p2), budget + '-' + (p1 + p2) + '=' + (budget - p1 - p2)] });
      }
    ]
  });

  /* ================= GS5 Schriftlich multiplizieren ================= */
  A.thema('GS5', {
    kurz: 'Eine große Malaufgabe zerlegst du in leichte Teilaufgaben: ' + m('347\\cdot 6=300\\cdot 6+40\\cdot 6+7\\cdot 6') + '. Beim schriftlichen Multiplizieren mit einer zweistelligen Zahl rechnest du zuerst mit den Zehnern, dann mit den Einern und addierst beide Teilergebnisse.',
    beispiel: { aufgabe: 'Rechne ' + m('34\\cdot 27') + '.', loesung: m('34\\cdot 20=680') + ', ' + m('34\\cdot 7=238') + ', ' + m('680+238=918') + '.' },
    arten: [
      function (st) {                          /* dreistellig mal einstellig */
        var a = ganz(112, 989), k = ganz(3, 9), h = Math.floor(a / 100) * 100, z = Math.floor(a / 10) % 10 * 10, e = a % 10;
        return aufgabe(st, { text: 'Rechne. Zerlege dazu die erste Zahl.', gegeben: a + '\\cdot ' + k,
          schritte: [S('Hunderter mal ' + k, 'Rechne die Hunderter mal ' + k + '.', ganzzahl({ praefix: h + '\\cdot ' + k + '=', loesung: String(h * k) })),
                     S('Zehner mal ' + k, 'Rechne die Zehner mal ' + k + '.', ganzzahl({ praefix: z + '\\cdot ' + k + '=', loesung: String(z * k) })),
                     S('Einer mal ' + k, 'Rechne die Einer mal ' + k + '.', ganzzahl({ praefix: e + '\\cdot ' + k + '=', loesung: String(e * k) }))],
          ziel: ganzzahl({ titel: 'Teilergebnisse addieren', frage: 'Addiere alle Teilergebnisse.', praefix: a + '\\cdot ' + k + '=', loesung: String(a * k) }),
          tipps: ['Zerlege ' + a + ' in ' + h + ' + ' + z + ' + ' + e + '.', 'Rechne jeden Teil mal ' + k + ' und addiere: ' + (h * k) + ' + ' + (z * k) + ' + ' + (e * k) + '.'],
          weg: [(h * k) + '+' + (z * k) + '+' + (e * k) + '=' + (a * k)] });
      },
      function (st) {                          /* zweistellig mal zweistellig */
        var a = ganz(13, 89), b = ganz(13, 59), bz = Math.floor(b / 10) * 10, be = b % 10;
        if (be === 0) { be = 6; b = bz + 6; }
        return aufgabe(st, { text: 'Rechne schriftlich.', gegeben: a + '\\cdot ' + b,
          schritte: [S('Mit den Zehnern rechnen', 'Rechne ' + m(a + '\\cdot ' + bz) + '.', ganzzahl({ praefix: a + '\\cdot ' + bz + '=', loesung: String(a * bz) })),
                     S('Mit den Einern rechnen', 'Rechne ' + m(a + '\\cdot ' + be) + '.', ganzzahl({ praefix: a + '\\cdot ' + be + '=', loesung: String(a * be) }))],
          ziel: ganzzahl({ titel: 'Teilergebnisse addieren', frage: 'Addiere beide Teilergebnisse.', praefix: a + '\\cdot ' + b + '=', loesung: String(a * b) }),
          tipps: ['Zerlege ' + b + ' in ' + bz + ' und ' + be + '.', 'Rechne ' + a + ' · ' + bz + ' und ' + a + ' · ' + be + ' und addiere beides.'],
          weg: [(a * bz) + '+' + (a * be) + '=' + (a * b)] });
      }
    ]
  });

  /* ================= GS6 Größen ================= */
  A.thema('GS6', {
    kurz: 'Größen bestehen aus Zahl und Einheit. Wichtige Umrechnungen: ' + m('1\\,\\text{€}=100\\,\\text{ct}') + ', ' + m('1\\,\\text{m}=100\\,\\text{cm}') + ', ' + m('1\\,\\text{km}=1000\\,\\text{m}') + ', ' + m('1\\,\\text{h}=60\\,\\text{min}') + ', ' + m('1\\,\\text{min}=60\\,\\text{s}') + '. Von der großen zur kleinen Einheit wird die Zahl größer.',
    beispiel: { aufgabe: 'Wie viele Minuten sind 3 h 15 min?', loesung: m('3\\cdot 60=180') + ', ' + m('180+15=195') + '. Also 195 min.' },
    arten: [
      function (st) {                          /* Geld */
        var eu = ganz(1, 19), ct = ganz(1, 99);
        return aufgabe(st, { text: 'Rechne in Cent um.', gegeben: eu + '\\,\\text{€}\\;' + ct + '\\,\\text{ct}',
          schritte: [S('Euro in Cent', 'Wie viel Cent sind ' + eu + ' €?', ganzzahl({ praefix: eu + '\\,\\text{€}=', loesung: String(eu * 100), einheit: 'ct' }))],
          ziel: ganzzahl({ titel: 'Cent dazurechnen', frage: 'Addiere die restlichen Cent.', loesung: String(eu * 100 + ct), einheit: 'ct' }),
          tipps: ['1 € sind 100 ct.', eu + ' € sind ' + (eu * 100) + ' ct. Dazu kommen noch ' + ct + ' ct.'],
          weg: [eu + '\\cdot 100+' + ct + '=' + (eu * 100 + ct)] });
      },
      function (st) {                          /* Längen */
        var gross = aus([['km', 'm', 1000], ['m', 'cm', 100]]), a = ganz(2, 9), b = gross[2] === 1000 ? ganz(10, 990) : ganz(5, 95);
        return aufgabe(st, { text: 'Rechne in ' + gross[1] + ' um.', gegeben: a + '\\,\\text{' + gross[0] + '}\\;' + b + '\\,\\text{' + gross[1] + '}',
          schritte: [S('Umrechnungszahl', 'Wie viele ' + gross[1] + ' sind 1 ' + gross[0] + '?', ganzzahl({ praefix: '1\\,\\text{' + gross[0] + '}=', loesung: String(gross[2]), einheit: gross[1] })),
                     S(gross[0] + ' umrechnen', 'Wie viele ' + gross[1] + ' sind ' + a + ' ' + gross[0] + '?', ganzzahl({ praefix: a + '\\,\\text{' + gross[0] + '}=', loesung: String(a * gross[2]), einheit: gross[1] }))],
          ziel: ganzzahl({ titel: 'Alles zusammenrechnen', frage: 'Addiere den Rest.', loesung: String(a * gross[2] + b), einheit: gross[1] }),
          tipps: ['1 ' + gross[0] + ' = ' + gross[2] + ' ' + gross[1] + '.', a + ' ' + gross[0] + ' = ' + (a * gross[2]) + ' ' + gross[1] + '. Dazu kommen ' + b + ' ' + gross[1] + '.'],
          weg: [a + '\\cdot ' + gross[2] + '+' + b + '=' + (a * gross[2] + b)] });
      },
      function (st) {                          /* Zeit */
        var art = aus([['h', 'min'], ['min', 's']]), a = ganz(2, 5), b = ganz(5, 55);
        return aufgabe(st, { text: 'Rechne in ' + (art[1] === 'min' ? 'Minuten' : 'Sekunden') + ' um.', gegeben: a + '\\,\\text{' + art[0] + '}\\;' + b + '\\,\\text{' + art[1] + '}',
          schritte: [S(art[0] + ' umrechnen', 'Wie viele ' + art[1] + ' sind ' + a + ' ' + art[0] + '?', ganzzahl({ praefix: a + '\\cdot 60=', loesung: String(a * 60), einheit: art[1] }))],
          ziel: ganzzahl({ titel: 'Alles zusammenrechnen', frage: 'Addiere den Rest.', loesung: String(a * 60 + b), einheit: art[1] }),
          tipps: ['1 ' + art[0] + ' = 60 ' + art[1] + '.', a + ' ' + art[0] + ' = ' + (a * 60) + ' ' + art[1] + '. Dazu kommen ' + b + ' ' + art[1] + '.'],
          weg: [a + '\\cdot 60+' + b + '=' + (a * 60 + b)] });
      }
    ]
  });

  /* ================= GS7 Figuren und Symmetrie ================= */
  var FIGUREN = [
    { name: 'Quadrat', p: [[0, 0], [4, 0], [4, 4], [0, 4]], ecken: 4, achsen: 4 },
    { name: 'Rechteck', p: [[0, 0], [6, 0], [6, 3], [0, 3]], ecken: 4, achsen: 2 },
    { name: 'gleichseitiges Dreieck', p: [[0, 0], [4, 0], [2, 3.464]], ecken: 3, achsen: 3 },
    { name: 'gleichschenkliges Dreieck', p: [[0, 0], [4, 0], [2, 5]], ecken: 3, achsen: 1 },
    { name: 'Parallelogramm', p: [[0, 0], [5, 0], [6.5, 3], [1.5, 3]], ecken: 4, achsen: 0 },
    { name: 'Raute', p: [[0, 2], [3, 0], [6, 2], [3, 4]], ecken: 4, achsen: 2 },
    { name: 'Drachen', p: [[0, 3], [2, 0], [4, 3], [2, 4.2]], ecken: 4, achsen: 1 },
    { name: 'regelmäßiges Sechseck', p: [[1, 0], [3, 0], [4, 1.732], [3, 3.464], [1, 3.464], [0, 1.732]], ecken: 6, achsen: 6 },
    { name: 'Dreieck ohne gleiche Seiten', p: [[0, 0], [5, 0], [1.2, 3]], ecken: 3, achsen: 0 }
  ];
  A.S1.FIGUREN = FIGUREN;
  A.thema('GS7', {
    kurz: 'Ebene Figuren erkennst du an ihren Ecken und Seiten: Ein Dreieck hat 3 Ecken, ein Viereck 4. Beim Quadrat sind alle Seiten gleich lang und alle Winkel rechte Winkel. Eine Figur ist achsensymmetrisch, wenn du sie so falten kannst, dass beide Hälften genau aufeinanderliegen. Die Faltlinie heißt Symmetrieachse.',
    beispiel: { aufgabe: 'Wie viele Symmetrieachsen hat ein Rechteck?', loesung: 'Zwei: eine waagerechte und eine senkrechte durch die Mitte. Die Diagonalen sind keine Symmetrieachsen.' },
    arten: [
      function (st) {                          /* Figur benennen */
        var f = aus(FIGUREN.slice(0, 8)), namen = ['Quadrat', 'Rechteck', 'Dreieck', 'Raute', 'Parallelogramm', 'Sechseck', 'Drachen'];
        var richtig = f.name.indexOf('Dreieck') >= 0 ? 'Dreieck' : f.name.indexOf('Sechseck') >= 0 ? 'Sechseck' : f.name;
        var opts = mische(namen.filter(function (n) { return n !== richtig; })).slice(0, 3).concat([richtig]);
        return aufgabe(st, { text: 'Wie heißt die Figur?', bild: B.vieleck({ punkte: f.p, titel: 'Figur' }),
          schritte: [S('Ecken zählen', 'Wie viele Ecken hat die Figur?', ganzzahl({ praefix: '', loesung: String(f.ecken), einheit: 'Ecken' }))],
          ziel: wahl({ titel: 'Figur benennen', frage: 'Welcher Name passt?', optionen: opts.map(function (n) { return { html: n, ok: n === richtig }; }) }),
          tipps: ['Zähle zuerst die Ecken.', 'Achte auf gleich lange Seiten und rechte Winkel.'],
          weg: [{ text: 'Die Figur hat ' + f.ecken + ' Ecken. Es ist ' + (richtig === 'Dreieck' || richtig === 'Sechseck' ? 'ein ' : (richtig === 'Raute' ? 'eine ' : 'ein ')) + richtig + '.' }] });
      },
      function (st) {                          /* Symmetrieachsen zählen */
        var f = aus(FIGUREN);
        return aufgabe(st, { text: 'Wie viele Symmetrieachsen hat die Figur (' + f.name + ')?', bild: B.vieleck({ punkte: f.p, titel: f.name }),
          schritte: [S('Achsensymmetrie prüfen', 'Kannst du die Figur so falten, dass beide Hälften genau aufeinanderliegen?', jaNein(f.achsen > 0))],
          ziel: ganzzahl({ titel: 'Achsen zählen', frage: 'Wie viele Symmetrieachsen gibt es?', loesung: String(f.achsen), einheit: 'Achsen' }),
          tipps: ['Probiere Faltlinien senkrecht, waagerecht und schräg durch die Mitte.', f.achsen ? 'Es gibt mindestens eine Faltlinie. Prüfe auch die Diagonalen.' : 'Bei dieser Figur passt keine Faltlinie.'],
          weg: [{ text: 'Ein ' + f.name + ' hat ' + (f.achsen ? f.achsen : 'keine') + ' Symmetrieachse' + (f.achsen === 1 ? '' : 'n') + '.' }] });
      }
    ]
  });

  /* ================= GS8 Tabellen und Diagramme ================= */
  var THEMEN_D = [
    ['Lieblingsobst', ['Apfel', 'Banane', 'Kiwi', 'Erdbeere', 'Mango'], 'Kinder'],
    ['Schulweg', ['Bus', 'Fahrrad', 'zu Fuß', 'Auto', 'Roller'], 'Kinder'],
    ['Haustiere', ['Hund', 'Katze', 'Hamster', 'Fisch', 'keins'], 'Kinder']
  ];
  function diagramm() {
    var t = aus(THEMEN_D), n = 4, st = aus([1, 2, 5]), w = [], gesehen = {};
    while (w.length < n) { var x = st * ganz(1, 10); if (!gesehen[x]) { gesehen[x] = 1; w.push(x); } }
    var max = Math.ceil(Math.max.apply(null, w) / st / 2) * st * 2;
    var daten = t[1].slice(0, n).map(function (k, i) { return [k, w[i]]; });
    return { t: t, st: st, daten: daten, bild: B.saeulen({ daten: daten, max: max, schritt: st, einheit: 'Anzahl ' + t[2], titel: t[0] }) };
  }
  A.thema('GS8', {
    kurz: 'In einem Säulendiagramm ist jede Säule so hoch wie die Anzahl, die sie zeigt. Lies zuerst ab, in welchen Schritten die Achse beschriftet ist. Dann liest du die Höhe jeder Säule an der Achse ab. Mit den abgelesenen Zahlen kannst du vergleichen und rechnen.',
    beispiel: { aufgabe: 'Die Säule „Bus“ reicht bis 12, die Säule „Fahrrad“ bis 8. Wie viele Kinder mehr fahren Bus?', loesung: m('12-8=4') + '. Es fahren 4 Kinder mehr mit dem Bus.' },
    arten: [
      function (st) {                          /* Wert ablesen */
        var d = diagramm(), i = ganz(0, 3), k = d.daten[i];
        return aufgabe(st, { text: 'Das Diagramm zeigt eine Umfrage zum Thema ' + d.t[0] + '. Wie viele ' + d.t[2] + ' haben „' + k[0] + '“ gewählt?', bild: d.bild,
          schritte: [S('Achse lesen', 'In welchen Schritten ist die Achse beschriftet?', ganzzahl({ praefix: '\\text{Schrittweite: }', loesung: String(d.st) }))],
          ziel: ganzzahl({ titel: 'Wert ablesen', frage: 'Lies die Höhe der Säule „' + k[0] + '“ ab.', loesung: String(k[1]), einheit: d.t[2] }),
          tipps: ['Schau, welche Zahlen an der Achse stehen und wie groß der Abstand zwischen zwei Linien ist.', 'Gehe von der Oberkante der Säule waagerecht nach links zur Achse.'],
          weg: [{ text: 'Die Säule „' + k[0] + '“ reicht bis ' + k[1] + '.' }] });
      },
      function (st) {                          /* Unterschied */
        var d = diagramm(), ij = mische([0, 1, 2, 3]).slice(0, 2), a = d.daten[ij[0]], b = d.daten[ij[1]];
        if (a[1] < b[1]) { var h = a; a = b; b = h; }
        return aufgabe(st, { text: 'Das Diagramm zeigt eine Umfrage zum Thema ' + d.t[0] + '. Wie viele ' + d.t[2] + ' mehr haben „' + a[0] + '“ gewählt als „' + b[0] + '“?', bild: d.bild,
          schritte: [S('Ersten Wert ablesen', 'Wie hoch ist die Säule „' + a[0] + '“?', ganzzahl({ praefix: '', loesung: String(a[1]) })),
                     S('Zweiten Wert ablesen', 'Wie hoch ist die Säule „' + b[0] + '“?', ganzzahl({ praefix: '', loesung: String(b[1]) }))],
          ziel: ganzzahl({ titel: 'Unterschied berechnen', frage: 'Rechne den größeren Wert minus den kleineren.', loesung: String(a[1] - b[1]), einheit: d.t[2] }),
          tipps: ['Lies beide Säulen genau ab.', 'Rechne ' + a[1] + ' − ' + b[1] + '.'],
          weg: [a[1] + '-' + b[1] + '=' + (a[1] - b[1])] });
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'), typeof Bilder !== 'undefined' ? Bilder : require('./bilder.js'));
