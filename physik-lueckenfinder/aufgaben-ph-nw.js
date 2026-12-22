/* Aufgaben Physik – Klasse 5/6 Naturwissenschaften (physikalische Anteile): N1 bis N8.
   Grundlage: Kernlehrplan Naturwissenschaften Gesamtschule NRW (integrierter Unterricht Jg. 5/6). */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, ganz = H.ganz, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, S = H.schritt, aufgabe = H.aufgabe,
      wert = P.wert, g = P.g, gt = P.gt, tz = P.tz, tt = P.tt, ganzzahl = P.ganzzahl, jaNein = P.jaNein, texte = P.texte, textWahl = P.textWahl,
      rechne = P.rechne, quiz = P.quiz, BB = P.BB, B = P.B;

  /* ================= N1 Temperatur messen ================= */
  A.thema('N1', {
    kurz: 'Die Temperatur gibt an, wie warm oder kalt etwas ist. Wir messen sie mit dem Thermometer in Grad Celsius (°C). Die Celsius-Skala hat zwei Fixpunkte: Eis schmilzt bei 0 °C, Wasser siedet bei 100 °C (bei normalem Luftdruck). Temperaturen unter 0 °C haben ein Minus. Einen Temperaturunterschied gibt man oft in Kelvin (K) an: 1 K ist so groß wie 1 °C.',
    beispiel: { aufgabe: 'Morgens sind es −3 °C, mittags 8 °C. Um wie viel ist es wärmer geworden?', loesung: 'Von −3 °C bis 0 °C sind es 3 Grad, von 0 °C bis 8 °C noch 8 Grad. Zusammen 11 Grad, also 11 K.' },
    arten: [
      function (st) {                          /* Temperaturunterschied über 0 hinweg */
        var a = -ganz(2, 12), b = ganz(3, 18);
        return aufgabe(st, { text: 'Morgens zeigt das Thermometer ' + tt(a) + ' °C, am Nachmittag ' + b + ' °C. Um wie viel Grad ist die Temperatur gestiegen?',
          schritte: [S('Bis 0 °C', 'Um wie viel Grad steigt die Temperatur von ' + tt(a) + ' °C bis 0 °C?', ganzzahl({ loesung: String(-a), einheit: 'K' })),
                     S('Ab 0 °C', 'Um wie viel Grad steigt sie danach von 0 °C bis ' + b + ' °C?', ganzzahl({ loesung: String(b), einheit: 'K' }))],
          ziel: ganzzahl({ titel: 'Unterschied angeben', frage: 'Wie groß ist der Temperaturunterschied insgesamt?', loesung: String(b - a), einheit: 'K' }),
          tipps: ['Rechne in zwei Teilen: erst bis 0 °C, dann weiter.', 'Addiere ' + (-a) + ' und ' + b + '.'],
          weg: [(-a) + '+' + b + '=' + (b - a) + '\\,\\text{K}'] });
      },
      function (st) {                          /* Thermometer ablesen */
        var fieber = muenze(), von = fieber ? 35 : -10, bis = fieber ? 42 : 30, schritt = fieber ? 0.2 : 2, wertv;
        do { wertv = runde(von + schritt * ganz(1, Math.round((bis - von) / schritt) - 1), 1); } while (wertv === 0);
        var bild = BB.zahlenstrahl({ von: von, bis: bis, schritt: schritt, haupt: fieber ? 5 : 5, zahlen: fieber ? [35, 36, 37, 38, 39, 40, 41, 42] : [-10, 0, 10, 20, 30], pfeile: [{ x: wertv, name: '?' }], titel: 'Thermometerskala' });
        return aufgabe(st, { text: 'Lies die Temperatur ab, auf die der Pfeil zeigt (' + (fieber ? 'Fieberthermometer' : 'Außenthermometer') + ').', bild: bild,
          schritte: [S('Skalenteilung bestimmen', 'Wie viel Grad liegen zwischen zwei kleinen Strichen?', wert({ loesung: schritt, einheit: '°C', genau: true }))],
          ziel: wert({ titel: 'Temperatur ablesen', frage: 'Welche Temperatur zeigt der Pfeil?', loesung: wertv, einheit: '°C', genau: true }),
          tipps: ['Suche den nächsten beschrifteten Strich links vom Pfeil und zähle die kleinen Striche weiter.', 'Ein kleiner Strich bedeutet ' + tt(schritt) + ' °C.'],
          weg: [tz(wertv) + '\\,\\text{°C}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Bei welcher Temperatur siedet Wasser bei normalem Luftdruck?', a: ['100 °C', '0 °C', '50 °C', '37 °C'], t: 'Das ist der obere Fixpunkt der Celsius-Skala.', e: 'Wasser siedet bei 100 °C, Eis schmilzt bei 0 °C. Das sind die beiden Fixpunkte.' },
          { f: 'Welche Temperatur hat ein gesunder Mensch ungefähr?', a: ['37 °C', '20 °C', '42 °C', '100 °C'], t: 'Fieber beginnt bei etwa 38 °C.', e: 'Die normale Körpertemperatur liegt bei etwa 37 °C.' },
          { f: 'Warum steigt die Flüssigkeit im Thermometer, wenn es wärmer wird?', a: ['Die Flüssigkeit dehnt sich beim Erwärmen aus.', 'Die Flüssigkeit wird leichter.', 'Das Glas zieht sich zusammen.', 'Die Luft drückt die Flüssigkeit nach oben.'], t: 'Denke an die Wärmeausdehnung.', e: 'Fast alle Stoffe dehnen sich beim Erwärmen aus. Im engen Röhrchen sieht man das gut.' },
          { f: 'Was bedeutet „Die Temperatur ist um 5 K gestiegen“?', a: ['Es ist 5 Grad wärmer geworden.', 'Es sind jetzt 5 °C.', 'Es ist 5 Grad kälter geworden.', 'Es sind jetzt −5 °C.'], t: 'K (Kelvin) benutzt man für Temperaturunterschiede.', e: 'Ein Unterschied von 1 K ist genauso groß wie 1 °C. Es ist also 5 Grad wärmer.' }
        ]);
      }
    ]
  });

  /* ================= N2 Aggregatzustände ================= */
  var STOFFE = [['Wasser', 0, 100], ['Ethanol (Alkohol)', -114, 78], ['Quecksilber', -39, 357], ['Blei', 327, 1749], ['Eisen', 1538, 2862], ['Stickstoff', -210, -196]];
  A.thema('N2', {
    kurz: 'Stoffe können fest, flüssig oder gasförmig sein. Das sind die drei Aggregatzustände. Im Teilchenmodell bestehen alle Stoffe aus winzigen Teilchen, die sich ständig bewegen. Im Feststoff sitzen sie fest an ihren Plätzen, in Flüssigkeiten sind sie gegeneinander verschiebbar, im Gas fliegen sie frei herum. Übergänge: schmelzen (fest → flüssig), erstarren (flüssig → fest), verdampfen/sieden (flüssig → gasförmig), kondensieren (gasförmig → flüssig).',
    beispiel: { aufgabe: 'Welchen Aggregatzustand hat Blei bei 400 °C? (Schmelztemperatur 327 °C, Siedetemperatur 1749 °C)', loesung: '400 °C liegt zwischen Schmelz- und Siedetemperatur. Blei ist flüssig.' },
    arten: [
      function (st) {                          /* Aggregatzustand aus Schmelz- und Siedetemperatur */
        var s = aus(STOFFE), z = ganz(0, 2), T;
        if (z === 0) T = s[1] - ganz(5, 40); else if (z === 1) T = ganz(s[1] + 3, s[2] - 3); else T = s[2] + ganz(5, 80);
        return aufgabe(st, { text: 'Welchen Aggregatzustand hat ' + s[0] + ' bei ' + tt(T) + ' °C?', gegeben: '\\text{Schmelztemperatur }' + tz(s[1]) + '\\,\\text{°C},\\quad\\text{Siedetemperatur }' + tz(s[2]) + '\\,\\text{°C}',
          schritte: [S('Mit der Schmelztemperatur vergleichen', 'Liegt ' + tt(T) + ' °C über der Schmelztemperatur?', jaNein(T > s[1]))],
          ziel: Object.assign(textWahl(['fest', 'flüssig', 'gasförmig'], z), { titel: 'Aggregatzustand angeben', frage: 'Welcher Aggregatzustand liegt vor?' }),
          tipps: ['Unter der Schmelztemperatur ist der Stoff fest, über der Siedetemperatur gasförmig.', 'Dazwischen ist er flüssig.'],
          weg: [{ text: 'Der Stoff ist bei ' + tt(T) + ' °C ' + ['fest', 'flüssig', 'gasförmig'][z] + '.' }] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wie heißt der Übergang von flüssig zu gasförmig?', a: ['Verdampfen', 'Kondensieren', 'Erstarren', 'Schmelzen'], t: 'Beim Kochen von Wasser passiert genau das.', e: 'Flüssig → gasförmig heißt verdampfen (beim Sieden). Umgekehrt heißt es kondensieren.' },
          { f: 'Wie heißt der Übergang von gasförmig zu flüssig, zum Beispiel an einem kalten Spiegel im Bad?', a: ['Kondensieren', 'Verdampfen', 'Schmelzen', 'Sublimieren'], t: 'Aus Wasserdampf werden Tröpfchen.', e: 'Gasförmig → flüssig heißt kondensieren.' },
          { f: 'Wie verhalten sich die Teilchen in einem Feststoff?', a: ['Sie schwingen an festen Plätzen hin und her.', 'Sie fliegen frei durch den Raum.', 'Sie stehen völlig still.', 'Sie gleiten aneinander vorbei.'], t: 'Ein Feststoff behält seine Form.', e: 'Im Feststoff halten die Teilchen fest zusammen und schwingen nur um ihre Plätze.' },
          { f: 'Was passiert mit der Bewegung der Teilchen, wenn ein Stoff erwärmt wird?', a: ['Die Teilchen bewegen sich schneller.', 'Die Teilchen werden größer.', 'Die Teilchen bewegen sich langsamer.', 'Es kommen neue Teilchen dazu.'], t: 'Temperatur hat mit der Teilchenbewegung zu tun.', e: 'Je höher die Temperatur, desto schneller bewegen sich die Teilchen. Die Teilchen selbst werden nicht größer.' },
          { f: 'In welchem Aggregatzustand lässt sich ein Stoff am leichtesten zusammendrücken?', a: ['gasförmig', 'flüssig', 'fest', 'in allen gleich'], t: 'Wo ist am meisten Platz zwischen den Teilchen?', e: 'Im Gas sind die Abstände zwischen den Teilchen groß. Darum lässt es sich zusammendrücken.' }
        ]);
      },
      function (st) {                          /* Temperaturverlauf beim Erhitzen */
        var s = aus(STOFFE.slice(0, 2)), dauer = ganz(4, 8);
        return quiz(st, [
          { f: 'Eis wird gleichmäßig erhitzt. Während das Eis schmilzt, bleibt die Temperatur bei 0 °C stehen. Warum?', a: ['Die zugeführte Energie wird zum Schmelzen gebraucht.', 'Das Thermometer ist kaputt.', 'Das Eis gibt Wärme ab.', 'Die Teilchen werden langsamer.'], t: 'Beim Schmelzen müssen die Teilchen ihre festen Plätze verlassen.', e: 'Solange der Stoff schmilzt, steckt die Energie im Lösen der Teilchen von ihren Plätzen. Die Temperatur steigt erst wieder, wenn alles geschmolzen ist.' },
          { f: s[0] + ' wird ' + dauer + ' Minuten lang bis zum Sieden erhitzt und siedet dann weiter. Was zeigt das Thermometer, solange es siedet?', a: ['Die Temperatur bleibt bei der Siedetemperatur (' + s[2] + ' °C).', 'Die Temperatur steigt immer weiter.', 'Die Temperatur sinkt.', 'Die Temperatur springt auf 0 °C.'], t: 'Beim Sieden wird die Energie für das Verdampfen gebraucht.', e: 'Während des Siedens bleibt die Temperatur bei der Siedetemperatur stehen.' }
        ]);
      }
    ]
  });

  /* ================= N3 Wärmeausdehnung und Wärmetransport ================= */
  A.thema('N3', {
    kurz: 'Beim Erwärmen dehnen sich fast alle Stoffe aus, beim Abkühlen ziehen sie sich zusammen. Gase dehnen sich stark aus, Flüssigkeiten weniger, Feststoffe am wenigsten. Darum haben Brücken Dehnungsfugen. Wärme gelangt auf drei Arten von warm nach kalt: durch Wärmeleitung (in festen Körpern, Metalle leiten gut), durch Wärmeströmung (warmes Wasser oder warme Luft steigt auf und nimmt Wärme mit) und durch Wärmestrahlung (auch durch den leeren Raum, wie bei der Sonne).',
    beispiel: { aufgabe: 'Warum wird der Griff eines Metalllöffels im heißen Tee warm?', loesung: 'Durch Wärmeleitung: Metall leitet Wärme gut vom heißen Ende zum Griff.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'Wie kommt die Wärme der Sonne zur Erde?', a: ['durch Wärmestrahlung', 'durch Wärmeleitung', 'durch Wärmeströmung', 'gar nicht, nur Licht'], t: 'Zwischen Sonne und Erde ist fast leerer Raum.', e: 'Nur Wärmestrahlung braucht keinen Stoff. Sie kommt auch durch den leeren Weltraum.' },
          { f: 'Ein Heizkörper erwärmt die Luft im ganzen Zimmer. Wie wird die Wärme vor allem verteilt?', a: ['durch Wärmeströmung', 'durch Wärmeleitung', 'durch Wärmestrahlung', 'durch Schall'], t: 'Warme Luft steigt nach oben.', e: 'Die warme Luft steigt auf, kühlt ab und sinkt wieder. Diese Luftbewegung trägt die Wärme: Wärmeströmung.' },
          { f: 'Warum fühlt sich ein Metallgeländer im Winter kälter an als ein Holzgeländer?', a: ['Metall leitet die Wärme der Hand schneller weg.', 'Metall ist wirklich viel kälter.', 'Holz erzeugt Wärme.', 'Metall strahlt Kälte aus.'], t: 'Beide haben die gleiche Temperatur wie die Luft.', e: 'Beide sind gleich kalt. Metall ist ein guter Wärmeleiter und leitet die Wärme schnell von der Hand weg.' },
          { f: 'Wie hält eine Thermoskanne Getränke warm?', a: ['Der luftleere Raum zwischen den Wänden verhindert Leitung und Strömung, die Verspiegelung hält Strahlung zurück.', 'Sie heizt mit einer kleinen Batterie.', 'Das Glas speichert die Wärme.', 'Der Deckel zieht Wärme an.'], t: 'Die Thermoskanne unterbindet alle drei Arten des Wärmetransports.', e: 'Im Vakuum gibt es keine Leitung und keine Strömung. Die verspiegelte Wand wirft die Wärmestrahlung zurück.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum haben Brücken Dehnungsfugen?', a: ['Die Brücke dehnt sich im Sommer aus und braucht Platz.', 'Damit Regenwasser abfließt.', 'Damit die Brücke leichter wird.', 'Damit Autos langsamer fahren.'], t: 'Denke an die Temperatur im Sommer und im Winter.', e: 'Beton und Stahl dehnen sich bei Wärme aus. Ohne Fugen würde die Brücke reißen oder sich verbiegen.' },
          { f: 'Ein Bimetallstreifen aus Eisen und Kupfer wird erwärmt. Was passiert?', a: ['Er biegt sich, weil sich Kupfer stärker ausdehnt als Eisen.', 'Er wird gerade länger, ohne sich zu biegen.', 'Er schrumpft.', 'Nichts.'], t: 'Zwei Metalle dehnen sich unterschiedlich stark aus.', e: 'Kupfer dehnt sich stärker aus als Eisen. Weil die Streifen fest verbunden sind, biegt sich der Streifen zum Eisen hin.' },
          { f: 'Welcher Stoff dehnt sich beim Erwärmen um 10 K am stärksten aus?', a: ['Luft', 'Wasser', 'Eisen', 'Glas'], t: 'Gase, Flüssigkeiten, Feststoffe: Wer dehnt sich am meisten aus?', e: 'Gase dehnen sich viel stärker aus als Flüssigkeiten und Feststoffe.' },
          { f: 'Eine Flasche ist randvoll mit Wasser gefüllt und wird im Gefrierfach vergessen. Was passiert?', a: ['Die Flasche kann platzen, weil Eis mehr Platz braucht als Wasser.', 'Das Wasser schrumpft beim Gefrieren.', 'Nichts, Eis braucht genauso viel Platz.', 'Das Wasser wird gasförmig.'], t: 'Wasser ist eine Ausnahme (Anomalie des Wassers).', e: 'Wasser dehnt sich beim Gefrieren aus. Eis braucht etwa ein Elftel mehr Platz, darum kann die Flasche platzen.' }
        ]);
      }
    ]
  });

  /* ================= N4 Licht und Schatten ================= */
  A.thema('N4', {
    kurz: 'Licht kommt von Lichtquellen (Sonne, Lampe, Kerze). Andere Körper sehen wir, weil sie Licht zurückwerfen. Licht breitet sich geradlinig aus, wir zeichnen es als Lichtstrahl mit Pfeil. Hinter einem undurchsichtigen Körper entsteht ein Schatten. Je näher der Körper an der Lampe steht, desto größer ist sein Schatten an der Wand. Bei zwei Lampen gibt es Kernschatten (kein Licht) und Halbschatten (Licht von nur einer Lampe). Licht ist sehr schnell: etwa 300 000 km pro Sekunde.',
    beispiel: { aufgabe: 'Eine 10 cm hohe Figur steht 20 cm vor einer kleinen Lampe. Die Wand ist 60 cm von der Lampe entfernt. Wie hoch ist der Schatten?', loesung: 'Die Wand ist 3-mal so weit weg wie die Figur. Der Schatten ist 3-mal so hoch: 30 cm.' },
    arten: [
      function (st) {                          /* Schattengröße über Strahlensatz (Vielfache) */
        var f = ganz(2, 5), a = ganz(2, 6) * 10, h = ganz(2, 8), w = a * f;
        return rechne(st, { text: 'Eine kleine Lampe beleuchtet eine Figur. Wie hoch ist der Schatten an der Wand?', geg: [['\\text{Höhe der Figur}', h, 'cm'], ['\\text{Abstand Lampe–Figur}', a, 'cm'], ['\\text{Abstand Lampe–Wand}', w, 'cm']],
          zwischen: [{ titel: 'Vergleichen', frage: 'Wie oft passt der Abstand zur Figur in den Abstand zur Wand?', loesung: f, genau: true, einheit: 'mal' }],
          ziel: { titel: 'Schattenhöhe berechnen', frage: 'Wie hoch ist der Schatten?', loesung: h * f, einheit: 'cm', genau: true },
          tipps: ['Rechne ' + w + ' : ' + a + '.', 'So oft weiter weg, so oft höher ist der Schatten.'],
          weg: [w + ':' + a + '=' + f, h + '\\,\\text{cm}\\cdot ' + f + '=' + (h * f) + '\\,\\text{cm}'] });
      },
      function (st) {                          /* Lichtlaufzeit */
        var ziel = aus([['vom Mond zur Erde', 384000, 's'], ['von der Sonne zur Erde', 150000000, 'min']]), t = ziel[1] / 300000;
        return rechne(st, { text: 'Licht legt in einer Sekunde etwa 300 000 km zurück. Wie lange braucht Licht ' + ziel[0] + '? (Entfernung ' + tt(ziel[1]) + ' km)',
          formel: { titel: 'Rechenweg wählen', frage: 'Wie rechnest du die Zeit aus?', liste: ['\\text{Zeit}=\\text{Strecke}:\\text{Geschwindigkeit}', '\\text{Zeit}=\\text{Strecke}\\cdot\\text{Geschwindigkeit}', '\\text{Zeit}=\\text{Geschwindigkeit}:\\text{Strecke}'] },
          zwischen: ziel[2] === 'min' ? [{ titel: 'Zeit in Sekunden', frage: 'Teile die Entfernung durch 300 000 km.', loesung: t, einheit: 's' }] : [],
          ziel: { titel: 'Zeit angeben', frage: ziel[2] === 'min' ? 'Wie viele Minuten sind das?' : 'Wie viele Sekunden braucht das Licht?', loesung: ziel[2] === 'min' ? t / 60 : t, einheit: ziel[2] },
          tipps: ['Teile die Entfernung durch die Strecke pro Sekunde.', ziel[2] === 'min' ? 'Eine Minute hat 60 Sekunden.' : tt(ziel[1]) + ' : 300 000'],
          weg: [tz(ziel[1]) + ':' + '300\\,000=' + P.fmt(t) + '\\,\\text{s}' + (ziel[2] === 'min' ? '\\approx' + P.fmt(t / 60) + '\\,\\text{min}' : '')] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum kannst du einen Tisch sehen, obwohl er nicht leuchtet?', a: ['Er wirft Licht einer Lichtquelle zurück in dein Auge.', 'Deine Augen senden Sehstrahlen aus.', 'Er leuchtet ganz schwach selbst.', 'Er ist warm.'], t: 'Damit wir etwas sehen, muss Licht ins Auge fallen.', e: 'Beleuchtete Körper streuen das Licht der Lichtquelle. Dieses Licht fällt in unser Auge.' },
          { f: 'Zwei Lampen beleuchten einen Ball. Wie nennt man den Bereich, in den von keiner Lampe Licht fällt?', a: ['Kernschatten', 'Halbschatten', 'Schlagschatten', 'Lichtkegel'], t: 'Es gibt dunkle und halbdunkle Bereiche.', e: 'Wo kein Licht ankommt, ist der Kernschatten. Wo Licht von einer Lampe ankommt, ist Halbschatten.' },
          { f: 'Eine Figur wird näher an die Lampe gestellt. Was passiert mit dem Schatten an der Wand?', a: ['Er wird größer.', 'Er wird kleiner.', 'Er bleibt gleich.', 'Er verschwindet.'], t: 'Zeichne die Randstrahlen von der Lampe an der Figur vorbei.', e: 'Je näher die Figur an der Lampe, desto weiter gehen die Randstrahlen auseinander: Der Schatten wird größer.' },
          { f: 'Welcher Körper ist eine Lichtquelle?', a: ['eine brennende Kerze', 'der Mond', 'ein Spiegel', 'ein weißes Blatt Papier'], t: 'Eine Lichtquelle erzeugt selbst Licht.', e: 'Die Kerze erzeugt Licht. Mond, Spiegel und Papier werfen nur Licht zurück.' }
        ]);
      }
    ]
  });

  /* ================= N5 Schall ================= */
  A.thema('N5', {
    kurz: 'Schall entsteht, wenn ein Körper schwingt, zum Beispiel eine Saite oder die Stimmbänder. Die Schwingung wird über die Luft weitergegeben bis zum Ohr. Im luftleeren Raum gibt es keinen Schall. Die Frequenz gibt an, wie viele Schwingungen pro Sekunde stattfinden (Einheit Hertz, Hz): hohe Frequenz → hoher Ton. Die Amplitude ist die Weite der Schwingung: große Amplitude → lauter Ton. Schall ist in Luft etwa 340 m/s schnell.',
    beispiel: { aufgabe: 'Nach einem Blitz hörst du den Donner 6 s später. Wie weit ist das Gewitter entfernt?', loesung: m('340\\,\\tfrac{\\text{m}}{\\text{s}}\\cdot 6\\,\\text{s}=2\\,040\\,\\text{m}') + ', also etwa 2 km.' },
    arten: [
      function (st) {                          /* Gewitterentfernung */
        var t = ganz(2, 12), s = 340 * t;
        return rechne(st, { text: 'Nach einem Blitz hörst du den Donner ' + t + ' Sekunden später. Wie weit ist das Gewitter entfernt? Schall legt in Luft 340 m pro Sekunde zurück.',
          ziel: { titel: 'Entfernung berechnen', frage: 'Wie viele Meter ist das Gewitter entfernt?', loesung: s, einheit: 'm', rel: 0.01 },
          zwischen: [{ titel: 'Strecke pro Sekunde', frage: 'Wie viele Meter legt der Schall in einer Sekunde zurück?', loesung: 340, einheit: 'm', genau: true }],
          tipps: ['Das Licht des Blitzes ist fast sofort da, der Schall braucht länger.', 'Rechne 340 m · ' + t + '.'],
          weg: ['340\\,\\text{m}\\cdot ' + t + '=' + tz(s) + '\\,\\text{m}'] });
      },
      function (st) {                          /* Frequenz aus Schwingungen */
        var n = ganz(2, 9) * 50, t = aus([0.5, 1, 2, 4]), f = n / t;
        return rechne(st, { text: 'Eine Stimmgabel schwingt in ' + tt(t) + ' s genau ' + n + '-mal hin und her. Wie groß ist ihre Frequenz?',
          formel: { titel: 'Rechenweg wählen', frage: 'Wie berechnest du die Frequenz?', liste: ['f=\\dfrac{\\text{Anzahl der Schwingungen}}{\\text{Zeit}}', 'f=\\text{Anzahl}\\cdot\\text{Zeit}', 'f=\\dfrac{\\text{Zeit}}{\\text{Anzahl der Schwingungen}}'] },
          ziel: { titel: 'Frequenz berechnen', frage: 'Wie viele Schwingungen sind es in einer Sekunde?', loesung: f, einheit: 'Hz', genau: true },
          tipps: ['Die Frequenz ist die Anzahl der Schwingungen in einer Sekunde.', 'Rechne ' + n + ' : ' + tt(t) + '.'],
          weg: [n + ':' + tz(t) + '\\,\\text{s}=' + tz(f) + '\\,\\text{Hz}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Eine Gitarrensaite wird stärker angezupft. Was ändert sich?', a: ['Der Ton wird lauter.', 'Der Ton wird höher.', 'Der Ton wird tiefer.', 'Nichts.'], t: 'Stärker anzupfen heißt: weiter ausschwingen.', e: 'Die Amplitude wird größer, der Ton wird lauter. Die Tonhöhe bleibt gleich.' },
          { f: 'Ein Ton hat eine höhere Frequenz als ein anderer. Wie klingt er?', a: ['höher', 'tiefer', 'lauter', 'leiser'], t: 'Frequenz = Schwingungen pro Sekunde.', e: 'Mehr Schwingungen pro Sekunde bedeuten einen höheren Ton.' },
          { f: 'Warum hören Astronauten im Weltraum keinen Knall?', a: ['Im Weltraum gibt es keine Luft, die den Schall weiterträgt.', 'Es ist dort zu kalt.', 'Der Helm schluckt alle Töne.', 'Schall ist im Weltraum zu schnell.'], t: 'Schall braucht einen Stoff, der mitschwingt.', e: 'Schall breitet sich nur in Stoffen aus (Luft, Wasser, Metall). Im Vakuum gibt es keinen Schall.' },
          { f: 'Menschen hören Frequenzen von etwa 20 Hz bis 20 000 Hz. Wie heißt Schall über 20 000 Hz?', a: ['Ultraschall', 'Infraschall', 'Hörschall', 'Lärm'], t: '„Ultra“ heißt „jenseits“ oder „darüber“.', e: 'Schall über 20 000 Hz heißt Ultraschall. Fledermäuse und Hunde hören ihn, wir nicht.' }
        ]);
      }
    ]
  });

  /* ================= N6 Stromkreise ================= */
  var LEITER = [['Kupferdraht', true], ['Eisennagel', true], ['Bleistiftmine (Graphit)', true], ['Alufolie', true], ['Münze', true], ['Holzstab', false], ['Plastiklineal', false], ['Glasstab', false], ['Radiergummi', false], ['Papier', false], ['trockene Luft', false], ['Porzellanteller', false]];
  A.thema('N6', {
    kurz: 'Eine Lampe leuchtet nur, wenn der Stromkreis geschlossen ist: Von einem Pol der Batterie führt ein ununterbrochener Weg aus Leitern über die Lampe zurück zum anderen Pol. Metalle und Graphit sind Leiter, Holz, Kunststoff, Glas und Luft sind Isolatoren (Nichtleiter). Ein Schalter öffnet oder schließt den Kreis. UND-Schaltung: Zwei Schalter hintereinander, beide müssen geschlossen sein. ODER-Schaltung: zwei Schalter nebeneinander, einer reicht. Achtung: Ein Kurzschluss (Weg ohne Gerät) ist gefährlich.',
    beispiel: { aufgabe: 'Eine Klingel soll nur klingeln, wenn sowohl der Schalter an der Tür als auch der Hauptschalter geschlossen sind. Welche Schaltung brauchst du?', loesung: 'Beide Schalter müssen geschlossen sein: eine UND-Schaltung. Die Schalter werden hintereinander geschaltet.' },
    arten: [
      function (st) {                          /* Leiter oder Isolator */
        var x = aus(LEITER);
        return aufgabe(st, { text: 'In einen Stromkreis mit Batterie und Lampe wird als Verbindungsstück eingebaut: ' + x[0] + '. Leuchtet die Lampe?',
          schritte: [S('Material bestimmen', 'Ist das Material ein Metall oder Graphit?', jaNein(x[1]))],
          ziel: Object.assign(textWahl(['Ja, es ist ein Leiter.', 'Nein, es ist ein Isolator.'], x[1] ? 0 : 1), { titel: 'Entscheiden', frage: 'Leuchtet die Lampe?' }),
          tipps: ['Metalle und Graphit leiten den Strom.', 'Holz, Kunststoff, Glas, Gummi, Papier, Porzellan und Luft leiten nicht.'],
          weg: [{ text: x[0] + ' ist ' + (x[1] ? 'ein Leiter. Die Lampe leuchtet.' : 'ein Isolator. Die Lampe leuchtet nicht.') }] });
      },
      function (st) {                          /* UND/ODER */
        var und = muenze(), s1 = muenze(), s2 = muenze();
        var an = und ? (s1 && s2) : (s1 || s2), z = function (b) { return b ? 'geschlossen' : 'offen'; };
        return aufgabe(st, { text: 'In einer ' + (und ? 'UND-Schaltung (Schalter hintereinander)' : 'ODER-Schaltung (Schalter nebeneinander)') + ' ist Schalter 1 ' + z(s1) + ' und Schalter 2 ' + z(s2) + '. Leuchtet die Lampe?',
          schritte: [S('Regel klären', und ? 'Müssen bei der UND-Schaltung beide Schalter geschlossen sein?' : 'Reicht bei der ODER-Schaltung ein geschlossener Schalter?', jaNein(true))],
          ziel: Object.assign(jaNein(an), { titel: 'Entscheiden', frage: 'Leuchtet die Lampe?' }),
          tipps: [und ? 'Hintereinander: Der Strom muss durch beide Schalter.' : 'Nebeneinander: Der Strom hat zwei Wege.', 'Prüfe, ob es einen geschlossenen Weg gibt.'],
          weg: [{ text: an ? 'Es gibt einen geschlossenen Weg, die Lampe leuchtet.' : 'Der Stromkreis ist unterbrochen, die Lampe leuchtet nicht.' }] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Was passiert bei einem Kurzschluss?', a: ['Der Strom fließt ohne Gerät direkt zurück, Leitungen können sehr heiß werden.', 'Die Lampe leuchtet heller.', 'Es fließt gar kein Strom.', 'Die Batterie lädt sich auf.'], t: 'Beim Kurzschluss gibt es einen Weg ohne Gerät.', e: 'Der Strom wird sehr groß. Drähte werden heiß, es kann brennen. Sicherungen schalten darum ab.' },
          { f: 'Warum darf man nie mit Gegenständen in eine Steckdose fassen?', a: ['Der Mensch leitet den Strom, das ist lebensgefährlich.', 'Die Steckdose geht kaputt.', 'Der Strom ist zu schwach.', 'Die Sicherung braucht dann zu lange.'], t: 'Auch der menschliche Körper ist ein Leiter.', e: 'Die Spannung der Steckdose (230 V) treibt einen gefährlichen Strom durch den Körper.' },
          { f: 'Eine Lampe soll von zwei Stellen aus (unten und oben an der Treppe) an- und ausgeschaltet werden. Welche Schaltung nimmt man?', a: ['Wechselschaltung', 'UND-Schaltung', 'Kurzschluss', 'Reihenschaltung von zwei Lampen'], t: 'Jeder Schalter soll den Zustand umschalten können.', e: 'Mit zwei Wechselschaltern kann man von beiden Stellen aus schalten.' }
        ]);
      }
    ]
  });

  /* ================= N7 Magnete ================= */
  A.thema('N7', {
    kurz: 'Jeder Magnet hat einen Nordpol und einen Südpol. Gleiche Pole stoßen sich ab, ungleiche Pole ziehen sich an. Magnete ziehen Eisen, Nickel und Cobalt an, aber nicht Kupfer, Aluminium, Holz oder Kunststoff. Um den Magneten herum ist ein Magnetfeld. Feldlinien zeigen es: Sie laufen außen vom Nordpol zum Südpol. Ein Kompass ist eine drehbare Magnetnadel. Ihr Nordpol zeigt nach Norden, weil dort ein magnetischer Südpol der Erde liegt.',
    beispiel: { aufgabe: 'Zwei Stabmagnete liegen mit Nordpol an Nordpol. Was passiert?', loesung: 'Gleiche Pole stoßen sich ab. Die Magnete bewegen sich voneinander weg.' },
    arten: [
      function (st) {
        var p = [['Nordpol', 'Nordpol', false], ['Südpol', 'Südpol', false], ['Nordpol', 'Südpol', true], ['Südpol', 'Nordpol', true]][ganz(0, 3)];
        return aufgabe(st, { text: 'Der ' + p[0] + ' eines Magneten wird an den ' + p[1] + ' eines anderen Magneten gehalten. Was passiert?',
          schritte: [S('Pole vergleichen', 'Sind es gleiche Pole?', jaNein(!p[2]))],
          ziel: Object.assign(textWahl(['Sie ziehen sich an.', 'Sie stoßen sich ab.'], p[2] ? 0 : 1), { titel: 'Entscheiden', frage: 'Was passiert?' }),
          tipps: ['Gleiche Pole stoßen sich ab.', 'Ungleiche Pole ziehen sich an.'],
          weg: [{ text: p[2] ? 'Ungleiche Pole ziehen sich an.' : 'Gleiche Pole stoßen sich ab.' }] });
      },
      function (st) {
        var x = aus([['Eisennagel', true, 0], ['Büroklammer aus Stahl', true, 0], ['Nickelmünze', true, 1], ['Kupferdraht', false, 2], ['Aluminiumdose', false, 3], ['Goldring', false, 4], ['Holzstück', false, 5], ['Plastiklöffel', false, 6]]);
        return aufgabe(st, { text: 'Wird ein ' + x[0] + ' von einem Magneten angezogen?',
          schritte: [S('Stoff bestimmen', 'Aus welchem Stoff besteht der Gegenstand vor allem?', textWahl(['Eisen (Stahl)', 'Nickel', 'Kupfer', 'Aluminium', 'Gold', 'Holz', 'Kunststoff'], x[2]))],
          ziel: Object.assign(jaNein(x[1]), { titel: 'Entscheiden', frage: 'Wird er angezogen?' }),
          tipps: ['Nur Eisen, Nickel und Cobalt (und Stahl, der Eisen enthält) werden angezogen.', 'Kupfer, Aluminium und Gold sind Metalle, aber nicht magnetisch.'],
          weg: [{ text: x[1] ? 'Ja, das Material enthält Eisen oder Nickel.' : 'Nein, das Material ist nicht magnetisch.' }] });
      },
      function (st) {
        return quiz(st, [
          { f: 'In welche Richtung zeigen die Feldlinien außerhalb eines Stabmagneten?', a: ['vom Nordpol zum Südpol', 'vom Südpol zum Nordpol', 'im Kreis um die Mitte', 'nach oben'], t: 'Das ist eine Festlegung.', e: 'Außerhalb des Magneten laufen die Feldlinien vom Nordpol zum Südpol.' },
          { f: 'Ein Stabmagnet wird in der Mitte durchgebrochen. Was erhältst du?', a: ['zwei kleinere Magnete mit je einem Nord- und Südpol', 'einen Nordpol und einen Südpol einzeln', 'zwei unmagnetische Stücke', 'einen Magneten und ein Stück Eisen'], t: 'Denke an die Elementarmagnete.', e: 'Jedes Stück besteht aus geordneten Elementarmagneten. Es hat wieder einen Nord- und einen Südpol.' },
          { f: 'Warum zeigt der Nordpol einer Kompassnadel nach Norden?', a: ['Im Norden liegt ein magnetischer Südpol der Erde, der ihn anzieht.', 'Im Norden ist es kälter.', 'Die Nadel ist so angeklebt.', 'Im Norden liegt ein magnetischer Nordpol.'], t: 'Ungleiche Pole ziehen sich an.', e: 'Die Erde ist wie ein großer Magnet. Nahe dem geografischen Nordpol liegt ihr magnetischer Südpol.' },
          { f: 'Wie kann man einen Eisennagel magnetisieren?', a: ['Man streicht mehrmals in einer Richtung mit einem Magneten darüber.', 'Man erhitzt ihn stark.', 'Man schlägt mit einem Hammer darauf.', 'Man legt ihn ins Wasser.'], t: 'Die Elementarmagnete müssen geordnet werden.', e: 'Das Streichen richtet die Elementarmagnete aus. Erhitzen oder Schlagen bringt sie dagegen durcheinander.' }
        ]);
      }
    ]
  });

  /* ================= N8 Hebel ================= */
  A.thema('N8', {
    kurz: 'Ein Hebel ist eine Stange, die sich um einen Drehpunkt dreht. Der Abstand vom Drehpunkt zur Kraft heißt Kraftarm, der Abstand zur Last heißt Lastarm. Hebelgesetz: Der Hebel ist im Gleichgewicht, wenn Kraft mal Kraftarm gleich Last mal Lastarm ist: ' + m('F_1\\cdot a_1=F_2\\cdot a_2') + '. Ein langer Kraftarm spart Kraft. Kräfte misst man in Newton (N). Auf 1 kg wirkt auf der Erde eine Gewichtskraft von etwa 10 N.',
    beispiel: { aufgabe: 'An einer Wippe sitzt links ein Kind (300 N) 2 m vom Drehpunkt. Wo muss rechts ein Kind mit 400 N sitzen?', loesung: m('300\\,\\text{N}\\cdot 2\\,\\text{m}=600\\,\\text{Nm}') + ', ' + m('600:400=1{,}5') + '. Das Kind sitzt 1,5 m vom Drehpunkt.' },
    arten: [
      function (st) {                          /* gesuchte Kraft */
        var a1 = ganz(1, 4), a2 = ganz(2, 8), F2 = ganz(1, 8) * 10, F1 = F2 * a2 / a1;
        if (a2 <= a1) a2 = a1 + ganz(1, 3), F1 = F2 * a2 / a1;
        var bild = B.hebel({ max: 8, links: [a1, '?', ''], rechts: [a2, tt(F2) + ' N', ''] });
        return rechne(st, { text: 'Der Hebel soll im Gleichgewicht sein. Wie groß muss die Kraft links sein? (Ein Strich auf dem Hebel = 10 cm)', bild: bild,
          geg: [['a_1', a1 * 10, 'cm'], ['F_2', F2, 'N'], ['a_2', a2 * 10, 'cm']],
          zwischen: [{ titel: 'Rechte Seite ausrechnen', frage: 'Berechne Kraft mal Arm auf der rechten Seite.', praefix: 'F_2\\cdot a_2=', loesung: F2 * a2 * 10, einheit: 'N·cm', genau: true }],
          ziel: { titel: 'Kraft links berechnen', frage: 'Teile durch den linken Arm.', praefix: 'F_1=', loesung: F1, einheit: 'N' },
          tipps: ['Hebelgesetz: F₁ · a₁ = F₂ · a₂.', 'F₁ = F₂ · a₂ : a₁'],
          weg: ['F_1=\\dfrac{' + F2 + '\\,\\text{N}\\cdot ' + (a2 * 10) + '\\,\\text{cm}}{' + (a1 * 10) + '\\,\\text{cm}}=' + P.fmt(F1) + '\\,\\text{N}'] });
      },
      function (st) {                          /* gesuchter Abstand an der Wippe */
        var F1 = ganz(25, 45) * 10, a1 = aus([1.5, 2, 2.5]), F2 = ganz(30, 60) * 10, a2 = F1 * a1 / F2;
        return rechne(st, { text: 'Auf einer Wippe sitzt links ein Kind mit der Gewichtskraft ' + F1 + ' N im Abstand ' + tt(a1) + ' m vom Drehpunkt. Wie weit vom Drehpunkt muss rechts ein Kind mit ' + F2 + ' N sitzen, damit die Wippe im Gleichgewicht ist?',
          zwischen: [{ titel: 'Linke Seite ausrechnen', frage: 'Berechne Kraft mal Arm auf der linken Seite.', praefix: 'F_1\\cdot a_1=', loesung: F1 * a1, einheit: 'Nm', genau: true }],
          ziel: { titel: 'Abstand berechnen', frage: 'Teile durch die Kraft rechts.', praefix: 'a_2=', loesung: a2, einheit: 'm' },
          tipps: ['Hebelgesetz: F₁ · a₁ = F₂ · a₂.', 'a₂ = F₁ · a₁ : F₂'],
          weg: ['a_2=\\dfrac{' + F1 + '\\,\\text{N}\\cdot ' + tz(a1) + '\\,\\text{m}}{' + F2 + '\\,\\text{N}}\\approx' + P.fmt(a2) + '\\,\\text{m}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum lässt sich eine Mutter mit einem langen Schraubenschlüssel leichter lösen?', a: ['Der Kraftarm ist länger, man braucht weniger Kraft.', 'Der lange Schlüssel ist schwerer.', 'Der Lastarm ist länger.', 'Die Mutter wird dabei warm.'], t: 'Kraft mal Kraftarm muss gleich bleiben.', e: 'Bei längerem Kraftarm reicht eine kleinere Kraft für dieselbe Wirkung.' },
          { f: 'Bei welchem Werkzeug liegt der Drehpunkt zwischen Kraft und Last (zweiseitiger Hebel)?', a: ['Schere', 'Schubkarre', 'Nussknacker', 'Pinzette'], t: 'Zweiseitig: Kraft und Last auf verschiedenen Seiten des Drehpunkts.', e: 'Bei der Schere liegt das Gelenk in der Mitte. Schubkarre und Nussknacker sind einseitige Hebel.' },
          { f: 'Auf 1 kg Masse wirkt auf der Erde ungefähr welche Gewichtskraft?', a: ['10 N', '1 N', '100 N', '0,1 N'], t: 'Eine Tafel Schokolade (100 g) wiegt etwa 1 N.', e: 'Auf 1 kg wirken etwa 10 N (genauer 9,81 N).' }
        ]);
      }
    ]
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
