/* Themenkatalog: alle Themen mit Bereich, Jahrgang, Voraussetzungen und Suchbegriffen.
   Aufgaben und Kurzübersichten stehen in aufgaben-*.js (nur für Themen, die dort angelegt sind). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Katalog = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var JAHRGAENGE = [
    { id: 'gs', name: 'Grundschule', kurz: 'GS', text: 'Die Basis aus Klasse 1 bis 4' },
    { id: 'k5', name: 'Klasse 5', kurz: 'Kl. 5', text: 'Zahlen, Rechnen, Figuren, Größen' },
    { id: 'k6', name: 'Klasse 6', kurz: 'Kl. 6', text: 'Dezimalzahlen, Flächen, Brüche' },
    { id: 'k7', name: 'Klasse 7', kurz: 'Kl. 7', text: 'Rationale Zahlen, Prozente, Zufall' },
    { id: 'k8', name: 'Klasse 8', kurz: 'Kl. 8', text: 'Gleichungen, Flächen, Prismen' },
    { id: 'k9', name: 'Klasse 9', kurz: 'Kl. 9', text: 'Lineare Funktionen, Pythagoras, Kreis' },
    { id: 'k10', name: 'Klasse 10', kurz: 'Kl. 10', text: 'Parabeln, Wachstum, Wahrscheinlichkeit' }
  ];
  var BEREICHE = [
    { id: 'gz', jg: 'gs', name: 'Zahlen und Rechnen' },
    { id: 'gg', jg: 'gs', name: 'Größen, Formen und Daten' },
    { id: '5a', jg: 'k5', name: 'Natürliche Zahlen und Daten' },
    { id: '5b', jg: 'k5', name: 'Addieren und Subtrahieren' },
    { id: '5c', jg: 'k5', name: 'Multiplizieren und Dividieren' },
    { id: '5d', jg: 'k5', name: 'Körper und Flächen' },
    { id: '5e', jg: 'k5', name: 'Vergleichen und Messen' },
    { id: '5f', jg: 'k5', name: 'Brüche' },
    { id: '6a', jg: 'k6', name: 'Dezimalzahlen' },
    { id: '6b', jg: 'k6', name: 'Umfang und Flächeninhalt' },
    { id: '6c', jg: 'k6', name: 'Oberflächeninhalt und Volumen' },
    { id: '6d', jg: 'k6', name: 'Teilbarkeit und Brüche' },
    { id: '6e', jg: 'k6', name: 'Kreis, Winkel und Symmetrie' },
    { id: '6f', jg: 'k6', name: 'Statistik' },
    { id: '7a', jg: 'k7', name: 'Brüche und rationale Zahlen' },
    { id: '7b', jg: 'k7', name: 'Zuordnungen' },
    { id: '7c', jg: 'k7', name: 'Prozentrechnung' },
    { id: '7d', jg: 'k7', name: 'Zufallsexperimente' },
    { id: '7e', jg: 'k7', name: 'Terme und Variablen' },
    { id: '7f', jg: 'k7', name: 'Dreiecke und Winkel' },
    { id: '8a', jg: 'k8', name: 'Terme und Gleichungen' },
    { id: '8b', jg: 'k8', name: 'Umfang, Flächeninhalt und Prismen' },
    { id: '8c', jg: 'k8', name: 'Zufall, Daten und Prozente' },
    { id: '9a', jg: 'k9', name: 'Ähnlichkeit' },
    { id: '9b', jg: 'k9', name: 'Lineare Funktionen' },
    { id: '9c', jg: 'k9', name: 'Potenzen, Wurzeln und Pythagoras' },
    { id: '9d', jg: 'k9', name: 'Kreis und Körper' },
    { id: '9e', jg: 'k9', name: 'Daten beurteilen' },
    { id: '10a', jg: 'k10', name: 'Quadratische Funktionen und Gleichungen' },
    { id: '10e', jg: 'k10', name: 'Potenzen und Potenzfunktionen' },
    { id: '10b', jg: 'k10', name: 'Trigonometrie' },
    { id: '10c', jg: 'k10', name: 'Wachstum' },
    { id: '10d', jg: 'k10', name: 'Wahrscheinlichkeit' }
  ];
  /* Christophs Klasse-6-Apps (GitHub-Seite „Unterrichts-Apps“) */
  var APPS = 'https://kans1806.github.io/LernAppsGustav/mathe6/';
  var APP = {
    zehner: ['Zehnerzahlen-Trainer', 'zehnerzahlen-trainer.html'], komma: ['Kommastellen-Trainer', 'kommastellen-trainer.html'],
    ueberschlag: ['Überschlag-Detektiv', 'ueberschlag-detektiv.html'], umfang: ['Figuren & Umfang', 'figuren-und-umfang.html'],
    einheiten: ['Einheiten-Umrechner', 'einheiten-umrechner.html'], flaechen: ['Flächen-Werkstatt', 'flaechen-werkstatt.html'],
    netz: ['Netz-Falter', 'netz-falter.html'], papier: ['Geschenkpapier-Rechner', 'geschenkpapier-rechner.html'],
    wuerfel: ['Würfel-Baukasten', 'wuerfel-baukasten.html'], einheiten3d: ['Einheiten-Umrechner 3D', 'einheiten-umrechner-3d.html']
  };
  /* [Nr, Titel, Bereich, Voraussetzungen, Suchbegriffe, Zusatz]
     Zusatz: { e: true } = nur im E-Kurs; { apps: [...] } = passende Klasse-6-Apps */
  var ROH = [
    /* ---------- Grundschule ---------- */
    ['GS1', 'Zahlen bis zur Million: Stellenwerte', 'gz', [], 'Stellenwerttafel, Hunderter, Tausender, Zehner, Einer, Zahlen lesen, Million, Stellen'],
    ['GS2', 'Kopfrechnen: Plus und Minus', 'gz', ['GS1'], 'plus, minus, addieren, subtrahieren, Kopfrechnen, ergänzen, Zehnerübergang'],
    ['GS3', 'Einmaleins und Teilen', 'gz', ['GS2'], 'Einmaleins, mal, geteilt, Malaufgaben, teilen, Rest, Kernaufgaben, 1x1'],
    ['GS4', 'Schriftlich addieren und subtrahieren', 'gz', ['GS2'], 'schriftlich plus, schriftlich minus, untereinander rechnen, Übertrag, Stellen untereinander'],
    ['GS5', 'Schriftlich multiplizieren', 'gz', ['GS3', 'GS4'], 'schriftlich mal, schriftliche Multiplikation, mal einer Zahl, untereinander'],
    ['GS6', 'Größen: Geld, Längen und Zeit', 'gg', ['GS1'], 'Euro, Cent, Meter, Zentimeter, Kilometer, Stunden, Minuten, umrechnen, Größen'],
    ['GS7', 'Ebene Figuren und Symmetrie', 'gg', [], 'Quadrat, Rechteck, Dreieck, Kreis, Formen, spiegeln, Spiegelachse, symmetrisch'],
    ['GS8', 'Tabellen und Diagramme lesen', 'gg', ['GS1'], 'Tabelle, Säulendiagramm, Strichliste, ablesen, Diagramm, Daten'],
    /* ---------- Klasse 5 ---------- */
    ['5.1', 'Große Zahlen lesen, schreiben und ordnen', '5a', ['GS1'], 'Million, Milliarde, Stellenwerttafel, große Zahlen, ordnen, vergleichen, größer kleiner'],
    ['5.2', 'Runden und Zahlenstrahl', '5a', ['5.1'], 'runden, aufrunden, abrunden, Zahlenstrahl, ungefähr, Rundungsstelle'],
    ['5.3', 'Daten erheben und darstellen', '5a', ['GS8'], 'Umfrage, Strichliste, Häufigkeitstabelle, Säulendiagramm, Balkendiagramm, Daten, Häufigkeit'],
    ['5.4', 'Addieren und Subtrahieren: Begriffe und Rechengesetze', '5b', ['GS2'], 'Summe, Differenz, Summand, Minuend, Subtrahend, Kommutativgesetz, Assoziativgesetz, geschickt rechnen, Umkehraufgabe'],
    ['5.5', 'Schriftlich addieren und subtrahieren', '5b', ['GS4', '5.4'], 'schriftlich plus, schriftlich minus, Übertrag, mehrere Zahlen addieren, Sachaufgaben'],
    ['5.6', 'Multiplizieren und Dividieren: Begriffe und Rechengesetze', '5c', ['GS3'], 'Produkt, Quotient, Faktor, Dividend, Divisor, Quadratzahl, Potenz, Distributivgesetz, Kopfrechnen'],
    ['5.7', 'Schriftlich multiplizieren und dividieren', '5c', ['GS5', '5.6'], 'schriftlich mal, schriftlich geteilt, schriftliche Division, mehrstellig multiplizieren'],
    ['5.8', 'Rechenregeln: Punkt vor Strich und Klammern', '5c', ['5.4', '5.6'], 'Punkt vor Strich, Klammer zuerst, Rechenreihenfolge, Rechenausdruck, Verbindung der Rechenarten, Term'],
    ['5.9', 'Geraden, Strecken, senkrecht und parallel', '5d', ['GS7'], 'Gerade, Strecke, Strahl, senkrecht, parallel, Abstand, Geodreieck, Koordinatensystem'],
    ['5.10', 'Vierecke und ihre Eigenschaften', '5d', ['5.9'], 'Rechteck, Quadrat, Parallelogramm, Raute, Trapez, Drachen, Viereck, Eigenschaften'],
    ['5.11', 'Achsensymmetrie', '5d', ['GS7', '5.9'], 'Spiegelachse, Symmetrieachse, achsensymmetrisch, spiegeln, Spiegelbild'],
    ['5.12', 'Würfel und Quader: Ecken, Kanten, Netze', '5d', ['GS7'], 'Würfel, Quader, Körper, Ecken, Kanten, Flächen, Netz, Würfelnetz, Schrägbild', { apps: ['netz'] }],
    ['5.13', 'Längen umrechnen und Maßstab', '5e', ['GS6'], 'mm, cm, dm, m, km, Länge umrechnen, Maßstab, Karte, Kommaschreibweise'],
    ['5.14', 'Gewichte und Geld umrechnen', '5e', ['GS6'], 'Gramm, Kilogramm, Tonne, mg, Euro, Cent, Masse, Gewicht umrechnen'],
    ['5.15', 'Zeitspannen berechnen', '5e', ['GS6'], 'Uhrzeit, Zeitspanne, Stunden, Minuten, Sekunden, Dauer, wie lange, Zeitpunkt'],
    ['5.16', 'Brüche und Bruchteile darstellen', '5f', ['GS3'], 'Bruch, Zähler, Nenner, Bruchteil, Anteil, Hälfte, Viertel, Drittel, Bruchteil von'],
    /* ---------- Klasse 6 ---------- */
    ['6.1', 'Dezimalzahlen lesen, vergleichen und runden', '6a', ['5.1', '5.2', '5.16'], 'Kommazahlen, Dezimalzahl, Zehntel, Hundertstel, Tausendstel, ordnen, runden, Stellenwerttafel'],
    ['6.2', 'Dezimalzahlen addieren und subtrahieren', '6a', ['6.1', '5.5'], 'Kommazahlen plus, Kommazahlen minus, Komma unter Komma, schriftlich'],
    ['6.3', 'Dezimalzahlen multiplizieren', '6a', ['6.1', '5.7'], 'mal 10, mal 100, Komma verschieben, Kommastellen zählen, Kommazahlen mal, Überschlag', { apps: ['zehner', 'komma', 'ueberschlag'] }],
    ['6.4', 'Dezimalzahlen dividieren', '6a', ['6.3'], 'geteilt durch 10, Kommazahlen geteilt, durch Dezimalzahl teilen, Komma verschieben', { apps: ['zehner'] }],
    ['6.5', 'Umfang von Rechteck, Quadrat und Dreieck', '6b', ['5.10', '5.13'], 'Umfang, Rand, Rechteck, Quadrat, Dreieck, Umfang berechnen', { apps: ['umfang'] }],
    ['6.6', 'Flächeneinheiten umrechnen', '6b', ['5.13'], 'mm², cm², dm², m², a, ha, km², Quadratmeter, Flächeneinheit, Umrechnungszahl 100', { apps: ['einheiten'] }],
    ['6.7', 'Flächeninhalt von Rechteck und Quadrat', '6b', ['6.5', '6.6'], 'Flächeninhalt, a mal b, zusammengesetzte Flächen, Fläche berechnen, Seite berechnen', { apps: ['flaechen'] }],
    ['6.8', 'Oberflächeninhalt von Würfel und Quader', '6c', ['5.12', '6.7'], 'Oberfläche, Oberflächeninhalt, Netz, Geschenkpapier, Quader, Würfel', { apps: ['netz', 'papier'] }],
    ['6.9', 'Volumen von Würfel und Quader', '6c', ['6.7'], 'Volumen, Rauminhalt, a mal b mal c, Einheitswürfel, Quader, Würfel, zusammengesetzte Körper, Oberfläche oder Volumen', { apps: ['wuerfel'] }],
    ['6.10', 'Volumeneinheiten und Liter umrechnen', '6c', ['6.6', '6.9'], 'cm³, dm³, m³, Liter, Milliliter, Umrechnungszahl 1000, Hohlmaße, Hektoliter, hl, passende Einheit wählen', { apps: ['einheiten3d'] }],
    ['6.11', 'Teiler, Vielfache und Primzahlen', '6d', ['5.6'], 'Teiler, Vielfache, Primzahl, Teilbarkeitsregeln, ggT, kgV'],
    ['6.19', 'Alle Teiler und Vielfache finden, Primfaktoren', '6d', ['5.6'], 'alle Teiler, Teilerpaare, Teilermenge, Vielfache aufschreiben, Vielfachenmenge, Primfaktorzerlegung, Primfaktoren, zerlegen'],
    ['6.12', 'Brüche erweitern, kürzen und vergleichen', '6d', ['5.16', '6.11'], 'kürzen, erweitern, gleichnamig, Brüche vergleichen, ordnen, gemischte Zahl, gemischte Zahlen, unechter Bruch'],
    ['6.13', 'Brüche und Dezimalzahlen umwandeln', '6d', ['6.12', '6.1'], 'Bruch in Dezimalzahl, Dezimalbruch, Zehnerbruch, Kommazahl in Bruch'],
    ['6.14', 'Brüche addieren und subtrahieren', '6d', ['6.12'], 'Brüche plus, Brüche minus, Hauptnenner, gleichnamig machen, ungleichnamig, drei Brüche'],
    ['6.20', 'Brüche am Zahlenstrahl', '6d', ['5.16'], 'Zahlenstrahl, Bruch ablesen, Bruch eintragen, Abstände, größer als 1, unechter Bruch, gemischte Zahl'],
    ['6.21', 'Mit gemischten Zahlen rechnen', '6d', ['6.12', '6.14'], 'gemischte Zahlen addieren, gemischte Zahlen subtrahieren, gemischte Zahl plus, gemischte Zahl minus, Übergang, Ganze'],
    ['6.22', 'Sachaufgaben mit Brüchen', '6d', ['6.14'], 'Textaufgabe, Sachaufgabe, Bruchteil übrig, Rest, Anteil, Brüche im Alltag'],
    ['6.15', 'Winkelarten und Winkel berechnen', '6e', ['5.9'], 'Winkel, spitzer Winkel, stumpfer Winkel, rechter Winkel, überstumpf, gestreckt, Nebenwinkel, Grad'],
    ['6.23', 'Winkel mit dem Geodreieck messen und zeichnen', '6e', ['6.15'], 'Geodreieck, Winkel messen, Winkel zeichnen, Skala, ablesen, Scheitelpunkt, Schenkel'],
    ['6.16', 'Kreise: Radius und Durchmesser', '6e', ['5.9'], 'Kreis, Radius, Durchmesser, Mittelpunkt, Zirkel, Kreis zeichnen'],
    ['6.17', 'Spiegeln, Verschieben und Drehen', '6e', ['5.11', '6.15'], 'Achsenspiegelung, Punktspiegelung, Verschiebung, Drehung, Abbildung, Koordinaten, punktsymmetrisch, drehsymmetrisch, Drehsymmetrie, Drehwinkel'],
    ['6.18', 'Kenngrößen: Mittelwert, Median, Spannweite', '6f', ['5.3', '6.4'], 'Mittelwert, Durchschnitt, Median, Zentralwert, Spannweite, Minimum, Maximum, Statistik'],
    /* ---------- Klasse 7 ---------- */
    ['7.1', 'Brüche multiplizieren', '7a', ['6.12'], 'Bruch mal Bruch, Bruch mal Zahl, Zähler mal Zähler, Bruchteil von, Brüche multiplizieren'],
    ['7.2', 'Brüche dividieren', '7a', ['7.1'], 'durch Bruch teilen, Kehrwert, Bruch geteilt, Brüche dividieren'],
    ['7.3', 'Negative Zahlen: Zahlengerade und Koordinatensystem', '7a', ['5.2'], 'negative Zahlen, Minuszahlen, ganze Zahlen, rationale Zahlen, Betrag, Gegenzahl, Quadranten, Temperatur'],
    ['7.4', 'Rationale Zahlen addieren und subtrahieren', '7a', ['7.3'], 'minus plus minus, negative Zahlen addieren, subtrahieren, Vorzeichen, Klammern'],
    ['7.5', 'Rationale Zahlen multiplizieren und dividieren', '7a', ['7.4'], 'minus mal minus, Vorzeichenregel, negative Zahlen mal, geteilt'],
    ['7.6', 'Proportionale Zuordnungen und Dreisatz', '7b', ['6.3', '6.4'], 'proportional, Dreisatz, je mehr desto mehr, quotientengleich, Proportionalitätsfaktor, Preis, Menge'],
    ['7.7', 'Antiproportionale Zuordnungen', '7b', ['7.6'], 'antiproportional, umgekehrt proportional, je mehr desto weniger, produktgleich, Dreisatz'],
    ['7.8', 'Lineare Zuordnungen: Tabelle, Graph und Term', '7b', ['7.6', '7.3'], 'lineare Zuordnung, Grundgebühr, Graph, Wertetabelle, Term, Gerade'],
    ['7.9', 'Prozente als Anteile', '7c', ['6.13'], 'Prozent, Prozentsatz, Anteil, Bruch in Prozent, Dezimalzahl in Prozent, Hundertstel'],
    ['7.10', 'Grundwert, Prozentwert, Prozentsatz', '7c', ['7.9', '7.6'], 'Grundwert, Prozentwert, Prozentsatz, Prozentrechnung, Dreisatz, W = G mal p'],
    ['7.11', 'Vermehrter und verminderter Grundwert', '7c', ['7.10'], 'Rabatt, Mehrwertsteuer, Skonto, Preiserhöhung, Preissenkung, Wachstumsfaktor, reduziert'],
    ['7.12', 'Zinsen und Zinseszins', '7c', ['7.11'], 'Zinsen, Zinssatz, Kapital, Zinseszins, Jahreszinsen, Bank, Sparbuch, Kredit'],
    ['7.13', 'Absolute und relative Häufigkeiten', '7d', ['6.18', '6.13'], 'absolute Häufigkeit, relative Häufigkeit, Anteil, Versuch, Strichliste'],
    ['7.14', 'Wahrscheinlichkeiten und Laplace-Experimente', '7d', ['7.13'], 'Wahrscheinlichkeit, Laplace, Zufallsexperiment, Ereignis, Gegenereignis, Würfel, Glücksrad, günstige Ergebnisse'],
    ['7.15', 'Terme aufstellen und berechnen', '7e', ['5.8'], 'Term, Variable, einsetzen, Term aufstellen, Wert eines Terms, Platzhalter'],
    ['7.16', 'Terme vereinfachen', '7e', ['7.15', '7.4'], 'zusammenfassen, gleichartige Terme, Terme vereinfachen, x plus x, Variablen zusammenfassen'],
    ['7.17', 'Winkel an Geraden: Neben-, Scheitel-, Stufen- und Wechselwinkel', '7f', ['6.15'], 'Nebenwinkel, Scheitelwinkel, Stufenwinkel, Wechselwinkel, Parallelen, Winkel berechnen'],
    ['7.18', 'Innenwinkelsumme und Dreiecksarten', '7f', ['7.17'], 'Innenwinkelsumme, 180 Grad, gleichschenklig, gleichseitig, rechtwinklig, spitzwinklig, stumpfwinklig, Dreiecksarten'],
    ['7.19', 'Dreiecke konstruieren und Kongruenzsätze', '7f', ['7.18'], 'Kongruenzsatz, SSS, SWS, WSW, SsW, kongruent, Dreieck konstruieren, eindeutig, Mittelsenkrechte, Umkreis'],
    /* ---------- Klasse 8 ---------- */
    ['8.1', 'Terme mit Klammern umformen', '8a', ['7.16'], 'Klammern auflösen, ausmultiplizieren, ausklammern, Klammer mal Klammer, Minus vor der Klammer, Terme umformen'],
    ['8.2', 'Lineare Gleichungen lösen', '8a', ['8.1'], 'Gleichung lösen, nach x auflösen, Äquivalenzumformung, x auf beiden Seiten, Probe, Lösungsmenge'],
    ['8.3', 'Sachaufgaben mit Gleichungen', '8a', ['8.2'], 'Textaufgabe, Gleichung aufstellen, Zahlenrätsel, Alter, Sachaufgabe, Unbekannte'],
    ['8.4', 'Binomische Formeln', '8a', ['8.1'], 'Binome, binomisch, a plus b hoch 2, Klammer hoch 2, a² − b²', { e: true }],
    ['8.5', 'Vierecke ordnen: Haus der Vierecke', '8b', ['5.10'], 'Haus der Vierecke, Rechteck, Raute, Parallelogramm, Trapez, Drachen, Eigenschaften, Diagonalen'],
    ['8.6', 'Flächeninhalt von Dreieck, Parallelogramm und Trapez', '8b', ['6.7'], 'Dreieck Fläche, g mal h durch 2, Parallelogramm, Trapez, Raute, Drachen, Höhe, Grundseite'],
    ['8.7', 'Zusammengesetzte Figuren', '8b', ['8.6'], 'zusammengesetzte Fläche, zerlegen, ergänzen, Vieleck, Grundstück, L-Form'],
    ['8.8', 'Prismen: Oberfläche und Volumen', '8b', ['6.8', '6.9', '8.6'], 'Prisma, Dreiecksprisma, Grundfläche mal Höhe, Mantel, Oberfläche, Volumen, Körper'],
    ['8.9', 'Quartile und Boxplot', '8c', ['6.18'], 'Quartil, Boxplot, unteres Quartil, oberes Quartil, Median, Spannweite, Kastenschaubild'],
    ['8.10', 'Prozentuale Veränderungen', '8c', ['7.11'], 'prozentuale Zunahme, Abnahme, um wie viel Prozent, Veränderung, mehrfach, Wachstumsfaktor'],
    /* ---------- Klasse 9 ---------- */
    ['9.1', 'Maßstab: vergrößern und verkleinern', '9a', ['5.13'], 'Maßstab, vergrößern, verkleinern, Karte, Bauplan, Streckfaktor, maßstabsgetreu'],
    ['9.2', 'Ähnliche Figuren und Längen berechnen', '9a', ['9.1', '7.6'], 'ähnlich, Ähnlichkeit, Höhe bestimmen, Schatten, Verhältnis, zentrische Streckung, Strahlensatz'],
    ['9.3', 'Funktionen: Begriff, Wertetabelle, Graph', '9b', ['7.8'], 'Funktion, eindeutig, f(x), Funktionswert, Wertetabelle, Graph, Punktprobe, Zuordnung'],
    ['9.4', 'Lineare Funktionen: Steigung und y-Achsenabschnitt', '9b', ['9.3'], 'Gerade, y = mx + n, Steigung, Steigungsdreieck, y-Achsenabschnitt, Geradengleichung, Handytarif'],
    ['9.5', 'Nullstellen und Werte linearer Funktionen', '9b', ['9.4', '8.2'], 'Nullstelle, Schnittpunkt mit der x-Achse, Stelle berechnen, wann, Tarif vergleichen'],
    ['9.6', 'Lineare Gleichungssysteme', '9b', ['9.5'], 'Gleichungssystem, LGS, Einsetzungsverfahren, Gleichsetzungsverfahren, Additionsverfahren, zwei Variablen, Schnittpunkt zweier Geraden', { e: true }],
    ['9.7', 'Zehnerpotenzen und große und kleine Zahlen', '9c', ['5.6', '6.3'], 'Zehnerpotenz, wissenschaftliche Schreibweise, 10 hoch, große Zahlen, kleine Zahlen, Exponent'],
    ['9.8', 'Potenzgesetze', '9c', ['9.7'], 'Potenzgesetze, Hochzahlen, Exponenten addieren, negative Exponenten, Potenzen rechnen', { e: true }],
    ['9.9', 'Quadratwurzeln', '9c', ['5.6'], 'Wurzel, Quadratwurzel, Quadratzahl, Wurzel ziehen, überschlagen, irrational, rational, periodisch, teilweise radizieren, teilweise Wurzel ziehen'],
    ['9.10', 'Satz des Pythagoras', '9c', ['9.9', '7.18'], 'Pythagoras, a² + b² = c², Hypotenuse, Kathete, rechtwinkliges Dreieck, Diagonale'],
    ['9.11', 'Kreisumfang und Kreisfläche', '9d', ['6.16', '6.7'], 'pi, Kreisumfang, Kreisfläche, Kreisring, 2 pi r, pi r², Kreisbogen, Kreissektor'],
    ['9.12', 'Zylinder', '9d', ['9.11', '8.8'], 'Zylinder, Dose, Mantel, Oberfläche Zylinder, Volumen Zylinder, Grundfläche mal Höhe'],
    ['9.13', 'Pyramide, Kegel und Kugel', '9d', ['9.12', '9.10'], 'Pyramide, Kegel, Kugel, ein Drittel G mal h, Mantellinie, Volumen, Oberfläche, Körper'],
    ['9.14', 'Statistische Darstellungen beurteilen', '9e', ['6.18', '8.10'], 'Diagramm, Manipulation, irreführend, Fake News, abgeschnittene Achse, Mittelwert, Median, Ausreißer, Statistik beurteilen', { e: true }],
    /* ---------- Klasse 10 ---------- */
    ['10.1', 'Quadratische Funktionen: Normalparabel und Scheitelpunkt', '10a', ['9.4'], 'Parabel, Normalparabel, Scheitelpunkt, verschoben, gestreckt, quadratische Funktion, Scheitelpunktform', { e: true }],
    ['10.2', 'Quadratische Gleichungen lösen', '10a', ['9.9', '8.2'], 'x² Gleichung, reinquadratisch, p-q-Formel, pq-Formel, Lösungsformel, Nullprodukt, quadratische Ergänzung'],
    ['10.3', 'Sinus, Kosinus und Tangens', '10b', ['9.10'], 'Trigonometrie, sin, cos, tan, Gegenkathete, Ankathete, Hypotenuse, Winkel berechnen', { e: true }],
    ['10.4', 'Sinussatz und Kosinussatz', '10b', ['10.3'], 'Sinussatz, Kosinussatz, allgemeines Dreieck, nicht rechtwinklig', { e: true }],
    ['10.5', 'Lineares, quadratisches und exponentielles Wachstum', '10c', ['7.12', '9.4'], 'Wachstum, exponentiell, linear, quadratisch, zweite Differenzen, Wachstumsfaktor, Zerfall, Verdopplung, Halbwertszeit, Zunahme'],
    ['10.6', 'Exponentialfunktionen', '10c', ['10.5', '9.8'], 'Exponentialfunktion, a mal b hoch x, Graph, Anfangswert, Wachstumsfaktor, Zerfall', { e: true }],
    ['10.7', 'Mehrstufige Zufallsexperimente und Pfadregeln', '10d', ['7.14', '7.1'], 'Baumdiagramm, Pfadregel, Produktregel, Summenregel, zweimal würfeln, mehrstufig, Multiplikationsregel'],
    ['10.8', 'Ziehen mit und ohne Zurücklegen', '10d', ['10.7'], 'Urne, ohne Zurücklegen, mit Zurücklegen, Kugeln ziehen, Kombinatorik, Anzahl Möglichkeiten, Fakultät, Zufallsgröße, Erwartungswert, Glücksrad, Gewinn', { e: true }],
    ['10.9', 'Potenzen mit rationalen Exponenten und Potenzfunktionen', '10e', ['9.8', '9.9'], 'Potenzfunktion, rationaler Exponent, gebrochener Exponent, n-te Wurzel, negativer Exponent, x hoch n, Symmetrie', { e: true }]
  ];
  var THEMEN = ROH.map(function (r) {
    var b = BEREICHE.filter(function (x) { return x.id === r[2]; })[0], z = r[5] || {};
    return { nr: r[0], titel: r[1], bereich: r[2], jg: b.jg, vor: r[3], such: r[4].split(/,\s*/), e: !!z.e,
      apps: (z.apps || []).map(function (k) { return { name: APP[k][0], url: APPS + APP[k][1] }; }) };
  });
  var NACH_NR = {};
  THEMEN.forEach(function (t) { NACH_NR[t.nr] = t; });

  /* ---------- Suche: Tippfehler und Umgangssprache verzeihen ---------- */
  function norm(s) {
    return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[′’'`´]/g, "'").replace(/[^a-z0-9'=+()^ ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function abstand(a, b) {                   // Levenshtein-Abstand
    if (a === b) return 0;
    var v = [], i, j;
    for (j = 0; j <= b.length; j++) v[j] = j;
    for (i = 1; i <= a.length; i++) {
      var vorher = v[0]; v[0] = i;
      for (j = 1; j <= b.length; j++) {
        var h = v[j];
        v[j] = Math.min(v[j] + 1, v[j - 1] + 1, vorher + (a[i - 1] === b[j - 1] ? 0 : 1));
        vorher = h;
      }
    }
    return v[b.length];
  }
  var FUELL = { der: 1, die: 1, das: 1, und: 1, von: 1, mit: 1, bei: 1, zu: 1, in: 1, im: 1, ich: 1, wie: 1, was: 1, ist: 1, man: 1, eine: 1, einer: 1, einen: 1, ein: 1, den: 1, dem: 1, fuer: 1, auf: 1, an: 1 };
  function wortPasst(w, ziel) {              // 0 = nein, sonst Güte
    if (ziel === w) return 3;
    if (w.length >= 3 && ziel.indexOf(w) === 0) return 2.5;
    if (w.length >= 4 && ziel.indexOf(w) > 0) return 2;
    if (w.length >= 5 && ziel.length >= 5 && w[0] === ziel[0]) {      // Tippfehler: gleicher Anfangsbuchstabe
      var erlaubt = w.length >= 8 ? 2 : 1;
      if (Math.abs(ziel.length - w.length) <= erlaubt && abstand(w, ziel) <= erlaubt) return 1.5;
      if (ziel.length > w.length && abstand(w, ziel.slice(0, w.length)) <= 1) return 1.2;
    }
    return 0;
  }
  var INDEX = THEMEN.map(function (t) {
    return { t: t, titel: norm(t.titel).split(' '), such: t.such.map(function (s) { return norm(s).split(' '); }), alles: norm(t.titel + ' ' + t.such.join(' ')) };
  });
  function suche(eingabe) {
    var q = norm(eingabe);
    if (q.length < 2) return [];
    var woerter = q.split(' ').filter(function (w) { return w && !FUELL[w]; });
    var lang = woerter.filter(function (w) { return w.length >= 3; });
    if (lang.length) woerter = lang;
    if (!woerter.length) woerter = q.split(' ');
    var treffer = [];
    INDEX.forEach(function (e) {
      var punkte = 0, gefunden = 0;
      if (e.alles.indexOf(q) >= 0) punkte += 4;
      woerter.forEach(function (w) {
        var best = 0;
        e.titel.forEach(function (z) { best = Math.max(best, wortPasst(w, z) * 1.3); });
        e.such.forEach(function (gruppe) { gruppe.forEach(function (z) { best = Math.max(best, wortPasst(w, z)); }); });
        if (best > 0) gefunden++;
        punkte += best;
      });
      if (!gefunden) return;
      punkte *= gefunden / woerter.length;       // alle Suchwörter sollten vorkommen
      if (norm(e.t.nr) === q) punkte += 10;
      if (punkte >= 1.2) treffer.push({ thema: e.t, punkte: punkte });
    });
    treffer.sort(function (a, b) { return b.punkte - a.punkte; });
    return treffer.slice(0, 8).map(function (x) { return x.thema; });
  }

  return { JAHRGAENGE: JAHRGAENGE, BEREICHE: BEREICHE, THEMEN: THEMEN, NACH_NR: NACH_NR, suche: suche };
});
