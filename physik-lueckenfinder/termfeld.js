/* TermFeld – Eingabefeld (MathLive) mit eigenem, anklickbarem Tastenfeld.
   Braucht lib/mathlive.min.js und termfeld.css. Wiederverwendbar in anderen Apps:

     TermFeld.einrichten();
     const feld = TermFeld.feld(platzElement, { beiEnter: pruefen });
     const tasten = TermFeld.tastatur(tastaturElement, { beiPruefen: pruefen });
     tasten.verbinde(feld);
     tasten.setze({ bausteine: ['x', 'hoch2', 'hoch', 'bruch', 'wurzel'], variable: 'x' });
     tasten.ansicht('ipad' | 'handy');
     feld.wert()  ->  Term als LaTeX, z. B. für TermCheck.pruefe(...)                                  */
(function () {
  'use strict';

  /* Nur diese Kurzschreibweisen gelten auf einer echten Tastatur (kein „xx“ -> ×). */
  var KURZ = { pi: '\\pi', sqrt: '\\sqrt{#?}', wurzel: '\\sqrt{#?}', sin: '\\sin', cos: '\\cos', tan: '\\tan',
               ln: '\\ln', lg: '\\lg', log: '\\log', exp: '\\exp' };

  function einrichten() {
    var ML = window.MathfieldElement;
    if (!ML) return false;
    try { ML.decimalSeparator = ','; } catch (e) {}
    try { ML.soundsDirectory = null; } catch (e) {}
    try { ML.fontsDirectory = null; } catch (e) {}      // Schriften kommen aus lib/mathlive-fonts.css
    return true;
  }

  /* ---------- Eingabefeld ---------- */
  function Feld(platz, opt) { this.platz = platz; this.opt = opt || {}; this.neu(''); }
  Feld.prototype.neu = function (startwert) {
    var self = this, mf = document.createElement('math-field');
    mf.className = 'tf-feld';
    mf.setAttribute('math-virtual-keyboard-policy', 'sandboxed');   // MathLive-eigene Tastatur bleibt aus
    mf.setAttribute('aria-label', this.opt.ariaLabel || 'Term eingeben');
    this.platz.replaceChildren(mf);
    mf.mathVirtualKeyboardPolicy = 'sandboxed';
    mf.smartSuperscript = false;      // Exponent wird erst mit → verlassen (wichtig für e^{2x}, x^{10})
    mf.smartFence = true;
    mf.smartMode = false;
    mf.popoverPolicy = 'off';
    mf.menuItems = [];
    mf.inlineShortcuts = KURZ;
    if (startwert) mf.setValue(startwert, { silenceNotifications: true });
    mf.addEventListener('input', function () { if (self.opt.beiAenderung) self.opt.beiAenderung(mf.getValue('latex')); });
    mf.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (self.opt.beiEnter) self.opt.beiEnter(); }
    }, true);
    this.mf = mf;
    return mf;
  };
  Feld.prototype.wert = function () { return this.mf.getValue('latex'); };
  Feld.prototype.fokus = function () { try { this.mf.focus(); } catch (e) {} };
  Feld.prototype.leeren = function () { this.neu(''); if (this.opt.beiAenderung) this.opt.beiAenderung(''); this.fokus(); };

  /* ---------- Tastenbeschriftungen ---------- */
  var K = '<i class="tf-k"></i>';
  function svg(inhalt) {
    return '<svg class="tf-bild" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inhalt + '</svg>';
  }
  var KASTEN = 'stroke-width="1.7" stroke-dasharray="3 2.2" opacity=".8"';
  var BILD = {
    wurzel: svg('<path d="M3 18.5l3.5-2 4.5 9.5L16.5 6H30"/><rect x="18.5" y="11" width="9" height="11" rx="1.6" ' + KASTEN + '/>'),
    vektor: svg('<path d="M9 3.5c-4 6-4 19 0 25"/><path d="M23 3.5c4 6 4 19 0 25"/>' +
                '<rect x="13" y="4.5" width="6" height="6" rx="1.2" ' + KASTEN + '/><rect x="13" y="13" width="6" height="6" rx="1.2" ' + KASTEN + '/><rect x="13" y="21.5" width="6" height="6" rx="1.2" ' + KASTEN + '/>'),
    vektor2: svg('<path d="M10 6c-3.4 5-3.4 15 0 20"/><path d="M22 6c3.4 5 3.4 15 0 20"/>' +
                 '<rect x="13" y="8" width="6" height="6" rx="1.2" ' + KASTEN + '/><rect x="13" y="18" width="6" height="6" rx="1.2" ' + KASTEN + '/>'),
    entf: svg('<path d="M11 7h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H11l-8-9z"/><path d="M15.5 12.5l7 7M22.5 12.5l-7 7"/>'),
    links: svg('<path d="M26 16H7M14 8.5L6.5 16l7.5 7.5"/>'),
    rechts: svg('<path d="M6 16h19M18 8.5l7.5 7.5-7.5 7.5"/>')
  };

  /* art: bau = Baustein, zi = Ziffer, op = Rechenzeichen, nav = Bewegen/Löschen
     einf = LaTeX einfügen (#? = Kästchen), tipp = wie auf der Tastatur getippt, bef = Befehl */
  function tastenTabelle(variable) {
    var v = variable ? '<span class="tf-var">' + variable + '</span>' : K;
    var T = {
      hoch2:  { art: 'bau', html: v + '<span class="tf-hz">2</span>', aria: 'hoch 2', einf: '^2' },
      hoch:   { art: 'bau', html: v + '<i class="tf-k tf-oben"></i>', aria: 'Potenz: Exponent eingeben', einf: '^{#?}' },
      bruch:  { art: 'bau', html: '<span class="tf-bruch">' + K + '<b></b>' + K + '</span>', aria: 'Bruch', einf: '\\frac{#?}{#?}' },
      wurzel: { art: 'bau', html: BILD.wurzel, aria: 'Wurzel', einf: '\\sqrt{#?}' },
      ehoch:  { art: 'bau', html: '<span class="tf-var">e</span><i class="tf-k tf-oben"></i>', aria: 'e hoch', einf: 'e^{#?}' },
      e:      { art: 'bau', html: '<span class="tf-var">e</span>', aria: 'e', einf: 'e' },
      ln:     { art: 'bau', html: '<span class="tf-fn">ln</span>', aria: 'ln', einf: '\\ln\\left(#?\\right)' },
      sin:    { art: 'bau', html: '<span class="tf-fn">sin</span>', aria: 'Sinus', einf: '\\sin\\left(#?\\right)' },
      cos:    { art: 'bau', html: '<span class="tf-fn">cos</span>', aria: 'Kosinus', einf: '\\cos\\left(#?\\right)' },
      tan:    { art: 'bau', html: '<span class="tf-fn">tan</span>', aria: 'Tangens', einf: '\\tan\\left(#?\\right)' },
      zehnhoch: { art: 'bau', html: '<span class="tf-fn">·10</span><i class="tf-k tf-oben"></i>', aria: 'mal zehn hoch', einf: '\\cdot 10^{#?}' },
      pi:     { art: 'bau', html: '<span class="tf-var" style="font-style:normal">π</span>', aria: 'Pi', einf: '\\pi' },
      vektor: { art: 'bau', html: BILD.vektor, aria: 'Vektor mit drei Einträgen', einf: '\\begin{pmatrix}#?\\\\#?\\\\#?\\end{pmatrix}' },
      vektor2:{ art: 'bau', html: BILD.vektor2, aria: 'Vektor mit zwei Einträgen', einf: '\\begin{pmatrix}#?\\\\#?\\end{pmatrix}' },
      auf:    { art: 'bau', html: '<span class="tf-fn">(</span>', aria: 'Klammer auf', tipp: '(' },
      zu:     { art: 'bau', html: '<span class="tf-fn">)</span>', aria: 'Klammer zu', tipp: ')' },
      komma:  { art: 'zi', html: ',', aria: 'Komma', tipp: ',' },
      plus:   { art: 'op', html: '+', aria: 'plus', einf: '+' },
      minus:  { art: 'op', html: '−', aria: 'minus', einf: '-' },
      mal:    { art: 'op', html: '<span class="tf-punkt"></span>', aria: 'mal', einf: '\\cdot' },
      geteilt:{ art: 'op', html: ':', aria: 'geteilt', einf: ':' },
      entf:   { art: 'nav', html: BILD.entf, aria: 'Löschen', bef: 'entf', oft: true },
      links:  { art: 'nav', html: BILD.links, aria: 'Nach links', bef: 'moveToPreviousChar', oft: true },
      rechts: { art: 'nav', html: BILD.rechts, aria: 'Nach rechts, zum Beispiel aus dem Exponenten heraus', bef: 'moveToNextChar', oft: true },
      pruefen:{ art: 'pruefen', html: 'Prüfen', aria: 'Prüfen', bef: 'pruefen' }
    };
    for (var z = 0; z <= 9; z++) T[String(z)] = { art: 'zi', html: String(z), aria: String(z), einf: String(z) };
    return T;
  }
  function buchstabenTaste(b) { return { art: 'bau', html: '<span class="tf-var">' + b + '</span>', aria: b, einf: b }; }

  /* ---------- Tastenfeld ---------- */
  function Tastatur(el, opt) {
    this.el = el; this.opt = opt || {};
    this.modus = this.opt.ansicht || 'ipad';
    this.bausteine = ['x', 'hoch2', 'hoch', 'bruch', 'wurzel'];
    this.variable = 'x';
    this.feld = null; this._zeit = 0; this._timer = null;
    el.classList.add('tf-tastatur');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Tastenfeld für Terme');
    var self = this;
    el.addEventListener('pointerdown', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-t]') : null;
      if (!b || e.button > 0) return;
      e.preventDefault();                       // Fokus bleibt im Eingabefeld
      self._zeit = Date.now();
      b.classList.add('tf-gedrueckt');
      self.druecke(b.dataset.t);
      self._stopp();
      if (self.T[b.dataset.t] && self.T[b.dataset.t].oft) {
        self._timer = setTimeout(function () {
          self._timer = setInterval(function () { self.druecke(b.dataset.t); }, 75);
        }, 420);
      }
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) {
      el.addEventListener(n, function () {
        self._stopp();
        var g = el.querySelectorAll('.tf-gedrueckt');
        for (var i = 0; i < g.length; i++) g[i].classList.remove('tf-gedrueckt');
      }, true);
    });
    el.addEventListener('click', function (e) {    // Auslösen per Tastatur (Enter/Leertaste auf der Taste)
      var b = e.target.closest ? e.target.closest('button[data-t]') : null;
      if (!b || Date.now() - self._zeit < 700) return;
      self.druecke(b.dataset.t);
    });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    this.baue();
  }
  Tastatur.prototype._stopp = function () { clearTimeout(this._timer); clearInterval(this._timer); this._timer = null; };
  Tastatur.prototype.verbinde = function (feld) { this.feld = feld; };
  Tastatur.prototype.setze = function (o) {
    if (o.bausteine) this.bausteine = o.bausteine.slice();
    this.variable = o.variable === undefined ? this.variable : o.variable;
    this.baue();
  };
  Tastatur.prototype.ansicht = function (modus) { this.modus = modus === 'handy' ? 'handy' : 'ipad'; this.baue(); };

  Tastatur.prototype.baue = function () {
    var T = this.T = tastenTabelle(this.variable), self = this;
    this.bausteine.forEach(function (n) { if (!T[n] && /^[a-zA-Z]$/.test(n)) T[n] = buchstabenTaste(n); });
    var bau = this.bausteine.filter(function (n) { return T[n] && n !== 'auf' && n !== 'zu'; });
    var zonen;
    if (this.modus === 'handy') {
      zonen = [
        { kl: 'tf-bausteine', sp: 6, t: bau },
        { kl: 'tf-haupt', sp: 5, t: ['7', '8', '9', 'geteilt', 'entf', '4', '5', '6', 'mal', 'links', '1', '2', '3', 'minus', 'rechts', '0', 'komma', 'auf', 'zu', 'plus'] },
        { kl: 'tf-unten', sp: 1, t: ['pruefen'] }
      ];
    } else {
      var sp = Math.max(2, Math.ceil((bau.length + 2) / 4)), plaetze = sp * 4, liste = bau.slice();
      while (liste.length < plaetze - 2) liste.push(null);      // Klammern stehen immer unten rechts im Block
      liste.push('auf', 'zu');
      zonen = [
        { kl: 'tf-bausteine', sp: sp, t: liste },
        { kl: 'tf-zahlen', sp: 3, t: ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0*', 'komma'] },
        { kl: 'tf-rechnen', sp: 2, t: ['geteilt', 'entf', 'mal', 'links', 'minus', 'rechts', 'plus', 'pruefen'] }
      ];
    }
    var html = '<div class="tf-reihe">';
    zonen.forEach(function (z) {
      html += '<div class="tf-zone ' + z.kl + '" style="--sp:' + z.sp + '">';
      z.t.forEach(function (n) {
        if (n === null) { html += '<span class="tf-t tf-leer"></span>'; return; }
        var breit = /\*$/.test(n); if (breit) n = n.slice(0, -1);
        var t = T[n];
        html += '<button type="button" class="tf-t tf-' + t.art + (breit ? ' tf-breit' : '') + '" data-t="' + n + '" aria-label="' + t.aria + '">' + t.html + '</button>';
      });
      html += '</div>';
    });
    this.el.innerHTML = html + '</div>';
    this.el.setAttribute('data-tf-ansicht', this.modus);
  };

  var LEERER_VEKTOR = /^\s*\\begin\{pmatrix\}(?:\s|\\\\|\\placeholder(?:\[[^\]]*\])?\{[^}]*\})*\\end\{pmatrix\}\s*$/;
  function loesche(mf) {
    var vorher = mf.getValue('latex'), ort = mf.position;
    mf.executeCommand('deleteBackward');
    if (mf.getValue('latex') !== vorher || mf.position !== ort) return;
    /* Löschen kommt nicht weiter: Der Cursor steht am Anfang eines Kästchens (z. B. in einem Vektor). */
    mf.executeCommand('moveAfterParent');
    if (mf.position === ort) return;                          // ganz am Anfang des Terms: nichts zu löschen
    var ende = mf.position, teil = '', start = -1;
    for (var k = ort - 1; k >= 0 && k >= ort - 16; k--) {       // Anfang des umgebenden Vektors suchen
      try { teil = mf.getValue(k, ende, 'latex'); } catch (e) { teil = ''; }
      if (/^\s*\\begin\{pmatrix\}/.test(teil)) { start = k; break; }
    }
    if (start >= 0 && LEERER_VEKTOR.test(teil)) {               // leerer Vektor: ganz entfernen
      mf.selection = { ranges: [[start, ende]], direction: 'forward' };
      mf.executeCommand('deleteBackward');
      return;
    }
    mf.position = ort;
    mf.executeCommand('moveToPreviousChar');
  }

  Tastatur.prototype.druecke = function (name) {
    var t = this.T[name];
    if (!t) return;
    if (t.bef === 'pruefen') { if (this.opt.beiPruefen) this.opt.beiPruefen(); return; }
    var mf = this.feld && this.feld.mf;
    if (!mf) return;
    if (!mf.hasFocus || !mf.hasFocus()) { try { mf.focus(); } catch (e) {} }
    if (t.einf) mf.insert(t.einf, { focus: true, format: 'latex', selectionMode: 'placeholder' });
    else if (t.tipp) mf.executeCommand(['typedText', t.tipp, { simulateKeystroke: true }]);
    else if (t.bef === 'entf') loesche(mf);
    else if (t.bef) mf.executeCommand(t.bef);
    if (this.feld.opt.beiAenderung) this.feld.opt.beiAenderung(mf.getValue('latex'));
  };

  window.TermFeld = {
    einrichten: einrichten,
    feld: function (platz, opt) { return new Feld(platz, opt); },
    tastatur: function (el, opt) { return new Tastatur(el, opt); }
  };
})();
