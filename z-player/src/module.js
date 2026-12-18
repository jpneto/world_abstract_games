// Module registry. Each engine file registers itself with
//   ZRFModule('name', function (ZRF) { ... });
// which runs it at once on the page, and keeps the function so its source can
// be put into the computer player's Web Worker (built from a Blob, because
// Chrome blocks new Worker('src/...') on pages opened from disk).
(function () {
  'use strict';
  const list = [];
  window.ZRF = window.ZRF || {};
  window.ZRFModule = function (name, fn) {
    list.push({ name, fn });
    fn(window.ZRF);
  };
  // Source text that runs the named modules inside a worker (as self.ZRF).
  window.ZRFModule.source = function (names) {
    return list.filter((m) => names.includes(m.name))
      .map((m) => '/* ' + m.name + ' */ (' + m.fn.toString() + ')(self.ZRF);')
      .join('\n');
  };
})();
