/* Mathe-Lückenfinder – Seitenlogik: Start (Suche, Jahrgänge), Themenseite, Kurzcheck, Üben. */
(function () {
  'use strict';
  var seite = document.getElementById('seite');
  if (!window.MathfieldElement || !window.TermFeld || !window.TermCheck || !window.Katalog || !window.Aufgaben) {
    seite.innerHTML = '<p class="ladefehler">Die App konnte nicht vollständig geladen werden. Lade die Seite bitte neu.</p>';
    return;
  }
  var K = window.Katalog, A = window.Aufgaben, m = A.H.m;
  /* Satzzeichen nicht von der Formel davor abtrennen (kein Zeilenumbruch dazwischen) */
  function satz(html) { return String(html).replace(/(<math-span>[^<]*<\/math-span>)([.,;:?!)“]+)/g, '<span class="nb">$1$2</span>'); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(sel) { return seite.querySelector(sel); }
  function anker(nr) { return nr.toLowerCase().replace('.', '-'); }
  function themaVonAnker(a) { return K.THEMEN.filter(function (t) { return anker(t.nr) === a; })[0] || null; }
  function bereich(id) { return K.BEREICHE.filter(function (b) { return b.id === id; })[0]; }
  function jahrgang(id) { return K.JAHRGAENGE.filter(function (j) { return j.id === id; })[0]; }
  function gebaut(nr) { return !!A.THEMEN[nr]; }
  var PFEIL = '<svg class="pfeil" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l6 6-6 6"/></svg>';
  var ZURUECK = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4l-6 6 6 6"/></svg>';

  /* ---------- Fortschritt (bleibt nur in diesem Browser) ---------- */
  var SCHLUESSEL = 'lueckenfinder-sek1-v1', RUNDE = 5, SCHWELLE = 4, stand = { themen: {}, zuletzt: [], jg: 'k5' };
  try { var roh = localStorage.getItem(SCHLUESSEL); if (roh) { var alt = JSON.parse(roh); if (alt && alt.themen) stand = alt; } } catch (e) {}
  if (!stand.zuletzt) stand.zuletzt = [];
  if (!jahrgang(stand.jg) || jahrgang(stand.jg).folgt) stand.jg = 'k5';
  function sichere() { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch (e) {} }
  function st(nr) { return stand.themen[nr] || (stand.themen[nr] = { geschafft: [false, false, false], beste: [0, 0, 0], check: null }); }
  function status(nr) {
    var s = stand.themen[nr];
    if (!s) return null;
    if (s.geschafft[2]) return 'sicher';
    return s.check || null;
  }
  function chip(nr) {
    if (!gebaut(nr)) return '<span class="chip">folgt</span>';
    var s = status(nr), z = stand.themen[nr] ? stand.themen[nr].geschafft.filter(Boolean).length : 0;
    if (s === 'sicher') return '<span class="chip sicher">✓ sicher</span>';
    if (s === 'unsicher') return '<span class="chip unsicher">noch üben</span>';
    if (s === 'luecke') return '<span class="chip luecke">Lücke</span>';
    if (z) return '<span class="chip">' + z + ' von 3 Stufen</span>';
    return '';
  }
  function themaZeile(t, mitOrt) {
    var b = bereich(t.bereich), ort = mitOrt ? '<small>' + esc(jahrgang(t.jg).kurz + ' · ' + b.name) + '</small>' : '';
    return '<li><a class="thema' + (gebaut(t.nr) ? '' : ' folgt') + '" href="#thema-' + anker(t.nr) + '"><span class="nr">' + t.nr + '</span><span class="t"><b>' + esc(t.titel) + '</b>' + ort + '</span>' + (t.e ? '<span class="chip ekurs">E-Kurs</span>' : '') + chip(t.nr) + PFEIL + '</a></li>';
  }

  /* ---------- Ansicht und Tastenfeld ---------- */
  var ansicht = '';
  try { ansicht = localStorage.getItem('termfeld-ansicht') || ''; } catch (e) {}
  if (ansicht !== 'ipad' && ansicht !== 'handy') ansicht = window.innerWidth < 640 ? 'handy' : 'ipad';
  var aktiv = null;                           // die gerade gestellte Aufgabe (für Prüfen-Taste und Enter)
  var tasten = TermFeld.tastatur(document.getElementById('tasten'), { ansicht: ansicht, beiPruefen: function () { if (aktiv) aktiv.pruefe(); } });
  function setzeAnsicht(a, merken) {
    ansicht = a;
    document.documentElement.setAttribute('data-ansicht', a);
    document.documentElement.setAttribute('data-tf-ansicht', a);
    document.getElementById('ansicht-ipad').setAttribute('aria-pressed', String(a === 'ipad'));
    document.getElementById('ansicht-handy').setAttribute('aria-pressed', String(a === 'handy'));
    tasten.ansicht(a);
    if (merken) { try { localStorage.setItem('termfeld-ansicht', a); } catch (e) {} }
  }
  document.querySelector('.schalter').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-ansicht]');
    if (b) { setzeAnsicht(b.getAttribute('data-ansicht'), true); if (aktiv && aktiv.feld) aktiv.feld.fokus(); }
  });
  function ohneTasten(ja) { document.body.classList.toggle('ohne-tasten', !!ja); }

  /* ================= Startseite ================= */
  function zeigeStart() {
    aktiv = null; ohneTasten(true);
    var zuletzt = stand.zuletzt.map(function (nr) { return K.NACH_NR[nr]; }).filter(Boolean);
    seite.innerHTML = '<div class="breit">' +
      '<h1>Womit kommst du gerade nicht weiter?</h1>' +
      '<div class="suche"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>' +
        '<input type="search" id="suchfeld" placeholder="Thema eingeben, zum Beispiel Brüche kürzen oder Prozent" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Thema suchen"></div>' +
      '<div id="treffer" aria-live="polite"></div>' +
      (zuletzt.length ? '<section class="bereich" id="zuletzt"><h3>Zuletzt geöffnet</h3><ul class="liste">' + zuletzt.map(function (t) { return themaZeile(t, true); }).join('') + '</ul></section>' : '') +
      '<h2>Oder suche dein Thema nach Jahrgang</h2>' +
      '<div class="jgs" role="group" aria-label="Jahrgang">' + K.JAHRGAENGE.map(function (j) {
        return '<button type="button" data-jg="' + j.id + '"' + (j.folgt ? ' disabled' : '') + ' aria-pressed="' + (j.id === stand.jg) + '"><b>' + esc(j.name) + '</b><small>' + esc(j.text) + '</small></button>';
      }).join('') + '</div><div id="jgliste"></div></div>';
    zeigeJahrgang();
    var feld = $('#suchfeld');
    feld.addEventListener('input', function () {
      var q = feld.value.trim(), box = $('#treffer'), z = $('#zuletzt');
      if (z) z.hidden = q.length >= 2;
      if (q.length < 2) { box.innerHTML = ''; return; }
      var t = K.suche(q);
      box.innerHTML = t.length ? '<ul class="liste">' + t.map(function (x) { return themaZeile(x, true); }).join('') + '</ul>'
        : '<p class="leer">Dazu finde ich kein Thema. Probiere ein anderes Wort oder suche unten nach Jahrgang.</p>';
    });
    $('.jgs').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-jg]');
      if (!b || b.disabled) return;
      stand.jg = b.getAttribute('data-jg'); sichere();
      var alle = seite.querySelectorAll('.jgs button');
      for (var i = 0; i < alle.length; i++) alle[i].setAttribute('aria-pressed', String(alle[i] === b));
      zeigeJahrgang();
    });
  }
  function zeigeJahrgang() {
    var html = '';
    K.BEREICHE.filter(function (b) { return b.jg === stand.jg; }).forEach(function (b) {
      var themen = K.THEMEN.filter(function (t) { return t.bereich === b.id; });
      html += '<section class="bereich"><h3>' + esc(b.name) + '</h3><ul class="liste">' + themen.map(function (t) { return themaZeile(t, false); }).join('') + '</ul></section>';
    });
    $('#jgliste').innerHTML = html;
  }

  /* ================= Themenseite ================= */
  var wunschStufe = {};
  function zeigeThema(nr) {
    aktiv = null; ohneTasten(true);
    var t = K.NACH_NR[nr], th = A.THEMEN[nr], b = bereich(t.bereich);
    stand.zuletzt = [nr].concat(stand.zuletzt.filter(function (x) { return x !== nr; })).slice(0, 3); sichere();
    var vor = t.vor.map(function (v) { return K.NACH_NR[v]; }).filter(Boolean), pruefbar = vor.filter(function (v) { return gebaut(v.nr); });
    var h = '<div class="breit"><a class="zurueck" href="#start">' + ZURUECK + 'Übersicht</a>' +
      '<div><p class="klein">' + esc(jahrgang(t.jg).name + ' · ' + b.name) + '</p><h1>' + esc(t.titel) + '</h1>' + (t.e ? '<p class="klein ekurs-hinweis">Dieses Thema gehört zum E-Kurs.</p>' : '') + '</div>';
    if (th) {
      h += '<section class="karte"><h2>Darum geht es</h2><p style="margin:0">' + satz(th.kurz) + '</p>' +
        (window.Erklaer ? Erklaer.html(nr) : '') +
        '<div class="beispiel"><h3>Beispiel</h3><p>' + satz(th.beispiel.aufgabe) + '</p><p>' + satz(th.beispiel.loesung) + '</p></div>' +
        (th.ekurs ? '<details class="lk"><summary>Nur im E-Kurs</summary><div>' + satz(th.ekurs) + '</div></details>' : '') + '</section>';
    } else {
      h += '<section class="karte"><h2>Übungen folgen</h2><p style="margin:0">Zu diesem Thema gibt es noch keine Übungen. Die Voraussetzungen unten kannst du schon ansehen.</p></section>';
    }
    h += '<section class="karte"><h2>Das solltest du dafür können</h2>';
    if (vor.length) {
      h += '<ul class="liste">' + vor.map(function (v) { return themaZeile(v, false); }).join('') + '</ul>';
      if (th && pruefbar.length) h += '<div class="reihe"><a class="knopf voll" href="#check-' + anker(nr) + '">Voraussetzungen prüfen</a><p class="klein">Kurzcheck mit ' + pruefbar.length * 2 + ' Aufgaben. Danach siehst du, was du zuerst üben solltest.</p></div>';
    } else h += '<p class="leer">Für dieses Thema brauchst du keine besonderen Vorkenntnisse.</p>';
    h += '</section>';
    if (th) {
      var s = stand.themen[nr] || { geschafft: [false, false, false], beste: [0, 0, 0] }, empf = s.geschafft.indexOf(false);
      h += '<section class="karte"><h2>Üben</h2><p class="klein">Jede Stufe hat Runden mit ' + RUNDE + ' Aufgaben. Ab ' + SCHWELLE + ' sofort richtigen Aufgaben empfehlen wir die nächste Stufe. Du kannst die Stufe jederzeit selbst wählen.</p><ol class="stufen">' +
        A.STUFEN.map(function (x, i) {
          return '<li class="stufe"><span class="t"><b>' + (s.geschafft[i] ? '✓ ' : '') + 'Stufe ' + (i + 1) + ': ' + esc(x.name) + '</b><small>' + esc(x.text) + (s.beste[i] ? ' Beste Runde: ' + s.beste[i] + ' von ' + RUNDE + ' sofort richtig.' : '') + '</small></span>' +
            '<a class="knopf' + (i === empf || (empf < 0 && i === 2) ? ' voll' : '') + '" href="#ueben-' + anker(nr) + '" data-stufe="' + i + '" data-nr="' + nr + '">' + (s.geschafft[i] ? 'Wiederholen' : 'Üben') + '</a></li>';
        }).join('') + '</ol></section>';
    }
    if (t.apps && t.apps.length) h += '<section class="karte"><h2>Noch mehr üben</h2><p class="klein">Diese Apps aus dem Unterricht passen zum Thema. Sie öffnen sich in einem neuen Tab.</p><ul class="liste">' +
      t.apps.map(function (x) { return '<li><a class="thema" href="' + esc(x.url) + '" target="_blank" rel="noopener"><span class="t"><b>' + esc(x.name) + '</b><small>Unterrichts-App Klasse 6</small></span>' + PFEIL + '</a></li>'; }).join('') + '</ul></section>';
    seite.innerHTML = h + '</div>';
    if (window.Erklaer) Erklaer.starte(seite);
  }
  seite.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-stufe]') : null;
    if (a) wunschStufe[a.getAttribute('data-nr')] = +a.getAttribute('data-stufe');
  });

  /* ================= Eine Aufgabe stellen =================
     Eine Aufgabe besteht aus Schritten. In Stufe 1 sind es mehrere, sonst nur das Ziel.
     o = { modus: 'ueben' | 'check', beiFertig(urteil) -> Zusatztext, weiterText(), beiWeiter() }
     urteil: 'gut' (sofort richtig), 'ok' (nach Verbessern richtig), 'hilfe' (mit Lösung) */
  var ZEICHEN = { richtig: '✓', form: '!', falsch: '✗', hinweis: 'i' };
  var KREUZ = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
  function wegHtml(a) {
    return a.weg.map(function (z) { return typeof z === 'string' ? '<div class="rechnung">' + m(z) + '</div>' : '<p>' + satz(z.text) + '</p>'; }).join('');
  }
  function loesungTex(s) {
    var l = Array.isArray(s.loesung) ? s.loesung[0] : s.loesung;
    return (s.praefix || '') + l + (s.einheit ? '\\,\\text{' + s.einheit.replace('%', '\\%') + '}' : '');
  }
  function optionInhalt(x) { return x.svg || (x.tex ? m(x.tex) : '<span>' + satz(x.html) + '</span>'); }
  function stelle(platz, a, o) {
    var n = a.schritte.length, mehr = n > 1, idx = 0, fehler = 0, hilfe = false, fertig = false, check = o.modus === 'check';
    var feld = null, gewaehlt = -1, versuche = 0, tippNr = 0, gezeigt = [], meldung = null, wegOffen = false, zusatz = '';

    function schrittHtml(s, i) {
      var zustand = fertig || i < idx ? 'fertig' : i === idx ? 'aktiv' : 'todo', h = '';
      if (mehr) h += '<section class="schritt ' + zustand + '"><div class="skopf"><span class="sn">' + (zustand === 'fertig' ? '✓' : i + 1) + '</span><h3>' + esc(s.titel) + '</h3></div><div class="sinhalt">';
      if (zustand === 'fertig') {
        if (mehr || fertig) h += '<div class="ergebniszeile' + (gezeigt[i] ? ' gezeigt' : '') + '">' + (s.typ === 'term' ? m(loesungTex(s)) : optionInhalt(s.optionen[s.richtig])) + '</div>';
      } else if (zustand === 'aktiv') {
        if (mehr && s.frage) h += '<p class="frage">' + satz(s.frage) + '</p>';
        if (s.typ === 'term') {
          h += '<div class="eingabe">' + (s.praefix ? '<span class="praefix">' + m(s.praefix) + '</span>' : '') + '<div class="feldplatz" id="feldplatz"></div>' +
            (s.einheit ? '<span class="einheit">' + esc(s.einheit) + '</span>' : '') + '<button type="button" class="leeren" id="leeren" aria-label="Eingabe löschen">' + KREUZ + '</button></div>';
        } else {
          var bilder = s.optionen.some(function (x) { return x.svg; }), kurz = !bilder && s.optionen.every(function (x) { return (x.tex || x.html || '').length <= 14; });
          h += '<div class="optionen' + (bilder ? ' bilder' : kurz ? ' kurz' : '') + '" role="group" aria-label="Antworten">' + s.optionen.map(function (x, k) {
            return '<button type="button" class="option' + (x.weg ? ' falsch' : '') + '" data-i="' + k + '" aria-pressed="false"' + (x.weg ? ' disabled' : '') + (x.svg ? ' aria-label="Graph ' + (k + 1) + '"' : '') + '>' + optionInhalt(x) + '</button>';
          }).join('') + '</div><div class="reihe"><button type="button" class="knopf voll" id="pruefen" disabled>Prüfen</button></div>';
        }
        h += '<div class="meldung" id="meldung" role="status" aria-live="polite" hidden></div>';
        var tipps = i >= n - (a.ziele || 1) ? a.tipps : [];
        h += '<div class="reihe" id="hilfen">' + (!check && tipps.length ? '<button type="button" class="knopf" id="tipp-knopf">Tipp</button>' : '') +
          '<button type="button" class="knopf" id="loesung-knopf" hidden>' + (mehr && i < n - 1 ? 'Diesen Schritt zeigen' : 'Lösung zeigen') + '</button></div><div class="kasten" id="tipps" hidden><h3>Tipp</h3></div>';
      }
      if (mehr) h += '</div></section>';
      return h;
    }
    function zeichne() {
      var h = '<section class="karte aufgabe' + (a.bild ? ' mit-bild' : '') + '">';
      h += '<p class="auftrag">' + satz(a.text) + '</p>';
      if (a.gegeben) h += '<div class="gegeben">' + m(a.gegeben) + '</div>';
      if (a.bild) h += '<div class="bild">' + a.bild + '</div>';
      if (a.plan) h += '<div class="kasten plan"><h3>So gehst du vor</h3><ol>' + a.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol></div>';
      h += '<div class="schritte">' + a.schritte.map(schrittHtml).join('') + '</div>';
      if (fertig) {
        var art = hilfe ? 'hinweis' : 'richtig', text = hilfe ? (check ? 'Das stimmt nicht.' : 'Mit Lösung gelöst.') : fehler ? 'Richtig, nach Verbessern.' : 'Richtig!';
        if (check && hilfe) art = 'falsch';
        h += '<div class="meldung" data-status="' + art + '" role="status"><span class="zeichen" aria-hidden="true">' + ZEICHEN[art] + '</span><span>' + text + (zusatz ? '<small>' + zusatz + '</small>' : '') + '</span></div>' +
          '<div class="reihe"><button type="button" class="knopf" id="weg-knopf"' + (wegOffen ? ' hidden' : '') + '>Lösungsweg ansehen</button><button type="button" class="knopf voll" id="weiter-knopf">' + o.weiterText() + '</button></div>' +
          '<div class="kasten" id="loesung"' + (wegOffen ? '' : ' hidden') + '><h3>So kommst du darauf</h3>' + wegHtml(a) + '</div>';
      }
      platz.innerHTML = h + '</section>';
      verdrahte();
    }
    var q = function (sel) { return platz.querySelector(sel); };
    function melde(art, text, klein) {
      var box = q('#meldung');
      if (!box) return;
      box.setAttribute('data-status', art);
      box.innerHTML = '<span class="zeichen" aria-hidden="true">' + ZEICHEN[art] + '</span><span>' + text + (klein ? '<small>' + klein + '</small>' : '') + '</span>';
      box.hidden = false;
    }
    function weiterSchritt() {
      versuche = 0; tippNr = 0; gewaehlt = -1; feld = null;
      if (idx >= n - 1) {
        fertig = true; idx = n;
        zusatz = o.beiFertig(hilfe ? 'hilfe' : fehler ? 'ok' : 'gut') || '';
        if (hilfe) wegOffen = true;
        ohneTasten(true);
      } else idx++;
      zeichne();
    }
    function zeigeSchritt() { hilfe = true; gezeigt[idx] = true; weiterSchritt(); }
    function pruefe() {
      if (fertig) { o.beiWeiter(); return; }
      var s = a.schritte[idx];
      if (s.typ === 'auswahl') { if (gewaehlt >= 0) pruefeWahl(s); return; }
      var r;
      try { r = TermCheck.pruefe(feld.wert(), s); } catch (e) { r = { status: 'unlesbar', meldung: 'Der Term konnte nicht geprüft werden.' }; }
      if (r.status === 'richtig') weiterSchritt();
      else if (r.status === 'falsch' && s.andere && s.andere.some(function (l) { try { return TermCheck.pruefe(feld.wert(), { art: s.art, loesung: l, variable: s.variable }).status === 'richtig'; } catch (e) { return false; } })) {
        melde('hinweis', s.andereText); feld.fokus();                // andere richtige Lösung zu früh: kein Fehler
      } else if (r.status === 'falsch') {
        fehler++; versuche++;
        if (check) { zeigeSchritt(); return; }
        melde('falsch', r.meldung, versuche > 1 ? versuche + '. Versuch' : '');
        q('#loesung-knopf').hidden = false; feld.fokus();
      } else { melde(r.status === 'form' ? 'form' : 'hinweis', r.meldung); feld.fokus(); }
    }
    function pruefeWahl(s) {
      if (gewaehlt === s.richtig) { weiterSchritt(); return; }
      s.optionen[gewaehlt].weg = true; fehler++; versuche++;
      var uebrig = s.optionen.filter(function (x) { return !x.weg; }).length;
      if (check || uebrig <= 1) { zeigeSchritt(); return; }
      var os = platz.querySelectorAll('.option');
      os[gewaehlt].classList.add('falsch'); os[gewaehlt].disabled = true; os[gewaehlt].setAttribute('aria-pressed', 'false');
      gewaehlt = -1; q('#pruefen').disabled = true;
      melde('falsch', 'Das stimmt nicht. Versuch es noch einmal.');
      q('#loesung-knopf').hidden = false;
    }
    function verdrahte() {
      if (fertig) {
        q('#weg-knopf').addEventListener('click', function () { wegOffen = true; q('#loesung').hidden = false; q('#weg-knopf').hidden = true; });
        q('#weiter-knopf').addEventListener('click', function () { o.beiWeiter(); });
        var w = q('#weiter-knopf'); if (w.scrollIntoView) { try { w.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
        return;
      }
      var s = a.schritte[idx];
      if (s.typ === 'term') {
        ohneTasten(false);
        feld = TermFeld.feld(q('#feldplatz'), { beiEnter: pruefe, ariaLabel: mehr ? s.titel : 'Deine Lösung', beiAenderung: function () { var box = q('#meldung'); if (box && !box.hidden) box.hidden = true; } });
        tasten.verbinde(feld);
        tasten.setze({ bausteine: s.bausteine, variable: s.variable });
        q('#leeren').addEventListener('click', function () { feld.leeren(); });
        var f = feld;
        setTimeout(function () {
          if (feld !== f) return;
          f.fokus();
          var zeile = q('.eingabe');                 // Eingabefeld sichtbar halten
          if (zeile && zeile.scrollIntoView) { try { zeile.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
        }, 40);
      } else {
        ohneTasten(true);
        q('.optionen').addEventListener('click', function (e) {
          var b = e.target.closest('.option');
          if (!b || b.disabled) return;
          var os = platz.querySelectorAll('.option');
          for (var k = 0; k < os.length; k++) os[k].setAttribute('aria-pressed', String(os[k] === b));
          gewaehlt = +b.getAttribute('data-i'); q('#pruefen').disabled = false;
        });
        q('#pruefen').addEventListener('click', pruefe);
        var akt = q('.schritt.aktiv');
        if (akt && idx > 0 && akt.scrollIntoView) { try { akt.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
      }
      var tk = q('#tipp-knopf');
      if (tk) tk.addEventListener('click', function () {
        if (tippNr >= a.tipps.length) return;
        var box = q('#tipps'), p = document.createElement('p');
        p.innerHTML = satz(a.tipps[tippNr++]); box.appendChild(p); box.hidden = false;
        if (tippNr >= a.tipps.length) tk.hidden = true; else tk.textContent = 'Noch ein Tipp';
        if (feld) feld.fokus();
      });
      q('#loesung-knopf').addEventListener('click', zeigeSchritt);
    }
    aktiv = { pruefe: pruefe, aufgabe: a, schritt: function () { return fertig ? null : a.schritte[idx]; }, istFertig: function () { return fertig; } };
    Object.defineProperty(aktiv, 'feld', { get: function () { return feld; } });
    zeichne();
    return aktiv;
  }

  /* ================= Üben: Runden mit fünf Aufgaben ================= */
  function artenFolge(th, anzahl) {
    var folge = [], vorher = null;
    while (folge.length < anzahl) {
      var runde = A.H.mische(th.arten);
      if (runde.length > 1 && runde[0] === vorher) runde.push(runde.shift());
      for (var i = 0; i < runde.length && folge.length < anzahl; i++) { folge.push(runde[i]); vorher = runde[i]; }
    }
    return folge;
  }
  function zeigeUeben(nr) {
    var t = K.NACH_NR[nr], th = A.THEMEN[nr];
    if (!th) { zeigeThema(nr); return; }
    var s = st(nr), stufe = wunschStufe[nr], folge, erg, i;
    if (stufe === undefined) { stufe = s.geschafft.indexOf(false); if (stufe < 0) stufe = 2; }
    delete wunschStufe[nr];
    seite.innerHTML = '<div class="breit" style="gap:10px"><div class="aufkopf"><a class="zurueck" href="#thema-' + anker(nr) + '">' + ZURUECK + 'Thema</a><span class="titel">' + esc(t.titel) + '</span></div>' +
      '<div class="reiter" id="reiter" role="group" aria-label="Stufen"></div><div class="lauf" id="lauf"></div><div id="platz"></div></div>';
    function kopf() {
      $('#reiter').innerHTML = A.STUFEN.map(function (x, k) {
        return '<button type="button" data-i="' + k + '"' + (k === stufe ? ' aria-current="true"' : '') + (s.geschafft[k] ? ' class="fertig"' : '') + '><span class="n">' + (s.geschafft[k] ? '✓' : k + 1) + '</span><span class="name">' + esc(x.name) + '</span></button>';
      }).join('');
      var h = '<span>' + (i < RUNDE ? 'Aufgabe ' + (i + 1) + ' von ' + RUNDE : 'Auswertung') + '</span><span class="pillen" aria-hidden="true">';
      for (var k = 0; k < RUNDE; k++) h += '<i class="' + (erg[k] || (k === i ? 'jetzt' : '')) + '"></i>';
      $('#lauf').innerHTML = h + '</span>';
    }
    function neueRunde() { folge = artenFolge(th, RUNDE); erg = []; i = 0; aufgabe(); }
    function aufgabe() {
      kopf();
      stelle($('#platz'), folge[i](stufe + 1), {
        modus: 'ueben',
        beiFertig: function (urteil) { erg[i] = urteil; kopf(); return ''; },
        weiterText: function () { return i + 1 >= RUNDE ? 'Zur Auswertung' : 'Nächste Aufgabe'; },
        beiWeiter: function () { i++; if (i >= RUNDE) auswertung(); else aufgabe(); seite.scrollTop = 0; }
      });
    }
    function auswertung() {
      aktiv = null; ohneTasten(true);
      var z = { gut: 0, ok: 0, hilfe: 0 };
      erg.forEach(function (u) { z[u]++; });
      var stark = z.gut >= SCHWELLE, rat;
      s.beste[stufe] = Math.max(s.beste[stufe], z.gut);
      if (stark) s.geschafft[stufe] = true;
      sichere(); kopf();
      if (stufe < 2) rat = stark ? 'Stark! Du kannst mit Stufe ' + (stufe + 2) + ' weitermachen.' : 'Übe Stufe ' + (stufe + 1) + ' noch einmal. Ab ' + SCHWELLE + ' sofort richtigen Aufgaben empfehlen wir die nächste Stufe. Du kannst aber auch jetzt schon wechseln.';
      else rat = stark ? 'Stark! Du löst diese Aufgaben sicher allein.' : 'Übe Stufe 3 noch einmal oder geh zurück zu Stufe 2 mit Plan.';
      var h = '<section class="karte auswertung"><h2>Stufe ' + (stufe + 1) + ': ' + esc(A.STUFEN[stufe].name) + '</h2><p style="margin:0">' + rat + '</p>' +
        '<div class="zahlen"><div class="gut"><b>' + z.gut + '</b><span>sofort richtig</span></div><div class="ok"><b>' + z.ok + '</b><span>nach Verbessern richtig</span></div><div class="hilfe"><b>' + z.hilfe + '</b><span>mit Lösung</span></div></div><div class="reihe">';
      if (stufe < 2) h += '<button type="button" class="knopf' + (stark ? ' voll' : '') + '" id="naechste-stufe">Weiter mit Stufe ' + (stufe + 2) + '</button>';
      h += '<button type="button" class="knopf' + (stark ? '' : ' voll') + '" id="nochmal">Stufe ' + (stufe + 1) + ' nochmal üben</button>';
      h += '<a class="knopf' + (stark && stufe === 2 ? ' voll' : '') + '" href="#thema-' + anker(nr) + '">Zurück zum Thema</a></div></section>';
      $('#platz').innerHTML = h;
      var ns = $('#naechste-stufe');
      if (ns) ns.addEventListener('click', function () { stufe++; neueRunde(); seite.scrollTop = 0; });
      $('#nochmal').addEventListener('click', function () { neueRunde(); seite.scrollTop = 0; });
    }
    $('#reiter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (b) { stufe = +b.getAttribute('data-i'); neueRunde(); }
    });
    neueRunde();
  }

  /* ================= Kurzcheck der Voraussetzungen ================= */
  function zeigeCheck(nr) {
    var t = K.NACH_NR[nr], vor = t.vor.filter(gebaut);
    if (!A.THEMEN[nr] || !vor.length) { zeigeThema(nr); return; }
    var schlange = [], erg = {}, i = 0;
    vor.forEach(function (v) { erg[v] = []; artenFolge(A.THEMEN[v], 2).forEach(function (art) { schlange.push({ nr: v, aufgabe: art(3) }); }); });
    seite.innerHTML = '<div class="breit" style="gap:10px"><div class="aufkopf"><a class="zurueck" href="#thema-' + anker(nr) + '">' + ZURUECK + 'Thema</a><span class="titel">Kurzcheck für „' + esc(t.titel) + '“</span></div>' +
      '<p class="klein" id="wo"></p><div id="platz"></div></div>';
    function naechste() {
      if (i >= schlange.length) { auswertung(); return; }
      var e = schlange[i];
      $('#wo').textContent = 'Aufgabe ' + (i + 1) + ' von ' + schlange.length + ' · Voraussetzung: ' + K.NACH_NR[e.nr].titel;
      stelle($('#platz'), e.aufgabe, {
        modus: 'check',
        beiFertig: function (urteil) { erg[e.nr].push(urteil !== 'hilfe'); return ''; },
        weiterText: function () { return i + 1 >= schlange.length ? 'Zur Auswertung' : 'Weiter'; },
        beiWeiter: function () { i++; naechste(); seite.scrollTop = 0; }
      });
    }
    function auswertung() {
      aktiv = null; ohneTasten(true);
      var alles = true, zeilen = vor.map(function (v) {
        var richtig = erg[v].filter(Boolean).length, urteil = richtig === 2 ? 'sicher' : richtig === 1 ? 'unsicher' : 'luecke';
        st(v).check = urteil;
        if (urteil !== 'sicher') alles = false;
        return '<li><b>' + esc(K.NACH_NR[v].titel) + '</b>' + chip(v) + '<span class="klein">' + richtig + ' von 2 richtig</span>' +
          (status(v) === 'sicher' ? '' : '<a class="knopf" href="#thema-' + anker(v) + '">Jetzt üben</a>') + '</li>';
      });
      sichere();
      seite.innerHTML = '<div class="breit"><a class="zurueck" href="#thema-' + anker(nr) + '">' + ZURUECK + 'Thema</a><h1>Dein Ergebnis</h1>' +
        '<p style="margin:0">' + (alles ? 'Du bringst alle Voraussetzungen mit. Du kannst direkt mit dem Thema starten.' : 'Übe zuerst die markierten Themen. Danach fällt dir „' + esc(t.titel) + '“ leichter.') + '</p>' +
        '<ul class="ergebnis">' + zeilen.join('') + '</ul>' +
        '<div class="reihe"><a class="knopf' + (alles ? ' voll' : '') + '" href="#ueben-' + anker(nr) + '">' + esc(t.titel) + ' üben</a></div></div>';
    }
    naechste();
  }

  /* ================= Wegweiser ================= */
  /* Direktlinks, zum Beispiel aus Checklisten: #thema-6-3, #ueben-6-3, #ueben-6-3-stufe-2, #check-6-3 */
  function weiche() {
    var h = (location.hash || '').replace(/^#/, ''), tr = /^(thema|ueben|check)-(.+?)(?:-stufe-([123]))?$/.exec(h), t = tr ? themaVonAnker(tr[2]) : null;
    if (t && tr[1] === 'ueben' && tr[3]) wunschStufe[t.nr] = tr[3] - 1;
    seite.scrollTop = 0;
    if (!t) { zeigeStart(); return; }
    if (tr[1] === 'thema') zeigeThema(t.nr);
    else if (tr[1] === 'ueben') zeigeUeben(t.nr);
    else zeigeCheck(t.nr);
  }
  window.addEventListener('hashchange', weiche);
  /* Enter außerhalb des Eingabefelds: nach einer gelösten Aufgabe weiter zur nächsten */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !aktiv || !aktiv.istFertig()) return;
    var ziel = e.target && e.target.closest ? e.target.closest('button, a, input, summary') : null;
    if (ziel) return;
    e.preventDefault(); aktiv.pruefe();
  });
  setzeAnsicht(ansicht, false);
  weiche();
  window.__app = { stand: stand, aktiv: function () { return aktiv; }, st: st };
})();
