/* Aufgaben Physik – Q1 Grundkurs: Q1.1 bis Q1.19.
   Grundlage: Schulinterner Lehrplan Physik SII der Schule (2023), Unterrichtsvorhaben I bis VI der Qualifikationsphase. */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, S = H.schritt, aufgabe = H.aufgabe,
      fmt = P.fmt, tz = P.tz, tt = P.tt, jaNein = P.jaNein, textWahl = P.textWahl, rechne = P.rechne, quiz = P.quiz, K = P.K;
  var MS = '\\,\\tfrac{\\text{m}}{\\text{s}}', PI = Math.PI, e = K.e, me = K.me, h = K.h, c = 3e8, eps0 = K.eps0;
  function rad(w) { return w * PI / 180; }
  function grad(x) { return x * 180 / PI; }

  /* ================= Q1.1 Federpendel ================= */
  A.thema('Q1.1', {
    kurz: 'Eine harmonische Schwingung entsteht, wenn die rücktreibende Kraft proportional zur Auslenkung ist (' + m('F=-D\\,y') + '). Elongation ' + m('y(t)=\\hat y\\,\\sin(\\omega t)') + ' mit Amplitude ' + m('\\hat y') + ', ' + m('\\omega=\\frac{2\\pi}{T}=2\\pi f') + '. Federpendel: ' + m('T=2\\pi\\sqrt{\\frac{m}{D}}') + ' (unabhängig von der Amplitude). Energie pendelt zwischen Spannenergie und Bewegungsenergie: ' + m('\\tfrac12 D\\hat y^2=\\tfrac12 m v_\\text{max}^2') + ', also ' + m('v_\\text{max}=\\hat y\\,\\omega') + '.',
    beispiel: { aufgabe: 'Ein Körper (200 g) hängt an einer Feder mit D = 20 N/m. Wie groß ist die Periodendauer?', loesung: m('T=2\\pi\\sqrt{\\frac{0{,}2}{20}}\\,\\text{s}\\approx 0{,}63\\,\\text{s}') },
    arten: [
      function (st) {
        var mg = aus([50, 100, 200, 250, 400, 500]), D = aus([5, 10, 20, 25, 40, 50]), T = 2 * PI * Math.sqrt(mg / 1000 / D);
        return rechne(st, { text: 'Ein Körper hängt an einer Schraubenfeder und schwingt. Berechne Periodendauer und Frequenz.', geg: [['m', mg, 'g'], ['D', D, 'N/m']],
          formel: { liste: ['T=2\\pi\\sqrt{\\dfrac{m}{D}}', 'T=2\\pi\\sqrt{\\dfrac{D}{m}}', 'T=2\\pi\\,m\\,D'] },
          zwischen: [{ titel: 'Periodendauer', frage: 'Berechne T (m in kg).', praefix: 'T=', loesung: T, einheit: 's' }],
          ziel: { titel: 'Frequenz', frage: 'Berechne f = 1 : T.', praefix: 'f=', loesung: 1 / T, einheit: 'Hz' },
          tipps: ['m in kg einsetzen: ' + mg + ' g = ' + tt(mg / 1000) + ' kg.', 'f = 1 : T'], weg: ['T=2\\pi\\sqrt{\\dfrac{' + tz(mg / 1000) + '}{' + D + '}}\\,\\text{s}\\approx ' + fmt(T) + '\\,\\text{s}', 'f\\approx ' + fmt(1 / T) + '\\,\\text{Hz}'] });
      },
      function (st) {
        var mg = aus([100, 200, 300, 500]), T = aus([0.4, 0.5, 0.8, 1, 1.2]), mm = mg / 1000, D = 4 * PI * PI * mm / (T * T);
        return rechne(st, { text: 'Ein Körper mit ' + mg + ' g schwingt an einer Feder mit der Periodendauer ' + tt(T) + ' s. Wie groß ist die Federkonstante?',
          formel: { titel: 'Umstellen', frage: 'Welche Formel erhält man für D?', liste: ['D=\\dfrac{4\\pi^2\\,m}{T^2}', 'D=\\dfrac{T^2}{4\\pi^2\\,m}', 'D=\\dfrac{2\\pi\\,m}{T}'] },
          ziel: { titel: 'Federkonstante', frage: 'Berechne D.', praefix: 'D=', loesung: D, einheit: 'N/m' },
          tipps: ['T = 2π√(m/D) quadrieren und nach D auflösen.', 'm in kg einsetzen.'], weg: ['D=\\dfrac{4\\pi^2\\cdot ' + tz(mm) + '}{' + tz(T) + '^2}\\,\\tfrac{\\text{N}}{\\text{m}}\\approx ' + fmt(D) + '\\,\\tfrac{\\text{N}}{\\text{m}}'] });
      },
      function (st) {
        var y = aus([2, 3, 4, 5, 8]), T = aus([0.5, 0.8, 1, 1.6, 2]), t = runde(T * aus([0.1, 0.15, 0.3, 0.35, 0.6, 0.7, 0.9]), 3), om = 2 * PI / T, yt = y * Math.sin(om * t), frageV = muenze();
        if (frageV) return rechne(st, { text: 'Ein Federpendel schwingt mit der Amplitude ' + y + ' cm und der Periodendauer ' + tt(T) + ' s. Wie groß ist seine größte Geschwindigkeit?',
          zwischen: [{ titel: 'Kreisfrequenz', frage: 'Berechne ω = 2π : T.', praefix: '\\omega=', loesung: om, einheit: '1/s' }],
          ziel: { titel: 'Maximalgeschwindigkeit', frage: 'Berechne v_max = ŷ · ω in m/s.', praefix: 'v_\\text{max}=', loesung: y / 100 * om, einheit: 'm/s' },
          tipps: ['Die größte Geschwindigkeit hat der Körper beim Durchgang durch die Ruhelage.', 'v_max = ŷ · ω, ŷ in m.'], weg: ['\\omega\\approx ' + fmt(om) + '\\,\\tfrac1{\\text{s}}', 'v_\\text{max}=' + tz(y / 100) + '\\cdot ' + fmt(om) + MS + '\\approx ' + fmt(y / 100 * om) + MS] });
        return rechne(st, { text: 'Für ein Federpendel gilt y(t) = ŷ · sin(ωt) mit ŷ = ' + y + ' cm und T = ' + tt(T) + ' s. Wie groß ist die Elongation zum Zeitpunkt t = ' + tt(t) + ' s?',
          zwischen: [{ titel: 'Kreisfrequenz', frage: 'Berechne ω = 2π : T.', praefix: '\\omega=', loesung: om, einheit: '1/s' }],
          ziel: { titel: 'Elongation', frage: 'Berechne y(t) (Taschenrechner im Bogenmaß, RAD).', praefix: 'y=', loesung: yt, einheit: 'cm', rel: 0.03 },
          tipps: ['Im Sinus steht ein Winkel im Bogenmaß: Taschenrechner auf RAD.', 'y = ' + y + ' cm · sin(' + fmt(om) + ' · ' + tt(t) + ')'], weg: ['y=' + y + '\\cdot\\sin(' + fmt(om) + '\\cdot ' + tz(t) + ')\\,\\text{cm}\\approx ' + fmt(yt) + '\\,\\text{cm}'] });
      }
    ]
  });

  /* ================= Q1.2 Mechanische Wellen ================= */
  A.thema('Q1.2', {
    kurz: 'Eine Welle ist eine sich ausbreitende Schwingung; sie transportiert Energie, aber keine Materie. Transversalwelle: Schwingung senkrecht zur Ausbreitung (Seilwelle), Longitudinalwelle: Schwingung in Ausbreitungsrichtung (Schall in Luft). Nur Transversalwellen lassen sich polarisieren. Grundgleichung: ' + m('c=\\lambda\\cdot f') + ' (λ Wellenlänge, f Frequenz, c Ausbreitungsgeschwindigkeit). Schall in Luft: etwa 340 m/s, Licht: ' + m('3\\cdot 10^8' + MS) + '.',
    beispiel: { aufgabe: 'Der Kammerton a hat 440 Hz. Wie groß ist seine Wellenlänge in Luft?', loesung: m('\\lambda=\\frac{340}{440}\\,\\text{m}\\approx 0{,}77\\,\\text{m}') },
    arten: [
      function (st) {
        var x = aus([['Schall in Luft', 340, aus([110, 220, 440, 880, 2000, 20000]), 'm'], ['Schall in Wasser', 1480, aus([500, 1000, 50000]), 'm'], ['eine Radiowelle', 3e8, aus([1e5, 1e6, 1e8]), 'm']]), lam = x[1] / x[2];
        return rechne(st, { text: 'Berechne die Wellenlänge für ' + x[0] + ' (c = ' + tt(x[1]) + ' m/s) bei der Frequenz ' + tt(x[2]) + ' Hz.',
          formel: { liste: ['\\lambda=\\dfrac{c}{f}', '\\lambda=c\\cdot f', '\\lambda=\\dfrac{f}{c}'] },
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ.', praefix: '\\lambda=', loesung: lam, einheit: 'm' },
          tipps: ['c = λ · f nach λ umstellen.', 'λ = c : f'], weg: ['\\lambda=\\dfrac{' + fmt(x[1]) + '}{' + fmt(x[2]) + '}\\,\\text{m}=' + fmt(lam) + '\\,\\text{m}'] });
      },
      function (st) {
        var lam = aus([0.2, 0.5, 0.8, 1.2, 2]), T = aus([0.1, 0.25, 0.4, 0.5, 1]), cc = lam / T;
        return rechne(st, { text: 'Auf einem Seil läuft eine Welle. Der Abstand zweier benachbarter Wellenberge beträgt ' + tt(lam) + ' m, ein Seilteilchen braucht ' + tt(T) + ' s für eine Schwingung. Wie schnell breitet sich die Welle aus?',
          zwischen: [{ titel: 'Frequenz', frage: 'Berechne f = 1 : T.', praefix: 'f=', loesung: 1 / T, einheit: 'Hz' }],
          ziel: { titel: 'Ausbreitungsgeschwindigkeit', frage: 'Berechne c = λ · f.', praefix: 'c=', loesung: cc, einheit: 'm/s' },
          tipps: ['Der Abstand zweier Wellenberge ist die Wellenlänge.', 'In einer Periodendauer läuft die Welle eine Wellenlänge weiter: c = λ : T.'], weg: ['c=\\dfrac{' + tz(lam) + '\\,\\text{m}}{' + tz(T) + '\\,\\text{s}}=' + fmt(cc) + MS] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Eigenschaft unterscheidet Transversal- von Longitudinalwellen?', a: ['Nur Transversalwellen lassen sich polarisieren.', 'Nur Longitudinalwellen transportieren Energie.', 'Transversalwellen sind immer schneller.', 'Nur Longitudinalwellen werden reflektiert.'], t: 'Bei Polarisation wird eine Schwingungsrichtung ausgewählt.', e: 'Bei Longitudinalwellen gibt es nur eine Schwingungsrichtung (längs). Darum kann man nur Transversalwellen polarisieren.' },
          { f: 'Licht lässt sich mit Polarisationsfiltern polarisieren. Was folgt daraus?', a: ['Licht ist eine Transversalwelle.', 'Licht ist eine Longitudinalwelle.', 'Licht ist keine Welle.', 'Licht braucht ein Medium.'], t: 'Welche Wellen lassen sich polarisieren?', e: 'Nur Transversalwellen lassen sich polarisieren. Licht schwingt also quer zur Ausbreitungsrichtung.' },
          { f: 'Was wird von einer Welle transportiert?', a: ['Energie, aber keine Materie', 'Materie, aber keine Energie', 'Energie und Materie', 'weder Energie noch Materie'], t: 'Die Teilchen schwingen nur um ihre Ruhelage.', e: 'Die Teilchen bleiben im Mittel an ihrem Ort. Weitergegeben wird nur die Schwingung und damit Energie.' },
          { f: 'Eine Schallquelle erhöht ihre Frequenz. Was passiert in Luft mit der Wellenlänge?', a: ['Sie wird kleiner.', 'Sie wird größer.', 'Sie bleibt gleich.', 'Sie wird null.'], t: 'c bleibt gleich, c = λ f.', e: 'Bei gleicher Ausbreitungsgeschwindigkeit bedeutet größeres f ein kleineres λ.' }
        ]);
      }
    ]
  });

  /* ================= Q1.3 Stehende Wellen ================= */
  A.thema('Q1.3', {
    kurz: 'Treffen zwei Wellen aufeinander, addieren sich ihre Elongationen (Superposition). Laufen zwei gleiche Wellen gegeneinander, zum Beispiel nach Reflexion, entsteht eine stehende Welle mit festen Knoten (immer in Ruhe) und Bäuchen (maximale Schwingung). Der Abstand zweier Knoten ist ' + m('\\frac{\\lambda}{2}') + '. Auf einer beidseitig eingespannten Saite der Länge L: ' + m('L=n\\cdot\\frac{\\lambda}{2}') + ', also Eigenfrequenzen ' + m('f_n=n\\cdot\\frac{c}{2L}') + ' (n = 1 Grundton).',
    beispiel: { aufgabe: 'Eine 65 cm lange Gitarrensaite hat c = 286 m/s. Wie hoch ist der Grundton?', loesung: m('f_1=\\frac{286}{2\\cdot 0{,}65}\\,\\text{Hz}=220\\,\\text{Hz}') },
    arten: [
      function (st) {
        var L = aus([0.5, 0.6, 0.65, 0.8, 1]), cc = aus([200, 250, 286, 330, 400]), n = aus([1, 2, 3]), f = n * cc / (2 * L);
        return rechne(st, { text: 'Eine beidseitig eingespannte Saite (L = ' + tt(L) + ' m, c = ' + cc + ' m/s) schwingt ' + (n === 1 ? 'im Grundton' : 'mit ' + n + ' Bäuchen') + '. Berechne die Wellenlänge und die Frequenz.',
          zwischen: [{ titel: 'Wellenlänge', frage: 'Aus L = n · λ/2: Berechne λ.', praefix: '\\lambda=', loesung: 2 * L / n, einheit: 'm' }],
          ziel: { titel: 'Frequenz', frage: 'Berechne f = c : λ.', praefix: 'f=', loesung: f, einheit: 'Hz' },
          tipps: ['Zwischen zwei Knoten liegt eine halbe Wellenlänge; an den Enden sind Knoten.', 'f = c : λ'], weg: ['\\lambda=\\dfrac{2\\cdot ' + tz(L) + '}{' + n + '}\\,\\text{m}=' + fmt(2 * L / n) + '\\,\\text{m}', 'f=\\dfrac{' + cc + '}{' + fmt(2 * L / n) + '}\\,\\text{Hz}\\approx ' + fmt(f) + '\\,\\text{Hz}'] });
      },
      function (st) {
        var dk = aus([4, 5, 8, 10, 12, 15]), f = aus([1000, 1500, 2000, 3400]), lam = 2 * dk / 100, cc = lam * f;
        return rechne(st, { text: 'Vor einer Wand bildet sich eine stehende Schallwelle der Frequenz ' + f + ' Hz. Benachbarte Knoten haben den Abstand ' + dk + ' cm. Bestimme die Schallgeschwindigkeit.',
          zwischen: [{ titel: 'Wellenlänge', frage: 'Der Knotenabstand ist λ/2. Berechne λ in m.', praefix: '\\lambda=', loesung: lam, einheit: 'm' }],
          ziel: { titel: 'Schallgeschwindigkeit', frage: 'Berechne c = λ · f.', praefix: 'c=', loesung: cc, einheit: 'm/s' },
          tipps: ['Knotenabstand = λ/2', 'c = λ · f'], weg: ['\\lambda=2\\cdot ' + tz(dk / 100) + '\\,\\text{m}=' + tz(lam) + '\\,\\text{m}', 'c=' + tz(lam) + '\\cdot ' + f + MS + '=' + fmt(cc) + MS] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wie entsteht eine stehende Welle?', a: ['durch Überlagerung zweier gleicher, gegenläufiger Wellen', 'durch eine besonders langsame Welle', 'durch Dämpfung einer Welle', 'durch Brechung'], t: 'Meist wird eine Welle am Ende reflektiert.', e: 'Hinlaufende und reflektierte Welle überlagern sich. Es entstehen ortsfeste Knoten und Bäuche.' },
          { f: 'Wie groß ist der Abstand zwischen einem Knoten und dem nächsten Bauch?', a: ['λ/4', 'λ/2', 'λ', '2λ'], t: 'Knoten–Knoten ist λ/2.', e: 'Der Bauch liegt genau in der Mitte zwischen zwei Knoten: λ/4.' },
          { f: 'Was passiert mit dem Grundton einer Gitarrensaite, wenn man sie mit dem Finger auf die halbe Länge verkürzt?', a: ['Die Frequenz verdoppelt sich (Oktave).', 'Die Frequenz halbiert sich.', 'Sie bleibt gleich.', 'Die Saite schwingt nicht mehr.'], t: 'f₁ = c : (2L)', e: 'Bei halber Länge ist λ halb so groß, die Frequenz doppelt so groß.' },
          { f: 'Was transportiert eine stehende Welle?', a: ['keine Energie in eine Richtung', 'Energie von links nach rechts', 'Materie', 'Energie nur an den Knoten'], t: 'Sie „steht“.', e: 'Die Energie pendelt zwischen Knoten und Bäuchen hin und her, es gibt keinen Netto-Transport.' }
        ]);
      }
    ]
  });

  /* ================= Q1.4 Huygens, Brechung, Beugung ================= */
  var MED = [['Wasser', 1.33], ['Glas', 1.5], ['Plexiglas', 1.49], ['Diamant', 2.42]];
  A.thema('Q1.4', {
    kurz: 'Huygens-Prinzip: Jeder Punkt einer Wellenfront ist Ausgangspunkt einer kreisförmigen Elementarwelle; die neue Wellenfront ist ihre Einhüllende. Damit erklärt man Reflexion (Einfallswinkel = Reflexionswinkel), Brechung und Beugung (Ausbreitung in den Schattenraum hinter Hindernissen und Spalten, besonders stark, wenn die Öffnung etwa so groß wie λ ist). Brechungsgesetz: ' + m('\\frac{\\sin\\alpha}{\\sin\\beta}=\\frac{c_1}{c_2}=\\frac{n_2}{n_1}') + '; die Frequenz bleibt beim Übergang gleich, die Wellenlänge ändert sich.',
    beispiel: { aufgabe: 'Licht fällt unter 40° aus Luft auf Glas (n = 1,5). Wie groß ist der Brechungswinkel?', loesung: m('\\sin\\beta=\\frac{\\sin 40^\\circ}{1{,}5}\\approx 0{,}43,\\ \\beta\\approx 25{,}4^\\circ') },
    arten: [
      function (st) {
        var x = aus(MED), al = aus([20, 30, 40, 45, 50, 60, 70]), sb = Math.sin(rad(al)) / x[1], b = grad(Math.asin(sb));
        return rechne(st, { text: 'Licht fällt unter dem Einfallswinkel ' + al + '° aus Luft (n ≈ 1) in ' + x[0] + ' (n = ' + tt(x[1]) + '). Berechne den Brechungswinkel.',
          formel: { liste: ['\\sin\\beta=\\dfrac{n_1}{n_2}\\sin\\alpha', '\\sin\\beta=\\dfrac{n_2}{n_1}\\sin\\alpha', '\\beta=\\dfrac{\\alpha}{n_2}'] },
          zwischen: [{ titel: 'sin β', frage: 'Berechne sin β.', praefix: '\\sin\\beta=', loesung: sb }],
          ziel: { titel: 'Brechungswinkel', frage: 'Berechne β.', praefix: '\\beta=', loesung: b, einheit: '°', rel: 0.01 },
          tipps: ['Brechungsgesetz: n₁ sin α = n₂ sin β', 'β = arcsin(sin α : n₂), Taschenrechner auf DEG.'], weg: ['\\sin\\beta=\\dfrac{\\sin ' + al + '^\\circ}{' + tz(x[1]) + '}\\approx ' + fmt(sb), '\\beta\\approx ' + fmt(b) + '^\\circ'] });
      },
      function (st) {
        var x = aus(MED), lam = aus([450, 500, 589, 633, 700]), c2 = c / x[1];
        return rechne(st, { text: 'Rotes, grünes oder gelbes Licht mit der Wellenlänge ' + lam + ' nm (in Luft) tritt in ' + x[0] + ' (n = ' + tt(x[1]) + ') ein. Berechne Ausbreitungsgeschwindigkeit und Wellenlänge im ' + x[0] + '.',
          zwischen: [{ titel: 'Geschwindigkeit', frage: 'Berechne c₂ = c : n.', praefix: 'c_2=', loesung: c2, einheit: 'm/s' }],
          ziel: { titel: 'Wellenlänge', frage: 'Die Frequenz bleibt gleich. Berechne λ₂ = λ : n.', praefix: '\\lambda_2=', loesung: lam / x[1], einheit: 'nm' },
          tipps: ['n = c : c₂', 'f bleibt gleich, also λ₂ = c₂ : f = λ : n.'], weg: ['c_2=\\dfrac{3\\cdot 10^8}{' + tz(x[1]) + '}' + MS + '\\approx ' + fmt(c2) + MS, '\\lambda_2=\\dfrac{' + lam + '}{' + tz(x[1]) + '}\\,\\text{nm}\\approx ' + fmt(lam / x[1]) + '\\,\\text{nm}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wann wird eine Wasserwelle an einem Spalt besonders stark gebeugt?', a: ['wenn die Spaltbreite etwa so groß wie die Wellenlänge oder kleiner ist', 'wenn der Spalt sehr breit ist', 'wenn die Welle sehr schnell ist', 'nie'], t: 'Denke an die Elementarwelle aus einem einzigen Punkt.', e: 'Ist der Spalt klein gegen λ, wirkt er wie ein einzelnes Zentrum: Hinter dem Spalt breitet sich eine Kreiswelle aus.' },
          { f: 'Was besagt das Huygens-Prinzip?', a: ['Jeder Punkt einer Wellenfront ist Ausgangspunkt einer Elementarwelle.', 'Licht besteht aus Teilchen.', 'Wellen laufen immer geradeaus.', 'Die Frequenz ändert sich bei der Brechung.'], t: 'Elementarwellen und ihre Einhüllende.', e: 'Die Einhüllende aller Elementarwellen bildet die neue Wellenfront.' },
          { f: 'Eine Wasserwelle läuft vom tiefen ins flache Wasser (dort ist sie langsamer). Was ändert sich?', a: ['Wellenlänge und Geschwindigkeit werden kleiner, die Frequenz bleibt.', 'Die Frequenz wird kleiner.', 'Die Wellenlänge wird größer.', 'Nichts.'], t: 'Die Frequenz gibt der Erreger vor.', e: 'f bleibt gleich, mit c = λ f werden c und λ beide kleiner. Die Welle wird zum Lot hin gebrochen.' },
          { f: 'Warum hört man jemanden um eine Hausecke herum, sieht ihn aber nicht?', a: ['Schall hat eine viel größere Wellenlänge als Licht und wird stärker gebeugt.', 'Schall ist schneller als Licht.', 'Licht wird nie gebeugt.', 'Die Hauswand leitet Schall.'], t: 'Vergleiche die Wellenlängen mit der Größe des Hindernisses.', e: 'Schall (λ im Meterbereich) wird an Hauskanten stark gebeugt, Licht (λ < 1 µm) kaum.' }
        ]);
      }
    ]
  });

  /* ================= Q1.5 Doppelspalt und Gitter ================= */
  A.thema('Q1.5', {
    kurz: 'Hinter Doppelspalt oder Gitter überlagern sich die Wellen aus den Spalten. Helle Maxima entstehen, wo der Gangunterschied ein Vielfaches der Wellenlänge ist: ' + m('\\Delta s=k\\cdot\\lambda') + '. Für Gitter und Doppelspalt mit Spaltabstand g gilt ' + m('g\\cdot\\sin\\alpha_k=k\\cdot\\lambda') + '. Auf einem Schirm im Abstand e liegt das k-te Maximum im Abstand ' + m('a_k') + ' von der Mitte: ' + m('\\tan\\alpha_k=\\frac{a_k}{e}') + '. Gitterkonstante aus Strichzahl: 500 Striche pro mm → ' + m('g=\\frac{1}{500}\\,\\text{mm}=2\\,\\mu\\text{m}') + '. Weißes Licht wird zu Spektren aufgefächert; Rot wird am stärksten abgelenkt.',
    beispiel: { aufgabe: 'Ein Gitter (g = 2 µm) erzeugt mit Laserlicht das 1. Maximum unter 18,5°. Wie groß ist λ?', loesung: m('\\lambda=2\\,\\mu\\text{m}\\cdot\\sin 18{,}5^\\circ\\approx 635\\,\\text{nm}') },
    arten: [
      function (st) {
        var N = aus([100, 300, 500, 600, 1000]), gm = 1e-3 / N, lam = aus([450, 532, 589, 633, 650]) * 1e-9, k = N >= 600 ? 1 : aus([1, 2]), e2 = aus([0.5, 1, 1.5, 2]);
        var al = Math.asin(k * lam / gm), a = e2 * Math.tan(al);
        return rechne(st, { text: 'Laserlicht fällt auf ein Gitter mit ' + N + ' Strichen pro mm. Auf einem Schirm im Abstand ' + tt(e2) + ' m hat das ' + k + '. Maximum den Abstand ' + tt(runde(a * 100, 1)) + ' cm von der Mitte. Bestimme die Wellenlänge.',
          zwischen: [{ titel: 'Gitterkonstante', frage: 'Berechne g in µm.', praefix: 'g=', loesung: gm * 1e6, einheit: 'µm' },
                     { titel: 'Winkel', frage: 'Berechne α mit tan α = a : e.', praefix: '\\alpha=', loesung: grad(Math.atan(runde(a * 100, 1) / 100 / e2)), einheit: '°', rel: 0.01 }],
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ = g · sin α : k in nm.', praefix: '\\lambda=', loesung: gm * Math.sin(Math.atan(runde(a * 100, 1) / 100 / e2)) / k * 1e9, einheit: 'nm', rel: 0.015 },
          tipps: ['g = 1 mm : Strichzahl', 'Erst den Winkel aus tan α = a : e, dann λ = g sin α : k. Keine Kleinwinkelnäherung bei großen Winkeln.'], weg: ['g=' + fmt(gm * 1e6) + '\\,\\mu\\text{m}', '\\alpha\\approx ' + fmt(grad(al)) + '^\\circ', '\\lambda\\approx ' + fmt(lam * 1e9) + '\\,\\text{nm}'] });
      },
      function (st) {
        var gum = aus([1, 2, 2.5, 5, 10]), lam = aus([450, 532, 633, 700]), e2 = aus([1, 2, 3]), al = Math.asin(lam * 1e-3 / gum), a = e2 * Math.tan(al);
        return rechne(st, { text: 'Licht der Wellenlänge ' + lam + ' nm fällt auf ein Gitter mit g = ' + tt(gum) + ' µm. Wie weit vom Hauptmaximum liegt das 1. Maximum auf einem Schirm im Abstand ' + e2 + ' m?',
          zwischen: [{ titel: 'Winkel', frage: 'Berechne α₁ aus g sin α = λ.', praefix: '\\alpha_1=', loesung: grad(al), einheit: '°', rel: 0.01 }],
          ziel: { titel: 'Abstand auf dem Schirm', frage: 'Berechne a₁ = e · tan α₁ in cm.', praefix: 'a_1=', loesung: a * 100, einheit: 'cm' },
          tipps: ['λ und g in dieselbe Einheit bringen: ' + lam + ' nm = ' + tt(lam / 1000) + ' µm.', 'a₁ = e · tan α₁'], weg: ['\\sin\\alpha_1=\\dfrac{' + tz(lam / 1000) + '}{' + tz(gum) + '},\\ \\alpha_1\\approx ' + fmt(grad(al)) + '^\\circ', 'a_1=' + e2 + '\\,\\text{m}\\cdot\\tan ' + fmt(grad(al)) + '^\\circ\\approx ' + fmt(a * 100) + '\\,\\text{cm}'] });
      },
      function (st) {
        var N = aus([300, 500, 600, 800]), lam = aus([400, 500, 633, 700]), gnm = 1e6 / N, kmax = Math.floor(gnm / lam);
        return rechne(st, { text: 'Wie viele Maxima (Ordnung k ≥ 1) kann man auf jeder Seite höchstens beobachten, wenn Licht mit ' + lam + ' nm auf ein Gitter mit ' + N + ' Strichen pro mm fällt?',
          zwischen: [{ titel: 'Gitterkonstante', frage: 'Berechne g in nm.', praefix: 'g=', loesung: gnm, einheit: 'nm' }],
          ziel: { titel: 'Höchste Ordnung', frage: 'Weil sin α ≤ 1, gilt k ≤ g : λ. Gib die größte ganze Zahl k an.', praefix: 'k_\\text{max}=', loesung: kmax, genau: true },
          tipps: ['sin α kann höchstens 1 sein.', 'k_max ist g : λ, abgerundet.'], weg: ['\\dfrac{g}{\\lambda}=\\dfrac{' + fmt(gnm) + '}{' + lam + '}\\approx ' + fmt(gnm / lam) + '\\Rightarrow k_\\text{max}=' + kmax] });
      }
    ]
  });

  /* ================= Q1.6 Elektrisches Feld ================= */
  A.thema('Q1.6', {
    kurz: 'Um Ladungen herum besteht ein elektrisches Feld. Feldlinien zeigen von + nach −; homogenes Feld im Plattenkondensator (parallele Linien), radiales Feld um eine Punktladung, Dipolfeld zwischen zwei entgegengesetzten Ladungen. Feldstärke: ' + m('E=\\frac{F}{q}') + ' (Einheit N/C = V/m). Im Plattenkondensator: ' + m('E=\\frac{U}{d}') + '. Auf eine Ladung wirkt ' + m('F=q\\cdot E') + '. Elementarladung ' + m('e=1{,}602\\cdot 10^{-19}\\,\\text{C}') + '.',
    beispiel: { aufgabe: 'Ein Plattenkondensator (d = 4 cm) liegt an 2000 V. Wie groß ist die Kraft auf ein Elektron?', loesung: m('E=\\frac{2000}{0{,}04}\\,\\tfrac{\\text{V}}{\\text{m}}=5\\cdot 10^4\\,\\tfrac{\\text{V}}{\\text{m}},\\ F=e\\,E\\approx 8\\cdot 10^{-15}\\,\\text{N}') },
    arten: [
      function (st) {
        var U = aus([100, 250, 500, 1000, 2000, 5000]), dcm = aus([1, 2, 2.5, 4, 5, 8]), E = U / (dcm / 100);
        return rechne(st, { text: 'An einem Plattenkondensator mit dem Plattenabstand ' + tt(dcm) + ' cm liegt die Spannung ' + U + ' V. Wie groß ist die Feldstärke?',
          formel: { liste: ['E=\\dfrac{U}{d}', 'E=U\\cdot d', 'E=\\dfrac{d}{U}'] },
          ziel: { titel: 'Feldstärke', frage: 'Berechne E (d in m).', praefix: 'E=', loesung: E, einheit: 'V/m' },
          tipps: ['Im homogenen Feld: E = U : d', 'd in m: ' + tt(dcm) + ' cm = ' + tt(dcm / 100) + ' m'], weg: ['E=\\dfrac{' + U + '\\,\\text{V}}{' + tz(dcm / 100) + '\\,\\text{m}}=' + fmt(E) + '\\,\\tfrac{\\text{V}}{\\text{m}}'] });
      },
      function (st) {
        var U = aus([500, 1000, 2000, 4000]), dcm = aus([2, 4, 5]), E = U / (dcm / 100), q = aus([[1, 'ein Elektron'], [2, 'ein Alphateilchen (Ladung 2e)'], [3, 'ein Öltröpfchen mit drei Elementarladungen']]), F = q[0] * e * E;
        return rechne(st, { text: 'Zwischen zwei Platten (d = ' + dcm + ' cm, U = ' + U + ' V) befindet sich ' + q[1] + '. Wie groß ist die elektrische Kraft darauf?',
          zwischen: [{ titel: 'Feldstärke', frage: 'Berechne E = U : d.', praefix: 'E=', loesung: E, einheit: 'V/m' }],
          ziel: { titel: 'Kraft', frage: 'Berechne F = q · E.', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['e = 1,602 · 10⁻¹⁹ C', 'F = q · E, Ergebnis mit Zehnerpotenz.'], weg: ['E=' + fmt(E) + '\\,\\tfrac{\\text{V}}{\\text{m}}', 'F=' + q[0] + '\\cdot 1{,}602\\cdot 10^{-19}\\cdot ' + fmt(E) + '\\,\\text{N}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wie sehen die Feldlinien im Inneren eines Plattenkondensators aus?', a: ['parallel und gleichabständig von + nach −', 'kreisförmig um die Platten', 'sternförmig von der Mitte aus', 'es gibt dort keine Feldlinien'], t: 'Dort ist das Feld homogen.', e: 'Im homogenen Feld sind Betrag und Richtung von E überall gleich: parallele Linien gleichen Abstands.' },
          { f: 'In welche Richtung wirkt die Kraft auf ein Elektron im elektrischen Feld?', a: ['entgegen der Feldlinienrichtung', 'in Feldlinienrichtung', 'senkrecht zu den Feldlinien', 'gar nicht'], t: 'Feldlinien zeigen die Kraftrichtung auf eine positive Probeladung.', e: 'Das Elektron ist negativ, die Kraft zeigt zur positiven Platte, also gegen die Feldlinien.' },
          { f: 'Wie verändert sich die Feldstärke im Plattenkondensator (an fester Spannung), wenn man den Plattenabstand verdoppelt?', a: ['Sie halbiert sich.', 'Sie verdoppelt sich.', 'Sie bleibt gleich.', 'Sie vervierfacht sich.'], t: 'E = U : d', e: 'Bei gleicher Spannung und doppeltem d wird E halb so groß.' },
          { f: 'Wie verlaufen die Feldlinien einer positiven Punktladung?', a: ['radial nach außen', 'radial nach innen', 'in Kreisen um die Ladung', 'parallel'], t: 'Feldlinien beginnen bei positiven Ladungen.', e: 'Radiales Feld: Die Linien zeigen sternförmig von der positiven Ladung weg.' }
        ]);
      }
    ]
  });

  /* ================= Q1.7 Magnetfeld und Lorentzkraft ================= */
  A.thema('Q1.7', {
    kurz: 'Auf einen stromdurchflossenen Leiter der Länge l senkrecht zum Magnetfeld wirkt ' + m('F=B\\cdot I\\cdot l') + '; daraus definiert man die magnetische Flussdichte ' + m('B=\\frac{F}{I\\,l}') + ' (Einheit Tesla, ' + m('1\\,\\text{T}=1\\,\\tfrac{\\text{N}}{\\text{A}\\,\\text{m}}') + '). Auf eine Ladung q, die sich mit v senkrecht zu B bewegt, wirkt die Lorentzkraft ' + m('F_L=q\\cdot v\\cdot B') + ', senkrecht zu v und B (Drei-Finger-Regel; für Elektronen die linke Hand). Im Inneren einer langen Spule ist das Feld homogen.',
    beispiel: { aufgabe: 'Ein 5 cm langer Leiter mit 4 A erfährt im Feld 12 mN. Wie groß ist B?', loesung: m('B=\\frac{0{,}012}{4\\cdot 0{,}05}\\,\\text{T}=0{,}06\\,\\text{T}') },
    arten: [
      function (st) {
        var lcm = aus([2, 4, 5, 8, 10]), I = aus([1, 2, 2.5, 4, 5]), B = aus([0.02, 0.05, 0.08, 0.1, 0.2]), F = B * I * lcm / 100;
        return rechne(st, { text: 'In einer Stromwaage hängt ein Leiterstück (l = ' + lcm + ' cm) senkrecht im Magnetfeld. Bei I = ' + tt(I) + ' A misst man die Kraft ' + tt(runde(F * 1000, 2)) + ' mN. Wie groß ist B?',
          formel: { liste: ['B=\\dfrac{F}{I\\cdot l}', 'B=F\\cdot I\\cdot l', 'B=\\dfrac{I\\cdot l}{F}'] },
          ziel: { titel: 'Flussdichte', frage: 'Berechne B (in SI-Einheiten einsetzen).', praefix: 'B=', loesung: B, einheit: 'T' },
          tipps: ['mN in N und cm in m umrechnen.', 'B = F : (I · l)'], weg: ['B=\\dfrac{' + fmt(F) + '\\,\\text{N}}{' + tz(I) + '\\,\\text{A}\\cdot ' + tz(lcm / 100) + '\\,\\text{m}}=' + fmt(B) + '\\,\\text{T}'] });
      },
      function (st) {
        var v = aus([1e6, 2e6, 5e6, 1e7, 2e7]), B = aus([1, 2, 5, 10]) * 1e-3, F = e * v * B;
        return rechne(st, { text: 'Ein Elektron fliegt mit ' + fmt(v) + ' m/s senkrecht zu den Feldlinien durch ein Magnetfeld mit B = ' + tt(B * 1000) + ' mT. Wie groß ist die Lorentzkraft?',
          formel: { liste: ['F_L=e\\cdot v\\cdot B', 'F_L=\\dfrac{e\\cdot v}{B}', 'F_L=e\\cdot B'] },
          ziel: { titel: 'Lorentzkraft', frage: 'Berechne F_L.', praefix: 'F_L=', loesung: F, einheit: 'N' },
          tipps: ['mT in T: mal 10⁻³.', 'e = 1,602 · 10⁻¹⁹ C'], weg: ['F_L=1{,}602\\cdot 10^{-19}\\cdot ' + fmt(v) + '\\cdot ' + fmt(B) + '\\,\\text{N}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Elektron bewegt sich senkrecht zu einem homogenen Magnetfeld. Auf welcher Bahn bewegt es sich?', a: ['auf einer Kreisbahn', 'auf einer Parabel', 'geradeaus', 'auf einer Spirale nach außen'], t: 'Die Lorentzkraft steht immer senkrecht zur Geschwindigkeit.', e: 'Die Lorentzkraft ändert nur die Richtung, nicht den Betrag von v. Sie wirkt als Zentripetalkraft: Kreisbahn.' },
          { f: 'Warum ändert die Lorentzkraft die Geschwindigkeit (den Betrag) eines Teilchens nicht?', a: ['Sie wirkt immer senkrecht zur Bewegung und verrichtet keine Arbeit.', 'Sie ist zu klein.', 'Sie wirkt nur kurz.', 'Sie wirkt in Bewegungsrichtung.'], t: 'W = F · s nur für die Kraftkomponente längs des Weges.', e: 'Eine Kraft senkrecht zur Bewegung verrichtet keine Arbeit; die Bewegungsenergie bleibt gleich.' },
          { f: 'Wie verlaufen die Feldlinien im Inneren einer langen, stromdurchflossenen Spule?', a: ['parallel, das Feld ist homogen', 'kreisförmig um den Draht', 'radial nach außen', 'es gibt kein Feld'], t: 'Eine lange Spule ähnelt einem Stabmagneten.', e: 'Innen ist das Feld nahezu homogen; außen ähnelt es dem eines Stabmagneten.' },
          { f: 'Ein Elektron und ein Proton fliegen gleich schnell in dieselbe Richtung durch ein Magnetfeld. Was gilt für die Lorentzkräfte?', a: ['gleich groß, entgegengesetzt gerichtet', 'gleich groß, gleich gerichtet', 'Auf das Proton wirkt keine Kraft.', 'Auf das Proton wirkt eine viel größere Kraft.'], t: 'F = q v B, nur das Vorzeichen von q ist verschieden.', e: 'Gleiche Ladungsbeträge, gleiche v und B: gleich große Kräfte. Wegen des Vorzeichens zeigen sie in entgegengesetzte Richtungen.' }
        ]);
      }
    ]
  });

  /* ================= Q1.8 Beschleunigung von Ladungen ================= */
  A.thema('Q1.8', {
    kurz: 'In einer Glühkathode treten Elektronen aus (glühelektrischer Effekt). Durchlaufen sie die Beschleunigungsspannung U, gewinnen sie die Energie ' + m('E=q\\cdot U') + '. Aus der Ruhe: ' + m('\\tfrac12\\,m\\,v^2=e\\,U') + ', also ' + m('v=\\sqrt{\\frac{2\\,e\\,U}{m}}') + ' (' + m('m_e=9{,}109\\cdot 10^{-31}\\,\\text{kg}') + '). Die Energieeinheit Elektronenvolt: ' + m('1\\,\\text{eV}=1{,}602\\cdot 10^{-19}\\,\\text{J}') + ' ist die Energie, die ein Elektron bei 1 V gewinnt.',
    beispiel: { aufgabe: 'Wie schnell ist ein Elektron nach 200 V?', loesung: m('v=\\sqrt{\\frac{2\\cdot 1{,}602\\cdot 10^{-19}\\cdot 200}{9{,}109\\cdot 10^{-31}}}' + MS + '\\approx 8{,}4\\cdot 10^6' + MS) },
    arten: [
      function (st) {
        var U = aus([50, 100, 150, 200, 250, 500, 1000]), E = e * U, v = Math.sqrt(2 * E / me);
        return rechne(st, { text: 'Ein Elektron wird aus der Ruhe mit der Spannung ' + U + ' V beschleunigt. Welche Geschwindigkeit erreicht es?',
          zwischen: [{ titel: 'Energie in J', frage: 'Berechne die gewonnene Energie E = e · U.', praefix: 'E=', loesung: E, einheit: 'J' }],
          ziel: { titel: 'Geschwindigkeit', frage: 'Berechne v aus ½ m v² = E.', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['E = e · U = ' + U + ' eV', 'v = √(2E : m_e)'], weg: ['E=1{,}602\\cdot 10^{-19}\\cdot ' + U + '\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}', 'v=\\sqrt{\\dfrac{2\\cdot ' + fmt(E) + '}{9{,}109\\cdot 10^{-31}}}' + MS + '\\approx ' + fmt(v) + MS] });
      },
      function (st) {
        var v = aus([2e6, 4e6, 5e6, 8e6, 1e7]), U = me * v * v / (2 * e);
        return rechne(st, { text: 'Welche Beschleunigungsspannung braucht man, um Elektronen aus der Ruhe auf ' + fmt(v) + ' m/s zu bringen?',
          formel: { liste: ['U=\\dfrac{m\\,v^2}{2\\,e}', 'U=\\dfrac{2\\,e}{m\\,v^2}', 'U=\\dfrac{m\\,v}{e}'] },
          ziel: { titel: 'Spannung', frage: 'Berechne U.', praefix: 'U=', loesung: U, einheit: 'V' },
          tipps: ['Energieansatz: e U = ½ m v²', 'U = m v² : (2e)'], weg: ['U=\\dfrac{9{,}109\\cdot 10^{-31}\\cdot(' + fmt(v) + ')^2}{2\\cdot 1{,}602\\cdot 10^{-19}}\\,\\text{V}\\approx ' + fmt(U) + '\\,\\text{V}'] });
      },
      function (st) {
        var q = aus([[1, 'Proton'], [2, 'Alphateilchen (Ladung 2e)'], [1, 'Elektron']]), U = aus([100, 500, 1000, 5000]);
        return rechne(st, { text: 'Ein ' + q[1] + ' durchläuft die Spannung ' + U + ' V. Welche Energie gewinnt es, in eV und in J?',
          zwischen: [{ titel: 'In eV', frage: 'Gib die Energie in eV an.', praefix: 'E=', loesung: q[0] * U, einheit: 'eV', genau: true }],
          ziel: { titel: 'In J', frage: 'Rechne in Joule um.', praefix: 'E=', loesung: q[0] * U * e, einheit: 'J' },
          tipps: ['E = q · U; bei Ladung 2e doppelt so viel.', '1 eV = 1,602 · 10⁻¹⁹ J'], weg: ['E=' + q[0] * U + '\\,\\text{eV}=' + fmt(q[0] * U * e) + '\\,\\text{J}'] });
      }
    ]
  });

  /* ================= Q1.9 Fadenstrahlrohr ================= */
  A.thema('Q1.9', {
    kurz: 'Im Fadenstrahlrohr werden Elektronen mit U beschleunigt und laufen im homogenen Feld der Helmholtzspulen auf einer Kreisbahn. Die Lorentzkraft ist die Zentripetalkraft: ' + m('e\\,v\\,B=\\frac{m\\,v^2}{r}') + ', also ' + m('r=\\frac{m\\,v}{e\\,B}') + '. Mit ' + m('v=\\sqrt{2eU/m}') + ' folgt die spezifische Ladung ' + m('\\frac{e}{m}=\\frac{2\\,U}{B^2\\,r^2}') + ' (Literaturwert ' + m('1{,}76\\cdot 10^{11}\\,\\tfrac{\\text{C}}{\\text{kg}}') + '). Mit bekanntem e erhält man die Elektronenmasse.',
    beispiel: { aufgabe: 'Bei U = 200 V und B = 1 mT ist r = 4,8 cm. Wie groß ist e/m?', loesung: m('\\frac{e}{m}=\\frac{2\\cdot 200}{(10^{-3})^2\\cdot 0{,}048^2}\\,\\tfrac{\\text{C}}{\\text{kg}}\\approx 1{,}74\\cdot 10^{11}\\,\\tfrac{\\text{C}}{\\text{kg}}') },
    arten: [
      function (st) {
        var U = aus([150, 200, 250, 300]), B = aus([0.8, 1, 1.2, 1.5]) * 1e-3, r = Math.sqrt(2 * U * me / e) / B, rcm = runde(r * 100, 1), em = 2 * U / (B * B * rcm * rcm / 1e4);
        return rechne(st, { text: 'Im Fadenstrahlrohr misst man bei U = ' + U + ' V und B = ' + tt(B * 1000) + ' mT einen Bahnradius von ' + tt(rcm) + ' cm. Bestimme die spezifische Ladung und die Elektronenmasse.',
          zwischen: [{ titel: 'Spezifische Ladung', frage: 'Berechne e/m = 2U : (B² r²).', praefix: '\\dfrac{e}{m}=', loesung: em, einheit: 'C/kg' }],
          ziel: { titel: 'Elektronenmasse', frage: 'Berechne m = e : (e/m).', praefix: 'm=', loesung: e / em, einheit: 'kg' },
          tipps: ['B in T, r in m einsetzen.', 'e = 1,602 · 10⁻¹⁹ C'], weg: ['\\dfrac{e}{m}=\\dfrac{2\\cdot ' + U + '}{(' + fmt(B) + ')^2\\cdot ' + tz(rcm / 100) + '^2}\\,\\tfrac{\\text{C}}{\\text{kg}}\\approx ' + fmt(em) + '\\,\\tfrac{\\text{C}}{\\text{kg}}', 'm\\approx ' + fmt(e / em) + '\\,\\text{kg}'] });
      },
      function (st) {
        var U = aus([100, 150, 200, 250, 300]), B = aus([0.8, 1, 1.5, 2]) * 1e-3, v = Math.sqrt(2 * e * U / me), r = me * v / (e * B);
        return rechne(st, { text: 'Elektronen werden mit ' + U + ' V beschleunigt und treten senkrecht in ein Magnetfeld mit B = ' + tt(B * 1000) + ' mT ein. Wie groß ist der Bahnradius?',
          zwischen: [{ titel: 'Geschwindigkeit', frage: 'Berechne v = √(2eU : m).', praefix: 'v=', loesung: v, einheit: 'm/s' }],
          ziel: { titel: 'Bahnradius', frage: 'Berechne r = m v : (e B) in cm.', praefix: 'r=', loesung: r * 100, einheit: 'cm' },
          tipps: ['Lorentzkraft = Zentripetalkraft.', 'r = m v : (e B)'], weg: ['v\\approx ' + fmt(v) + MS, 'r=\\dfrac{9{,}109\\cdot 10^{-31}\\cdot ' + fmt(v) + '}{1{,}602\\cdot 10^{-19}\\cdot ' + fmt(B) + '}\\,\\text{m}\\approx ' + fmt(r * 100) + '\\,\\text{cm}'] });
      },
      function (st) {
        var B = aus([0.5, 1, 1.5]), mp = K.mp, f = e * B / (2 * PI * mp);
        return rechne(st, { text: 'In einem Zyklotron mit B = ' + tt(B) + ' T kreisen Protonen (m = 1,673 · 10⁻²⁷ kg). Mit welcher Frequenz muss die Wechselspannung umgepolt werden? (Die Umlaufzeit ist unabhängig von v.)',
          formel: { titel: 'Umlaufzeit', frage: 'Aus r = m v : (q B) und T = 2πr : v folgt:', liste: ['T=\\dfrac{2\\pi\\,m}{q\\,B}', 'T=\\dfrac{2\\pi\\,q\\,B}{m}', 'T=\\dfrac{m\\,v}{q\\,B}'] },
          zwischen: [{ titel: 'Umlaufzeit', frage: 'Berechne T.', praefix: 'T=', loesung: 1 / f, einheit: 's' }],
          ziel: { titel: 'Frequenz', frage: 'Berechne f = 1 : T.', praefix: 'f=', loesung: f, einheit: 'Hz' },
          tipps: ['v kürzt sich heraus.', 'f = q B : (2π m)'], weg: ['f=\\dfrac{1{,}602\\cdot 10^{-19}\\cdot ' + tz(B) + '}{2\\pi\\cdot 1{,}673\\cdot 10^{-27}}\\,\\text{Hz}\\approx ' + fmt(f) + '\\,\\text{Hz}'] });
      }
    ]
  });

  /* ================= Q1.10 Millikan ================= */
  A.thema('Q1.10', {
    kurz: 'Beim Millikan-Versuch schweben geladene Öltröpfchen im Feld eines Plattenkondensators, wenn die elektrische Kraft die Gewichtskraft ausgleicht: ' + m('q\\,\\frac{U}{d}=m\\,g') + ', also ' + m('q=\\frac{m\\,g\\,d}{U}') + '. Die gemessenen Ladungen sind immer ganzzahlige Vielfache der Elementarladung: ' + m('q=n\\cdot e') + ' mit ' + m('e=1{,}602\\cdot 10^{-19}\\,\\text{C}') + '. Ladung ist gequantelt.',
    beispiel: { aufgabe: 'Ein Tröpfchen (m = 3,3 · 10⁻¹⁵ kg) schwebt bei U = 400 V, d = 6 mm. Wie viele Elementarladungen trägt es?', loesung: m('q=\\frac{3{,}3\\cdot 10^{-15}\\cdot 9{,}81\\cdot 0{,}006}{400}\\,\\text{C}\\approx 4{,}9\\cdot 10^{-19}\\,\\text{C}\\approx 3\\,e') },
    arten: [
      function (st) {
        var n = aus([1, 2, 3, 4, 5, 6]), d = aus([4, 5, 6, 8]) / 1000, U = aus([200, 250, 300, 400, 500]), mm = n * e * U / (d * 9.81), mr = P.sigR(mm, 3), q = mr * 9.81 * d / U;
        return rechne(st, { text: 'Ein Öltröpfchen der Masse ' + fmt(mr) + ' kg schwebt im Kondensator (d = ' + tt(d * 1000) + ' mm) bei U = ' + U + ' V. Bestimme seine Ladung und die Anzahl der Elementarladungen.',
          zwischen: [{ titel: 'Ladung', frage: 'Berechne q = m g d : U.', praefix: 'q=', loesung: q, einheit: 'C' }],
          ziel: { titel: 'Anzahl', frage: 'Wie viele Elementarladungen sind das? (ganze Zahl)', praefix: 'n=', loesung: n, genau: true },
          tipps: ['Schwebebedingung: elektrische Kraft = Gewichtskraft.', 'n = q : e, auf eine ganze Zahl runden.'], weg: ['q=\\dfrac{' + fmt(mr) + '\\cdot 9{,}81\\cdot ' + tz(d) + '}{' + U + '}\\,\\text{C}\\approx ' + fmt(q) + '\\,\\text{C}', 'n=\\dfrac{' + fmt(q) + '}{1{,}602\\cdot 10^{-19}}\\approx ' + n] });
      },
      function (st) {
        var n = aus([2, 3, 4, 5]), q = n * e;
        return rechne(st, { text: 'Ein Tröpfchen trägt ' + n + ' überschüssige Elektronen. Wie groß ist seine Ladung?',
          formel: { liste: ['q=n\\cdot e', 'q=\\dfrac{n}{e}', 'q=n+e'] },
          ziel: { titel: 'Ladung', frage: 'Berechne den Betrag von q.', praefix: '|q|=', loesung: q, einheit: 'C' },
          tipps: ['Jedes Elektron trägt die Elementarladung.', 'e = 1,602 · 10⁻¹⁹ C'], weg: ['|q|=' + n + '\\cdot 1{,}602\\cdot 10^{-19}\\,\\text{C}=' + fmt(q) + '\\,\\text{C}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Welche Erkenntnis lieferte der Millikan-Versuch?', a: ['Elektrische Ladung tritt nur in Vielfachen einer kleinsten Ladung e auf.', 'Elektronen haben keine Masse.', 'Öl ist elektrisch neutral.', 'Ladung ist beliebig teilbar.'], t: 'Die gemessenen Ladungen häufen sich bei bestimmten Werten.', e: 'Alle gemessenen Ladungen waren ganzzahlige Vielfache von e ≈ 1,6 · 10⁻¹⁹ C: Ladung ist gequantelt.' },
          { f: 'Ein Tröpfchen schwebt. Wie muss man die Spannung ändern, wenn es ein zusätzliches Elektron aufnimmt?', a: ['Die Spannung verringern.', 'Die Spannung erhöhen.', 'Nichts ändern.', 'Umpolen.'], t: 'q E = m g', e: 'Bei größerer Ladung reicht eine kleinere Feldstärke, um die gleiche Gewichtskraft auszugleichen.' },
          { f: 'Warum wertet man beim Millikan-Versuch viele Tröpfchen statistisch aus?', a: ['Erst in der Häufung vieler Messwerte wird die Quantelung trotz Messunsicherheit sichtbar.', 'Weil jedes Tröpfchen eine andere Elementarladung hat.', 'Weil ein Tröpfchen zu klein ist, um es zu sehen.', 'Das ist nicht nötig.'], t: 'Einzelmessungen haben Unsicherheiten.', e: 'Im Histogramm zeigen sich Häufungen bei e, 2e, 3e, … Das belegt die kleinste Ladung.' }
        ]);
      }
    ]
  });

  /* ================= Q1.11 Photoeffekt ================= */
  var METALLE = [['Cäsium', 1.94], ['Kalium', 2.25], ['Natrium', 2.28], ['Calcium', 2.87], ['Zink', 4.34]];
  A.thema('Q1.11', {
    kurz: 'Licht löst aus einer Metalloberfläche Elektronen aus (Photoeffekt) – aber nur oberhalb einer Grenzfrequenz, egal wie hell das Licht ist. Einstein: Licht besteht aus Photonen der Energie ' + m('E=h\\cdot f=\\frac{h\\,c}{\\lambda}') + ' (' + m('h=6{,}626\\cdot 10^{-34}\\,\\text{Js}') + '). Ein Photon gibt seine Energie an ein Elektron ab: ' + m('E_\\text{kin,max}=h\\,f-W_A') + ' (W_A Austrittsarbeit). Gegenfeldmethode: ' + m('e\\,U_0=E_\\text{kin,max}') + '. Im f-E-Diagramm ist die Steigung h. Nützlich: ' + m('h\\,c\\approx 1240\\,\\text{eV}\\cdot\\text{nm}') + '.',
    beispiel: { aufgabe: 'Licht mit 400 nm fällt auf Kalium (W_A = 2,25 eV). Wie groß ist die Gegenspannung?', loesung: m('E_\\text{Ph}=\\frac{1240}{400}\\,\\text{eV}=3{,}10\\,\\text{eV},\\ U_0=\\frac{3{,}10-2{,}25}{1}\\,\\text{V}=0{,}85\\,\\text{V}') },
    arten: [
      function (st) {
        var lam = aus([250, 300, 365, 405, 436, 500, 546, 600]), f = c / (lam * 1e-9), EJ = h * f, EeV = EJ / e;
        return rechne(st, { text: 'Berechne Frequenz und Photonenenergie für Licht der Wellenlänge ' + lam + ' nm.',
          zwischen: [{ titel: 'Frequenz', frage: 'Berechne f = c : λ.', praefix: 'f=', loesung: f, einheit: 'Hz' }, { titel: 'Energie in J', frage: 'Berechne E = h f.', praefix: 'E=', loesung: EJ, einheit: 'J' }],
          ziel: { titel: 'Energie in eV', frage: 'Rechne in eV um.', praefix: 'E=', loesung: EeV, einheit: 'eV' },
          tipps: ['λ in m: ' + lam + ' nm = ' + lam + ' · 10⁻⁹ m', '1 eV = 1,602 · 10⁻¹⁹ J'], weg: ['f=\\dfrac{3\\cdot 10^8}{' + lam + '\\cdot 10^{-9}}\\,\\text{Hz}\\approx ' + fmt(f) + '\\,\\text{Hz}', 'E=6{,}626\\cdot 10^{-34}\\cdot ' + fmt(f) + '\\,\\text{J}\\approx ' + fmt(EJ) + '\\,\\text{J}\\approx ' + fmt(EeV) + '\\,\\text{eV}'] });
      },
      function (st) {
        var x = aus(METALLE.slice(0, 4)), lam = aus([250, 300, 365, 405, 436]), Eph = 1240 / lam, Ek = Eph - x[1];
        return rechne(st, { text: 'Licht der Wellenlänge ' + lam + ' nm fällt auf ' + x[0] + ' (W_A = ' + tt(x[1]) + ' eV). Wie groß ist die maximale Bewegungsenergie der Elektronen und welche Gegenspannung bremst sie ab?',
          zwischen: [{ titel: 'Photonenenergie', frage: 'Berechne E = h c : λ in eV.', praefix: 'E_\\text{Ph}=', loesung: Eph, einheit: 'eV' }, { titel: 'Bewegungsenergie', frage: 'Berechne E_kin = E_Ph − W_A.', praefix: 'E_\\text{kin}=', loesung: Ek, einheit: 'eV', rel: 0.03 }],
          ziel: { titel: 'Gegenspannung', frage: 'Welche Gegenspannung U₀ ist nötig?', praefix: 'U_0=', loesung: Ek, einheit: 'V', rel: 0.03 },
          tipps: ['h c ≈ 1240 eV · nm', 'e U₀ = E_kin: in eV gerechnet ist U₀ (in V) gleich E_kin (in eV).'], weg: ['E_\\text{Ph}=\\dfrac{1240}{' + lam + '}\\,\\text{eV}\\approx ' + fmt(Eph) + '\\,\\text{eV}', 'E_\\text{kin}\\approx ' + fmt(Ek) + '\\,\\text{eV},\\ U_0\\approx ' + fmt(Ek) + '\\,\\text{V}'] });
      },
      function (st) {
        var x = aus(METALLE), lG = 1240 / x[1], fG = x[1] * e / h;
        return rechne(st, { text: 'Die Austrittsarbeit von ' + x[0] + ' beträgt ' + tt(x[1]) + ' eV. Berechne Grenzfrequenz und Grenzwellenlänge für den Photoeffekt.',
          zwischen: [{ titel: 'Grenzfrequenz', frage: 'Berechne f_G = W_A : h (W_A in J).', praefix: 'f_G=', loesung: fG, einheit: 'Hz' }],
          ziel: { titel: 'Grenzwellenlänge', frage: 'Berechne λ_G = c : f_G in nm.', praefix: '\\lambda_G=', loesung: lG, einheit: 'nm' },
          tipps: ['An der Grenze reicht die Photonenenergie gerade für die Austrittsarbeit.', 'λ_G = h c : W_A ≈ 1240 eV·nm : W_A'], weg: ['f_G=\\dfrac{' + tz(x[1]) + '\\cdot 1{,}602\\cdot 10^{-19}}{6{,}626\\cdot 10^{-34}}\\,\\text{Hz}\\approx ' + fmt(fG) + '\\,\\text{Hz}', '\\lambda_G\\approx ' + fmt(lG) + '\\,\\text{nm}'] });
      },
      function (st) {
        var f1 = aus([5.5, 6, 6.5]) * 1e14, f2 = aus([7.5, 8, 8.5]) * 1e14, WA = aus([1.9, 2.2]), U1 = runde(h * f1 / e - WA, 2), U2 = runde(h * f2 / e - WA, 2), hh = e * (U2 - U1) / (f2 - f1);
        return rechne(st, { text: 'Bei einem Photoeffekt-Versuch misst man bei f₁ = ' + fmt(f1) + ' Hz die Gegenspannung ' + tt(U1) + ' V und bei f₂ = ' + fmt(f2) + ' Hz die Gegenspannung ' + tt(U2) + ' V. Bestimme daraus das plancksche Wirkungsquantum.',
          zwischen: [{ titel: 'Steigung', frage: 'Berechne ΔU : Δf.', praefix: '\\dfrac{\\Delta U}{\\Delta f}=', loesung: (U2 - U1) / (f2 - f1), einheit: 'V·s' }],
          ziel: { titel: 'Wirkungsquantum', frage: 'Berechne h = e · ΔU : Δf.', praefix: 'h=', loesung: hh, einheit: 'Js', rel: 0.03 },
          tipps: ['e U₀ = h f − W_A ist eine Gerade mit Steigung h.', 'h = e · (U₂ − U₁) : (f₂ − f₁)'], weg: ['h=1{,}602\\cdot 10^{-19}\\cdot\\dfrac{' + tz(U2) + '-' + tz(U1) + '}{' + fmt(f2 - f1) + '}\\,\\text{Js}\\approx ' + fmt(hh) + '\\,\\text{Js}'] });
      }
    ]
  });

  /* ================= Q1.12 De Broglie ================= */
  A.thema('Q1.12', {
    kurz: 'De Broglie: Auch Teilchen mit Impuls p haben eine Wellenlänge ' + m('\\lambda=\\frac{h}{p}') + '. Für Elektronen nach der Beschleunigungsspannung U: ' + m('p=\\sqrt{2\\,m\\,e\\,U}') + ', also ' + m('\\lambda=\\frac{h}{\\sqrt{2\\,m\\,e\\,U}}') + '. Nachweis: Elektronenbeugung an Graphit (Ringe) und Interferenz am Doppelspalt – das Muster entspricht genau dieser Wellenlänge. Umgekehrt haben Photonen einen Impuls ' + m('p=\\frac{h}{\\lambda}=\\frac{E}{c}') + '.',
    beispiel: { aufgabe: 'Wie groß ist die De-Broglie-Wellenlänge von Elektronen nach 4 kV?', loesung: m('\\lambda=\\frac{6{,}626\\cdot 10^{-34}}{\\sqrt{2\\cdot 9{,}109\\cdot 10^{-31}\\cdot 1{,}602\\cdot 10^{-19}\\cdot 4000}}\\,\\text{m}\\approx 1{,}94\\cdot 10^{-11}\\,\\text{m}') },
    arten: [
      function (st) {
        var U = aus([50, 100, 150, 1000, 2000, 4000, 5000]), p = Math.sqrt(2 * me * e * U), lam = h / p;
        return rechne(st, { text: 'Elektronen werden mit ' + U + ' V beschleunigt. Berechne ihren Impuls und ihre De-Broglie-Wellenlänge.',
          zwischen: [{ titel: 'Impuls', frage: 'Berechne p = √(2 m e U).', praefix: 'p=', loesung: p, einheit: 'kg·m/s' }],
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ = h : p.', praefix: '\\lambda=', loesung: lam, einheit: 'm' },
          tipps: ['Aus ½ m v² = e U folgt p = m v = √(2 m e U).', 'λ = h : p'], weg: ['p\\approx ' + fmt(p) + '\\,\\text{kg}\\tfrac{\\text{m}}{\\text{s}}', '\\lambda=\\dfrac{6{,}626\\cdot 10^{-34}}{' + fmt(p) + '}\\,\\text{m}\\approx ' + fmt(lam) + '\\,\\text{m}'] });
      },
      function (st) {
        var lam = aus([400, 500, 633, 700]), p = h / (lam * 1e-9);
        return rechne(st, { text: 'Wie groß ist der Impuls eines Photons mit der Wellenlänge ' + lam + ' nm?',
          formel: { liste: ['p=\\dfrac{h}{\\lambda}', 'p=h\\cdot\\lambda', 'p=\\dfrac{\\lambda}{h}'] },
          ziel: { titel: 'Impuls', frage: 'Berechne p.', praefix: 'p=', loesung: p, einheit: 'kg·m/s' },
          tipps: ['De-Broglie-Beziehung gilt auch für Photonen.', 'λ in m einsetzen.'], weg: ['p=\\dfrac{6{,}626\\cdot 10^{-34}}{' + lam + '\\cdot 10^{-9}}\\,\\text{kg}\\tfrac{\\text{m}}{\\text{s}}\\approx ' + fmt(p) + '\\,\\text{kg}\\tfrac{\\text{m}}{\\text{s}}'] });
      },
      function (st) {
        var m2 = aus([['ein Tennisball', 0.058, 50], ['ein Staubkorn', 1e-9, 0.01], ['ein Mensch', 70, 1.5]]), lam = h / (m2[1] * m2[2]);
        return rechne(st, { text: 'Berechne die De-Broglie-Wellenlänge für ' + m2[0] + ' (m = ' + fmt(m2[1]) + ' kg, v = ' + tt(m2[2]) + ' m/s). Warum beobachtet man bei solchen Körpern keine Beugung?',
          zwischen: [{ titel: 'Impuls', frage: 'Berechne p = m v.', praefix: 'p=', loesung: m2[1] * m2[2], einheit: 'kg·m/s' }],
          ziel: { titel: 'Wellenlänge', frage: 'Berechne λ = h : p.', praefix: '\\lambda=', loesung: lam, einheit: 'm' },
          tipps: ['λ = h : (m v)', 'Vergleiche λ mit der Größe von Spalten und Hindernissen: Beugung wird erst merklich, wenn sie ähnlich groß sind.'], weg: ['\\lambda=\\dfrac{6{,}626\\cdot 10^{-34}}{' + fmt(m2[1] * m2[2]) + '}\\,\\text{m}\\approx ' + fmt(lam) + '\\,\\text{m}', { text: 'Die Wellenlänge ist winzig im Vergleich zu jeder Öffnung, darum ist keine Beugung messbar.' }] });
      }
    ]
  });

  /* ================= Q1.13 Quantenobjekte deuten ================= */
  A.thema('Q1.13', {
    kurz: 'Photonen und Elektronen sind Quantenobjekte: Sie werden als einzelne „Klicks“ nachgewiesen (Teilchenaspekt), ihre Verteilung gehorcht aber einem Interferenzmuster (Wellenaspekt). Wo ein einzelnes Quantenobjekt nachgewiesen wird, ist zufällig; nur die Wahrscheinlichkeit ist bestimmt (proportional zum Quadrat der Wellenamplitude). Gibt es eine Welcher-Weg-Information, verschwindet das Interferenzmuster. Kopenhagener Deutung: Quantenobjekte haben vor der Messung keinen festen Ort; Begriffe aus der Alltagswelt (Bahn, Teilchen, Welle) passen nur eingeschränkt.',
    beispiel: { aufgabe: 'Was zeigt der Doppelspaltversuch mit einzelnen Photonen?', loesung: 'Jedes Photon landet an einem zufälligen Punkt. Nach vielen Photonen entsteht trotzdem das Interferenzmuster: Das Muster beschreibt die Wahrscheinlichkeit.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'Ein Doppelspaltversuch wird mit stark abgeschwächtem Licht durchgeführt, sodass immer nur ein Photon unterwegs ist. Was beobachtet man nach langer Zeit?', a: ['Die einzelnen Treffer ergeben zusammen das Interferenzmuster.', 'Zwei helle Streifen hinter den Spalten.', 'Eine gleichmäßige Verteilung ohne Muster.', 'Gar nichts, ein Photon interferiert nicht.'], t: 'Jedes Photon wird an einer Stelle nachgewiesen.', e: 'Einzelne Photonen landen zufällig, häufen sich aber dort, wo das Wellenbild Maxima vorhersagt.' },
          { f: 'Was passiert mit dem Interferenzmuster, wenn man misst, durch welchen Spalt ein Elektron geht?', a: ['Es verschwindet.', 'Es wird schärfer.', 'Es verschiebt sich.', 'Nichts ändert sich.'], t: 'Welcher-Weg-Information.', e: 'Liegt eine Welcher-Weg-Information vor, gibt es keine Interferenz mehr; man erhält die Summe zweier Einzelspaltbilder.' },
          { f: 'Was lässt sich über den Auftreffort eines einzelnen Elektrons hinter dem Doppelspalt vorhersagen?', a: ['nur die Wahrscheinlichkeit für jeden Ort', 'der genaue Ort', 'nur, dass es in der Mitte landet', 'gar nichts'], t: 'Das Ergebnis eines Einzelereignisses ist zufällig.', e: 'Die Quantenphysik liefert Wahrscheinlichkeiten. Die Verteilung vieler Ereignisse ist determiniert, das Einzelereignis nicht.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Was besagt die Kopenhagener Deutung über den Ort eines Elektrons vor der Messung?', a: ['Es hat keinen festgelegten Ort; erst die Messung liefert einen Wert.', 'Es hat einen festen, uns nur unbekannten Ort.', 'Es ist an beiden Spalten gleichzeitig als zwei Teilchen.', 'Es existiert vor der Messung nicht.'], t: 'Der Ort ist keine „verborgene“ Eigenschaft.', e: 'Nach der Kopenhagener Deutung sind Messgrößen vor der Messung nicht festgelegt. Einstein lehnte das ab („Gott würfelt nicht“).' },
          { f: 'Warum ist die Vorstellung einer Flugbahn bei Elektronen am Doppelspalt problematisch?', a: ['Eine Bahn würde einen Weg festlegen, dann gäbe es kein Interferenzmuster.', 'Elektronen sind zu schnell.', 'Elektronen sind zu leicht.', 'Elektronen fliegen nie geradeaus.'], t: 'Denke an die Welcher-Weg-Information.', e: 'Hätte das Elektron eine Bahn durch einen Spalt, gäbe es eine Welcher-Weg-Information und keine Interferenz.' },
          { f: 'Welche Aussage über Quantenobjekte ist richtig?', a: ['Sie zeigen je nach Experiment Wellen- oder Teilchenaspekte, sind aber weder klassische Welle noch klassisches Teilchen.', 'Sie sind kleine Kugeln.', 'Sie sind klassische Wellen.', 'Sie verhalten sich genau wie Billardkugeln.'], t: 'Beide Modelle haben Grenzen.', e: 'Quantenobjekte sind eine eigene Klasse von Objekten. Wellen- und Teilchenmodell beschreiben jeweils nur Aspekte.' }
        ]);
      }
    ]
  });

  /* ================= Q1.14 Induktion ================= */
  A.thema('Q1.14', {
    kurz: 'Der magnetische Fluss durch eine Fläche A senkrecht zu B ist ' + m('\\Phi=B\\cdot A') + ' (Einheit Weber, Wb = T·m²). Ändert sich der Fluss durch eine Spule mit n Windungen, wird eine Spannung induziert: ' + m('U_\\text{ind}=-n\\cdot\\dot\\Phi') + ' bzw. mittlere ' + m('U_\\text{ind}=-n\\,\\frac{\\Delta\\Phi}{\\Delta t}') + '. Spezialfälle: ' + m('U=-n\\,A\\,\\dot B') + ' (Fläche konstant) und ' + m('U=-n\\,B\\,\\dot A') + ' (Feld konstant); für einen bewegten Leiter ' + m('U=B\\,l\\,v') + '. Lenz: Der Induktionsstrom ist so gerichtet, dass er seiner Ursache entgegenwirkt (Minuszeichen; Thomsonscher Ringversuch).',
    beispiel: { aufgabe: 'Eine Spule (n = 500, A = 20 cm²) steht in einem Feld, das in 0,1 s von 0 auf 40 mT steigt. Wie groß ist |U|?', loesung: m('|U|=500\\cdot 0{,}002\\cdot\\frac{0{,}04}{0{,}1}\\,\\text{V}=0{,}4\\,\\text{V}') },
    arten: [
      function (st) {
        var n = aus([100, 200, 500, 1000]), Acm = aus([10, 20, 25, 50]), dB = aus([10, 20, 40, 50, 80]) * 1e-3, dt = aus([0.05, 0.1, 0.2, 0.5]), U = n * Acm * 1e-4 * dB / dt;
        return rechne(st, { text: 'Eine Spule (n = ' + n + ', Querschnitt ' + Acm + ' cm²) steht senkrecht in einem Magnetfeld, dessen Flussdichte in ' + tt(dt) + ' s gleichmäßig um ' + tt(dB * 1000) + ' mT zunimmt. Wie groß ist der Betrag der Induktionsspannung?',
          formel: { liste: ['|U|=n\\cdot A\\cdot\\dfrac{\\Delta B}{\\Delta t}', '|U|=n\\cdot B\\cdot\\dfrac{\\Delta A}{\\Delta t}', '|U|=\\dfrac{n\\cdot\\Delta B}{A\\cdot\\Delta t}'] },
          zwischen: [{ titel: 'Flussänderung', frage: 'Berechne ΔΦ = A · ΔB.', praefix: '\\Delta\\Phi=', loesung: Acm * 1e-4 * dB, einheit: 'Wb' }],
          ziel: { titel: 'Induktionsspannung', frage: 'Berechne |U| = n · ΔΦ : Δt.', praefix: '|U|=', loesung: U, einheit: 'V' },
          tipps: ['A in m²: 1 cm² = 10⁻⁴ m²; B in T.', 'Die Fläche bleibt gleich, das Feld ändert sich.'], weg: ['\\Delta\\Phi=' + fmt(Acm * 1e-4) + '\\cdot ' + fmt(dB) + '\\,\\text{Wb}=' + fmt(Acm * 1e-4 * dB) + '\\,\\text{Wb}', '|U|=' + n + '\\cdot\\dfrac{' + fmt(Acm * 1e-4 * dB) + '}{' + tz(dt) + '}\\,\\text{V}\\approx ' + fmt(U) + '\\,\\text{V}'] });
      },
      function (st) {
        var B = aus([0.05, 0.1, 0.2, 0.5]), lcm = aus([5, 10, 20, 50]), v = aus([0.2, 0.5, 1, 2, 5]), U = B * lcm / 100 * v;
        return rechne(st, { text: 'Ein Leiterstück der Länge ' + lcm + ' cm wird mit ' + tt(v) + ' m/s senkrecht durch ein Magnetfeld (B = ' + tt(B) + ' T) bewegt. Welche Spannung wird zwischen seinen Enden induziert?',
          formel: { titel: 'Formel', frage: 'Die überstrichene Fläche wächst pro Sekunde um l · v. Welche Formel folgt?', liste: ['U=B\\cdot l\\cdot v', 'U=\\dfrac{B\\cdot l}{v}', 'U=B\\cdot v^2'] },
          ziel: { titel: 'Induktionsspannung', frage: 'Berechne U.', praefix: 'U=', loesung: U, einheit: 'V' },
          tipps: ['U = B · Ȧ mit Ȧ = l · v', 'l in m einsetzen.'], weg: ['U=' + tz(B) + '\\cdot ' + tz(lcm / 100) + '\\cdot ' + tz(v) + '\\,\\text{V}=' + fmt(U) + '\\,\\text{V}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Aluminiumring hängt vor einer Spule. Beim Einschalten des Stroms wird der Ring weggestoßen. Warum?', a: ['Der induzierte Ringstrom erzeugt ein Gegenfeld (Lenz), das Spule und Ring abstoßen lässt.', 'Aluminium ist magnetisch.', 'Der Ring wird elektrisch aufgeladen.', 'Die Spule wird warm.'], t: 'Lenzsche Regel: Die Wirkung hemmt ihre Ursache.', e: 'Der zunehmende Fluss induziert einen Strom im Ring. Dessen Magnetfeld ist dem Spulenfeld entgegengerichtet: Abstoßung.' },
          { f: 'Was passiert beim Ausschalten des Spulenstroms mit dem Ring (Thomsonscher Ringversuch)?', a: ['Er wird kurz angezogen.', 'Er wird wieder abgestoßen.', 'Nichts.', 'Er dreht sich.'], t: 'Jetzt nimmt der Fluss ab.', e: 'Der Ringstrom wirkt der Abnahme entgegen: Sein Feld ist dem Spulenfeld gleichgerichtet, der Ring wird angezogen.' },
          { f: 'Ein geschlitzter Ring wird verwendet. Was beobachtet man beim Einschalten?', a: ['Keine Bewegung, weil kein Strom fließen kann.', 'Eine stärkere Abstoßung.', 'Eine Anziehung.', 'Der Ring glüht.'], t: 'Es wird zwar eine Spannung induziert, aber …', e: 'Ohne geschlossenen Ring fließt kein Induktionsstrom, also gibt es kein Gegenfeld und keine Kraft.' },
          { f: 'Wofür steht das Minuszeichen im Induktionsgesetz?', a: ['für die lenzsche Regel: Die Induktion wirkt ihrer Ursache entgegen', 'für die negative Ladung der Elektronen', 'für einen Rechenfehler', 'dafür, dass die Spannung immer negativ ist'], t: 'Energieerhaltung.', e: 'Das Minuszeichen drückt die lenzsche Regel aus; sonst würde sich die Induktion selbst verstärken und die Energieerhaltung verletzen.' },
          { f: 'Eine Leiterschaukel hängt im Feld eines Hufeisenmagneten und wird angestoßen. Zwischen ihren Enden misst man eine Spannung. Warum?', a: ['Auf die mitbewegten Elektronen wirkt die Lorentzkraft; sie werden zu einem Ende verschoben.', 'Der Magnet gibt Elektronen an die Schaukel ab.', 'Die Reibung an der Luft lädt die Schaukel auf.', 'Das Magnetfeld erwärmt den Leiter.'], t: 'Bewegte Ladungen im Magnetfeld …', e: 'Bewegt sich der Leiter senkrecht zum Feld, bewegen sich die Elektronen mit. Die Lorentzkraft verschiebt sie längs des Leiters; so entsteht die Induktionsspannung U = B · l · v.' }
        ]);
      }
    ]
  });

  /* ================= Q1.15 Generator ================= */
  A.thema('Q1.15', {
    kurz: 'Dreht sich eine Spule (n Windungen, Fläche A) mit ω in einem homogenen Feld B, ändert sich der Fluss periodisch: ' + m('\\Phi(t)=B\\,A\\cos(\\omega t)') + '. Es entsteht eine sinusförmige Wechselspannung ' + m('U(t)=\\hat U\\,\\sin(\\omega t)') + ' mit dem Scheitelwert ' + m('\\hat U=n\\,B\\,A\\,\\omega') + '. Für die Leistung an einem Widerstand zählt der Effektivwert ' + m('U_\\text{eff}=\\frac{\\hat U}{\\sqrt2}') + ' (Netz: 230 V effektiv, 325 V Scheitelwert, 50 Hz).',
    beispiel: { aufgabe: 'Eine Spule (n = 200, A = 50 cm²) dreht sich 25-mal pro Sekunde im Feld 0,1 T. Wie groß ist Û?', loesung: m('\\hat U=200\\cdot 0{,}1\\cdot 0{,}005\\cdot 2\\pi\\cdot 25\\,\\text{V}\\approx 15{,}7\\,\\text{V}') },
    arten: [
      function (st) {
        var n = aus([100, 200, 300, 500]), Acm = aus([20, 40, 50, 100]), B = aus([0.05, 0.1, 0.2]), f = aus([10, 25, 50]), om = 2 * PI * f, U = n * B * Acm * 1e-4 * om;
        return rechne(st, { text: 'Eine Generatorspule dreht sich gleichmäßig im homogenen Magnetfeld. Wie groß sind Scheitelwert und Effektivwert der Spannung?', geg: [['n', n, ''], ['A', Acm, 'cm²'], ['B', B, 'T'], ['f', f, 'Hz']],
          zwischen: [{ titel: 'Winkelgeschwindigkeit', frage: 'Berechne ω = 2π f.', praefix: '\\omega=', loesung: om, einheit: '1/s' }, { titel: 'Scheitelwert', frage: 'Berechne Û = n B A ω.', praefix: '\\hat U=', loesung: U, einheit: 'V' }],
          ziel: { titel: 'Effektivwert', frage: 'Berechne U_eff = Û : √2.', praefix: 'U_\\text{eff}=', loesung: U / Math.SQRT2, einheit: 'V' },
          tipps: ['A in m² umrechnen.', 'Û = n B A ω, U_eff = Û : √2'], weg: ['\\hat U=' + n + '\\cdot ' + tz(B) + '\\cdot ' + fmt(Acm * 1e-4) + '\\cdot ' + fmt(om) + '\\,\\text{V}\\approx ' + fmt(U) + '\\,\\text{V}', 'U_\\text{eff}\\approx ' + fmt(U / Math.SQRT2) + '\\,\\text{V}'] });
      },
      function (st) {
        var Ue = aus([6, 12, 24, 230]), Us = Ue * Math.SQRT2;
        return rechne(st, { text: 'Eine sinusförmige Wechselspannung hat den Effektivwert ' + Ue + ' V. Wie groß ist der Scheitelwert, und welche Spannung liegt zwischen den beiden Extremwerten?',
          zwischen: [{ titel: 'Scheitelwert', frage: 'Berechne Û = U_eff · √2.', praefix: '\\hat U=', loesung: Us, einheit: 'V' }],
          ziel: { titel: 'Spitze-Spitze', frage: 'Wie groß ist die Spannung von −Û bis +Û?', praefix: 'U_\\text{ss}=', loesung: 2 * Us, einheit: 'V' },
          tipps: ['U_eff = Û : √2', 'Von −Û bis +Û sind es 2Û.'], weg: ['\\hat U=' + Ue + '\\cdot\\sqrt2\\,\\text{V}\\approx ' + fmt(Us) + '\\,\\text{V}', 'U_\\text{ss}\\approx ' + fmt(2 * Us) + '\\,\\text{V}'] });
      },
      function (st) {
        var U = aus([10, 15, 20, 325]), f = aus([50, 25, 10]), t = aus([1, 2, 3, 4, 6, 7]) / 1000, Ut = U * Math.sin(2 * PI * f * t);
        return rechne(st, { text: 'Für eine Wechselspannung gilt U(t) = Û sin(ωt) mit Û = ' + U + ' V und f = ' + f + ' Hz. Wie groß ist die Spannung zum Zeitpunkt t = ' + tt(t * 1000) + ' ms?',
          zwischen: [{ titel: 'Winkelgeschwindigkeit', frage: 'Berechne ω = 2π f.', praefix: '\\omega=', loesung: 2 * PI * f, einheit: '1/s' }],
          ziel: { titel: 'Momentanwert', frage: 'Berechne U(t) (RAD!).', praefix: 'U=', loesung: Ut, einheit: 'V', rel: 0.03 },
          tipps: ['t in s einsetzen: ' + tt(t * 1000) + ' ms = ' + tt(t) + ' s.', 'Taschenrechner im Bogenmaß.'], weg: ['U=' + U + '\\cdot\\sin(2\\pi\\cdot ' + f + '\\cdot ' + tz(t) + ')\\,\\text{V}\\approx ' + fmt(Ut) + '\\,\\text{V}'] });
      }
    ]
  });

  /* ================= Q1.16 Transformator und Fernleitung ================= */
  A.thema('Q1.16', {
    kurz: 'Im idealen Transformator gilt ' + m('\\frac{U_2}{U_1}=\\frac{N_2}{N_1}') + ' und (bei Belastung, ohne Verluste) ' + m('\\frac{I_2}{I_1}=\\frac{N_1}{N_2}') + ', die Leistung bleibt gleich: ' + m('U_1 I_1=U_2 I_2') + '. Freileitungen übertragen Energie mit Hochspannung, weil die Verlustleistung ' + m('P_V=I^2\\,R') + ' bei kleinem Strom gering ist. Bei gleicher übertragener Leistung sinken die Verluste mit ' + m('\\frac{1}{U^2}') + '.',
    beispiel: { aufgabe: 'Eine Leitung (R = 10 Ω) überträgt 1 MW. Welcher Anteil geht bei 20 kV und bei 400 kV verloren?', loesung: m('I=50\\,\\text{A}\\Rightarrow P_V=25\\,\\text{kW}\\ (2{,}5\\,\\%);\\ I=2{,}5\\,\\text{A}\\Rightarrow P_V=62{,}5\\,\\text{W}') },
    arten: [
      function (st) {
        var N1 = aus([1000, 1200, 2000]), N2 = aus([50, 100, 200]), U1 = 230, I2 = aus([2, 4, 5, 10]), U2 = U1 * N2 / N1, I1 = I2 * N2 / N1;
        return rechne(st, { text: 'Ein idealer Transformator (N₁ = ' + N1 + ', N₂ = ' + N2 + ') liegt an 230 V. Sekundär fließen ' + I2 + ' A. Berechne U₂ und I₁.',
          zwischen: [{ titel: 'Sekundärspannung', frage: 'Berechne U₂.', praefix: 'U_2=', loesung: U2, einheit: 'V' }],
          ziel: { titel: 'Primärstrom', frage: 'Berechne I₁ aus U₁ I₁ = U₂ I₂.', praefix: 'I_1=', loesung: I1, einheit: 'A' },
          tipps: ['U₂ = U₁ · N₂ : N₁', 'Ströme umgekehrt: I₁ = I₂ · N₂ : N₁'], weg: ['U_2=230\\cdot\\dfrac{' + N2 + '}{' + N1 + '}\\,\\text{V}=' + fmt(U2) + '\\,\\text{V}', 'I_1=' + I2 + '\\cdot\\dfrac{' + N2 + '}{' + N1 + '}\\,\\text{A}=' + fmt(I1) + '\\,\\text{A}'] });
      },
      function (st) {
        var Pm = aus([1, 2, 5, 10]), R = aus([5, 10, 20]), Uk = aus([10, 20, 110, 380]), I = Pm * 1e6 / (Uk * 1e3), PV = I * I * R;
        return rechne(st, { text: 'Über eine Freileitung (R = ' + R + ' Ω) sollen ' + Pm + ' MW bei ' + Uk + ' kV übertragen werden. Welcher Anteil der Leistung geht in der Leitung verloren?',
          zwischen: [{ titel: 'Stromstärke', frage: 'Berechne I = P : U.', praefix: 'I=', loesung: I, einheit: 'A' }, { titel: 'Verlustleistung', frage: 'Berechne P_V = I² R.', praefix: 'P_V=', loesung: PV, einheit: 'W' }],
          ziel: { titel: 'Anteil', frage: 'Welcher Anteil in Prozent ist das?', praefix: '\\tfrac{P_V}{P}=', loesung: PV / (Pm * 1e6) * 100, einheit: '%' },
          tipps: ['MW = 10⁶ W, kV = 10³ V', 'Anteil = P_V : P · 100 %'], weg: ['I=' + fmt(I) + '\\,\\text{A},\\ P_V=' + fmt(PV) + '\\,\\text{W}', '\\tfrac{P_V}{P}\\approx ' + fmt(PV / (Pm * 1e6) * 100) + '\\,\\%'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Die Übertragungsspannung wird bei gleicher Leistung verzehnfacht. Wie ändert sich die Verlustleistung in der Leitung?', a: ['Sie sinkt auf ein Hundertstel.', 'Sie sinkt auf ein Zehntel.', 'Sie bleibt gleich.', 'Sie steigt auf das Hundertfache.'], t: 'I sinkt auf ein Zehntel, P_V = I² R.', e: 'Bei zehnfacher Spannung fließt ein Zehntel des Stroms; I² und damit P_V sinken auf ein Hundertstel.' },
          { f: 'Warum hat ein realer Transformator einen Eisenkern aus voneinander isolierten Blechen?', a: ['um Wirbelströme und damit Verluste zu verringern', 'damit er leichter ist', 'damit er sich nicht magnetisiert', 'damit er Gleichstrom überträgt'], t: 'Auch im Eisenkern wird eine Spannung induziert.', e: 'Im massiven Kern würden große Wirbelströme fließen und ihn erhitzen. Isolierte Bleche unterbrechen diese Ströme.' },
          { f: 'Wozu dienen Umspannwerke in der Energieversorgung?', a: ['Sie transformieren die Spannung zwischen den Netzebenen (z. B. 380 kV ↔ 10 kV).', 'Sie speichern Energie.', 'Sie erzeugen Strom.', 'Sie wandeln Wechselstrom in Gleichstrom.'], t: 'Fernleitung mit Hochspannung, Haushalt mit 230 V.', e: 'Transformatoren in Umspannwerken passen die Spannung an: hoch für den Transport, niedrig für die Verteilung.' }
        ]);
      }
    ]
  });

  /* ================= Q1.17 Kondensator ================= */
  A.thema('Q1.17', {
    kurz: 'Ein Kondensator speichert Ladung: ' + m('Q=C\\cdot U') + ', C ist die Kapazität (Einheit Farad, ' + m('1\\,\\text{F}=1\\,\\tfrac{\\text{C}}{\\text{V}}') + '). Plattenkondensator: ' + m('C=\\varepsilon_0\\,\\varepsilon_r\\,\\frac{A}{d}') + ' mit ' + m('\\varepsilon_0=8{,}854\\cdot 10^{-12}\\,\\tfrac{\\text{F}}{\\text{m}}') + ' und der Dielektrizitätszahl ' + m('\\varepsilon_r') + ' des Materials zwischen den Platten. Die gespeicherte Energie ist die Fläche unter dem Graphen im Q-U-Diagramm: ' + m('E=\\tfrac12\\,Q\\,U=\\tfrac12\\,C\\,U^2') + '.',
    beispiel: { aufgabe: 'Ein Plattenkondensator (A = 0,04 m², d = 2 mm, Luft) wird an 200 V geladen. Wie groß ist Q?', loesung: m('C=8{,}854\\cdot 10^{-12}\\cdot\\frac{0{,}04}{0{,}002}\\,\\text{F}\\approx 177\\,\\text{pF},\\ Q\\approx 3{,}5\\cdot 10^{-8}\\,\\text{C}') },
    arten: [
      function (st) {
        var Acm = aus([100, 200, 400, 900]), dmm = aus([0.5, 1, 2, 5]), er = aus([1, 1, 2.5, 5]), U = aus([100, 200, 500]), C = eps0 * er * Acm * 1e-4 / (dmm / 1000);
        return rechne(st, { text: 'Ein Plattenkondensator hat die Plattenfläche ' + Acm + ' cm² und den Abstand ' + tt(dmm) + ' mm' + (er > 1 ? ', dazwischen ein Dielektrikum mit εr = ' + tt(er) : ' (Luft)') + '. Er wird an ' + U + ' V geladen. Berechne Kapazität und Ladung.',
          formel: { liste: ['C=\\varepsilon_0\\,\\varepsilon_r\\,\\dfrac{A}{d}', 'C=\\varepsilon_0\\,\\varepsilon_r\\,\\dfrac{d}{A}', 'C=\\varepsilon_0\\,A\\,d'] },
          zwischen: [{ titel: 'Kapazität', frage: 'Berechne C (A in m², d in m).', praefix: 'C=', loesung: C, einheit: 'F' }],
          ziel: { titel: 'Ladung', frage: 'Berechne Q = C U.', praefix: 'Q=', loesung: C * U, einheit: 'C' },
          tipps: ['1 cm² = 10⁻⁴ m², 1 mm = 10⁻³ m', 'Q = C · U'], weg: ['C=8{,}854\\cdot 10^{-12}\\cdot ' + tz(er) + '\\cdot\\dfrac{' + fmt(Acm * 1e-4) + '}{' + fmt(dmm / 1000) + '}\\,\\text{F}\\approx ' + fmt(C) + '\\,\\text{F}', 'Q\\approx ' + fmt(C * U) + '\\,\\text{C}'] });
      },
      function (st) {
        var C = aus([1, 2.2, 4.7, 10, 100, 470, 1000]), U = aus([5, 9, 12, 24, 50]), E = 0.5 * C * 1e-6 * U * U;
        return rechne(st, { text: 'Ein Kondensator mit C = ' + tt(C) + ' µF wird auf ' + U + ' V aufgeladen. Wie viel Ladung und wie viel Energie speichert er?',
          zwischen: [{ titel: 'Ladung', frage: 'Berechne Q = C U.', praefix: 'Q=', loesung: C * 1e-6 * U, einheit: 'C' }],
          ziel: { titel: 'Energie', frage: 'Berechne E = ½ C U².', praefix: 'E=', loesung: E, einheit: 'J' },
          tipps: ['µF = 10⁻⁶ F', 'Die Energie ist die Dreiecksfläche im Q-U-Diagramm: ½ Q U.'], weg: ['Q=' + fmt(C * 1e-6) + '\\cdot ' + U + '\\,\\text{C}=' + fmt(C * 1e-6 * U) + '\\,\\text{C}', 'E=\\tfrac12\\cdot ' + fmt(C * 1e-6) + '\\cdot ' + U + '^2\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein geladener Plattenkondensator wird von der Quelle getrennt. Dann vergrößert man den Plattenabstand. Was passiert?', a: ['Q bleibt gleich, C sinkt, U steigt.', 'Q sinkt, U bleibt gleich.', 'Alles bleibt gleich.', 'U sinkt.'], t: 'Ohne Quelle kann keine Ladung abfließen.', e: 'Q bleibt konstant. C = ε₀ A : d wird kleiner, also steigt U = Q : C.' },
          { f: 'Was gibt die Fläche unter dem Graphen im Q-U-Diagramm beim Aufladen an?', a: ['die gespeicherte Energie', 'die Kapazität', 'die Stromstärke', 'die Ladezeit'], t: 'Arbeit = Spannung mal Ladung, für jede kleine Portion.', e: 'Jedes kleine ΔQ wird gegen die momentane Spannung U transportiert. Summiert ergibt sich die Fläche ½ Q U = Energie.' },
          { f: 'Wie ändert sich die Kapazität, wenn man ein Dielektrikum mit εr = 4 zwischen die Platten schiebt?', a: ['Sie wird viermal so groß.', 'Sie wird ein Viertel.', 'Sie bleibt gleich.', 'Sie wird doppelt so groß.'], t: 'C = ε₀ εr A : d', e: 'Die Kapazität ist proportional zu εr.' },
          { f: 'Wo setzt man Kondensatoren als Energiespeicher ein?', a: ['im Blitzlicht einer Kamera, zur Pufferung von Netzteilen, im Defibrillator', 'als Langzeitspeicher für Solarstrom über Monate', 'als Ersatz für Autobatterien', 'gar nicht'], t: 'Kondensatoren geben ihre Energie sehr schnell ab.', e: 'Kondensatoren speichern wenig Energie, können sie aber sehr schnell abgeben: Blitz, Defibrillator, Puffer.' }
        ]);
      }
    ]
  });

  /* ================= Q1.18 Auf- und Entladen ================= */
  A.thema('Q1.18', {
    kurz: 'Wird ein Kondensator C über einen Widerstand R entladen, nehmen Spannung und Stromstärke exponentiell ab: ' + m('U(t)=U_0\\,e^{-\\frac{t}{RC}}') + ', ' + m('I(t)=I_0\\,e^{-\\frac{t}{RC}}') + ' mit ' + m('I_0=\\frac{U_0}{R}') + '. Die Zeitkonstante ist ' + m('\\tau=R\\,C') + '; nach τ ist der Wert auf etwa 37 % gefallen, nach ' + m('t_H=R\\,C\\,\\ln 2') + ' auf die Hälfte. Beim Aufladen: ' + m('U(t)=U_0\\,(1-e^{-t/RC})') + ', der Strom nimmt genauso exponentiell ab.',
    beispiel: { aufgabe: 'C = 100 µF wird über R = 10 kΩ von 10 V entladen. Wie groß ist U nach 2 s?', loesung: m('RC=1\\,\\text{s},\\ U=10\\cdot e^{-2}\\,\\text{V}\\approx 1{,}35\\,\\text{V}') },
    arten: [
      function (st) {
        var R = aus([1, 2, 4.7, 10, 22]) * 1e3, C = aus([47, 100, 220, 470]) * 1e-6, U0 = aus([6, 9, 10, 12]), tau = R * C, t = runde(tau * aus([0.5, 1, 1.5, 2, 3]), 2), U = U0 * Math.exp(-t / tau);
        return rechne(st, { text: 'Ein Kondensator (C = ' + tt(C * 1e6) + ' µF), geladen auf ' + U0 + ' V, wird über R = ' + tt(R / 1000) + ' kΩ entladen. Wie groß ist die Spannung nach ' + tt(t) + ' s?',
          zwischen: [{ titel: 'Zeitkonstante', frage: 'Berechne τ = R C.', praefix: '\\tau=', loesung: tau, einheit: 's' }],
          ziel: { titel: 'Spannung', frage: 'Berechne U(t) = U₀ e^(−t/τ).', praefix: 'U=', loesung: U, einheit: 'V', rel: 0.025 },
          tipps: ['kΩ = 10³ Ω, µF = 10⁻⁶ F', 'e-Funktion mit der Taste eˣ.'], weg: ['\\tau=' + fmt(R) + '\\cdot ' + fmt(C) + '\\,\\text{s}=' + fmt(tau) + '\\,\\text{s}', 'U=' + U0 + '\\cdot e^{-' + tz(t) + '/' + fmt(tau) + '}\\,\\text{V}\\approx ' + fmt(U) + '\\,\\text{V}'] });
      },
      function (st) {
        var R = aus([1, 5, 10, 47]) * 1e3, C = aus([10, 100, 470, 1000]) * 1e-6, tH = R * C * Math.LN2;
        return rechne(st, { text: 'Nach welcher Zeit ist die Spannung beim Entladen eines Kondensators (C = ' + tt(C * 1e6) + ' µF) über R = ' + tt(R / 1000) + ' kΩ auf die Hälfte gefallen?',
          formel: { titel: 'Halbwertszeit', frage: 'Aus ½ = e^(−t/RC) folgt:', liste: ['t_H=R\\,C\\,\\ln 2', 't_H=\\dfrac{R\\,C}{2}', 't_H=\\dfrac{\\ln 2}{R\\,C}'] },
          ziel: { titel: 'Halbwertszeit', frage: 'Berechne t_H.', praefix: 't_H=', loesung: tH, einheit: 's' },
          tipps: ['Logarithmieren: ln(½) = −t : (RC).', 't_H = RC · ln 2 ≈ 0,693 · RC'], weg: ['t_H=' + fmt(R * C) + '\\,\\text{s}\\cdot\\ln 2\\approx ' + fmt(tH) + '\\,\\text{s}'] });
      },
      function (st) {
        var U0 = aus([10, 12]), R = aus([10, 20, 50]) * 1e3, t = aus([1, 2, 5]), tau = aus([1.5, 2.5, 4, 6]), U = runde(U0 * Math.exp(-t / tau), 2), C = -t / Math.log(U / U0) / R;
        return rechne(st, { text: 'Beim Entladen über R = ' + tt(R / 1000) + ' kΩ sinkt die Kondensatorspannung in ' + t + ' s von ' + U0 + ' V auf ' + tt(U) + ' V. Bestimme die Kapazität.',
          zwischen: [{ titel: 'Zeitkonstante', frage: 'Berechne RC = −t : ln(U/U₀).', praefix: 'RC=', loesung: -t / Math.log(U / U0), einheit: 's' }],
          ziel: { titel: 'Kapazität', frage: 'Berechne C = RC : R in µF.', praefix: 'C=', loesung: C * 1e6, einheit: 'µF' },
          tipps: ['U/U₀ = e^(−t/RC) logarithmieren.', 'C = τ : R'], weg: ['RC=-\\dfrac{' + t + '}{\\ln(' + tz(U) + '/' + U0 + ')}\\,\\text{s}\\approx ' + fmt(-t / Math.log(U / U0)) + '\\,\\text{s}', 'C\\approx ' + fmt(C * 1e6) + '\\,\\mu\\text{F}'] });
      }
    ]
  });

  /* ================= Q1.19 Schwingkreis ================= */
  A.thema('Q1.19', {
    kurz: 'Ein elektromagnetischer Schwingkreis besteht aus Kondensator C und Spule L. Der geladene Kondensator entlädt sich über die Spule; der Strom baut ein Magnetfeld auf. Bricht das Feld zusammen, hält die Selbstinduktion den Strom aufrecht und lädt den Kondensator umgekehrt auf. Die Energie pendelt zwischen elektrischem Feld des Kondensators und magnetischem Feld der Spule (wie beim Federpendel zwischen Spann- und Bewegungsenergie). Durch den ohmschen Widerstand wird die Schwingung gedämpft. Eigenfrequenz (Thomson): ' + m('T=2\\pi\\sqrt{L\\,C}') + '.',
    beispiel: { aufgabe: 'Wo steckt die Energie, wenn der Strom im Schwingkreis gerade maximal ist?', loesung: 'Im Magnetfeld der Spule. Der Kondensator ist in diesem Moment ungeladen.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'In welchem Moment ist die Energie im Schwingkreis vollständig im elektrischen Feld des Kondensators gespeichert?', a: ['wenn die Kondensatorspannung maximal und der Strom null ist', 'wenn der Strom maximal ist', 'wenn die Spannung null ist', 'nie'], t: 'Vergleiche mit dem Federpendel im Umkehrpunkt.', e: 'Bei maximaler Spannung ist der Strom null, das Magnetfeld ist verschwunden: Alle Energie steckt im Kondensator.' },
          { f: 'Warum lädt sich der Kondensator nach dem Entladen wieder auf, und zwar umgekehrt?', a: ['Die Selbstinduktion der Spule hält den Strom aufrecht, wenn das Magnetfeld abnimmt.', 'Die Spannungsquelle lädt nach.', 'Der Widerstand erzeugt Ladung.', 'Das ist ein Messfehler.'], t: 'Lenzsche Regel in der Spule.', e: 'Das zusammenbrechende Magnetfeld induziert eine Spannung, die den Strom weitertreibt und den Kondensator umlädt.' },
          { f: 'Warum nimmt die Amplitude einer elektromagnetischen Schwingung mit der Zeit ab?', a: ['Im ohmschen Widerstand wird Energie in Wärme umgewandelt (Dämpfung).', 'Die Ladung verschwindet.', 'Die Spule verliert ihre Windungen.', 'Die Frequenz wird größer.'], t: 'Jeder reale Draht hat einen Widerstand.', e: 'Bei jedem Umladen wird im Widerstand Wärme erzeugt. Die Schwingung ist gedämpft.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Welches mechanische Bauteil entspricht beim Vergleich mit dem Federpendel dem Kondensator (Energie im elektrischen Feld)?', a: ['die gespannte Feder (Spannenergie)', 'die bewegte Masse (Bewegungsenergie)', 'die Reibung', 'der Aufhängepunkt'], t: 'Spule ↔ Bewegung (Strom), Kondensator ↔ Auslenkung (Ladung).', e: 'Die Ladung entspricht der Auslenkung, der Strom der Geschwindigkeit. Der Kondensator speichert Energie wie die gespannte Feder.' },
          { f: 'Wie ändert sich die Eigenfrequenz eines Schwingkreises, wenn man die Kapazität vervierfacht?', a: ['Sie halbiert sich.', 'Sie verdoppelt sich.', 'Sie vervierfacht sich.', 'Sie bleibt gleich.'], t: 'T = 2π√(LC)', e: 'T wächst mit √C: vierfaches C → doppelte Periodendauer → halbe Frequenz.' },
          { f: 'Mit welchem Gerät kann man den zeitlichen Verlauf der Kondensatorspannung im Schwingkreis sichtbar machen?', a: ['mit einem Oszilloskop oder Messwerterfassungssystem', 'mit einem Thermometer', 'mit einem Geiger-Müller-Zählrohr', 'mit einem Kompass'], t: 'Die Vorgänge sind sehr schnell.', e: 'Ein Oszilloskop zeigt den gedämpften sinusförmigen Verlauf der Spannung.' }
        ]);
      }
    ]
  });
  void jaNein; void textWahl; void S; void aufgabe; void muenze;

  /* ================= Ergänzungen 22.12.2026 (Lehrplan Q1, UV I, III, VI) ================= */
  A.THEMEN['Q1.1'].arten.push(function (st) {   /* Energie beim Federpendel */
    var D = aus([20, 40, 50, 80, 100, 200]), mm = aus([0.1, 0.2, 0.25, 0.4, 0.5]), y = aus([2, 3, 4, 5, 6, 8]) / 100, E = 0.5 * D * y * y, v = Math.sqrt(2 * E / mm);
    return rechne(st, { text: 'Ein Federpendel (D = ' + D + ' N/m, m = ' + tt(mm * 1000) + ' g) wird um ' + tt(y * 100) + ' cm ausgelenkt und losgelassen. Wie schnell ist der Körper beim Durchgang durch die Ruhelage?',
      geg: [['D', D, 'N/m'], ['m', mm, 'kg'], ['\\hat y', y, 'm']],
      formel: { liste: ['\\tfrac12 D\\hat y^2=\\tfrac12 m v_{\\max}^2', 'D\\hat y=m v_{\\max}', '\\tfrac12 D\\hat y^2=m g \\hat y'] },
      zwischen: [{ titel: 'Spannenergie', frage: 'Berechne die Spannenergie im Umkehrpunkt in J.', praefix: 'E=', loesung: E, einheit: 'J' }],
      ziel: { titel: 'Geschwindigkeit', frage: 'In der Ruhelage ist alles Bewegungsenergie. Berechne v in m/s.', praefix: 'v_{\\max}=', loesung: v, einheit: 'm/s' },
      tipps: ['Im Umkehrpunkt steckt die ganze Energie in der Feder, in der Ruhelage ist sie ganz Bewegungsenergie.', 'Auslenkung in Meter und Masse in Kilogramm umrechnen.'],
      weg: ['E=\\tfrac12\\cdot ' + D + '\\cdot ' + tz(y) + '^2\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}', 'v=\\sqrt{\\dfrac{2E}{m}}\\approx ' + fmt(v) + MS] });
  });
  A.THEMEN['Q1.8'].kurz += ' Fliegt ein Elektron mit ' + m('v_0') + ' <b>quer</b> in das Feld eines Plattenkondensators, beschreibt es eine <b>Parabel</b> wie beim waagerechten Wurf: ' + m('a=\\frac{eE}{m_e}') + ', ' + m('t=\\frac{l}{v_0}') + ', Ablenkung ' + m('y=\\frac12 a t^2') + '.';
  A.THEMEN['Q1.8'].arten.push(function (st) {   /* Ablenkung im Querfeld */
    var v0, U, d, l, E, a, t, y;
    do { v0 = aus([2, 3, 4, 5]) * 1e7; U = aus([50, 100, 150, 200]); d = aus([2, 4, 5]) / 100; l = aus([4, 5, 6, 8]) / 100; E = U / d; a = e * E / me; t = l / v0; y = 0.5 * a * t * t; } while (y > 0.4 * d || y < 0.0005);
    return rechne(st, { text: 'Ein Elektron fliegt mit ' + m(fmt(v0) + MS) + ' parallel zu den Platten in einen Kondensator (Länge l = ' + tt(l * 100) + ' cm, Abstand d = ' + tt(d * 100) + ' cm, U = ' + U + ' V). Wie weit wird es beim Durchflug senkrecht abgelenkt?',
      gegeben: H.untereinander(['e=1{,}602\\cdot 10^{-19}\\,\\text{C}', 'm_e=9{,}109\\cdot 10^{-31}\\,\\text{kg}']),
      zwischen: [{ titel: 'Beschleunigung', frage: 'Berechne die Beschleunigung senkrecht zu den Platten (E = U/d).', praefix: 'a=', loesung: a, einheit: 'm/s²' },
                 { titel: 'Flugzeit', frage: 'Wie lange ist das Elektron zwischen den Platten?', praefix: 't=', loesung: t, einheit: 's' }],
      ziel: { titel: 'Ablenkung', frage: 'Berechne y in mm.', praefix: 'y=', loesung: y * 1000, einheit: 'mm' },
      tipps: ['Parallel zu den Platten bleibt die Geschwindigkeit konstant, senkrecht dazu wird gleichmäßig beschleunigt.', 'y = ½ · a · t²; zum Schluss in mm umrechnen.'],
      weg: ['a=\\dfrac{e\\,U}{m_e\\,d}\\approx ' + fmt(a) + '\\,\\tfrac{\\text{m}}{\\text{s}^2}', 't=\\dfrac{l}{v_0}\\approx ' + fmt(t) + '\\,\\text{s}', 'y=\\tfrac12 a t^2\\approx ' + fmt(y * 1000) + '\\,\\text{mm}'] });
  });
  A.THEMEN['Q1.18'].kurz += ' Auch die <b>Stromstärke</b> nimmt beim Entladen exponentiell ab: ' + m('I(t)=I_0\\cdot e^{-\\frac{t}{RC}}') + ' mit ' + m('I_0=\\frac{U_0}{R}') + '.';
  A.THEMEN['Q1.18'].arten.push(function (st) {   /* Stromstärke beim Entladen */
    var C = aus([100, 220, 470, 1000]) * 1e-6, R = aus([1, 2.2, 4.7, 10]) * 1e3, U0 = aus([6, 9, 12, 24]), tau = R * C, t = runde(tau * aus([0.5, 1, 1.5, 2]), 2), I0 = U0 / R, I = I0 * Math.exp(-t / tau);
    return rechne(st, { text: 'Ein Kondensator (C = ' + tt(C * 1e6) + ' µF) ist auf ' + U0 + ' V geladen und wird über R = ' + tt(R / 1000) + ' kΩ entladen. Wie groß ist die Stromstärke nach ' + tt(t) + ' s?',
      formel: { liste: ['I(t)=\\dfrac{U_0}{R}\\cdot e^{-\\frac{t}{RC}}', 'I(t)=\\dfrac{U_0}{R}\\cdot e^{\\frac{t}{RC}}', 'I(t)=\\dfrac{U_0}{R}\\cdot\\left(1-e^{-\\frac{t}{RC}}\\right)'] },
      zwischen: [{ titel: 'Anfangsstromstärke', frage: 'Berechne I₀ in mA.', praefix: 'I_0=', loesung: I0 * 1000, einheit: 'mA' },
                 { titel: 'Zeitkonstante', frage: 'Berechne τ = R · C in s.', praefix: '\\tau=', loesung: tau, einheit: 's' }],
      ziel: { titel: 'Stromstärke', frage: 'Berechne I(t) in mA.', praefix: 'I=', loesung: I * 1000, einheit: 'mA' },
      tipps: ['Zu Beginn wirkt der Kondensator wie eine Spannungsquelle mit U₀.', 'I = I₀ · e^(−t/τ)'],
      weg: ['I_0=\\dfrac{' + U0 + '\\,\\text{V}}{' + tt(R) + '\\,\\Omega}\\approx ' + fmt(I0 * 1000) + '\\,\\text{mA}', '\\tau=' + fmt(tau) + '\\,\\text{s}', 'I\\approx ' + fmt(I0 * 1000) + '\\cdot e^{-' + tz(t) + '/' + fmt(tau) + '}\\,\\text{mA}\\approx ' + fmt(I * 1000) + '\\,\\text{mA}'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
