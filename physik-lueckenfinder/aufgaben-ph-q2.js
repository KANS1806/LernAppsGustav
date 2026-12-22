/* Aufgaben Physik – Q2 Grundkurs: Q2.1 bis Q2.9.
   Grundlage: Schulinterner Lehrplan Physik SII der Schule (2023), Unterrichtsvorhaben VII bis IX (Atom-, Strahlungs- und Kernphysik). */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, ganz = H.ganz,
      fmt = P.fmt, tz = P.tz, tt = P.tt, textWahl = P.textWahl, rechne = P.rechne, quiz = P.quiz, K = P.K, B = P.B;
  var e = K.e, h = K.h, c = 3e8, U_MEV = 931.5, LN2 = Math.LN2;
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function wahlZiel(w, titel, frage) { w.titel = titel; w.frage = frage; return w; }

  /* ================= Q2.1 Linienspektren und Energieniveaus ================= */
  A.thema('Q2.1', {
    kurz: 'Gase senden ein Linienspektrum aus: nur Licht bestimmter Wellenlängen. Grund: Die Atomhülle hat nur diskrete Energieniveaus. Springt ein Elektron von einem höheren auf ein tieferes Niveau, wird ein Photon mit ' + m('\\Delta E=h\\cdot f=\\frac{h\\,c}{\\lambda}') + ' ausgesandt (Emission). Umgekehrt wird genau diese Energie absorbiert (Absorption, dunkle Fraunhofer-Linien im Sonnenspektrum). Wasserstoff: ' + m('E_n=-13{,}6\\,\\text{eV}\\cdot\\frac{1}{n^2}') + '. Praktisch: ' + m('\\lambda\\approx\\frac{1240\\,\\text{eV}\\cdot\\text{nm}}{\\Delta E}') + '.',
    beispiel: { aufgabe: 'Ein Wasserstoffatom geht von n = 3 nach n = 2 über. Welche Wellenlänge hat das Licht?', loesung: m('\\Delta E=13{,}6\\,\\text{eV}\\cdot\\left(\\tfrac14-\\tfrac19\\right)\\approx 1{,}89\\,\\text{eV}') + ', ' + m('\\lambda\\approx\\frac{1240}{1{,}89}\\,\\text{nm}\\approx 656\\,\\text{nm}') + ' (rot).' },
    arten: [
      function (st) {
        var x = aus([[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [3, 1], [4, 3]]), En = function (n) { return -13.6 / (n * n); }, dE = En(x[0]) - En(x[1]), lam = 1240 / dE;
        var bild = B.niveaus({ niveaus: [[-13.6, 'n = 1'], [runde(En(2), 2), 'n = 2'], [runde(En(3), 2), 'n = 3'], [runde(En(4), 2), 'n = 4']].concat(x[0] > 4 ? [[runde(En(x[0]), 2), 'n = ' + x[0]]] : []), uebergang: [Math.min(x[0], 5) - 1, x[1] - 1] });
        return rechne(st, { text: 'Im Wasserstoffatom springt ein Elektron vom Niveau n = ' + x[0] + ' auf n = ' + x[1] + '. Welche Wellenlänge hat das ausgesandte Photon?', bild: bild,
          gegeben: H.untereinander(['E_n=-13{,}6\\,\\text{eV}\\cdot\\dfrac{1}{n^2}', 'h\\,c\\approx 1240\\,\\text{eV}\\cdot\\text{nm}']),
          zwischen: [{ titel: 'Energiedifferenz', frage: 'Berechne ΔE = E' + SUB[x[0]] + ' − E' + SUB[x[1]] + ' in eV.', praefix: '\\Delta E=', loesung: dE, einheit: 'eV' }],
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ in nm.', praefix: '\\lambda=', loesung: lam, einheit: 'nm' },
          tipps: ['E' + SUB[x[0]] + ' = ' + tt(runde(En(x[0]), 3)) + ' eV, E' + SUB[x[1]] + ' = ' + tt(runde(En(x[1]), 3)) + ' eV', 'λ = 1240 eV·nm : ΔE'],
          weg: ['\\Delta E=13{,}6\\cdot\\left(\\tfrac{1}{' + x[1] * x[1] + '}-\\tfrac{1}{' + x[0] * x[0] + '}\\right)\\,\\text{eV}\\approx ' + fmt(dE) + '\\,\\text{eV}', '\\lambda=\\dfrac{1240}{' + fmt(dE) + '}\\,\\text{nm}\\approx ' + fmt(lam) + '\\,\\text{nm}'] });
      },
      function (st) {
        var lam = aus([405, 436, 486, 546, 578, 589, 656]), E = h * c / (lam * 1e-9), EeV = E / e;
        return rechne(st, { text: 'Eine Spektrallinie hat die Wellenlänge ' + lam + ' nm. Wie groß ist der Abstand der beiden beteiligten Energieniveaus in eV?',
          geg: [['\\lambda', lam, 'nm'], ['h', h, 'J·s', 4], ['c', 3e8, 'm/s']],
          formel: { liste: ['\\Delta E=\\dfrac{h\\,c}{\\lambda}', '\\Delta E=h\\,c\\,\\lambda', '\\Delta E=\\dfrac{\\lambda}{h\\,c}'] },
          zwischen: [{ titel: 'Energie in Joule', frage: 'Berechne ΔE in J (λ in m).', praefix: '\\Delta E=', loesung: E, einheit: 'J' }],
          ziel: { titel: 'Energie in eV', frage: 'Rechne in eV um (1 eV = 1,602 · 10⁻¹⁹ J).', praefix: '\\Delta E=', loesung: EeV, einheit: 'eV' },
          tipps: ['λ = ' + lam + ' · 10⁻⁹ m', 'Teile die Energie in J durch 1,602 · 10⁻¹⁹.'],
          weg: ['\\Delta E=\\dfrac{6{,}626\\cdot 10^{-34}\\cdot 3\\cdot 10^{8}}{' + lam + '\\cdot 10^{-9}}\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}', '\\Delta E\\approx ' + fmt(EeV) + '\\,\\text{eV}'] });
      },
      function (st) {
        var n = ganz(3, 6), z = n * (n - 1) / 2;
        var nv = [[0, 'Grundzustand']], E = [0, 1.6, 2.4, 2.9, 3.2, 3.4];
        for (var i = 1; i < n; i++) nv.push([E[i], 'E' + (i + 1)]);
        return rechne(st, { text: 'Ein Atom hat die ' + n + ' gezeichneten Energieniveaus. Wie viele verschiedene Spektrallinien kann es höchstens aussenden?', bild: B.niveaus({ niveaus: nv }),
          zwischen: [{ titel: 'Vom höchsten Niveau', frage: 'Zu wie vielen tieferen Niveaus kann ein Elektron vom höchsten Niveau springen?', praefix: '', loesung: n - 1, genau: true }],
          ziel: { titel: 'Alle Übergänge', frage: 'Zähle alle möglichen Übergänge von oben nach unten.', praefix: '', loesung: z, genau: true, einheit: 'Linien' },
          tipps: ['Jedes Paar von Niveaus ergibt genau eine Linie.', 'Zähle ' + (n - 1) + ' + ' + (n - 2) + ' + … + 1.'], weg: [(function () { var s = []; for (var k = n - 1; k >= 1; k--) s.push(k); return s.join('+') + '=' + z; })()] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum zeigt das Sonnenspektrum dunkle Linien (Fraunhofer-Linien)?', a: ['Gase in der Sonnenatmosphäre absorbieren Licht genau der Wellenlängen, die zu ihren Niveauabständen passen.', 'Die Sonne sendet bei diesen Wellenlängen zu viel Licht aus.', 'Das Prisma verschluckt einzelne Farben.', 'Die Erdatmosphäre streut diese Farben gleichmäßig.'], t: 'Absorption ist das Gegenstück zur Emission.', e: 'Atome absorbieren nur Photonen mit ΔE = h f. Diese Wellenlängen fehlen dann im kontinuierlichen Spektrum.' },
          { f: 'Warum senden Gase ein Linienspektrum und kein kontinuierliches Spektrum aus?', a: ['Die Atomhülle hat nur bestimmte, diskrete Energieniveaus.', 'Gase sind zu kalt, um alle Farben auszusenden.', 'Die Elektronen bewegen sich auf festen Bahnen mit konstanter Geschwindigkeit.', 'Die Kerne senden nur bestimmte Farben aus.'], t: 'Welche Energien können die Photonen haben?', e: 'Nur Übergänge zwischen festen Niveaus sind möglich, also nur bestimmte Photonenenergien und Wellenlängen.' },
          { f: 'Ein Atom wird mit Licht der Photonenenergie 2,5 eV bestrahlt. Seine Niveaus liegen bei 0 eV, 2,1 eV und 3,0 eV. Was passiert?', a: ['Das Photon wird nicht absorbiert, weil kein Niveauabstand 2,5 eV beträgt.', 'Das Atom nimmt 2,1 eV auf und sendet 0,4 eV aus.', 'Das Atom wird ionisiert.', 'Das Photon wird immer absorbiert.'], t: 'Photonen werden nur als Ganzes absorbiert.', e: 'Ein Photon wird nur absorbiert, wenn seine Energie genau einem Niveauabstand entspricht (hier 2,1 eV, 3,0 eV oder 0,9 eV).' },
          { f: 'Welche Spektrallinie des Wasserstoffs ist am energiereichsten?', a: ['der Übergang von n = 2 nach n = 1', 'der Übergang von n = 3 nach n = 2', 'der Übergang von n = 4 nach n = 3', 'der Übergang von n = 5 nach n = 4'], t: 'Die Niveaus liegen unten weit auseinander, oben eng.', e: 'Von n = 2 nach n = 1 sind es 10,2 eV, die anderen Übergänge sind viel kleiner (1,9 eV, 0,66 eV, 0,31 eV).' },
          { f: 'Was stellt ein Orbital im quantenphysikalischen Atommodell dar?', a: ['den Bereich, in dem das Elektron mit hoher Wahrscheinlichkeit nachgewiesen wird', 'die feste Kreisbahn des Elektrons', 'die Größe des Atomkerns', 'den Weg, den das Photon nimmt'], t: 'Elektronen sind Quantenobjekte: Es gibt keine Bahn.', e: 'Ein Orbital veranschaulicht die Nachweiswahrscheinlichkeit des Elektrons. Eine genaue Bahn wie im Bohrschen Modell gibt es nicht.' },
          { f: 'Warum färbt Natrium eine Flamme gelb und Kupfer grün?', a: ['Jedes Element hat eigene Energieniveaus und sendet deshalb Licht eigener Wellenlängen aus.', 'Die Flamme ist bei Natrium heißer.', 'Die Metalle reflektieren das Licht der Flamme verschieden.', 'Die Farbe hängt nur von der Menge des Stoffes ab.'], t: 'Woran erkennt man ein Element im Spektrum?', e: 'Die Niveauabstände sind für jedes Element typisch. Deshalb kann man Elemente an ihren Spektrallinien erkennen (Spektralanalyse).' }
        ]);
      }
    ]
  });

  /* ================= Q2.2 Franck-Hertz-Versuch ================= */
  A.thema('Q2.2', {
    kurz: 'Im Franck-Hertz-Versuch werden Elektronen mit der Spannung U beschleunigt und stoßen mit Quecksilberatomen. Die Stromstärke steigt mit U, fällt aber alle 4,9 V deutlich ab: Erst wenn ein Elektron die Energie ' + m('4{,}9\\,\\text{eV}') + ' hat, kann es ein Atom anregen (unelastischer Stoß) und verliert genau diese Energie. Der Abstand der Maxima ist also die Anregungsenergie. Die angeregten Atome senden UV-Licht mit ' + m('\\lambda=\\frac{h\\,c}{\\Delta E}\\approx 253\\,\\text{nm}') + ' aus. Der Versuch zeigt: Atome haben diskrete Energieniveaus.',
    beispiel: { aufgabe: 'Die Maxima liegen bei 7,0 V, 11,9 V und 16,8 V. Wie groß ist die Anregungsenergie?', loesung: 'Abstand 4,9 V, also ' + m('\\Delta E=4{,}9\\,\\text{eV}') + '.' },
    arten: [
      function (st) {
        var gas = aus([['Quecksilber', 4.9], ['ein unbekanntes Gas', aus([2.1, 3.4, 5.6, 6.7])]]), U1 = runde(aus([5.5, 6.2, 7.0, 7.4]) + gas[1] - 4.9, 1), d = gas[1];
        var Us = [U1, runde(U1 + d, 1), runde(U1 + 2 * d, 1), runde(U1 + 3 * d, 1)], lam = 1240 / d;
        return rechne(st, { text: 'Bei einem Franck-Hertz-Versuch mit ' + gas[0] + ' liegen die Maxima der Stromstärke bei ' + Us.map(tt).join(' V, ') + ' V. Bestimme die Anregungsenergie und die Wellenlänge des ausgesandten Lichts.',
          zwischen: [{ titel: 'Abstand der Maxima', frage: 'Wie groß ist der Spannungsabstand zweier benachbarter Maxima?', praefix: '\\Delta U=', loesung: d, einheit: 'V' }],
          ziel: [{ titel: 'Anregungsenergie', frage: 'Gib die Anregungsenergie in eV an.', praefix: '\\Delta E=', loesung: d, einheit: 'eV' },
                 { titel: 'Wellenlänge', frage: 'Berechne λ = 1240 eV·nm : ΔE.', praefix: '\\lambda=', loesung: lam, einheit: 'nm' }],
          tipps: ['Ein Elektron, das die Spannung ΔU durchläuft, gewinnt die Energie e·ΔU, in eV also den Zahlenwert von ΔU.', 'λ = 1240 eV·nm : ΔE'],
          weg: ['\\Delta U=' + tz(Us[1]) + '\\,\\text{V}-' + tz(Us[0]) + '\\,\\text{V}=' + tz(d) + '\\,\\text{V}\\Rightarrow\\Delta E=' + tz(d) + '\\,\\text{eV}', '\\lambda=\\dfrac{1240}{' + tz(d) + '}\\,\\text{nm}\\approx ' + fmt(lam) + '\\,\\text{nm}'] });
      },
      function (st) {
        var U = aus([6, 8, 10.5, 12, 14, 16, 18.5]), n = Math.floor(U / 4.9), rest = runde(U - n * 4.9, 2);
        return rechne(st, { text: 'Im Franck-Hertz-Versuch mit Quecksilber (Anregungsenergie 4,9 eV) werden Elektronen mit ' + tt(U) + ' V beschleunigt. Nimm an, dass jedes Elektron so oft wie möglich Atome anregt. Wie viel Energie hat es am Ende noch?',
          zwischen: [{ titel: 'Energie der Elektronen', frage: 'Welche Energie gewinnt ein Elektron insgesamt (in eV)?', praefix: 'E=', loesung: U, einheit: 'eV', genau: true },
                     { titel: 'Anzahl der Stöße', frage: 'Wie oft kann es höchstens ein Atom anregen?', praefix: 'n=', loesung: n, genau: true }],
          ziel: { titel: 'Restenergie', frage: 'Berechne die Energie, die übrig bleibt.', praefix: 'E_\\text{Rest}=', loesung: rest, einheit: 'eV' },
          tipps: ['Wie oft passt 4,9 eV in ' + tt(U) + ' eV ganz hinein?', 'E_Rest = ' + tt(U) + ' eV − n · 4,9 eV'],
          weg: ['n=' + n + '\\;\\left(' + n + '\\cdot 4{,}9=' + tz(runde(n * 4.9, 1)) + '\\right)', 'E_\\text{Rest}=' + tz(U) + '\\,\\text{eV}-' + tz(runde(n * 4.9, 1)) + '\\,\\text{eV}=' + tz(rest) + '\\,\\text{eV}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum sinkt die Stromstärke im Franck-Hertz-Versuch bei etwa 4,9 V plötzlich ab?', a: ['Elektronen regen Quecksilberatome an, verlieren 4,9 eV und erreichen die Anode nicht mehr gegen die Gegenspannung.', 'Die Quecksilberatome werden ionisiert.', 'Die Glühkathode wird kälter.', 'Die Elektronen werden schneller und fliegen an der Anode vorbei.'], t: 'Was passiert bei einem unelastischen Stoß?', e: 'Bei 4,9 eV können die Elektronen ihre Energie abgeben. Danach reicht ihre Energie nicht mehr gegen die kleine Gegenspannung, der Strom sinkt.' },
          { f: 'Was zeigt der Franck-Hertz-Versuch?', a: ['Atome können nur bestimmte Energiebeträge aufnehmen.', 'Elektronen sind Wellen.', 'Licht besteht aus Photonen.', 'Der Atomkern ist positiv geladen.'], t: 'Die Maxima liegen in gleichen Abständen.', e: 'Die Energie wird immer in Portionen von 4,9 eV abgegeben. Das bestätigt diskrete Energieniveaus.' },
          { f: 'Warum leuchtet die Quecksilberröhre beim Franck-Hertz-Versuch nicht sichtbar?', a: ['Das ausgesandte Licht hat 253 nm, liegt also im UV.', 'Die angeregten Atome senden kein Licht aus.', 'Das Licht wird vom Quecksilber vollständig absorbiert.', 'Das Licht ist infrarot.'], t: 'Berechne λ für 4,9 eV.', e: 'λ = 1240 eV·nm : 4,9 eV ≈ 253 nm. Das ist ultraviolettes Licht.' },
          { f: 'Bei einem Franck-Hertz-Versuch mit Neon sieht man leuchtende Schichten. Was passiert, wenn man die Spannung erhöht?', a: ['Es entstehen mehr Leuchtschichten.', 'Die Schichten verschwinden.', 'Die Farbe ändert sich zu Blau.', 'Es bleibt immer genau eine Schicht.'], t: 'Jede Schicht ist ein Ort, an dem Elektronen genug Energie für eine Anregung haben.', e: 'Mit höherer Spannung erreichen die Elektronen die Anregungsenergie mehrmals auf dem Weg, also gibt es mehr Leuchtschichten.' }
        ]);
      }
    ]
  });

  /* ================= Q2.3 Röntgenstrahlung ================= */
  A.thema('Q2.3', {
    kurz: 'In der Röntgenröhre werden Elektronen mit hoher Spannung U beschleunigt und in der Anode abgebremst. Es entsteht ein kontinuierliches Bremsspektrum mit einer kürzesten Wellenlänge (Grenzwellenlänge): Ein Elektron gibt höchstens seine ganze Energie ab, ' + m('e\\,U=\\frac{h\\,c}{\\lambda_\\text{min}}') + ', also ' + m('\\lambda_\\text{min}=\\frac{h\\,c}{e\\,U}') + ' (Duane-Hunt). Dazu kommen scharfe Linien (charakteristische Strahlung, z. B. K_α), wenn ein Elektron eine innere Schale des Anodenmaterials freischlägt und sie wieder aufgefüllt wird.',
    beispiel: { aufgabe: 'Welche Grenzwellenlänge hat eine Röntgenröhre bei 25 kV?', loesung: m('\\lambda_\\text{min}=\\frac{6{,}626\\cdot 10^{-34}\\cdot 3\\cdot 10^8}{1{,}602\\cdot 10^{-19}\\cdot 25\\,000}\\,\\text{m}\\approx 4{,}96\\cdot 10^{-11}\\,\\text{m}=49{,}6\\,\\text{pm}') },
    arten: [
      function (st) {
        var U = aus([20, 25, 30, 35, 40, 50]), E = e * U * 1000, lam = h * c / E;
        return rechne(st, { text: 'Eine Röntgenröhre wird mit der Spannung ' + U + ' kV betrieben. Berechne die Grenzwellenlänge des Bremsspektrums.',
          geg: [['U', U, 'kV'], ['h', h, 'J·s', 4], ['e', e, 'C', 4]],
          formel: { liste: ['\\lambda_\\text{min}=\\dfrac{h\\,c}{e\\,U}', '\\lambda_\\text{min}=\\dfrac{e\\,U}{h\\,c}', '\\lambda_\\text{min}=h\\,c\\,e\\,U'] },
          zwischen: [{ titel: 'Energie der Elektronen', frage: 'Berechne E = e · U in J.', praefix: 'E=', loesung: E, einheit: 'J' }],
          ziel: { titel: 'Grenzwellenlänge', frage: 'Berechne λ_min in m.', praefix: '\\lambda_\\text{min}=', loesung: lam, einheit: 'm' },
          tipps: ['U in Volt: ' + U + ' kV = ' + U + ' 000 V.', 'λ_min = h · c : E'],
          weg: ['E=1{,}602\\cdot 10^{-19}\\cdot ' + U + '\\,000\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}', '\\lambda_\\text{min}=\\dfrac{6{,}626\\cdot 10^{-34}\\cdot 3\\cdot 10^{8}}{' + fmt(E) + '}\\,\\text{m}\\approx ' + fmt(lam) + '\\,\\text{m}'] });
      },
      function (st) {
        var U = aus([20, 25, 30, 40]), hh = aus([6.5, 6.6, 6.7]) * 1e-34, lamPm = runde(hh * c / (e * U * 1000) * 1e12, 1), lam = lamPm * 1e-12, hb = e * U * 1000 * lam / c;
        return rechne(st, { text: 'Mit einer Röntgenröhre bei U = ' + U + ' kV misst man die Grenzwellenlänge λ_min = ' + tt(lamPm) + ' pm. Bestimme daraus das plancksche Wirkungsquantum h.',
          geg: [['U', U, 'kV'], ['\\lambda_\\text{min}', lamPm, 'pm'], ['e', e, 'C', 4]],
          formel: { titel: 'Umstellen', frage: 'Welche Formel erhält man für h?', liste: ['h=\\dfrac{e\\,U\\,\\lambda_\\text{min}}{c}', 'h=\\dfrac{e\\,U}{c\\,\\lambda_\\text{min}}', 'h=\\dfrac{c}{e\\,U\\,\\lambda_\\text{min}}'] },
          zwischen: [{ titel: 'Wellenlänge in m', frage: 'Rechne λ_min in m um.', praefix: '\\lambda_\\text{min}=', loesung: lam, einheit: 'm' }],
          ziel: { titel: 'Wirkungsquantum', frage: 'Berechne h.', praefix: 'h=', loesung: hb, einheit: 'J·s' },
          tipps: ['1 pm = 10⁻¹² m', 'e U = h c : λ_min nach h umstellen.'],
          weg: ['\\lambda_\\text{min}=' + fmt(lam) + '\\,\\text{m}', 'h=\\dfrac{1{,}602\\cdot 10^{-19}\\cdot ' + U + '\\,000\\cdot ' + fmt(lam) + '}{3\\cdot 10^{8}}\\,\\text{J}\\,\\text{s}\\approx ' + fmt(hb) + '\\,\\text{J}\\,\\text{s}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wie entsteht die charakteristische Röntgenstrahlung (scharfe Linien)?', a: ['Ein Elektron schlägt ein Elektron aus einer inneren Schale; ein Elektron einer äußeren Schale springt nach und sendet ein Photon aus.', 'Elektronen werden im Feld des Kerns abgebremst.', 'Die Anode glüht und sendet Wärmestrahlung aus.', 'Atomkerne zerfallen in der Anode.'], t: 'Linien bedeuten feste Energieabstände.', e: 'Die Linien entstehen durch Übergänge zwischen inneren Schalen. Ihre Energien hängen vom Anodenmaterial ab.' },
          { f: 'Wie ändert sich die Grenzwellenlänge, wenn man die Röhrenspannung verdoppelt?', a: ['Sie halbiert sich.', 'Sie verdoppelt sich.', 'Sie bleibt gleich.', 'Sie vervierfacht sich.'], t: 'λ_min = h c : (e U)', e: 'λ_min ist umgekehrt proportional zu U. Doppelte Spannung bedeutet halbe Grenzwellenlänge.' },
          { f: 'Wie ändert sich die Lage der K_α-Linie, wenn man die Röhrenspannung erhöht (über der Anregungsgrenze)?', a: ['Gar nicht, sie hängt nur vom Anodenmaterial ab.', 'Sie wird zu kürzeren Wellenlängen verschoben.', 'Sie wird zu längeren Wellenlängen verschoben.', 'Sie verschwindet.'], t: 'Woher kommt die Energie dieser Linie?', e: 'Die Linie entspricht einem festen Niveauabstand im Anodenatom. Nur die Intensität ändert sich, nicht die Wellenlänge.' },
          { f: 'Warum gibt es im Bremsspektrum eine kürzeste Wellenlänge?', a: ['Ein Elektron kann höchstens seine gesamte Energie e U an ein Photon abgeben.', 'Kürzere Wellenlängen werden von der Glaswand absorbiert.', 'Die Anode kann keine kürzeren Wellen reflektieren.', 'Röntgenstrahlung hat immer die gleiche Wellenlänge.'], t: 'Kurze Wellenlänge bedeutet große Photonenenergie.', e: 'Die größte Photonenenergie ist e U. Daraus folgt die kleinste Wellenlänge λ_min = h c : (e U).' }
        ]);
      }
    ]
  });

  /* ================= Q2.4 Elektromagnetisches Spektrum ================= */
  var BEREICHE = [['Radiowellen', 1e-30, 1.24e-6], ['Mikrowellen', 1.24e-6, 1.24e-3], ['Infrarot', 1.24e-3, 1.65], ['sichtbares Licht', 1.65, 3.26], ['Ultraviolett', 3.26, 124], ['Röntgen- oder Gammastrahlung', 124, 1e30]];
  A.thema('Q2.4', {
    kurz: 'Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, UV, Röntgen- und Gammastrahlung sind alles elektromagnetische Wellen. Sie breiten sich im Vakuum mit ' + m('c=3\\cdot 10^8' + '\\,\\tfrac{\\text{m}}{\\text{s}}') + ' aus, es gilt ' + m('c=\\lambda\\,f') + '. Je kleiner die Wellenlänge, desto größer Frequenz und Photonenenergie ' + m('E=h\\,f') + '. Sichtbares Licht: etwa 380 nm (violett) bis 750 nm (rot), Photonenenergien etwa 1,7 eV bis 3,3 eV. Ab etwa 5 eV ist Strahlung ionisierend (UV-C, Röntgen, Gamma).',
    beispiel: { aufgabe: 'Ein WLAN-Router sendet mit 2,4 GHz. Wie groß ist die Wellenlänge?', loesung: m('\\lambda=\\frac{3\\cdot 10^8}{2{,}4\\cdot 10^9}\\,\\text{m}=0{,}125\\,\\text{m}=12{,}5\\,\\text{cm}') },
    arten: [
      function (st) {
        var x = aus([['ein UKW-Radiosender', 100, 'MHz', 1e6], ['ein Mikrowellenherd', 2.45, 'GHz', 1e9], ['ein Mobilfunknetz', 1.8, 'GHz', 1e9], ['ein Langwellensender', 153, 'kHz', 1e3], ['ein 5G-Sender', 3.6, 'GHz', 1e9]]), f = x[1] * x[3], lam = c / f;
        return rechne(st, { text: x[0][0].toUpperCase() + x[0].slice(1) + ' arbeitet mit der Frequenz ' + tt(x[1]) + ' ' + x[2] + '. Berechne die Wellenlänge.',
          formel: { liste: ['\\lambda=\\dfrac{c}{f}', '\\lambda=c\\cdot f', '\\lambda=\\dfrac{f}{c}'] },
          zwischen: [{ titel: 'Frequenz in Hz', frage: 'Rechne die Frequenz in Hz um.', praefix: 'f=', loesung: f, einheit: 'Hz', genau: true }],
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ in m.', praefix: '\\lambda=', loesung: lam, einheit: 'm' },
          tipps: ['k = 10³, M = 10⁶, G = 10⁹', 'λ = c : f mit c = 3 · 10⁸ m/s'], weg: ['f=' + fmt(f) + '\\,\\text{Hz}', '\\lambda=\\dfrac{3\\cdot 10^{8}}{' + fmt(f) + '}\\,\\text{m}\\approx ' + fmt(lam) + '\\,\\text{m}'] });
      },
      function (st) {
        var lamNm = aus([0.05, 0.1, 10, 50, 120, 250, 320, 450, 520, 650, 900, 3000, 10000, 1e6]), E = h * c / (lamNm * 1e-9) / e, idx = 0;
        BEREICHE.forEach(function (b, i) { if (E >= b[1] && E < b[2]) idx = i; });
        var w = wahlZiel(textWahl(BEREICHE.map(function (b) { return b[0]; }), idx), 'Bereich zuordnen', 'Zu welchem Bereich gehört die Strahlung?');
        return rechne(st, { text: 'Elektromagnetische Strahlung hat die Wellenlänge ' + tt(lamNm) + ' nm. Berechne die Photonenenergie und ordne die Strahlung einem Bereich des Spektrums zu.',
          gegeben: 'h\\,c\\approx 1240\\,\\text{eV}\\cdot\\text{nm}',
          zwischen: [{ titel: 'Photonenenergie', frage: 'Berechne E = 1240 eV·nm : λ in eV.', praefix: 'E=', loesung: E, einheit: 'eV' }],
          ziel: w,
          tipps: ['Sichtbares Licht: 380 nm bis 750 nm, also etwa 1,65 eV bis 3,26 eV.', 'Kürzer als sichtbar: UV, dann Röntgen und Gamma. Länger: Infrarot, Mikrowellen, Radiowellen.'],
          weg: ['E=\\dfrac{1240}{' + fmt(lamNm) + '}\\,\\text{eV}\\approx ' + fmt(E) + '\\,\\text{eV}', { text: 'Bereich: ' + BEREICHE[idx][0] }] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Reihenfolge ist nach steigender Photonenenergie geordnet?', a: ['Radio, Mikrowellen, Infrarot, sichtbar, UV, Röntgen', 'Röntgen, UV, sichtbar, Infrarot, Mikrowellen, Radio', 'Infrarot, Radio, sichtbar, UV, Mikrowellen, Röntgen', 'sichtbar, Radio, UV, Infrarot, Röntgen, Mikrowellen'], t: 'Große Energie bedeutet kleine Wellenlänge.', e: 'Radiowellen haben die größte Wellenlänge und die kleinste Energie, Röntgen- und Gammastrahlung die größte Energie.' },
          { f: 'Was haben Radiowellen und Röntgenstrahlung gemeinsam?', a: ['Beide breiten sich im Vakuum mit Lichtgeschwindigkeit aus.', 'Beide sind ionisierend.', 'Beide haben die gleiche Frequenz.', 'Beide brauchen ein Medium zur Ausbreitung.'], t: 'Beides sind elektromagnetische Wellen.', e: 'Alle elektromagnetischen Wellen breiten sich im Vakuum mit c = 3 · 10⁸ m/s aus. Sie unterscheiden sich in λ und f.' },
          { f: 'Warum ist UV-Strahlung für die Haut gefährlicher als Infrarot?', a: ['UV-Photonen haben genug Energie, um Moleküle zu verändern.', 'UV-Strahlung ist heißer.', 'UV-Strahlung ist eine Teilchenstrahlung.', 'Infrarot wird vollständig reflektiert.'], t: 'Vergleiche die Photonenenergien.', e: 'UV-Photonen haben mehr als 3 eV und können chemische Bindungen (z. B. in der DNA) aufbrechen. Infrarot-Photonen nicht.' },
          { f: 'Welche Strahlung hat eine Wellenlänge von etwa 1 cm?', a: ['Mikrowellen', 'sichtbares Licht', 'Röntgenstrahlung', 'Ultraviolett'], t: 'Licht hat Wellenlängen von einigen hundert Nanometern.', e: 'Wellenlängen im Zentimeterbereich gehören zu den Mikrowellen (Radar, Mikrowellenherd, Mobilfunk).' }
        ]);
      }
    ]
  });

  /* ================= Q2.5 Ionisierende Strahlung und ihr Nachweis ================= */
  A.thema('Q2.5', {
    kurz: 'α-Strahlung (Heliumkerne) ionisiert stark, wird aber schon von Papier oder wenigen cm Luft gestoppt. β-Strahlung (Elektronen) dringt einige mm in Aluminium ein. γ-Strahlung (Photonen) wird nur geschwächt, z. B. durch Blei; nach jeder Halbwertsdicke ' + m('d_{1/2}') + ' halbiert sich die Intensität. Nachweis mit dem Geiger-Müller-Zählrohr: Jedes ionisierende Teilchen löst eine Gasentladung aus, gezählt wird die Zählrate (Impulse pro Zeit). Von jeder Messung muss die Nullrate (natürliche Strahlung) abgezogen werden.',
    beispiel: { aufgabe: 'Ein Zählrohr misst 620 Impulse in 2 min, die Nullrate ist 25 Impulse pro Minute. Wie groß ist die Zählrate des Präparats?', loesung: m('310\\,\\tfrac{1}{\\text{min}}-25\\,\\tfrac{1}{\\text{min}}=285\\,\\tfrac{1}{\\text{min}}') },
    arten: [
      function (st) {
        var t = aus([1, 2, 5, 10]), Z0 = ganz(15, 30), Zp = ganz(4, 40) * 10, N = (Zp + Z0) * t;
        return rechne(st, { text: 'Ein Geiger-Müller-Zählrohr zählt vor einem Präparat ' + N + ' Impulse in ' + t + ' min. Ohne Präparat beträgt die Nullrate ' + Z0 + ' Impulse pro Minute. Wie groß ist die Zählrate, die vom Präparat stammt?',
          zwischen: [{ titel: 'Gemessene Zählrate', frage: 'Berechne die gemessene Zählrate in Impulsen pro Minute.', praefix: 'Z=', loesung: Zp + Z0, einheit: '1/min', genau: true }],
          ziel: { titel: 'Zählrate des Präparats', frage: 'Ziehe die Nullrate ab.', praefix: 'Z_\\text{P}=', loesung: Zp, einheit: '1/min', genau: true },
          tipps: ['Zählrate = Impulse : Zeit', 'Die Nullrate kommt aus der Umgebung und muss abgezogen werden.'], weg: ['Z=' + N + ':' + t + '\\,\\tfrac{1}{\\text{min}}=' + (Zp + Z0) + '\\,\\tfrac{1}{\\text{min}}', 'Z_\\text{P}=' + (Zp + Z0) + '-' + Z0 + '=' + Zp + '\\,\\tfrac{1}{\\text{min}}'] });
      },
      function (st) {
        var x = aus([['Blei', 1.2], ['Blei', 1.0], ['Beton', 6], ['Eisen', 2.5], ['Wasser', 18]]), n = ganz(1, 4), d = runde(n * x[1], 1), Z0 = aus([800, 1200, 1600, 2400, 3200]), Z = Z0 / Math.pow(2, n);
        return rechne(st, { text: 'Die Halbwertsdicke von ' + x[0] + ' beträgt für eine γ-Strahlung ' + tt(x[1]) + ' cm. Ohne Abschirmung misst man ' + Z0 + ' Impulse pro Minute (Nullrate schon abgezogen). Welche Zählrate erwartest du hinter ' + tt(d) + ' cm ' + x[0] + '?',
          zwischen: [{ titel: 'Anzahl der Halbwertsdicken', frage: 'Wie viele Halbwertsdicken sind das?', praefix: 'n=', loesung: n, genau: true }],
          ziel: { titel: 'Zählrate', frage: 'Berechne die Zählrate hinter der Abschirmung.', praefix: 'Z=', loesung: Z, einheit: '1/min', genau: true },
          tipps: ['n = d : d½', 'Nach jeder Halbwertsdicke halbiert sich die Zählrate.'], weg: ['n=' + tz(d) + ':' + tz(x[1]) + '=' + n, 'Z=' + Z0 + '\\cdot\\left(\\tfrac12\\right)^{' + n + '}\\,\\tfrac{1}{\\text{min}}=' + tz(Z) + '\\,\\tfrac{1}{\\text{min}}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Präparat wird mit Papier abgedeckt, die Zählrate sinkt kaum. Mit 5 mm Aluminium sinkt sie fast auf die Nullrate. Welche Strahlung sendet es aus?', a: ['β-Strahlung', 'α-Strahlung', 'γ-Strahlung', 'Neutronenstrahlung'], t: 'Papier stoppt α, Aluminium stoppt β.', e: 'Papier hält die Strahlung nicht auf (kein α), einige mm Aluminium schon (kein γ). Es ist β-Strahlung.' },
          { f: 'Warum ist α-Strahlung außerhalb des Körpers wenig gefährlich, eingeatmet aber sehr gefährlich?', a: ['Sie hat eine sehr kurze Reichweite, ionisiert aber auf dieser Strecke sehr stark.', 'Sie wird im Körper zu γ-Strahlung.', 'Sie ist außerhalb des Körpers nicht radioaktiv.', 'Die Haut reflektiert α-Teilchen.'], t: 'Denke an Reichweite und Ionisierungsvermögen.', e: 'Die Hornhaut stoppt α-Teilchen. Im Körper geben sie ihre ganze Energie auf kleinem Raum ab und schädigen Zellen stark.' },
          { f: 'Wie funktioniert ein Geiger-Müller-Zählrohr?', a: ['Strahlung ionisiert das Gas im Rohr; durch die hohe Spannung entsteht eine Entladungslawine, die als Impuls gezählt wird.', 'Strahlung erwärmt einen Draht, dessen Widerstand gemessen wird.', 'Strahlung lässt einen Leuchtstoff aufleuchten, den man zählt.', 'Strahlung lädt das Rohr dauerhaft auf.'], t: 'Ionisierende Strahlung erzeugt Ionen und Elektronen.', e: 'Ein einzelnes Ion-Elektron-Paar wird durch die Spannung zu einer Lawine verstärkt. Jede Lawine ist ein Impuls (Knacken).' },
          { f: 'Warum misst man vor einem Versuch zuerst die Nullrate?', a: ['Weil es überall natürliche Strahlung gibt, die mitgezählt wird.', 'Weil das Zählrohr erst warmlaufen muss.', 'Weil die Nullrate die Halbwertszeit angibt.', 'Weil man das Präparat sonst nicht findet.'], t: 'Auch ohne Präparat knackt das Zählrohr.', e: 'Kosmische Strahlung und natürliche Radioaktivität (z. B. Radon) werden immer mitgezählt. Diese Nullrate zieht man ab.' },
          { f: 'Welche dieser Strahlungen ist keine ionisierende Strahlung?', a: ['sichtbares Licht', 'Röntgenstrahlung', 'Schwerionenstrahlung', 'γ-Strahlung'], t: 'Ionisierend heißt: genug Energie, um Elektronen aus Atomen zu lösen.', e: 'α-, β-, γ-Strahlung, Röntgenstrahlung und Schwerionenstrahlung sind ionisierend. Die Photonen des sichtbaren Lichts haben dafür zu wenig Energie (nur etwa 2 bis 3 eV).' }
        ]);
      }
    ]
  });

  /* ================= Q2.6 Dosis und Strahlenschutz ================= */
  A.thema('Q2.6', {
    kurz: 'Die Energiedosis ist die aufgenommene Strahlungsenergie pro Masse: ' + m('D=\\frac{E}{m}') + ', Einheit Gray (1 Gy = 1 J/kg). Weil Strahlungsarten unterschiedlich schädlich sind, rechnet man mit der Äquivalentdosis ' + m('H=w_R\\cdot D') + ' (Einheit Sievert, Sv) mit dem Strahlungswichtungsfaktor ' + m('w_R') + ': 1 für β und γ, 20 für α. Die natürliche Strahlenbelastung in Deutschland beträgt etwa 2,1 mSv pro Jahr, eine CT-Untersuchung des Bauchs etwa 8 mSv. Strahlenschutz: Abstand, Abschirmung, kurze Aufenthaltsdauer, Aufnahme in den Körper vermeiden.',
    beispiel: { aufgabe: 'Ein Gewebe von 2 kg nimmt durch γ-Strahlung 6 mJ auf. Wie groß ist die Äquivalentdosis?', loesung: m('D=\\frac{0{,}006\\,\\text{J}}{2\\,\\text{kg}}=3\\,\\text{mGy}') + ', ' + m('H=1\\cdot 3\\,\\text{mGy}=3\\,\\text{mSv}') },
    arten: [
      function (st) {
        var x = aus([['γ-Strahlung', 1], ['β-Strahlung', 1], ['α-Strahlung', 20]]), mk = aus([0.5, 1, 2, 4, 5]), EmJ = aus([0.2, 0.5, 1, 2, 4, 6]), D = EmJ / mk, Hm = x[1] * D;
        return rechne(st, { text: 'Ein Körperteil mit der Masse ' + tt(mk) + ' kg nimmt durch ' + x[0] + ' die Energie ' + tt(EmJ) + ' mJ auf. Berechne die Energiedosis und die Äquivalentdosis.',
          geg: [['m', mk, 'kg'], ['E', EmJ, 'mJ'], ['w_R', x[1], '']],
          formel: { liste: ['D=\\dfrac{E}{m}', 'D=E\\cdot m', 'D=\\dfrac{m}{E}'] },
          zwischen: [{ titel: 'Energiedosis', frage: 'Berechne D in mGy (mJ durch kg ergibt mGy).', praefix: 'D=', loesung: D, einheit: 'mGy' }],
          ziel: { titel: 'Äquivalentdosis', frage: 'Berechne H = w_R · D in mSv.', praefix: 'H=', loesung: Hm, einheit: 'mSv' },
          tipps: ['1 mJ/kg = 1 mGy', 'Für ' + x[0] + ' ist w_R = ' + x[1] + '.'], weg: ['D=\\dfrac{' + tz(EmJ) + '\\,\\text{mJ}}{' + tz(mk) + '\\,\\text{kg}}=' + fmt(D) + '\\,\\text{mGy}', 'H=' + x[1] + '\\cdot ' + fmt(D) + '\\,\\text{mSv}=' + fmt(Hm) + '\\,\\text{mSv}'] });
      },
      function (st) {
        var x = aus([['eine CT-Untersuchung des Bauchs', 8], ['eine CT-Untersuchung des Kopfes', 2], ['ein Langstreckenflug hin und zurück', 0.1], ['eine Röntgenaufnahme der Lunge', 0.02], ['eine PET-CT-Untersuchung', 15]]), nat = 2.1, j = x[1] / nat;
        return rechne(st, { text: 'Für ' + x[0] + ' rechnet man mit einer effektiven Dosis von etwa ' + tt(x[1]) + ' mSv. Die natürliche Strahlenbelastung beträgt etwa 2,1 mSv pro Jahr. Welcher Zeit natürlicher Strahlung entspricht das?',
          zwischen: [{ titel: 'Verhältnis', frage: 'Wie viele Jahre natürlicher Strahlung sind das?', praefix: 't=', loesung: j, einheit: 'Jahre' }],
          ziel: { titel: 'In Tagen', frage: 'Rechne in Tage um (1 Jahr = 365 Tage).', praefix: 't=', loesung: j * 365, einheit: 'Tage' },
          tipps: ['t = ' + tt(x[1]) + ' mSv : 2,1 mSv pro Jahr', 'Mal 365 ergibt Tage.'], weg: ['t=\\dfrac{' + tz(x[1]) + '}{2{,}1}\\,\\text{a}\\approx ' + fmt(j) + '\\,\\text{a}', 't\\approx ' + fmt(j * 365) + '\\,\\text{Tage}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum ist bei gleicher Energiedosis α-Strahlung gefährlicher als γ-Strahlung?', a: ['α-Teilchen ionisieren auf kurzer Strecke sehr dicht und schädigen Zellen stärker; darum ist w_R = 20.', 'α-Strahlung hat mehr Energie pro kg.', 'γ-Strahlung wird im Körper gar nicht absorbiert.', 'α-Strahlung ist eine elektromagnetische Welle.'], t: 'Was berücksichtigt der Strahlungswichtungsfaktor?', e: 'Die Äquivalentdosis berücksichtigt die biologische Wirkung. α-Strahlung ist bei gleicher Energiedosis etwa 20-mal schädlicher.' },
          { f: 'Welche Maßnahme senkt die Dosis bei einer punktförmigen γ-Quelle am stärksten?', a: ['Den Abstand verdoppeln (die Dosis sinkt auf ein Viertel).', 'Eine Sonnenbrille aufsetzen.', 'Ein Blatt Papier vor die Quelle halten.', 'Die Quelle kühlen.'], t: 'Abstandsgesetz: Die Intensität nimmt mit 1/r² ab.', e: 'Die Strahlung verteilt sich auf eine immer größere Kugeloberfläche. Doppelter Abstand bedeutet ein Viertel der Dosis.' },
          { f: 'Was ist ein Beispiel für den Nutzen ionisierender Strahlung in der Medizin?', a: ['Strahlentherapie zerstört gezielt Tumorzellen.', 'Ultraschall macht ungeborene Kinder sichtbar.', 'MRT nutzt Röntgenstrahlung.', 'Infrarotlampen töten Bakterien im Blut.'], t: 'Ionisierende Strahlung schädigt Zellen; das kann man gezielt nutzen.', e: 'In der Strahlentherapie wird die hohe Dosis auf den Tumor konzentriert. Ultraschall und MRT sind nicht ionisierend.' },
          { f: 'Welche Einheit hat die Äquivalentdosis?', a: ['Sievert (Sv)', 'Gray (Gy)', 'Becquerel (Bq)', 'Elektronvolt (eV)'], t: 'Gray ist die Einheit der Energiedosis.', e: 'Energiedosis in Gray, Äquivalentdosis (biologisch gewichtet) in Sievert, Aktivität in Becquerel.' }
        ]);
      }
    ]
  });

  /* ================= Q2.7 Kernaufbau, Nuklidkarte und Zerfälle ================= */
  var ALPHA = [['U', 238, 92, 'Th'], ['Ra', 226, 88, 'Rn'], ['Po', 210, 84, 'Pb'], ['Am', 241, 95, 'Np'], ['Rn', 222, 86, 'Po'], ['Pu', 239, 94, 'U'], ['Th', 232, 90, 'Ra']];
  var BMINUS = [['C', 14, 6, 'N'], ['Sr', 90, 38, 'Y'], ['Cs', 137, 55, 'Ba'], ['Co', 60, 27, 'Ni'], ['I', 131, 53, 'Xe'], ['K', 40, 19, 'Ca'], ['H', 3, 1, 'He']];
  var BPLUS = [['F', 18, 9, 'O'], ['Na', 22, 11, 'Ne'], ['C', 11, 6, 'B'], ['O', 15, 8, 'N']];
  function nuk(sym, a, z) { return '{}^{' + a + '}_{' + z + '}\\text{' + sym + '}'; }
  A.thema('Q2.7', {
    kurz: 'Ein Kern besteht aus Z Protonen und N Neutronen (Nukleonen), Massenzahl ' + m('A=Z+N') + '. Protonen bestehen aus den Quarks uud, Neutronen aus udd. Die starke Wechselwirkung hält die Nukleonen zusammen. In der Nuklidkarte steht jedes Nuklid in einem Kästchen (N nach rechts, Z nach oben). α-Zerfall: ' + m('A\\to A-4,\\;Z\\to Z-2') + '. β⁻-Zerfall: ein Neutron wird zum Proton (d → u, schwache Wechselwirkung), dabei entstehen ein Elektron und ein Antineutrino: ' + m('Z\\to Z+1') + '. β⁺-Zerfall: ein Proton wird zum Neutron (Positron und Neutrino): ' + m('Z\\to Z-1') + '. Bei γ-Strahlung ändern sich A und Z nicht.',
    beispiel: { aufgabe: 'Was entsteht beim α-Zerfall von Uran-238?', loesung: m('{}^{238}_{92}\\text{U}\\to{}^{234}_{90}\\text{Th}+{}^{4}_{2}\\text{He}') },
    arten: [
      function (st) {
        var x = aus(ALPHA), A2 = x[1] - 4, Z2 = x[2] - 2;
        return rechne(st, { text: 'Der Kern ' + x[0] + '-' + x[1] + ' (Z = ' + x[2] + ') ist ein α-Strahler. Bestimme Massenzahl und Ordnungszahl des Tochterkerns.',
          gegeben: nuk(x[0], x[1], x[2]) + '\\to{}^{A}_{Z}\\text{' + x[3] + '}+{}^{4}_{2}\\text{He}',
          zwischen: [{ titel: 'Was wird abgegeben?', frage: 'Welche Massenzahl hat ein α-Teilchen?', praefix: 'A_\\alpha=', loesung: 4, genau: true }],
          ziel: [{ titel: 'Massenzahl', frage: 'Massenzahl des Tochterkerns', praefix: 'A=', loesung: A2, genau: true }, { titel: 'Ordnungszahl', frage: 'Ordnungszahl des Tochterkerns', praefix: 'Z=', loesung: Z2, genau: true }],
          tipps: ['Ein α-Teilchen ist ein Heliumkern mit 2 Protonen und 2 Neutronen.', 'Oben und unten muss die Summe links und rechts gleich sein.'], weg: [nuk(x[0], x[1], x[2]) + '\\to' + nuk(x[3], A2, Z2) + '+{}^{4}_{2}\\text{He}'] });
      },
      function (st) {
        var minus = muenze(), x = minus ? aus(BMINUS) : aus(BPLUS), Z2 = x[2] + (minus ? 1 : -1), art = minus ? 'β⁻' : 'β⁺';
        return rechne(st, { text: 'Der Kern ' + x[0] + '-' + x[1] + ' (Z = ' + x[2] + ') ist ein ' + art + '-Strahler. Bestimme Massenzahl und Ordnungszahl des Tochterkerns.',
          gegeben: nuk(x[0], x[1], x[2]) + '\\to{}^{A}_{Z}\\text{' + x[3] + '}+' + (minus ? '{}^{\\;\\,0}_{-1}e+\\bar\\nu_e' : '{}^{0}_{+1}e+\\nu_e'),
          zwischen: [{ wahl: textWahl(['Ein Neutron wird zum Proton.', 'Ein Proton wird zum Neutron.', 'Der Kern gibt zwei Protonen und zwei Neutronen ab.'], minus ? 0 : 1), titel: 'Was passiert im Kern?', frage: 'Was geschieht bei einem ' + art + '-Zerfall?' }],
          ziel: [{ titel: 'Massenzahl', frage: 'Massenzahl des Tochterkerns', praefix: 'A=', loesung: x[1], genau: true }, { titel: 'Ordnungszahl', frage: 'Ordnungszahl des Tochterkerns', praefix: 'Z=', loesung: Z2, genau: true }],
          tipps: ['Die Zahl der Nukleonen bleibt gleich, also auch A.', minus ? 'Ein Proton mehr: Z steigt um 1.' : 'Ein Proton weniger: Z sinkt um 1.'], weg: [nuk(x[0], x[1], x[2]) + '\\to' + nuk(x[3], x[1], Z2) + '+' + (minus ? 'e^-+\\bar\\nu_e' : 'e^++\\nu_e')] });
      },
      function (st) {
        var x = aus([['He', 4, 2], ['Li', 7, 3], ['C', 12, 6], ['C', 14, 6], ['O', 16, 8], ['N', 14, 7], ['Be', 9, 4], ['B', 11, 5]]), N = x[1] - x[2], up = 2 * x[2] + N, down = x[2] + 2 * N;
        return rechne(st, { text: 'Aus wie vielen Up- und Down-Quarks besteht der Kern ' + x[0] + '-' + x[1] + ' (Z = ' + x[2] + ')?',
          gegeben: nuk(x[0], x[1], x[2]) + ',\\quad p=uud,\\quad n=udd',
          zwischen: [{ titel: 'Neutronen', frage: 'Wie viele Neutronen hat der Kern?', praefix: 'N=', loesung: N, genau: true }],
          ziel: [{ titel: 'Up-Quarks', frage: 'Anzahl der Up-Quarks', praefix: 'u:\\;', loesung: up, genau: true }, { titel: 'Down-Quarks', frage: 'Anzahl der Down-Quarks', praefix: 'd:\\;', loesung: down, genau: true }],
          tipps: ['N = A − Z', 'Jedes Proton hat 2 u und 1 d, jedes Neutron 1 u und 2 d.'], weg: ['N=' + x[1] + '-' + x[2] + '=' + N, 'u=2\\cdot ' + x[2] + '+' + N + '=' + up + ',\\quad d=' + x[2] + '+2\\cdot ' + N + '=' + down] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Was hält die Protonen im Kern trotz ihrer elektrischen Abstoßung zusammen?', a: ['die starke Wechselwirkung', 'die Gravitation', 'die schwache Wechselwirkung', 'die Elektronen der Hülle'], t: 'Die Kraft muss sehr stark, aber nur auf kurze Abstände wirksam sein.', e: 'Die starke Wechselwirkung wirkt zwischen den Quarks und damit zwischen Nukleonen. Sie ist viel stärker als die elektrische Abstoßung, reicht aber nur etwa 10⁻¹⁵ m weit.' },
          { f: 'Wie verschiebt sich ein Nuklid in der Nuklidkarte beim β⁻-Zerfall?', a: ['ein Kästchen nach links oben (Z + 1, N − 1)', 'zwei Kästchen nach links und zwei nach unten', 'ein Kästchen nach rechts unten (Z − 1, N + 1)', 'gar nicht'], t: 'Ein Neutron wird zum Proton.', e: 'Z steigt um 1 (nach oben), N sinkt um 1 (nach links). Darum liegt das Tochternuklid schräg links oben.' },
          { f: 'Warum postulierte Pauli beim β-Zerfall ein weiteres Teilchen (Neutrino)?', a: ['Die Elektronen haben ein kontinuierliches Energiespektrum; ohne ein weiteres Teilchen wäre der Energiesatz verletzt.', 'Die Massenzahl stimmte sonst nicht.', 'Die Ladung stimmte sonst nicht.', 'Man hatte Neutrinos schon gemessen.'], t: 'Ohne drittes Teilchen hätten alle Elektronen dieselbe Energie.', e: 'Die Elektronen kommen mit verschiedenen Energien heraus. Die fehlende Energie trägt das kaum nachweisbare (Anti-)Neutrino.' },
          { f: 'Welche Wechselwirkung ist für den β-Zerfall verantwortlich?', a: ['die schwache Wechselwirkung', 'die starke Wechselwirkung', 'die elektromagnetische Wechselwirkung', 'die Gravitation'], t: 'Dabei wandelt sich ein Quark in ein anderes um.', e: 'Beim β⁻-Zerfall wird ein d-Quark zu einem u-Quark. Solche Umwandlungen bewirkt nur die schwache Wechselwirkung.' }
        ]);
      }
    ]
  });

  /* ================= Q2.8 Zerfallsgesetz und Halbwertszeit ================= */
  var NUK = [['Iod-131', 8.02, 'd', 86400], ['Radon-222', 3.82, 'd', 86400], ['Cobalt-60', 5.27, 'a', 3.156e7], ['Caesium-137', 30.2, 'a', 3.156e7], ['Technetium-99m', 6.01, 'h', 3600], ['Fluor-18', 110, 'min', 60]];
  var EINH = { d: 'Tage', a: 'Jahre', h: 'h', min: 'min' };
  A.thema('Q2.8', {
    kurz: 'Zerfallsgesetz: ' + m('N(t)=N_0\\cdot e^{-\\lambda t}') + ' mit der Zerfallskonstante ' + m('\\lambda=\\frac{\\ln 2}{T_{1/2}}') + '. Für die Aktivität gilt ' + m('A=\\lambda\\cdot N') + ' und ebenso ' + m('A(t)=A_0\\cdot e^{-\\lambda t}') + '. Umstellen nach der Zeit: ' + m('t=\\frac{1}{\\lambda}\\ln\\frac{N_0}{N}') + '. Altersbestimmung mit C-14 (' + m('T_{1/2}=5730') + ' Jahre): Aus dem noch vorhandenen Anteil berechnet man die Zeit seit dem Tod des Lebewesens.',
    beispiel: { aufgabe: 'Ein Holzfund enthält noch 60 % des ursprünglichen C-14. Wie alt ist er?', loesung: m('\\lambda=\\frac{\\ln 2}{5730\\,\\text{a}}\\approx 1{,}21\\cdot 10^{-4}\\,\\tfrac1{\\text{a}}') + ', ' + m('t=\\frac{\\ln(1/0{,}6)}{\\lambda}\\approx 4220\\,\\text{a}') },
    arten: [
      function (st) {
        var x = aus(NUK), N0 = aus([1e6, 5e6, 2e8, 1e10]), t = runde(x[1] * aus([0.3, 0.7, 1.5, 2.4, 3.3]), 1), lam = LN2 / x[1], N = N0 * Math.exp(-lam * t);
        return rechne(st, { text: 'Eine Probe enthält ' + tt(N0) + ' Kerne ' + x[0] + ' (Halbwertszeit ' + tt(x[1]) + ' ' + EINH[x[2]] + '). Wie viele Kerne sind nach ' + tt(t) + ' ' + EINH[x[2]] + ' noch nicht zerfallen?',
          formel: { liste: ['N(t)=N_0\\cdot e^{-\\lambda t}', 'N(t)=N_0\\cdot e^{\\lambda t}', 'N(t)=N_0-\\lambda t'] },
          zwischen: [{ titel: 'Zerfallskonstante', frage: 'Berechne λ = ln 2 : T in 1/' + x[2] + '.', praefix: '\\lambda=', loesung: lam, einheit: '1/' + x[2] }],
          ziel: { titel: 'Restliche Kerne', frage: 'Berechne N(t).', praefix: 'N=', loesung: N },
          tipps: ['Zeit und Halbwertszeit in derselben Einheit lassen.', 'N = N₀ · e^(−λt)'], weg: ['\\lambda=\\dfrac{\\ln 2}{' + tz(x[1]) + '}\\approx ' + fmt(lam) + '\\,\\tfrac{1}{\\text{' + x[2] + '}}', 'N=' + fmt(N0) + '\\cdot e^{-' + fmt(lam) + '\\cdot ' + tz(t) + '}\\approx ' + fmt(N)] });
      },
      function (st) {
        var p = aus([10, 20, 25, 35, 45, 60, 70, 80, 90]), T = 5730, lam = LN2 / T, t = Math.log(100 / p) / lam;
        return rechne(st, { text: 'In einem Knochenfund ist nur noch ' + p + ' % des ursprünglichen C-14-Gehalts vorhanden (Halbwertszeit 5730 Jahre). Wie alt ist der Fund?',
          formel: { titel: 'Umstellen', frage: 'Welche Formel erhält man für t?', liste: ['t=\\dfrac{1}{\\lambda}\\ln\\dfrac{N_0}{N}', 't=\\lambda\\ln\\dfrac{N_0}{N}', 't=\\dfrac{1}{\\lambda}\\ln\\dfrac{N}{N_0}'] },
          zwischen: [{ titel: 'Zerfallskonstante', frage: 'Berechne λ in 1/a.', praefix: '\\lambda=', loesung: lam, einheit: '1/a' }],
          ziel: { titel: 'Alter', frage: 'Berechne t in Jahren.', praefix: 't=', loesung: t, einheit: 'a' },
          tipps: ['N/N₀ = ' + tt(p / 100), 'Logarithmieren: ln(N/N₀) = −λt'], weg: ['\\lambda=\\dfrac{\\ln 2}{5730\\,\\text{a}}\\approx ' + fmt(lam) + '\\,\\tfrac{1}{\\text{a}}', 't=\\dfrac{\\ln(1/' + tz(p / 100) + ')}{' + fmt(lam) + '}\\,\\text{a}\\approx ' + fmt(t) + '\\,\\text{a}'] });
      },
      function (st) {
        var x = aus(NUK), N = aus([1e10, 5e10, 2e12, 4e14, 1e16]), Ts = x[1] * x[3], lam = LN2 / Ts, Akt = lam * N;
        return rechne(st, { text: 'Eine Probe enthält ' + tt(N) + ' Kerne ' + x[0] + ' (Halbwertszeit ' + tt(x[1]) + ' ' + EINH[x[2]] + '). Wie groß ist ihre Aktivität?',
          formel: { liste: ['A=\\lambda\\cdot N', 'A=\\dfrac{N}{\\lambda}', 'A=\\dfrac{\\lambda}{N}'] },
          zwischen: [{ titel: 'Zerfallskonstante', frage: 'Berechne λ in 1/s (Halbwertszeit in Sekunden umrechnen).', praefix: '\\lambda=', loesung: lam, einheit: '1/s' }],
          ziel: { titel: 'Aktivität', frage: 'Berechne A in Bq.', praefix: 'A=', loesung: Akt, einheit: 'Bq' },
          tipps: ['T in s: ' + tt(x[1]) + ' · ' + tt(x[3]) + ' s', 'A = λ · N, 1 Bq = 1 Zerfall pro Sekunde'], weg: ['T=' + fmt(Ts) + '\\,\\text{s},\\quad\\lambda=\\dfrac{\\ln 2}{' + fmt(Ts) + '}\\approx ' + fmt(lam) + '\\,\\tfrac{1}{\\text{s}}', 'A=' + fmt(lam) + '\\cdot ' + fmt(N) + '\\,\\text{Bq}\\approx ' + fmt(Akt) + '\\,\\text{Bq}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein einzelner Kern Iod-131 hat die Halbwertszeit 8 Tage. Wann zerfällt er?', a: ['Das kann man nicht vorhersagen; nur die Wahrscheinlichkeit ist bekannt.', 'Genau nach 8 Tagen.', 'Genau nach 16 Tagen.', 'Er zerfällt nie, nur große Mengen zerfallen.'], t: 'Radioaktiver Zerfall ist ein Zufallsprozess.', e: 'Die Halbwertszeit ist eine statistische Größe. Für einen einzelnen Kern lässt sich nur die Wahrscheinlichkeit angeben.' },
          { f: 'Wie hängen Zerfallskonstante und Halbwertszeit zusammen?', a: ['λ = ln 2 : T', 'λ = T : ln 2', 'λ = 2 T', 'λ = T²'], t: 'Setze N = N₀/2 in das Zerfallsgesetz ein.', e: 'Aus ½ = e^(−λT) folgt λT = ln 2, also λ = ln 2 : T.' },
          { f: 'Warum eignet sich C-14 nicht, um das Alter von Dinosaurierknochen (65 Mio. Jahre) zu bestimmen?', a: ['Nach so vielen Halbwertszeiten ist praktisch kein C-14 mehr vorhanden.', 'Dinosaurier enthielten kein Kohlenstoff.', 'C-14 zerfällt in Knochen nicht.', 'Die Halbwertszeit von C-14 ist zu lang.'], t: '65 Mio. Jahre sind über 11 000 Halbwertszeiten.', e: 'Nach etwa 10 Halbwertszeiten (rund 50 000 Jahre) ist kaum noch C-14 messbar. Für ältere Funde nutzt man andere Nuklide.' },
          { f: 'Zwei Proben enthalten gleich viele Kerne. Probe A hat die kleinere Halbwertszeit. Welche hat die größere Aktivität?', a: ['Probe A', 'Probe B', 'beide gleich', 'Das hängt nur von der Masse ab.'], t: 'A = λ · N und λ = ln 2 : T', e: 'Kleinere Halbwertszeit bedeutet größere Zerfallskonstante, bei gleichem N also größere Aktivität.' }
        ]);
      }
    ]
  });

  /* ================= Q2.9 Massendefekt, Kernspaltung und Kernfusion ================= */
  var MP = 1.007276, MN = 1.008665;
  var KERNE = [['He', 4, 2, 4.001506], ['H', 2, 1, 2.013553], ['C', 12, 6, 11.996709], ['O', 16, 8, 15.990526], ['Li', 7, 3, 7.014358], ['Fe', 56, 26, 55.920662]];
  var FUSION = [['{}^{2}_{1}\\text{H}+{}^{3}_{1}\\text{H}\\to{}^{4}_{2}\\text{He}+n', [['m_\\text{D}', 2.014102], ['m_\\text{T}', 3.016049]], [['m_\\text{He-4}', 4.002603], ['m_n', 1.008665]]],
                ['{}^{2}_{1}\\text{H}+{}^{2}_{1}\\text{H}\\to{}^{3}_{2}\\text{He}+n', [['m_\\text{D}', 2.014102], ['m_\\text{D}', 2.014102]], [['m_\\text{He-3}', 3.016029], ['m_n', 1.008665]]],
                ['{}^{2}_{1}\\text{H}+{}^{3}_{2}\\text{He}\\to{}^{4}_{2}\\text{He}+p', [['m_\\text{D}', 2.014102], ['m_\\text{He-3}', 3.016029]], [['m_\\text{He-4}', 4.002603], ['m_p', 1.007825]]],
                ['{}^{6}_{3}\\text{Li}+n\\to{}^{4}_{2}\\text{He}+{}^{3}_{1}\\text{H}', [['m_\\text{Li-6}', 6.015123], ['m_n', 1.008665]], [['m_\\text{He-4}', 4.002603], ['m_\\text{T}', 3.016049]]]];
  function summe(l) { return l.reduce(function (s, x) { return s + x[1]; }, 0); }
  A.thema('Q2.9', {
    kurz: 'Ein Kern ist leichter als seine einzelnen Nukleonen zusammen. Dieser Massendefekt ' + m('\\Delta m=Z\\,m_p+N\\,m_n-m_\\text{Kern}') + ' entspricht der Bindungsenergie ' + m('E_B=\\Delta m\\cdot c^2') + '. Mit der atomaren Masseneinheit: ' + m('1\\,\\text{u}\\cdot c^2=931{,}5\\,\\text{MeV}') + '. Die Bindungsenergie pro Nukleon ist bei Eisen am größten. Darum wird Energie frei, wenn schwere Kerne gespalten (Kernspaltung, z. B. U-235, etwa 200 MeV pro Spaltung) oder leichte Kerne verschmolzen werden (Kernfusion, z. B. in der Sonne).',
    beispiel: { aufgabe: 'Wie groß ist die Bindungsenergie von He-4 (Kernmasse 4,001506 u)?', loesung: m('\\Delta m=2\\cdot 1{,}007276\\,\\text{u}+2\\cdot 1{,}008665\\,\\text{u}-4{,}001506\\,\\text{u}=0{,}030376\\,\\text{u}') + ', ' + m('E_B\\approx 28{,}3\\,\\text{MeV}') },
    arten: [
      function (st) {
        var x = aus(KERNE), Z = x[2], N = x[1] - x[2], dm = Z * MP + N * MN - x[3], EB = dm * U_MEV;
        return rechne(st, { text: 'Berechne Massendefekt und Bindungsenergie des Kerns ' + x[0] + '-' + x[1] + ' (' + Z + ' Protonen, ' + N + ' Neutronen).',
          gegeben: H.untereinander(['m_p=1{,}007276\\,\\text{u}', 'm_n=1{,}008665\\,\\text{u}', 'm_\\text{Kern}=' + tz(x[3]) + '\\,\\text{u}', '1\\,\\text{u}\\cdot c^2=931{,}5\\,\\text{MeV}']),
          zwischen: [{ titel: 'Massendefekt', frage: 'Berechne Δm = Z · m_p + N · m_n − m_Kern in u.', praefix: '\\Delta m=', loesung: dm, einheit: 'u', rel: 0.01 }],
          ziel: [{ titel: 'Bindungsenergie', frage: 'Berechne E_B in MeV.', praefix: 'E_B=', loesung: EB, einheit: 'MeV' }, { titel: 'Pro Nukleon', frage: 'Berechne die Bindungsenergie pro Nukleon.', praefix: '\\tfrac{E_B}{A}=', loesung: EB / x[1], einheit: 'MeV' }],
          tipps: ['Rechne mit allen Nachkommastellen, der Massendefekt ist eine kleine Differenz großer Zahlen.', 'E_B = Δm · 931,5 MeV/u, danach durch A = ' + x[1] + ' teilen.'],
          weg: ['\\Delta m=' + Z + '\\cdot 1{,}007276+' + N + '\\cdot 1{,}008665-' + tz(x[3]) + '\\approx ' + fmt(dm, 4) + '\\,\\text{u}', 'E_B\\approx ' + fmt(EB) + '\\,\\text{MeV},\\quad\\tfrac{E_B}{A}\\approx ' + fmt(EB / x[1]) + '\\,\\text{MeV}'] });
      },
      function (st) {
        var x = aus(FUSION), dm = summe(x[1]) - summe(x[2]), Q = dm * U_MEV;
        var geg = x[1].concat(x[2]).filter(function (v, i, l) { return l.findIndex(function (w) { return w[0] === v[0]; }) === i; }).map(function (v) { return v[0] + '=' + tz(v[1]) + '\\,\\text{u}'; });
        return rechne(st, { text: 'Bei der angegebenen Kernreaktion wird Energie frei. Berechne die Massenabnahme und die freigesetzte Energie (Atommassen).',
          gegeben: H.untereinander([x[0]].concat(geg)),
          zwischen: [{ titel: 'Massenabnahme', frage: 'Berechne Δm = Masse vorher − Masse nachher in u.', praefix: '\\Delta m=', loesung: dm, einheit: 'u', rel: 0.01 }],
          ziel: { titel: 'Freigesetzte Energie', frage: 'Berechne E in MeV.', praefix: 'E=', loesung: Q, einheit: 'MeV' },
          tipps: ['Addiere die Massen links und rechts vom Pfeil und bilde die Differenz.', 'E = Δm · 931,5 MeV/u'],
          weg: ['\\Delta m=' + tz(runde(summe(x[1]), 6)) + '\\,\\text{u}-' + tz(runde(summe(x[2]), 6)) + '\\,\\text{u}\\approx ' + fmt(dm, 4) + '\\,\\text{u}', 'E\\approx ' + fmt(dm, 4) + '\\cdot 931{,}5\\,\\text{MeV}\\approx ' + fmt(Q) + '\\,\\text{MeV}'] });
      },
      function (st) {
        var mg = aus([1, 2, 5, 10, 100]), N = mg / 1000 / (235 * K.u), E = N * 200 * 1.602e-13, kWh = E / 3.6e6;
        return rechne(st, { text: 'Bei jeder Spaltung eines U-235-Kerns werden etwa 200 MeV frei. Wie viel Energie liefert die vollständige Spaltung von ' + mg + ' g U-235?',
          geg: [['m', mg, 'g'], ['m_\\text{U}', '235', '\\text{u}'], ['1\\,\\text{u}', K.u, 'kg', 4]],
          zwischen: [{ titel: 'Anzahl der Kerne', frage: 'Berechne N = m : m_U (beides in kg).', praefix: 'N=', loesung: N }],
          ziel: [{ titel: 'Energie in Joule', frage: 'Berechne E = N · 200 MeV in J (1 MeV = 1,602 · 10⁻¹³ J).', praefix: 'E=', loesung: E, einheit: 'J' }, { titel: 'Energie in kWh', frage: 'Rechne in kWh um (1 kWh = 3,6 · 10⁶ J).', praefix: 'E=', loesung: kWh, einheit: 'kWh' }],
          tipps: ['m_U = 235 · 1,661 · 10⁻²⁷ kg', 'E = N · 200 · 1,602 · 10⁻¹³ J, dann durch 3,6 · 10⁶ teilen.'],
          weg: ['N=\\dfrac{' + tz(mg / 1000) + '}{235\\cdot 1{,}661\\cdot 10^{-27}}\\approx ' + fmt(N), 'E\\approx ' + fmt(E) + '\\,\\text{J}\\approx ' + fmt(kWh) + '\\,\\text{kWh}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum wird bei der Spaltung von Uran und bei der Fusion von Wasserstoff Energie frei?', a: ['In beiden Fällen entstehen Kerne mit größerer Bindungsenergie pro Nukleon (näher bei Eisen).', 'Bei beiden Prozessen entstehen neue Nukleonen.', 'Uran und Wasserstoff sind besonders heiß.', 'Die Elektronenhülle gibt Energie ab.'], t: 'Denke an die Kurve der Bindungsenergie pro Nukleon.', e: 'Die Kurve hat bei Eisen ein Maximum. Spaltung schwerer und Fusion leichter Kerne führen zu stärker gebundenen Kernen; der Massendefekt wird als Energie frei.' },
          { f: 'Was ist eine Kettenreaktion bei der Kernspaltung?', a: ['Bei jeder Spaltung entstehen 2 bis 3 Neutronen, die weitere Kerne spalten können.', 'Die Spaltprodukte fusionieren wieder.', 'Ein Kern zerfällt über viele α-Zerfälle.', 'Die Elektronen springen nacheinander auf tiefere Niveaus.'], t: 'Was wird bei einer Spaltung außer den Bruchstücken frei?', e: 'Die freien Neutronen lösen neue Spaltungen aus. Im Reaktor wird diese Kettenreaktion durch Steuerstäbe kontrolliert.' },
          { f: 'Warum ist Kernfusion auf der Erde so schwer zu erreichen?', a: ['Die positiv geladenen Kerne stoßen sich ab; man braucht Temperaturen von über 100 Millionen Kelvin.', 'Es gibt auf der Erde keinen Wasserstoff.', 'Fusion setzt weniger Energie frei als sie braucht, und zwar immer.', 'Fusion funktioniert nur mit Uran.'], t: 'Welche Kraft wirkt zwischen zwei Protonen auf größere Abstände?', e: 'Erst bei sehr hohen Geschwindigkeiten kommen sich die Kerne so nahe, dass die starke Wechselwirkung wirkt. Das Plasma muss dazu extrem heiß und gut eingeschlossen sein.' },
          { f: 'Welche Aufgabe hat der Moderator in einem Kernreaktor?', a: ['Er bremst die schnellen Neutronen ab, damit sie U-235 besser spalten.', 'Er absorbiert alle Neutronen und stoppt die Reaktion.', 'Er kühlt das Gebäude.', 'Er wandelt Wärme in elektrische Energie um.'], t: 'Langsame Neutronen spalten U-235 viel leichter.', e: 'Der Moderator (z. B. Wasser) bremst die Neutronen durch Stöße. Steuerstäbe dagegen absorbieren Neutronen.' }
        ]);
      }
    ]
  });

  /* ================= Ergänzungen 22.12.2026 (Lehrplan Q2, UV VII und IX) ================= */
  A.THEMEN['Q2.3'].arten.push(function (st) {   /* charakteristische Linie */
    var x = aus([['Kupfer', -8.98, -0.93], ['Molybdän', -20.0, -2.53], ['Eisen', -7.11, -0.72], ['Wolfram', -69.5, -10.2]]), dE = x[2] - x[1], lam = 1240 / (dE * 1000) * 1000;
    return rechne(st, { text: 'In der Atomhülle von ' + x[0] + ' liegt die K-Schale bei ' + tz(x[1]) + ' keV und die L-Schale bei ' + tz(x[2]) + ' keV. Ein Elektron aus der L-Schale füllt eine Lücke in der K-Schale. Welche Wellenlänge hat die ausgesandte Kα-Strahlung?',
      gegeben: 'h\\,c\\approx 1240\\,\\text{eV}\\cdot\\text{nm}',
      zwischen: [{ titel: 'Energiedifferenz', frage: 'Berechne ΔE = E_L − E_K in keV.', praefix: '\\Delta E=', loesung: dE, einheit: 'keV' }],
      ziel: { titel: 'Wellenlänge', frage: 'Berechne λ in pm (1 nm = 1000 pm).', praefix: '\\lambda=', loesung: lam, einheit: 'pm' },
      tipps: ['Die Linie ist charakteristisch für das Anodenmaterial, weil die Energieniveaus vom Element abhängen.', 'λ = 1240 eV·nm : ΔE; ΔE vorher in eV umrechnen.'],
      weg: ['\\Delta E=' + tz(x[2]) + '\\,\\text{keV}-(' + tz(x[1]) + '\\,\\text{keV})=' + fmt(dE) + '\\,\\text{keV}', '\\lambda=\\dfrac{1240\\,\\text{eV nm}}{' + fmt(dE * 1000) + '\\,\\text{eV}}\\approx ' + fmt(lam) + '\\,\\text{pm}'] });
  });
  A.THEMEN['Q2.8'].arten.push(function (st) {   /* Halbwertszeit aus Zählraten */
    var T = aus([2, 3, 4, 5, 6, 8]), Z0 = aus([800, 960, 1200, 1600, 2400]), n0 = aus([20, 30, 40]), dt = T / 2;
    var zeilen = [[['t in min']], [['Zählrate in 1/min']]];
    for (var i = 0; i <= 4; i++) { zeilen[0].push(tz(i * dt)); zeilen[1].push(String(Math.round(Z0 * Math.pow(0.5, i * dt / T)) + n0)); }
    var bild = H.tafel ? H.tafel(zeilen) : '';
    return rechne(st, { text: 'Mit einem Zählrohr wird die Zählrate eines Präparats gemessen (die Nullrate von ' + n0 + ' Impulsen pro Minute ist noch enthalten). Bestimme die Halbwertszeit.', bild: bild,
      zwischen: [{ titel: 'Anfangszählrate', frage: 'Ziehe die Nullrate ab. Wie groß ist die Zählrate des Präparats bei t = 0?', praefix: 'Z_0=', loesung: Z0, einheit: '1/min', genau: true },
                 { titel: 'Halbe Zählrate', frage: 'Bei welcher Zählrate (mit Nullrate) ist die Präparatrate auf die Hälfte gesunken?', praefix: 'Z=', loesung: Z0 / 2 + n0, einheit: '1/min', genau: true }],
      ziel: { titel: 'Halbwertszeit', frage: 'Lies in der Tabelle ab, wann das der Fall ist.', praefix: 'T_{1/2}=', loesung: T, einheit: 'min' },
      tipps: ['Vor dem Auswerten immer die Nullrate abziehen.', 'Suche die Zeit, zu der die Präparatrate halb so groß ist wie am Anfang.'],
      weg: ['Z_0=' + (Z0 + n0) + '-' + n0 + '=' + Z0 + '\\,\\tfrac{1}{\\text{min}}', '\\tfrac{Z_0}{2}+' + n0 + '=' + (Z0 / 2 + n0) + '\\;\\Rightarrow\\; T_{1/2}=' + T + '\\,\\text{min}'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
