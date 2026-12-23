// Laptop keys on top of the MAG remote keys
var remoteKeys = document.onkeydown;
document.onkeydown = function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  var k = e.keyCode;
  function press(code) { e.preventDefault(); remoteKeys({ keyCode: code, shiftKey: e.shiftKey, preventDefault: function () {} }); }
  if (k === 32) return press(13); // Space = OK
  if (k === 70 && mode !== 'main') return press(114); // F = favorite
  if (k === 77) { v.muted = !v.muted; return; } // M = mute
  if (mode === 'full' && (k === 37 || k === 39)) return press(k === 37 ? 40 : 38);
  if (k >= 96 && k <= 105) return press(k - 48); // number pad
  remoteKeys(e);
};
el('help').textContent = 'Arrows move, Enter opens, Esc goes back. F saves a favorite, M mutes.';
