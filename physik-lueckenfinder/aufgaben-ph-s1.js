/* Aufgaben Physik – Stufe 1 (bis Klasse 8): 1.1 bis 1.15.
   Grundlage: Kernlehrplan Naturwissenschaften Gesamtschule NRW, Physik-Inhaltsfelder der ersten Progressionsstufe
   (Optische Instrumente, Erde und Weltall, Stromkreise, Bewegungen und ihre Ursachen). */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, ganz = H.ganz, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, S = H.schritt, aufgabe = H.aufgabe,
      wert = P.wert, g = P.g, fmt = P.fmt, tz = P.tz, tt = P.tt, zw = P.zw, ganzzahl = P.ganzzahl, jaNein = P.jaNein, textWahl = P.textWahl,
      rechne = P.rechne, quiz = P.quiz, B = P.B, K = P.K;
  function f(x, u) { return g(x, u); }

  /* ================= 1.1 Größen und Einheiten ================= */
  var VORS = [
    ['km', 'm', 1000, 'Länge'], ['m', 'cm', 100, 'Länge'], ['m', 'mm', 1000, 'Länge'], ['kg', 'g', 1000, 'Masse'], ['t', 'kg', 1000, 'Masse'],
    ['A', 'mA', 1000, 'Stromstärke'], ['kV', 'V', 1000, 'Spannung'], ['V', 'mV', 1000, 'Spannung'], ['kW', 'W', 1000, 'Leistung'], ['MW', 'kW', 1000, 'Leistung'],
    ['kN', 'N', 1000, 'Kraft'], ['s', 'ms', 1000, 'Zeit'], ['h', 'min', 60, 'Zeit'], ['min', 's', 60, 'Zeit'], ['h', 's', 3600, 'Zeit'], ['kJ', 'J', 1000, 'Energie'], ['L', 'mL', 1000, 'Volumen']
  ];
  A.thema('1.1', {
    kurz: 'Eine physikalische Größe besteht aus Zahlenwert und Einheit: ' + m('s=3{,}5\\,\\text{km}') + '. Vorsilben sparen Nullen: kilo (k) = 1000, mega (M) = 1 000 000, milli (m) = ein Tausendstel, mikro (µ) = ein Millionstel. Beim Umrechnen in eine kleinere Einheit wird die Zahl größer. Wichtig: ' + m('1\\,\\tfrac{\\text{m}}{\\text{s}}=3{,}6\\,\\tfrac{\\text{km}}{\\text{h}}') + ', ' + m('1\\,\\text{h}=3600\\,\\text{s}') + '.',
    beispiel: { aufgabe: 'Rechne 250 mA in A um.', loesung: '1 A = 1000 mA, also ' + m('250\\,\\text{mA}=250:1000\\,\\text{A}=0{,}25\\,\\text{A}') + '.' },
    arten: [
      function (st) {                          /* Vorsilben */
        var v = aus(VORS), gross = muenze(), x = gross ? zw(0.2, 9.5, aus([1, 2])) : ganz(2, 95) * aus([10, 1, 5]), erg = gross ? x * v[2] : x / v[2];
        var von = gross ? v[0] : v[1], nach = gross ? v[1] : v[0];
        return aufgabe(st, { text: 'Rechne die ' + v[3] + ' um.', gegeben: tz(x) + '\\,\\text{' + von + '}=\\;?\\;\\text{' + nach + '}',
          schritte: [S('Umrechnungszahl', 'Wie viel ' + v[1] + ' sind 1 ' + v[0] + '?', ganzzahl({ praefix: '1\\,\\text{' + v[0] + '}=', loesung: String(v[2]), einheit: v[1] })),
                     S('Mal oder geteilt?', 'Wird die Zahl beim Umrechnen größer oder kleiner?', textWahl(['größer (mal ' + v[2] + ')', 'kleiner (geteilt durch ' + v[2] + ')'], gross ? 0 : 1))],
          ziel: wert({ titel: 'Umrechnen', frage: 'Gib den Wert in ' + nach + ' an.', praefix: tz(x) + '\\,\\text{' + von + '}=', loesung: erg, einheit: nach, genau: true }),
          tipps: ['1 ' + v[0] + ' = ' + v[2] + ' ' + v[1] + '.', gross ? 'In die kleinere Einheit: mal ' + v[2] + '.' : 'In die größere Einheit: geteilt durch ' + v[2] + '.'],
          weg: [tz(x) + '\\,\\text{' + von + '}=' + fmt(erg, 6) + '\\,\\text{' + nach + '}'] });
      },
      function (st) {                          /* km/h und m/s */
        var hin = muenze(), x = hin ? aus([18, 36, 54, 72, 90, 108, 126, 50, 30, 100, 120]) : aus([5, 10, 15, 20, 25, 12, 8, 30]), erg = hin ? x / 3.6 : x * 3.6;
        return aufgabe(st, { text: 'Rechne die Geschwindigkeit um.', gegeben: x + '\\,\\text{' + (hin ? 'km/h' : 'm/s') + '}=\\;?\\;\\text{' + (hin ? 'm/s' : 'km/h') + '}',
          schritte: [S('Umrechnungszahl', 'Wie viel km/h sind 1 m/s?', wert({ praefix: '1\\,\\text{m/s}=', loesung: 3.6, einheit: 'km/h', genau: true })),
                     S('Mal oder geteilt?', 'Wie rechnest du?', textWahl(['mal 3,6', 'geteilt durch 3,6'], hin ? 1 : 0))],
          ziel: wert({ titel: 'Umrechnen', frage: 'Gib das Ergebnis an.', praefix: x + '\\,\\text{' + (hin ? 'km/h' : 'm/s') + '}=', loesung: erg, einheit: hin ? 'm/s' : 'km/h', rel: 0.01 }),
          tipps: ['1 m/s = 3,6 km/h, weil 1 h = 3600 s und 1 km = 1000 m.', hin ? 'Von km/h in m/s: durch 3,6.' : 'Von m/s in km/h: mal 3,6.'],
          weg: [x + (hin ? ':' : '\\cdot ') + '3{,}6=' + fmt(erg) + '\\,\\text{' + (hin ? 'm/s' : 'km/h') + '}'] });
      },
      function (st) {                          /* Zehnerpotenzen und Vorsilben */
        var v = aus([['k', 3, 'kilo'], ['M', 6, 'mega'], ['m', -3, 'milli'], ['µ', -6, 'mikro'], ['G', 9, 'giga'], ['n', -9, 'nano']]), u = aus(['m', 'W', 'V', 'A', 's', 'J']), x = ganz(2, 9);
        return aufgabe(st, { text: 'Schreibe die Größe ohne Vorsilbe mit einer Zehnerpotenz.', gegeben: x + '\\,\\text{' + v[0] + u + '}',
          schritte: [S('Vorsilbe deuten', 'Für welche Zehnerpotenz steht „' + v[2] + '“ (' + v[0] + ')? Gib den Exponenten an.', ganzzahl({ praefix: '10^{\\square}\\quad\\square=', loesung: String(v[1]), form: [] }))],
          ziel: wert({ titel: 'Ohne Vorsilbe schreiben', frage: 'Schreibe die Größe in ' + u + '.', praefix: x + '\\,\\text{' + v[0] + u + '}=', loesung: x * Math.pow(10, v[1]), einheit: u, genau: true, bausteine: ['zehnhoch'] }),
          tipps: ['kilo = 10³, mega = 10⁶, giga = 10⁹, milli = 10⁻³, mikro = 10⁻⁶, nano = 10⁻⁹.', 'Ersetze die Vorsilbe durch ·10^' + v[1] + '.'],
          weg: [x + '\\,\\text{' + v[0] + u + '}=' + x + '\\cdot 10^{' + v[1] + '}\\,\\text{' + u + '}'] });
      }
    ]
  });

  /* ================= 1.2 Reflexion ================= */
  A.thema('1.2', {
    kurz: 'Trifft Licht auf einen Spiegel, wird es reflektiert. Winkel misst man immer zum Lot, der Senkrechten auf dem Spiegel. Reflexionsgesetz: Einfallswinkel = Reflexionswinkel (' + m('\\alpha=\\alpha\'') + '). Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene. Das Spiegelbild liegt genauso weit hinter dem Spiegel wie der Gegenstand davor. An rauen Flächen wird Licht in alle Richtungen gestreut (diffuse Reflexion).',
    beispiel: { aufgabe: 'Ein Lichtstrahl trifft unter 35° zur Spiegelfläche auf. Wie groß ist der Reflexionswinkel?', loesung: 'Zum Lot: ' + m('90^\\circ-35^\\circ=55^\\circ') + '. Einfallswinkel = Reflexionswinkel = 55°.' },
    arten: [
      function (st) {                          /* Reflexionswinkel aus Winkel zur Spiegelfläche */
        var zurFlaeche = muenze(), w = ganz(10, 80), alpha = zurFlaeche ? 90 - w : w;
        return aufgabe(st, { text: 'Ein Lichtstrahl trifft unter ' + w + '° ' + (zurFlaeche ? 'zur Spiegelfläche' : 'zum Lot') + ' auf einen Spiegel. Wie groß ist der Reflexionswinkel (zum Lot gemessen)?',
          bild: B.grenzflaeche({ alpha: alpha, beta: null, oben: 'Luft', unten: 'Spiegel', titel: 'Reflexion am Spiegel' }),
          schritte: [S('Einfallswinkel bestimmen', 'Wie groß ist der Winkel zwischen Strahl und Lot?', wert({ praefix: '\\alpha=', loesung: alpha, einheit: '°', genau: true }))],
          ziel: wert({ titel: 'Reflexionswinkel angeben', frage: 'Wende das Reflexionsgesetz an.', praefix: "\\alpha'=", loesung: alpha, einheit: '°', genau: true }),
          tipps: ['Winkel misst man zum Lot. Lot und Spiegel stehen senkrecht (90°) aufeinander.', 'Einfallswinkel = Reflexionswinkel.'],
          weg: [(zurFlaeche ? '\\alpha=90^\\circ-' + w + '^\\circ=' + alpha + '^\\circ,\\quad ' : '') + "\\alpha'=\\alpha=" + alpha + '^\\circ'] });
      },
      function (st) {                          /* Winkel zwischen einfallendem und reflektiertem Strahl */
        var alpha = ganz(10, 75), rueck = muenze();
        return aufgabe(st, { text: rueck ? 'Der einfallende und der reflektierte Strahl schließen einen Winkel von ' + (2 * alpha) + '° ein. Wie groß ist der Einfallswinkel?' : 'Ein Strahl fällt unter dem Einfallswinkel ' + alpha + '° auf einen Spiegel. Wie groß ist der Winkel zwischen einfallendem und reflektiertem Strahl?',
          schritte: [S('Gesetz anwenden', 'Wie hängen Einfallswinkel und Reflexionswinkel zusammen?', textWahl(['Sie sind gleich groß.', 'Sie ergeben zusammen 90°.', 'Der Reflexionswinkel ist doppelt so groß.'], 0))],
          ziel: wert({ titel: rueck ? 'Einfallswinkel' : 'Winkel zwischen den Strahlen', frage: rueck ? 'Gib den Einfallswinkel an.' : 'Gib den Winkel zwischen den Strahlen an.', loesung: rueck ? alpha : 2 * alpha, einheit: '°', genau: true }),
          tipps: ['Der Winkel zwischen den Strahlen ist Einfallswinkel plus Reflexionswinkel.', 'Beide Winkel sind gleich groß.'],
          weg: [rueck ? '\\alpha=' + (2 * alpha) + '^\\circ:2=' + alpha + '^\\circ' : alpha + '^\\circ+' + alpha + '^\\circ=' + (2 * alpha) + '^\\circ'] });
      },
      function (st) {
        var d = ganz(2, 9) / 2;
        return quiz(st, [
          { f: 'Du stehst ' + tt(d) + ' m vor einem Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?', a: [tt(2 * d) + ' m', tt(d) + ' m', tt(d / 2) + ' m', tt(4 * d) + ' m'], t: 'Das Spiegelbild liegt genauso weit hinter dem Spiegel wie du davor.', e: 'Bis zum Spiegel ' + tt(d) + ' m, dahinter noch einmal ' + tt(d) + ' m: zusammen ' + tt(2 * d) + ' m.' },
          { f: 'Warum blendet ein weißes Blatt Papier nicht wie ein Spiegel?', a: ['Die raue Oberfläche streut das Licht in alle Richtungen.', 'Papier verschluckt alles Licht.', 'Papier ist durchsichtig.', 'Für Papier gilt das Reflexionsgesetz nicht.'], t: 'Unter dem Mikroskop ist Papier sehr uneben.', e: 'An jeder kleinen Stelle gilt das Reflexionsgesetz, aber die Flächen zeigen in viele Richtungen. Das Licht wird gestreut (diffuse Reflexion).' },
          { f: 'Von wo aus misst man Einfalls- und Reflexionswinkel?', a: ['vom Lot', 'von der Spiegelfläche', 'vom Boden', 'von der Lichtquelle'], t: 'Das Lot steht senkrecht auf dem Spiegel.', e: 'Beide Winkel werden zum Lot gemessen.' }
        ]);
      }
    ]
  });

  /* ================= 1.3 Brechung ================= */
  var STOFFE = [['Wasser', 49], ['Glas', 42], ['Diamant', 24]];
  A.thema('1.3', {
    kurz: 'Geht Licht schräg von einem Stoff in einen anderen über, ändert es an der Grenzfläche seine Richtung: Brechung. Vom optisch dünneren Stoff (Luft) in den dichteren (Wasser, Glas) wird es zum Lot hin gebrochen, umgekehrt vom Lot weg. Senkrecht einfallendes Licht wird nicht gebrochen. Kommt Licht aus Glas oder Wasser und ist der Einfallswinkel größer als der Grenzwinkel (Glas etwa 42°, Wasser etwa 49°), wird es vollständig reflektiert: Totalreflexion. So funktionieren Glasfaserkabel.',
    beispiel: { aufgabe: 'Licht geht unter 30° von Luft in Wasser. Ist der Brechungswinkel größer oder kleiner als 30°?', loesung: 'Von Luft (dünner) in Wasser (dichter): zum Lot hin. Der Brechungswinkel ist kleiner als 30°.' },
    arten: [
      function (st) {
        var s = aus(STOFFE), rein = muenze(), alpha = rein ? ganz(15, 70) : (muenze() ? ganz(10, s[1] - 5) : ganz(s[1] + 4, 80)), total = !rein && alpha > s[1];
        var oben = rein ? 'Luft' : s[0], unten = rein ? s[0] : 'Luft', richtig = total ? 2 : (rein ? 0 : 1);
        var beta = total ? null : (rein ? alpha * 0.7 : Math.min(85, alpha * 1.4));
        return aufgabe(st, { text: 'Licht fällt unter dem Einfallswinkel ' + alpha + '° von ' + oben + ' in ' + unten + '. Was passiert an der Grenzfläche?' + (rein ? '' : ' (Grenzwinkel für ' + s[0] + ': etwa ' + s[1] + '°)'),
          bild: B.grenzflaeche({ alpha: alpha, beta: undefined, oben: oben, unten: unten, titel: 'einfallender Strahl' }),
          schritte: [S('Richtung bestimmen', 'Geht das Licht in den optisch dichteren Stoff?', jaNein(rein))].concat(rein ? [] : [S('Grenzwinkel prüfen', 'Ist der Einfallswinkel größer als der Grenzwinkel?', jaNein(total))]),
          ziel: Object.assign(textWahl(['Es wird zum Lot hin gebrochen (Brechungswinkel kleiner als ' + alpha + '°).', 'Es wird vom Lot weg gebrochen (Brechungswinkel größer als ' + alpha + '°).', 'Es wird total reflektiert.'], richtig), { titel: 'Entscheiden', frage: 'Was passiert?' }),
          tipps: ['Luft ist optisch dünner als Wasser, Glas oder Diamant.', 'Totalreflexion gibt es nur beim Übergang in den dünneren Stoff und nur oberhalb des Grenzwinkels.'],
          weg: [{ text: total ? 'Der Einfallswinkel ist größer als der Grenzwinkel: Totalreflexion.' : rein ? 'Übergang in den dichteren Stoff: zum Lot hin.' : 'Übergang in den dünneren Stoff unterhalb des Grenzwinkels: vom Lot weg.' }] });
        void beta;
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Strohhalm im Wasserglas sieht geknickt aus. Woran liegt das?', a: ['Das Licht vom Strohhalm wird beim Übergang von Wasser in Luft gebrochen.', 'Das Wasser verbiegt den Strohhalm.', 'Das Glas ist gewölbt wie ein Spiegel.', 'Licht ist im Wasser langsamer und wird deshalb verschluckt.'], t: 'Das Licht wechselt den Stoff, bevor es ins Auge fällt.', e: 'Das Licht wird an der Wasseroberfläche gebrochen. Unser Gehirn verlängert die Strahlen geradlinig, darum sieht der Halm geknickt aus.' },
          { f: 'Unter welchem Einfallswinkel wird Licht beim Übergang von Luft in Glas nicht gebrochen?', a: ['0° (senkrechter Einfall)', '45°', '90°', 'unter jedem Winkel'], t: 'Denke an einen Strahl entlang des Lots.', e: 'Senkrecht einfallendes Licht geht ungebrochen weiter.' },
          { f: 'Wie wird Licht in einem Glasfaserkabel geleitet?', a: ['durch Totalreflexion an der Wand der Faser', 'durch Brechung zum Lot hin', 'durch Spiegel in der Faser', 'durch Streuung'], t: 'Das Licht trifft sehr flach auf die Grenzfläche.', e: 'Das Licht trifft unter großem Winkel auf die Grenzfläche und wird immer wieder total reflektiert.' },
          { f: 'Ein Fischer will einen Fisch im Wasser mit einem Speer treffen. Wohin muss er zielen?', a: ['etwas unterhalb der Stelle, an der er den Fisch sieht', 'genau auf die Stelle, an der er den Fisch sieht', 'etwas oberhalb', 'egal'], t: 'Der Fisch erscheint höher, als er wirklich ist.', e: 'Wegen der Brechung sieht der Fischer den Fisch höher. Er muss tiefer zielen.' }
        ]);
      }
    ]
  });

  /* ================= 1.4 Linsen ================= */
  A.thema('1.4', {
    kurz: 'Eine Sammellinse (in der Mitte dicker) bündelt parallel einfallendes Licht im Brennpunkt F. Der Abstand von Linse zu Brennpunkt ist die Brennweite f. Ist der Gegenstand weiter als f entfernt, entsteht hinter der Linse ein umgekehrtes, seitenvertauschtes Bild, das man auf einem Schirm auffangen kann. Abbildungsmaßstab: ' + m('\\frac{B}{G}=\\frac{b}{g}') + ' (B Bildgröße, G Gegenstandsgröße, b Bildweite, g Gegenstandsweite). Brechkraft ' + m('D=\\frac{1}{f}') + ' mit f in Metern, Einheit Dioptrie (dpt). Ist der Gegenstand näher als f, wirkt die Linse als Lupe.',
    beispiel: { aufgabe: 'Eine Kerze (G = 4 cm) steht 30 cm vor einer Linse, das scharfe Bild entsteht 60 cm hinter der Linse. Wie groß ist das Bild?', loesung: m('B=G\\cdot\\frac{b}{g}=4\\,\\text{cm}\\cdot\\frac{60}{30}=8\\,\\text{cm}') },
    arten: [
      function (st) {
        var G = ganz(2, 9), gg = ganz(2, 12) * 5, b = ganz(2, 16) * 5, Bv = G * b / gg;
        return rechne(st, { text: 'Eine Sammellinse bildet einen Gegenstand scharf auf einem Schirm ab. Wie groß ist das Bild?', geg: [['G', G, 'cm'], ['g', gg, 'cm'], ['b', b, 'cm']],
          formel: { liste: ['B=G\\cdot\\dfrac{b}{g}', 'B=G\\cdot\\dfrac{g}{b}', 'B=\\dfrac{G}{b\\cdot g}'] },
          zwischen: [{ titel: 'Verhältnis berechnen', frage: 'Berechne b : g.', praefix: '\\dfrac{b}{g}=', loesung: b / gg }],
          ziel: { titel: 'Bildgröße berechnen', frage: 'Wie groß ist das Bild?', praefix: 'B=', loesung: Bv, einheit: 'cm' },
          tipps: ['Abbildungsmaßstab: B : G = b : g.', 'B = G · b : g'],
          weg: ['B=' + G + '\\,\\text{cm}\\cdot\\dfrac{' + b + '}{' + gg + '}=' + fmt(Bv) + '\\,\\text{cm}'] });
      },
      function (st) {
        var rueck = muenze(), fcm = aus([5, 10, 20, 25, 40, 50, 12.5]), D = 100 / fcm;
        if (rueck) return rechne(st, { text: 'Eine Lesebrille hat die Brechkraft ' + tt(D) + ' dpt. Wie groß ist ihre Brennweite?',
          formel: { liste: ['f=\\dfrac{1}{D}', 'f=D', 'f=100\\cdot D'] },
          zwischen: [{ titel: 'Brennweite in Metern', frage: 'Berechne f in Metern.', praefix: 'f=', loesung: fcm / 100, einheit: 'm' }],
          ziel: { titel: 'In Zentimetern', frage: 'Gib die Brennweite in cm an.', praefix: 'f=', loesung: fcm, einheit: 'cm' },
          tipps: ['D = 1 : f, also f = 1 : D (f in m).', '1 m = 100 cm.'],
          weg: ['f=\\dfrac{1}{' + tz(D) + '\\,\\text{dpt}}=' + fmt(fcm / 100) + '\\,\\text{m}=' + fmt(fcm) + '\\,\\text{cm}'] });
        return rechne(st, { text: 'Eine Sammellinse hat die Brennweite ' + tt(fcm) + ' cm. Wie groß ist ihre Brechkraft?',
          formel: { liste: ['D=\\dfrac{1}{f}', 'D=f', 'D=\\dfrac{f}{100}'] },
          zwischen: [{ titel: 'Brennweite in Metern', frage: 'Rechne die Brennweite in Meter um.', praefix: 'f=', loesung: fcm / 100, einheit: 'm', genau: true }],
          ziel: { titel: 'Brechkraft berechnen', frage: 'Berechne D.', praefix: 'D=', loesung: D, einheit: 'dpt' },
          tipps: ['Die Brennweite muss in Metern eingesetzt werden.', 'D = 1 : ' + tt(fcm / 100)],
          weg: ['D=\\dfrac{1}{' + tz(fcm / 100) + '\\,\\text{m}}=' + fmt(D) + '\\,\\text{dpt}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Gegenstand steht weiter als die doppelte Brennweite vor einer Sammellinse. Wie ist das Bild?', a: ['verkleinert und umgekehrt', 'vergrößert und umgekehrt', 'vergrößert und aufrecht', 'gleich groß und aufrecht'], t: 'So arbeitet eine Kamera.', e: 'Für g > 2f entsteht ein verkleinertes, umgekehrtes, reelles Bild (Kamera, Auge).' },
          { f: 'Wann wirkt eine Sammellinse als Lupe?', a: ['wenn der Gegenstand näher als die Brennweite an der Linse ist', 'wenn der Gegenstand genau im Brennpunkt ist', 'wenn der Gegenstand sehr weit weg ist', 'nie, dafür braucht man eine Zerstreuungslinse'], t: 'Bei der Lupe hält man die Linse dicht über das Objekt.', e: 'Für g < f sieht man durch die Linse ein vergrößertes, aufrechtes (virtuelles) Bild.' },
          { f: 'Ein kurzsichtiger Mensch sieht in der Ferne unscharf. Welche Brillengläser helfen?', a: ['Zerstreuungslinsen', 'Sammellinsen', 'Fensterglas', 'Spiegel'], t: 'Beim kurzsichtigen Auge entsteht das Bild vor der Netzhaut.', e: 'Die Augenlinse bricht zu stark. Eine Zerstreuungslinse schwächt die Brechung, das Bild rückt auf die Netzhaut.' },
          { f: 'Welche Linse hat die größere Brechkraft: f = 10 cm oder f = 50 cm?', a: ['f = 10 cm', 'f = 50 cm', 'beide gleich', 'das kann man nicht sagen'], t: 'D = 1 : f', e: 'Kleinere Brennweite heißt stärkere Brechung: 10 dpt gegenüber 2 dpt.' }
        ]);
      }
    ]
  });

  /* ================= 1.5 Licht und Farben ================= */
  A.thema('1.5', {
    kurz: 'Weißes Licht ist ein Gemisch aus allen Farben. Ein Prisma zerlegt es in das Spektrum: Rot, Orange, Gelb, Grün, Blau, Violett. Rot wird am wenigsten, Violett am stärksten gebrochen. Jenseits von Rot liegt unsichtbares Infrarot (Wärmestrahlung), jenseits von Violett Ultraviolett (UV, Sonnenbrand). Additive Farbmischung (Bildschirm): Rot + Grün = Gelb, Rot + Blau = Magenta, Grün + Blau = Cyan, alle drei = Weiß. Ein Gegenstand hat die Farbe des Lichts, das er zurückwirft; die anderen Farben verschluckt er.',
    beispiel: { aufgabe: 'Welche Farbe hat ein grünes Blatt im roten Licht?', loesung: 'Das Blatt wirft nur grünes Licht zurück. Im roten Licht gibt es kein Grün: Das Blatt sieht schwarz aus.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'Rotes und grünes Licht werden auf einer weißen Wand überlagert. Welche Farbe siehst du?', a: ['Gelb', 'Braun', 'Weiß', 'Blau'], t: 'Additive Mischung wie beim Bildschirm.', e: 'Rot + Grün ergibt bei additiver Mischung Gelb.' },
          { f: 'Rotes und blaues Licht werden überlagert. Welche Farbe entsteht?', a: ['Magenta (Purpur)', 'Gelb', 'Cyan', 'Grün'], t: 'Additive Grundfarben: Rot, Grün, Blau.', e: 'Rot + Blau = Magenta.' },
          { f: 'Grünes und blaues Licht werden überlagert. Welche Farbe entsteht?', a: ['Cyan (Türkis)', 'Magenta', 'Gelb', 'Weiß'], t: 'Additive Grundfarben: Rot, Grün, Blau.', e: 'Grün + Blau = Cyan.' },
          { f: 'Welche Farbe entsteht, wenn rotes, grünes und blaues Licht gleich hell überlagert werden?', a: ['Weiß', 'Schwarz', 'Braun', 'Grau'], t: 'Alle drei Grundfarben zusammen.', e: 'Rot + Grün + Blau ergibt Weiß.' },
          { f: 'Ein rotes T-Shirt wird nur mit blauem Licht beleuchtet. Wie sieht es aus?', a: ['schwarz', 'rot', 'blau', 'violett'], t: 'Das T-Shirt wirft nur rotes Licht zurück.', e: 'Im blauen Licht ist kein Rot. Das T-Shirt verschluckt das Blau und wirkt schwarz.' },
          { f: 'Weißes Licht fällt durch einen Rotfilter. Welches Licht kommt hindurch?', a: ['nur rotes Licht', 'weißes Licht', 'alle Farben außer Rot', 'gar kein Licht'], t: 'Ein Filter lässt nur seine eigene Farbe durch.', e: 'Der Rotfilter verschluckt alle anderen Farben und lässt nur Rot durch.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Farbe wird im Prisma am stärksten gebrochen?', a: ['Violett', 'Rot', 'Gelb', 'Grün'], t: 'Das Spektrum geht von Rot bis Violett.', e: 'Violett wird am stärksten, Rot am schwächsten gebrochen.' },
          { f: 'Welche unsichtbare Strahlung liegt im Spektrum neben dem roten Licht?', a: ['Infrarot', 'Ultraviolett', 'Röntgenstrahlung', 'Schall'], t: '„Infra“ heißt „unterhalb“.', e: 'Neben Rot liegt Infrarot, das wir als Wärme spüren.' },
          { f: 'Welche Strahlung im Sonnenlicht verursacht Sonnenbrand?', a: ['Ultraviolett (UV)', 'Infrarot', 'rotes Licht', 'grünes Licht'], t: 'Sie liegt jenseits von Violett.', e: 'UV-Strahlung ist energiereich und schädigt die Haut.' },
          { f: 'Wie entsteht ein Regenbogen?', a: ['Sonnenlicht wird in Regentropfen gebrochen und in seine Farben zerlegt.', 'Wolken färben das Licht.', 'Der Himmel spiegelt bunte Felder.', 'Regentropfen sind bunt.'], t: 'Jeder Tropfen wirkt wie ein kleines Prisma.', e: 'Die Farben werden in den Tropfen unterschiedlich stark gebrochen. So wird das weiße Licht zerlegt.' },
          { f: 'Warum sieht ein Blatt Papier weiß aus?', a: ['Es wirft alle Farben des Lichts zurück.', 'Es verschluckt alle Farben.', 'Es leuchtet selbst.', 'Es lässt alles Licht durch.'], t: 'Weiß ist die Mischung aller Farben.', e: 'Ein weißer Gegenstand reflektiert alle Farben gleich gut.' }
        ]);
      }
    ]
  });

  /* ================= 1.6 Weltall ================= */
  var LJ = 9.46e12;
  A.thema('1.6', {
    kurz: 'Die Erde ist einer von acht Planeten, die die Sonne umkreisen: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun. Die Erde dreht sich in 24 h einmal um sich selbst (Tag und Nacht) und läuft in einem Jahr um die Sonne. Die Jahreszeiten entstehen, weil die Erdachse geneigt ist. Der Mond umläuft die Erde in etwa einem Monat; die Mondphasen zeigen, wie viel von seiner beleuchteten Hälfte wir sehen. Große Entfernungen misst man in Lichtjahren: Ein Lichtjahr ist die Strecke, die Licht in einem Jahr zurücklegt, etwa ' + m('9{,}46\\cdot 10^{12}\\,\\text{km}') + '.',
    beispiel: { aufgabe: 'Der Stern Sirius ist 8,6 Lichtjahre entfernt. Wie viele Kilometer sind das?', loesung: m('8{,}6\\cdot 9{,}46\\cdot 10^{12}\\,\\text{km}\\approx 8{,}1\\cdot 10^{13}\\,\\text{km}') },
    arten: [
      function (st) {
        var s = aus([['Proxima Centauri', 4.2], ['Sirius', 8.6], ['Wega', 25], ['Polarstern', 430], ['Beteigeuze', 550], ['Deneb', 2600]]), km = s[1] * LJ;
        return rechne(st, { text: 'Der Stern ' + s[0] + ' ist etwa ' + tt(s[1]) + ' Lichtjahre von uns entfernt. Wie viele Kilometer sind das? (1 Lichtjahr ≈ 9,46 · 10¹² km)',
          zwischen: [{ titel: 'Bedeutung klären', frage: 'Wie viele Jahre ist das Licht dieses Sterns bis zu uns unterwegs?', loesung: s[1], einheit: 'Jahre', genau: true }],
          ziel: { titel: 'In km umrechnen', frage: 'Gib die Entfernung in km an.', loesung: km, einheit: 'km' },
          tipps: ['Multipliziere die Zahl der Lichtjahre mit 9,46 · 10¹² km.', 'Tippe die Zehnerpotenz mit der Taste ·10^ ein.'],
          weg: [tz(s[1]) + '\\cdot 9{,}46\\cdot 10^{12}\\,\\text{km}\\approx ' + fmt(km) + '\\,\\text{km}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wie entstehen die Jahreszeiten?', a: ['Die Erdachse ist geneigt, darum fällt das Sonnenlicht im Lauf des Jahres unterschiedlich steil ein.', 'Im Sommer ist die Erde viel näher an der Sonne.', 'Die Sonne leuchtet im Sommer heller.', 'Der Mond verdeckt im Winter die Sonne.'], t: 'Im Januar ist die Erde der Sonne sogar am nächsten.', e: 'Wegen der geneigten Achse steht die Sonne im Sommer höher, die Strahlen fallen steiler ein und die Tage sind länger.' },
          { f: 'Wann gibt es eine Mondfinsternis?', a: ['wenn der Mond in den Schatten der Erde gerät', 'wenn der Mond zwischen Sonne und Erde steht', 'bei jedem Neumond', 'wenn Wolken den Mond verdecken'], t: 'Sonne, Erde und Mond stehen in einer Linie.', e: 'Bei einer Mondfinsternis steht die Erde zwischen Sonne und Mond. Der Mond liegt im Erdschatten (nur bei Vollmond möglich).' },
          { f: 'Wann gibt es eine Sonnenfinsternis?', a: ['wenn der Mond zwischen Sonne und Erde steht und seinen Schatten auf die Erde wirft', 'wenn die Erde zwischen Sonne und Mond steht', 'bei Vollmond', 'wenn die Sonne untergeht'], t: 'Der Mond verdeckt die Sonne.', e: 'Der Mond steht zwischen Sonne und Erde (Neumond). Sein Schatten fällt auf die Erde.' },
          { f: 'Welcher Planet ist der Sonne am nächsten?', a: ['Merkur', 'Venus', 'Mars', 'Neptun'], t: 'Reihenfolge: Merkur, Venus, Erde, Mars, …', e: 'Merkur ist der innerste Planet.' },
          { f: 'Warum sehen wir den Mond in verschiedenen Phasen?', a: ['Wir sehen von der Erde aus unterschiedlich viel von seiner beleuchteten Hälfte.', 'Der Erdschatten verdeckt ihn teilweise.', 'Der Mond leuchtet unterschiedlich stark.', 'Wolken verdecken einen Teil.'], t: 'Die Sonne beleuchtet immer eine Hälfte des Mondes.', e: 'Während eines Umlaufs sehen wir die beleuchtete Hälfte mal ganz (Vollmond), mal gar nicht (Neumond).' },
          { f: 'Was ist ein Lichtjahr?', a: ['eine Entfernung', 'eine Zeitspanne', 'eine Helligkeit', 'eine Geschwindigkeit'], t: 'Es ist die Strecke, die Licht in einem Jahr zurücklegt.', e: 'Ein Lichtjahr ist eine Länge: etwa 9,46 Billionen Kilometer.' }
        ]);
      }
    ]
  });

  /* ================= 1.7 Ladung, Stromstärke, Spannung ================= */
  A.thema('1.7', {
    kurz: 'Es gibt positive und negative Ladungen. Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an. Elektronen sind negativ geladen; in Metallen können sie sich frei bewegen. Elektrischer Strom ist bewegte Ladung. Die Stromstärke I gibt an, wie viel Ladung pro Sekunde fließt: ' + m('I=\\frac{Q}{t}') + ', Einheit Ampere (A). Die Spannung U (Einheit Volt, V) ist der „Antrieb“ des Stroms, sie entsteht durch Ladungstrennung. Amperemeter werden in Reihe, Voltmeter parallel zum Bauteil geschaltet.',
    beispiel: { aufgabe: 'Durch eine Lampe fließen 0,3 A. Wie viel Ladung fließt in einer Minute hindurch?', loesung: m('Q=I\\cdot t=0{,}3\\,\\text{A}\\cdot 60\\,\\text{s}=18\\,\\text{C}') + ' (Coulomb).' },
    arten: [
      function (st) {
        var I = aus([0.2, 0.25, 0.4, 0.5, 1.2, 2, 3.5]), t = aus([10, 30, 60, 120, 300]), Q = I * t;
        return rechne(st, { text: 'Durch ein Gerät fließt ein Strom. Wie viel Ladung fließt in der angegebenen Zeit hindurch?', geg: [['I', I, 'A'], ['t', t, 's']],
          formel: { liste: ['Q=I\\cdot t', 'Q=\\dfrac{I}{t}', 'Q=\\dfrac{t}{I}'] },
          ziel: { titel: 'Ladung berechnen', frage: 'Wie groß ist die Ladung?', praefix: 'Q=', loesung: Q, einheit: 'C' },
          tipps: ['Aus I = Q : t folgt Q = I · t.', '1 A · 1 s = 1 C (Coulomb).'],
          weg: ['Q=' + tz(I) + '\\,\\text{A}\\cdot ' + t + '\\,\\text{s}=' + fmt(Q) + '\\,\\text{C}'] });
      },
      function (st) {
        var x = aus([['Stromstärke', 'Amperemeter', 'in Reihe zum Bauteil'], ['Spannung', 'Voltmeter', 'parallel zum Bauteil']]), amp = x[0] === 'Stromstärke';
        return aufgabe(st, { text: 'Du willst die ' + x[0] + ' an einer Lampe messen. Wie schaltest du das Messgerät?',
          schritte: [S('Messgerät wählen', 'Welches Messgerät brauchst du?', textWahl(['Amperemeter', 'Voltmeter'], amp ? 0 : 1))],
          ziel: Object.assign(textWahl(['in Reihe zur Lampe (der Strom fließt hindurch)', 'parallel zur Lampe (an beiden Anschlüssen)'], amp ? 0 : 1), { titel: 'Schaltung wählen', frage: 'Wie wird es geschaltet?' }),
          tipps: ['Die Stromstärke misst man dort, wo der Strom hindurchfließt.', 'Die Spannung liegt zwischen zwei Punkten an, dort misst man sie.'],
          weg: [{ text: 'Die ' + x[0] + ' misst man mit dem ' + x[1] + ', ' + x[2] + '.' }] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Luftballon wird an den Haaren gerieben und dann an die Wand gehalten. Er bleibt kleben. Warum?', a: ['Der Ballon ist geladen und zieht ungleichnamige Ladungen in der Wand an.', 'Der Ballon ist klebrig geworden.', 'Der Ballon ist magnetisch.', 'Die Wand ist geladen.'], t: 'Beim Reiben werden Elektronen übertragen.', e: 'Beim Reiben nimmt der Ballon Elektronen auf und ist negativ geladen. Er zieht positive Ladungen in der Wand an.' },
          { f: 'Zwei negativ geladene Kugeln hängen nebeneinander. Was passiert?', a: ['Sie stoßen sich ab.', 'Sie ziehen sich an.', 'Nichts.', 'Sie werden neutral.'], t: 'Gleichnamig oder ungleichnamig?', e: 'Gleichnamige Ladungen stoßen sich ab.' },
          { f: 'Welche Teilchen bewegen sich in einem Metalldraht, wenn Strom fließt?', a: ['Elektronen', 'Protonen', 'Atomkerne', 'Luftteilchen'], t: 'Diese Teilchen sind negativ geladen und frei beweglich.', e: 'In Metallen bewegen sich die freien Elektronen.' },
          { f: 'Was gibt die Spannung einer Batterie an?', a: ['wie stark sie den Strom antreibt', 'wie viel Strom in ihr gespeichert ist', 'wie schwer sie ist', 'wie lange sie hält'], t: 'Die Spannung entsteht durch Ladungstrennung.', e: 'Die Spannung ist ein Maß für den Antrieb des Stroms. Sie wird in Volt angegeben.' }
        ]);
      }
    ]
  });

  /* ================= 1.8 Ohmsches Gesetz ================= */
  A.thema('1.8', {
    kurz: 'Der elektrische Widerstand R gibt an, wie stark ein Bauteil den Strom hemmt: ' + m('R=\\frac{U}{I}') + ', Einheit Ohm (Ω), ' + m('1\\,\\Omega=1\\,\\tfrac{\\text{V}}{\\text{A}}') + '. Ohmsches Gesetz: Bei gleicher Temperatur ist die Stromstärke durch einen Metalldraht proportional zur Spannung, R bleibt konstant. Umgestellt: ' + m('U=R\\cdot I') + ' und ' + m('I=\\frac{U}{R}') + '. Ein langer, dünner Draht hat einen größeren Widerstand als ein kurzer, dicker.',
    beispiel: { aufgabe: 'An einem Widerstand liegen 12 V, es fließen 0,4 A. Wie groß ist R?', loesung: m('R=\\frac{12\\,\\text{V}}{0{,}4\\,\\text{A}}=30\\,\\Omega') },
    arten: [
      function (st) {                          /* R aus U und I (I in mA) */
        var R = aus([10, 22, 47, 100, 150, 220, 330, 470, 1000]), I = aus([20, 40, 50, 60, 80, 100, 120]), U = R * I / 1000;
        if (U > 60) { I = Math.round(30000 / R) || 20; U = R * I / 1000; }
        return rechne(st, { text: 'An einem Widerstand misst man Spannung und Stromstärke. Berechne den Widerstand.', geg: [['U', U, 'V'], ['I', I, 'mA']],
          formel: { liste: ['R=\\dfrac{U}{I}', 'R=U\\cdot I', 'R=\\dfrac{I}{U}'] },
          zwischen: [{ titel: 'Stromstärke in Ampere', frage: 'Rechne die Stromstärke in A um.', praefix: 'I=', loesung: I / 1000, einheit: 'A', genau: true }],
          ziel: { titel: 'Widerstand berechnen', frage: 'Wie groß ist R?', praefix: 'R=', loesung: R, einheit: 'Ω' },
          tipps: ['1 A = 1000 mA.', 'R = U : I mit I in Ampere.'],
          weg: ['R=\\dfrac{' + tz(U) + '\\,\\text{V}}{' + tz(I / 1000) + '\\,\\text{A}}=' + R + '\\,\\Omega'] });
      },
      function (st) {                          /* U aus R und I */
        var R = aus([5, 12, 20, 40, 60, 80, 150]), I = aus([0.1, 0.2, 0.25, 0.3, 0.5, 0.8, 1.5]), U = R * I;
        return rechne(st, { text: 'Durch einen Widerstand fließt ein Strom. Welche Spannung liegt an?', geg: [['R', R, 'Ω'], ['I', I, 'A']],
          formel: { liste: ['U=R\\cdot I', 'U=\\dfrac{R}{I}', 'U=\\dfrac{I}{R}'] },
          ziel: { titel: 'Spannung berechnen', frage: 'Wie groß ist U?', praefix: 'U=', loesung: U, einheit: 'V' },
          tipps: ['Stelle R = U : I nach U um.', 'U = R · I'],
          weg: ['U=' + R + '\\,\\Omega\\cdot ' + tz(I) + '\\,\\text{A}=' + fmt(U) + '\\,\\text{V}'] });
      },
      function (st) {                          /* I aus U und R */
        var U = aus([1.5, 4.5, 6, 9, 12, 24, 230]), R = aus([10, 15, 30, 50, 60, 100, 200]), I = U / R;
        return rechne(st, { text: 'Ein Gerät mit dem Widerstand R wird an eine Spannungsquelle angeschlossen. Wie groß ist die Stromstärke?', geg: [['U', U, 'V'], ['R', R, 'Ω']],
          formel: { liste: ['I=\\dfrac{U}{R}', 'I=U\\cdot R', 'I=\\dfrac{R}{U}'] },
          ziel: { titel: 'Stromstärke berechnen', frage: 'Wie groß ist I in Ampere?', praefix: 'I=', loesung: I, einheit: 'A' },
          tipps: ['Stelle R = U : I nach I um.', 'I = U : R'],
          weg: ['I=\\dfrac{' + tz(U) + '\\,\\text{V}}{' + R + '\\,\\Omega}\\approx ' + fmt(I) + '\\,\\text{A}'] });
      }
    ]
  });

  /* ================= 1.9 Reihen- und Parallelschaltung ================= */
  A.thema('1.9', {
    kurz: 'Reihenschaltung: Der Strom hat nur einen Weg, die Stromstärke ist überall gleich. Die Teilspannungen addieren sich zur Gesamtspannung (' + m('U=U_1+U_2') + '), die Widerstände addieren sich: ' + m('R_\\text{ges}=R_1+R_2') + '. Parallelschaltung: An jedem Zweig liegt die volle Spannung. Die Teilströme addieren sich (Knotenregel ' + m('I=I_1+I_2') + '). Der Gesamtwiderstand ist kleiner als jeder Einzelwiderstand: ' + m('\\frac{1}{R_\\text{ges}}=\\frac{1}{R_1}+\\frac{1}{R_2}') + '.',
    beispiel: { aufgabe: 'R₁ = 20 Ω und R₂ = 40 Ω sind in Reihe an 12 V angeschlossen. Wie groß ist die Stromstärke?', loesung: m('R_\\text{ges}=60\\,\\Omega,\\ I=\\frac{12\\,\\text{V}}{60\\,\\Omega}=0{,}2\\,\\text{A}') },
    arten: [
      function (st) {                          /* Reihenschaltung */
        var R1 = aus([10, 20, 30, 40, 50, 100]), R2 = aus([20, 30, 60, 80, 100, 150]), U = aus([6, 9, 12, 24]), Rg = R1 + R2, I = U / Rg, U1 = R1 * I, frageU1 = muenze();
        return rechne(st, { text: 'Zwei Widerstände sind in Reihe geschaltet. ' + (frageU1 ? 'Welche Spannung liegt an R₁?' : 'Wie groß ist die Stromstärke?'), geg: [['R_1', R1, 'Ω'], ['R_2', R2, 'Ω'], ['U', U, 'V']],
          bild: B.schaltung({ art: 'reihe', namen: ['R₁', 'R₂'], quelle: 'U = ' + U + ' V' }),
          zwischen: [{ titel: 'Gesamtwiderstand', frage: 'Berechne den Gesamtwiderstand.', praefix: 'R_\\text{ges}=', loesung: Rg, einheit: 'Ω', genau: true }].concat(frageU1 ? [{ titel: 'Stromstärke', frage: 'Berechne die Stromstärke im Kreis.', praefix: 'I=', loesung: I, einheit: 'A' }] : []),
          ziel: frageU1 ? { titel: 'Teilspannung berechnen', frage: 'Berechne die Spannung an R₁.', praefix: 'U_1=', loesung: U1, einheit: 'V' } : { titel: 'Stromstärke berechnen', frage: 'Berechne die Stromstärke.', praefix: 'I=', loesung: I, einheit: 'A' },
          tipps: ['In Reihe: R_ges = R₁ + R₂, die Stromstärke ist überall gleich.', frageU1 ? 'U₁ = R₁ · I' : 'I = U : R_ges'],
          weg: ['R_\\text{ges}=' + R1 + '\\,\\Omega+' + R2 + '\\,\\Omega=' + Rg + '\\,\\Omega', 'I=\\dfrac{' + U + '\\,\\text{V}}{' + Rg + '\\,\\Omega}\\approx ' + fmt(I) + '\\,\\text{A}'].concat(frageU1 ? ['U_1=' + R1 + '\\,\\Omega\\cdot ' + fmt(I) + '\\,\\text{A}\\approx ' + fmt(U1) + '\\,\\text{V}'] : []) });
      },
      function (st) {                          /* Parallelschaltung */
        var R1 = aus([10, 20, 30, 40, 60]), R2 = aus([15, 20, 50, 60, 120]), U = aus([6, 12, 24]), I1 = U / R1, I2 = U / R2, I = I1 + I2;
        return rechne(st, { text: 'Zwei Widerstände sind parallel geschaltet. Wie groß ist die Stromstärke in der Zuleitung?', geg: [['R_1', R1, 'Ω'], ['R_2', R2, 'Ω'], ['U', U, 'V']],
          bild: B.schaltung({ art: 'parallel', namen: ['R₁', 'R₂'], quelle: 'U = ' + U + ' V' }),
          zwischen: [{ titel: 'Strom durch R₁', frage: 'An R₁ liegt die volle Spannung. Berechne I₁.', praefix: 'I_1=', loesung: I1, einheit: 'A' },
                     { titel: 'Strom durch R₂', frage: 'Berechne I₂.', praefix: 'I_2=', loesung: I2, einheit: 'A' }],
          ziel: { titel: 'Gesamtstrom', frage: 'Wende die Knotenregel an.', praefix: 'I=', loesung: I, einheit: 'A' },
          tipps: ['Parallel: An jedem Widerstand liegt die volle Spannung U.', 'Knotenregel: I = I₁ + I₂'],
          weg: ['I_1=\\dfrac{' + U + '\\,\\text{V}}{' + R1 + '\\,\\Omega}=' + fmt(I1) + '\\,\\text{A}', 'I_2=\\dfrac{' + U + '\\,\\text{V}}{' + R2 + '\\,\\Omega}=' + fmt(I2) + '\\,\\text{A}', 'I=' + fmt(I) + '\\,\\text{A}'] });
      },
      function (st) {                          /* Knoten- und Maschenregel */
        var reihe = muenze();
        if (reihe) {
          var U = aus([9, 12, 24, 230]), U1 = runde(U * zw(0.2, 0.7, 2), 1), U2 = runde(U - U1, 1);
          return rechne(st, { text: 'Zwei Lampen sind in Reihe an ' + U + ' V angeschlossen. An Lampe 1 misst man ' + tt(U1) + ' V. Welche Spannung liegt an Lampe 2?',
            bild: B.schaltung({ art: 'reihe', namen: ['L₁', 'L₂'], quelle: 'U = ' + U + ' V' }),
            zwischen: [{ titel: 'Regel wählen', frage: 'Was gilt in der Reihenschaltung?', wahl: P.formeln(['U=U_1+U_2', 'U=U_1=U_2', 'I=I_1+I_2'], 0) }],
            ziel: { titel: 'Teilspannung', frage: 'Berechne U₂.', praefix: 'U_2=', loesung: U2, einheit: 'V', genau: true },
            tipps: ['In Reihe teilt sich die Spannung auf.', 'U₂ = U − U₁'], weg: ['U_2=' + U + '\\,\\text{V}-' + tz(U1) + '\\,\\text{V}=' + tz(U2) + '\\,\\text{V}'] });
        }
        var I = aus([1.2, 1.5, 2, 2.4, 3]), I1 = runde(I * zw(0.2, 0.7, 2), 2), I2 = runde(I - I1, 2);
        return rechne(st, { text: 'Zwei Geräte sind parallel geschaltet. In der Zuleitung fließen ' + tt(I) + ' A, durch Gerät 1 fließen ' + tt(I1) + ' A. Wie groß ist der Strom durch Gerät 2?',
          bild: B.schaltung({ art: 'parallel', namen: ['G₁', 'G₂'], quelle: 'U' }),
          zwischen: [{ titel: 'Regel wählen', frage: 'Was gilt an einem Knoten?', wahl: P.formeln(['I=I_1+I_2', 'I=I_1=I_2', 'U=U_1+U_2'], 0) }],
          ziel: { titel: 'Teilstrom', frage: 'Berechne I₂.', praefix: 'I_2=', loesung: I2, einheit: 'A', genau: true },
          tipps: ['Am Knoten teilt sich der Strom auf.', 'I₂ = I − I₁'], weg: ['I_2=' + tz(I) + '\\,\\text{A}-' + tz(I1) + '\\,\\text{A}=' + tz(I2) + '\\,\\text{A}'] });
      }
    ]
  });

  /* ================= 1.10 Geschwindigkeit ================= */
  A.thema('1.10', {
    kurz: 'Die Geschwindigkeit gibt an, welchen Weg ein Körper in einer bestimmten Zeit zurücklegt: ' + m('v=\\frac{s}{t}') + '. Einheiten: m/s oder km/h (' + m('1\\,\\tfrac{\\text{m}}{\\text{s}}=3{,}6\\,\\tfrac{\\text{km}}{\\text{h}}') + '). Bei einer gleichförmigen Bewegung ist v konstant; im Zeit-Weg-Diagramm ergibt sich eine Ursprungsgerade. Je steiler die Gerade, desto größer die Geschwindigkeit. Umgestellt: ' + m('s=v\\cdot t') + ', ' + m('t=\\frac{s}{v}') + '.',
    beispiel: { aufgabe: 'Ein Radfahrer fährt 12 km in 40 min. Wie schnell ist er in km/h?', loesung: m('40\\,\\text{min}=\\tfrac{2}{3}\\,\\text{h},\\ v=\\frac{12\\,\\text{km}}{2/3\\,\\text{h}}=18\\,\\tfrac{\\text{km}}{\\text{h}}') },
    arten: [
      function (st) {
        var s = aus([100, 200, 400, 800, 1500, 3000]), v = zw(3, 9, 1), t = runde(s / v, 1), vv = s / t;
        return rechne(st, { text: 'Ein Läufer legt die Strecke in der angegebenen Zeit zurück. Wie groß ist seine Durchschnittsgeschwindigkeit in m/s und in km/h?', geg: [['s', s, 'm'], ['t', t, 's']],
          formel: { liste: ['v=\\dfrac{s}{t}', 'v=s\\cdot t', 'v=\\dfrac{t}{s}'] },
          zwischen: [{ titel: 'In m/s', frage: 'Berechne v in m/s.', praefix: 'v=', loesung: vv, einheit: 'm/s' }],
          ziel: { titel: 'In km/h', frage: 'Rechne in km/h um.', praefix: 'v=', loesung: vv * 3.6, einheit: 'km/h' },
          tipps: ['v = s : t', 'Von m/s in km/h: mal 3,6.'],
          weg: ['v=\\dfrac{' + s + '\\,\\text{m}}{' + tz(t) + '\\,\\text{s}}\\approx ' + fmt(vv) + '\\,\\tfrac{\\text{m}}{\\text{s}}\\approx ' + fmt(vv * 3.6) + '\\,\\tfrac{\\text{km}}{\\text{h}}'] });
      },
      function (st) {
        var v = aus([30, 50, 80, 100, 120, 130]), min = aus([15, 20, 30, 45, 90]), s = v * min / 60;
        return rechne(st, { text: 'Ein Auto fährt ' + min + ' Minuten lang mit konstant ' + v + ' km/h. Welche Strecke legt es zurück?',
          formel: { liste: ['s=v\\cdot t', 's=\\dfrac{v}{t}', 's=\\dfrac{t}{v}'] },
          zwischen: [{ titel: 'Zeit in Stunden', frage: 'Wie viele Stunden sind ' + min + ' Minuten?', praefix: 't=', loesung: min / 60, einheit: 'h' }],
          ziel: { titel: 'Strecke berechnen', frage: 'Wie lang ist die Strecke?', praefix: 's=', loesung: s, einheit: 'km' },
          tipps: ['Rechne die Zeit in Stunden um, weil v in km/h gegeben ist.', 's = v · t'],
          weg: ['s=' + v + '\\,\\tfrac{\\text{km}}{\\text{h}}\\cdot ' + fmt(min / 60) + '\\,\\text{h}=' + fmt(s) + '\\,\\text{km}'] });
      },
      function (st) {                          /* aus dem s-t-Diagramm */
        var v = aus([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), tmax = 10, smax = Math.ceil(v * tmax / 5) * 5, t0 = ganz(2, 8), s0 = v * t0;
        var bild = B.diagramm({ x: [0, tmax], y: [0, smax], dx: 1, dy: smax / 5, xName: 't in s', yName: 's in m', linien: [{ punkte: [[0, 0], [tmax, v * tmax]] }], punkte: [[t0, s0]] });
        return rechne(st, { text: 'Das Diagramm zeigt eine gleichförmige Bewegung. Bestimme die Geschwindigkeit mit dem markierten Punkt.', bild: bild,
          zwischen: [{ titel: 'Punkt ablesen', frage: 'Welchen Weg zeigt der markierte Punkt bei t = ' + t0 + ' s?', praefix: 's=', loesung: s0, einheit: 'm', rel: 0.05 }],
          ziel: { titel: 'Geschwindigkeit berechnen', frage: 'Berechne v = s : t.', praefix: 'v=', loesung: v, einheit: 'm/s', rel: 0.05 },
          tipps: ['Lies am markierten Punkt s und t ab.', 'Die Steigung der Geraden ist die Geschwindigkeit: v = s : t.'],
          weg: ['v=\\dfrac{' + tz(s0) + '\\,\\text{m}}{' + t0 + '\\,\\text{s}}=' + tz(v) + '\\,\\tfrac{\\text{m}}{\\text{s}}'] });
      }
    ]
  });

  /* ================= 1.11 Kraft und Gewichtskraft ================= */
  var ORTE = [['auf der Erde', 9.81], ['auf dem Mond', 1.62], ['auf dem Mars', 3.71], ['auf dem Jupiter', 24.8]];
  A.thema('1.11', {
    kurz: 'Kräfte können Körper verformen oder ihre Bewegung ändern. Eine Kraft hat Betrag, Richtung und Angriffspunkt, man zeichnet sie als Pfeil. Einheit: Newton (N). Die Masse m (in kg) gibt an, wie schwer und träge ein Körper ist; sie ist überall gleich. Die Gewichtskraft hängt vom Ort ab: ' + m('F_G=m\\cdot g') + ', auf der Erde ' + m('g=9{,}81\\,\\tfrac{\\text{N}}{\\text{kg}}') + ', auf dem Mond ' + m('1{,}62\\,\\tfrac{\\text{N}}{\\text{kg}}') + '. Bei einer Feder gilt das hookesche Gesetz ' + m('F=D\\cdot s') + ' (D Federkonstante, s Verlängerung).',
    beispiel: { aufgabe: 'Wie groß ist die Gewichtskraft auf einen 60-kg-Astronauten auf dem Mond?', loesung: m('F_G=60\\,\\text{kg}\\cdot 1{,}62\\,\\tfrac{\\text{N}}{\\text{kg}}\\approx 97\\,\\text{N}') },
    arten: [
      function (st) {
        var o = aus(ORTE), mm = aus([0.2, 0.5, 1.5, 2, 5, 12, 45, 60, 75]), F = mm * o[1];
        return rechne(st, { text: 'Wie groß ist die Gewichtskraft auf einen Körper mit der Masse ' + tt(mm) + ' kg ' + o[0] + '? (Ortsfaktor ' + tt(o[1]) + ' N/kg)',
          formel: { liste: ['F_G=m\\cdot g', 'F_G=\\dfrac{m}{g}', 'F_G=m+g'] },
          ziel: { titel: 'Gewichtskraft berechnen', frage: 'Berechne F_G.', praefix: 'F_G=', loesung: F, einheit: 'N' },
          tipps: ['Die Gewichtskraft ist Masse mal Ortsfaktor.', 'F_G = ' + tt(mm) + ' kg · ' + tt(o[1]) + ' N/kg'],
          weg: ['F_G=' + tz(mm) + '\\,\\text{kg}\\cdot ' + tz(o[1]) + '\\,\\tfrac{\\text{N}}{\\text{kg}}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        var o = aus(ORTE.slice(1)), mm = aus([2, 5, 10, 20, 50]), Fe = mm * 9.81, Fo = mm * o[1];
        return rechne(st, { text: 'Ein Körper erfährt auf der Erde die Gewichtskraft ' + tt(runde(Fe, 1)) + ' N. Wie groß ist seine Gewichtskraft ' + o[0] + '? (Erde 9,81 N/kg, ' + o[0].replace('auf dem ', '') + ' ' + tt(o[1]) + ' N/kg)',
          zwischen: [{ titel: 'Masse bestimmen', frage: 'Berechne die Masse m = F_G : g.', praefix: 'm=', loesung: mm, einheit: 'kg' }],
          ziel: { titel: 'Gewichtskraft dort', frage: 'Berechne die Gewichtskraft ' + o[0] + '.', praefix: 'F_G=', loesung: Fo, einheit: 'N' },
          tipps: ['Die Masse bleibt überall gleich.', 'Erst m = F_G : 9,81 N/kg, dann mal den neuen Ortsfaktor.'],
          weg: ['m=\\dfrac{' + tz(runde(Fe, 1)) + '\\,\\text{N}}{9{,}81\\,\\tfrac{\\text{N}}{\\text{kg}}}\\approx ' + mm + '\\,\\text{kg}', 'F_G=' + mm + '\\,\\text{kg}\\cdot ' + tz(o[1]) + '\\,\\tfrac{\\text{N}}{\\text{kg}}\\approx ' + fmt(Fo) + '\\,\\text{N}'] });
      },
      function (st) {                          /* Hookesches Gesetz */
        var D = aus([20, 25, 40, 50, 80, 100, 200]), scm = aus([2, 3, 4, 5, 6, 8, 12]), F = D * scm / 100, rueck = muenze();
        if (rueck) return rechne(st, { text: 'Eine Feder wird mit ' + tt(F) + ' N um ' + scm + ' cm gedehnt. Wie groß ist ihre Federkonstante?',
          formel: { liste: ['D=\\dfrac{F}{s}', 'D=F\\cdot s', 'D=\\dfrac{s}{F}'] },
          zwischen: [{ titel: 'Dehnung in Metern', frage: 'Rechne die Dehnung in m um.', praefix: 's=', loesung: scm / 100, einheit: 'm', genau: true }],
          ziel: { titel: 'Federkonstante', frage: 'Berechne D.', praefix: 'D=', loesung: D, einheit: 'N/m' },
          tipps: ['F = D · s, also D = F : s.', 's in Metern einsetzen: 1 cm = 0,01 m.'],
          weg: ['D=\\dfrac{' + tz(F) + '\\,\\text{N}}{' + tz(scm / 100) + '\\,\\text{m}}=' + D + '\\,\\tfrac{\\text{N}}{\\text{m}}'] });
        return rechne(st, { text: 'Eine Feder hat die Federkonstante ' + D + ' N/m. Mit welcher Kraft muss man ziehen, um sie um ' + scm + ' cm zu dehnen?',
          formel: { liste: ['F=D\\cdot s', 'F=\\dfrac{D}{s}', 'F=\\dfrac{s}{D}'] },
          zwischen: [{ titel: 'Dehnung in Metern', frage: 'Rechne die Dehnung in m um.', praefix: 's=', loesung: scm / 100, einheit: 'm', genau: true }],
          ziel: { titel: 'Kraft berechnen', frage: 'Berechne F.', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['Hookesches Gesetz: F = D · s.', 's in Metern einsetzen.'],
          weg: ['F=' + D + '\\,\\tfrac{\\text{N}}{\\text{m}}\\cdot ' + tz(scm / 100) + '\\,\\text{m}=' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Astronaut fliegt von der Erde zum Mond. Was ändert sich?', a: ['nur seine Gewichtskraft', 'nur seine Masse', 'Masse und Gewichtskraft', 'nichts'], t: 'Die Masse ist eine Eigenschaft des Körpers.', e: 'Die Masse bleibt gleich. Die Gewichtskraft ist auf dem Mond etwa sechsmal kleiner.' },
          { f: 'Welche Angaben braucht man, um eine Kraft vollständig zu beschreiben?', a: ['Betrag, Richtung und Angriffspunkt', 'nur den Betrag', 'Masse und Volumen', 'Betrag und Einheit'], t: 'Man zeichnet Kräfte als Pfeile.', e: 'Eine Kraft ist eine gerichtete Größe: Länge (Betrag), Richtung und Angriffspunkt des Pfeils.' },
          { f: 'In welcher Einheit misst man Kräfte?', a: ['Newton (N)', 'Kilogramm (kg)', 'Joule (J)', 'Watt (W)'], t: 'Benannt nach Isaac Newton.', e: 'Kräfte misst man in Newton. Kilogramm ist die Einheit der Masse.' }
        ]);
      }
    ]
  });

  /* ================= 1.12 Trägheit und Wechselwirkung ================= */
  A.thema('1.12', {
    kurz: 'Trägheitsgesetz: Ein Körper bleibt in Ruhe oder bewegt sich gleichförmig geradeaus weiter, solange keine resultierende Kraft auf ihn wirkt. Darum werden Fahrgäste beim Bremsen nach vorn geschoben. Wechselwirkungsgesetz: Übt ein Körper A eine Kraft auf B aus, so übt B eine gleich große, entgegengesetzte Kraft auf A aus (actio = reactio). Wirken mehrere Kräfte entlang einer Linie, addiert man sie (gleiche Richtung) oder subtrahiert sie (Gegenrichtung) zur resultierenden Kraft. Ist sie null, herrscht Kräftegleichgewicht.',
    beispiel: { aufgabe: 'Beim Tauziehen zieht Team A mit 900 N nach links, Team B mit 750 N nach rechts. Wie groß ist die resultierende Kraft?', loesung: m('900\\,\\text{N}-750\\,\\text{N}=150\\,\\text{N}') + ' nach links.' },
    arten: [
      function (st) {
        var gleich = muenze(), F1 = ganz(3, 15) * 50, F2 = ganz(2, 14) * 50;
        if (!gleich && F1 === F2) F2 += 50;
        var Fr = gleich ? F1 + F2 : Math.abs(F1 - F2), richt = F1 > F2 ? 'nach rechts' : 'nach links';
        return aufgabe(st, { text: gleich ? 'Zwei Personen schieben ein Auto in dieselbe Richtung, mit ' + F1 + ' N und ' + F2 + ' N. Wie groß ist die resultierende Kraft?' : 'Beim Tauziehen zieht Team A mit ' + F1 + ' N nach rechts, Team B mit ' + F2 + ' N nach links. Wie groß ist die resultierende Kraft?',
          schritte: [S('Richtungen vergleichen', 'Wirken die Kräfte in dieselbe Richtung?', jaNein(gleich))].concat(gleich ? [] : [S('Richtung', 'In welche Richtung zeigt die resultierende Kraft?', textWahl(['nach rechts', 'nach links'], F1 > F2 ? 0 : 1))]),
          ziel: wert({ titel: 'Betrag', frage: 'Wie groß ist die resultierende Kraft?', praefix: 'F_\\text{res}=', loesung: Fr, einheit: 'N', genau: true }),
          tipps: ['Gleiche Richtung: addieren. Gegenrichtung: subtrahieren.', 'Die resultierende Kraft zeigt in Richtung der größeren Kraft.'],
          weg: ['F_\\text{res}=' + (gleich ? F1 + '+' + F2 : Math.max(F1, F2) + '-' + Math.min(F1, F2)) + '=' + Fr + '\\,\\text{N}' + (gleich ? '' : '\\ \\text{' + richt + '}')] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Bus bremst plötzlich. Warum kippen die stehenden Fahrgäste nach vorn?', a: ['Ihr Körper will sich wegen der Trägheit weiterbewegen.', 'Der Bus schiebt sie nach vorn.', 'Die Luft im Bus drückt sie.', 'Die Schwerkraft wird größer.'], t: 'Denke an das Trägheitsgesetz.', e: 'Die Füße werden mit dem Bus abgebremst, der Oberkörper bewegt sich wegen seiner Trägheit weiter.' },
          { f: 'Warum soll man im Auto einen Sicherheitsgurt tragen?', a: ['Bei einem Aufprall bewegt sich der Körper wegen der Trägheit weiter, der Gurt bremst ihn ab.', 'Der Gurt macht das Auto schneller.', 'Der Gurt verringert die Masse.', 'Der Gurt verhindert Reibung.'], t: 'Was passiert mit dem Körper, wenn das Auto plötzlich steht?', e: 'Ohne Gurt fliegt der Körper mit der alten Geschwindigkeit weiter gegen Lenkrad oder Scheibe.' },
          { f: 'Ein Schlittschuhläufer stößt sich von einer Bande ab. Was bewirkt, dass er sich bewegt?', a: ['Die Bande übt eine Gegenkraft auf ihn aus.', 'Seine eigene Kraft auf die Bande.', 'Die Trägheit.', 'Die Gewichtskraft.'], t: 'Wechselwirkungsgesetz: actio = reactio.', e: 'Er drückt gegen die Bande, die Bande drückt gleich stark zurück. Diese Gegenkraft beschleunigt ihn.' },
          { f: 'Wie bewegt sich eine Rakete im Weltraum vorwärts, obwohl dort keine Luft ist?', a: ['Sie stößt Gas nach hinten aus, das Gas drückt die Rakete nach vorn.', 'Sie stößt sich an der Luft ab.', 'Die Sonne zieht sie.', 'Gar nicht.'], t: 'Rückstoß ist eine Wechselwirkung.', e: 'Die Rakete übt eine Kraft auf das Gas aus, das Gas eine gleich große Gegenkraft auf die Rakete.' },
          { f: 'Ein Buch liegt ruhig auf einem Tisch. Welche Aussage stimmt?', a: ['Gewichtskraft und Kraft des Tisches heben sich auf (Kräftegleichgewicht).', 'Auf das Buch wirkt keine Kraft.', 'Nur die Gewichtskraft wirkt.', 'Der Tisch zieht das Buch an.'], t: 'Das Buch bewegt sich nicht, obwohl es eine Gewichtskraft hat.', e: 'Die Tischplatte drückt mit gleich großer Kraft nach oben. Die resultierende Kraft ist null.' }
        ]);
      }
    ]
  });

  /* ================= 1.13 Dichte ================= */
  var DICHTE = [['Kork', 0.24], ['Holz (Fichte)', 0.5], ['Eis', 0.92], ['Wasser', 1.0], ['Aluminium', 2.7], ['Eisen', 7.87], ['Kupfer', 8.96], ['Blei', 11.3], ['Gold', 19.3]];
  A.thema('1.13', {
    kurz: 'Die Dichte gibt an, welche Masse ein Kubikzentimeter eines Stoffes hat: ' + m('\\rho=\\frac{m}{V}') + ', Einheit ' + m('\\tfrac{\\text{g}}{\\text{cm}^3}') + ' (gleich ' + m('\\tfrac{\\text{kg}}{\\text{dm}^3}') + '; ' + m('1\\,\\tfrac{\\text{g}}{\\text{cm}^3}=1000\\,\\tfrac{\\text{kg}}{\\text{m}^3}') + '). Die Dichte ist eine Stoffeigenschaft: Wasser 1,0, Aluminium 2,7, Eisen 7,9, Gold 19,3 g/cm³. Das Volumen unregelmäßiger Körper misst man mit dem Überlaufgefäß oder dem Messzylinder.',
    beispiel: { aufgabe: 'Ein Metallwürfel hat die Masse 54 g und das Volumen 20 cm³. Aus welchem Metall ist er?', loesung: m('\\rho=\\frac{54\\,\\text{g}}{20\\,\\text{cm}^3}=2{,}7\\,\\tfrac{\\text{g}}{\\text{cm}^3}') + ' – das ist Aluminium.' },
    arten: [
      function (st) {
        var i = ganz(0, DICHTE.length - 1), s = DICHTE[i], V = ganz(2, 25) * 2, mm = runde(s[1] * V, 1);
        var auswahl = H.mische(DICHTE.filter(function (x, k) { return k !== i; })).slice(0, 3).concat([s]);
        auswahl.sort(function (a, b) { return a[1] - b[1]; });
        var ziel = textWahl(auswahl.map(function (x) { return x[0] + ' (' + tt(x[1]) + ' g/cm³)'; }), auswahl.indexOf(s));
        ziel.titel = 'Stoff bestimmen'; ziel.frage = 'Aus welchem Stoff besteht der Körper?';
        return rechne(st, { text: 'Ein Körper hat die Masse ' + tt(mm) + ' g und das Volumen ' + V + ' cm³. Aus welchem Stoff besteht er?',
          formel: { liste: ['\\rho=\\dfrac{m}{V}', '\\rho=m\\cdot V', '\\rho=\\dfrac{V}{m}'] },
          zwischen: [{ titel: 'Dichte berechnen', frage: 'Berechne die Dichte.', praefix: '\\rho=', loesung: mm / V, einheit: 'g/cm³' }],
          ziel: ziel,
          tipps: ['ρ = m : V', 'Vergleiche den Wert mit den Dichten in der Auswahl.'],
          weg: ['\\rho=\\dfrac{' + tz(mm) + '\\,\\text{g}}{' + V + '\\,\\text{cm}^3}\\approx ' + fmt(mm / V) + '\\,\\tfrac{\\text{g}}{\\text{cm}^3}', '\\text{' + s[0] + '}'] });
      },
      function (st) {
        var s = aus(DICHTE), V = aus([10, 25, 50, 100, 250, 500, 1000]), mm = s[1] * V;
        return rechne(st, { text: 'Welche Masse hat ein Körper aus ' + s[0] + ' mit dem Volumen ' + V + ' cm³? (Dichte ' + tt(s[1]) + ' g/cm³)',
          formel: { liste: ['m=\\rho\\cdot V', 'm=\\dfrac{\\rho}{V}', 'm=\\dfrac{V}{\\rho}'] },
          ziel: { titel: 'Masse berechnen', frage: 'Berechne m in Gramm.', praefix: 'm=', loesung: mm, einheit: 'g' },
          tipps: ['Stelle ρ = m : V nach m um.', 'm = ρ · V'],
          weg: ['m=' + tz(s[1]) + '\\,\\tfrac{\\text{g}}{\\text{cm}^3}\\cdot ' + V + '\\,\\text{cm}^3=' + fmt(mm) + '\\,\\text{g}'] });
      },
      function (st) {                          /* Messzylinder */
        var s = aus(DICHTE.slice(4)), V1 = ganz(4, 12) * 10, V = ganz(2, 9) * 2, V2 = V1 + V, mm = runde(s[1] * V, 1);
        return rechne(st, { text: 'Ein Stein aus Metall (Masse ' + tt(mm) + ' g) wird in einen Messzylinder mit Wasser gelegt. Der Wasserstand steigt von ' + V1 + ' mL auf ' + V2 + ' mL. Wie groß ist die Dichte?',
          zwischen: [{ titel: 'Volumen bestimmen', frage: 'Wie groß ist das Volumen des Steins? (1 mL = 1 cm³)', praefix: 'V=', loesung: V, einheit: 'cm³', genau: true }],
          ziel: { titel: 'Dichte berechnen', frage: 'Berechne ρ.', praefix: '\\rho=', loesung: mm / V, einheit: 'g/cm³' },
          tipps: ['Das Volumen ist die Differenz der Wasserstände.', 'ρ = m : V'],
          weg: ['V=' + V2 + '-' + V1 + '=' + V + '\\,\\text{cm}^3', '\\rho=\\dfrac{' + tz(mm) + '\\,\\text{g}}{' + V + '\\,\\text{cm}^3}\\approx ' + fmt(mm / V) + '\\,\\tfrac{\\text{g}}{\\text{cm}^3}'] });
      }
    ]
  });

  /* ================= 1.14 Druck ================= */
  A.thema('1.14', {
    kurz: 'Druck ist Kraft pro Fläche: ' + m('p=\\frac{F}{A}') + ', Einheit Pascal: ' + m('1\\,\\text{Pa}=1\\,\\tfrac{\\text{N}}{\\text{m}^2}') + ', ' + m('1\\,\\text{bar}=100\\,000\\,\\text{Pa}') + '. In Flüssigkeiten wirkt der Druck in alle Richtungen gleich. Der Schweredruck nimmt mit der Tiefe zu: ' + m('p=\\rho\\cdot g\\cdot h') + '; in Wasser steigt er pro 10 m Tiefe um etwa 1 bar. Hydraulik: Der Druck ist überall gleich, darum gilt ' + m('\\frac{F_1}{A_1}=\\frac{F_2}{A_2}') + '; mit kleinem Kolben kann man große Kräfte erzeugen.',
    beispiel: { aufgabe: 'Eine Kiste (600 N) steht auf einer Fläche von 0,2 m². Wie groß ist der Druck?', loesung: m('p=\\frac{600\\,\\text{N}}{0{,}2\\,\\text{m}^2}=3000\\,\\text{Pa}') },
    arten: [
      function (st) {
        var F = ganz(2, 20) * 50, A2 = aus([0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.25, 0.5]), p = F / A2;
        return rechne(st, { text: 'Ein Körper drückt mit seiner Gewichtskraft auf den Boden. Wie groß ist der Druck?', geg: [['F', F, 'N'], ['A', A2, 'm²']],
          formel: { liste: ['p=\\dfrac{F}{A}', 'p=F\\cdot A', 'p=\\dfrac{A}{F}'] },
          ziel: { titel: 'Druck berechnen', frage: 'Berechne p in Pascal.', praefix: 'p=', loesung: p, einheit: 'Pa' },
          tipps: ['Druck = Kraft : Fläche', '1 Pa = 1 N/m²'],
          weg: ['p=\\dfrac{' + F + '\\,\\text{N}}{' + tz(A2) + '\\,\\text{m}^2}=' + fmt(p) + '\\,\\text{Pa}'] });
      },
      function (st) {                          /* Schweredruck */
        var h = aus([2, 5, 8, 10, 15, 20, 30, 40]), p = 1000 * 9.81 * h;
        return rechne(st, { text: 'Ein Taucher ist ' + h + ' m tief im Wasser. Wie groß ist der Schweredruck des Wassers dort? (ρ = 1000 kg/m³, g = 9,81 N/kg)',
          formel: { liste: ['p=\\rho\\cdot g\\cdot h', 'p=\\dfrac{\\rho\\cdot g}{h}', 'p=\\rho\\cdot h'] },
          zwischen: [{ titel: 'Druck in Pascal', frage: 'Berechne p in Pa.', praefix: 'p=', loesung: p, einheit: 'Pa' }],
          ziel: { titel: 'In bar', frage: 'Rechne in bar um (1 bar = 100 000 Pa).', praefix: 'p=', loesung: p / 1e5, einheit: 'bar' },
          tipps: ['Schweredruck: p = ρ · g · h.', 'Teile durch 100 000, um bar zu erhalten.'],
          weg: ['p=1000\\cdot 9{,}81\\cdot ' + h + '\\,\\text{Pa}\\approx ' + fmt(p) + '\\,\\text{Pa}\\approx ' + fmt(p / 1e5) + '\\,\\text{bar}'] });
      },
      function (st) {                          /* Hydraulik */
        var A1 = aus([2, 4, 5, 10]), A2 = A1 * aus([10, 20, 25, 50, 100]), F1 = ganz(2, 10) * 50, F2 = F1 * A2 / A1;
        return rechne(st, { text: 'Bei einer hydraulischen Hebebühne drückt man mit ' + F1 + ' N auf den kleinen Kolben (' + A1 + ' cm²). Welche Kraft wirkt auf den großen Kolben (' + A2 + ' cm²)?',
          zwischen: [{ titel: 'Druck im Öl', frage: 'Berechne den Druck im Öl in N/cm².', praefix: 'p=', loesung: F1 / A1, einheit: 'N/cm²' }],
          ziel: { titel: 'Kraft am großen Kolben', frage: 'Berechne F₂ = p · A₂.', praefix: 'F_2=', loesung: F2, einheit: 'N' },
          tipps: ['Der Druck ist in der ganzen Flüssigkeit gleich.', 'F₂ = p · A₂'],
          weg: ['p=\\dfrac{' + F1 + '\\,\\text{N}}{' + A1 + '\\,\\text{cm}^2}=' + fmt(F1 / A1) + '\\,\\tfrac{\\text{N}}{\\text{cm}^2}', 'F_2=' + fmt(F1 / A1) + '\\cdot ' + A2 + '\\,\\text{N}=' + fmt(F2) + '\\,\\text{N}'] });
      }
    ]
  });

  /* ================= 1.15 Auftrieb ================= */
  A.thema('1.15', {
    kurz: 'Jeder Körper in einer Flüssigkeit erfährt eine Auftriebskraft nach oben. Archimedes: Die Auftriebskraft ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit: ' + m('F_A=\\rho_\\text{Fl}\\cdot g\\cdot V') + '. Ein Körper sinkt, wenn seine Gewichtskraft größer als die Auftriebskraft ist, er schwimmt, wenn sie kleiner ist, er schwebt bei Gleichheit. Vergleich der Dichten: ' + m('\\rho_\\text{K}>\\rho_\\text{Fl}') + ' sinkt, ' + m('\\rho_\\text{K}<\\rho_\\text{Fl}') + ' schwimmt.',
    beispiel: { aufgabe: 'Ein Stein mit 0,5 dm³ Volumen liegt im Wasser. Wie groß ist die Auftriebskraft?', loesung: '0,5 dm³ Wasser haben die Masse 0,5 kg, also ' + m('F_A=0{,}5\\,\\text{kg}\\cdot 9{,}81\\,\\tfrac{\\text{N}}{\\text{kg}}\\approx 4{,}9\\,\\text{N}') + '.' },
    arten: [
      function (st) {
        var V = aus([0.2, 0.5, 1, 1.5, 2, 4, 10]), fl = aus([['Wasser', 1.0], ['Salzwasser', 1.03], ['Spiritus', 0.79]]), mm = V * fl[1], F = mm * 9.81;
        return rechne(st, { text: 'Ein Körper mit dem Volumen ' + tt(V) + ' dm³ ist ganz in ' + fl[0] + ' (ρ = ' + tt(fl[1]) + ' kg/dm³) eingetaucht. Wie groß ist die Auftriebskraft?',
          zwischen: [{ titel: 'Masse der verdrängten Flüssigkeit', frage: 'Welche Masse hat die verdrängte Flüssigkeit?', praefix: 'm=', loesung: mm, einheit: 'kg' }],
          ziel: { titel: 'Auftriebskraft', frage: 'Berechne die Gewichtskraft dieser Flüssigkeit.', praefix: 'F_A=', loesung: F, einheit: 'N' },
          tipps: ['Archimedes: F_A = Gewichtskraft der verdrängten Flüssigkeit.', 'm = ρ · V, dann F_A = m · 9,81 N/kg.'],
          weg: ['m=' + tz(fl[1]) + '\\cdot ' + tz(V) + '\\,\\text{kg}=' + fmt(mm) + '\\,\\text{kg}', 'F_A=' + fmt(mm) + '\\,\\text{kg}\\cdot 9{,}81\\,\\tfrac{\\text{N}}{\\text{kg}}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {                          /* Federkraftmesser */
        var FL = runde(zw(2, 12, 1), 1), FA = runde(FL * zw(0.1, 0.45, 2), 1), FW = runde(FL - FA, 1);
        return rechne(st, { text: 'Ein Körper hängt an einem Federkraftmesser. In Luft zeigt er ' + tt(FL) + ' N, ganz in Wasser getaucht nur noch ' + tt(FW) + ' N. Wie groß ist die Auftriebskraft und wie groß ist das Volumen des Körpers?',
          zwischen: [{ titel: 'Auftriebskraft', frage: 'Um wie viel ist die Anzeige kleiner geworden?', praefix: 'F_A=', loesung: FA, einheit: 'N', genau: true }],
          ziel: { titel: 'Volumen', frage: 'Welches Volumen Wasser hat diese Gewichtskraft? (1 dm³ Wasser: 9,81 N)', praefix: 'V=', loesung: FA / 9.81, einheit: 'dm³' },
          tipps: ['F_A = F_Luft − F_Wasser.', 'V = F_A : 9,81 N/dm³ (für Wasser).'],
          weg: ['F_A=' + tz(FL) + '\\,\\text{N}-' + tz(FW) + '\\,\\text{N}=' + tz(FA) + '\\,\\text{N}', 'V=\\dfrac{' + tz(FA) + '}{9{,}81}\\,\\text{dm}^3\\approx ' + fmt(FA / 9.81) + '\\,\\text{dm}^3'] });
      },
      function (st) {                          /* Schwimmen oder sinken */
        var k = aus(DICHTE.filter(function (x) { return x[0] !== 'Wasser'; })), fl = aus([['Wasser', 1.0], ['Salzwasser', 1.03], ['Quecksilber', 13.6], ['Speiseöl', 0.92]]);
        if (k[1] === fl[1]) fl = ['Wasser', 1.0];
        var schwimmt = k[1] < fl[1];
        return aufgabe(st, { text: 'Ein Vollkörper aus ' + k[0] + ' (ρ = ' + tt(k[1]) + ' g/cm³) wird in ' + fl[0] + ' (ρ = ' + tt(fl[1]) + ' g/cm³) gelegt. Schwimmt er oder sinkt er?',
          schritte: [S('Dichten vergleichen', 'Ist die Dichte des Körpers kleiner als die der Flüssigkeit?', jaNein(schwimmt))],
          ziel: Object.assign(textWahl(['Er schwimmt.', 'Er sinkt.'], schwimmt ? 0 : 1), { titel: 'Entscheiden', frage: 'Was passiert?' }),
          tipps: ['Kleinere Dichte als die Flüssigkeit: schwimmt.', 'Größere Dichte: sinkt.'],
          weg: [{ text: tt(k[1]) + (schwimmt ? ' < ' : ' > ') + tt(fl[1]) + ': Der Körper ' + (schwimmt ? 'schwimmt.' : 'sinkt.') }] });
      }
    ]
  });
  void f; void K;

  /* ================= Ergänzungen 22.12.2026 (KLP NW/Physik GE): Auge und Brille, Jahreszeiten und Mondphasen ================= */
  A.THEMEN['1.4'].kurz += ' <b>Auge:</b> Die Augenlinse ist eine Sammellinse und erzeugt auf der Netzhaut ein umgekehrtes, verkleinertes Bild. Bei Kurzsichtigkeit entsteht das Bild vor der Netzhaut (Korrektur mit Zerstreuungslinse), bei Weitsichtigkeit dahinter (Korrektur mit Sammellinse).';
  A.THEMEN['1.4'].arten.push(function (st) {
    return quiz(st, [
      { f: 'Ein kurzsichtiger Mensch sieht in der Ferne unscharf. Welche Brillengläser braucht er?', a: ['Zerstreuungslinsen', 'Sammellinsen', 'Gläser ohne Brechung', 'Prismen'], t: 'Beim kurzsichtigen Auge entsteht das Bild vor der Netzhaut.', e: 'Eine Zerstreuungslinse weitet das Lichtbündel etwas auf. Dadurch rückt das Bild nach hinten auf die Netzhaut.' },
      { f: 'Wie ist das Bild auf der Netzhaut?', a: ['umgekehrt und verkleinert', 'aufrecht und verkleinert', 'aufrecht und vergrößert', 'umgekehrt und vergrößert'], t: 'Die Augenlinse ist eine Sammellinse, der Gegenstand ist weit weg.', e: 'Eine Sammellinse erzeugt von weit entfernten Gegenständen ein umgekehrtes, verkleinertes, reelles Bild. Das Gehirn „dreht“ es wieder um.' },
      { f: 'Was passiert im Auge, wenn du von einem fernen Gegenstand auf einen nahen schaust?', a: ['Die Augenlinse wird stärker gewölbt.', 'Die Augenlinse wird flacher.', 'Die Pupille wird größer.', 'Die Netzhaut rückt nach vorn.'], t: 'Für nahe Gegenstände braucht man eine kleinere Brennweite.', e: 'Der Ringmuskel zieht sich zusammen, die Linse wölbt sich stärker und bricht stärker (Akkommodation).' }
    ]);
  });
  A.THEMEN['1.6'].kurz += ' <b>Jahreszeiten</b> entstehen, weil die Erdachse geneigt ist (etwa 23,5°): Im Sommer fällt das Sonnenlicht steiler ein und die Tage sind länger. <b>Mondphasen</b> entstehen, weil wir die von der Sonne beleuchtete Mondhälfte von der Erde aus verschieden weit sehen.';
  A.THEMEN['1.6'].arten.push(function (st) {
    return quiz(st, [
      { f: 'Warum ist es bei uns im Sommer wärmer als im Winter?', a: ['Die Sonnenstrahlen fallen steiler ein und die Tage sind länger, weil die Erdachse geneigt ist.', 'Die Erde ist im Sommer näher an der Sonne.', 'Die Sonne strahlt im Sommer stärker.', 'Im Sommer gibt es weniger Wolken.'], t: 'Denke an die schräg stehende Erdachse.', e: 'Durch die Neigung der Erdachse ist die Nordhalbkugel im Sommer der Sonne zugeneigt: steilerer Einfall (mehr Energie pro Fläche) und längere Tage. Im Januar ist die Erde der Sonne sogar am nächsten.' },
      { f: 'Wie entsteht Neumond?', a: ['Der Mond steht zwischen Erde und Sonne; wir sehen seine unbeleuchtete Seite.', 'Der Erdschatten fällt auf den Mond.', 'Der Mond ist hinter der Sonne.', 'Der Mond leuchtet in dieser Zeit nicht selbst.'], t: 'Der Mond leuchtet nicht selbst, er wird von der Sonne beleuchtet.', e: 'Bei Neumond ist die beleuchtete Hälfte von uns abgewandt. Fällt der Erdschatten auf den Mond, ist das eine Mondfinsternis, keine Mondphase.' },
      { f: 'Wie lange dauert es ungefähr von einem Vollmond zum nächsten?', a: ['etwa 29,5 Tage', 'etwa 7 Tage', 'etwa 365 Tage', 'etwa 24 Stunden'], t: 'Danach ist der Monat benannt.', e: 'Ein Mondumlauf von Phase zu Phase dauert etwa 29,5 Tage, ungefähr ein Monat.' }
    ]);
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
