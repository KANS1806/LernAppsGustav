/* Themenkatalog: alle Themen mit Bereich, Jahrgang, Voraussetzungen und Suchbegriffen.
   Aufgaben und Kurzübersichten stehen in aufgaben-*.js (nur für Themen, die dort angelegt sind). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Katalog = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var JAHRGAENGE = [
    { id: 'nw', name: 'Klasse 5/6 (NW)', kurz: 'NW 5/6', text: 'Physik im Fach Naturwissenschaften' },
    { id: 's1', name: 'Physik bis Klasse 8', kurz: 'Stufe 1', text: 'Licht, Strom, Kräfte, Dichte, Druck' },
    { id: 's2', name: 'Physik bis Klasse 10', kurz: 'Stufe 2', text: 'Energie, Induktion, Radioaktivität' },
    { id: 'ef', name: 'Einführungsphase', kurz: 'EF', text: 'Mechanik, Gravitation, Relativität' },
    { id: 'q1', name: 'Q1 (Grundkurs)', kurz: 'Q1', text: 'Wellen, Felder, Quanten, Induktion' },
    { id: 'q2', name: 'Q2 (Grundkurs)', kurz: 'Q2', text: 'Atomhülle, Strahlung, Kernphysik' }
  ];
  var BEREICHE = [
    { id: 'nwa', jg: 'nw', name: 'Temperatur und Wärme' },
    { id: 'nwb', jg: 'nw', name: 'Sehen und Hören' },
    { id: 'nwc', jg: 'nw', name: 'Strom, Magnete und Hebel' },
    { id: 's1a', jg: 's1', name: 'Größen und Einheiten' },
    { id: 's1b', jg: 's1', name: 'Optische Instrumente' },
    { id: 's1c', jg: 's1', name: 'Erde und Weltall' },
    { id: 's1d', jg: 's1', name: 'Stromkreise' },
    { id: 's1e', jg: 's1', name: 'Bewegungen und ihre Ursachen' },
    { id: 's2a', jg: 's2', name: 'Energie, Leistung, Wirkungsgrad' },
    { id: 's2b', jg: 's2', name: 'Elektrische Energieversorgung' },
    { id: 's2c', jg: 's2', name: 'Radioaktivität und Kernenergie' },
    { id: 'efa', jg: 'ef', name: 'UV I: Bewegungen vermessen (Kinematik)' },
    { id: 'efb', jg: 'ef', name: 'UV II: Ursachen von Bewegungen (Dynamik)' },
    { id: 'efc', jg: 'ef', name: 'UV III: Erhaltungssätze' },
    { id: 'efd', jg: 'ef', name: 'UV IV: Kreisbewegung und Gravitation' },
    { id: 'efe', jg: 'ef', name: 'UV V: Weltbilder und Relativität' },
    { id: 'q1a', jg: 'q1', name: 'UV I und II: Schwingungen und Wellen' },
    { id: 'q1b', jg: 'q1', name: 'UV III: Teilchen in Feldern' },
    { id: 'q1c', jg: 'q1', name: 'UV IV: Photonen und Elektronen als Quantenobjekte' },
    { id: 'q1d', jg: 'q1', name: 'UV V: Induktion und Energieübertragung' },
    { id: 'q1e', jg: 'q1', name: 'UV VI: Kondensator und Schwingkreis' },
    { id: 'q2a', jg: 'q2', name: 'UV VII: Atomphysik' },
    { id: 'q2b', jg: 'q2', name: 'UV VIII: Ionisierende Strahlung' },
    { id: 'q2c', jg: 'q2', name: 'UV IX: Kernphysik' }
  ];
  /* Unterrichts-Apps zum Thema („Noch mehr üben“): Kürzel -> [Name, Pfad, Zusatz] */
  var APPS = 'https://kans1806.github.io/LernAppsGustav/';
  var APP = {
    efeld: ['Elektronen im elektrischen Feld', 'physik-q1/elektronen-im-elektrischen-feld.html', 'Unterrichts-App Physik GK Q1, Reihe 3'],
    bfeld: ['Elektronen im Magnetfeld', 'physik-q1/elektronen-im-magnetfeld.html', 'Unterrichts-App Physik GK Q1, Reihe 3'],
    millikan: ['Millikan-Versuch', 'physik-q1/millikan-versuch.html', 'Unterrichts-App Physik GK Q1, Reihe 3'],
    zyklotron: ['Zyklotron und Erdmagnetfeld', 'physik-q1/zyklotron-und-erdmagnetfeld.html', 'Unterrichts-App Physik GK Q1, Reihe 3'],
    training3: ['Klausurtraining Elektronen in Feldern', 'physik-q1/stationen-elektronen-in-feldern.html#training', 'Acht Aufgabentypen mit Hilfen, Physik GK Q1, Reihe 3']
  };
  /* [Nr, Titel, Bereich, Voraussetzungen, Suchbegriffe, Zusatz: { e, apps: [Kürzel] }] */
  var ROH = [
    /* ---------- Klasse 5/6 Naturwissenschaften (physikalische Anteile) ---------- */
    ['N1', 'Temperatur messen', 'nwa', [], 'Temperatur, Thermometer, Grad Celsius, Celsius, ablesen, Fieber, Temperaturunterschied, warm, kalt, Skala'],
    ['N2', 'Aggregatzustände und Teilchenmodell', 'nwa', ['N1'], 'fest, flüssig, gasförmig, schmelzen, verdampfen, kondensieren, erstarren, sieden, Siedetemperatur, Schmelztemperatur, Teilchen, Teilchenmodell, Aggregatzustand'],
    ['N3', 'Wärmeausdehnung und Wärmetransport', 'nwa', ['N2'], 'Ausdehnung, Wärmeleitung, Wärmeströmung, Wärmestrahlung, Isolierung, dämmen, Bimetall, Thermoskanne, Dehnungsfuge'],
    ['N4', 'Licht und Schatten', 'nwb', [], 'Licht, Schatten, Lichtquelle, Lichtstrahl, Kernschatten, Halbschatten, geradlinig, Lichtgeschwindigkeit, Sehen, beleuchtet, selbstleuchtend'],
    ['N5', 'Schall: Schwingungen, Tonhöhe, Lautstärke', 'nwb', [], 'Schall, Ton, Tonhöhe, Lautstärke, Frequenz, Hertz, Schwingung, Amplitude, Schallgeschwindigkeit, Echo, Gewitter, Dezibel, Lärm, Ohr'],
    ['N6', 'Stromkreise, Leiter und Isolatoren', 'nwc', [], 'Stromkreis, Leiter, Nichtleiter, Isolator, Schalter, Batterie, Lampe, Schaltplan, Schaltzeichen, geschlossen, Kurzschluss, UND-Schaltung, ODER-Schaltung, Wechselschaltung'],
    ['N7', 'Magnete und Magnetfeld', 'nwc', [], 'Magnet, Nordpol, Südpol, anziehen, abstoßen, Magnetfeld, Feldlinien, Kompass, Eisen, Elementarmagnete, magnetisieren'],
    ['N8', 'Kräfte und Hebel', 'nwc', [], 'Hebel, Hebelgesetz, Kraftarm, Lastarm, Drehpunkt, Wippe, Zange, einseitig, zweiseitig, Kraft, Newton, Muskel'],
    /* ---------- Stufe 1 (bis Klasse 8) ---------- */
    ['1.1', 'Größen, Einheiten und Vorsilben', 's1a', [], 'Einheit, umrechnen, Größe, kilo, milli, mega, mikro, Vorsilbe, Präfix, km/h in m/s, Messwert, Zehnerpotenz, SI-Einheit'],
    ['1.2', 'Reflexion am Spiegel', 's1b', ['N4'], 'Reflexion, Spiegel, Reflexionsgesetz, Einfallswinkel, Reflexionswinkel, Lot, Spiegelbild, Einfallslot, spiegeln'],
    ['1.3', 'Brechung und Totalreflexion', 's1b', ['1.2'], 'Brechung, Brechungswinkel, Glas, Wasser, zum Lot hin, vom Lot weg, Totalreflexion, Grenzwinkel, Glasfaser, optisch dichter, Lichtleiter'],
    ['1.4', 'Linsen und Bilder', 's1b', ['1.3'], 'Linse, Sammellinse, Zerstreuungslinse, Brennpunkt, Brennweite, Bild, Gegenstand, Bildweite, Gegenstandsweite, Abbildungsmaßstab, Auge, Lupe, Kamera, Brille, Brechkraft, Dioptrie'],
    ['1.5', 'Licht und Farben', 's1b', ['1.3'], 'Farbe, Spektrum, Prisma, Regenbogen, weißes Licht, Farbmischung, additiv, subtraktiv, RGB, Infrarot, Ultraviolett, Farbfilter'],
    ['1.6', 'Sonnensystem, Mond und Sterne', 's1c', ['N4'], 'Sonnensystem, Planet, Mond, Mondphasen, Sonnenfinsternis, Mondfinsternis, Lichtjahr, Stern, Galaxie, Universum, Teleskop, Weltall, Jahreszeiten'],
    ['1.7', 'Ladung, Stromstärke und Spannung', 's1d', ['N6', '1.1'], 'Ladung, Elektron, Stromstärke, Ampere, Spannung, Volt, Messgerät, Amperemeter, Voltmeter, messen, Ladungstrennung, positiv, negativ'],
    ['1.8', 'Widerstand und ohmsches Gesetz', 's1d', ['1.7'], 'Widerstand, Ohm, ohmsches Gesetz, R = U / I, U = R · I, Kennlinie, Leiterwiderstand, Draht, Ω'],
    ['1.9', 'Reihen- und Parallelschaltung', 's1d', ['1.8'], 'Reihenschaltung, Parallelschaltung, Ersatzwiderstand, Gesamtwiderstand, Knotenregel, Maschenregel, Teilspannung, Teilstrom, Stromstärke verzweigt'],
    ['1.10', 'Geschwindigkeit', 's1e', ['1.1'], 'Geschwindigkeit, v = s / t, Weg, Zeit, gleichförmig, km/h, m/s, Durchschnittsgeschwindigkeit, s-t-Diagramm, Zeit-Weg-Diagramm'],
    ['1.11', 'Kraft, Masse und Gewichtskraft', 's1e', ['1.1'], 'Kraft, Newton, Kraftpfeil, Masse, Gewichtskraft, Ortsfaktor, Federkraftmesser, Mond, Gewicht, F = m · g, Hookesches Gesetz, Feder'],
    ['1.12', 'Trägheit und Wechselwirkung', 's1e', ['1.11'], 'Trägheit, Trägheitsgesetz, Wechselwirkung, actio, reactio, Gegenkraft, Kräftegleichgewicht, Sicherheitsgurt, Rakete, resultierende Kraft'],
    ['1.13', 'Dichte', 's1e', ['1.11'], 'Dichte, rho, Masse durch Volumen, g/cm³, kg/m³, schwimmen, Stoffe erkennen, Überlaufgefäß'],
    ['1.14', 'Druck', 's1e', ['1.13'], 'Druck, Pascal, bar, Kraft pro Fläche, p = F / A, Schweredruck, Wasserdruck, Tauchen, Luftdruck, Hydraulik, Kolben'],
    ['1.15', 'Auftrieb, Schwimmen und Sinken', 's1e', ['1.14'], 'Auftrieb, Auftriebskraft, Archimedes, schwimmen, sinken, schweben, Schiff, verdrängtes Wasser, Ballon'],
    /* ---------- Stufe 2 (bis Klasse 10) ---------- */
    ['2.1', 'Arbeit und Energieformen', 's2a', ['1.11'], 'Arbeit, Joule, W = F · s, Höhenenergie, Lageenergie, Bewegungsenergie, Spannenergie, Energieform, E = m · g · h, kinetische Energie'],
    ['2.2', 'Energieerhaltung und Energieumwandlung', 's2a', ['2.1'], 'Energieerhaltung, Energieumwandlung, Energieflussdiagramm, Energieentwertung, Fallhöhe, Geschwindigkeit, Achterbahn, Pendel, Reibung, innere Energie'],
    ['2.3', 'Leistung und Wirkungsgrad', 's2a', ['2.1'], 'Leistung, Watt, P = W / t, Wirkungsgrad, eta, nutzbare Energie, zugeführte Energie, Pferdestärke, Treppe'],
    ['2.4', 'Kraftwandler: Flaschenzug und schiefe Ebene', 's2a', ['2.1', 'N8'], 'Flaschenzug, lose Rolle, feste Rolle, schiefe Ebene, goldene Regel der Mechanik, Kraftwandler, Seil, Drehmoment'],
    ['2.5', 'Elektrische Leistung und Energie', 's2b', ['1.8', '2.3'], 'elektrische Leistung, P = U · I, Kilowattstunde, kWh, Stromkosten, Energiekosten, Stromrechnung, Wasserkocher, Standby'],
    ['2.6', 'Elektromagnetismus und Elektromotor', 's2b', ['N7', '1.7'], 'Elektromagnet, Spule, Magnetfeld eines Leiters, Oersted, Linke-Faust-Regel, Lorentzkraft, Elektromotor, Kommutator, Drei-Finger-Regel, Relais'],
    ['2.7', 'Induktion, Generator und Transformator', 's2b', ['2.6'], 'Induktion, Induktionsspannung, Generator, Dynamo, Wechselspannung, Transformator, Trafo, Windungszahl, Primärspule, Sekundärspule, Hochspannung, Netzteil'],
    ['2.8', 'Kraftwerke und Energieversorgung', 's2b', ['2.7', '2.3'], 'Kraftwerk, Energieversorgung, Hochspannungsleitung, Leitungsverluste, erneuerbare Energie, Windkraft, Solar, Photovoltaik, Kohlekraftwerk, Nachhaltigkeit, Energiemix'],
    ['2.9', 'Atomkern und Strahlungsarten', 's2c', ['1.7'], 'Atom, Atomkern, Proton, Neutron, Isotop, Nuklid, Massenzahl, Ordnungszahl, Alphastrahlung, Betastrahlung, Gammastrahlung, Zerfallsgleichung, radioaktiv'],
    ['2.10', 'Halbwertszeit', 's2c', ['2.9'], 'Halbwertszeit, Zerfall, Aktivität, Becquerel, halbiert, radioaktiver Zerfall, C-14, Altersbestimmung, Zerfallskurve'],
    ['2.11', 'Strahlenwirkung und Strahlenschutz', 's2c', ['2.9'], 'Strahlenschutz, Sievert, Dosis, Abstand, Abschirmung, Aufenthaltsdauer, Geiger-Müller-Zählrohr, Nullrate, Röntgen, ionisierend, Strahlenbelastung'],
    ['2.12', 'Kernspaltung und Kernkraftwerk', 's2c', ['2.9', '2.8'], 'Kernspaltung, Kettenreaktion, Uran, Neutron, Kernkraftwerk, Atomkraftwerk, Moderator, Steuerstäbe, Endlager, Kernfusion, Sonne'],
    /* ---------- Einführungsphase ---------- */
    ['E1', 'Gleichförmige Bewegung und Diagramme', 'efa', ['1.10'], 's-t-Diagramm, v-t-Diagramm, gleichförmig, Steigung, Geschwindigkeit, Bewegungsgleichung, Ort, Strecke, Überholen, Treffpunkt'],
    ['E2', 'Gleichmäßig beschleunigte Bewegung', 'efa', ['E1'], 'Beschleunigung, a, m/s², gleichmäßig beschleunigt, Anfahren, Bremsen, Bremsweg, s = 1/2 a t², v = a t, Anhalteweg, Reaktionsweg'],
    ['E3', 'Freier Fall', 'efa', ['E2'], 'freier Fall, Fallbeschleunigung, g = 9,81, Fallzeit, Fallhöhe, Aufprallgeschwindigkeit, senkrechter Wurf'],
    ['E4', 'Waagerechter Wurf', 'efa', ['E3'], 'waagerechter Wurf, Wurfweite, Wurfparabel, Überlagerung, Superposition, horizontal, Bahnkurve, Fallzeit'],
    ['E5', 'Schräger Wurf', 'efa', ['E4', 'E6'], 'schräger Wurf, Abwurfwinkel, Wurfweite, Steighöhe, Komponenten, 45 Grad, Kugelstoßen, Wurfbahn'],
    ['E6', 'Vektoren: Kräfte zerlegen und addieren', 'efb', ['1.11'], 'Vektor, Komponentenzerlegung, Kräfteaddition, resultierende Kraft, Kräfteparallelogramm, schiefe Ebene, Hangabtriebskraft, Normalkraft, sin, cos'],
    ['E7', 'Newtonsche Gesetze', 'efb', ['E2', '1.12'], 'Newton, F = m · a, Grundgleichung der Mechanik, Trägheitsprinzip, Wechselwirkungsprinzip, Aktionsprinzip, beschleunigende Kraft, Fahrstuhl'],
    ['E8', 'Reibungskräfte', 'efb', ['E7', 'E6'], 'Reibung, Haftreibung, Gleitreibung, Rollreibung, Reibungszahl, mu, Normalkraft, Luftwiderstand, Bremsen'],
    ['E9', 'Energieerhaltung in der Mechanik', 'efc', ['2.2', 'E3'], 'Energieerhaltung, Lageenergie, Bewegungsenergie, Spannenergie, Federenergie, 1/2 D s², Energiebilanz, Federkonstante, Achterbahn, Pendel'],
    ['E10', 'Impuls und Stöße', 'efc', ['E9'], 'Impuls, p = m · v, Impulserhaltung, Stoß, elastisch, unelastisch, inelastisch, Crashtest, Rückstoß, Kraftstoß'],
    ['E11', 'Gleichförmige Kreisbewegung', 'efd', ['E1'], 'Kreisbewegung, Umlaufzeit, Frequenz, Drehzahl, Bahngeschwindigkeit, Winkelgeschwindigkeit, omega, Bogenmaß, Drehwinkel, Zentripetalbeschleunigung'],
    ['E12', 'Zentripetalkraft', 'efd', ['E11', 'E7'], 'Zentripetalkraft, F = m v² / r, Kurvenfahrt, Kreisbahn, Karussell, Looping, Zentrifugalkraft, Radialkraft'],
    ['E13', 'Gravitationsgesetz und Gravitationsfeld', 'efd', ['E12', '1.1'], 'Gravitation, Gravitationsgesetz, Gravitationskonstante, Massenanziehung, Gravitationsfeld, Feldstärke, Ortsfaktor, Satellit, Cavendish, Erdmasse'],
    ['E14', 'Keplersche Gesetze und Satellitenbahnen', 'efd', ['E13'], 'Kepler, Keplersche Gesetze, Ellipse, Flächensatz, T² / a³, Umlaufzeit, Planet, Satellit, geostationär, Bahnradius'],
    ['E15', 'Geozentrisches und heliozentrisches Weltbild', 'efe', [], 'Weltbild, geozentrisch, heliozentrisch, Ptolemäus, Kopernikus, Galilei, Kepler, Epizykel, Bezugssystem, Retrograde Bewegung'],
    ['E16', 'Relativitätstheorie: Zeitdilatation', 'efe', ['E1'], 'Relativitätstheorie, Einstein, Zeitdilatation, Lichtuhr, Lorentzfaktor, gamma, Lichtgeschwindigkeit, Myon, Eigenzeit, Postulate, bewegte Uhren'],
    /* ---------- Q1 (Grundkurs) ---------- */
    ['Q1.1', 'Harmonische Schwingungen und Federpendel', 'q1a', ['E9', 'E11'], 'Schwingung, harmonisch, Federpendel, Periodendauer, Frequenz, Amplitude, Elongation, Federkonstante, T = 2 pi Wurzel m/D, Sinus, Fadenpendel'],
    ['Q1.2', 'Mechanische Wellen', 'q1a', ['Q1.1'], 'Welle, Wellenlänge, Ausbreitungsgeschwindigkeit, c = lambda f, Transversalwelle, Longitudinalwelle, Polarisation, Phase, Schall'],
    ['Q1.3', 'Superposition und stehende Wellen', 'q1a', ['Q1.2'], 'stehende Welle, Superposition, Knoten, Bauch, Eigenschwingung, Saite, Grundton, Oberton, Pfeife, Interferenz'],
    ['Q1.4', 'Huygens: Reflexion, Brechung, Beugung', 'q1a', ['Q1.2'], 'Huygens, Elementarwelle, Wellenwanne, Reflexion, Brechung, Beugung, Brechungsgesetz, Brechungsindex, Snellius, Kreiswelle, ebene Welle'],
    ['Q1.5', 'Interferenz an Doppelspalt und Gitter', 'q1a', ['Q1.3', 'Q1.4'], 'Doppelspalt, Gitter, Interferenz, Gangunterschied, Maximum, Gitterkonstante, Wellenlänge bestimmen, Lichtwelle, Spektrum, CD, Laser'],
    ['Q1.6', 'Elektrisches Feld und Plattenkondensator', 'q1b', ['1.7', 'E6'], 'elektrisches Feld, Feldlinien, Feldstärke, E = F / q, Plattenkondensator, E = U / d, homogen, radial, Dipol, Coulomb, Probeladung', { apps: ['efeld', 'training3'] }],
    ['Q1.7', 'Magnetisches Feld und Lorentzkraft', 'q1b', ['2.6', 'Q1.6'], 'Magnetfeld, magnetische Flussdichte, Tesla, Lorentzkraft, F = q v B, F = B I l, Stromwaage, Leiterschaukel, Drei-Finger-Regel, Feldlinien Spule, Hall-Sonde', { apps: ['bfeld', 'training3'] }],
    ['Q1.8', 'Ladungen im elektrischen Feld beschleunigen', 'q1b', ['Q1.6', 'E9'], 'Beschleunigungsspannung, Elektronenkanone, Glühelektrischer Effekt, 1/2 m v² = e U, Elektronenvolt, Geschwindigkeit Elektron, Ablenkung', { apps: ['efeld', 'training3'] }],
    ['Q1.9', 'Fadenstrahlrohr und Elektronenmasse', 'q1b', ['Q1.7', 'Q1.8', 'E12'], 'Fadenstrahlrohr, spezifische Ladung, e/m, Kreisbahn, Radius, Helmholtzspulen, Elektronenmasse, Zyklotron, r = m v / (e B)', { apps: ['bfeld', 'zyklotron', 'training3'] }],
    ['Q1.10', 'Millikan-Versuch und Elementarladung', 'q1b', ['Q1.6'], 'Millikan, Öltröpfchen, Elementarladung, Schwebemethode, q = n e, Ladung quantisiert, kleinste Ladung', { apps: ['millikan', 'training3'] }],
    ['Q1.11', 'Photoeffekt und Photonen', 'q1c', ['Q1.8', 'Q1.5'], 'Photoeffekt, Photon, Lichtquant, E = h f, Plancksches Wirkungsquantum, Austrittsarbeit, Grenzfrequenz, Gegenfeldmethode, Einstein, Elektronenvolt'],
    ['Q1.12', 'De-Broglie-Wellenlänge und Elektronenbeugung', 'q1c', ['Q1.11', 'Q1.8'], 'de Broglie, Materiewelle, Wellenlänge Elektron, lambda = h / p, Elektronenbeugungsröhre, Doppelspalt mit Elektronen, Impuls Photon'],
    ['Q1.13', 'Quantenobjekte deuten', 'q1c', ['Q1.12'], 'Quantenobjekt, Wahrscheinlichkeit, Welle-Teilchen-Dualismus, Welcher-Weg-Information, Kopenhagener Deutung, Zufall, Einzelphotonen, Interferenzmuster, Komplementarität'],
    ['Q1.14', 'Induktion und Induktionsgesetz', 'q1d', ['Q1.7'], 'Induktion, magnetischer Fluss, Phi, Induktionsgesetz, Induktionsspannung, U = - n dPhi/dt, Lenzsche Regel, Leiterschaukel, Thomsonscher Ringversuch, Weber'],
    ['Q1.15', 'Generator und Wechselspannung', 'q1d', ['Q1.14', 'E11'], 'Generator, Wechselspannung, Scheitelwert, Effektivwert, Sinus, rotierende Spule, Frequenz Netz, 50 Hz, Oszilloskop'],
    ['Q1.16', 'Transformator und Fernleitung', 'q1d', ['Q1.14', '2.5'], 'Transformator, Windungszahl, Übersetzungsverhältnis, Fernleitung, Freileitung, Leitungsverlust, Hochspannung, P = I² R, Energieübertragung'],
    ['Q1.17', 'Kondensator und Kapazität', 'q1e', ['Q1.6'], 'Kondensator, Kapazität, Farad, C = Q / U, Plattenkondensator, epsilon 0, Dielektrikum, Energie im Kondensator, 1/2 C U², Q-U-Diagramm'],
    ['Q1.18', 'Auf- und Entladen eines Kondensators', 'q1e', ['Q1.17', '1.8'], 'Entladung, Aufladung, Exponentialfunktion, Zeitkonstante, R C, Halbwertszeit, I(t), U(t), Entladekurve, e-Funktion'],
    ['Q1.19', 'Elektromagnetischer Schwingkreis', 'q1e', ['Q1.18', 'Q1.1'], 'Schwingkreis, LC, Spule, Kondensator, Thomson, Eigenfrequenz, Energie pendelt, Dämpfung, Selbstinduktion, elektromagnetische Schwingung'],
    /* ---------- Q2 (Grundkurs) ---------- */
    ['Q2.1', 'Linienspektren und Energieniveaus', 'q2a', ['Q1.11'], 'Linienspektrum, Energieniveau, Energieniveauschema, Emission, Absorption, Fraunhofer-Linien, Spektralanalyse, Wasserstoff, Balmer, Flammenfärbung, Bohr, Orbital, Atommodell'],
    ['Q2.2', 'Franck-Hertz-Versuch', 'q2a', ['Q2.1', 'Q1.8'], 'Franck-Hertz, Quecksilber, Neon, Anregungsenergie, 4,9 eV, Stromstärke Maxima, unelastischer Stoß, diskrete Energie'],
    ['Q2.3', 'Röntgenstrahlung', 'q2a', ['Q2.1', 'Q1.8'], 'Röntgenstrahlung, Röntgenröhre, Bremsstrahlung, charakteristische Strahlung, Grenzwellenlänge, Duane-Hunt, K-alpha, Röntgenspektrum, Anode'],
    ['Q2.4', 'Elektromagnetisches Spektrum', 'q2b', ['Q1.11'], 'elektromagnetisches Spektrum, Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, UV, Röntgen, Gamma, Frequenzbereich, f = c / lambda'],
    ['Q2.5', 'Ionisierende Strahlung und ihr Nachweis', 'q2b', ['2.9', '2.11'], 'ionisierende Strahlung, Alpha, Beta, Gamma, Schwerionen, Geiger-Müller-Zählrohr, Zählrate, Nullrate, Absorption, Reichweite, Abschirmung, Halbwertsdicke'],
    ['Q2.6', 'Dosis und Strahlenschutz', 'q2b', ['Q2.5'], 'Energiedosis, Gray, Äquivalentdosis, effektive Dosis, Sievert, Strahlungswichtungsfaktor, Strahlenschutz, Grenzwert, Medizin, Diagnose, Therapie, CT'],
    ['Q2.7', 'Kernaufbau, Nuklidkarte und Zerfälle', 'q2c', ['2.9'], 'Nuklidkarte, Nukleon, Quark, starke Wechselwirkung, schwache Wechselwirkung, Alpha-Zerfall, Beta-minus, Beta-plus, Neutrino, Zerfallsreihe, Up, Down'],
    ['Q2.8', 'Zerfallsgesetz und Halbwertszeit', 'q2c', ['Q2.7', '2.10'], 'Zerfallsgesetz, N(t) = N0 e^(-lambda t), Zerfallskonstante, Halbwertszeit, Aktivität, Zählrate, ln 2, exponentieller Zerfall, Altersbestimmung'],
    ['Q2.9', 'Massendefekt, Kernspaltung und Kernfusion', 'q2c', ['Q2.7', '2.12'], 'Massendefekt, E = m c², Bindungsenergie, Kernspaltung, Kernfusion, atomare Masseneinheit, u, MeV, Energiefreisetzung, Sonne']
  ];
  var THEMEN = ROH.map(function (r) {
    var b = BEREICHE.filter(function (x) { return x.id === r[2]; })[0], z = r[5] || {};
    return { nr: r[0], titel: r[1], bereich: r[2], jg: b.jg, vor: r[3], such: r[4].split(/,\s*/), e: !!z.e,
      apps: (z.apps || []).map(function (a) { return { name: APP[a][0], url: APPS + APP[a][1], text: APP[a][2] }; }) };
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
