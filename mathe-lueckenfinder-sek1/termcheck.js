/* TermCheck – liest Terme (LaTeX aus dem Eingabefeld) und vergleicht sie mit einer Musterlösung.
   Vergleich über Einsetzen vieler Zahlen, nicht über die Schreibweise.
   Läuft im Browser (window.TermCheck) und in Node (module.exports). Keine Abhängigkeiten. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TermCheck = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function TermError(code, meldung) {
    this.name = 'TermError'; this.code = code; this.message = meldung; this.meldung = meldung;
  }
  TermError.prototype = Object.create(Error.prototype);

  var FUNKTIONEN = { ln: 1, log: 1, lg: 1, sin: 1, cos: 1, tan: 1, exp: 1, arcsin: 1, arccos: 1, arctan: 1 };
  var GRIECHISCH = { alpha: 1, beta: 1, gamma: 1, delta: 1, lambda: 1, mu: 1, sigma: 1, phi: 1, varphi: 1, omega: 1, theta: 1, tau: 1 };
  var UEBERSPRINGEN = { quad: 1, qquad: 1, enspace: 1, thinspace: 1, displaystyle: 1, textstyle: 1, limits: 1, nolimits: 1, mathstrut: 1 };
  var LINKS = { left: 1, mleft: 1, bigl: 1, Bigl: 1, biggl: 1, Biggl: 1 };
  var RECHTS = { right: 1, mright: 1, bigr: 1, Bigr: 1, biggr: 1, Biggr: 1 };
  var NEUTRAL = { big: 1, Big: 1, bigg: 1, Bigg: 1, middle: 1 };

  /* ---------- Zerlegen in Zeichen (Tokens) ---------- */
  function zerlege(src, opt) {
    var s = String(src == null ? '' : src);
    /* Tausendertrennung in großen Zahlen: 1 234 567, 1\,234\,567 oder 1.234.567 */
    s = s.replace(/\d{1,3}(?:\.\d{3}){2,}(?![\d,.{])/g, function (z) { return z.replace(/\./g, ''); });
    for (var tz = 0; tz < 6; tz++) s = s.replace(/(\d)(?:\\[,; ]|\\:|~|\s)+(\d{3})(?!\d)/g, '$1$2');
    var gl = s.lastIndexOf('=');            // „f'(x) = …“ davor ignorieren
    if (gl >= 0) s = s.slice(gl + 1);
    var eVar = opt && opt.variablen && opt.variablen.indexOf('e') >= 0;
    var t = [], i = 0, lr = null;
    function gruppeRoh() {                  // liest {…} ab Position i, gibt Inhalt zurück
      while (i < s.length && /\s/.test(s[i])) i++;
      if (s[i] !== '{') return '';
      var tiefe = 0, start = i + 1;
      for (; i < s.length; i++) {
        if (s[i] === '{') tiefe++;
        else if (s[i] === '}') { tiefe--; if (tiefe === 0) { i++; return s.slice(start, i - 1); } }
      }
      return s.slice(start);
    }
    function buchstabe(c) {
      if (c === 'e' && !eVar) t.push({ k: 'const', v: 'e' });
      else t.push({ k: 'var', v: c });
    }
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c) || c === '~') { i++; continue; }
      if (c === '\\') {
        var m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
        if (!m) {
          var d = s[i + 1];
          if (d === '\\') { t.push({ k: 'zeile' }); i += 2; continue; }
          if (d === ',' || d === ';' || d === ':' || d === '!' || d === ' ' || d === '>') { i += 2; continue; }
          if (d === '{') { t.push({ k: '(' }); i += 2; lr = null; continue; }
          if (d === '}') { t.push({ k: ')' }); i += 2; lr = null; continue; }
          if (d === '|') { t.push({ k: '|', lr: lr }); i += 2; lr = null; continue; }
          throw new TermError('syntax', 'Dieses Zeichen kann hier nicht verwendet werden.');
        }
        var name = m[1]; i += m[0].length;
        if (UEBERSPRINGEN[name]) continue;
        if (LINKS[name]) { lr = 'l'; if (s[i] === '.') { i++; lr = null; } continue; }
        if (RECHTS[name]) { lr = 'r'; if (s[i] === '.') { i++; lr = null; } continue; }
        if (NEUTRAL[name]) continue;
        if (name === 'frac' || name === 'dfrac' || name === 'tfrac' || name === 'cfrac') { t.push({ k: 'frac' }); continue; }
        if (name === 'sqrt') { t.push({ k: 'sqrt' }); continue; }
        if (name === 'cdot' || name === 'times' || name === 'ast') { t.push({ k: '*' }); continue; }
        if (name === 'div') { t.push({ k: '/' }); continue; }
        if (name === 'pi') { t.push({ k: 'const', v: 'pi' }); continue; }
        if (name === 'exponentialE') { t.push({ k: 'const', v: 'e' }); continue; }
        if (FUNKTIONEN[name]) { t.push({ k: 'fn', v: name }); continue; }
        if (GRIECHISCH[name]) { t.push({ k: 'var', v: name }); continue; }
        if (name === 'placeholder') {
          if (s[i] === '[') { while (i < s.length && s[i] !== ']') i++; i++; }
          gruppeRoh();
          throw new TermError('unvollstaendig', 'Ein Kästchen ist noch leer.');
        }
        if (name === 'mathrm' || name === 'operatorname' || name === 'text' || name === 'mathit' || name === 'mathup' || name === 'mathbf') {
          var inh = gruppeRoh().replace(/\s/g, '');
          if (inh === 'e') t.push({ k: 'const', v: 'e' });
          else if (FUNKTIONEN[inh]) t.push({ k: 'fn', v: inh });
          else if (/^[a-zA-Z]+$/.test(inh)) for (var q = 0; q < inh.length; q++) buchstabe(inh[q]);
          else throw new TermError('syntax', 'Dieser Teil des Terms kann nicht gelesen werden.');
          continue;
        }
        if (name === 'begin') { gruppeRoh(); t.push({ k: 'begin' }); continue; }
        if (name === 'end') { gruppeRoh(); t.push({ k: 'end' }); continue; }
        if (name === 'lbrack' || name === 'lparen' || name === 'lbrace') { t.push({ k: '(' }); lr = null; continue; }
        if (name === 'rbrack' || name === 'rparen' || name === 'rbrace') { t.push({ k: ')' }); lr = null; continue; }
        if (name === 'lvert') { t.push({ k: '|', lr: 'l' }); lr = null; continue; }
        if (name === 'rvert') { t.push({ k: '|', lr: 'r' }); lr = null; continue; }
        if (name === 'vert' || name === 'mid') { t.push({ k: '|', lr: lr }); lr = null; continue; }
        throw new TermError('syntax', 'Ein Zeichen in deinem Term kann hier nicht verwendet werden.');
      }
      if (/[0-9]/.test(c)) {
        var z = /^[0-9]+(?:(?:\{,\}|[.,])[0-9]+)?/.exec(s.slice(i))[0];
        t.push({ k: 'num', roh: z.replace('{,}', ',') }); i += z.length; continue;
      }
      if (/[a-zA-Z]/.test(c)) { buchstabe(c); i++; continue; }
      if (c === 'π') { t.push({ k: 'const', v: 'pi' }); i++; continue; }
      if (c === '+') { t.push({ k: '+' }); i++; continue; }
      if (c === '-' || c === '−' || c === '–') { t.push({ k: '-' }); i++; continue; }
      if (c === '*' || c === '·' || c === '⋅' || c === '×') { t.push({ k: '*' }); i++; continue; }
      if (c === '/' || c === ':' || c === '÷') { t.push({ k: '/' }); i++; continue; }
      if (c === '^') { t.push({ k: '^' }); i++; continue; }
      if (c === '_') { t.push({ k: '_' }); i++; continue; }
      if (c === '{') { t.push({ k: '{' }); i++; continue; }
      if (c === '}') { t.push({ k: '}' }); i++; continue; }
      if (c === '(' || c === '[') { t.push({ k: '(' }); i++; lr = null; continue; }
      if (c === ')' || c === ']') { t.push({ k: ')' }); i++; lr = null; continue; }
      if (c === '|') { t.push({ k: '|', lr: lr }); i++; lr = null; continue; }
      if (c === '&') { t.push({ k: '&' }); i++; continue; }
      if (c === ',' || c === ';') throw new TermError('syntax', 'Ein Komma steht an einer Stelle, an der es nicht passt.');
      if (c === '.') { i++; continue; }
      throw new TermError('syntax', 'Das Zeichen „' + c + '“ kann hier nicht verwendet werden.');
    }
    return t;
  }

  /* ---------- Aufbau des Termbaums ---------- */
  function lies(src, opt) {
    var t = zerlege(src, opt), p = 0, betragTiefe = 0;
    if (!t.length) throw new TermError('leer', 'Gib zuerst einen Term ein.');

    function zahlWert(roh) { return parseFloat(roh.replace(',', '.')); }
    function ende(was) { return new TermError('unvollstaendig', was || 'Der Term ist noch nicht vollständig.'); }
    function beginntFaktor(x) {
      if (!x) return false;
      if (x.k === 'num' || x.k === 'var' || x.k === 'const' || x.k === '(' || x.k === '{' || x.k === 'frac' ||
          x.k === 'sqrt' || x.k === 'fn' || x.k === 'begin') return true;
      if (x.k === '|') return x.lr === 'l' || (x.lr !== 'r' && betragTiefe === 0);
      return false;
    }
    function ausdruck() {
      var n;
      if (t[p] && t[p].k === '-') { p++; n = { t: 'neg', a: produkt() }; }
      else if (t[p] && t[p].k === '+') { p++; n = produkt(); }
      else n = produkt();
      while (t[p] && (t[p].k === '+' || t[p].k === '-')) {
        var op = t[p++].k;
        if (!t[p]) throw ende('Nach dem Rechenzeichen fehlt noch etwas.');
        var r = produkt();
        n = { t: op === '+' ? 'add' : 'sub', a: n, b: r };
      }
      return n;
    }
    function faktorMitVorzeichen() {
      if (t[p] && t[p].k === '-') { p++; return { t: 'neg', a: faktorMitVorzeichen() }; }
      if (t[p] && t[p].k === '+') { p++; return faktorMitVorzeichen(); }
      if (!t[p]) throw ende('Nach dem Rechenzeichen fehlt noch etwas.');
      return faktor();
    }
    function produkt() {
      var n = faktor();
      for (;;) {
        var x = t[p];
        if (!x) break;
        if (x.k === '*') { p++; n = { t: 'mul', a: n, b: faktorMitVorzeichen() }; continue; }
        if (x.k === '/') { p++; n = { t: 'div', a: n, b: faktorMitVorzeichen() }; continue; }
        if (beginntFaktor(x)) {
          var vorher = n;
          var r = faktor();
          if (vorher.t === 'num' && r.t === 'div' && r.bruch && r.a.t === 'num' && r.b.t === 'num')
            throw new TermError('syntax', 'Zahl direkt vor einem Bruch: Schreibe einen Malpunkt dazwischen oder alles als einen Bruch.');
          n = { t: 'mul', a: n, b: r, ohneZeichen: true };
          continue;
        }
        break;
      }
      return n;
    }
    function argument() {                    // Argument von ^, _, \frac, \sqrt
      var x = t[p];
      if (!x) throw ende();
      if (x.k === '{') {
        p++;
        if (t[p] && t[p].k === '}') throw ende('Ein Kästchen ist noch leer.');
        var n = ausdruck();
        if (!t[p] || t[p].k !== '}') throw ende();
        p++; return n;
      }
      if (x.k === 'num' && x.roh.length > 1) {   // x^23 bedeutet x^2 · 3
        var erste = x.roh[0], rest = x.roh.slice(1);
        if (!/^[0-9]/.test(rest)) throw new TermError('syntax', 'Die Zahl im Exponenten kann nicht gelesen werden.');
        x.roh = rest;
        return { t: 'num', v: zahlWert(erste), roh: erste };
      }
      if (x.k === '-') { p++; return { t: 'neg', a: argument() }; }
      return atom();
    }
    function faktor() {
      var n = atom();
      for (;;) {
        var x = t[p];
        if (x && x.k === '^') { p++; n = { t: 'pow', a: n, b: argument() }; continue; }
        if (x && x.k === '_') {
          p++;
          var idx = argument();
          if (n.t !== 'var') throw new TermError('syntax', 'Ein Index passt nur an eine Variable.');
          n = { t: 'var', n: n.n + '_' + (idx.t === 'num' ? idx.roh : idx.t === 'var' ? idx.n : '?') };
          continue;
        }
        break;
      }
      return n;
    }
    function funktionsArgument() {           // sin 2x  ->  sin(2x)
      if (t[p] && t[p].k === '-') { p++; return { t: 'neg', a: funktionsArgument() }; }
      if (!beginntFaktor(t[p]) || t[p].k === 'fn') throw ende('Hinter der Funktion fehlt noch das Argument.');
      var n = faktor();
      while (beginntFaktor(t[p]) && t[p].k !== 'fn' && t[p].k !== '(') n = { t: 'mul', a: n, b: faktor(), ohneZeichen: true };
      return n;
    }
    function atom() {
      var x = t[p];
      if (!x) throw ende();
      switch (x.k) {
        case 'num': p++; return { t: 'num', v: zahlWert(x.roh), roh: x.roh };
        case 'var': p++; return { t: 'var', n: x.v };
        case 'const': p++; return { t: 'const', n: x.v };
        case '(': {
          p++;
          if (t[p] && t[p].k === ')') throw ende('Eine Klammer ist noch leer.');
          var n = ausdruck();
          if (!t[p]) throw ende('Eine Klammer ist noch offen.');
          if (t[p].k !== ')') throw new TermError('syntax', 'An dieser Stelle fehlt eine schließende Klammer.');
          p++; return { t: 'grp', a: n };
        }
        case '{': {
          p++;
          if (t[p] && t[p].k === '}') throw ende('Ein Kästchen ist noch leer.');
          var g = ausdruck();
          if (!t[p] || t[p].k !== '}') throw ende();
          p++; return g;
        }
        case 'frac': { p++; var za = argument(), ne = argument(); return { t: 'div', a: za, b: ne, bruch: true }; }
        case 'sqrt': {
          p++; var grad = null;
          if (t[p] && t[p].k === '(') {       // \sqrt[n]{…}: „[“ wird als Klammer gelesen
            p++; grad = ausdruck();
            if (!t[p] || t[p].k !== ')') throw ende();
            p++;
          }
          return { t: 'wurzel', a: argument(), n: grad };
        }
        case 'fn': {
          p++; var basis = null, hoch = null;
          for (;;) {
            if (t[p] && t[p].k === '_') { p++; basis = argument(); continue; }
            if (t[p] && t[p].k === '^') { p++; hoch = argument(); continue; }
            break;
          }
          var arg;
          if (t[p] && t[p].k === '(') arg = atom(); else arg = funktionsArgument();
          var f = { t: 'fn', n: x.v, a: arg, basis: basis };
          return hoch ? { t: 'pow', a: f, b: hoch } : f;
        }
        case '|': {
          if (x.lr === 'r') throw new TermError('syntax', 'Ein Betragsstrich steht an einer unpassenden Stelle.');
          p++; betragTiefe++;
          var inn = ausdruck();
          if (!t[p] || t[p].k !== '|') throw ende('Ein Betragsstrich fehlt noch.');
          p++; betragTiefe--;
          return { t: 'betrag', a: inn };
        }
        case 'begin': {
          p++; var zeilen = [];
          for (;;) {
            if (!t[p]) throw ende();
            if (t[p].k === 'end') { p++; break; }
            if (t[p].k === 'zeile') { p++; continue; }
            zeilen.push(ausdruck());
            if (t[p] && t[p].k === '&') throw new TermError('syntax', 'Hier ist nur ein Spaltenvektor möglich.');
          }
          if (!zeilen.length) throw ende();
          return { t: 'vek', c: zeilen };
        }
        case '-': case '+': throw new TermError('syntax', 'Zwei Rechenzeichen stehen direkt hintereinander. Setze eine Klammer.');
        case '*': case '/': throw new TermError('unvollstaendig', 'Vor oder nach einem Rechenzeichen fehlt noch etwas.');
        case ')': throw new TermError('syntax', 'Es gibt eine schließende Klammer zu viel.');
        case '}': case 'end': case 'zeile': throw ende('Ein Kästchen ist noch leer.');
        default: throw new TermError('syntax', 'Der Term kann so nicht gelesen werden.');
      }
    }
    var baum = ausdruck();
    if (p < t.length) {
      if (t[p].k === ')') throw new TermError('syntax', 'Es gibt eine schließende Klammer zu viel.');
      throw new TermError('syntax', 'Der Term kann so nicht gelesen werden.');
    }
    return baum;
  }

  /* ---------- Ausrechnen ---------- */
  var V = Array.isArray;
  function je(a, b, f) {
    if (V(a) && V(b)) {
      if (a.length !== b.length) throw new TermError('typ', 'Die Vektoren haben unterschiedlich viele Einträge.');
      return a.map(function (x, i) { return f(x, b[i]); });
    }
    if (V(a) || V(b)) throw new TermError('typ', 'Eine Zahl und ein Vektor lassen sich nicht addieren.');
    return f(a, b);
  }
  function potenz(a, b) { if (a < 0 && !Number.isInteger(b)) return NaN; return Math.pow(a, b); }
  function skalar(x) { if (V(x)) throw new TermError('typ', 'An dieser Stelle passt kein Vektor.'); return x; }
  function wert(n, env) {
    switch (n.t) {
      case 'num': return n.v;
      case 'var': if (!(n.n in env)) throw new TermError('unbekannt', 'Die Variable ' + n.n + ' kommt in dieser Aufgabe nicht vor.'); return env[n.n];
      case 'const': return n.n === 'e' ? Math.E : Math.PI;
      case 'grp': return wert(n.a, env);
      case 'neg': { var a = wert(n.a, env); return V(a) ? a.map(function (x) { return -x; }) : -a; }
      case 'add': return je(wert(n.a, env), wert(n.b, env), function (x, y) { return x + y; });
      case 'sub': return je(wert(n.a, env), wert(n.b, env), function (x, y) { return x - y; });
      case 'mul': {
        var l = wert(n.a, env), r = wert(n.b, env);
        if (V(l) && V(r)) return je(l, r, function (x, y) { return x * y; }).reduce(function (s, x) { return s + x; }, 0);
        if (V(l)) return l.map(function (x) { return x * r; });
        if (V(r)) return r.map(function (x) { return l * x; });
        return l * r;
      }
      case 'div': {
        var z = wert(n.a, env), d = skalar(wert(n.b, env));
        return V(z) ? z.map(function (x) { return x / d; }) : z / d;
      }
      case 'pow': return potenz(skalar(wert(n.a, env)), skalar(wert(n.b, env)));
      case 'wurzel': {
        var rad = skalar(wert(n.a, env)), g = n.n ? skalar(wert(n.n, env)) : 2;
        return rad < 0 ? NaN : Math.pow(rad, 1 / g);
      }
      case 'betrag': { var b = wert(n.a, env); return V(b) ? Math.sqrt(b.reduce(function (s, x) { return s + x * x; }, 0)) : Math.abs(b); }
      case 'fn': {
        var x = skalar(wert(n.a, env));
        switch (n.n) {
          case 'ln': return x > 0 ? Math.log(x) : NaN;
          case 'lg': return x > 0 ? Math.log(x) / Math.LN10 : NaN;
          case 'log': { var ba = n.basis ? skalar(wert(n.basis, env)) : 10; return x > 0 && ba > 0 && ba !== 1 ? Math.log(x) / Math.log(ba) : NaN; }
          case 'sin': return Math.sin(x); case 'cos': return Math.cos(x); case 'tan': return Math.tan(x);
          case 'exp': return Math.exp(x);
          case 'arcsin': return Math.asin(x); case 'arccos': return Math.acos(x); case 'arctan': return Math.atan(x);
        }
      }
      case 'vek': return n.c.map(function (k) { return skalar(wert(k, env)); });
    }
    throw new TermError('syntax', 'Der Term kann so nicht gelesen werden.');
  }

  function kinder(n) {
    var k = [];
    if (n.a) k.push(n.a); if (n.b) k.push(n.b); if (n.n && typeof n.n === 'object') k.push(n.n);
    if (n.basis) k.push(n.basis); if (n.c) k = k.concat(n.c);
    return k;
  }
  function variablen(n, menge) {
    menge = menge || {};
    if (n.t === 'var') menge[n.n] = 1;
    kinder(n).forEach(function (k) { variablen(k, menge); });
    return menge;
  }
  function irgendwo(n, test) { return test(n) || kinder(n).some(function (k) { return irgendwo(k, test); }); }

  /* ---------- Vergleich über Einsetzen ---------- */
  function zufall(seed) {                    // fester Startwert: gleiche Eingabe -> gleiches Urteil
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function stellen(namen, bereich, anzahl, seed) {
    var rnd = zufall(seed || 20261205), liste = [];
    for (var i = 0; i < anzahl; i++) {
      var env = {}, auchNegativ = i >= Math.ceil(anzahl * 0.6);
      namen.forEach(function (nm) {
        var b = bereich && bereich[nm];
        if (b) { env[nm] = b[0] + (b[1] - b[0]) * (0.03 + 0.94 * rnd()); return; }
        var v = 0.31 + 3.1 * rnd();
        if (auchNegativ && rnd() < 0.5) v = -v;
        env[nm] = v;
      });
      liste.push(env);
    }
    return liste;
  }
  function endlich(x) { return V(x) ? x.every(function (y) { return isFinite(y); }) : isFinite(x); }
  function nah(a, b, tol) {
    if (V(a) !== V(b)) return false;
    if (V(a)) { if (a.length !== b.length) return false; return a.every(function (x, i) { return nah(x, b[i], tol); }); }
    if (tol) return Math.abs(a - b) <= tol + 1e-9;
    return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
  }
  function parallel(s, e) {
    if (!V(s) || !V(e) || s.length !== e.length) return false;
    var k = -1, groesstes = 0;
    e.forEach(function (x, i) { if (Math.abs(x) > groesstes) { groesstes = Math.abs(x); k = i; } });
    if (k < 0) return false;
    var f = s[k] / e[k];
    if (!isFinite(f) || Math.abs(f) < 1e-9) return false;
    return nah(s, e.map(function (x) { return x * f; }));
  }
  function namenVon(S, E, opt) {
    var m = {};
    variablen(E, m); variablen(S, m);
    (opt.variablen || []).forEach(function (v) { m[v] = 1; });
    return Object.keys(m);
  }
  function gleichwertig(S, E, opt) {
    opt = opt || {};
    var pkt = stellen(namenVon(S, E, opt), opt.bereich, 30), nE = 0, nBeide = 0, typFehler = false;
    for (var i = 0; i < pkt.length; i++) {
      var e = wert(E, pkt[i]);
      if (!endlich(e)) continue;
      nE++;
      var s;
      try { s = wert(S, pkt[i]); } catch (err) { if (err.code === 'typ') { typFehler = true; break; } throw err; }
      if (V(s) !== V(e)) { typFehler = true; break; }
      if (!endlich(s)) continue;
      nBeide++;
      if (opt.parallel ? !parallel(s, e) : !nah(s, e, opt.toleranz)) return { ok: false, grund: 'wert' };
    }
    if (typFehler) return { ok: false, grund: 'typ' };
    if (nE < 6) throw new Error('Musterlösung ist an zu wenigen Teststellen definiert – „bereich“ angeben.');
    if (nBeide < Math.max(4, Math.ceil(nE * 0.4))) return { ok: false, grund: 'definition' };
    return { ok: true };
  }
  /* Stammfunktion: Eingabe − Musterlösung muss eine Konstante sein. */
  function stammGleich(S, E, opt) {
    opt = opt || {};
    var x = opt.nachVariable || 'x';
    var namen = namenVon(S, E, opt).filter(function (n) { return n !== x; });
    var bx = (opt.bereich && opt.bereich[x]) || [0.4, 3.2];
    var parameter = stellen(namen.length ? namen : ['_'], opt.bereich, 4, 777);
    var rnd = zufall(4242);
    for (var k = 0; k < parameter.length; k++) {
      var d0 = null, anzahl = 0;
      for (var i = 0; i < 9; i++) {
        var env = Object.assign({}, parameter[k]);
        env[x] = bx[0] + (bx[1] - bx[0]) * (0.03 + 0.94 * rnd());
        var e = wert(E, env), s = wert(S, env);
        if (V(e) || V(s)) return { ok: false, grund: 'typ' };
        if (!isFinite(e) || !isFinite(s)) continue;
        anzahl++;
        var d = s - e;
        if (d0 === null) d0 = d;
        else if (Math.abs(d - d0) > 1e-7 * Math.max(1, Math.abs(s), Math.abs(e))) return { ok: false, grund: 'wert' };
      }
      if (anzahl < 4) return { ok: false, grund: 'definition' };
    }
    return { ok: true };
  }

  /* ---------- Formprüfungen (nur wenn die Aufgabe eine Form verlangt) ---------- */
  function ohneHuelle(n) { while (n.t === 'grp' || n.t === 'neg') n = n.a; return n; }
  function istSummeMitVariable(n) {
    while (n.t === 'grp') n = n.a;
    return (n.t === 'add' || n.t === 'sub') && irgendwo(n, function (k) { return k.t === 'var'; });
  }
  function ganz(n) { return n.t === 'num' && Number.isInteger(n.v); }
  function ggt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var h = a % b; a = b; b = h; } return a; }
  function summanden(n) {
    while (n.t === 'grp') n = n.a;
    if (n.t === 'add' || n.t === 'sub') return summanden(n.a) + summanden(n.b);
    return 1;
  }
  function vorzahl(n) {                       // ganzzahliger Vorfaktor eines Zählers oder Nenners, sonst null
    n = ohneHuelle(n);
    if (n.t === 'num') return Number.isInteger(n.v) ? n.v : null;
    if (n.t === 'mul') { var l = vorzahl(n.a); if (l === null) return null; var r = ohneHuelle(n.b); return r.t === 'num' && Number.isInteger(r.v) ? l * r.v : l; }
    if (n.t === 'add' || n.t === 'sub') return null;
    return 1;
  }
  function knoten(n) { var k = n.t === 'grp' ? 0 : 1; kinder(n).forEach(function (c) { k += knoten(c); }); return k; }
  function istSumme(n) { while (n.t === 'grp') n = n.a; return n.t === 'add' || n.t === 'sub'; }
  function faktoren(n, liste) {
    while (n.t === 'grp') n = n.a;
    if (n.t === 'mul') { faktoren(n.a, liste); faktoren(n.b, liste); }
    else if (n.t === 'neg') { liste.push({ t: 'num', v: -1, roh: '-1' }); faktoren(n.a, liste); }
    else liste.push(n);
  }
  var FORMEN = {
    ausmultipliziert: {
      ok: function (S) {
        return !irgendwo(S, function (n) {
          if (n.t === 'mul') return istSummeMitVariable(n.a) || istSummeMitVariable(n.b);
          if (n.t === 'pow') return istSummeMitVariable(n.a);
          if (n.t === 'neg') return istSummeMitVariable(n.a);
          return false;
        });
      },
      meldung: 'Dein Term hat den richtigen Wert, ist aber noch nicht ausmultipliziert.'
    },
    einBruch: {
      ok: function (S) {
        var w = ohneHuelle(S);
        if (w.t !== 'div') return false;
        var innen = function (n) { return n.t === 'div'; };
        return !irgendwo(w.a, innen) && !irgendwo(w.b, innen);
      },
      meldung: 'Dein Term hat den richtigen Wert, ist aber noch nicht zu einem einzigen Bruch zusammengefasst.'
    },
    gekuerzt: {
      ok: function (S) {
        return !irgendwo(S, function (n) {
          if (n.t !== 'div') return false;
          var z = vorzahl(n.a), ne = vorzahl(n.b);
          if (z === null || ne === null) return false;
          if (ganz(ohneHuelle(n.b)) && Math.abs(ohneHuelle(n.b).v) === 1) return true;
          return ggt(z, ne) !== 1;
        });
      },
      meldung: 'Dein Term hat den richtigen Wert, aber ein Bruch lässt sich noch kürzen.'
    },
    ausgerechnet: {
      ok: function (S) {
        var w = ohneHuelle(S);
        if (w.t === 'num') return true;
        return w.t === 'div' && ohneHuelle(w.a).t === 'num' && ohneHuelle(w.b).t === 'num';
      },
      meldung: 'Der Wert stimmt, aber rechne das Ergebnis noch vollständig aus.'
    },
    alsBruch: {                              // Ergebnis als Bruch aus zwei ganzen Zahlen (keine Dezimalzahl)
      ok: function (S) { var w = ohneHuelle(S); if (w.t === 'num') return Number.isInteger(w.v) && /^[0-9]+$/.test(w.roh || String(w.v)); return w.t === 'div' && ohneHuelle(w.a).t === 'num' && ohneHuelle(w.b).t === 'num' && Number.isInteger(ohneHuelle(w.a).v) && Number.isInteger(ohneHuelle(w.b).v); },
      meldung: 'Der Wert stimmt, aber schreibe das Ergebnis als Bruch.'
    },
    nurZahl: {                               // eine einzige Zahl (auch Dezimalzahl), keine Rechnung und kein Bruch
      ok: function (S) { return ohneHuelle(S).t === 'num'; },
      meldung: 'Der Wert stimmt, aber rechne das Ergebnis noch vollständig aus und schreibe es als eine Zahl.'
    },
    vereinfacht: {
      ok: function (S, E, aufgabe) { return knoten(S) <= knoten(E) + ((aufgabe && aufgabe.spielraum) || 0); },
      meldung: 'Dein Term hat den richtigen Wert, lässt sich aber noch weiter vereinfachen.'
    },
    ausgeklammert: {
      ok: function (S, E, aufgabe, opt) {
        var fs = []; faktoren(S, fs);
        var summen = fs.filter(istSumme), rest = fs.filter(function (f) { return !istSumme(f); });
        if (summen.length !== 1 || !rest.length) return false;
        var P = rest.reduce(function (a, b) { return { t: 'mul', a: a, b: b }; });
        var F = lies(aufgabe.faktor, opt);
        return gleichwertig(P, F, opt).ok || gleichwertig({ t: 'neg', a: P }, F, opt).ok;
      },
      meldung: 'Dein Term hat den richtigen Wert, aber es ist noch nicht so weit wie möglich ausgeklammert.'
    },
    produkt: {
      ok: function (S) { var w = ohneHuelle(S); return w.t === 'mul' || w.t === 'pow'; },
      meldung: 'Dein Term hat den richtigen Wert, ist aber noch kein Produkt.'
    },
    ohneNegExp: {
      ok: function (S) {
        return !irgendwo(S, function (n) {
          if (n.t !== 'pow') return false;
          var b = n.b; while (b.t === 'grp') b = b.a;
          return b.t === 'neg' || (b.t === 'num' && b.v < 0);
        });
      },
      meldung: 'Der Wert stimmt, aber es steht noch ein negativer Exponent im Term.'
    },
    ohneKlammer: {
      ok: function (S) { return !irgendwo(S, function (n) { return n.t === 'grp'; }); },
      meldung: 'Der Wert stimmt, aber löse die Klammer noch auf.'
    },
    ohneBruch: {
      ok: function (S) { return !irgendwo(S, function (n) { return n.t === 'div'; }); },
      meldung: 'Der Wert stimmt, aber schreibe das Ergebnis ohne Bruch.'
    },
    scheitelform: {                           // a(x−d)²+e: höchstens ein Quadrat einer Klammer mit x, mal Zahl, plus Zahl
      ok: function (S) {
        function zahlTeil(n) { n = ohneHuelle(n); return n.t === 'num' || (n.t === 'div' && ohneHuelle(n.a).t === 'num' && ohneHuelle(n.b).t === 'num'); }
        function quadrat(n) {
          while (n.t === 'grp' || n.t === 'neg') n = n.a;
          if (n.t === 'mul') return (zahlTeil(n.a) && quadrat(n.b)) || (zahlTeil(n.b) && quadrat(n.a));
          if (n.t === 'div') return zahlTeil(n.b) && quadrat(n.a);
          if (n.t !== 'pow') return false;
          var e = ohneHuelle(n.b), b = n.a; while (b.t === 'grp') b = b.a;
          return e.t === 'num' && e.v === 2 && (b.t === 'var' || ((b.t === 'add' || b.t === 'sub') && summanden(b) === 2));
        }
        var w = S; while (w.t === 'grp') w = w.a;
        if (quadrat(w)) return true;
        return (w.t === 'add' || w.t === 'sub') && ((quadrat(w.a) && zahlTeil(w.b)) || (zahlTeil(w.a) && quadrat(w.b)));
      },
      meldung: 'Dein Term hat den richtigen Wert, steht aber noch nicht in der Scheitelpunktform a(x − d)² + e.'
    },
    zahlVorn: {                              // in jedem Produkt höchstens eine Zahl, und die steht vorn (12xy statt 3x·4y)
      ok: function (S) {
        return !irgendwo(S, function (n) {
          if (n.t !== 'mul') return false;
          var fs = []; faktoren(n, fs);
          fs = fs.filter(function (f) { return !(f.t === 'num' && f.v === -1 && f.roh === '-1'); });
          var nums = fs.filter(function (f) { return f.t === 'num'; });
          return nums.length > 1 || (nums.length === 1 && fs[0].t !== 'num');
        });
      },
      meldung: 'Der Wert stimmt, aber multipliziere die Zahlen aus und schreibe die Zahl vor die Variablen.'
    },
    wurzelEinfach: {                         // teilweise radiziert: unter jeder Quadratwurzel eine ganze Zahl ohne Quadratfaktor (6√2 statt √72)
      ok: function (S) {
        var gut = true;
        (function lauf(n) {
          if (n.t === 'wurzel' && !n.n) {
            var w = ohneHuelle(n.a);
            if (w.t !== 'num' || !Number.isInteger(w.v) || w.v < 2) gut = false;
            else for (var q = 2; q * q <= w.v; q++) if (w.v % (q * q) === 0) gut = false;
          }
          kinder(n).forEach(lauf);
        })(S);
        return gut;
      },
      meldung: 'Der Wert stimmt, aber ziehe die Wurzel noch teilweise: Unter der Wurzel darf keine Quadratzahl als Faktor mehr stecken.'
    },
    zusammengefasst: {
      ok: function (S, E) { return summanden(S) <= summanden(E); },
      meldung: 'Dein Term hat den richtigen Wert, lässt sich aber noch weiter zusammenfassen.'
    }
  };

  /* ---------- Gesamturteil ----------
     aufgabe = { loesung: '…' | ['…', …], art: 'term' | 'stamm' | 'vektor' | 'zahl',
                 variablen: ['x'], bereich: { x: [0, 4] }, form: ['einBruch'], parallel: true,
                 toleranz: 0.005, mitC: true }
     Ergebnis: { status: 'richtig' | 'form' | 'falsch' | 'unvollstaendig' | 'unlesbar' | 'leer', meldung, grund } */
  function pruefe(eingabe, aufgabe) {
    var opt = { variablen: aufgabe.variablen || [], bereich: aufgabe.bereich, toleranz: aufgabe.toleranz,
                parallel: aufgabe.parallel, nachVariable: aufgabe.nachVariable };
    var S;
    try { S = lies(eingabe, opt); }
    catch (err) {
      if (!(err instanceof TermError)) throw err;
      if (err.code === 'leer') return { status: 'leer', meldung: err.meldung };
      if (err.code === 'unvollstaendig') return { status: 'unvollstaendig', meldung: err.meldung };
      return { status: 'unlesbar', meldung: err.meldung };
    }
    var loesungen = (V(aufgabe.loesung) ? aufgabe.loesung : [aufgabe.loesung]).map(function (l) { return lies(l, opt); });
    var erlaubt = {};
    loesungen.forEach(function (E) { variablen(E, erlaubt); });
    opt.variablen.forEach(function (v) { erlaubt[v] = 1; });
    if (aufgabe.art === 'stamm') { erlaubt.C = 1; erlaubt.c = 1; }
    var fremd = Object.keys(variablen(S)).filter(function (v) { return !erlaubt[v]; });
    if (fremd.length) return { status: 'unlesbar', meldung: 'Die Variable ' + fremd[0] + ' kommt in dieser Aufgabe nicht vor.' };

    var grund = 'wert';
    try {
      for (var i = 0; i < loesungen.length; i++) {
        var E = loesungen[i];
        var r = aufgabe.art === 'stamm' ? stammGleich(S, E, opt) : gleichwertig(S, E, opt);
        if (r.ok) {
          var formen = aufgabe.form || [];
          for (var f = 0; f < formen.length; f++) {
            var regel = FORMEN[formen[f]];
            if (regel && !regel.ok(S, E, aufgabe, opt)) return { status: 'form', meldung: regel.meldung, grund: formen[f] };
          }
          if (aufgabe.art === 'stamm' && aufgabe.mitC && !variablen(S).C && !variablen(S).c)
            return { status: 'form', meldung: 'Fast: Es fehlt noch die Konstante + C.', grund: 'mitC' };
          return { status: 'richtig', meldung: 'Richtig!' };
        }
        grund = r.grund;
      }
    } catch (err) {
      if (err instanceof TermError) return { status: err.code === 'typ' ? 'falsch' : 'unlesbar', meldung: err.meldung, grund: err.code };
      throw err;
    }
    var m = 'Das stimmt noch nicht.';
    if (grund === 'typ') m = aufgabe.art === 'vektor' ? 'Hier ist ein Vektor gefragt.' : 'Hier ist ein Term gefragt, kein Vektor.';
    return { status: 'falsch', meldung: m, grund: grund };
  }

  return { lies: lies, wert: wert, pruefe: pruefe, gleichwertig: gleichwertig, stammGleich: stammGleich,
           variablen: variablen, TermError: TermError, FORMEN: FORMEN };
});
