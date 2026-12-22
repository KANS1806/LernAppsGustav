/* Aufgaben Physik – gemeinsame Helfer (A.P): Zahlen mit Einheit, gerundete Ergebnisse mit relativer Toleranz,
   Zehnerpotenzen, Konstanten, Gegeben-Listen. Jede Aufgabenart gibt es in drei Stufen (siehe H.aufgabe in aufgaben-kern.js). */
(function (A) {
  'use strict';
  var H = A.H, runde = H.runde, m = H.m, zahl = H.zahl, wahl = H.wahl;

  /* ---------- Zahlen schreiben ---------- */
  function gruppen(s, tr) { return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, tr) : s; }
  function tz(x, st) {                       // TeX mit Dezimalkomma und Tausenderlücke
    var w = runde(x, st === undefined ? 6 : st), neg = w < 0, t = String(Math.abs(w)).split('.');
    if (/e/.test(t[0])) return fmt(x);
    return (neg ? '-' : '') + gruppen(t[0], '\\,') + (t[1] ? '{,}' + t[1] : '');
  }
  function tt(x, st) {                       // Fließtext
    var w = runde(x, st === undefined ? 6 : st), neg = w < 0, t = String(Math.abs(w)).split('.');
    return (neg ? '−' : '') + gruppen(t[0], ' ') + (t[1] ? ',' + t[1] : '');
  }
  /* auf sig gültige Ziffern runden */
  function sigR(x, sig) { if (x === 0) return 0; var e = Math.floor(Math.log10(Math.abs(x))); var f = Math.pow(10, (sig || 3) - 1 - e); return Math.round(x * f) / f; }
  /* fmt(0.000123) -> 1{,}23\cdot 10^{-4}; fmt(4520) -> 4\,520 */
  function fmt(x, sig) {
    sig = sig || 3;
    if (x === 0) return '0';
    var w = sigR(x, sig), a = Math.abs(w);
    if (a >= 1e6 || a < 1e-3) {
      var e = Math.floor(Math.log10(a)), man = runde(w / Math.pow(10, e), sig - 1);
      if (Math.abs(man) >= 10) { man = runde(man / 10, sig - 1); e++; }
      return String(man).replace('.', '{,}').replace('-', '-') + '\\cdot 10^{' + e + '}';
    }
    var st = Math.max(0, sig - 1 - Math.floor(Math.log10(a)));
    return tz(w, st);
  }
  function gross(x) { var a = Math.abs(x); return a !== 0 && (a >= 1e6 || a < 1e-3); }
  /* Einheit als TeX (Text mit Unicode: Ω, ², ³, µ) */
  function ein(u) { return u ? '\\,\\text{' + u + '}' : ''; }
  function g(x, u, sig) { return fmt(x, sig) + ein(u); }           // Größe: Zahl mit Einheit
  function gt(x, u, sig) { return m(g(x, u, sig)); }

  /* ---------- Eingaben ---------- */
  /* Physikalisches Ergebnis: o = { loesung: Zahl, einheit, sig (Ziffern der Musterlösung, 3), rel (Toleranz, 2 %) } */
  function wert(o) {
    var v = o.loesung, sig = o.sig || 3, rel = o.rel === undefined ? 0.02 : o.rel;
    var a = zahl({ form: ['physZahl'], bausteine: gross(v) ? ['zehnhoch'] : [], praefix: '' });
    for (var k in o) if (k !== 'loesung' && k !== 'sig' && k !== 'rel') a[k] = o[k];
    a.loesung = fmt(v, sig);
    a.toleranz = Math.abs(v) * rel || 1e-9;
    if (o.genau) a.toleranz = Math.abs(v) * 1e-6 || 1e-9;
    return a;
  }
  function ganzzahl(o) { if (o.praefix === undefined) o.praefix = ''; o.bausteine = o.bausteine || []; o.form = o.form || ['nurZahl']; return zahl(o); }
  function jaNein(ja) { return wahl({ festeReihenfolge: true, optionen: [{ html: 'Ja', ok: ja }, { html: 'Nein', ok: !ja }] }); }
  function texte(liste, richtig) { return wahl({ optionen: liste.map(function (t, i) { return { html: t, ok: i === richtig }; }) }); }
  function textWahl(liste, richtig) { return wahl({ festeReihenfolge: true, optionen: liste.map(function (t, i) { return { html: t, ok: i === richtig }; }) }); }
  function formeln(liste, richtig) { return wahl({ optionen: liste.map(function (t, i) { return { tex: t, ok: i === richtig }; }) }); }
  /* Gegeben-Liste: [['m', 2, 'kg'], ['v', 3, 'm/s']] -> TeX; ab drei Größen untereinander */
  function geg(liste) {
    var t = liste.map(function (x) { return x[0] + '=' + (typeof x[1] === 'number' ? g(x[1], x[2], x[3]) : x[1] + ein(x[2])); });
    return t.length > 2 ? H.untereinander(t) : t.join(',\\quad ');
  }
  /* zufälliger Wert mit fester Stellenzahl: zw(2, 8, 1) -> z. B. 4,7 */
  function zw(a, b, st) { return runde(a + Math.random() * (b - a), st === undefined ? 1 : st); }

  /* Rechenaufgabe mit Formelwahl und Zwischenschritten:
     o = { text, geg: [[…]] oder gegeben (TeX), bild, formel: { liste: [richtig, falsch, …], titel, frage },
           zwischen: [{ titel, frage, loesung, einheit, praefix } oder { titel, frage, wahl }], ziel: {…} oder [{…}], tipps, weg } */
  function rechne(st, o) {
    var schritte = [];
    if (o.formel) schritte.push(H.schritt(o.formel.titel || 'Formel auswählen', o.formel.frage || 'Welche Formel brauchst du hier?', formeln(o.formel.liste, 0)));
    (o.zwischen || []).forEach(function (z) { schritte.push(H.schritt(z.titel, z.frage, z.wahl || wert(z))); });
    var ziele = (Array.isArray(o.ziel) ? o.ziel : [o.ziel]).map(function (z) { return z.typ ? z : wert(z); });
    return H.aufgabe(st, { text: o.text, gegeben: o.geg ? geg(o.geg) : o.gegeben, bild: o.bild, schritte: schritte,
      ziel: ziele.length === 1 ? ziele[0] : ziele, tipps: o.tipps, weg: o.weg });
  }
  /* Verständnisfrage aus einer Liste: { f: Frage, a: [richtig, falsch, …], t: Tipp, e: Erklärung, b: Bild } */
  function quiz(st, liste) {
    var q = H.aus(liste), z = texte(q.a, 0);
    z.titel = 'Antwort auswählen';
    var a = H.aufgabe(st, { text: q.f, bild: q.b, gegeben: q.g, ziel: z, tipps: [q.t, q.e], weg: [{ text: q.e }] });
    a.frei = true;                           // Verständnisfrage: in jeder Stufe gleich, in Stufe 1 und 2 mit Denkhilfe
    if (st < 3) a.plan = [q.t];
    return a;
  }

  var K = { g: 9.81, e: 1.602e-19, me: 9.109e-31, mp: 1.673e-27, h: 6.626e-34, c: 2.998e8, G: 6.674e-11, eps0: 8.854e-12, u: 1.661e-27, mu0: 1.257e-6 };

  A.P = { tz: tz, tt: tt, fmt: fmt, sigR: sigR, ein: ein, g: g, gt: gt, wert: wert, ganzzahl: ganzzahl, jaNein: jaNein, texte: texte, textWahl: textWahl,
          formeln: formeln, geg: geg, rechne: rechne, quiz: quiz, zw: zw, K: K, gross: gross,
          BB: (typeof Bilder !== 'undefined' ? Bilder : (typeof require === 'function' ? require('./bilder.js') : null)),
          B: (typeof PhBilder !== 'undefined' ? PhBilder : (typeof require === 'function' ? require('./phbilder.js') : null)) };
})(typeof Aufgaben !== 'undefined' ? Aufgaben : require('./aufgaben-kern.js'));
