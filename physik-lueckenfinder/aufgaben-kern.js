/* Aufgaben – Kern: Hilfsfunktionen für Zufallswerte und Schreibweisen sowie das Register der Themen.
   Ein Thema wird so angelegt (siehe aufgaben-grundlagen.js):

     Aufgaben.thema('G1', {
       kurz: 'HTML-Text der Kurzübersicht',
       beispiel: { aufgabe: 'HTML', loesung: 'HTML' },
       lk: 'optional: HTML, erscheint aufklappbar als „Nur im LK“',
       arten: [ function (stufe) { return H.aufgabe(stufe, { … }); }, … ]     // je Aufgabenart eine Funktion
     });

   Jede Aufgabenart liefert für alle drei Stufen dieselbe Aufgabe mit unterschiedlich viel Hilfe (siehe H.aufgabe). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./grafik.js'));
  else root.Aufgaben = factory(root.Grafik);
})(typeof self !== 'undefined' ? self : this, function (Grafik) {
  'use strict';
  var THEMEN = {};

  /* ---------- Zufall ---------- */
  function ganz(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function aus(l) { return l[ganz(0, l.length - 1)]; }
  function ohneNull(a, b) { var v; do { v = ganz(a, b); } while (v === 0); return v; }
  function mische(l) {
    var k = l.slice();
    for (var i = k.length - 1; i > 0; i--) { var j = ganz(0, i), h = k[i]; k[i] = k[j]; k[j] = h; }
    return k;
  }
  function muenze(p) { return Math.random() < (p === undefined ? 0.5 : p); }

  /* ---------- Zahlen und Brüche ---------- */
  function ggt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var h = a % b; a = b; b = h; } return a; }
  function kgv(a, b) { return Math.abs(a * b) / ggt(a, b); }
  function Br(n, d) { if (d < 0) { n = -n; d = -d; } var g = ggt(n, d) || 1; return { n: n / g, d: d / g }; }
  function brTex(b) { return b.d === 1 ? String(b.n) : (b.n < 0 ? '-' : '') + '\\frac{' + Math.abs(b.n) + '}{' + b.d + '}'; }
  function runde(x, st) { var f = Math.pow(10, st); return Math.round(x * f) / f; }
  function dez(x, st) { return String(runde(x, st === undefined ? 2 : st)).replace('.', '{,}'); }      // für LaTeX
  function dezText(x, st) { return String(runde(x, st === undefined ? 2 : st)).replace('.', ',').replace('-', '−'); }   // für Fließtext
  function kl(x) { return x < 0 ? '\\left(' + (typeof x === 'number' ? dez(x, 4) : x) + '\\right)' : (typeof x === 'number' ? dez(x, 4) : String(x)); }
  function vz(c) { return c < 0 ? '-' + dez(-c, 4) : '+' + dez(c, 4); }

  /* ---------- Terme schreiben ---------- */
  function hoch(e) { return e === 1 ? '' : '^' + (String(e).length > 1 ? '{' + e + '}' : e); }
  /* summe([[3,'x^2'],[-1,'x'],[5,'']])  ->  3x^2-x+5 */
  function summe(teile) {
    var s = '';
    teile.forEach(function (t) {
      var c = t[0], rest = t[1];
      if (c === 0) return;
      var betrag = Math.abs(c), teil = rest ? (betrag === 1 ? '' : dez(betrag, 4)) + rest : dez(betrag, 4);
      s += (c < 0 ? '-' : (s ? '+' : '')) + teil;
    });
    return s || '0';
  }
  /* poly([3,0,-5,2])  ->  3x^3-5x+2 */
  function poly(k, v) {
    v = v || 'x';
    var n = k.length - 1;
    return summe(k.map(function (c, i) { var e = n - i; return [c, e === 0 ? '' : v + hoch(e)]; }));
  }
  /* Gerade mit Bruch-Steigung: linTex(Br(1,2), Br(-3,1))  ->  \frac{1}{2}x-3 */
  function linTex(m, b, v) {
    v = v || 'x';
    var s = '';
    if (m.n !== 0) s = m.d === 1 ? (Math.abs(m.n) === 1 ? (m.n < 0 ? '-' : '') : String(m.n)) + v : brTex(m) + v;
    if (b.n !== 0) s += (b.n < 0 ? '-' : (s ? '+' : '')) + brTex({ n: Math.abs(b.n), d: b.d });
    return s || '0';
  }
  function m(tex) { return '<math-span>' + String(tex).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</math-span>'; }
  function punkt(name, x, y) { return name + '(' + dez(x, 4) + '\\,|\\,' + dez(y, 4) + ')'; }

  /* ---------- Aufgabenarten ---------- */
  var BASIS = ['x', 'hoch2', 'hoch', 'bruch', 'wurzel'];
  function term(o) {
    var a = { typ: 'term', art: 'term', bausteine: BASIS, variable: 'x', praefix: '=', tipps: [], weg: [] };
    for (var k in o) a[k] = o[k];
    return a;
  }
  function zahl(o) {
    var a = { typ: 'term', art: 'zahl', form: ['ausgerechnet', 'gekuerzt'], bausteine: ['bruch'], variable: null, praefix: '=', tipps: [], weg: [] };
    for (var k in o) a[k] = o[k];
    return a;
  }
  function gerundet(o) {                     // Dezimalzahl mit Toleranz, z. B. Winkel
    var a = zahl({ form: [], bausteine: [] });
    for (var k in o) a[k] = o[k];
    return a;
  }
  /* optionen: [{tex}|{html}|{svg}], die richtige zuerst (oder mit ok: true markiert); wird gemischt */
  function wahl(o) {
    var a = { typ: 'auswahl', tipps: [], weg: [] };
    for (var k in o) a[k] = o[k];
    var mitOk = a.optionen.some(function (x) { return x.ok !== undefined; });
    var opt = a.optionen.map(function (x, i) { x.richtig = mitOk ? !!x.ok : i === 0; return x; });
    a.optionen = a.festeReihenfolge ? opt : mische(opt);
    a.richtig = a.optionen.map(function (x) { return x.richtig; }).indexOf(true);
    return a;
  }

  /* Ein Schritt ist eine kleine Eingabe oder Auswahl mit Überschrift (titel) und Arbeitsauftrag (frage). */
  function schritt(titel, frage, was) { was.titel = titel; was.frage = frage; return was; }
  /* Gestufte Aufgabe:
       Stufe 1 „Schritt für Schritt“: alle Schritte werden einzeln eingegeben, zuletzt das Ziel.
       Stufe 2 „Mit Plan“: die Schritte stehen als Plan da, eingegeben wird nur das Ziel.
       Stufe 3 „Allein“: nur der Auftrag und das Ziel.
     o = { text, gegeben, bild, schritte: [schritt(…), …], ziel: term/zahl/wahl mit optionalem titel, tipps, weg } */
  /* ziel darf auch eine Liste sein (z. B. x₁ und x₂): dann gibt es in jeder Stufe mehrere Ergebniseingaben. */
  function aufgabe(stufe, o) {
    var ziele = Array.isArray(o.ziel) ? o.ziel : [o.ziel], a = { text: o.text, gegeben: o.gegeben, bild: o.bild, tipps: o.tipps || [], weg: o.weg || [], stufe: stufe };
    ziele.forEach(function (z) { z.titel = z.titel || 'Ergebnis aufschreiben'; });
    a.ziele = ziele.length;
    var schritte = (o.schritte || []).filter(Boolean);
    if (stufe === 1) a.schritte = schritte.concat(ziele);
    else {
      a.schritte = ziele.slice();
      if (stufe === 2 && (schritte.length || ziele.length > 1)) a.plan = schritte.map(function (x) { return x.titel; }).concat(ziele.map(function (z) { return z.titel; }));
    }
    return a;
  }
  /* Mehrere Lösungen als getrennte Eingaben, die kleinste zuerst.
     werte: Zahlen oder Brüche Br(n, d); o = { v: 'x', was: 'Lösung' | 'Nullstelle' }.
     Gibt jemand eine andere richtige Lösung zuerst ein, sagt die App das freundlich (andere/andereText). */
  function alsBr(x) { return typeof x === 'number' ? Br(x, 1) : Br(x.n, x.d); }
  function loesungen(werte, o) {
    o = o || {};
    var v = o.v || 'x', was = o.was || 'Lösung', l = [], gesehen = {};
    werte.map(alsBr).forEach(function (b) { var k = b.n + '/' + b.d; if (!gesehen[k]) { gesehen[k] = 1; l.push(b); } });
    l.sort(function (a, b) { return a.n / a.d - b.n / b.d; });
    var nm = l.length === 2 ? ['Kleinere', 'Größere'] : ['Kleinste', 'Mittlere', 'Größte'], kurz = was === 'Lösung' ? 'Lösungen' : 'Nullstellen';
    return l.map(function (b, i) {
      var s = zahl({ titel: l.length === 1 ? was + ' angeben' : nm[l.length === 2 ? i : (i === 0 ? 0 : i === l.length - 1 ? 2 : 1)] + ' ' + was + ' angeben',
        frage: l.length === 1 ? 'Gib die ' + was + ' an.' : (i === 0 ? 'Es gibt ' + (l.length === 2 ? 'zwei' : 'drei') + ' ' + kurz + '. Gib zuerst die ' + (l.length === 2 ? 'kleinere' : 'kleinste') + ' an.' : 'Gib jetzt die nächstgrößere ' + was + ' an.'),
        praefix: v + (l.length > 1 ? '_' + (i + 1) : '') + '=', loesung: brTex(b) });
      var andere = l.filter(function (c, j) { return j > i; }).map(brTex);
      if (andere.length) { s.andere = andere; s.andereText = 'Das ist auch eine ' + was + '. Gib hier aber zuerst die kleinere ein.'; }
      return s;
    });
  }
  /* Linearfaktor (x − r) als TeX; r Zahl oder Br */
  function linf(r, v) { var b = alsBr(r); v = v || 'x'; return b.n === 0 ? v : '\\left(' + v + (b.n < 0 ? '+' : '-') + brTex(Br(Math.abs(b.n), b.d)) + '\\right)'; }
  /* Zahl als Vorfaktor: 1 -> '', -1 -> '-', 1/2 -> \frac{1}{2} */
  function faktor(a) { var b = alsBr(a); return b.n === b.d ? '' : b.n === -b.d ? '-' : brTex(b); }

  var STUFEN = [{ name: 'Schritt für Schritt', text: 'Jeder Schritt wird einzeln geprüft.' }, { name: 'Mit Plan', text: 'Der Plan steht da, du rechnest selbst.' }, { name: 'Allein', text: 'Ohne Hilfen, wie in der Klassenarbeit.' }];

  /* Tabelle als HTML (für Vierfeldertafeln und Verteilungen); Zellen sind TeX oder Text in ['text'] */
  function tafel(zeilen) {
    return '<table class="tafel">' + zeilen.map(function (z, i) {
      return '<tr>' + z.map(function (c, j) { var t = Array.isArray(c) ? c[0] : (c === '' ? '' : m(c)); return (i === 0 || j === 0) ? '<th>' + t + '</th>' : '<td>' + t + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }
  /* mehrere Gleichungen untereinander (schmale Bildschirme) */
  function untereinander(teile) { return '\\begin{array}{l}' + teile.join('\\\\') + '\\end{array}'; }

  function thema(nr, inhalt) { THEMEN[nr] = inhalt; }

  return {
    THEMEN: THEMEN, thema: thema, STUFEN: STUFEN,
    H: { ganz: ganz, aus: aus, ohneNull: ohneNull, mische: mische, muenze: muenze, ggt: ggt, kgv: kgv, Br: Br, brTex: brTex,
         runde: runde, dez: dez, dezText: dezText, kl: kl, vz: vz, hoch: hoch, summe: summe, poly: poly, linTex: linTex, m: m,
         punkt: punkt, loesungen: loesungen, linf: linf, faktor: faktor, alsBr: alsBr, term: term, zahl: zahl, gerundet: gerundet, wahl: wahl, schritt: schritt, aufgabe: aufgabe, BASIS: BASIS, Grafik: Grafik, tafel: tafel, untereinander: untereinander }
  };
});
