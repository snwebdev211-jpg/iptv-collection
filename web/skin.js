function art(name) {
  var bg = { 'Countries': '#11808f', 'Tamil': '#8e1f3c', 'Live TV': '#c67a1c', 'Favorites': '#b3302b' }[name];
  var draw = {
    'Countries': '<g fill="none" stroke="#fff" stroke-width="4"><circle cx="178" cy="80" r="56"/><ellipse cx="178" cy="80" rx="26" ry="56"/><path d="M122 80h112M132 50h92M132 110h92"/></g>',
    'Tamil': '<text x="178" y="102" text-anchor="middle" font-size="64" fill="#ffd36b">தமிழ்</text>',
    'Live TV': '<rect x="70" y="30" width="160" height="96" rx="6" fill="#16202c"/><rect x="80" y="40" width="140" height="76" fill="#5fb6e8"/><path d="M80 116l45-45 35 30 25-20 35 35z" fill="#2f7d4f"/><path d="M130 126h40l8 14h-56z" fill="#16202c"/><g transform="rotate(-18 275 90)"><rect x="255" y="35" width="40" height="112" rx="14" fill="#222"/><circle cx="275" cy="55" r="7" fill="#e0453a"/><path d="M265 78h20M265 94h20M265 110h20" stroke="#bbb" stroke-width="6"/></g>',
    'Favorites': '<path d="M178 22l18 38 42 5-31 29 8 42-37-21-37 21 8-42-31-29 42-5z" fill="#ffd36b"/>'
  }[name];
  return '<svg class="art" viewBox="0 0 356 160" style="background:' + bg + '">' + draw + '</svg>';
}
function chevron(d) { return '<svg viewBox="0 0 34 30"><path d="' + d + '"/></svg>'; }
drawMain = function () {
  var c = el('cats'), box = el('tiles'), items = tiles[t].items, n = items.length, i;
  c.innerHTML = ''; box.innerHTML = '';
  add(c, 'arw', '', function () { move(-1); }).innerHTML = chevron('M5 22L17 9l12 13');
  for (i = 0; i < Math.min(6, n); i++) (function (k) {
    add(c, 'r' + (k === sel[t] ? ' on' : ''), items[k].name, function () { sel[t] = k; enter(); });
  })(n < 6 ? i : wrap(sel[t] + i - 2, n));
  add(c, 'arw', '', function () { move(1); }).innerHTML = chevron('M5 8l12 13L29 8');
  [-1, 0, 1].forEach(function (o) {
    var tile = tiles[wrap(t + o, 4)];
    var d = add(box, 't' + (o ? '' : ' c'), '', function () { t = wrap(t + o, 4); drawMain(); });
    d.style.left = (459 + o * 395) + 'px';
    d.innerHTML = art(tile.name) + tile.name;
    if (o) {
      var a = add(d, 'side', '');
      a.style[o < 0 ? 'left' : 'right'] = '24px';
      a.innerHTML = chevron(o < 0 ? 'M24 3L9 15l15 12' : 'M10 3l15 12-15 12');
    }
  });
};
drawMain();
var logo = document.createElement('img');
logo.id = 'logo'; logo.alt = 'SN WD';
logo.onerror = function () { logo.onerror = null; logo.src = base + 'logo.svg'; };
logo.src = base + 'logo.png';
el('main').appendChild(logo);
var basePlay = play;
play = function (c) {
  basePlay(c);
  if (stb) return;
  var p = v.play();
  // Phones may block sound until tapped, so fall back to muted playback
  if (p && p.catch) p.catch(function (e) { if (e.name === 'NotAllowedError') { v.muted = true; v.play(); } });
};
