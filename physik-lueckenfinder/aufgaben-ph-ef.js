/* Aufgaben Physik – Einführungsphase: E1 bis E16.
   Grundlage: Schulinterner Lehrplan Physik SII der Schule (2023), Unterrichtsvorhaben I bis V der EF. */
(function (A) {
  'use strict';
  var H = A.H, P = A.P, ganz = H.ganz, aus = H.aus, muenze = H.muenze, m = H.m, runde = H.runde, S = H.schritt, aufgabe = H.aufgabe,
      wert = P.wert, fmt = P.fmt, tz = P.tz, tt = P.tt, zw = P.zw, jaNein = P.jaNein, textWahl = P.textWahl, rechne = P.rechne, quiz = P.quiz, B = P.B, K = P.K;
  var MS = '\\,\\tfrac{\\text{m}}{\\text{s}}', MS2 = '\\,\\tfrac{\\text{m}}{\\text{s}^2}', g = 9.81, PI = Math.PI;
  function rad(w) { return w * PI / 180; }

  /* ================= E1 Gleichförmige Bewegung ================= */
  A.thema('E1', {
    kurz: 'Bei einer gleichförmigen Bewegung ist die Geschwindigkeit konstant. Ort-Zeit-Gesetz: ' + m('x(t)=x_0+v\\cdot t') + '. Im t-x-Diagramm ist das eine Gerade mit Steigung v, im t-v-Diagramm eine waagerechte Linie; die Fläche unter dieser Linie ist der zurückgelegte Weg. Bewegen sich zwei Körper aufeinander zu, treffen sie sich, wenn ihre Orte gleich sind: ' + m('x_1(t)=x_2(t)') + '.',
    beispiel: { aufgabe: 'Zwei Züge starten gleichzeitig in 120 km Abstand und fahren mit 70 km/h und 50 km/h aufeinander zu. Wann treffen sie sich?', loesung: m('70t=120-50t\\Rightarrow t=\\frac{120}{120}\\,\\text{h}=1\\,\\text{h}') },
    arten: [
      function (st) {
        var x0 = ganz(-20, 40) * 5, v = aus([-4, -2.5, 1.5, 2, 3, 4.5, 6, 12]), t = ganz(3, 20), x = x0 + v * t;
        return rechne(st, { text: 'Ein Körper bewegt sich gleichförmig. Wo befindet er sich zum Zeitpunkt t?', geg: [['x_0', x0, 'm'], ['v', v, 'm/s'], ['t', t, 's']],
          formel: { liste: ['x(t)=x_0+v\\cdot t', 'x(t)=v\\cdot t-x_0', 'x(t)=x_0\\cdot v\\cdot t'] },
          ziel: { titel: 'Ort berechnen', frage: 'Berechne x(t).', praefix: 'x=', loesung: x, einheit: 'm', genau: true },
          tipps: ['Startort plus zurückgelegter Weg.', 'Ein negatives v heißt: Bewegung in negative x-Richtung.'], weg: ['x=' + tz(x0) + '+' + (v < 0 ? '(' + tz(v) + ')' : tz(v)) + '\\cdot ' + t + '=' + tz(x) + '\\,\\text{m}'] });
      },
      function (st) {
        var d = aus([60, 90, 120, 150, 200]), v1 = aus([40, 50, 60, 80]), v2 = aus([30, 40, 70, 100]), t = d / (v1 + v2);
        return rechne(st, { text: 'Zwei Fahrzeuge starten gleichzeitig in ' + d + ' km Abstand und fahren mit ' + v1 + ' km/h und ' + v2 + ' km/h aufeinander zu. Nach welcher Zeit und wo (vom Start des ersten) treffen sie sich?',
          formel: { titel: 'Ansatz', frage: 'Welche Gleichung beschreibt den Treffpunkt?', liste: [v1 + 't=' + d + '-' + v2 + 't', v1 + 't=' + v2 + 't', v1 + 't+' + d + '=' + v2 + 't'] },
          zwischen: [{ titel: 'Treffzeit', frage: 'Löse nach t auf (in h).', praefix: 't=', loesung: t, einheit: 'h' }],
          ziel: { titel: 'Treffpunkt', frage: 'Wie weit ist der Treffpunkt vom Start des ersten Fahrzeugs entfernt?', praefix: 'x=', loesung: v1 * t, einheit: 'km' },
          tipps: ['Gleichsetzen: x₁(t) = x₂(t).', 't = Abstand : (v₁ + v₂)'], weg: ['t=\\dfrac{' + d + '}{' + v1 + '+' + v2 + '}\\,\\text{h}\\approx ' + fmt(t) + '\\,\\text{h}', 'x=' + v1 + '\\cdot ' + fmt(t) + '\\,\\text{km}\\approx ' + fmt(v1 * t) + '\\,\\text{km}'] });
      },
      function (st) {
        var x0 = ganz(1, 4) * 5, v = aus([1, 1.5, 2, 2.5, 3]), x1 = x0 + v * 10, ymax = Math.ceil(x1 / 10) * 10;
        var bild = B.diagramm({ x: [0, 10], y: [0, ymax], dx: 1, dy: ymax / 5, xName: 't in s', yName: 'x in m', linien: [{ punkte: [[0, x0], [10, x1]] }] });
        return rechne(st, { text: 'Bestimme aus dem t-x-Diagramm die Geschwindigkeit und den Startort.', bild: bild,
          zwischen: [{ titel: 'Startort', frage: 'Lies x₀ bei t = 0 ab.', praefix: 'x_0=', loesung: x0, einheit: 'm', rel: 0.05 }],
          ziel: { titel: 'Geschwindigkeit', frage: 'Berechne die Steigung v = Δx : Δt (z. B. von 0 s bis 10 s).', praefix: 'v=', loesung: v, einheit: 'm/s', rel: 0.06 },
          tipps: ['Die Gerade schneidet die x-Achse bei t = 0 im Startort.', 'v = (x(10 s) − x₀) : 10 s'], weg: ['v=\\dfrac{' + tz(x1) + '-' + x0 + '}{10}' + MS + '=' + tz(v) + MS] });
      }
    ]
  });

  /* ================= E2 Gleichmäßig beschleunigte Bewegung ================= */
  A.thema('E2', {
    kurz: 'Bei gleichmäßig beschleunigter Bewegung ist die Beschleunigung ' + m('a=\\frac{\\Delta v}{\\Delta t}') + ' konstant (Einheit ' + m('\\tfrac{\\text{m}}{\\text{s}^2}') + '). Aus der Ruhe gilt ' + m('v=a\\cdot t') + ' und ' + m('s=\\tfrac12\\,a\\,t^2') + '. Mit Anfangsgeschwindigkeit: ' + m('v=v_0+a\\,t') + ', ' + m('s=v_0\\,t+\\tfrac12\\,a\\,t^2') + '. Bremsweg bis zum Stillstand: ' + m('s_B=\\frac{v_0^2}{2a}') + '. Anhalteweg = Reaktionsweg ' + m('v_0\\cdot t_R') + ' + Bremsweg.',
    beispiel: { aufgabe: 'Ein Auto beschleunigt in 8 s von 0 auf 100 km/h. Wie groß ist a?', loesung: m('100\\,\\tfrac{\\text{km}}{\\text{h}}\\approx 27{,}8' + MS + ',\\ a=\\frac{27{,}8}{8}' + MS2 + '\\approx 3{,}5' + MS2) },
    arten: [
      function (st) {
        var vk = aus([50, 72, 100, 108, 120]), t = aus([4, 5, 6, 8, 10, 12]), v = vk / 3.6, a = v / t;
        return rechne(st, { text: 'Ein Fahrzeug beschleunigt gleichmäßig in ' + t + ' s aus dem Stand auf ' + vk + ' km/h. Berechne die Beschleunigung und den Weg in dieser Zeit.',
          zwischen: [{ titel: 'Endgeschwindigkeit in m/s', frage: 'Rechne ' + vk + ' km/h in m/s um.', praefix: 'v=', loesung: v, einheit: 'm/s' },
                     { titel: 'Beschleunigung', frage: 'Berechne a = v : t.', praefix: 'a=', loesung: a, einheit: 'm/s²' }],
          ziel: { titel: 'Weg', frage: 'Berechne s = ½ a t².', praefix: 's=', loesung: 0.5 * a * t * t, einheit: 'm' },
          tipps: ['Erst v in m/s, dann a = Δv : Δt.', 's = ½ · a · t² (oder s = ½ · v · t)'], weg: ['v=' + fmt(v) + MS + ',\\ a=' + fmt(a) + MS2, 's=\\tfrac12\\cdot ' + fmt(a) + '\\cdot ' + t + '^2\\,\\text{m}\\approx ' + fmt(0.5 * a * t * t) + '\\,\\text{m}'] });
      },
      function (st) {
        var vk = aus([30, 50, 70, 100, 130]), a = aus([4, 5, 6, 7, 8]), tR = 1, v = vk / 3.6, sR = v * tR, sB = v * v / (2 * a);
        return rechne(st, { text: 'Ein Auto fährt mit ' + vk + ' km/h. Die Fahrerin reagiert nach ' + tR + ' s und bremst dann mit ' + a + ' m/s². Wie lang ist der Anhalteweg?',
          zwischen: [{ titel: 'Reaktionsweg', frage: 'Berechne den Weg während der Reaktionszeit.', praefix: 's_R=', loesung: sR, einheit: 'm' },
                     { titel: 'Bremsweg', frage: 'Berechne s_B = v² : (2a).', praefix: 's_B=', loesung: sB, einheit: 'm' }],
          ziel: { titel: 'Anhalteweg', frage: 'Addiere beide Wege.', praefix: 's_A=', loesung: sR + sB, einheit: 'm' },
          tipps: ['v in m/s umrechnen: ' + vk + ' : 3,6.', 'Reaktionsweg: gleichförmig; Bremsweg: v² : (2a).'], weg: ['v\\approx ' + fmt(v) + MS + ',\\ s_R\\approx ' + fmt(sR) + '\\,\\text{m}', 's_B=\\dfrac{' + fmt(v) + '^2}{2\\cdot ' + a + '}\\,\\text{m}\\approx ' + fmt(sB) + '\\,\\text{m}', 's_A\\approx ' + fmt(sR + sB) + '\\,\\text{m}'] });
      },
      function (st) {                          /* Weg aus dem t-v-Diagramm */
        var t1 = ganz(2, 5), v1 = aus([4, 6, 8, 10]), t2 = t1 + ganz(2, 4), s = 0.5 * v1 * t1 + v1 * (t2 - t1);
        var bild = B.diagramm({ x: [0, 10], y: [0, 12], dx: 1, dy: 2, xName: 't in s', yName: 'v in m/s', linien: [{ punkte: [[0, 0], [t1, v1], [t2, v1]] }] });
        return rechne(st, { text: 'Das t-v-Diagramm zeigt eine Bewegung von 0 s bis ' + t2 + ' s. Bestimme die Beschleunigung am Anfang und den gesamten Weg.', bild: bild,
          zwischen: [{ titel: 'Beschleunigung', frage: 'Wie groß ist a in den ersten ' + t1 + ' s?', praefix: 'a=', loesung: v1 / t1, einheit: 'm/s²', rel: 0.04 }],
          ziel: { titel: 'Gesamtweg', frage: 'Der Weg ist die Fläche unter dem Graphen (Dreieck + Rechteck).', praefix: 's=', loesung: s, einheit: 'm', rel: 0.04 },
          tipps: ['a ist die Steigung im t-v-Diagramm.', 'Dreieck: ½ · ' + t1 + ' s · ' + v1 + ' m/s, Rechteck: ' + (t2 - t1) + ' s · ' + v1 + ' m/s.'], weg: ['a=' + fmt(v1 / t1) + MS2, 's=\\tfrac12\\cdot ' + t1 + '\\cdot ' + v1 + '+' + (t2 - t1) + '\\cdot ' + v1 + '=' + fmt(s) + '\\,\\text{m}'] });
      }
    ]
  });

  /* ================= E3 Freier Fall ================= */
  A.thema('E3', {
    kurz: 'Ohne Luftwiderstand fallen alle Körper gleich schnell: Sie werden mit der Fallbeschleunigung ' + m('g=9{,}81' + MS2) + ' beschleunigt. Freier Fall aus der Ruhe: ' + m('v=g\\cdot t') + ', ' + m('h=\\tfrac12\\,g\\,t^2') + ', also ' + m('t=\\sqrt{\\frac{2h}{g}}') + ' und ' + m('v=\\sqrt{2\\,g\\,h}') + '. Beim senkrechten Wurf nach oben wird der Körper mit g abgebremst.',
    beispiel: { aufgabe: 'Ein Stein fällt in einen Brunnen; nach 2,0 s hört man den Aufschlag (Schalllaufzeit vernachlässigt). Wie tief ist der Brunnen?', loesung: m('h=\\tfrac12\\cdot 9{,}81\\cdot 2{,}0^2\\,\\text{m}\\approx 19{,}6\\,\\text{m}') },
    arten: [
      function (st) {
        var h = aus([1.5, 5, 10, 20, 45, 80, 125]), t = Math.sqrt(2 * h / g), v = g * t;
        return rechne(st, { text: 'Ein Körper fällt aus ' + tt(h) + ' m Höhe frei herunter. Wie lange fällt er und mit welcher Geschwindigkeit kommt er an?',
          formel: { titel: 'Fallzeit', frage: 'Mit welcher Formel bestimmst du die Fallzeit?', liste: ['t=\\sqrt{\\dfrac{2h}{g}}', 't=\\dfrac{2h}{g}', 't=\\sqrt{2gh}'] },
          zwischen: [{ titel: 'Fallzeit', frage: 'Berechne t.', praefix: 't=', loesung: t, einheit: 's' }],
          ziel: { titel: 'Aufprallgeschwindigkeit', frage: 'Berechne v = g · t.', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['h = ½ g t² nach t umstellen.', 'v = g · t oder v = √(2 g h)'], weg: ['t=\\sqrt{\\dfrac{2\\cdot ' + tz(h) + '}{9{,}81}}\\,\\text{s}\\approx ' + fmt(t) + '\\,\\text{s}', 'v=9{,}81\\cdot ' + fmt(t) + MS + '\\approx ' + fmt(v) + MS] });
      },
      function (st) {
        var t = aus([0.8, 1.2, 1.5, 2, 2.5, 3]), h = 0.5 * g * t * t;
        return rechne(st, { text: 'Ein Stein wird in einen Brunnen fallen gelassen. Nach ' + tt(t) + ' s schlägt er unten auf (Schalllaufzeit vernachlässigen). Wie tief ist der Brunnen?',
          formel: { liste: ['h=\\tfrac12\\,g\\,t^2', 'h=g\\,t', 'h=\\tfrac12\\,g\\,t'] },
          ziel: { titel: 'Tiefe', frage: 'Berechne h.', praefix: 'h=', loesung: h, einheit: 'm' },
          tipps: ['Freier Fall aus der Ruhe: h = ½ g t².', 'Erst t², dann mal ½ · 9,81.'], weg: ['h=\\tfrac12\\cdot 9{,}81\\cdot ' + tz(t) + '^2\\,\\text{m}\\approx ' + fmt(h) + '\\,\\text{m}'] });
      },
      function (st) {
        var v0 = aus([5, 8, 10, 12, 15, 20]), tS = v0 / g, hS = v0 * v0 / (2 * g);
        return rechne(st, { text: 'Ein Ball wird mit ' + v0 + ' m/s senkrecht nach oben geworfen. Nach welcher Zeit erreicht er den höchsten Punkt, und wie hoch steigt er?',
          zwischen: [{ titel: 'Steigzeit', frage: 'Am höchsten Punkt ist v = 0. Berechne t = v₀ : g.', praefix: 't_S=', loesung: tS, einheit: 's' }],
          ziel: { titel: 'Steighöhe', frage: 'Berechne h = v₀ t − ½ g t² (oder v₀² : 2g).', praefix: 'h=', loesung: hS, einheit: 'm' },
          tipps: ['Der Ball wird gleichmäßig mit g abgebremst.', 'h = v₀² : (2g)'], weg: ['t_S=\\dfrac{' + v0 + '}{9{,}81}\\,\\text{s}\\approx ' + fmt(tS) + '\\,\\text{s}', 'h=\\dfrac{' + v0 + '^2}{2\\cdot 9{,}81}\\,\\text{m}\\approx ' + fmt(hS) + '\\,\\text{m}'] });
      }
    ]
  });

  /* ================= E4 Waagerechter Wurf ================= */
  A.thema('E4', {
    kurz: 'Beim waagerechten Wurf überlagern sich zwei Bewegungen, die sich nicht stören (Superposition): waagerecht gleichförmig mit ' + m('v_0') + ', senkrecht freier Fall. ' + m('x=v_0\\,t') + ', ' + m('y=\\tfrac12\\,g\\,t^2') + '. Die Fallzeit hängt nur von der Abwurfhöhe ab: ' + m('t=\\sqrt{\\frac{2h}{g}}') + '; die Wurfweite ist ' + m('w=v_0\\cdot t') + '. Die Bahn ist eine Parabel. Auftreffgeschwindigkeit: ' + m('v=\\sqrt{v_0^2+(g\\,t)^2}') + '.',
    beispiel: { aufgabe: 'Ein Ball rollt mit 3 m/s über eine 1,25 m hohe Tischkante. Wie weit vom Tisch landet er?', loesung: m('t=\\sqrt{\\tfrac{2\\cdot 1{,}25}{9{,}81}}\\,\\text{s}\\approx 0{,}50\\,\\text{s},\\ w=3\\cdot 0{,}50\\,\\text{m}\\approx 1{,}5\\,\\text{m}') },
    arten: [
      function (st) {
        var h = aus([0.8, 1.2, 1.8, 5, 20, 45]), v0 = aus([2, 3, 5, 8, 12, 20]), t = Math.sqrt(2 * h / g), w = v0 * t;
        return rechne(st, { text: 'Ein Körper wird aus der Höhe h waagerecht mit v₀ abgeworfen. Wie weit fliegt er?', geg: [['h', h, 'm'], ['v_0', v0, 'm/s']],
          zwischen: [{ titel: 'Fallzeit', frage: 'Berechne die Fallzeit aus der Höhe.', praefix: 't=', loesung: t, einheit: 's' }],
          ziel: { titel: 'Wurfweite', frage: 'Berechne w = v₀ · t.', praefix: 'w=', loesung: w, einheit: 'm' },
          tipps: ['Senkrecht: freier Fall, t = √(2h : g).', 'Waagerecht: gleichförmig, w = v₀ · t.'], weg: ['t=\\sqrt{\\dfrac{2\\cdot ' + tz(h) + '}{9{,}81}}\\,\\text{s}\\approx ' + fmt(t) + '\\,\\text{s}', 'w=' + v0 + '\\cdot ' + fmt(t) + '\\,\\text{m}\\approx ' + fmt(w) + '\\,\\text{m}'] });
      },
      function (st) {
        var h = aus([1, 1.25, 2, 5, 10]), w = aus([2, 3, 4, 6, 8, 12]), t = Math.sqrt(2 * h / g), v0 = w / t;
        return rechne(st, { text: 'Ein Wasserstrahl tritt waagerecht aus einem Schlauch in ' + tt(h) + ' m Höhe aus und trifft ' + w + ' m entfernt auf den Boden. Mit welcher Geschwindigkeit tritt das Wasser aus?',
          zwischen: [{ titel: 'Fallzeit', frage: 'Berechne die Fallzeit.', praefix: 't=', loesung: t, einheit: 's' }],
          ziel: { titel: 'Abwurfgeschwindigkeit', frage: 'Berechne v₀ = w : t.', praefix: 'v_0=', loesung: v0, einheit: 'm/s' },
          tipps: ['Die Fallzeit hängt nur von der Höhe ab.', 'v₀ = w : t'], weg: ['t\\approx ' + fmt(t) + '\\,\\text{s}', 'v_0=\\dfrac{' + w + '}{' + fmt(t) + '}' + MS + '\\approx ' + fmt(v0) + MS] });
      },
      function (st) {
        var h = aus([1.25, 2, 5, 10, 20]), v0 = aus([3, 4, 6, 8, 10]), t = Math.sqrt(2 * h / g), vy = g * t, v = Math.sqrt(v0 * v0 + vy * vy);
        return rechne(st, { text: 'Ein Ball wird aus ' + tt(h) + ' m Höhe waagerecht mit ' + v0 + ' m/s geworfen. Mit welcher Geschwindigkeit trifft er auf den Boden?',
          zwischen: [{ titel: 'Fallzeit', frage: 'Berechne die Fallzeit.', praefix: 't=', loesung: t, einheit: 's' },
                     { titel: 'Senkrechte Geschwindigkeit', frage: 'Berechne v_y = g · t.', praefix: 'v_y=', loesung: vy, einheit: 'm/s' }],
          ziel: { titel: 'Betrag der Geschwindigkeit', frage: 'Setze die Komponenten mit Pythagoras zusammen.', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['Waagerecht bleibt v₀ erhalten, senkrecht kommt g · t dazu.', 'v = √(v₀² + v_y²)'], weg: ['v_y=9{,}81\\cdot ' + fmt(t) + MS + '\\approx ' + fmt(vy) + MS, 'v=\\sqrt{' + v0 + '^2+' + fmt(vy) + '^2}' + MS + '\\approx ' + fmt(v) + MS] });
      }
    ]
  });

  /* ================= E5 Schräger Wurf ================= */
  A.thema('E5', {
    kurz: 'Beim schrägen Wurf zerlegt man die Abwurfgeschwindigkeit in Komponenten: ' + m('v_{0x}=v_0\\cos\\alpha') + ', ' + m('v_{0y}=v_0\\sin\\alpha') + '. Waagerecht gleichförmig, senkrecht senkrechter Wurf nach oben. Steigzeit ' + m('t_S=\\frac{v_{0y}}{g}') + ', Steighöhe ' + m('h=\\frac{v_{0y}^2}{2g}') + '. Bei gleicher Abwurf- und Landehöhe: Wurfweite ' + m('w=\\frac{v_0^2\\,\\sin(2\\alpha)}{g}') + ', am größten bei 45° (ohne Luftwiderstand).',
    beispiel: { aufgabe: 'Ein Fußball wird mit 20 m/s unter 30° geschossen. Wie weit fliegt er (ebener Boden, ohne Luftwiderstand)?', loesung: m('w=\\frac{20^2\\cdot\\sin 60^\\circ}{9{,}81}\\,\\text{m}\\approx 35\\,\\text{m}') },
    arten: [
      function (st) {
        var v0 = aus([10, 12, 15, 18, 20, 25]), al = aus([20, 30, 35, 40, 50, 60]), vx = v0 * Math.cos(rad(al)), vy = v0 * Math.sin(rad(al));
        return rechne(st, { text: 'Ein Ball wird mit ' + v0 + ' m/s unter ' + al + '° zur Waagerechten abgeworfen. Berechne die Komponenten und die Steighöhe.',
          zwischen: [{ titel: 'Waagerechte Komponente', frage: 'Berechne v₀ₓ = v₀ · cos α.', praefix: 'v_{0x}=', loesung: vx, einheit: 'm/s' },
                     { titel: 'Senkrechte Komponente', frage: 'Berechne v₀ᵧ = v₀ · sin α.', praefix: 'v_{0y}=', loesung: vy, einheit: 'm/s' }],
          ziel: { titel: 'Steighöhe', frage: 'Berechne h = v₀ᵧ² : (2g).', praefix: 'h=', loesung: vy * vy / (2 * g), einheit: 'm' },
          tipps: ['Taschenrechner auf Grad (DEG) stellen.', 'Für die Höhe zählt nur die senkrechte Komponente.'], weg: ['v_{0x}=' + v0 + '\\cos ' + al + '^\\circ\\approx ' + fmt(vx) + MS + ',\\ v_{0y}\\approx ' + fmt(vy) + MS, 'h=\\dfrac{' + fmt(vy) + '^2}{2\\cdot 9{,}81}\\,\\text{m}\\approx ' + fmt(vy * vy / (2 * g)) + '\\,\\text{m}'] });
      },
      function (st) {
        var v0 = aus([8, 10, 12, 15, 20]), al = aus([15, 25, 30, 40, 45, 55, 60, 70]), vy = v0 * Math.sin(rad(al)), tF = 2 * vy / g, w = v0 * v0 * Math.sin(rad(2 * al)) / g;
        return rechne(st, { text: 'Ein Körper wird auf ebenem Boden mit ' + v0 + ' m/s unter ' + al + '° abgeworfen. Wie lange fliegt er und wie weit?',
          zwischen: [{ titel: 'Flugzeit', frage: 'Die Flugzeit ist die doppelte Steigzeit: t = 2 v₀ sin α : g.', praefix: 't=', loesung: tF, einheit: 's' }],
          ziel: { titel: 'Wurfweite', frage: 'Berechne w = v₀ cos α · t.', praefix: 'w=', loesung: w, einheit: 'm' },
          tipps: ['Steigzeit = v₀ sin α : g, Flugzeit doppelt so lang.', 'w = v₀² · sin(2α) : g'], weg: ['t=\\dfrac{2\\cdot ' + v0 + '\\sin ' + al + '^\\circ}{9{,}81}\\,\\text{s}\\approx ' + fmt(tF) + '\\,\\text{s}', 'w=\\dfrac{' + v0 + '^2\\sin ' + (2 * al) + '^\\circ}{9{,}81}\\,\\text{m}\\approx ' + fmt(w) + '\\,\\text{m}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Bei welchem Abwurfwinkel ist die Wurfweite auf ebenem Boden ohne Luftwiderstand am größten?', a: ['45°', '30°', '60°', '90°'], t: 'w = v₀² sin(2α) : g', e: 'sin(2α) ist bei 2α = 90°, also α = 45°, am größten.' },
          { f: 'Zwei Würfe mit gleichem v₀ unter 30° und 60°. Was gilt (ebener Boden, ohne Luftwiderstand)?', a: ['Beide fliegen gleich weit, der 60°-Wurf steigt höher.', 'Der 30°-Wurf fliegt weiter.', 'Der 60°-Wurf fliegt weiter.', 'Beide steigen gleich hoch.'], t: 'sin(60°) = sin(120°)', e: 'Ergänzende Winkel (α und 90° − α) ergeben die gleiche Weite. Der steilere Wurf steigt höher und fliegt länger.' },
          { f: 'Wie groß ist die Geschwindigkeit beim schrägen Wurf im höchsten Punkt der Bahn?', a: ['v₀ · cos α (nur die waagerechte Komponente)', 'null', 'v₀', 'v₀ · sin α'], t: 'Im höchsten Punkt ist die senkrechte Komponente null.', e: 'Die waagerechte Komponente bleibt ohne Luftwiderstand erhalten: v = v₀ cos α.' },
          { f: 'Warum fliegt ein Kugelstoß weiter, wenn der Winkel etwas unter 45° liegt?', a: ['Die Kugel startet über dem Boden, außerdem kann man flacher schneller stoßen.', 'Wegen der Erddrehung.', 'Weil g in Stadien kleiner ist.', 'Das stimmt nicht.'], t: 'Abwurf- und Landehöhe sind verschieden.', e: 'Bei erhöhtem Abwurf liegt der beste Winkel unter 45°. Zusätzlich erreicht man flach eine größere Abwurfgeschwindigkeit.' }
        ]);
      }
    ]
  });

  /* ================= E6 Vektoren und Kräftezerlegung ================= */
  A.thema('E6', {
    kurz: 'Kräfte und Geschwindigkeiten sind Vektoren. Mehrere Kräfte addiert man als Pfeile (Kräfteparallelogramm). Stehen zwei Kräfte senkrecht aufeinander, gilt ' + m('F_\\text{res}=\\sqrt{F_1^2+F_2^2}') + '. Umgekehrt zerlegt man eine Kraft in Komponenten: ' + m('F_x=F\\cos\\alpha') + ', ' + m('F_y=F\\sin\\alpha') + '. Auf der schiefen Ebene mit Neigungswinkel α: Hangabtriebskraft ' + m('F_H=F_G\\sin\\alpha') + ', Normalkraft ' + m('F_N=F_G\\cos\\alpha') + '.',
    beispiel: { aufgabe: 'Ein Wagen (F_G = 500 N) steht auf einer Rampe mit 20° Neigung. Wie groß ist die Hangabtriebskraft?', loesung: m('F_H=500\\,\\text{N}\\cdot\\sin 20^\\circ\\approx 171\\,\\text{N}') },
    arten: [
      function (st) {
        var mm = aus([5, 10, 20, 50, 80]), al = aus([10, 15, 20, 25, 30, 35, 40]), FG = mm * g;
        return rechne(st, { text: 'Ein Körper der Masse ' + mm + ' kg liegt auf einer schiefen Ebene mit ' + al + '° Neigung. Berechne Hangabtriebskraft und Normalkraft.',
          zwischen: [{ titel: 'Gewichtskraft', frage: 'Berechne F_G = m · g.', praefix: 'F_G=', loesung: FG, einheit: 'N' },
                     { titel: 'Hangabtriebskraft', frage: 'Berechne F_H = F_G · sin α.', praefix: 'F_H=', loesung: FG * Math.sin(rad(al)), einheit: 'N' }],
          ziel: { titel: 'Normalkraft', frage: 'Berechne F_N = F_G · cos α.', praefix: 'F_N=', loesung: FG * Math.cos(rad(al)), einheit: 'N' },
          tipps: ['Die Gewichtskraft wird in zwei senkrechte Komponenten zerlegt: längs und senkrecht zur Ebene.', 'Hangabtrieb mit sin, Normalkraft mit cos.'],
          weg: ['F_G\\approx ' + fmt(FG) + '\\,\\text{N}', 'F_H\\approx ' + fmt(FG * Math.sin(rad(al))) + '\\,\\text{N},\\ F_N\\approx ' + fmt(FG * Math.cos(rad(al))) + '\\,\\text{N}'] });
      },
      function (st) {
        var F1 = aus([30, 40, 60, 80, 120]), F2 = aus([40, 50, 90, 100, 160]), Fr = Math.sqrt(F1 * F1 + F2 * F2), w = Math.atan(F2 / F1) * 180 / PI;
        return rechne(st, { text: 'Zwei Kräfte F₁ = ' + F1 + ' N (nach rechts) und F₂ = ' + F2 + ' N (nach oben) greifen am selben Punkt an. Wie groß ist die resultierende Kraft und welchen Winkel hat sie zur Waagerechten?',
          zwischen: [{ titel: 'Betrag', frage: 'Berechne F_res mit Pythagoras.', praefix: 'F_\\text{res}=', loesung: Fr, einheit: 'N' }],
          ziel: { titel: 'Richtung', frage: 'Berechne den Winkel α mit tan α = F₂ : F₁.', praefix: '\\alpha=', loesung: w, einheit: '°', rel: 0.01 },
          tipps: ['Die Kräfte stehen senkrecht aufeinander: Kräfteparallelogramm ist ein Rechteck.', 'α = arctan(F₂ : F₁)'], weg: ['F_\\text{res}=\\sqrt{' + F1 + '^2+' + F2 + '^2}\\,\\text{N}\\approx ' + fmt(Fr) + '\\,\\text{N}', '\\alpha=\\arctan\\dfrac{' + F2 + '}{' + F1 + '}\\approx ' + fmt(w) + '^\\circ'] });
      },
      function (st) {
        var F = aus([50, 80, 120, 200, 300]), al = aus([20, 25, 30, 35, 40, 45, 60]);
        return rechne(st, { text: 'Ein Schlitten wird mit ' + F + ' N an einem Seil gezogen, das ' + al + '° gegen die Waagerechte geneigt ist. Wie groß ist die Kraftkomponente in Fahrtrichtung, und um wie viel wird der Schlitten entlastet?',
          zwischen: [{ titel: 'Waagerechte Komponente', frage: 'Berechne F_x = F · cos α.', praefix: 'F_x=', loesung: F * Math.cos(rad(al)), einheit: 'N' }],
          ziel: { titel: 'Senkrechte Komponente', frage: 'Berechne F_y = F · sin α (sie hebt den Schlitten etwas an).', praefix: 'F_y=', loesung: F * Math.sin(rad(al)), einheit: 'N' },
          tipps: ['Zerlege die Seilkraft in waagerecht und senkrecht.', 'Ankathete zu α: cos, Gegenkathete: sin.'], weg: ['F_x=' + F + '\\cos ' + al + '^\\circ\\approx ' + fmt(F * Math.cos(rad(al))) + '\\,\\text{N}', 'F_y=' + F + '\\sin ' + al + '^\\circ\\approx ' + fmt(F * Math.sin(rad(al))) + '\\,\\text{N}'] });
      }
    ]
  });

  /* ================= E7 Newtonsche Gesetze ================= */
  A.thema('E7', {
    kurz: '1. Trägheitsprinzip: Ohne resultierende Kraft bleibt ein Körper in Ruhe oder in gleichförmiger Bewegung. 2. Grundgleichung der Mechanik: ' + m('F=m\\cdot a') + ' (F resultierende Kraft); ' + m('1\\,\\text{N}=1\\,\\text{kg}\\,\\tfrac{\\text{m}}{\\text{s}^2}') + '. 3. Wechselwirkungsprinzip: Kraft und Gegenkraft sind gleich groß, entgegengesetzt und wirken auf verschiedene Körper. Im Fahrstuhl, der mit a nach oben beschleunigt, zeigt eine Waage ' + m('F=m\\,(g+a)') + '.',
    beispiel: { aufgabe: 'Ein Auto (1200 kg) wird mit 3 m/s² beschleunigt. Wie groß ist die beschleunigende Kraft?', loesung: m('F=1200\\,\\text{kg}\\cdot 3' + MS2 + '=3600\\,\\text{N}') },
    arten: [
      function (st) {
        var mm = aus([0.4, 2, 60, 800, 1200, 1500]), a = aus([0.5, 1.5, 2, 3, 4, 6]), F = mm * a, rueck = muenze();
        if (rueck) return rechne(st, { text: 'Auf einen Körper mit ' + tt(mm) + ' kg wirkt die resultierende Kraft ' + tt(F) + ' N. Wie groß ist seine Beschleunigung?',
          formel: { liste: ['a=\\dfrac{F}{m}', 'a=F\\cdot m', 'a=\\dfrac{m}{F}'] },
          ziel: { titel: 'Beschleunigung', frage: 'Berechne a.', praefix: 'a=', loesung: a, einheit: 'm/s²' },
          tipps: ['F = m · a nach a umstellen.', 'a = F : m'], weg: ['a=\\dfrac{' + tz(F) + '\\,\\text{N}}{' + tz(mm) + '\\,\\text{kg}}=' + tz(a) + MS2] });
        return rechne(st, { text: 'Ein Körper mit ' + tt(mm) + ' kg soll mit ' + tt(a) + ' m/s² beschleunigt werden. Welche resultierende Kraft ist nötig?',
          formel: { liste: ['F=m\\cdot a', 'F=\\dfrac{m}{a}', 'F=m\\cdot g'] },
          ziel: { titel: 'Kraft', frage: 'Berechne F.', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['Grundgleichung der Mechanik.', 'F = m · a'], weg: ['F=' + tz(mm) + '\\,\\text{kg}\\cdot ' + tz(a) + MS2 + '=' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        var mm = aus([800, 1000, 1200, 1500]), Fa = aus([2000, 3000, 3600, 4500]), FR = aus([300, 500, 600, 800]), a = (Fa - FR) / mm, t = aus([5, 8, 10]);
        return rechne(st, { text: 'Ein Auto (' + mm + ' kg) wird mit der Antriebskraft ' + Fa + ' N angetrieben, Reibung und Luftwiderstand betragen zusammen ' + FR + ' N. Welche Geschwindigkeit hat es nach ' + t + ' s aus dem Stand?',
          zwischen: [{ titel: 'Resultierende Kraft', frage: 'Berechne F_res.', praefix: 'F_\\text{res}=', loesung: Fa - FR, einheit: 'N', genau: true },
                     { titel: 'Beschleunigung', frage: 'Berechne a = F_res : m.', praefix: 'a=', loesung: a, einheit: 'm/s²' }],
          ziel: { titel: 'Geschwindigkeit', frage: 'Berechne v = a · t.', praefix: 'v=', loesung: a * t, einheit: 'm/s' },
          tipps: ['Nur die resultierende Kraft beschleunigt.', 'v = a · t'], weg: ['F_\\text{res}=' + (Fa - FR) + '\\,\\text{N},\\ a=' + fmt(a) + MS2, 'v=' + fmt(a) + '\\cdot ' + t + MS + '\\approx ' + fmt(a * t) + MS] });
      },
      function (st) {
        var mm = aus([50, 60, 70, 80]), a = aus([1, 1.5, 2, 2.5]), hoch = muenze(), F = mm * (g + (hoch ? a : -a));
        return rechne(st, { text: 'Eine Person (' + mm + ' kg) steht in einem Fahrstuhl auf einer Personenwaage. Der Fahrstuhl beschleunigt mit ' + tt(a) + ' m/s² nach ' + (hoch ? 'oben' : 'unten') + '. Welche Kraft zeigt die Waage an?',
          formel: { titel: 'Ansatz', frage: 'Welche Gleichung gilt für die Kraft F der Waage auf die Person?', liste: [hoch ? 'F-m\\,g=m\\,a' : 'm\\,g-F=m\\,a', 'F=m\\,g', 'F=m\\,a'] },
          ziel: { titel: 'Anzeige', frage: 'Berechne F.', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['Die resultierende Kraft zeigt in Richtung der Beschleunigung.', 'F = m (g ' + (hoch ? '+' : '−') + ' a)'], weg: ['F=' + mm + '\\cdot(9{,}81' + (hoch ? '+' : '-') + tz(a) + ')\\,\\text{N}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Ein Pferd zieht einen Wagen. Nach dem Wechselwirkungsprinzip zieht der Wagen gleich stark zurück. Warum bewegt sich das Gespann trotzdem?', a: ['Kraft und Gegenkraft wirken auf verschiedene Körper; das Pferd stößt sich zusätzlich vom Boden ab.', 'Die Kraft des Pferdes ist doch größer.', 'Die Gegenkraft wirkt erst später.', 'Kraft und Gegenkraft heben sich am Wagen auf.'], t: 'Auf welchen Körper wirkt welche Kraft?', e: 'Kraft und Gegenkraft greifen an verschiedenen Körpern an und heben sich nicht auf. Für die Bewegung des Pferdes zählt die Reibungskraft vom Boden.' },
          { f: 'Ein Auto fährt mit konstanter Geschwindigkeit geradeaus. Was gilt für die resultierende Kraft?', a: ['Sie ist null.', 'Sie zeigt in Fahrtrichtung.', 'Sie ist gleich der Antriebskraft.', 'Sie zeigt nach hinten.'], t: 'Trägheitsprinzip.', e: 'Bei gleichförmiger Bewegung ist die Beschleunigung null, also auch die resultierende Kraft: Antrieb und Widerstände sind gleich groß.' },
          { f: 'Welche Einheit ist gleich 1 Newton?', a: ['1 kg · m/s²', '1 kg · m/s', '1 kg/s²', '1 J/s'], t: 'F = m · a', e: '1 N = 1 kg · 1 m/s².' }
        ]);
      }
    ]
  });

  /* ================= E8 Reibung ================= */
  var MU = [['Gummi auf trockenem Asphalt', 0.8], ['Gummi auf nassem Asphalt', 0.5], ['Gummi auf Schnee', 0.2], ['Holz auf Holz', 0.4], ['Stahl auf Eis', 0.02], ['Stahl auf Stahl', 0.15]];
  A.thema('E8', {
    kurz: 'Reibungskräfte wirken der Bewegung entgegen. Gleitreibung: ' + m('F_R=\\mu\\cdot F_N') + ' (μ Gleitreibungszahl, ' + m('F_N') + ' Normalkraft, auf ebenem Boden ' + m('F_N=m\\,g') + '). Haftreibung ist größer als Gleitreibung, Rollreibung meist viel kleiner. Bremst ein Auto nur durch Reibung, ist die Verzögerung ' + m('a=\\mu\\,g') + ' und der Bremsweg ' + m('s=\\frac{v^2}{2\\,\\mu\\,g}') + '. Auf der schiefen Ebene rutscht ein Körper, wenn ' + m('\\tan\\alpha>\\mu_H') + '.',
    beispiel: { aufgabe: 'Eine Kiste (40 kg) wird über den Boden geschoben, μ = 0,3. Wie groß ist die Reibungskraft?', loesung: m('F_R=0{,}3\\cdot 40\\cdot 9{,}81\\,\\text{N}\\approx 118\\,\\text{N}') },
    arten: [
      function (st) {
        var mm = aus([10, 25, 40, 60, 120]), mu = aus([0.2, 0.25, 0.3, 0.4, 0.5]), FN = mm * g;
        return rechne(st, { text: 'Eine Kiste (' + mm + ' kg) wird mit konstanter Geschwindigkeit über den ebenen Boden geschoben (Gleitreibungszahl μ = ' + tt(mu) + '). Welche Kraft ist nötig?',
          zwischen: [{ titel: 'Normalkraft', frage: 'Berechne die Normalkraft.', praefix: 'F_N=', loesung: FN, einheit: 'N' }],
          ziel: { titel: 'Reibungskraft', frage: 'Berechne F_R = μ · F_N.', praefix: 'F_R=', loesung: mu * FN, einheit: 'N' },
          tipps: ['Konstante Geschwindigkeit: Schubkraft = Reibungskraft.', 'Auf ebenem Boden ist F_N = m · g.'], weg: ['F_N\\approx ' + fmt(FN) + '\\,\\text{N}', 'F_R=' + tz(mu) + '\\cdot ' + fmt(FN) + '\\,\\text{N}\\approx ' + fmt(mu * FN) + '\\,\\text{N}'] });
      },
      function (st) {
        var x = aus(MU.slice(0, 3)), vk = aus([50, 80, 100, 130]), v = vk / 3.6, a = x[1] * g, s = v * v / (2 * a);
        return rechne(st, { text: 'Ein Auto bremst bei ' + vk + ' km/h mit blockierenden Rädern auf ' + x[0].replace('Gummi auf ', '') + ' (μ = ' + tt(x[1]) + '). Wie lang ist der Bremsweg?',
          zwischen: [{ titel: 'Verzögerung', frage: 'Berechne a = μ · g.', praefix: 'a=', loesung: a, einheit: 'm/s²' }],
          ziel: { titel: 'Bremsweg', frage: 'Berechne s = v² : (2a) mit v in m/s.', praefix: 's=', loesung: s, einheit: 'm' },
          tipps: ['F_R = μ m g = m a, also a = μ g.', 'v = ' + vk + ' : 3,6 m/s'], weg: ['a=' + tz(x[1]) + '\\cdot 9{,}81' + MS2 + '\\approx ' + fmt(a) + MS2, 's=\\dfrac{' + fmt(v) + '^2}{2\\cdot ' + fmt(a) + '}\\,\\text{m}\\approx ' + fmt(s) + '\\,\\text{m}'] });
      },
      function (st) {
        var mu = aus([0.3, 0.4, 0.5, 0.6, 0.7]), al = aus([10, 15, 20, 25, 30, 35, 40]), tan = Math.tan(rad(al)), rutscht = tan > mu;
        if (Math.abs(tan - mu) < 0.03) al += 5, tan = Math.tan(rad(al)), rutscht = tan > mu;
        return aufgabe(st, { text: 'Ein Holzklotz liegt auf einem Brett, das um ' + al + '° geneigt ist. Die Haftreibungszahl beträgt ' + tt(mu) + '. Rutscht der Klotz?',
          schritte: [S('Bedingung', 'Der Klotz rutscht, wenn die Hangabtriebskraft größer ist als die maximale Haftreibung. Welche Bedingung folgt daraus?', P.formeln(['\\tan\\alpha>\\mu_H', '\\sin\\alpha>\\mu_H', '\\cos\\alpha>\\mu_H'], 0)),
                     S('tan α', 'Berechne tan α.', wert({ praefix: '\\tan ' + al + '^\\circ=', loesung: tan }))],
          ziel: Object.assign(jaNein(rutscht), { titel: 'Entscheiden', frage: 'Rutscht der Klotz?' }),
          tipps: ['F_G sin α > μ_H F_G cos α ⇔ tan α > μ_H', 'Vergleiche tan ' + al + '° mit ' + tt(mu) + '.'], weg: ['\\tan ' + al + '^\\circ\\approx ' + fmt(tan) + (rutscht ? '>' : '<') + tz(mu)] });
      }
    ]
  });

  /* ================= E9 Energieerhaltung ================= */
  A.thema('E9', {
    kurz: 'In einem abgeschlossenen System ohne Reibung bleibt die mechanische Energie erhalten: ' + m('E_\\text{pot}+E_\\text{kin}+E_\\text{Spann}=\\text{konstant}') + '. Lageenergie ' + m('E_\\text{pot}=m\\,g\\,h') + ', Bewegungsenergie ' + m('E_\\text{kin}=\\tfrac12\\,m\\,v^2') + ', Spannenergie einer Feder ' + m('E_\\text{Spann}=\\tfrac12\\,D\\,s^2') + '. Man vergleicht zwei Zustände: Energie vorher = Energie nachher. Mit Reibung wird ein Teil in innere Energie umgewandelt.',
    beispiel: { aufgabe: 'Eine Achterbahn startet in 30 m Höhe mit 2 m/s. Wie schnell ist sie in 5 m Höhe (ohne Reibung)?', loesung: m('v=\\sqrt{2^2+2\\cdot 9{,}81\\cdot 25}' + MS + '\\approx 22' + MS) },
    arten: [
      function (st) {
        var h1 = aus([20, 30, 40, 55]), h2 = aus([2, 5, 8, 12]), v1 = aus([0, 1, 2, 3]), v2 = Math.sqrt(v1 * v1 + 2 * g * (h1 - h2));
        return rechne(st, { text: 'Ein Achterbahnwagen fährt in ' + h1 + ' m Höhe mit ' + v1 + ' m/s. Wie schnell ist er im ' + h2 + ' m hohen Tal? (ohne Reibung)',
          formel: { titel: 'Energiebilanz', frage: 'Welche Bilanz gilt (m kürzt sich)?', liste: ['\\tfrac12 v_1^2+g\\,h_1=\\tfrac12 v_2^2+g\\,h_2', 'v_1+g\\,h_1=v_2+g\\,h_2', '\\tfrac12 v_1^2=g\\,h_2'] },
          zwischen: [{ titel: 'Höhenunterschied', frage: 'Um wie viele Meter sinkt der Wagen?', praefix: '\\Delta h=', loesung: h1 - h2, einheit: 'm', genau: true }],
          ziel: { titel: 'Geschwindigkeit', frage: 'Berechne v₂ = √(v₁² + 2 g Δh).', praefix: 'v_2=', loesung: v2, einheit: 'm/s' },
          tipps: ['Die Lageenergie, die verloren geht, wird zu Bewegungsenergie.', 'v₂ = √(v₁² + 2 g (h₁ − h₂))'], weg: ['v_2=\\sqrt{' + v1 + '^2+2\\cdot 9{,}81\\cdot ' + (h1 - h2) + '}' + MS + '\\approx ' + fmt(v2) + MS] });
      },
      function (st) {
        var D = aus([200, 400, 500, 800, 1000]), scm = aus([2, 3, 4, 5, 6]), s = scm / 100, mg = aus([10, 20, 25, 50]), mm = mg / 1000, E = 0.5 * D * s * s, h = E / (mm * g);
        return rechne(st, { text: 'Eine Spielzeugpistole hat eine Feder mit D = ' + D + ' N/m, die um ' + scm + ' cm gestaucht wird. Sie schießt eine ' + mg + '-g-Kugel senkrecht nach oben. Wie hoch steigt die Kugel (ohne Reibung)?',
          zwischen: [{ titel: 'Spannenergie', frage: 'Berechne E = ½ D s² (s in m).', praefix: 'E_\\text{Spann}=', loesung: E, einheit: 'J' }],
          ziel: { titel: 'Steighöhe', frage: 'Setze E = m g h und löse nach h auf.', praefix: 'h=', loesung: h, einheit: 'm' },
          tipps: ['Spannenergie → Lageenergie.', 'h = E : (m g) mit m in kg.'], weg: ['E=\\tfrac12\\cdot ' + D + '\\cdot ' + tz(s) + '^2\\,\\text{J}=' + fmt(E) + '\\,\\text{J}', 'h=\\dfrac{' + fmt(E) + '}{' + tz(mm) + '\\cdot 9{,}81}\\,\\text{m}\\approx ' + fmt(h) + '\\,\\text{m}'] });
      },
      function (st) {
        var mm = aus([0.5, 1, 2, 5]), h = aus([0.2, 0.45, 0.8, 1.25]), vr = runde(Math.sqrt(2 * g * h) * aus([0.7, 0.8, 0.9]), 2), Ev = mm * g * h - 0.5 * mm * vr * vr;
        return rechne(st, { text: 'Ein Pendelkörper (' + tt(mm) + ' kg) wird um ' + tt(h) + ' m angehoben und losgelassen. Im tiefsten Punkt misst man ' + tt(runde(vr, 2)) + ' m/s. Wie viel Energie wurde durch Reibung umgewandelt?',
          zwischen: [{ titel: 'Lageenergie am Anfang', frage: 'Berechne m g h.', praefix: 'E_\\text{pot}=', loesung: mm * g * h, einheit: 'J' },
                     { titel: 'Bewegungsenergie unten', frage: 'Berechne ½ m v².', praefix: 'E_\\text{kin}=', loesung: 0.5 * mm * runde(vr, 2) * runde(vr, 2), einheit: 'J' }],
          ziel: { titel: 'Reibungsverlust', frage: 'Wie groß ist die Differenz?', praefix: '\\Delta E=', loesung: mm * g * h - 0.5 * mm * runde(vr, 2) * runde(vr, 2), einheit: 'J', rel: 0.05 },
          tipps: ['Ohne Reibung wäre E_kin unten = E_pot oben.', 'Der Unterschied wurde zu innerer Energie.'], weg: ['\\Delta E=' + fmt(mm * g * h) + '\\,\\text{J}-' + fmt(0.5 * mm * vr * vr) + '\\,\\text{J}\\approx ' + fmt(Ev) + '\\,\\text{J}'] });
      }
    ]
  });

  /* ================= E10 Impuls und Stöße ================= */
  A.thema('E10', {
    kurz: 'Der Impuls ist ' + m('\\vec p=m\\cdot\\vec v') + ' (Einheit kg·m/s). In einem abgeschlossenen System bleibt der Gesamtimpuls erhalten. Unelastischer Stoß (Körper bleiben zusammen): ' + m('m_1v_1+m_2v_2=(m_1+m_2)\\,v\'') + '; dabei wird Bewegungsenergie in innere Energie umgewandelt. Elastischer Stoß: Impuls und Bewegungsenergie bleiben erhalten; ruht Körper 2 vorher: ' + m("v_1'=\\frac{m_1-m_2}{m_1+m_2}\\,v_1") + ', ' + m("v_2'=\\frac{2m_1}{m_1+m_2}\\,v_1") + '. Richtungen über Vorzeichen.',
    beispiel: { aufgabe: 'Ein Wagen (2 kg, 3 m/s) stößt auf einen ruhenden Wagen (1 kg); sie kuppeln. Wie schnell sind sie danach?', loesung: m("v'=\\frac{2\\cdot 3}{3}" + MS + '=2' + MS) },
    arten: [
      function (st) {
        var m1 = aus([0.5, 1, 2, 3, 800, 1200]), m2 = m1 * aus([0.5, 1, 2, 3]), v1 = aus([2, 3, 4, 6, 10]), v2 = aus([0, 0, -1, 1]);
        var vn = (m1 * v1 + m2 * v2) / (m1 + m2);
        return rechne(st, { text: 'Zwei Wagen stoßen zusammen und bleiben aneinander hängen (unelastischer Stoß). Wie schnell sind sie danach?' + (v2 < 0 ? ' Wagen 2 fährt Wagen 1 entgegen.' : ''), geg: [['m_1', m1, 'kg'], ['v_1', v1, 'm/s'], ['m_2', m2, 'kg'], ['v_2', v2, 'm/s']],
          zwischen: [{ titel: 'Gesamtimpuls', frage: 'Berechne den Gesamtimpuls vor dem Stoß.', praefix: 'p=', loesung: m1 * v1 + m2 * v2, einheit: 'kg·m/s' }],
          ziel: { titel: 'Gemeinsame Geschwindigkeit', frage: "Berechne v' = p : (m₁ + m₂).", praefix: "v'=", loesung: vn, einheit: 'm/s' },
          tipps: ['Der Gesamtimpuls bleibt erhalten.', 'Entgegengesetzte Geschwindigkeiten bekommen ein Minuszeichen.'], weg: ['p=' + tz(m1) + '\\cdot ' + v1 + (v2 ? '+' + tz(m2) + '\\cdot(' + v2 + ')' : '') + '=' + fmt(m1 * v1 + m2 * v2), "v'=\\dfrac{" + fmt(m1 * v1 + m2 * v2) + '}{' + fmt(m1 + m2) + '}' + MS + '\\approx ' + fmt(vn) + MS] });
      },
      function (st) {
        var m1 = aus([0.2, 0.5, 1, 2]), m2 = m1 * aus([0.5, 2, 3, 4]), v1 = aus([2, 3, 4, 5]), a = (m1 - m2) / (m1 + m2) * v1, b = 2 * m1 / (m1 + m2) * v1;
        return rechne(st, { text: 'Eine Kugel (' + tt(m1) + ' kg, ' + v1 + ' m/s) stößt elastisch und gerade auf eine ruhende Kugel (' + tt(m2) + ' kg). Berechne die Geschwindigkeiten nach dem Stoß.',
          zwischen: [{ titel: 'Kugel 1', frage: "Berechne v₁' = (m₁ − m₂) : (m₁ + m₂) · v₁.", praefix: "v_1'=", loesung: a, einheit: 'm/s' }],
          ziel: { titel: 'Kugel 2', frage: "Berechne v₂' = 2 m₁ : (m₁ + m₂) · v₁.", praefix: "v_2'=", loesung: b, einheit: 'm/s' },
          tipps: ['Beim elastischen Stoß bleiben Impuls und Bewegungsenergie erhalten.', "Ein negatives v₁' bedeutet: Kugel 1 prallt zurück."], weg: ["v_1'=" + fmt(a) + MS + ",\\ v_2'=" + fmt(b) + MS] });
      },
      function (st) {
        var m1 = aus([0.01, 0.02, 0.05]), v1 = aus([200, 300, 400]), m2 = aus([2, 4, 5]), v2 = m1 * v1 / m2;
        return rechne(st, { text: 'Ein Gewehr (' + m2 + ' kg) feuert ein Geschoss (' + tt(m1 * 1000) + ' g) mit ' + v1 + ' m/s ab. Mit welcher Geschwindigkeit stößt das Gewehr zurück?',
          formel: { titel: 'Impulserhaltung', frage: 'Vorher ruht alles. Welche Gleichung gilt?', liste: ['0=m_1v_1+m_2v_2', 'm_1v_1=m_2', 'm_1v_1^2=m_2v_2^2'] },
          ziel: { titel: 'Rückstoßgeschwindigkeit', frage: 'Gib den Betrag von v₂ an.', praefix: '|v_2|=', loesung: v2, einheit: 'm/s' },
          tipps: ['Gesamtimpuls vorher: 0.', '|v₂| = m₁ v₁ : m₂ (m₁ in kg)'], weg: ['|v_2|=\\dfrac{' + tz(m1) + '\\cdot ' + v1 + '}{' + m2 + '}' + MS + '=' + fmt(v2) + MS] });
      }
    ]
  });

  /* ================= E11 Kreisbewegung ================= */
  A.thema('E11', {
    kurz: 'Bei der gleichförmigen Kreisbewegung ist der Betrag der Geschwindigkeit konstant, die Richtung ändert sich ständig. Umlaufzeit T, Frequenz ' + m('f=\\frac1T') + ', Bahngeschwindigkeit ' + m('v=\\frac{2\\pi r}{T}') + ', Winkelgeschwindigkeit ' + m('\\omega=\\frac{2\\pi}{T}=2\\pi f') + ' (Winkel im Bogenmaß), ' + m('v=\\omega\\,r') + '. Die Zentripetalbeschleunigung zeigt zum Mittelpunkt: ' + m('a_Z=\\frac{v^2}{r}=\\omega^2 r') + '.',
    beispiel: { aufgabe: 'Ein Karussell (r = 4 m) dreht sich in 8 s einmal. Wie groß sind ω und v?', loesung: m('\\omega=\\frac{2\\pi}{8\\,\\text{s}}\\approx 0{,}79\\,\\tfrac{1}{\\text{s}},\\ v=0{,}79\\cdot 4' + MS + '\\approx 3{,}1' + MS) },
    arten: [
      function (st) {
        var n = aus([300, 600, 900, 1200, 1500, 33, 45]), f = n / 60, T = 1 / f;
        return rechne(st, { text: 'Eine Scheibe dreht sich mit ' + n + ' Umdrehungen pro Minute. Berechne Frequenz, Umlaufzeit und Winkelgeschwindigkeit.',
          zwischen: [{ titel: 'Frequenz', frage: 'Wie viele Umdrehungen pro Sekunde?', praefix: 'f=', loesung: f, einheit: 'Hz' }, { titel: 'Umlaufzeit', frage: 'Berechne T = 1 : f.', praefix: 'T=', loesung: T, einheit: 's' }],
          ziel: { titel: 'Winkelgeschwindigkeit', frage: 'Berechne ω = 2π f.', praefix: '\\omega=', loesung: 2 * PI * f, einheit: '1/s' },
          tipps: ['f = Umdrehungen : 60 s', 'ω = 2π · f'], weg: ['f=' + fmt(f) + '\\,\\text{Hz},\\ T=' + fmt(T) + '\\,\\text{s}', '\\omega=2\\pi\\cdot ' + fmt(f) + '\\,\\tfrac1{\\text{s}}\\approx ' + fmt(2 * PI * f) + '\\,\\tfrac1{\\text{s}}'] });
      },
      function (st) {
        var r = aus([0.3, 2, 5, 8, 12]), T = aus([0.5, 2, 4, 6, 10]), v = 2 * PI * r / T;
        return rechne(st, { text: 'Ein Punkt bewegt sich auf einem Kreis mit r = ' + tt(r) + ' m und braucht für einen Umlauf ' + tt(T) + ' s. Wie groß sind Bahngeschwindigkeit und Zentripetalbeschleunigung?',
          formel: { liste: ['v=\\dfrac{2\\pi r}{T}', 'v=\\dfrac{\\pi r^2}{T}', 'v=2\\pi r\\,T'] },
          zwischen: [{ titel: 'Bahngeschwindigkeit', frage: 'Berechne v.', praefix: 'v=', loesung: v, einheit: 'm/s' }],
          ziel: { titel: 'Zentripetalbeschleunigung', frage: 'Berechne a_Z = v² : r.', praefix: 'a_Z=', loesung: v * v / r, einheit: 'm/s²' },
          tipps: ['Ein Umlauf ist der Kreisumfang 2πr.', 'a_Z = v² : r'], weg: ['v=\\dfrac{2\\pi\\cdot ' + tz(r) + '}{' + tz(T) + '}' + MS + '\\approx ' + fmt(v) + MS, 'a_Z=\\dfrac{' + fmt(v) + '^2}{' + tz(r) + '}' + MS2 + '\\approx ' + fmt(v * v / r) + MS2] });
      },
      function (st) {
        var r = 6.371e6, T = 86400, v = 2 * PI * r / T, breite = muenze();
        return rechne(st, { text: 'Die Erde dreht sich in 24 h einmal um ihre Achse (Erdradius 6371 km). ' + (breite ? 'Wie schnell bewegt sich ein Punkt am Äquator?' : 'Wie groß ist die Winkelgeschwindigkeit der Erde?'),
          zwischen: [{ titel: 'Umlaufzeit in s', frage: 'Rechne 24 h in Sekunden um.', praefix: 'T=', loesung: T, einheit: 's', genau: true }],
          ziel: breite ? { titel: 'Bahngeschwindigkeit', frage: 'Berechne v = 2πr : T (r in m).', praefix: 'v=', loesung: v, einheit: 'm/s' } : { titel: 'Winkelgeschwindigkeit', frage: 'Berechne ω = 2π : T.', praefix: '\\omega=', loesung: 2 * PI / T, einheit: '1/s' },
          tipps: ['24 h = 24 · 3600 s', breite ? 'r = 6,371 · 10⁶ m' : 'Ergebnis mit Zehnerpotenz eingeben.'], weg: ['T=86\\,400\\,\\text{s}', breite ? 'v=\\dfrac{2\\pi\\cdot 6{,}371\\cdot 10^6}{86\\,400}' + MS + '\\approx ' + fmt(v) + MS : '\\omega=\\dfrac{2\\pi}{86\\,400\\,\\text{s}}\\approx ' + fmt(2 * PI / T) + '\\,\\tfrac1{\\text{s}}'] });
      }
    ]
  });

  /* ================= E12 Zentripetalkraft ================= */
  A.thema('E12', {
    kurz: 'Damit sich ein Körper auf einer Kreisbahn bewegt, muss eine Kraft zum Mittelpunkt wirken: die Zentripetalkraft ' + m('F_Z=m\\,\\frac{v^2}{r}=m\\,\\omega^2 r') + '. Sie ist keine eigene Kraftart, sondern wird z. B. von Seil, Reibung, Gravitation oder Schiene aufgebracht. Bei Kurvenfahrt liefert die Haftreibung sie: ' + m('v_\\text{max}=\\sqrt{\\mu\\,g\\,r}') + '. Im Looping muss im höchsten Punkt mindestens ' + m('v=\\sqrt{g\\,r}') + ' erreicht werden.',
    beispiel: { aufgabe: 'Ein Auto (1000 kg) fährt mit 15 m/s durch eine Kurve mit r = 50 m. Welche Zentripetalkraft ist nötig?', loesung: m('F_Z=1000\\cdot\\frac{15^2}{50}\\,\\text{N}=4500\\,\\text{N}') },
    arten: [
      function (st) {
        var mm = aus([0.2, 1, 60, 800, 1200]), v = aus([2, 5, 10, 15, 20]), r = aus([0.5, 1, 10, 25, 50, 80]), F = mm * v * v / r;
        return rechne(st, { text: 'Ein Körper bewegt sich gleichförmig auf einer Kreisbahn. Welche Zentripetalkraft ist nötig?', geg: [['m', mm, 'kg'], ['v', v, 'm/s'], ['r', r, 'm']],
          formel: { liste: ['F_Z=m\\,\\dfrac{v^2}{r}', 'F_Z=m\\,v\\,r', 'F_Z=\\dfrac{m\\,v}{r^2}'] },
          ziel: { titel: 'Zentripetalkraft', frage: 'Berechne F_Z.', praefix: 'F_Z=', loesung: F, einheit: 'N' },
          tipps: ['F_Z = m · v² : r', 'Erst v², dann durch r, dann mal m.'], weg: ['F_Z=' + tz(mm) + '\\cdot\\dfrac{' + v + '^2}{' + tz(r) + '}\\,\\text{N}=' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        var x = aus(MU.slice(0, 3)), r = aus([20, 40, 60, 100, 150]), v = Math.sqrt(x[1] * g * r);
        return rechne(st, { text: 'Wie schnell darf ein Auto höchstens durch eine flache Kurve mit r = ' + r + ' m fahren, wenn die Haftreibungszahl ' + tt(x[1]) + ' beträgt (' + x[0] + ')?',
          formel: { titel: 'Ansatz', frage: 'Die Haftreibung muss die Zentripetalkraft liefern. Welche Gleichung gilt?', liste: ['\\mu\\,m\\,g=m\\,\\dfrac{v^2}{r}', 'm\\,g=m\\,v\\,r', '\\mu\\,m=\\dfrac{v}{r}'] },
          zwischen: [{ titel: 'Höchstgeschwindigkeit', frage: 'Berechne v = √(μ g r).', praefix: 'v=', loesung: v, einheit: 'm/s' }],
          ziel: { titel: 'In km/h', frage: 'Rechne in km/h um.', praefix: 'v=', loesung: v * 3.6, einheit: 'km/h' },
          tipps: ['Die Masse kürzt sich heraus.', 'v = √(μ · g · r)'], weg: ['v=\\sqrt{' + tz(x[1]) + '\\cdot 9{,}81\\cdot ' + r + '}' + MS + '\\approx ' + fmt(v) + MS + '\\approx ' + fmt(v * 3.6) + '\\,\\tfrac{\\text{km}}{\\text{h}}'] });
      },
      function (st) {
        var r = aus([0.3, 0.5, 4, 8, 10, 12]), v = Math.sqrt(g * r);
        return rechne(st, { text: 'Ein Wagen fährt durch einen senkrechten Looping mit r = ' + tt(r) + ' m. Welche Geschwindigkeit muss er im höchsten Punkt mindestens haben, damit er nicht herunterfällt?',
          formel: { titel: 'Grenzfall', frage: 'Im Grenzfall liefert allein die Gewichtskraft die Zentripetalkraft. Welche Gleichung gilt?', liste: ['m\\,g=m\\,\\dfrac{v^2}{r}', 'm\\,g=m\\,v\\,r', 'g=\\dfrac{v}{r}'] },
          ziel: { titel: 'Mindestgeschwindigkeit', frage: 'Berechne v = √(g r).', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['Oben zeigen Gewichtskraft und Zentripetalkraft beide nach unten.', 'v = √(g · r)'], weg: ['v=\\sqrt{9{,}81\\cdot ' + tz(r) + '}' + MS + '\\approx ' + fmt(v) + MS] });
      }
    ]
  });

  /* ================= E13 Gravitation ================= */
  var PLANETEN = [['Mond', 7.35e22, 1.737e6], ['Mars', 6.42e23, 3.39e6], ['Erde', 5.97e24, 6.371e6], ['Jupiter', 1.898e27, 6.99e7], ['Venus', 4.87e24, 6.05e6]];
  A.thema('E13', {
    kurz: 'Zwei Massen ziehen sich an: ' + m('F_G=G\\,\\frac{m_1\\,m_2}{r^2}') + ' mit der Gravitationskonstanten ' + m('G=6{,}674\\cdot 10^{-11}\\,\\tfrac{\\text{N}\\,\\text{m}^2}{\\text{kg}^2}') + ' (r Abstand der Mittelpunkte). Doppelter Abstand: ein Viertel der Kraft. Das Gravitationsfeld beschreibt man mit der Feldstärke ' + m('g=\\frac{F}{m}=G\\,\\frac{M}{r^2}') + '; an der Erdoberfläche ' + m('9{,}81\\,\\tfrac{\\text{N}}{\\text{kg}}') + '. Cavendish wies die Anziehung mit der Gravitationsdrehwaage direkt nach.',
    beispiel: { aufgabe: 'Wie groß ist die Fallbeschleunigung auf dem Mond (M = 7,35 · 10²² kg, R = 1737 km)?', loesung: m('g=6{,}674\\cdot 10^{-11}\\cdot\\frac{7{,}35\\cdot 10^{22}}{(1{,}737\\cdot 10^6)^2}' + MS2 + '\\approx 1{,}62' + MS2) },
    arten: [
      function (st) {
        var p = aus(PLANETEN), gg = K.G * p[1] / (p[2] * p[2]);
        return rechne(st, { text: 'Berechne die Fallbeschleunigung an der Oberfläche von ' + p[0] + '.', geg: [['M', p[1], 'kg'], ['R', p[2], 'm'], ['G', K.G, 'N·m²/kg²', 4]],
          formel: { liste: ['g=G\\,\\dfrac{M}{R^2}', 'g=G\\,\\dfrac{M}{R}', 'g=\\dfrac{G\\,R^2}{M}'] },
          ziel: { titel: 'Fallbeschleunigung', frage: 'Berechne g.', praefix: 'g=', loesung: gg, einheit: 'm/s²' },
          tipps: ['Setze F_G = m g und kürze m.', 'Klammern um R² beim Eintippen!'], weg: ['g=6{,}674\\cdot 10^{-11}\\cdot\\dfrac{' + fmt(p[1]) + '}{(' + fmt(p[2], 4) + ')^2}' + MS2 + '\\approx ' + fmt(gg) + MS2] });
      },
      function (st) {
        var m1 = aus([50, 60, 70, 1000, 5000]), m2 = aus([60, 80, 1000, 2000]), r = aus([0.5, 1, 2, 5, 10]), F = K.G * m1 * m2 / (r * r);
        return rechne(st, { text: 'Wie groß ist die Gravitationskraft zwischen zwei Körpern mit ' + m1 + ' kg und ' + m2 + ' kg im Abstand ' + tt(r) + ' m (Mittelpunkte)?',
          formel: { liste: ['F=G\\,\\dfrac{m_1\\,m_2}{r^2}', 'F=G\\,m_1\\,m_2\\,r^2', 'F=\\dfrac{m_1\\,m_2}{G\\,r}'] },
          ziel: { titel: 'Gravitationskraft', frage: 'Berechne F (mit Zehnerpotenz).', praefix: 'F=', loesung: F, einheit: 'N' },
          tipps: ['G = 6,674 · 10⁻¹¹ N·m²/kg²', 'Die Kraft ist winzig: Gib sie mit Zehnerpotenz ein.'], weg: ['F=6{,}674\\cdot 10^{-11}\\cdot\\dfrac{' + m1 + '\\cdot ' + m2 + '}{' + tz(r) + '^2}\\,\\text{N}\\approx ' + fmt(F) + '\\,\\text{N}'] });
      },
      function (st) {
        var k = aus([2, 3, 4, 10]), F0 = aus([100, 360, 800, 900]);
        return rechne(st, { text: 'Ein Satellit erfährt an der Erdoberfläche (Abstand R vom Erdmittelpunkt) die Gewichtskraft ' + F0 + ' N. Wie groß ist die Kraft im Abstand ' + k + 'R vom Erdmittelpunkt?',
          zwischen: [{ titel: 'Faktor', frage: 'Um welchen Faktor wird die Kraft kleiner?', loesung: k * k, genau: true }],
          ziel: { titel: 'Kraft', frage: 'Berechne die Kraft.', praefix: 'F=', loesung: F0 / (k * k), einheit: 'N' },
          tipps: ['F ~ 1 : r²', 'Bei ' + k + '-fachem Abstand: 1/' + (k * k) + ' der Kraft.'], weg: ['F=\\dfrac{' + F0 + '}{' + k + '^2}\\,\\text{N}=' + fmt(F0 / (k * k)) + '\\,\\text{N}'] });
      }
    ]
  });

  /* ================= E14 Kepler ================= */
  var BAHNEN = [['Merkur', 0.387], ['Venus', 0.723], ['Mars', 1.524], ['Jupiter', 5.20], ['Saturn', 9.58], ['Uranus', 19.2], ['Neptun', 30.1]];
  A.thema('E14', {
    kurz: '1. Kepler-Gesetz: Planeten bewegen sich auf Ellipsen, die Sonne steht in einem Brennpunkt. 2. Gesetz: Der Fahrstrahl Sonne–Planet überstreicht in gleichen Zeiten gleiche Flächen (sonnennah schneller). 3. Gesetz: ' + m('\\frac{T^2}{a^3}=\\text{konstant}') + ' für alle Planeten um dieselbe Sonne (a große Halbachse). Für Kreisbahnen folgt aus Gravitation = Zentripetalkraft: ' + m('v=\\sqrt{\\frac{G\\,M}{r}}') + ' und ' + m('\\frac{T^2}{r^3}=\\frac{4\\pi^2}{G\\,M}') + '.',
    beispiel: { aufgabe: 'Mars hat a = 1,52 AE. Wie lange dauert ein Marsjahr?', loesung: 'Mit der Erde (1 AE, 1 Jahr): ' + m('T=\\sqrt{1{,}52^3}\\,\\text{a}\\approx 1{,}87\\,\\text{a}') + '.' },
    arten: [
      function (st) {
        var p = aus(BAHNEN), T = Math.sqrt(Math.pow(p[1], 3));
        return rechne(st, { text: 'Der Planet ' + p[0] + ' hat die große Halbachse a = ' + tt(p[1]) + ' AE. Berechne seine Umlaufzeit mit dem 3. Kepler-Gesetz (Erde: 1 AE, 1 Jahr).',
          formel: { liste: ['\\dfrac{T_P^2}{a_P^3}=\\dfrac{T_E^2}{a_E^3}', '\\dfrac{T_P}{a_P}=\\dfrac{T_E}{a_E}', 'T_P^3\\,a_P^2=T_E^3\\,a_E^2'] },
          zwischen: [{ titel: 'a³', frage: 'Berechne a³ (in AE³).', praefix: 'a^3=', loesung: Math.pow(p[1], 3) }],
          ziel: { titel: 'Umlaufzeit', frage: 'Berechne T = √(a³) in Jahren.', praefix: 'T=', loesung: T, einheit: 'Jahre' },
          tipps: ['Mit Erde als Vergleich: T² = a³ (T in Jahren, a in AE).', 'T = √(a³)'], weg: ['T=\\sqrt{' + tz(p[1]) + '^3}\\,\\text{a}\\approx ' + fmt(T) + '\\,\\text{a}'] });
      },
      function (st) {
        var M = 5.97e24, T = 86164, r = Math.pow(K.G * M * T * T / (4 * PI * PI), 1 / 3);
        return rechne(st, { text: 'Ein geostationärer Satellit umkreist die Erde (M = 5,97 · 10²⁴ kg) in 23 h 56 min (86 164 s). Wie groß ist sein Bahnradius?',
          formel: { titel: 'Ansatz', frage: 'Gravitationskraft = Zentripetalkraft. Welche Formel folgt für r?', liste: ['r=\\sqrt[3]{\\dfrac{G\\,M\\,T^2}{4\\pi^2}}', 'r=\\dfrac{G\\,M\\,T^2}{4\\pi^2}', 'r=\\sqrt{\\dfrac{G\\,M}{T}}'] },
          zwischen: [{ titel: 'Radius in m', frage: 'Berechne r in Metern.', praefix: 'r=', loesung: r, einheit: 'm' }],
          ziel: { titel: 'Höhe über der Erde', frage: 'Wie hoch über der Erdoberfläche (R = 6371 km) fliegt er in km?', praefix: 'h=', loesung: r / 1000 - 6371, einheit: 'km' },
          tipps: ['G M m : r² = m (2π : T)² r', 'h = r − R'], weg: ['r=\\sqrt[3]{\\dfrac{6{,}674\\cdot 10^{-11}\\cdot 5{,}97\\cdot 10^{24}\\cdot 86\\,164^2}{4\\pi^2}}\\,\\text{m}\\approx ' + fmt(r) + '\\,\\text{m}', 'h\\approx ' + fmt(r / 1000 - 6371) + '\\,\\text{km}'] });
      },
      function (st) {
        var hkm = aus([400, 800, 2000, 20200]), r = 6.371e6 + hkm * 1000, v = Math.sqrt(K.G * 5.97e24 / r);
        return rechne(st, { text: 'Ein Satellit kreist ' + tt(hkm) + ' km über der Erdoberfläche (R = 6371 km, M = 5,97 · 10²⁴ kg). Wie schnell ist er?',
          zwischen: [{ titel: 'Bahnradius', frage: 'Berechne r = R + h in Metern.', praefix: 'r=', loesung: r, einheit: 'm', rel: 0.001 }],
          ziel: { titel: 'Bahngeschwindigkeit', frage: 'Berechne v = √(G M : r).', praefix: 'v=', loesung: v, einheit: 'm/s' },
          tipps: ['Gravitationskraft = Zentripetalkraft: G M m : r² = m v² : r', 'v = √(G M : r)'], weg: ['r=' + fmt(r, 4) + '\\,\\text{m}', 'v=\\sqrt{\\dfrac{6{,}674\\cdot 10^{-11}\\cdot 5{,}97\\cdot 10^{24}}{' + fmt(r, 4) + '}}' + MS + '\\approx ' + fmt(v) + MS] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Wo bewegt sich ein Planet auf seiner Ellipsenbahn am schnellsten?', a: ['im sonnennächsten Punkt', 'im sonnenfernsten Punkt', 'überall gleich schnell', 'an den Enden der kleinen Halbachse'], t: '2. Kepler-Gesetz: gleiche Flächen in gleichen Zeiten.', e: 'Nahe der Sonne ist der Fahrstrahl kurz; für die gleiche Fläche muss der Planet einen längeren Bogen zurücklegen.' },
          { f: 'Welche Bahnform beschreibt das 1. Kepler-Gesetz?', a: ['Ellipse mit der Sonne in einem Brennpunkt', 'Kreis mit der Sonne im Mittelpunkt', 'Ellipse mit der Sonne im Mittelpunkt', 'Parabel'], t: 'Kepler fand das aus den Marsdaten von Tycho Brahe.', e: 'Planetenbahnen sind Ellipsen, die Sonne steht in einem Brennpunkt.' },
          { f: 'Wovon hängt die Umlaufgeschwindigkeit eines Satelliten auf einer Kreisbahn ab?', a: ['von der Masse der Erde und vom Bahnradius', 'von der Masse des Satelliten', 'nur von seinem Treibstoff', 'von der Masse des Satelliten und dem Radius'], t: 'v = √(G M : r)', e: 'Die Satellitenmasse kürzt sich heraus. Nur Zentralmasse M und Radius r zählen.' }
        ]);
      }
    ]
  });

  /* ================= E15 Weltbilder ================= */
  A.thema('E15', {
    kurz: 'Im geozentrischen Weltbild (Ptolemäus) steht die Erde ruhend im Mittelpunkt; die rückläufigen Schleifen der Planeten erklärte man mit Epizykeln. Kopernikus stellte die Sonne in die Mitte (heliozentrisches Weltbild), Galilei stützte es mit dem Fernrohr (Jupitermonde, Venusphasen), Kepler beschrieb die Bahnen als Ellipsen, Newton erklärte sie mit der Gravitation. Ob man etwas als ruhend beschreibt, hängt vom Bezugssystem ab. Der Wandel trug zur Emanzipation der Naturwissenschaften von religiösen Lehren bei.',
    beispiel: { aufgabe: 'Welche Beobachtung Galileis sprach gegen das geozentrische Weltbild?', loesung: 'Die Venus zeigt alle Phasen wie der Mond. Das ist nur erklärbar, wenn sie um die Sonne läuft.' },
    arten: [
      function (st) {
        return quiz(st, [
          { f: 'Wie erklärte das geozentrische Weltbild die Schleifenbewegung der Planeten?', a: ['mit Epizykeln (Kreisen auf Kreisen)', 'mit Ellipsenbahnen', 'mit der Gravitation', 'gar nicht'], t: 'Ptolemäus nutzte nur Kreise.', e: 'Die Planeten liefen auf kleinen Kreisen (Epizykeln), deren Mittelpunkte auf großen Kreisen um die Erde liefen.' },
          { f: 'Wie erklärt das heliozentrische Weltbild die rückläufige Bewegung des Mars?', a: ['Die Erde überholt den langsameren Mars auf ihrer Innenbahn.', 'Mars kehrt wirklich um.', 'Mars läuft auf einem Epizykel.', 'Die Sonne zieht Mars zurück.'], t: 'Denke an ein Auto, das auf der Autobahn überholt wird.', e: 'Von der schnelleren Erde aus scheint Mars beim Überholen rückwärts zu laufen.' },
          { f: 'Welche Entdeckung Galileis zeigte, dass sich nicht alles um die Erde dreht?', a: ['die Monde des Jupiter', 'die Ellipsenbahnen', 'die Lichtgeschwindigkeit', 'die Gravitationskonstante'], t: 'Er sah sie mit seinem Fernrohr.', e: 'Vier Monde umkreisen den Jupiter. Es gibt also Himmelskörper, die nicht die Erde umlaufen.' },
          { f: 'Wer erklärte die Planetenbewegung erstmals mit einer Kraft, die auch auf der Erde wirkt?', a: ['Isaac Newton', 'Johannes Kepler', 'Nikolaus Kopernikus', 'Claudius Ptolemäus'], t: 'Gravitationsgesetz, 1687.', e: 'Newton zeigte, dass dieselbe Gravitation den Apfel fallen lässt und den Mond auf seiner Bahn hält.' }
        ]);
      },
      function (st) {
        return quiz(st, [
          { f: 'Was versteht man unter einem Bezugssystem?', a: ['einen Standpunkt mit Koordinatensystem, von dem aus Bewegungen beschrieben werden', 'die Einheit einer Größe', 'das Sonnensystem', 'einen Messfehler'], t: 'Ruhe und Bewegung sind relativ.', e: 'Ob ein Körper ruht oder sich bewegt, hängt davon ab, von wo aus man ihn beschreibt.' },
          { f: 'Ein Fahrgast sitzt in einem fahrenden Zug. In welchem Bezugssystem ruht er?', a: ['im Bezugssystem des Zuges', 'im Bezugssystem der Erde', 'im Bezugssystem der Sonne', 'in keinem'], t: 'Relativ zu welchem Körper ändert er seinen Ort nicht?', e: 'Relativ zum Zug ruht er, relativ zur Erde bewegt er sich mit dem Zug.' },
          { f: 'Warum war der Übergang zum heliozentrischen Weltbild auch gesellschaftlich bedeutsam?', a: ['Naturwissenschaftliche Beobachtung trat neben religiöse Autorität als Quelle von Erkenntnis.', 'Weil Kopernikus König war.', 'Weil es die Kirche sofort übernahm.', 'Es hatte keine Bedeutung.'], t: 'Denke an den Prozess gegen Galilei.', e: 'Die Erde verlor ihre Sonderstellung. Beobachtung und Messung wurden Maßstab für Wahrheit über die Natur.' }
        ]);
      }
    ]
  });

  /* ================= E16 Zeitdilatation ================= */
  A.thema('E16', {
    kurz: 'Postulate der speziellen Relativitätstheorie: Die Lichtgeschwindigkeit ' + m('c\\approx 3\\cdot 10^8' + MS) + ' ist in allen Inertialsystemen gleich, und die Naturgesetze gelten in allen Inertialsystemen gleich. Aus dem Gedankenexperiment der Lichtuhr folgt: Bewegte Uhren gehen langsamer (Zeitdilatation). ' + m('\\Delta t=\\gamma\\cdot\\Delta t_0') + ' mit ' + m('\\gamma=\\frac{1}{\\sqrt{1-\\frac{v^2}{c^2}}}') + '; ' + m('\\Delta t_0') + ' ist die Eigenzeit im bewegten System. Eine absolute Zeit gibt es nicht.',
    beispiel: { aufgabe: 'Ein Myon lebt in seinem System 2,2 µs und fliegt mit 0,99 c. Wie lange lebt es im Erdsystem?', loesung: m('\\gamma=\\frac{1}{\\sqrt{1-0{,}99^2}}\\approx 7{,}09,\\ \\Delta t\\approx 15{,}6\\,\\mu\\text{s}') },
    arten: [
      function (st) {
        var b = aus([0.5, 0.6, 0.8, 0.9, 0.95, 0.98, 0.99, 0.995]), gam = 1 / Math.sqrt(1 - b * b), t0 = aus([1, 2.2, 5, 10]);
        return rechne(st, { text: 'Ein Raumschiff fliegt mit v = ' + tt(b) + ' c an der Erde vorbei. An Bord vergehen ' + tt(t0) + ' h. Wie viel Zeit vergeht im Erdsystem?',
          formel: { liste: ['\\gamma=\\dfrac{1}{\\sqrt{1-\\frac{v^2}{c^2}}}', '\\gamma=\\sqrt{1-\\frac{v^2}{c^2}}', '\\gamma=1-\\frac{v}{c}'] },
          zwischen: [{ titel: 'Lorentzfaktor', frage: 'Berechne γ.', praefix: '\\gamma=', loesung: gam, rel: 0.01 }],
          ziel: { titel: 'Zeit im Erdsystem', frage: 'Berechne Δt = γ · Δt₀.', praefix: '\\Delta t=', loesung: gam * t0, einheit: 'h', rel: 0.015 },
          tipps: ['v : c = ' + tt(b) + ', also v²/c² = ' + tt(runde(b * b, 4)) + '.', 'Die bewegte Uhr (an Bord) misst die kürzere Eigenzeit.'], weg: ['\\gamma=\\dfrac{1}{\\sqrt{1-' + tz(b) + '^2}}\\approx ' + fmt(gam) , '\\Delta t\\approx ' + fmt(gam) + '\\cdot ' + tz(t0) + '\\,\\text{h}\\approx ' + fmt(gam * t0) + '\\,\\text{h}'] });
      },
      function (st) {
        var b = aus([0.99, 0.995, 0.998]), gam = 1 / Math.sqrt(1 - b * b), tau = 2.2e-6, v = b * 2.998e8, s0 = v * tau, s = s0 * gam;
        return rechne(st, { text: 'Myonen entstehen in etwa 10 km Höhe und fliegen mit ' + tt(b) + ' c zur Erde. Ihre mittlere Lebensdauer im Ruhesystem ist 2,2 µs. Welche Strecke legen sie im Mittel im Erdsystem zurück?',
          zwischen: [{ titel: 'Ohne Relativität', frage: 'Welche Strecke wäre es ohne Zeitdilatation (s = v · 2,2 µs)?', praefix: 's_0=', loesung: s0, einheit: 'm' },
                     { titel: 'Lorentzfaktor', frage: 'Berechne γ.', praefix: '\\gamma=', loesung: gam, rel: 0.01 }],
          ziel: { titel: 'Mit Zeitdilatation', frage: 'Berechne s = γ · s₀.', praefix: 's=', loesung: s, einheit: 'm', rel: 0.015 },
          tipps: ['c ≈ 3 · 10⁸ m/s, 1 µs = 10⁻⁶ s', 'Im Erdsystem leben die Myonen γ-mal länger.'], weg: ['s_0\\approx ' + fmt(s0) + '\\,\\text{m},\\ \\gamma\\approx ' + fmt(gam), 's\\approx ' + fmt(s) + '\\,\\text{m}'] });
      },
      function (st) {
        return quiz(st, [
          { f: 'Was ist die zentrale Aussage über die Lichtgeschwindigkeit in der speziellen Relativitätstheorie?', a: ['Sie ist in allen Inertialsystemen gleich groß.', 'Sie addiert sich zur Geschwindigkeit der Quelle.', 'Sie ist im Vakuum am kleinsten.', 'Sie hängt vom Beobachter ab.'], t: 'Das ist ein Postulat (Grundannahme).', e: 'Unabhängig von der Bewegung von Quelle und Beobachter misst jeder dieselbe Lichtgeschwindigkeit c.' },
          { f: 'Was zeigt das Gedankenexperiment der Lichtuhr?', a: ['Für einen ruhenden Beobachter läuft das Licht in der bewegten Uhr einen längeren Weg, die Uhr geht langsamer.', 'Bewegte Uhren gehen schneller.', 'Licht wird in bewegten Uhren schneller.', 'Uhren gehen überall gleich.'], t: 'Im bewegten System läuft das Licht im Zickzack.', e: 'Bei gleichem c braucht das Licht für den längeren Zickzackweg mehr Zeit: Die bewegte Uhr tickt langsamer.' },
          { f: 'Warum merkt man im Alltag nichts von der Zeitdilatation?', a: ['Bei Alltagsgeschwindigkeiten ist γ fast genau 1.', 'Weil es sie nur im Weltraum gibt.', 'Weil Uhren zu ungenau sind.', 'Weil Licht im Alltag langsamer ist.'], t: 'Berechne γ für v = 300 m/s.', e: 'Für v ≪ c ist v²/c² winzig und γ ≈ 1. Erst nahe c wird der Effekt groß. (GPS muss ihn trotzdem berücksichtigen.)' },
          { f: 'Welche Beobachtung bestätigt die Zeitdilatation?', a: ['Myonen aus der Höhenstrahlung erreichen in großer Zahl den Erdboden.', 'Die Erde dreht sich um die Sonne.', 'Licht wird gebrochen.', 'Der freie Fall ist für alle Körper gleich.'], t: 'Ihre Lebensdauer ist sehr kurz.', e: 'Ohne Zeitdilatation kämen fast keine Myonen unten an. Im Erdsystem leben sie aber γ-mal länger.' }
        ]);
      }
    ]
  });
  void ganz; void muenze; void jaNein; void textWahl; void wert; void S; void aufgabe;

  /* ================= Ergänzung 22.12.2026 (Lehrplan EF, UV I–III: Größe Leistung) ================= */
  A.THEMEN['E9'].kurz += ' <b>Leistung</b> ist umgesetzte Energie pro Zeit: ' + m('P=\\frac{\\Delta E}{\\Delta t}') + ', Einheit Watt (1 W = 1 J/s). Beim Heben mit konstanter Geschwindigkeit gilt ' + m('P=\\frac{m g h}{t}=F\\cdot v') + '.';
  A.THEMEN['E9'].arten.push(function (st) {
    var mm = aus([200, 350, 500, 800, 1200, 1500]), hh = aus([6, 8, 12, 15, 20, 25]), t = aus([10, 12, 15, 20, 30, 40]), E = mm * g * hh, P = E / t;
    return rechne(st, { text: 'Ein Kran hebt eine Last mit ' + tt(mm) + ' kg in ' + t + ' s gleichmäßig um ' + hh + ' m an. Welche Leistung bringt er mindestens auf?',
      geg: [['m', mm, 'kg'], ['h', hh, 'm'], ['t', t, 's']],
      formel: { liste: ['P=\\dfrac{m\\cdot g\\cdot h}{t}', 'P=m\\cdot g\\cdot h\\cdot t', 'P=\\dfrac{t}{m\\cdot g\\cdot h}'] },
      zwischen: [{ titel: 'Höhenenergie', frage: 'Berechne die gewonnene Höhenenergie in J.', praefix: 'E=', loesung: E, einheit: 'J' }],
      ziel: { titel: 'Leistung', frage: 'Berechne P in W.', praefix: 'P=', loesung: P, einheit: 'W' },
      tipps: ['Erst die Energie, dann durch die Zeit teilen.', 'g = 9,81 m/s²'],
      weg: ['E=' + tt(mm) + '\\cdot 9{,}81\\cdot ' + hh + '\\,\\text{J}\\approx ' + fmt(E) + '\\,\\text{J}', 'P=\\dfrac{' + fmt(E) + '\\,\\text{J}}{' + t + '\\,\\text{s}}\\approx ' + fmt(P) + '\\,\\text{W}'] });
  });
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
