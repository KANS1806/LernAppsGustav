/* Muss VOR mathlive.min.js geladen werden.
   Läuft die App in einem eingebetteten Rahmen (z. B. in der Claude-Ansicht), sucht MathLive seine eigene
   Bildschirmtastatur sonst im äußeren Fenster. Die brauchen wir nicht: Das Tastenfeld kommt aus termfeld.js. */
(function () {
  try { if (window === window.top) return; } catch (e) {}
  var nichts = function () {};
  var platzhalter = {
    visible: false, isShifted: false, container: null, layouts: [], normalizedLayouts: [],
    boundingRect: { x: 0, y: 0, width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 },
    addEventListener: nichts, removeEventListener: nichts, dispatchEvent: function () { return true; },
    connect: nichts, disconnect: nichts, update: nichts, show: nichts, hide: nichts,
    updateToolbar: nichts, getKeycap: nichts, setKeycap: nichts, executeCommand: function () { return false; }
  };
  try { Object.defineProperty(window, 'mathVirtualKeyboard', { value: platzhalter, configurable: true, writable: true }); } catch (e) {}
})();
