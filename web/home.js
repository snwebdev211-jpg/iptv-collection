// MAG-style skin for app.html. Looks only: channels, playlists and playback stay in app.html.
// ES5 only: older MAG browsers
var FONT = '"SNWD Text",Arial,"Noto Sans Tamil",sans-serif', NARROW = '"SNWD Narrow","Arial Narrow",Arial,"Noto Sans Tamil",sans-serif';
function grad(dir, old, stops) { return 'background-image:-webkit-linear-gradient(' + old + ',' + stops + ');background-image:linear-gradient(' + dir + ',' + stops + ');'; }
function down(stops) { return grad('to bottom', 'top', stops); }
var BLUE = 'background-color:#23508f;' + down('#3f72b5,#2a589b 48%,#1f478a 52%,#1b3c78') + 'border:1px solid #14305f;border-top-color:#6c95cb;color:#fff;';
var SILVER = 'background-color:#e2e5ea;' + down('#fbfcfd,#dfe2e7 50%,#cdd1d8') + 'border:1px solid #fff;color:#143a72;';
var css = document.createElement('style');
css.textContent =
  '@font-face{font-family:"SNWD Text";src:url(' + base + 'font-text.woff2) format("woff2")}' +
  '@font-face{font-family:"SNWD Narrow";src:url(' + base + 'font-narrow.woff2) format("woff2")}' +
  'body{background:#021a33;font-family:' + FONT + '}' +
  // Backdrop. Channel screens use four pieces so the box can show video behind the preview hole.
  '#s #bg,#s .wall{left:0;top:0;width:1280px;height:720px;background-color:#06305a;' +
    grad('to right', 'left', 'rgba(1,18,40,.75),rgba(20,96,150,.25) 14%,rgba(1,22,48,.55) 27%,rgba(24,104,160,.3) 46%,rgba(3,40,78,.2) 62%,rgba(30,112,168,.28) 74%,rgba(1,18,40,.7)') + '}' +
  '#s .shade{left:0;top:0;width:1280px;height:720px;' + down('rgba(0,14,34,.35),rgba(0,14,34,0) 40%,rgba(0,10,26,.65)') + '}' +
  '#s .piece{overflow:hidden}#s #pv{box-shadow:none}' +
  '#s #clock{display:none}' +
  '#s #when{left:672px;top:40px;width:608px;height:38px;line-height:37px;padding-left:28px;font-size:22px;font-weight:bold;color:#b9cbdc;text-transform:uppercase;white-space:nowrap}' +
  '#s #when svg{position:absolute;left:0;top:0}#s #when div{left:28px}#s #when .time{left:auto;right:44px;color:#fff}' +
  '#s #logo{left:44px;top:28px;width:60px;border-radius:8px}#s #name{left:120px;top:42px;font-size:26px}' +
  '#s #tabs{left:126px;top:42px;font:24px/34px ' + NARROW + ';text-transform:uppercase}' +
  '#s #tabs span{margin-right:28px;padding-bottom:4px;color:#9db8d1}#s #tabs span.on{color:#fff;border-bottom:3px solid #e2e5ea}' +
  // Home
  '#s #home{left:0;top:0;width:1280px;height:720px;pointer-events:none}#s #home div{pointer-events:auto}' +
  '#s #home .frame{left:0;top:0;pointer-events:none}' +
  '#s #home .g{left:460px;width:360px;height:43px;line-height:41px;padding:0 13px;font-size:24px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:4px;cursor:pointer;' + BLUE + '}' +
  '#s #home .g.on{' + SILVER + '}' +
  '#s #home .tile{top:450px;height:160px;border-radius:10px;overflow:hidden;cursor:pointer;background:#0d2c50}' +
  '.art{display:block;width:100%;height:100%}' +
  '#s #home .label{top:612px;height:46px;line-height:46px;text-align:center;font:34px/46px ' + NARROW + ';text-transform:uppercase;color:#a9bccd;cursor:pointer}#s #home .label.on{color:#fff}' +
  '#s #home .arrow{width:60px;height:60px;cursor:pointer}#s #home .arrow svg{display:block;width:100%;height:100%}' +
  '#s #home .up,#s #home .dn{left:460px;width:360px;height:28px}' +
  '#s #home .wx{left:917px;top:128px;width:292px;height:290px;padding:12px 16px;border-radius:12px;background:rgba(0,16,38,.6);font-size:22px;line-height:29px;color:#fff}' +
  '#home .wx p{margin:0;white-space:nowrap}#home .wx i{font:22px/29px ' + NARROW + ';color:#9fb4c8}#home .wx svg{display:block;width:60px;height:60px;margin-bottom:4px}#home .wx .arrowdir{display:inline-block;width:20px;height:20px;margin:0 4px 0 0;vertical-align:-3px}' +
  '#home .wx small{font:16px/24px ' + NARROW + ';color:#9fb4c8}' +
  // Group and channel lists
  '#s .r{height:54px;line-height:52px;margin-bottom:4px;padding:0 16px;border-radius:4px;font-size:23px;text-overflow:ellipsis;' + BLUE + '}' +
  '#s .r.on{border-radius:4px;' + SILVER + '}' +
  '#s .r b{width:66px;font:23px/52px ' + NARROW + ';color:#b4cbe6}#s .r.on b{color:#4a6c9c}' +
  '#s #track{left:572px;top:124px;width:6px;height:518px;border-radius:3px;background:rgba(0,16,38,.6)}#s #thumb{left:0;width:6px;border-radius:3px;background:#c9d6e4}' +
  '#s #poster{left:590px;top:124px;width:640px;height:360px;border-radius:12px;overflow:hidden}' +
  '#s #info{left:590px;top:500px;width:640px;height:142px;border-radius:12px;background:rgba(0,16,38,.6)}' +
  '#s #title{left:612px;top:516px;width:596px;height:44px;line-height:44px;font-size:32px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '#s #sub{top:568px;width:596px;line-height:30px;font-size:22px;color:#b9cbdc}' +
  // Bottom bar with remote buttons
  '#s #foot,#s #by{bottom:18px;font:20px/28px ' + NARROW + ';color:#b9cbdc}' +
  '#foot b{display:inline-block;min-width:16px;height:22px;line-height:22px;padding:0 6px;margin-right:8px;border-radius:4px;text-align:center;font-weight:normal;font-size:17px;color:#fff;background:#3b5f8c}' +
  '#foot b.green{background:#2f8a3c}#foot b.yellow{background:#e3b51c;color:#2b2200}' +
  // Channel banner over full-screen video
  '#s #osd{left:80px;top:566px;width:1120px;height:104px;border-radius:12px;border:1px solid #4c78ad;background-color:#0a2c56;background-color:rgba(6,34,70,.92);display:none}' +
  '#s.full #osd.show,#s.full #osd.show div{display:block}' +
  '#osd .num{left:0;top:0;width:130px;line-height:102px;text-align:center;font:46px/102px ' + NARROW + '}' +
  '#osd .ch{left:140px;top:14px;width:780px;height:42px;line-height:42px;font-size:32px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '#osd .grp{left:140px;top:58px;width:780px;height:30px;line-height:30px;font-size:20px;color:#b9cbdc;text-transform:capitalize}' +
  '#osd .now{right:28px;top:0;line-height:102px;font-size:34px}';
document.head.appendChild(css);

// ---------- Drawn tile pictures ----------
function tower() {
  var out = '', w = 118, y = 128, i, x;
  out += '<path d="M112 160V128H248V160H194V142a14 14 0 0 0-28 0V160z"/>';
  for (i = 0; i < 7; i++) {
    out += '<path d="M' + (180 - w / 2) + ' ' + y + 'l5 -12H' + (175 + w / 2) + 'l5 12z"/>';
    for (x = 180 - w / 2 + 8; x <= 180 + w / 2 - 7; x += 11) out += '<circle cx="' + x + '" cy="' + (y - 13) + '" r="3"/>';
    w -= 11; y -= 14;
  }
  out += '<path d="M152 32q28 -20 56 0v6h-56z"/>';
  for (x = 160; x <= 200; x += 10) out += '<path d="M' + (x - 2) + ' 26l2 -13 2 13z"/>';
  return out;
}
function star(cx, cy, r) {
  var p = [], i, a, q;
  for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; q = i % 2 ? r * 0.45 : r; p.push((cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1)); }
  return '<polygon points="' + p.join(' ') + '"';
}
function lg(id, stops, side) {
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (side ? 1 : 0) + '" y2="' + (side ? 0 : 1) + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join('') + '</linearGradient>';
}
var pictures = {
  'Tamil': '<defs>' + lg('ta', [[0, '#5b1746'], [0.45, '#d2482c'], [0.8, '#ffb347'], [1, '#ffd98a']]) + '</defs><rect width="360" height="160" fill="url(#ta)"/>' +
    '<circle cx="246" cy="86" r="40" fill="#ffe7a8" opacity=".9"/><g fill="#2b0d22">' + tower() + '<path d="M0 160v-16q60 -10 112 -2v18zM360 160v-18q-60 -10 -112 0v18z"/>' +
    '<path d="M56 146q6 -34 0 -66l4 0q8 34 2 66z"/><path d="M58 82q-24 -18 -38 2q20 -8 38 -2q-18 6 -20 26q12 -18 20 -26q16 8 18 26q4 -20 -18 -26q22 -10 36 4q-10 -24 -36 -4q-4 -20 -20 -22q14 8 20 22z"/></g>',
  'Live TV': '<defs>' + lg('tv', [[0, '#e9d9b8'], [1, '#a98a5c']]) + lg('sc', [[0, '#1d5fa8'], [0.55, '#f08a3c'], [1, '#b3262a']]) + '</defs><rect width="360" height="160" fill="url(#tv)"/>' +
    '<rect y="126" width="360" height="34" fill="#6d4b2c"/><rect y="126" width="360" height="3" fill="#8f6840"/><path d="M130 124h70l8 8H122z" fill="#15181d"/>' +
    '<rect x="50" y="14" width="230" height="110" rx="5" fill="#15181d"/><rect x="57" y="21" width="216" height="94" fill="url(#sc)"/><circle cx="165" cy="80" r="21" fill="#ffe08a"/><path d="M57 92l46 -24 40 22 42 -30 44 28 44 -16v43H57z" fill="#3a1430"/>' +
    '<path d="M57 21h120l-60 94H57z" fill="#fff" opacity=".1"/>' +
    '<g transform="translate(262 62) rotate(-24)"><rect width="42" height="124" rx="10" fill="#23272e"/><rect x="2" y="2" width="38" height="120" rx="9" fill="#343a44"/><circle cx="11" cy="14" r="4.500" fill="#d8342c"/><circle cx="21" cy="38" r="12" fill="#1a1d22"/><circle cx="21" cy="38" r="5" fill="#8d97a5"/>' +
    '<g fill="#c4ccd6"><rect x="7" y="58" width="7" height="6" rx="2"/><rect x="18" y="58" width="7" height="6" rx="2"/><rect x="29" y="58" width="7" height="6" rx="2"/><rect x="7" y="70" width="7" height="6" rx="2"/><rect x="18" y="70" width="7" height="6" rx="2"/><rect x="29" y="70" width="7" height="6" rx="2"/><rect x="7" y="82" width="7" height="6" rx="2"/><rect x="18" y="82" width="7" height="6" rx="2"/><rect x="29" y="82" width="7" height="6" rx="2"/></g></g>',
  'Countries': '<defs>' + lg('co', [[0, '#06142f'], [1, '#0f5a86']]) + '<radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fd4f5"/><stop offset=".5" stop-color="#1f7fb8"/><stop offset="1" stop-color="#0a2f5c"/></radialGradient><clipPath id="gc"><circle cx="180" cy="86" r="66"/></clipPath></defs><rect width="360" height="160" fill="url(#co)"/>' +
    '<circle cx="180" cy="86" r="74" fill="#5fc3ee" opacity=".18"/><circle cx="180" cy="86" r="66" fill="url(#gl)"/>' +
    '<g clip-path="url(#gc)"><path d="M126 46q22 -20 44 -14l6 12 -14 8 -4 14 -14 4 -4 12 -14 -8zM150 92l22 2 12 14 -10 16 -6 22 -10 -4 -4 -24 -10 -14zM194 38l22 -8 34 18 6 30 -16 -4 -8 14 -12 -16 -14 2 -12 -14zM196 78l22 0 12 16 -8 14 -6 22 -12 -2 -4 -24 -12 -12z" fill="#7ccf7a"/>' +
    '<g fill="none" stroke="#fff" stroke-opacity=".35"><path d="M114 86h132M122 54h116M122 118h116M180 20v132"/><ellipse cx="180" cy="86" rx="34" ry="66"/></g></g>' +
    '<g fill="none" stroke="#ffd36b" stroke-width="2"><path d="M20 116Q90 10 156 60M210 70Q280 0 340 90"/></g><g fill="#ffd36b"><circle cx="20" cy="116" r="4"/><circle cx="156" cy="60" r="4"/><circle cx="210" cy="70" r="4"/><circle cx="340" cy="90" r="4"/></g>',
  'Favorites': '<defs>' + lg('fa', [[0, '#8e1023'], [1, '#2d0412']]) + lg('go', [[0, '#fff0ac'], [0.5, '#f8c02c'], [1, '#c97a08']]) + '</defs><rect width="360" height="160" fill="url(#fa)"/>' +
    '<g fill="#ff6a4a" opacity=".13"><path d="M180 84L60 -10H110zM180 84L160 -10H200zM180 84L250 -10H300zM180 84L370 30V74zM180 84L370 120V160zM180 84L240 170H190zM180 84L130 170H80zM180 84L-10 140V96zM180 84L-10 60V20z"/></g>' +
    star(180, 88, 66) + ' fill="url(#go)" stroke="#fff3c4" stroke-width="2"/>' + star(62, 50, 17) + ' fill="#f8c02c" opacity=".75"/>' + star(296, 118, 20) + ' fill="#f8c02c" opacity=".75"/>' + star(306, 36, 11) + ' fill="#f8c02c" opacity=".5"/>'
};
function picture(name) { return '<svg class="art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">' + pictures[name] + '</svg>'; }

// ---------- Weather ----------
var CLOUD = '<path d="M17 47a11 11 0 0 1 0-22 16 16 0 0 1 31-3 12.500 12.500 0 0 1 0 25z" fill="#dbe6f0"/>';
var SUN = '<circle cx="32" cy="32" r="14" fill="#ffd044"/><g stroke="#ffd044" stroke-width="4" stroke-linecap="round"><path d="M32 5v6M32 53v6M5 32h6M53 32h6M13 13l4 4M47 47l4 4M13 51l4-4M47 17l4-4"/></g>';
var MOON = '<circle cx="32" cy="32" r="26" fill="#5d666f"/><path d="M32 6a26 26 0 0 1 0 52q14-26 0-52z" fill="#e8ecef"/><g fill="#4b535b"><circle cx="20" cy="24" r="5"/><circle cx="25" cy="42" r="4"/></g><g fill="#c3cad0"><circle cx="46" cy="28" r="4"/><circle cx="45" cy="43" r="3"/></g>';
var DROPS = '<path d="M20 52l-3 8M32 52l-3 8M44 52l-3 8" stroke="#6db7ef" stroke-width="4" stroke-linecap="round"/>';
var FLAKES = '<g fill="#fff"><circle cx="19" cy="55" r="3"/><circle cx="32" cy="58" r="3"/><circle cx="45" cy="55" r="3"/></g>';
// WMO weather codes, as sent by Open-Meteo
function sky(code, day) {
  if (code <= 1) return [code ? 'Mostly clear' : 'Clear', day ? SUN : MOON];
  if (code === 2) return ['Partly cloudy', '<g transform="translate(18 -4) scale(.7)">' + (day ? SUN : MOON) + '</g>' + CLOUD];
  if (code === 3) return ['Cloudy', CLOUD];
  if (code <= 48) return ['Fog', CLOUD + '<path d="M12 53h40M18 60h28" stroke="#a9bccd" stroke-width="4" stroke-linecap="round"/>'];
  if (code <= 57) return ['Drizzle', CLOUD + DROPS];
  if (code <= 67 || (code >= 80 && code <= 82)) return ['Rain', CLOUD + DROPS];
  if (code <= 77 || code === 85 || code === 86) return ['Snow', CLOUD + FLAKES];
  return ['Thunderstorm', CLOUD + '<path d="M34 42l-10 12h8l-4 10 12-14h-8l4-8z" fill="#ffd044"/>'];
}
var forecast = '<p>Loading weather…</p>';
get('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&wind_speed_unit=ms&current=temperature_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,relative_humidity_2m,pressure_msl,weather_code,is_day', function (x) {
  var c = JSON.parse(x).current, s = sky(+c.weather_code, +c.is_day);
  function line(k, val) { return '<p><i>' + k + ':</i> ' + val + '</p>'; }
  forecast = '<svg viewBox="0 0 64 64">' + s[1] + '</svg><p>' + Math.round(+c.temperature_2m) + '° C</p><p>' + s[0] + '</p>' +
    line('Feels like', Math.round(+c.apparent_temperature) + '° C') + line('Pressure', (+c.pressure_msl / 10).toFixed(1) + ' kPa') +
    line('Wind', '<svg class="arrowdir" viewBox="0 0 20 20"><path transform="rotate(' + (+c.wind_direction_10m || 0) + ' 10 10)" d="M10 2v15M5 12l5 5 5-5" fill="none" stroke="#fff" stroke-width="2"/></svg>' + Math.round(+c.wind_speed_10m) + ' m/s') +
    line('Humidity', Math.round(+c.relative_humidity_2m) + '%') + '<small>Toronto, by Open-Meteo</small>';
  if (screen === 'home') draw();
}, function () { forecast = '<p>Weather unavailable</p>'; if (screen === 'home') draw(); });

// ---------- Fixed pieces ----------
function make(id, parent, first) {
  var d = document.createElement('div'); d.id = id;
  if (first) parent.insertBefore(d, parent.firstChild); else parent.appendChild(d);
  return d;
}
var stage = el('s'), frame = make('frame', stage, true);
[[0, 0, 1280, 124], [0, 124, 590, 360], [1230, 124, 50, 360], [0, 484, 1280, 236]].forEach(function (b) {
  var p = add(frame, 'div', 'piece', ''), w = add(p, 'div', 'wall', '');
  p.style.left = b[0] + 'px'; p.style.top = b[1] + 'px'; p.style.width = b[2] + 'px'; p.style.height = b[3] + 'px';
  w.style.left = -b[0] + 'px'; w.style.top = -b[1] + 'px';
  add(w, 'div', 'shade', '');
});
add(el('bg'), 'div', 'shade', '');
var info = make('info', stage); stage.insertBefore(info, el('title'));
var poster = make('poster', stage), track = make('track', stage), thumb = make('thumb', track), home = make('home', stage), osd = make('osd', stage), when = make('when', stage);
when.innerHTML = '<svg width="608" height="38"><path d="M1 1H608V37H20z" fill="#001026" fill-opacity=".6" stroke="#4d7294"/></svg>';
var dateText = add(when, 'div', '', ''), timeText = add(when, 'div', 'time', '');
var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function now() { return new Date().toTimeString().slice(0, 5); }
function tick() {
  var d = new Date();
  dateText.textContent = days[d.getDay()] + ', ' + months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  timeText.textContent = now();
}
tick(); setInterval(tick, 1000);

// ---------- Screens ----------
function arrow(cls, path, x, y, click) {
  var a = add(home, 'div', 'arrow ' + cls, '', click);
  if (x !== null) a.style.left = x + 'px';
  a.style.top = y + 'px';
  a.innerHTML = '<svg viewBox="0 0 40 40"><path d="' + path + '" fill="none" stroke="#dfe7ef" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function section(n) { sec = wrap(sec + n, secs.length); grp = 0; draw(); }
function group(n) { grp = wrap(grp + n, secs[sec].items.length); draw(); }
var SHOWN = 6;
function drawHome() {
  home.innerHTML = '<svg class="frame" style="position:absolute" width="1280" height="720"><path d="M459 91H821a14 14 0 0 1 14 14V401a14 14 0 0 1-14 14H735a10 10 0 0 0 0 20H821a14 14 0 0 1 14 14V648a14 14 0 0 1-14 14H459a14 14 0 0 1-14-14V449a14 14 0 0 1 14-14H545a10 10 0 0 0 0-20H459a14 14 0 0 1-14-14V105a14 14 0 0 1 14-14z" fill="#a9c6dc" fill-opacity=".3"/></svg>';
  var items = secs[sec].items, n = items.length, i;
  for (i = 0; i < Math.min(SHOWN, n); i++) (function (k, i) {
    add(home, 'div', 'g' + (k === grp ? ' on' : ''), items[k].name, function () { grp = k; enter(); }).style.top = (122 + i * 45) + 'px';
  })(n <= SHOWN ? i : wrap(grp + i - 2, n), i);
  if (n > SHOWN) {
    arrow('up', 'M6 28L20 14L34 28', null, 93, function () { group(-1); });
    arrow('dn', 'M6 12L20 26L34 12', null, 391, function () { group(1); });
  }
  [-1, 0, 1].forEach(function (o) {
    var s = secs[wrap(sec + o, secs.length)], left = 460 + o * 390;
    var go = function () { if (o) section(o); else enter(); };
    var tile = add(home, 'div', 'tile', '', go), label = add(home, 'div', 'label' + (o ? '' : ' on'), s.name, go);
    tile.innerHTML = picture(s.name);
    tile.style.left = label.style.left = left + 'px'; tile.style.width = label.style.width = '360px';
    if (o) tile.style.webkitMaskImage = tile.style.maskImage = '-webkit-linear-gradient(' + (o < 0 ? 'left' : 'right') + ',rgba(0,0,0,0),#000 60%)';
  });
  arrow('', 'M25 6L11 20L25 34', 88, 500, function () { section(-1); });
  arrow('', 'M15 6L29 20L15 34', 1132, 500, function () { section(1); });
  add(home, 'div', 'wx', '').innerHTML = forecast;
}
function key(label, text, colour, click) {
  var f = el('foot'), s = add(f, 'span', '', '', click);
  add(s, 'b', colour, label); s.appendChild(document.createTextNode(text));
}
var bannerTimer;
function banner(num, name, note) {
  osd.innerHTML = '';
  add(osd, 'div', 'num', num); add(osd, 'div', 'ch', name); add(osd, 'div', 'grp', note); add(osd, 'div', 'now', now());
  osd.className = 'show';
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(function () { osd.className = ''; }, 4000);
}
function groupName() { var g = secs[sec].items[grp]; return secs[sec].name + (g ? ', ' + g.name : ''); }
function show(id, on) { el(id).style.display = on ? '' : 'none'; }
var plainDraw = draw;
draw = function () {
  plainDraw();
  var atHome = screen === 'home', chans = screen === 'chans', groups = screen === 'groups';
  show('home', atHome); show('name', atHome); show('frame', chans); show('info', !atHome); show('poster', groups);
  if (screen === 'full') { if (playing) banner(pos + 1, playing.name, groupName()); return; }
  el('foot').innerHTML = '';
  if (atHome) {
    el('cards').innerHTML = ''; el('sub').textContent = '';
    drawHome();
    key('◄ ►', 'Section', ''); key('▲ ▼', 'Group', ''); key('OK', 'Open', '', enter);
    show('track', false);
    return;
  }
  var items = rows(), n = items.length, i = groups ? grp : pos, first = i - i % 9;
  show('track', n > 9);
  if (n > 9) { thumb.style.height = Math.max(24, 518 * 9 / n) + 'px'; thumb.style.top = (518 - Math.max(24, 518 * 9 / n)) * first / Math.max(1, (Math.ceil(n / 9) - 1) * 9) + 'px'; }
  if (groups) { poster.innerHTML = picture(secs[sec].name); el('title').textContent = secs[sec].name; }
  el('sub').textContent = !n ? '' : groups ? 'Group ' + (i + 1) + ' of ' + n : 'Channel ' + (i + 1) + ' of ' + n + (playing ? '. Press OK on it again for full screen.' : '');
  el('sub').style.left = '612px';
  key('Back', 'Return', '', back); key('Menu', 'Home', '', goHome);
  if (chans) { key('F2', 'Sort', 'green', sort); key('F3', 'Favorite', 'yellow', favorite); }
  key('▲ ▼', 'Move', ''); key('◄ ►', 'Section', '');
};
// The channel title is hidden in full screen, so repeat these messages in the banner
var plainNumber = number;
number = function (d) { plainNumber(d); if (screen === 'full') banner(digits, 'Go to channel ' + digits, ''); };
var plainUnavailable = unavailable;
unavailable = function () { plainUnavailable(); if (screen === 'full') banner(pos + 1, 'Channel unavailable', 'Try the next one'); };
v.onerror = unavailable;
var plainOk = ok;
ok = function () { if (screen === 'home') enter(); else plainOk(); };
var plainKeys = document.onkeydown;
document.onkeydown = function (e) {
  var k = e.keyCode;
  if (screen !== 'home' || k < 37 || k > 40 || e.ctrlKey || e.metaKey || e.altKey) return plainKeys(e);
  e.preventDefault();
  if (k === 37 || k === 39) section(k === 37 ? -1 : 1); else group(k === 38 ? -1 : 1);
};
// Centre the picture on windows that are not 16:9
function centre() {
  var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.left = Math.max(0, (window.innerWidth - 1280 * s) / 2) + 'px';
  stage.style.top = Math.max(0, (window.innerHeight - 720 * s) / 2) + 'px';
}
if (!stb) { window.addEventListener('resize', centre); centre(); }
sec = 1; draw();
