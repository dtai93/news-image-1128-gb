function project(lon, lat) {
  return [(lon + 180) / 360 * 360, (90 - lat) / 180 * 180];
}
function landPath(spec) {
  var pts = spec.split(" ");
  var d = "";
  for (var i = 0; i < pts.length; i++) {
    var xy = pts[i].split(",");
    var p = project(parseFloat(xy[0]), parseFloat(xy[1]));
    d += (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1) + " ";
  }
  return d + "Z";
}
var NUDGE = {
  1: [2, -10], 4: [-16, 6], 5: [-10, -12], 6: [-12, 8],
  7: [16, -10], 8: [8, 4], 9: [12, 14], 10: [12, 8], 12: [8, -6]
};
function mapSvg() {
  var body = '<rect width="360" height="180" fill="#d4e3f0"/>';
  for (var i = 0; i < LAND.length; i++) {
    body += '<path d="' + landPath(LAND[i]) + '" fill="#e4d3ae" stroke="#7a6240" stroke-width="0.7" stroke-linejoin="round"/>';
  }
  var pins = DATA.stories;
  for (var j = 0; j < pins.length; j++) {
    var s = pins[j];
    var p = project(s.lon, s.lat);
    var n = NUDGE[s.n] || [0, 0];
    var x = p[0] + n[0];
    var y = p[1] + n[1];
    var col = REGION[s.region];
    if (n[0] || n[1]) {
      body += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + col + '" stroke-width="0.6"/>';
    }
    body += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.1" fill="' + col + '"/>';
    var pw = s.n > 9 ? 18 : 14;
    body += '<rect x="' + (x - pw / 2).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" width="' + pw + '" height="14" rx="2" fill="' + col + '" stroke="#fff" stroke-width="0.7"/>';
    body += '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" fill="#fff" font-family="Segoe UI, Arial" font-size="12" font-weight="700">' + s.n + '</text>';
  }
  return '<svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}
