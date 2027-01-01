/* Themenkatalog: alle Themen mit Bereich, Jahrgang, Voraussetzungen und Suchbegriffen.
   Aufgaben und Kurzübersichten stehen in aufgaben.js (nur für Themen, die dort angelegt sind). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Katalog = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var JAHRGAENGE = [
    { id: 'sek1', name: 'Grundlagen Sek I', kurz: 'Sek I', text: 'Was du aus den Klassen 5 bis 10 brauchst' },
    { id: 'ef', name: 'Einführungsphase', kurz: 'EF', text: 'Analysis der EF' },
    { id: 'q1', name: 'Q1', kurz: 'Q1', text: 'Optimierung, Integralrechnung, Ebenen' },
    { id: 'q2', name: 'Q2', kurz: 'Q2', text: 'e-Funktion, Ableitungsregeln, Stochastik' }
  ];
  var BEREICHE = [
    { id: 'g', jg: 'sek1', name: 'Terme, Gleichungen und Funktionen' },
    { id: 'a1', jg: 'ef', name: 'Eigenschaften von Funktionen' },
    { id: 'a2', jg: 'ef', name: 'Transformationen' },
    { id: 'a3', jg: 'ef', name: 'Änderungsrate und Ableitung' },
    { id: 'a4', jg: 'ef', name: 'Funktionsuntersuchung' },
    { id: 'v', jg: 'ef', name: 'Vektoren und Geraden' },
    { id: 'f', jg: 'q1', name: 'Optimierung, Steckbriefe und Parameter' },
    { id: 'i', jg: 'q1', name: 'Integralrechnung' },
    { id: 'l', jg: 'q1', name: 'Ebenen, Skalarprodukt und Gleichungssysteme' },
    { id: 'k1', jg: 'q1', name: 'Nur im Leistungskurs' },
    { id: 'e', jg: 'q2', name: 'Exponentialfunktionen und Ableitungsregeln' },
    { id: 's', jg: 'q2', name: 'Stochastik' },
    { id: 'k2', jg: 'q2', name: 'Nur im Leistungskurs' }
  ];
  /* Apps aus dem Unterricht (GitHub-Seite „Unterrichts-Apps“), die auf der Themenseite unter „Noch mehr üben“ stehen */
  var APPS = 'https://kans1806.github.io/LernAppsGustav/';
  var APP = {
    vierfelder: ['Vierfeldertafel', 'mathe-q2/vierfeldertafel.html', 'Unterrichts-App Q2 · drei Stufen wie hier'],
    ableitungswerkstatt: ['Ableitungs-Werkstatt', 'mathe-ef/ableitungs-werkstatt.html', 'Unterrichts-App EF · drei Stufen wie hier'],
    tangententrainer: ['Tangenten-Trainer', 'mathe-ef/tangenten-trainer.html', 'Unterrichts-App EF · drei Stufen wie hier'],
    extrempunkttrainer: ['Extrempunkt-Trainer', 'mathe-ef/extrempunkt-trainer.html', 'Unterrichts-App EF · drei Stufen wie hier'],
    wendepunkttrainer: ['Wendepunkt-Trainer', 'mathe-ef/wendepunkt-trainer.html', 'Unterrichts-App EF · drei Stufen wie hier, dazu ein Quiz zur ganzen Reihe'],
    bilanztrainer: ['Bilanz-Trainer', 'mathe-lk/bilanz-trainer.html', 'Unterrichts-App LK Q1 · drei Stufen: Flächen, Bilanz und Bestand'],
    summenlabor: ['Summen-Labor', 'mathe-lk/summen-labor.html', 'Unterrichts-App LK Q1 · Entdecken und drei Stufen: Ober- und Untersumme, Summenzeichen'],
    bilanzgraph: ['Bilanzgraph-Werkstatt', 'mathe-lk/bilanzgraph-werkstatt.html', 'Unterrichts-App LK Q1 · Entdecken und drei Stufen: vom Randgraphen zum Bilanzgraphen'],
    quizbestand: ['Abschluss-Quiz Änderungsrate und Bestand', 'mathe-lk/abschluss-quiz-reihe3.html', 'Unterrichts-App LK Q1 · Quiz und drei Stufen']
  };
  /* [Nr, Titel, Bereich, Voraussetzungen, Suchbegriffe, Zusatz]
     Zusatz: { apps: [...] } = passende Unterrichts-Apps */
  var ROH = [
    ['G1', 'Terme umformen: Ausmultiplizieren und Ausklammern', 'g', [], 'Klammern auflösen, ausklammern, zusammenfassen, Terme vereinfachen, ausmultiplizieren, Klammer mal Klammer'],
    ['G2', 'Binomische Formeln', 'g', ['G1'], 'Binome, binomisch, (a+b) hoch 2, Klammer hoch 2, a hoch 2 minus b hoch 2'],
    ['G3', 'Potenzgesetze (auch negative Exponenten)', 'g', ['G1'], 'Hochzahlen, Potenzen rechnen, x hoch minus 1, Exponenten, Potenzregeln, hoch'],
    ['G4', 'Bruchrechnung und Bruchterme', 'g', ['G1'], 'Brüche, kürzen, erweitern, Bruch mit x, Hauptnenner, Brüche addieren, Kehrwert'],
    ['G5', 'Lineare Gleichungen lösen', 'g', ['G1'], 'nach x auflösen, Gleichung umstellen, Äquivalenzumformung, Gleichung lösen'],
    ['G6', 'Quadratische Gleichungen lösen (p-q-Formel, Satz vom Nullprodukt)', 'g', ['G2', 'G5'], 'pq-Formel, p-q-Formel, x hoch 2 Gleichung, Nullprodukt, quadratische Gleichung'],
    ['G7', 'Funktionsbegriff: Funktionswert, Wertetabelle, Graph', 'g', [], 'f(x) ausrechnen, einsetzen, Wertetabelle, Punkt auf Graph, Punktprobe, Funktionswert, Funktion'],
    ['G8', 'Lineare Funktionen: Steigung, y-Achsenabschnitt, Geradengleichung', 'g', ['G5', 'G7'], 'Gerade, y = mx + b, Steigungsdreieck, Steigung berechnen, Geradengleichung, lineare Funktion'],
    ['G9', 'Quadratische Funktionen: Normalform und Scheitelpunktform', 'g', ['G2', 'G6', 'G7'], 'Parabel, Scheitelpunkt, quadratische Ergänzung, Normalparabel, quadratische Funktion'],
    ['G10', 'Sinus, Kosinus und Tangens im rechtwinkligen Dreieck', 'g', ['G4'], 'Trigonometrie, Winkel berechnen, tan, sin, cos, Gegenkathete, Ankathete, Hypotenuse'],
    ['A1.1', 'Potenzfunktionen mit ganzzahligen Exponenten', 'a1', ['G3', 'G7'], 'x hoch n, Hyperbel, Parabel höherer Ordnung, Potenzfunktion'],
    ['A1.2', 'Ganzrationale Funktionen: Grad und Koeffizienten', 'a1', ['A1.1'], 'ganzrationale Funktion, ganzrational, Polynom, Polynomfunktion, Grad einer Funktion'],
    ['A1.3', 'Verhalten für x → ±∞', 'a1', ['A1.2'], 'Globalverhalten, Verhalten im Unendlichen, Grenzverhalten, von wo nach wo, große x Werte einsetzen, unendlich'],
    ['A1.4', 'Symmetrie von Graphen', 'a1', ['A1.2'], 'achsensymmetrisch, punktsymmetrisch, gerade und ungerade Exponenten, Symmetrie'],
    ['A1.5', 'Nullstellen berechnen (Ausklammern, quadratische Gleichungen)', 'a1', ['G1', 'G6', 'A1.2'], 'Nullstellen, f(x) = 0, Schnittpunkte mit der x-Achse, Substitution'],
    ['A1.6', 'Linearfaktoren und Vielfachheit von Nullstellen', 'a1', ['A1.5'], 'faktorisierte Form, doppelte Nullstelle, berührt die x-Achse, Linearfaktor'],
    ['A1.7', 'Definitions- und Wertebereich', 'a1', ['G7', 'A1.1'], 'Definitionsmenge, Wertemenge, D und W, Definitionsbereich'],
    ['A2.0', 'Sinusfunktion: Grundform und Begriffe', 'a2', ['G7', 'G10'], 'Sinuskurve, Welle, periodisch, Sinusfunktion, Bogenmaß'],
    ['A2.1', 'Verschieben von Graphen', 'a2', ['G9', 'A1.2'], 'Verschiebung, nach rechts verschieben, f(x − c) + d'],
    ['A2.2', 'Strecken und Stauchen von Graphen', 'a2', ['A2.1'], 'Streckung, Streckfaktor, gestaucht, Stauchung'],
    ['A2.3', 'Spiegeln an den Koordinatenachsen', 'a2', ['A1.4', 'A2.1'], 'Spiegelung, gespiegelt, −f(x), f(−x)'],
    ['A2.4', 'Sinusfunktion mit Parametern: Amplitude, Periode, Verschiebung', 'a2', ['A2.0', 'A2.1', 'A2.2'], 'Amplitude, Periode, a sin(b(x − c)) + d'],
    ['A3.1', 'Mittlere Änderungsrate und Sekantensteigung', 'a3', ['G4', 'G7', 'G8'], 'durchschnittliche Änderungsrate, Differenzenquotient, Sekante, Durchschnittsgeschwindigkeit, mittlere Steigung, Sekantengleichung, Gleichung der Sekante, Weg-Zeit-Diagramm, Geschwindigkeit'],
    ['A3.2', 'Lokale Änderungsrate: Ableitung an einer Stelle (h-Methode)', 'a3', ['G2', 'A3.1'], 'momentane Änderungsrate, Differentialquotient, Limes, Tangentensteigung, h-Methode, Momentangeschwindigkeit, Ableitung'],
    ['A3.3', 'Ableitungsfunktion und graphisches Ableiten', 'a3', ['A3.2'], 'Ableitungsgraph skizzieren, f und f\' zuordnen, graphisch ableiten, Ableitungsfunktion', { apps: ['ableitungswerkstatt'] }],
    ['A3.4', 'Ableitungsregeln: Potenz-, Faktor- und Summenregel', 'a3', ['G3', 'A3.2'], 'ableiten, leite ab, Ableitung von x hoch n, Ableitungsregel, Potenzregel, Faktorregel, Summenregel, Ableitung berechnen, Ableitung bilden, ganzrationale Funktion ableiten'],
    ['A3.5', 'Tangente', 'a3', ['G8', 'A3.4'], 'Tangentengleichung, Tangente aufstellen, Berührpunkt, Tangentensteigung', { apps: ['tangententrainer'] }],
    ['A3.6', 'Normale', 'a3', ['G4', 'A3.5'], 'Normalengleichung, senkrecht, orthogonal, Normale aufstellen, negativer Kehrwert', { apps: ['tangententrainer'] }],
    ['A3.7', 'Steigungswinkel', 'a3', ['G10', 'A3.4'], 'Winkel der Tangente, tan alpha = m, Schnittwinkel mit der x-Achse, Neigungswinkel', { apps: ['tangententrainer'] }],
    ['A4.1', 'Höhere Ableitungen', 'a4', ['A3.4'], 'zweite Ableitung, f\'\', dritte Ableitung, mehrfach ableiten'],
    ['A4.2', 'Monotonie', 'a4', ['A3.3', 'A3.4'], 'steigend, fallend, Monotonieintervalle, monoton', { apps: ['extrempunkttrainer'] }],
    ['A4.3', 'Extrempunkte: notwendiges und hinreichendes Kriterium', 'a4', ['A1.5', 'A4.1', 'A4.2'], 'Hochpunkt, Tiefpunkt, Maximum, Minimum, f\'(x) = 0, Vorzeichenwechsel, Extremstelle', { apps: ['extrempunkttrainer'] }],
    ['A4.4', 'Lokale und globale Extrema (Randwerte)', 'a4', ['A1.7', 'A4.3'], 'absolutes Maximum, Randextremum, größter Wert im Intervall'],
    ['A4.5', 'Krümmung und Wendepunkte', 'a4', ['A4.3'], 'Wendestelle, Linkskurve, Rechtskurve, f\'\'(x) = 0, Sattelpunkt, Wendepunkt', { apps: ['wendepunkttrainer'] }],
    ['A4.6', 'Funktionsuntersuchung im Sachzusammenhang', 'a4', ['A3.1', 'A4.3', 'A4.5'], 'Anwendungsaufgabe, Textaufgabe, Kurvendiskussion, stärkste Zunahme, Sachaufgabe'],
    ['V1', 'Punkte und Vektoren im Raum', 'v', ['G7'], 'Koordinatensystem, dreidimensional, Ortsvektor, Verbindungsvektor, Vektor zwischen zwei Punkten, Pfeil'],
    ['V2', 'Rechnen mit Vektoren', 'v', ['V1'], 'Vektoren addieren, Vielfaches, Skalar, Linearkombination, Mittelpunkt, Vektor mal Zahl, Teilungsverhältnis, Teilungspunkt, Strecke teilen'],
    ['V3', 'Länge von Vektoren und Kollinearität', 'v', ['V2'], 'Betrag, Länge, Abstand zweier Punkte, kollinear, parallel, Vielfaches'],
    ['V4', 'Geraden in Parameterform', 'v', ['V2'], 'Geradengleichung, Stützvektor, Richtungsvektor, Parameter, Punktprobe, Gerade durch zwei Punkte, Strecke, Flugbahn, Bewegung, Geschwindigkeitsvektor, Zeitparameter, Punkt auf Strecke'],
    ['V5', 'Lagebeziehungen von Geraden', 'v', ['V3', 'V4', 'G5'], 'parallel, identisch, windschief, Schnittpunkt, schneiden sich, Lage zweier Geraden'],
    ['F1', 'Steckbriefaufgaben: Funktionen aus Bedingungen bestimmen', 'f', ['A4.3', 'L1'], 'Funktion bestimmen, Rekonstruktion, Bedingungen aufstellen, Steckbrief, Funktionsterm gesucht, knickfrei, ruckfrei, Anschlussbedingungen, Übergang, Trassierung, Krümmung'],
    ['F2', 'Extremwertprobleme mit Nebenbedingung', 'f', ['A4.3'], 'Optimierung, Zielfunktion, Nebenbedingung, maximaler Flächeninhalt, minimal, Extremalproblem, Randextremum, Rand des Definitionsbereichs, Verpackung, Dose, minimale Oberfläche'],
    ['F5', 'Funktionen mit Parametern (Funktionenscharen)', 'f', ['A4.3', 'A4.5'], 'Parameter, Schar, Funktionenschar, Ortskurve, abhängig von a, Kurvenschar'],
    ['F6', 'Wurzelfunktion, Ableitung von 1/x und Umkehrfunktion', 'f', ['A1.1', 'A1.7'], 'Wurzel, Quadratwurzel, umkehren, Umkehrfunktion, x hoch ein halb, Spiegelung an y = x, 1 durch x ableiten, Kehrwert ableiten, x hoch minus 1'],
    ['I1', 'Rekonstruktion von Beständen aus Änderungsraten', 'i', ['A3.1'], 'Produktsumme, orientierter Flächeninhalt, Bestand, Zufluss, Abfluss, Rekonstruktion, Obersumme, Untersumme, Rechtecke, Summenzeichen, Streifen', { apps: ['bilanztrainer', 'summenlabor', 'quizbestand'] }],
    ['I2', 'Stammfunktionen', 'i', ['A3.4'], 'aufleiten, Stammfunktion bilden, unbestimmtes Integral, Integrationskonstante, plus C'],
    ['I3', 'Bestimmtes Integral und Hauptsatz', 'i', ['I1', 'I2'], 'Integral berechnen, Hauptsatz der Differential- und Integralrechnung, Integralgrenzen, F(b) minus F(a)'],
    ['I4', 'Flächen zwischen Graph und x-Achse', 'i', ['I3', 'A1.5'], 'Flächeninhalt, Fläche unter dem Graphen, Fläche mit Nullstellen, Betrag, Flächenstücke', { apps: ['quizbestand'] }],
    ['I5', 'Flächen zwischen zwei Graphen', 'i', ['I4'], 'Fläche zwischen Kurven, Schnittstellen, Differenzfunktion, eingeschlossene Fläche'],
    ['I6', 'Integralfunktion und Flächeninhaltsfunktion', 'i', ['I3', 'A3.3'], 'Integralfunktion, Flächeninhaltsfunktion skizzieren, Graph der Stammfunktion, untere Grenze', { apps: ['bilanzgraph'] }],
    ['I7', 'Gesamtbestand und Mittelwert im Sachzusammenhang', 'i', ['I3'], 'Gesamteffekt, Zufluss, Änderungsrate integrieren, Mittelwert einer Funktion, Bestand berechnen'],
    ['L1', 'Lineare Gleichungssysteme (Gauß-Verfahren)', 'l', ['G5'], 'LGS, Gauß, Gleichungssystem, drei Unbekannte, Stufenform, Additionsverfahren'],
    ['L2', 'Skalarprodukt, Orthogonalität und Winkel', 'l', ['V3'], 'Skalarprodukt, senkrecht, orthogonal, Winkel zwischen Vektoren, Kosinus, rechtwinkliges Dreieck, rechter Winkel nachweisen'],
    ['L3', 'Ebenen in Parameterform', 'l', ['V4'], 'Ebenengleichung, Spannvektoren, Ebene durch drei Punkte, Parameterform'],
    ['L4', 'Koordinatenform und Normalenvektor', 'l', ['L2', 'L3'], 'Koordinatengleichung, Normalenvektor, Kreuzprodukt, Ebene umformen, Punktprobe Ebene, Ebene durch drei Punkte, Gleichungssystem'],
    ['L5', 'Spurpunkte und Lage von Ebenen im Koordinatensystem', 'l', ['L4'], 'Achsenschnittpunkte, Spurpunkte, Ebene zeichnen, Spurgerade, Achsenabschnittsform, Achsenabschnitte'],
    ['L6', 'Schnittpunkt von Gerade und Ebene', 'l', ['L4', 'V4'], 'Durchstoßpunkt, Schnittpunkt Gerade Ebene, Gerade einsetzen'],
    ['K1', 'Kettenregel, rationale Exponenten und lineare Näherung', 'k1', ['A3.4', 'A2.4'], 'verkettete Funktion, innere Ableitung, äußere Ableitung, nachdifferenzieren, Klammer hoch, sin(2x) ableiten, lineare Näherung, lineare Approximation, rationale Exponenten, Wurzel als Potenz ableiten'],
    ['K2', 'Funktionenscharen und Ortskurven', 'k1', ['F5', 'A4.3'], 'Schar, Parameter, Ortskurve, Ortslinie, gemeinsamer Punkt, Extrempunkt abhängig von a'],
    ['K3', 'Rotationsvolumen und uneigentliche Integrale', 'k1', ['I3'], 'Rotationskörper, Volumen, Drehung um x-Achse, pi mal Integral f hoch 2, uneigentliches Integral, Grenze unendlich'],
    ['L7', 'Schnittwinkel', 'k1', ['L2', 'L6'], 'Winkel zwischen Geraden, Winkel zwischen Gerade und Ebene, Winkel zwischen Ebenen, Schnittwinkel'],
    ['L8', 'Spiegeln an Ebenen', 'k1', ['L6'], 'Spiegelpunkt, Lotfußpunkt, Lotgerade, Punkt spiegeln, Abstand Punkt Ebene'],
    ['K4', 'Normalenform und Abstand Punkt–Ebene', 'k1', ['L4', 'V3'], 'Normalenform, Hessesche Normalenform, HNF, Abstand Punkt Ebene, parallele Ebenen Abstand'],
    ['K5', 'Abstände von Geraden', 'k1', ['V5', 'L2'], 'Abstand Punkt Gerade, Lotfußpunkt, windschief Abstand, geringster Abstand, Flugzeuge, Drohnen, bewegte Objekte'],
    ['K11', 'Lagebeziehungen von Ebenen und Schnittgerade', 'k1', ['L4', 'L6', 'L1'], 'Lage zweier Ebenen, Ebene schneidet Ebene, Schnittgerade, parallele Ebenen, identische Ebenen, Schnitt Ebene Ebene'],
    ['E1', 'Exponentialfunktionen und exponentielles Wachstum', 'e', ['G3', 'A1.1'], 'exponentiell, Wachstumsfaktor, a mal b hoch x, Zinsen, Verdopplung, Halbwertszeit, Exponentialfunktion, linear oder exponentiell, Modell erkennen, Quotienten, Differenzen'],
    ['E2', 'Die natürliche Exponentialfunktion und ihre Ableitung', 'e', ['E1', 'A3.4'], 'e hoch x, eulersche Zahl, e-Funktion ableiten, Kettenregel, e hoch kx'],
    ['E3', 'Exponentialgleichungen lösen', 'e', ['E2'], 'Logarithmus, ln, Gleichung mit e, nach x auflösen, Exponentialgleichung'],
    ['E4', 'Wachstums- und Zerfallsmodelle', 'e', ['E3'], 'begrenztes Wachstum, Zerfall, Abkühlung, Wachstumskonstante, Sättigungsgrenze, Halbwertszeit, a mal q hoch t in e-Form, k gleich ln q, Änderungsrate proportional zum Bestand'],
    ['F3', 'Produktregel', 'e', ['A3.4'], 'Produkt ableiten, u mal v, Ableitung eines Produkts'],
    ['E5', 'Zusammengesetzte Funktionen mit der e-Funktion untersuchen', 'e', ['E2', 'F3', 'A4.3'], 'x mal e hoch x, Produkt mit e-Funktion, Kurvendiskussion e-Funktion, Nullstellen e-Funktion'],
    ['F4', 'Ableitung von Sinus und Kosinus', 'e', ['A2.4', 'A3.4'], 'sin ableiten, cos ableiten, trigonometrische Funktionen ableiten, Kosinusfunktion'],
    ['E6', 'Integrale mit der e-Funktion', 'e', ['E2', 'I3'], 'e-Funktion integrieren, Stammfunktion e hoch x, Fläche e-Funktion, Stammfunktion nachweisen, Stammfunktion prüfen'],
    ['S1', 'Kenngrößen von Stichproben', 's', [], 'Mittelwert, arithmetisches Mittel, Median, Spannweite, Standardabweichung, Summenzeichen, Statistik'],
    ['S2', 'Ereignisse, Gegenereignis und Verknüpfungen', 's', [], 'Ergebnismenge, Gegenereignis, mindestens einmal, Schnitt, Vereinigung, und, oder, Additionssatz, Schnittmenge, Differenz, Laplace, Wahrscheinlichkeit'],
    ['S3', 'Mehrstufige Zufallsexperimente: Baumdiagramme und Pfadregeln', 's', ['S2', 'G4'], 'Baumdiagramm, Pfadregel, Urne, mit Zurücklegen, ohne Zurücklegen, Produktregel, Summenregel'],
    ['S4', 'Vierfeldertafel und bedingte Wahrscheinlichkeit', 's', ['S3'], 'bedingte Wahrscheinlichkeit, Vierfeldertafel, umgekehrtes Baumdiagramm, Satz von Bayes, P unter Bedingung', { apps: ['vierfelder'] }],
    ['S5', 'Stochastische Unabhängigkeit', 's', ['S4'], 'unabhängig, abhängig, Unabhängigkeit prüfen, P(A und B)'],
    ['S6', 'Zufallsgrößen und Erwartungswert', 's', ['S3'], 'Zufallsgröße, Wahrscheinlichkeitsverteilung, Erwartungswert, faires Spiel, Gewinn'],
    ['S7', 'Varianz und Standardabweichung', 's', ['S6'], 'Varianz, Standardabweichung, Streuung, sigma'],
    ['S11', 'Zählprinzipien: Urnenmodelle und Binomialkoeffizient', 's', ['S3'], 'Zählprinzip, Kombinatorik, mit Zurücklegen, ohne Zurücklegen, mit Reihenfolge, ohne Reihenfolge, n über k, Fakultät, Lotto, Anzahl Möglichkeiten'],
    ['S8', 'Bernoulli-Ketten und Binomialverteilung', 's', ['S3', 'S11'], 'Bernoulli, Binomialverteilung, Trefferwahrscheinlichkeit, genau k Treffer, Binomialkoeffizient, n über k, Bernoulli-Kette prüfen, Modellkritik, ohne Zurücklegen'],
    ['S9', 'Kumulierte Binomialverteilung', 's', ['S8'], 'höchstens, mindestens, kumuliert, Taschenrechner, fx-810DE, Kumul. Binom.-V., binomcdf, Binomialverteilung Tabelle, Mindestanzahl, wie oft mindestens, dreimal mindestens, kleinstes k, k gesucht, obere Grenze'],
    ['S10', 'Erwartungswert und Standardabweichung der Binomialverteilung', 's', ['S7', 'S8'], 'mu gleich n mal p, sigma Binomialverteilung, Histogramm, Einfluss von n und p, Sigma-Regeln, p schätzen, relative Häufigkeit als Schätzwert'],
    ['K6', 'Natürliche Logarithmusfunktion', 'k2', ['E3', 'K1'], 'ln ableiten, ln(x), 1 durch x, Logarithmusfunktion, Stammfunktion 1/x, ln Kettenregel'],
    ['K7', 'Umkehrfunktionen', 'k2', ['E3', 'F6'], 'umkehren, Umkehrfunktion, f quer, nach x auflösen, x und y vertauschen, Spiegelung an y = x, umkehrbar'],
    ['K8', 'Prognoseintervalle mit den Sigma-Regeln', 'k2', ['S10'], 'Sigma-Regeln, Prognoseintervall, 1,96 sigma, 95 Prozent, Umgebung um mu, relative Häufigkeit'],
    ['K9', 'Konfidenzintervalle und Stichprobenumfang', 'k2', ['K8'], 'Konfidenzintervall, Vertrauensintervall, unbekanntes p schätzen, Stichprobenumfang, Umfrage'],
    ['K10', 'Normalverteilung', 'k2', ['S10', 'I6'], 'Normalverteilung, Glockenkurve, Gauß, stetige Zufallsgröße, normalcdf, Dichtefunktion, mu und sigma, Verteilungsfunktion, P(X=a) gleich 0']
  ];
  var THEMEN = ROH.map(function (r) {
    var b = BEREICHE.filter(function (x) { return x.id === r[2]; })[0];
    return { nr: r[0], titel: r[1], bereich: r[2], jg: b.jg, vor: r[3], such: r[4].split(/,\s*/),
      apps: ((r[5] || {}).apps || []).map(function (a) { return { name: APP[a][0], url: APPS + APP[a][1], text: APP[a][2] }; }) };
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
