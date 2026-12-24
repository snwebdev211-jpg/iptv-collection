var css = document.createElement('style');
css.textContent = '#home{left:0;top:0;width:1280px;height:720px;pointer-events:none}#home div{pointer-events:auto}' +
  '#home .g{left:440px;width:400px;height:48px;line-height:48px;padding:0 20px;background:#0d1a2b;border-left:6px solid #0d1a2b;text-transform:uppercase;white-space:nowrap;overflow:hidden;cursor:pointer}' +
  '#home .g.on{background:#0b4168;border-color:#2f8cff;font-weight:bold}' +
  '#home .tile{top:448px;width:340px;height:200px;background:#0d1a2b;text-align:center;padding-top:30px;font-size:30px;cursor:pointer;color:#7f93ab}' +
  '#home .tile.on{top:428px;height:230px;padding-top:44px;background:#0b4168;color:#fff;border-bottom:8px solid #2f8cff}' +
  '.tile svg{display:block;margin:0 auto 14px;width:96px;height:96px;fill:none;stroke:#2f8cff;stroke-width:1.4}.tile.on svg{stroke:#fff}' +
  '#home .wx{left:960px;top:130px;width:276px;line-height:34px;white-space:pre-line;color:#9fb4cc}' +
  '#s #clock{font-size:24px}';
document.head.appendChild(css);
var home = document.createElement('div');
home.id = 'home'; el('s').appendChild(home);
var icons = {
  'Tamil': '<svg viewBox="0 0 24 24"><text x="12" y="19" text-anchor="middle" font-size="22" style="fill:currentColor;stroke:none">த</text></svg>',
  'Live TV': '<svg viewBox="0 0 24 24"><path d="M3 7h18v13H3zM8 3l4 4 4-4M10 10.500l5 3-5 3z"/></svg>',
  'Countries': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/></svg>',
  'Favorites': '<svg viewBox="0 0 24 24"><path d="M12 3l2.800 5.800 6.200.900-4.500 4.400 1.100 6.200-5.600-3-5.600 3 1.100-6.200L3 9.700l6.200-.9z"/></svg>'
};
var sky = 'Loading weather…';
function longDate() {
  var d = new Date();
  el('clock').textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + '   ' + d.toTimeString().slice(0, 5);
}
var plainDraw = draw;
draw = function () {
  plainDraw();
  home.style.display = screen === 'home' ? 'block' : 'none';
  if (screen !== 'home') return;
  el('cards').innerHTML = ''; el('sub').textContent = ''; home.innerHTML = ''; longDate();
  var items = secs[sec].items, n = items.length;
  for (var i = 0; i < Math.min(5, n); i++) (function (k, i) {
    add(home, 'div', 'g' + (k === grp ? ' on' : ''), items[k].name, function () { grp = k; enter(); }).style.top = (130 + i * 54) + 'px';
  })(n < 5 ? i : wrap(grp + i - 2, n), i);
  [-1, 0, 1].forEach(function (o) {
    var i = wrap(sec + o, 4);
    var tile = add(home, 'div', 'tile' + (o ? '' : ' on'), '', function () { if (o) { sec = i; grp = 0; draw(); } else enter(); });
    tile.style.left = (470 + o * 390) + 'px';
    tile.innerHTML = icons[secs[i].name] + secs[i].name;
  });
  add(home, 'div', 'wx', sky);
};
var plainOk = ok;
ok = function () { if (screen === 'home') enter(); else plainOk(); };
var plainKeys = document.onkeydown;
document.onkeydown = function (e) {
  var k = e.keyCode;
  if (screen !== 'home' || k < 37 || k > 40) return plainKeys(e);
  e.preventDefault();
  if (k === 37 || k === 39) { sec = wrap(sec + (k === 37 ? -1 : 1), 4); grp = 0; }
  else grp = wrap(grp + (k === 38 ? -1 : 1), secs[sec].items.length);
  draw();
};
get('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&wind_speed_unit=ms&current=temperature_2m,apparent_temperature,wind_speed_10m,relative_humidity_2m', function (x) {
  var c = JSON.parse(x).current;
  sky = 'Toronto\n' + Math.round(c.temperature_2m) + '°C\nFeels like ' + Math.round(c.apparent_temperature) + '°C\nWind ' + Math.round(c.wind_speed_10m) + ' m/s\nHumidity ' + c.relative_humidity_2m + '%\nOpen-Meteo';
  if (screen === 'home') draw();
}, function () { sky = 'Weather unavailable'; });
setInterval(function () { if (screen === 'home') longDate(); }, 1000);
sec = 1; draw();
