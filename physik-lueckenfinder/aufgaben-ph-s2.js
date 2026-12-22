/* Aufgaben Physik – Stufe 2 (bis Klasse 10): 2.1 bis 2.12.
   Grundlage: Kernlehrplan Naturwissenschaften Gesamtschule NRW, Physik-Inhaltsfelder der zweiten Progressionsstufe
   (Energie, Leistung, Wirkungsgrad; Elektrische Energieversorgung; Radioaktivität und Kernenergie). */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, ganz = H.ganz, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, S = H.schritt, aufgabe = H.aufgabe,
      wert = P.wert, fmt = P.fmt, tz = P.tz, tt = P.tt, zw = P.zw, ganzzahl = P.ganzzahl, jaNein = P.jaNein, textWahl = P.textWahl,
      rechne = P.rechne, quiz = P.quiz, B = P.B;
  var NKG = '\\,\\tfrac{\\text{N}}{\\text{kg}}', MS = '\\,\\tfrac{\\text{m}}{\\text{s}}';

  /* ================= 2.1 Arbeit und Energieformen ================= */
  A.thema('2.1', {
    kurz: 'Wird ein Körper mit einer Kraft F längs eines Weges s bewegt, wird Arbeit verrichtet: ' + m('W=F\\cdot s') + ' (Kraft in Wegrichtung), Einheit Joule: ' + m('1\\,\\text{J}=1\\,\\text{Nm}') + '. Die verrichtete Arbeit steckt danach als Energie im Körper. Höhenenergie (Lageenergie): ' + m('E_\\text{pot}=m\\cdot g\\cdot h') + '. Bewegungsenergie: ' + m('E_\\text{kin}=\\tfrac{1}{2}\\,m\\cdot v^2') + ' (v in m/s). Spannenergie steckt in gespannten Federn.',
    beispiel: { aufgabe: 'Ein 1200-kg-Auto fährt mit 72 km/h. Wie groß ist seine Bewegungsenergie?', loesung: m('72\\,\\tfrac{\\text{km}}{\\text{h}}=20' + MS + ',\\ E_\\text{kin}=\\tfrac12\\cdot 1200\\cdot 20^2\\,\\text{J}=240\\,000\\,\\text{J}') },
    arten: [
      function (st) {
        var F = ganz(2, 30) * 10, s = aus([1.5, 2, 3, 5, 8, 12, 20, 50]), W = F * s;
        return rechne(st, { text: 'Ein Schlitten wird mit einer Kraft in Wegrichtung über eine Strecke gezogen. Wie viel Arbeit wird verrichtet?', geg: [['F', F, 'N'], ['s', s, 'm']],
          formel: { liste: ['W=F\\cdot s', 'W=\\dfrac{F}{s}', 'W=F+s'] },
          ziel: { titel: 'Arbeit berechnen', frage: 'Berechne W.', praefix: 'W=', loesung: W, einheit: 'J' },
          tipps: ['Arbeit = Kraft · Weg', '1 N · 1 m = 1 J'], weg: ['W=' + F + '\\,\\text{N}\\cdot ' + tz(s) + '\\,\\text{m}=' + fmt(W) + '\\,\\text{J}'] });
      },
      function (st) {
        var mm = aus([0.5, 2, 5, 20, 50, 65, 80]), h = aus([1.2, 2.5, 4, 10, 25, 40, 120]), E = mm * 9.81 * h;
        return rechne(st, { text: 'Ein Körper wird angehoben. Wie viel Höhenenergie hat er danach gewonnen? (g = 9,81 N/kg)', geg: [['m', mm, 'kg'], ['h', h, 'm']],
          formel: { liste: ['E_\\text{pot}=m\\cdot g\\cdot h', 'E_\\text{pot}=\\tfrac12\\,m\\cdot h^2', 'E_\\text{pot}=\\dfrac{m\\cdot h}{g}'] },
          ziel: { titel: 'Höhenenergie berechnen', frage: 'Berechne E_pot.', praefix: 'E_\\text{pot}=', loesung: E, einheit: 'J' },
          tipps: ['E_pot = m · g · h', 'Setze m in kg, g in N/kg und h in m ein.'], weg: ['E_\\text{pot}=' + tz(mm) + '\\cdot 9{,}81\\cdot ' + tz(h) + '\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}'] });
      },
      function (st) {
        var mm = aus([0.06, 0.45, 70, 900, 1200, 1500]), vk = aus([18, 36, 54, 72, 90, 108]), v = vk / 3.6, E = 0.5 * mm * v * v;
        return rechne(st, { text: 'Ein Körper mit der Masse ' + tt(mm) + ' kg bewegt sich mit ' + vk + ' km/h. Wie groß ist seine Bewegungsenergie?',
          formel: { liste: ['E_\\text{kin}=\\tfrac12\\,m\\cdot v^2', 'E_\\text{kin}=m\\cdot v', 'E_\\text{kin}=m\\cdot g\\cdot v'] },
          zwischen: [{ titel: 'Geschwindigkeit in m/s', frage: 'Rechne v in m/s um.', praefix: 'v=', loesung: v, einheit: 'm/s', genau: true }],
          ziel: { titel: 'Bewegungsenergie', frage: 'Berechne E_kin.', praefix: 'E_\\text{kin}=', loesung: E, einheit: 'J' },
          tipps: ['Von km/h in m/s: durch 3,6.', 'Erst v², dann mal ½ m.'], weg: ['v=' + tz(v) + MS, 'E_\\text{kin}=\\tfrac12\\cdot ' + tz(mm) + '\\cdot ' + tz(v) + '^2\\,\\text{J}=' + fmt(E) + '\\,\\text{J}'] });
      }
    ]
  });

  /* ================= 2.2 Energieerhaltung ================= */
  A.thema('2.2', {
    kurz: 'Energie geht nicht verloren und entsteht nicht aus dem Nichts, sie wird nur umgewandelt (Energieerhaltung). Beim freien Fall wird Höhenenergie in Bewegungsenergie umgewandelt: ' + m('m\\cdot g\\cdot h=\\tfrac12\\,m\\cdot v^2') + ', also ' + m('v=\\sqrt{2\\,g\\,h}') + ' (ohne Reibung, unabhängig von der Masse). Durch Reibung wird ein Teil in innere Energie (Wärme) umgewandelt, die man meist nicht mehr nutzen kann: Energieentwertung.',
    beispiel: { aufgabe: 'Ein Stein fällt 5 m tief. Wie schnell ist er unten (ohne Luftwiderstand)?', loesung: m('v=\\sqrt{2\\cdot 9{,}81\\cdot 5}' + MS + '\\approx 9{,}9' + MS) },
    arten: [
      function (st) {
        var h = aus([1.25, 2, 3.2, 5, 10, 20, 45]), mm = aus([0.2, 1, 2, 5]), E = mm * 9.81 * h, v = Math.sqrt(2 * 9.81 * h);
        return rechne(st, { text: 'Ein Körper (' + tt(mm) + ' kg) fällt aus ' + tt(h) + ' m Höhe. Wie schnell ist er kurz vor dem Aufprall? Luftwiderstand wird vernachlässigt.',
          zwischen: [{ titel: 'Höhenenergie oben', frage: 'Berechne die Höhenenergie am Anfang.', praefix: 'E_\\text{pot}=', loesung: E, einheit: 'J' },
                     { titel: 'Energieerhaltung', frage: 'Welche Bewegungsenergie hat er unten?', praefix: 'E_\\text{kin}=', loesung: E, einheit: 'J' }],
          ziel: { titel: 'Geschwindigkeit', frage: 'Berechne v aus E_kin = ½ m v².', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['Unten ist die ganze Höhenenergie zu Bewegungsenergie geworden.', 'v = √(2 · E_kin : m) = √(2 g h)'],
          weg: ['E_\\text{pot}=' + fmt(E) + '\\,\\text{J}=E_\\text{kin}', 'v=\\sqrt{\\dfrac{2\\cdot ' + fmt(E) + '}{' + tz(mm) + '}}' + MS + '\\approx ' + fmt(v) + MS] });
      },
      function (st) {
        var v = aus([3, 5, 7, 10, 12, 14]), h = v * v / (2 * 9.81);
        return rechne(st, { text: 'Ein Ball wird mit ' + v + ' m/s senkrecht nach oben geworfen. Wie hoch steigt er (ohne Luftwiderstand)?',
          formel: { titel: 'Energieansatz', frage: 'Welcher Ansatz passt?', liste: ['\\tfrac12\\,m\\,v^2=m\\,g\\,h', 'm\\,v=m\\,g\\,h', '\\tfrac12\\,m\\,v^2=m\\,g'] },
          ziel: { titel: 'Höhe berechnen', frage: 'Stelle nach h um und berechne die Steighöhe.', praefix: 'h=', loesung: h, einheit: 'm' },
          tipps: ['Oben ist die Bewegungsenergie ganz zu Höhenenergie geworden.', 'h = v² : (2 g)'], weg: ['h=\\dfrac{' + v + '^2}{2\\cdot 9{,}81}\\,\\text{m}\\approx ' + fmt(h) + '\\,\\text{m}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Energieumwandlung findet bei einem Fahrraddynamo statt?', a: ['Bewegungsenergie → elektrische Energie', 'elektrische Energie → Bewegungsenergie', 'Wärme → Licht', 'chemische Energie → elektrische Energie'], t: 'Der Dynamo wird vom Reifen angetrieben.', e: 'Die Drehung (Bewegungsenergie) wird im Dynamo in elektrische Energie umgewandelt.' },
          { f: 'Eine Achterbahn startet oben ohne Anfangsgeschwindigkeit. Warum kann sie den nächsten Hügel nicht ganz so hoch hinauffahren?', a: ['Durch Reibung wird ein Teil der Energie in Wärme umgewandelt.', 'Die Energie wird verbraucht und verschwindet.', 'Die Masse wird kleiner.', 'Die Schwerkraft nimmt zu.'], t: 'Energie verschwindet nicht.', e: 'Ein Teil der Energie wird durch Reibung zu innerer Energie (Wärme). Sie fehlt für die Höhe.' },
          { f: 'Welche Energieumwandlung findet in einer Solarzelle statt?', a: ['Strahlungsenergie (Licht) → elektrische Energie', 'Wärme → Bewegungsenergie', 'elektrische Energie → Licht', 'chemische Energie → Wärme'], t: 'Die Zelle wird von Licht beschienen.', e: 'Die Solarzelle wandelt Lichtenergie direkt in elektrische Energie um.' },
          { f: 'Was bedeutet „Energieentwertung“?', a: ['Energie wird in eine Form umgewandelt, die man kaum noch nutzen kann, meist Wärme der Umgebung.', 'Energie wird vernichtet.', 'Energie wird teurer.', 'Energie wird gespeichert.'], t: 'Die Energie ist noch da, aber verteilt.', e: 'Die Energiemenge bleibt gleich, aber z. B. als leicht erwärmte Umgebungsluft ist sie kaum noch nutzbar.' }
        ]);
      }
    ]
  });

  /* ================= 2.3 Leistung und Wirkungsgrad ================= */
  A.thema('2.3', {
    kurz: 'Die Leistung gibt an, wie schnell Arbeit verrichtet oder Energie umgewandelt wird: ' + m('P=\\frac{W}{t}=\\frac{E}{t}') + ', Einheit Watt: ' + m('1\\,\\text{W}=1\\,\\tfrac{\\text{J}}{\\text{s}}') + '. Der Wirkungsgrad gibt an, welcher Anteil der zugeführten Energie genutzt wird: ' + m('\\eta=\\frac{E_\\text{nutz}}{E_\\text{zu}}') + ', meist in Prozent. Er ist immer kleiner als 100 %.',
    beispiel: { aufgabe: 'Lea (50 kg) läuft in 10 s eine 4 m hohe Treppe hoch. Welche Leistung bringt sie?', loesung: m('W=50\\cdot 9{,}81\\cdot 4\\,\\text{J}=1962\\,\\text{J},\\ P=\\frac{1962\\,\\text{J}}{10\\,\\text{s}}\\approx 196\\,\\text{W}') },
    arten: [
      function (st) {
        var mm = ganz(40, 85), h = aus([3, 4.5, 6, 9, 12]), t = ganz(4, 20), W = mm * 9.81 * h, Pw = W / t;
        return rechne(st, { text: 'Eine Person läuft eine Treppe hinauf. Welche Hubleistung bringt sie auf?', geg: [['m', mm, 'kg'], ['h', h, 'm'], ['t', t, 's']],
          zwischen: [{ titel: 'Hubarbeit', frage: 'Berechne die Hubarbeit W = m · g · h.', praefix: 'W=', loesung: W, einheit: 'J' }],
          ziel: { titel: 'Leistung', frage: 'Berechne P = W : t.', praefix: 'P=', loesung: Pw, einheit: 'W' },
          tipps: ['Zuerst die Arbeit gegen die Gewichtskraft berechnen.', 'P = W : t'], weg: ['W=' + mm + '\\cdot 9{,}81\\cdot ' + tz(h) + '\\,\\text{J}\\approx ' + fmt(W) + '\\,\\text{J}', 'P=\\dfrac{' + fmt(W) + '\\,\\text{J}}{' + t + '\\,\\text{s}}\\approx ' + fmt(Pw) + '\\,\\text{W}'] });
      },
      function (st) {
        var g = aus([['eine LED-Lampe', 'Licht', 0.3], ['eine Glühlampe', 'Licht', 0.05], ['ein Elektromotor', 'Bewegungsenergie', 0.85], ['ein Automotor', 'Bewegungsenergie', 0.3], ['ein Kohlekraftwerk', 'elektrische Energie', 0.4]]);
        var Ezu = ganz(2, 20) * 100, En = runde(Ezu * g[2], 1), eta = En / Ezu;
        return rechne(st, { text: g[0].charAt(0).toUpperCase() + g[0].slice(1) + ' bekommt ' + Ezu + ' J zugeführt und gibt davon ' + tt(En) + ' J als ' + g[1] + ' ab. Wie groß ist der Wirkungsgrad?',
          formel: { liste: ['\\eta=\\dfrac{E_\\text{nutz}}{E_\\text{zu}}', '\\eta=\\dfrac{E_\\text{zu}}{E_\\text{nutz}}', '\\eta=E_\\text{nutz}\\cdot E_\\text{zu}'] },
          zwischen: [{ titel: 'Als Dezimalzahl', frage: 'Berechne η als Dezimalzahl.', praefix: '\\eta=', loesung: eta }],
          ziel: { titel: 'In Prozent', frage: 'Gib η in Prozent an.', praefix: '\\eta=', loesung: eta * 100, einheit: '%' },
          tipps: ['η = genutzte Energie : zugeführte Energie', 'Mal 100 ergibt Prozent.'], weg: ['\\eta=\\dfrac{' + tz(En) + '\\,\\text{J}}{' + Ezu + '\\,\\text{J}}=' + fmt(eta) + '=' + fmt(eta * 100) + '\\,\\%'] });
      },
      function (st) {
        var eta = aus([20, 25, 35, 40, 60, 85, 90]), Pzu = aus([500, 800, 1000, 2000, 3500]), Pn = Pzu * eta / 100;
        return rechne(st, { text: 'Eine Maschine hat einen Wirkungsgrad von ' + eta + ' % und nimmt eine Leistung von ' + Pzu + ' W auf. Welche Leistung gibt sie nutzbar ab, und wie viel wird zu Wärme?',
          zwischen: [{ titel: 'Nutzleistung', frage: 'Berechne die nutzbare Leistung.', praefix: 'P_\\text{nutz}=', loesung: Pn, einheit: 'W' }],
          ziel: { titel: 'Verlust', frage: 'Wie viel Leistung wird nicht genutzt?', praefix: 'P_\\text{Verlust}=', loesung: Pzu - Pn, einheit: 'W' },
          tipps: ['P_nutz = η · P_zu (η als Dezimalzahl).', 'Der Rest ist Verlust: P_zu − P_nutz.'], weg: ['P_\\text{nutz}=' + tz(eta / 100) + '\\cdot ' + Pzu + '\\,\\text{W}=' + fmt(Pn) + '\\,\\text{W}', 'P_\\text{Verlust}=' + fmt(Pzu - Pn) + '\\,\\text{W}'] });
      }
    ]
  });

  /* ================= 2.4 Kraftwandler ================= */
  A.thema('2.4', {
    kurz: 'Kraftwandler (Hebel, Flaschenzug, schiefe Ebene) verringern die nötige Kraft, verlängern dafür aber den Weg. Goldene Regel der Mechanik: Was man an Kraft spart, muss man an Weg zusetzen; die Arbeit bleibt gleich. Flaschenzug mit n tragenden Seilstücken: ' + m('F=\\frac{F_G}{n}') + ', Seilweg ' + m('s=n\\cdot h') + '. Schiefe Ebene mit Länge l und Höhe h (ohne Reibung): ' + m('F\\cdot l=F_G\\cdot h') + '.',
    beispiel: { aufgabe: 'Eine Last von 600 N hängt an einem Flaschenzug mit 4 tragenden Seilstücken. Mit welcher Kraft muss man ziehen?', loesung: m('F=\\frac{600\\,\\text{N}}{4}=150\\,\\text{N}') + '. Dafür muss man das Seil 4-mal so weit ziehen.' },
    arten: [
      function (st) {
        var n = aus([2, 3, 4, 6]), FG = ganz(2, 20) * 60, h = aus([0.5, 1, 1.5, 2, 3]);
        return rechne(st, { text: 'Eine Last (Gewichtskraft ' + FG + ' N) wird mit einem Flaschenzug mit ' + n + ' tragenden Seilstücken um ' + tt(h) + ' m angehoben. Wie groß ist die Zugkraft und wie viel Seil muss man ziehen? (Reibung und Rollen vernachlässigt)',
          zwischen: [{ titel: 'Zugkraft', frage: 'Berechne die Zugkraft.', praefix: 'F=', loesung: FG / n, einheit: 'N' }],
          ziel: { titel: 'Seilweg', frage: 'Wie viel Seil muss man ziehen?', praefix: 's=', loesung: n * h, einheit: 'm', genau: true },
          tipps: ['Die Last verteilt sich auf ' + n + ' Seilstücke.', 'Goldene Regel: Kraft geteilt durch n, Weg mal n.'], weg: ['F=\\dfrac{' + FG + '\\,\\text{N}}{' + n + '}=' + fmt(FG / n) + '\\,\\text{N}', 's=' + n + '\\cdot ' + tz(h) + '\\,\\text{m}=' + tz(n * h) + '\\,\\text{m}'] });
      },
      function (st) {
        var FG = ganz(4, 20) * 50, h = aus([0.5, 0.8, 1, 1.2, 1.5]), l = h * aus([2, 3, 4, 5]), F = FG * h / l;
        return rechne(st, { text: 'Ein Fass (Gewichtskraft ' + FG + ' N) wird über eine Rampe der Länge ' + tt(l) + ' m auf eine ' + tt(h) + ' m hohe Ladefläche gerollt. Welche Kraft ist (ohne Reibung) nötig?',
          formel: { titel: 'Goldene Regel', frage: 'Welche Gleichung gilt?', liste: ['F\\cdot l=F_G\\cdot h', 'F\\cdot h=F_G\\cdot l', 'F=F_G\\cdot l\\cdot h'] },
          zwischen: [{ titel: 'Hubarbeit', frage: 'Berechne die Arbeit zum direkten Anheben: F_G · h.', praefix: 'W=', loesung: FG * h, einheit: 'J' }],
          ziel: { titel: 'Kraft auf der Rampe', frage: 'Berechne F.', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['Die Arbeit ist mit und ohne Rampe gleich.', 'F = F_G · h : l'], weg: ['F=\\dfrac{' + FG + '\\,\\text{N}\\cdot ' + tz(h) + '\\,\\text{m}}{' + tz(l) + '\\,\\text{m}}=' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Was sagt die goldene Regel der Mechanik?', a: ['Was man an Kraft spart, muss man an Weg zusetzen.', 'Mit Kraftwandlern spart man Arbeit.', 'Je länger der Weg, desto größer die Kraft.', 'Kraft mal Zeit bleibt gleich.'], t: 'Die Arbeit W = F · s bleibt gleich.', e: 'Kraftwandler sparen keine Arbeit: kleinere Kraft heißt längerer Weg.' },
          { f: 'Wozu dient eine feste Rolle?', a: ['Sie ändert nur die Richtung der Kraft.', 'Sie halbiert die Kraft.', 'Sie verdoppelt die Kraft.', 'Sie verkürzt den Weg.'], t: 'Die feste Rolle hängt oben und bewegt sich nicht mit.', e: 'Mit einer festen Rolle kann man nach unten ziehen statt nach oben heben. Die Kraft bleibt gleich groß.' },
          { f: 'Warum führen Bergstraßen in Serpentinen den Berg hinauf?', a: ['Der Weg wird länger und weniger steil, die nötige Kraft kleiner.', 'Damit man weniger Arbeit braucht.', 'Damit die Straße kürzer wird.', 'Weil der Berg zu hoch ist.'], t: 'Eine Serpentine wirkt wie eine schiefe Ebene.', e: 'Längerer Weg, geringere Steigung: Man braucht weniger Kraft, die Arbeit bleibt aber gleich.' }
        ]);
      }
    ]
  });

  /* ================= 2.5 Elektrische Leistung und Energie ================= */
  var GERAETE = [['Wasserkocher', 2000], ['Föhn', 1800], ['Fernseher', 120], ['Laptop', 60], ['LED-Lampe', 8], ['Staubsauger', 900], ['Kühlschrank', 150], ['Herdplatte', 1500]];
  A.thema('2.5', {
    kurz: 'Elektrische Leistung: ' + m('P=U\\cdot I') + ' (Watt). Die umgewandelte elektrische Energie ist ' + m('E=P\\cdot t') + '. Im Haushalt rechnet man in Kilowattstunden: ' + m('1\\,\\text{kWh}=1000\\,\\text{W}\\cdot 1\\,\\text{h}=3{,}6\\,\\text{MJ}') + '. Die Kosten sind Energie mal Preis pro kWh. Die Netzspannung im Haushalt beträgt 230 V.',
    beispiel: { aufgabe: 'Ein Föhn (1800 W) läuft 20 min. Was kostet das bei 35 ct pro kWh?', loesung: m('E=1{,}8\\,\\text{kW}\\cdot \\tfrac13\\,\\text{h}=0{,}6\\,\\text{kWh}') + ', Kosten ' + m('0{,}6\\cdot 35\\,\\text{ct}=21\\,\\text{ct}') + '.' },
    arten: [
      function (st) {
        var U = aus([3.7, 5, 12, 24, 230]), I = aus([0.5, 1.2, 2, 3, 4.5]), Pw = U * I;
        return rechne(st, { text: 'Ein Gerät ist an die Spannung U angeschlossen, es fließt die Stromstärke I. Wie groß ist die elektrische Leistung?', geg: [['U', U, 'V'], ['I', I, 'A']],
          formel: { liste: ['P=U\\cdot I', 'P=\\dfrac{U}{I}', 'P=U\\cdot I^2'] },
          ziel: { titel: 'Leistung berechnen', frage: 'Berechne P.', praefix: 'P=', loesung: Pw, einheit: 'W' },
          tipps: ['Leistung = Spannung · Stromstärke', '1 V · 1 A = 1 W'], weg: ['P=' + tz(U) + '\\,\\text{V}\\cdot ' + tz(I) + '\\,\\text{A}=' + fmt(Pw) + '\\,\\text{W}'] });
      },
      function (st) {
        var gr = aus(GERAETE), h = aus([0.25, 0.5, 1, 2, 3, 5, 8]), tage = aus([1, 7, 30, 365]), preis = aus([30, 32, 35, 40]);
        var E = gr[1] / 1000 * h * tage, K = E * preis / 100;
        return rechne(st, { text: 'Ein ' + gr[0] + ' (' + gr[1] + ' W) läuft ' + (tage === 1 ? '' : tage + ' Tage lang ') + tt(h) + ' h ' + (tage === 1 ? '' : 'pro Tag') + '. Was kostet das bei ' + preis + ' ct pro kWh?',
          zwischen: [{ titel: 'Leistung in kW', frage: 'Gib die Leistung in kW an.', praefix: 'P=', loesung: gr[1] / 1000, einheit: 'kW', genau: true },
                     { titel: 'Energie', frage: 'Berechne die Energie in kWh.', praefix: 'E=', loesung: E, einheit: 'kWh' }],
          ziel: { titel: 'Kosten', frage: 'Wie viel kostet das in Euro?', loesung: K, einheit: '€' },
          tipps: ['E = P · t mit P in kW und t in h (Betriebsdauer insgesamt).', 'Kosten = E · ' + preis + ' ct; 100 ct = 1 €.'],
          weg: ['E=' + tz(gr[1] / 1000) + '\\,\\text{kW}\\cdot ' + fmt(h * tage) + '\\,\\text{h}=' + fmt(E) + '\\,\\text{kWh}', fmt(E) + '\\cdot ' + tz(preis / 100) + '\\,€\\approx ' + fmt(K) + '\\,€'] });
      },
      function (st) {
        var gr = aus(GERAETE.filter(function (x) { return x[1] >= 900; })), I = gr[1] / 230;
        return rechne(st, { text: 'Ein ' + gr[0] + ' hat eine Leistung von ' + gr[1] + ' W und läuft an 230 V. Welche Stromstärke fließt? Reicht eine 16-A-Sicherung auch für zwei solche Geräte am selben Stromkreis?',
          formel: { liste: ['I=\\dfrac{P}{U}', 'I=P\\cdot U', 'I=\\dfrac{U}{P}'] },
          zwischen: [{ titel: 'Stromstärke', frage: 'Berechne I für ein Gerät.', praefix: 'I=', loesung: I, einheit: 'A' }],
          ziel: Object.assign(jaNein(2 * I <= 16), { titel: 'Sicherung', frage: 'Reicht die 16-A-Sicherung für zwei Geräte?' }),
          tipps: ['Aus P = U · I folgt I = P : U.', 'Zwei Geräte parallel: Die Ströme addieren sich.'], weg: ['I=\\dfrac{' + gr[1] + '\\,\\text{W}}{230\\,\\text{V}}\\approx ' + fmt(I) + '\\,\\text{A}', '2\\cdot ' + fmt(I) + '\\,\\text{A}\\approx ' + fmt(2 * I) + '\\,\\text{A}' + (2 * I <= 16 ? '\\le' : '>') + '16\\,\\text{A}'] });
      }
    ]
  });

  /* ================= 2.6 Elektromagnetismus ================= */
  A.thema('2.6', {
    kurz: 'Ein stromdurchflossener Leiter ist von einem Magnetfeld umgeben (Oersted). Eine Spule wirkt wie ein Stabmagnet. Ihr Magnetfeld wird stärker mit größerer Stromstärke, mehr Windungen und einem Eisenkern: So entsteht ein Elektromagnet. Auf einen stromdurchflossenen Leiter im Magnetfeld wirkt eine Kraft (Lorentzkraft); ihre Richtung findet man mit der Drei-Finger-Regel. Im Elektromotor dreht diese Kraft eine Spule; der Kommutator (Polwender) polt den Strom jede halbe Drehung um.',
    beispiel: { aufgabe: 'Wie kann man einen Elektromagneten stärker machen?', loesung: 'Stromstärke erhöhen, mehr Windungen verwenden oder einen Eisenkern einsetzen.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'Welche Änderung macht einen Elektromagneten schwächer?', a: ['den Eisenkern herausnehmen', 'die Stromstärke erhöhen', 'mehr Windungen wickeln', 'einen dickeren Eisenkern nehmen'], t: 'Drei Dinge machen ihn stärker: Strom, Windungen, Eisenkern.', e: 'Ohne Eisenkern ist das Magnetfeld der Spule viel schwächer.' },
          { f: 'Was zeigte Oersted mit einer Kompassnadel neben einem Draht?', a: ['Ein stromdurchflossener Draht hat ein Magnetfeld.', 'Kupfer ist magnetisch.', 'Strom fließt nur im Magnetfeld.', 'Kompassnadeln leiten Strom.'], t: 'Die Nadel schlug nur aus, wenn Strom floss.', e: 'Um jeden stromdurchflossenen Leiter entsteht ein ringförmiges Magnetfeld.' },
          { f: 'Was passiert mit den Polen einer Spule, wenn man die Stromrichtung umkehrt?', a: ['Nord- und Südpol tauschen.', 'Die Spule verliert ihr Magnetfeld.', 'Das Feld wird stärker.', 'Nichts.'], t: 'Die Polung hängt von der Stromrichtung ab.', e: 'Bei umgekehrter Stromrichtung tauschen Nord- und Südpol.' },
          { f: 'Wo werden Elektromagnete zum Beispiel eingesetzt?', a: ['im Schrottkran, im Relais und in der Klingel', 'in Batterien', 'in Glühlampen', 'in Thermometern'], t: 'Man braucht einen Magneten, den man ein- und ausschalten kann.', e: 'Elektromagnete lassen sich schalten: Schrottkran, Relais, Türöffner, Klingel, Lautsprecher.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Wozu dient der Kommutator (Polwender) im Gleichstrommotor?', a: ['Er polt den Strom in der Spule jede halbe Drehung um, damit sie sich weiterdreht.', 'Er erzeugt die Spannung.', 'Er bremst den Motor.', 'Er kühlt die Spule.'], t: 'Ohne ihn würde die Spule in einer Stellung stehen bleiben.', e: 'Der Kommutator kehrt die Stromrichtung im richtigen Moment um. So zieht das Feld die Spule immer weiter.' },
          { f: 'Ein Leiter liegt im Feld eines Hufeisenmagneten. Es fließt Strom. Was passiert?', a: ['Der Leiter wird zur Seite bewegt (Lorentzkraft).', 'Der Leiter wird heiß und schmilzt.', 'Nichts.', 'Der Magnet verliert sein Feld.'], t: 'Strom im Magnetfeld erfährt eine Kraft.', e: 'Auf bewegte Ladungen im Magnetfeld wirkt die Lorentzkraft. Der Leiter wird ausgelenkt.' },
          { f: 'Wie kann man die Drehrichtung eines Gleichstrommotors umkehren?', a: ['die Anschlüsse der Spannungsquelle vertauschen', 'die Spannung erhöhen', 'einen größeren Magneten nehmen', 'gar nicht'], t: 'Die Kraft hängt von der Stromrichtung ab.', e: 'Bei umgekehrter Stromrichtung kehrt sich die Lorentzkraft um, der Motor dreht andersherum.' },
          { f: 'Welche Energieumwandlung findet im Elektromotor statt?', a: ['elektrische Energie → Bewegungsenergie', 'Bewegungsenergie → elektrische Energie', 'Wärme → elektrische Energie', 'Licht → Bewegungsenergie'], t: 'Der Motor treibt etwas an.', e: 'Der Motor wandelt elektrische Energie in Bewegungsenergie um (und etwas Wärme).' }
        ]);
      }
    ]
  });

  /* ================= 2.7 Induktion und Transformator ================= */
  A.thema('2.7', {
    kurz: 'Ändert sich das Magnetfeld in einer Spule, entsteht an ihren Enden eine Spannung: Induktion. Das geht, wenn man einen Magneten in der Spule bewegt oder einen Elektromagneten ein- und ausschaltet. Ein Generator dreht Spule und Magnet gegeneinander und erzeugt Wechselspannung. Ein Transformator hat zwei Spulen auf einem Eisenkern; mit Wechselspannung gilt: ' + m('\\frac{U_2}{U_1}=\\frac{N_2}{N_1}') + ' (N Windungszahlen). Die Stromstärken verhalten sich umgekehrt.',
    beispiel: { aufgabe: 'Ein Trafo hat 1000 Windungen primär und 50 sekundär. Primär liegen 230 V an. Wie groß ist U₂?', loesung: m('U_2=230\\,\\text{V}\\cdot\\frac{50}{1000}=11{,}5\\,\\text{V}') },
    arten: [
      function (st) {
        var N1 = aus([500, 600, 1000, 1200, 2000]), N2 = aus([25, 50, 100, 300, 3000, 6000]), U1 = aus([12, 24, 230]), U2 = U1 * N2 / N1;
        return rechne(st, { text: 'Ein Transformator wird an Wechselspannung angeschlossen. Wie groß ist die Sekundärspannung?', geg: [['N_1', N1, ''], ['N_2', N2, ''], ['U_1', U1, 'V']],
          formel: { liste: ['U_2=U_1\\cdot\\dfrac{N_2}{N_1}', 'U_2=U_1\\cdot\\dfrac{N_1}{N_2}', 'U_2=U_1\\cdot N_1\\cdot N_2'] },
          zwischen: [{ titel: 'Übersetzungsverhältnis', frage: 'Berechne N₂ : N₁.', praefix: '\\dfrac{N_2}{N_1}=', loesung: N2 / N1 }],
          ziel: { titel: 'Sekundärspannung', frage: 'Berechne U₂.', praefix: 'U_2=', loesung: U2, einheit: 'V' },
          tipps: ['Die Spannungen verhalten sich wie die Windungszahlen.', 'U₂ = U₁ · N₂ : N₁'], weg: ['U_2=' + U1 + '\\,\\text{V}\\cdot\\dfrac{' + N2 + '}{' + N1 + '}=' + fmt(U2) + '\\,\\text{V}'] });
      },
      function (st) {
        var N1 = aus([460, 920, 1150, 2300]), U2 = aus([5, 6, 9, 12, 23]), N2 = N1 * U2 / 230;
        return rechne(st, { text: 'Ein Netzteil soll aus 230 V eine Spannung von ' + U2 + ' V machen. Die Primärspule hat ' + N1 + ' Windungen. Wie viele Windungen braucht die Sekundärspule?',
          formel: { liste: ['N_2=N_1\\cdot\\dfrac{U_2}{U_1}', 'N_2=N_1\\cdot\\dfrac{U_1}{U_2}', 'N_2=\\dfrac{N_1}{U_1\\cdot U_2}'] },
          ziel: { titel: 'Windungszahl', frage: 'Berechne N₂.', praefix: 'N_2=', loesung: N2, rel: 0.01 },
          tipps: ['U₂ : U₁ = N₂ : N₁', 'N₂ = N₁ · U₂ : U₁'], weg: ['N_2=' + N1 + '\\cdot\\dfrac{' + U2 + '}{230}=' + fmt(N2) + ''] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Magnet liegt ruhig in einer Spule. Zeigt ein angeschlossenes Messgerät eine Spannung?', a: ['Nein, das Magnetfeld ändert sich nicht.', 'Ja, solange der Magnet in der Spule ist.', 'Ja, aber nur bei starken Magneten.', 'Nur bei Gleichstrom.'], t: 'Induktion braucht eine Änderung.', e: 'Nur bei einer Änderung des Magnetfelds in der Spule wird eine Spannung induziert.' },
          { f: 'Warum funktioniert ein Transformator nicht mit Gleichspannung?', a: ['Gleichstrom erzeugt ein konstantes Magnetfeld, das keine Spannung induziert.', 'Gleichspannung ist zu klein.', 'Der Eisenkern blockiert Gleichstrom.', 'Er funktioniert auch mit Gleichspannung.'], t: 'Induktion braucht ein sich änderndes Magnetfeld.', e: 'Nur Wechselstrom erzeugt ein ständig wechselndes Magnetfeld, das in der Sekundärspule eine Spannung induziert.' },
          { f: 'Wie kann man die Spannung eines Generators erhöhen?', a: ['schneller drehen oder mehr Windungen verwenden', 'langsamer drehen', 'den Magneten entfernen', 'dünnere Kabel nehmen'], t: 'Je schneller sich das Magnetfeld ändert, desto größer die Spannung.', e: 'Schnellere Drehung, mehr Windungen oder ein stärkerer Magnet erhöhen die induzierte Spannung.' },
          { f: 'Ein Trafo hat sekundär weniger Windungen als primär. Was gilt für den Strom?', a: ['Sekundär fließt ein größerer Strom als primär.', 'Sekundär fließt ein kleinerer Strom.', 'Die Ströme sind gleich.', 'Sekundär fließt kein Strom.'], t: 'Die Leistung bleibt (fast) gleich: U · I.', e: 'Weil U₂ kleiner ist, muss I₂ größer sein, damit U₁ · I₁ ≈ U₂ · I₂ gilt. So arbeiten Schweißtrafos.' }
        ]);
      }
    ]
  });

  /* ================= 2.8 Kraftwerke und Energieversorgung ================= */
  A.thema('2.8', {
    kurz: 'In den meisten Kraftwerken treibt eine Turbine einen Generator an (Kohle, Gas, Kernenergie, Wasser, Wind). Photovoltaik erzeugt Strom direkt aus Licht. Elektrische Energie wird mit Hochspannung übertragen: Bei gleicher Leistung ' + m('P=U\\cdot I') + ' ist der Strom dann klein, und die Verluste in der Leitung ' + m('P_V=I^2\\cdot R') + ' sind gering. Erneuerbare Energien (Wind, Sonne, Wasser, Biomasse) verursachen im Betrieb kaum CO₂, sind aber nicht immer verfügbar; man braucht Speicher und Netze.',
    beispiel: { aufgabe: 'Eine Leitung (R = 5 Ω) überträgt 100 kW. Wie groß sind die Verluste bei 10 kV?', loesung: m('I=\\frac{100\\,000\\,\\text{W}}{10\\,000\\,\\text{V}}=10\\,\\text{A},\\ P_V=10^2\\cdot 5\\,\\text{W}=500\\,\\text{W}') },
    arten: [
      function (st) {
        var Pk = aus([50, 100, 200, 500]), Uk = aus([0.4, 1, 10, 20, 110]), R = aus([2, 4, 5, 8, 10]), I = Pk * 1000 / (Uk * 1000), PV = I * I * R;
        return rechne(st, { text: 'Über eine Leitung mit dem Widerstand ' + R + ' Ω werden ' + Pk + ' kW bei einer Spannung von ' + tt(Uk) + ' kV übertragen. Wie groß ist die Verlustleistung in der Leitung?',
          zwischen: [{ titel: 'Stromstärke', frage: 'Berechne die Stromstärke I = P : U.', praefix: 'I=', loesung: I, einheit: 'A' }],
          ziel: { titel: 'Verlustleistung', frage: 'Berechne P_V = I² · R.', praefix: 'P_V=', loesung: PV, einheit: 'W' },
          tipps: ['Rechne kW in W und kV in V um.', 'P_V = I² · R'], weg: ['I=\\dfrac{' + Pk * 1000 + '\\,\\text{W}}{' + tz(Uk * 1000) + '\\,\\text{V}}=' + fmt(I) + '\\,\\text{A}', 'P_V=' + fmt(I) + '^2\\cdot ' + R + '\\,\\text{W}\\approx ' + fmt(PV) + '\\,\\text{W}'] });
      },
      function (st) {
        var e1 = aus([35, 40, 45]), e2 = aus([90, 92, 95]), e3 = aus([85, 90, 95]), ges = e1 * e2 * e3 / 1e4;
        return rechne(st, { text: 'Ein Kraftwerk hat einen Wirkungsgrad von ' + e1 + ' %, die Übertragung im Netz ' + e2 + ' %, ein Elektromotor beim Kunden ' + e3 + ' %. Wie groß ist der Gesamtwirkungsgrad?',
          formel: { titel: 'Kette', frage: 'Wie berechnet man den Gesamtwirkungsgrad einer Kette?', liste: ['\\eta=\\eta_1\\cdot\\eta_2\\cdot\\eta_3', '\\eta=\\eta_1+\\eta_2+\\eta_3', '\\eta=\\dfrac{\\eta_1+\\eta_2+\\eta_3}{3}'] },
          ziel: { titel: 'Gesamtwirkungsgrad', frage: 'Gib η in Prozent an.', praefix: '\\eta=', loesung: ges, einheit: '%' },
          tipps: ['Die Wirkungsgrade werden multipliziert (als Dezimalzahlen).', tt(e1 / 100) + ' · ' + tt(e2 / 100) + ' · ' + tt(e3 / 100)], weg: ['\\eta=' + tz(e1 / 100) + '\\cdot ' + tz(e2 / 100) + '\\cdot ' + tz(e3 / 100) + '\\approx ' + fmt(ges / 100) + '=' + fmt(ges) + '\\,\\%'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Warum überträgt man elektrische Energie über weite Strecken mit Hochspannung?', a: ['Bei hoher Spannung ist der Strom klein, die Leitungsverluste sind gering.', 'Hochspannung ist ungefährlicher.', 'Hochspannung braucht keine Kabel.', 'Weil Kraftwerke nur Hochspannung erzeugen können.'], t: 'P_V = I² · R', e: 'Für dieselbe Leistung braucht man bei 10-facher Spannung nur ein Zehntel des Stroms. Die Verluste sinken auf ein Hundertstel.' },
          { f: 'Welches Kraftwerk nutzt eine erneuerbare Energiequelle?', a: ['Windkraftanlage', 'Braunkohlekraftwerk', 'Gaskraftwerk', 'Kernkraftwerk'], t: 'Erneuerbar heißt: Die Quelle erschöpft sich nicht.', e: 'Wind, Sonne, Wasser und Biomasse sind erneuerbar. Kohle, Gas und Uran sind begrenzt.' },
          { f: 'Was ist ein Nachteil von Wind- und Solarstrom?', a: ['Sie stehen nicht immer zur Verfügung, man braucht Speicher.', 'Sie verursachen viel CO₂.', 'Sie erzeugen radioaktiven Abfall.', 'Sie funktionieren nur mit Hochspannung.'], t: 'Denke an Nacht und Windstille.', e: 'Die Erzeugung schwankt mit Wetter und Tageszeit. Speicher und gut ausgebaute Netze gleichen das aus.' },
          { f: 'Was haben Kohle-, Gas- und Kernkraftwerke gemeinsam?', a: ['Wasserdampf treibt eine Turbine an, die einen Generator dreht.', 'Sie wandeln Licht direkt in Strom um.', 'Sie sind CO₂-frei.', 'Sie haben keinen Generator.'], t: 'Woher kommt die Bewegung für den Generator?', e: 'In allen drei Kraftwerken wird Wasser verdampft. Der Dampf treibt eine Turbine und diese den Generator.' }
        ]);
      }
    ]
  });

  /* ================= 2.9 Atomkern und Strahlungsarten ================= */
  var ALPHA = [['Ra', 'Radium', 88, 226, 'Rn'], ['U', 'Uran', 92, 238, 'Th'], ['Po', 'Polonium', 84, 210, 'Pb'], ['Rn', 'Radon', 86, 222, 'Po'], ['Am', 'Americium', 95, 241, 'Np']];
  var BETA = [['C', 'Kohlenstoff', 6, 14, 'N'], ['Sr', 'Strontium', 38, 90, 'Y'], ['Cs', 'Cäsium', 55, 137, 'Ba'], ['I', 'Iod', 53, 131, 'Xe'], ['Co', 'Cobalt', 27, 60, 'Ni']];
  function nuk(sym, Z, Am) { return '{}^{' + Am + '}_{' + Z + '}\\text{' + sym + '}'; }
  A.thema('2.9', {
    kurz: 'Ein Atom besteht aus Kern und Hülle. Der Kern enthält Z Protonen (Ordnungszahl, bestimmt das Element) und N Neutronen; die Massenzahl ist ' + m('A=Z+N') + '. Schreibweise: ' + m('{}^{14}_{6}\\text{C}') + '. Isotope haben gleich viele Protonen, aber verschieden viele Neutronen. Instabile Kerne zerfallen: α-Strahlung (Heliumkern, A − 4, Z − 2), β⁻-Strahlung (Elektron aus dem Kern, Z + 1), γ-Strahlung (energiereiche elektromagnetische Strahlung, A und Z bleiben).',
    beispiel: { aufgabe: 'Radium-226 (Z = 88) ist ein α-Strahler. Welcher Kern entsteht?', loesung: m('{}^{226}_{88}\\text{Ra}\\to{}^{222}_{86}\\text{Rn}+{}^{4}_{2}\\text{He}') + ', es entsteht Radon-222.' },
    arten: [
      function (st) {
        var x = aus(ALPHA.concat(BETA));
        return rechne(st, { text: 'Gib die Zusammensetzung des Kerns an.', gegeben: nuk(x[0], x[2], x[3]),
          zwischen: [{ titel: 'Protonen', frage: 'Wie viele Protonen hat der Kern?', praefix: 'Z=', loesung: x[2], genau: true }],
          ziel: { titel: 'Neutronen', frage: 'Wie viele Neutronen hat der Kern?', praefix: 'N=', loesung: x[3] - x[2], genau: true },
          tipps: ['Unten steht die Ordnungszahl Z (Protonen), oben die Massenzahl A (Protonen + Neutronen).', 'N = A − Z'], weg: ['N=' + x[3] + '-' + x[2] + '=' + (x[3] - x[2])] });
      },
      function (st) {
        var alpha = muenze(), x = aus(alpha ? ALPHA : BETA), Z2 = alpha ? x[2] - 2 : x[2] + 1, A2 = alpha ? x[3] - 4 : x[3];
        return rechne(st, { text: x[1] + '-' + x[3] + ' ist ein ' + (alpha ? 'α' : 'β⁻') + '-Strahler. Welcher Kern entsteht? Gib Massenzahl und Ordnungszahl des Tochterkerns an.', gegeben: nuk(x[0], x[2], x[3]) + '\\to{}^{A}_{Z}\\text{' + x[4] + '}+' + (alpha ? '{}^{4}_{2}\\text{He}' : '{}^{0}_{-1}\\text{e}'),
          zwischen: [{ titel: 'Was wird ausgesandt?', frage: 'Was verlässt den Kern?', wahl: textWahl(['ein Heliumkern (2 Protonen, 2 Neutronen)', 'ein Elektron (ein Neutron wird zum Proton)', 'nur Energie (Photon)'], alpha ? 0 : 1) }],
          ziel: [{ titel: 'Massenzahl', frage: 'Gib die Massenzahl A des Tochterkerns an.', praefix: 'A=', loesung: A2, genau: true }, { titel: 'Ordnungszahl', frage: 'Gib die Ordnungszahl Z an.', praefix: 'Z=', loesung: Z2, genau: true }],
          tipps: [alpha ? 'Beim α-Zerfall: A − 4, Z − 2.' : 'Beim β⁻-Zerfall: A bleibt, Z + 1.', 'Oben und unten müssen die Summen auf beiden Seiten gleich sein.'],
          weg: [nuk(x[0], x[2], x[3]) + '\\to' + nuk(x[4], Z2, A2) + '+' + (alpha ? '{}^{4}_{2}\\text{He}' : '{}^{0}_{-1}\\text{e}')] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Strahlung wird schon von einem Blatt Papier abgeschirmt?', a: ['α-Strahlung', 'β-Strahlung', 'γ-Strahlung', 'Röntgenstrahlung'], t: 'Die schweren Heliumkerne geben ihre Energie schnell ab.', e: 'α-Strahlung hat in Luft nur wenige Zentimeter Reichweite und wird von Papier gestoppt.' },
          { f: 'Welche Strahlung braucht dicke Bleiplatten zur Abschirmung?', a: ['γ-Strahlung', 'α-Strahlung', 'β-Strahlung', 'Schall'], t: 'Sie ist elektromagnetische Strahlung ohne Ladung.', e: 'γ-Strahlung ist sehr durchdringend; sie wird durch Blei oder Beton nur abgeschwächt.' },
          { f: 'Was haben Isotope eines Elements gemeinsam?', a: ['die gleiche Anzahl Protonen', 'die gleiche Anzahl Neutronen', 'die gleiche Massenzahl', 'die gleiche Halbwertszeit'], t: 'Das Element wird durch die Ordnungszahl bestimmt.', e: 'Isotope haben gleich viele Protonen, aber unterschiedlich viele Neutronen (z. B. C-12 und C-14).' },
          { f: 'Was passiert beim β⁻-Zerfall im Kern?', a: ['Ein Neutron wandelt sich in ein Proton um, ein Elektron wird ausgesandt.', 'Ein Proton verlässt den Kern.', 'Zwei Protonen und zwei Neutronen verlassen den Kern.', 'Ein Elektron aus der Hülle fällt in den Kern.'], t: 'Die Ordnungszahl steigt um 1.', e: 'n → p + e⁻ (+ Antineutrino). Die Massenzahl bleibt gleich, Z steigt um 1.' }
        ]);
      }
    ]
  });

  /* ================= 2.10 Halbwertszeit ================= */
  var NUKLIDE = [['Iod-131', 8, 'Tage'], ['Cobalt-60', 5.3, 'Jahre'], ['Cäsium-137', 30, 'Jahre'], ['Radon-222', 3.8, 'Tage'], ['Kohlenstoff-14', 5730, 'Jahre'], ['Technetium-99m', 6, 'Stunden']];
  A.thema('2.10', {
    kurz: 'Radioaktive Kerne zerfallen zufällig. Die Halbwertszeit T ist die Zeit, nach der die Hälfte der Kerne zerfallen ist. Nach 2 T ist noch ein Viertel übrig, nach 3 T ein Achtel: ' + m('N=N_0\\cdot\\left(\\tfrac12\\right)^{n}') + ' mit ' + m('n=\\frac{t}{T}') + '. Die Aktivität (Zerfälle pro Sekunde, Einheit Becquerel, Bq) nimmt genauso ab. Mit C-14 (T = 5730 Jahre) bestimmt man das Alter von Funden.',
    beispiel: { aufgabe: 'Eine Probe Iod-131 (T = 8 Tage) hat die Aktivität 800 Bq. Wie groß ist sie nach 24 Tagen?', loesung: '24 Tage sind 3 Halbwertszeiten: ' + m('800\\cdot\\tfrac18\\,\\text{Bq}=100\\,\\text{Bq}') + '.' },
    arten: [
      function (st) {
        var x = aus(NUKLIDE), n = ganz(1, 5), A0 = aus([800, 1600, 3200, 6400, 12800]), Ar = A0 / Math.pow(2, n), t = runde(n * x[1], 1);
        return rechne(st, { text: 'Eine Probe ' + x[0] + ' (Halbwertszeit ' + tt(x[1]) + ' ' + x[2] + ') hat die Aktivität ' + tt(A0) + ' Bq. Wie groß ist die Aktivität nach ' + tt(t) + ' ' + x[2] + '?',
          zwischen: [{ titel: 'Anzahl Halbwertszeiten', frage: 'Wie viele Halbwertszeiten sind vergangen?', praefix: 'n=', loesung: n, genau: true }],
          ziel: { titel: 'Aktivität', frage: 'Halbiere entsprechend oft.', praefix: 'A=', loesung: Ar, einheit: 'Bq', genau: true },
          tipps: ['n = t : T', 'Nach jeder Halbwertszeit halbiert sich die Aktivität.'], weg: ['n=' + tz(t) + ':' + tz(x[1]) + '=' + n, 'A=' + tz(A0) + '\\cdot\\left(\\tfrac12\\right)^{' + n + '}\\,\\text{Bq}=' + tz(Ar) + '\\,\\text{Bq}'] });
      },
      function (st) {
        var x = aus(NUKLIDE), n = ganz(2, 6), anteil = Math.pow(2, n), t = n * x[1];
        return rechne(st, { text: 'Nach welcher Zeit ist von ' + x[0] + ' (T = ' + tt(x[1]) + ' ' + x[2] + ') nur noch 1/' + anteil + ' der Kerne übrig?',
          zwischen: [{ titel: 'Anzahl Halbwertszeiten', frage: 'Wie oft muss man halbieren, um auf 1/' + anteil + ' zu kommen?', praefix: 'n=', loesung: n, genau: true }],
          ziel: { titel: 'Zeit', frage: 'Wie lange dauert das?', praefix: 't=', loesung: t, einheit: x[2] },
          tipps: ['1/2, 1/4, 1/8, 1/16, … zähle die Halbierungen.', 't = n · T'], weg: ['\\tfrac{1}{' + anteil + '}=\\left(\\tfrac12\\right)^{' + n + '}', 't=' + n + '\\cdot ' + tz(x[1]) + '=' + fmt(t) + '\\,\\text{' + x[2] + '}'] });
      },
      function (st) {                          /* Halbwertszeit aus der Zerfallskurve */
        var T = aus([2, 3, 4, 5, 6]), N0 = 100, tmax = 4 * T;
        var bild = B.diagramm({ x: [0, tmax], y: [0, 100], dx: T / (T % 2 ? 1 : 2), dy: 25, xName: 't in min', yName: 'A in %', kurven: [{ f: function (t) { return N0 * Math.pow(0.5, t / T); } }] });
        return rechne(st, { text: 'Das Diagramm zeigt, wie die Aktivität einer Probe abnimmt (in Prozent des Anfangswerts). Bestimme die Halbwertszeit.', bild: bild,
          zwischen: [{ titel: 'Hälfte', frage: 'Bei welchem Prozentwert liest du ab?', praefix: 'A=', loesung: 50, einheit: '%', genau: true }],
          ziel: { titel: 'Halbwertszeit ablesen', frage: 'Nach wie vielen Minuten ist die Aktivität auf die Hälfte gesunken?', praefix: 'T=', loesung: T, einheit: 'min', rel: 0.08 },
          tipps: ['Gehe bei 50 % waagerecht zur Kurve und dann senkrecht nach unten.', 'Kontrolle: Bei 25 % ist die doppelte Zeit vergangen.'], weg: ['T\\approx ' + T + '\\,\\text{min}'] });
      }
    ]
  });

  /* ================= 2.11 Strahlenschutz ================= */
  A.thema('2.11', {
    kurz: 'Ionisierende Strahlung kann Zellen und das Erbgut schädigen. Die Wirkung auf den Menschen gibt man als Dosis in Sievert (Sv) an; in Deutschland erhält jeder im Jahr etwa 2 bis 4 mSv aus natürlichen und medizinischen Quellen. Schutzregeln: Abstand halten (bei punktförmigen Quellen sinkt die Strahlung mit dem Quadrat des Abstands), abschirmen, Aufenthaltsdauer kurz halten, Strahler nicht in den Körper aufnehmen. Ein Geiger-Müller-Zählrohr zählt Impulse; von jeder Messung zieht man die Nullrate (Umgebungsstrahlung) ab.',
    beispiel: { aufgabe: 'In 1 m Abstand misst man 80 Impulse pro Minute (ohne Nullrate). Wie viele sind es in 2 m Abstand?', loesung: 'Doppelter Abstand: ein Viertel. ' + m('80:4=20') + ' Impulse pro Minute.' },
    arten: [
      function (st) {
        var Z1 = aus([400, 800, 1200, 1600, 3600]), k = aus([2, 3, 4]), Z2 = Z1 / (k * k);
        return rechne(st, { text: 'Eine punktförmige γ-Quelle erzeugt in 50 cm Abstand ' + Z1 + ' Impulse pro Minute (Nullrate schon abgezogen). Wie viele sind es in ' + (50 * k) + ' cm Abstand?',
          zwischen: [{ titel: 'Abstandsfaktor', frage: 'Um welchen Faktor wächst der Abstand?', loesung: k, genau: true }],
          ziel: { titel: 'Zählrate', frage: 'Die Zählrate sinkt mit dem Quadrat des Faktors.', praefix: 'Z=', loesung: Z2, einheit: '1/min', rel: 0.01 },
          tipps: ['Abstandsgesetz: k-facher Abstand → 1/k² der Strahlung.', Z1 + ' : ' + (k * k)], weg: ['Z=\\dfrac{' + Z1 + '}{' + k + '^2}\\,\\tfrac{1}{\\text{min}}=' + fmt(Z2) + '\\,\\tfrac{1}{\\text{min}}'] });
      },
      function (st) {
        var N0 = ganz(15, 30), Zm = ganz(80, 400), t = aus([1, 2, 5]), mess = Zm * t + N0 * t;
        return rechne(st, { text: 'Ein Zählrohr misst ohne Präparat eine Nullrate von ' + N0 + ' Impulsen pro Minute. Mit Präparat zählt es in ' + t + ' min insgesamt ' + mess + ' Impulse. Wie groß ist die Zählrate des Präparats allein?',
          zwischen: [{ titel: 'Zählrate gesamt', frage: 'Berechne die gemessene Zählrate pro Minute.', praefix: 'Z_\\text{ges}=', loesung: mess / t, einheit: '1/min', genau: true }],
          ziel: { titel: 'Nullrate abziehen', frage: 'Ziehe die Nullrate ab.', praefix: 'Z=', loesung: Zm, einheit: '1/min', genau: true },
          tipps: ['Erst auf eine Minute umrechnen.', 'Dann die Nullrate (Umgebungsstrahlung) abziehen.'], weg: ['Z_\\text{ges}=' + mess + ':' + t + '=' + (mess / t), 'Z=' + (mess / t) + '-' + N0 + '=' + Zm + '\\,\\tfrac{1}{\\text{min}}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Maßnahme gehört nicht zu den Grundregeln des Strahlenschutzes?', a: ['die Quelle mit der Hand näher heranholen', 'Abstand halten', 'abschirmen', 'Aufenthaltsdauer begrenzen'], t: 'Die drei A: Abstand, Abschirmung, Aufenthaltsdauer.', e: 'Abstand, Abschirmung und kurze Aufenthaltsdauer schützen. Präparate fasst man nur mit Zange an.' },
          { f: 'Was misst ein Geiger-Müller-Zählrohr?', a: ['die Anzahl ionisierender Teilchen oder Quanten, die es treffen', 'die Temperatur einer Probe', 'die Halbwertszeit direkt', 'die Masse eines Kerns'], t: 'Jedes Teilchen löst einen Impuls aus.', e: 'Die Strahlung ionisiert das Gas im Rohr; jedes Ereignis erzeugt einen Stromimpuls, der gezählt wird.' },
          { f: 'Woher kommt die Nullrate, die ein Zählrohr auch ohne Präparat misst?', a: ['aus natürlicher Strahlung (Boden, Luft, Weltall, Baustoffe)', 'aus der Batterie des Geräts', 'aus dem Handy', 'Sie ist ein Messfehler ohne Ursache.'], t: 'Strahlung ist überall um uns herum.', e: 'Radon in der Luft, Gestein, Baustoffe und kosmische Strahlung erzeugen eine natürliche Umgebungsstrahlung.' },
          { f: 'Warum ist ein α-Strahler im Körper (z. B. eingeatmet) besonders gefährlich?', a: ['Die α-Teilchen geben ihre ganze Energie auf kleinstem Raum an Zellen ab.', 'α-Strahlung ist sehr durchdringend.', 'α-Strahlung wird im Körper zu γ-Strahlung.', 'Er ist gar nicht gefährlich.'], t: 'Außen schützt schon die Haut.', e: 'α-Teilchen ionisieren sehr stark. Im Körper treffen sie direkt lebende Zellen, z. B. in der Lunge.' }
        ]);
      }
    ]
  });

  /* ================= 2.12 Kernspaltung ================= */
  A.thema('2.12', {
    kurz: 'Trifft ein langsames Neutron einen Uran-235-Kern, spaltet er sich in zwei mittelschwere Kerne. Dabei werden 2 bis 3 Neutronen und viel Energie frei. Die Neutronen können weitere Kerne spalten: Kettenreaktion. Im Kernkraftwerk wird sie gesteuert: Der Moderator (Wasser) bremst die Neutronen, Steuerstäbe fangen überzählige Neutronen ein. Die Energie erhitzt Wasser, der Dampf treibt Turbine und Generator. Problem: radioaktive Abfälle, die sehr lange sicher gelagert werden müssen. Bei der Kernfusion (Sonne) verschmelzen leichte Kerne.',
    beispiel: { aufgabe: 'Jede Spaltung setzt 3 Neutronen frei, die alle weitere Kerne spalten. Wie viele Spaltungen gibt es in der 4. Generation?', loesung: m('1,\\ 3,\\ 9,\\ 27') + ' – in der 4. Generation 27 Spaltungen.' },
    arten: [
      function (st) {
        var k = aus([2, 3]), n = ganz(3, 8), z = Math.pow(k, n - 1);
        return rechne(st, { text: 'Bei einer ungesteuerten Kettenreaktion löst jede Spaltung ' + k + ' neue Spaltungen aus. Die erste Generation ist eine Spaltung. Wie viele Spaltungen gibt es in der ' + n + '. Generation?',
          zwischen: [{ titel: 'Zweite Generation', frage: 'Wie viele Spaltungen hat die 2. Generation?', loesung: k, genau: true }],
          ziel: { titel: 'Generation ' + n, frage: 'Berechne die Anzahl in der ' + n + '. Generation.', loesung: z, genau: true },
          tipps: ['Von Generation zu Generation wird mit ' + k + ' multipliziert.', 'Anzahl = ' + k + '^(n − 1)'], weg: [k + '^{' + (n - 1) + '}=' + z] });
      },
      function (st) {
        var gU = aus([1, 5, 10, 100]), EU = 8.2e10 * gU, kohle = EU / 3e7;
        return rechne(st, { text: 'Bei der vollständigen Spaltung von 1 g Uran-235 werden etwa 8,2 · 10¹⁰ J frei. Beim Verbrennen von 1 kg Steinkohle sind es etwa 3 · 10⁷ J. Wie viel Kohle liefert so viel Energie wie ' + gU + ' g Uran-235?',
          zwischen: [{ titel: 'Energie aus Uran', frage: 'Wie viel Energie liefern ' + gU + ' g Uran-235?', praefix: 'E=', loesung: EU, einheit: 'J' }],
          ziel: { titel: 'Kohlemenge', frage: 'Wie viele Kilogramm Kohle sind das?', praefix: 'm=', loesung: kohle, einheit: 'kg' },
          tipps: ['Energie aus Uran: ' + gU + ' · 8,2 · 10¹⁰ J', 'Teile durch 3 · 10⁷ J pro kg Kohle.'], weg: ['E=' + fmt(EU) + '\\,\\text{J}', 'm=\\dfrac{' + fmt(EU) + '}{3\\cdot 10^{7}}\\,\\text{kg}\\approx ' + fmt(kohle) + '\\,\\text{kg}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wozu dienen die Steuerstäbe in einem Kernreaktor?', a: ['Sie fangen Neutronen ein und regeln so die Kettenreaktion.', 'Sie beschleunigen die Neutronen.', 'Sie kühlen das Wasser.', 'Sie erzeugen den Strom.'], t: 'Die Kettenreaktion hängt an der Zahl der Neutronen.', e: 'Steuerstäbe (z. B. aus Cadmium oder Bor) absorbieren Neutronen. Fährt man sie ein, läuft die Reaktion langsamer.' },
          { f: 'Welche Aufgabe hat der Moderator (meist Wasser) im Reaktor?', a: ['Er bremst schnelle Neutronen ab, damit sie Uran-235 spalten können.', 'Er fängt alle Neutronen ein.', 'Er schirmt die Strahlung nach außen ab.', 'Er erzeugt Neutronen.'], t: 'Uran-235 wird am besten von langsamen Neutronen gespalten.', e: 'Bei Stößen mit den Wasserstoffkernen des Wassers verlieren die Neutronen Energie.' },
          { f: 'Was ist der Unterschied zwischen Kernspaltung und Kernfusion?', a: ['Bei der Spaltung zerfallen schwere Kerne, bei der Fusion verschmelzen leichte Kerne.', 'Bei der Fusion zerfallen schwere Kerne.', 'Es gibt keinen Unterschied.', 'Nur bei der Spaltung wird Energie frei.'], t: 'Denke an Uran und an die Sonne.', e: 'Spaltung: Uran-Kerne werden geteilt. Fusion: In der Sonne verschmelzen Wasserstoffkerne zu Helium. Beide setzen Energie frei.' },
          { f: 'Was ist ein großes Problem der Kernenergie?', a: ['Radioaktive Abfälle müssen sehr lange sicher gelagert werden.', 'Sie erzeugt im Betrieb viel CO₂.', 'Sie braucht sehr viel Uran pro Tag.', 'Sie funktioniert nur bei Wind.'], t: 'Manche Spaltprodukte haben sehr lange Halbwertszeiten.', e: 'Hochradioaktive Abfälle strahlen Zehntausende Jahre. Ein Endlager muss sie so lange sicher einschließen.' }
        ]);
      }
    ]
  });
  void ganzzahl; void NKG;

  /* ================= Ergänzung 22.12.2026 (KLP Physik GE, Energie): Wärme und spezifische Wärmekapazität ================= */
  A.THEMEN['2.1'].kurz += ' <b>Wärme:</b> Um einen Stoff der Masse m um ΔT zu erwärmen, braucht man die Energie ' + m('Q=c\\cdot m\\cdot\\Delta T') + '. Die spezifische Wärmekapazität c gibt an, wie viel Energie 1 kg um 1 K erwärmt (Wasser: ' + m('c=4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}') + ').';
  A.THEMEN['2.1'].arten.push(function (st) {
    var stoff = aus([['Wasser', 4.19], ['Eisen', 0.45], ['Aluminium', 0.90], ['Kupfer', 0.38], ['Öl', 1.97]]), mm = aus([0.5, 1, 1.5, 2, 2.5, 3, 5]), T1 = ganz(10, 25), T2 = T1 + ganz(2, 8) * 10, dT = T2 - T1, Q = stoff[1] * mm * dT;
    return rechne(st, { text: tt(mm) + ' kg ' + stoff[0] + ' werden von ' + T1 + ' °C auf ' + T2 + ' °C erwärmt. Wie viel Energie ist dafür nötig?',
      geg: [['m', mm, 'kg'], ['c', tz(stoff[1]), 'kJ/(kg·K)']],
      formel: { liste: ['Q=c\\cdot m\\cdot\\Delta T', 'Q=\\dfrac{c\\cdot m}{\\Delta T}', 'Q=m\\cdot g\\cdot h'] },
      zwischen: [{ titel: 'Temperaturänderung', frage: 'Berechne ΔT in K.', praefix: '\\Delta T=', loesung: dT, einheit: 'K' }],
      ziel: { titel: 'Energie', frage: 'Berechne Q in kJ.', praefix: 'Q=', loesung: Q, einheit: 'kJ' },
      tipps: ['Eine Temperaturdifferenz von 1 °C ist 1 K.', 'Q = ' + tz(stoff[1]) + ' · ' + tz(mm) + ' · ' + dT + ' kJ'],
      weg: ['\\Delta T=' + T2 + '\\,°\\text{C}-' + T1 + '\\,°\\text{C}=' + dT + '\\,\\text{K}', 'Q=' + tz(stoff[1]) + '\\cdot ' + tz(mm) + '\\cdot ' + dT + '\\,\\text{kJ}\\approx ' + fmt(Q) + '\\,\\text{kJ}'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
