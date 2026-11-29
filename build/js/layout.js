var STATUS_COLOR = {
  CLAIM: "#9a3412", RESULT: "#1b6b43", REPORTED: "#1d4e89",
  OFFICIAL: "#0e7490", ONGOING: "#6b3fa0"
};
var CHIP_ORDER = ["Europe", "Asia", "Middle East", "Americas", "Africa", "Oceania"];
var CHIP_COUNTS = { Europe: 6, Asia: 8, "Middle East": 5, Americas: 19, Africa: 2, Oceania: 2 };
function chipName(r) { return r === "Middle East" ? "M. EAST" : r.toUpperCase(); }
function statusTag(s) {
  return '<span class="st" style="background:' + STATUS_COLOR[s] + '">' + s + '</span>';
}
function leadCard(s) {
  return '<article class="lead"><div class="lead-art">' + artLead(s.n) + '</div>' +
    '<div class="meta"><span class="pl">' + s.place.toUpperCase() + ' · ' + s.field + '</span>' + statusTag(s.status) + '</div>' +
    '<h3>' + s.h + '</h3><div class="dek">' + s.d + '</div>' +
    '<div class="why"><b>WHY IT MATTERS </b>' + s.why + '</div>' +
    '<div class="src">' + s.src + '</div></article>';
}
function mainCard(s) {
  return '<article class="main"><div class="main-art">' + artCard(s.n, s.badge, s.field) + '</div>' +
    '<div class="meta"><span class="pl">' + s.place.toUpperCase() + '</span>' + statusTag(s.status) + '</div>' +
    '<h3>' + s.h + '</h3><div class="dek">' + s.d + '<span class="msrc"> ' + s.src + '</span></div></article>';
}
function build() {
  var chips = CHIP_ORDER.map(function (r) {
    return '<div class="chip" style="background:' + REGION[r] + '">' + chipName(r) + ' ' + CHIP_COUNTS[r] + '</div>';
  }).join("");
  var times = DATA.timeline.map(function (t) {
    return '<div class="titem"><span class="clk">' + t[0] + '</span><span class="tx">' + t[1] + '</span></div>';
  }).join("");
  var leads = DATA.stories.filter(function (s) { return s.tier === "lead"; }).map(leadCard).join("");
  var mains = DATA.stories.filter(function (s) { return s.tier === "main"; }).map(mainCard).join("");
  var nums = DATA.figures.map(function (f) {
    return '<div class="num"><b>' + f[0] + '</b><span>' + f[1] + '</span></div>';
  }).join("");
  var also = DATA.also.map(function (a) {
    return '<div><b>' + a[0] + '</b> ' + a[1] + ' — ' + a[2] + '</div>';
  }).join("");
  var outs = DATA.leftOut.map(function (t) { return '<span>' + t + '</span>'; }).join("");
  document.getElementById("page").innerHTML =
    '<div class="bar"><span>THE WORLD IN ONE DAY</span><span>' + DATA.kicker + '</span></div>' +
    '<div class="mast">' + DATA.date + '</div>' +
    '<div class="tag">' + DATA.tag + '</div>' +
    '<div class="chips">' + chips + '</div>' +
    '<div class="time"><b>THE DAY IN UTC</b>' + times + '</div>' +
    '<div class="leads">' + leads + '</div>' +
    '<div class="mains"><div class="main-grid">' + mains + '</div>' +
      '<aside class="nums"><h2>THE DAY IN NUMBERS</h2>' + nums + '</aside></div>' +
    '<div class="lower"><div class="mapbox"><h2>WHERE IT HAPPENED</h2>' + mapSvg() +
      '<div class="mapleg">Pins 1–13 match the cards. Close pins are nudged.</div></div>' +
      '<div class="also"><h2>ALSO ON SATURDAY 28 NOVEMBER — 29 MORE</h2><div class="alist">' + also + '</div></div></div>' +
    '<div class="datebox"><div class="datek">DATE<br>CHECK</div><div class="datebody">' +
      '<p>Every story on this page happened or was first reported on 28 November 2026 (any time zone).</p>' +
      '<div class="outs">' + outs + '</div></div></div>' +
    '<div class="foot"><span>Sources: AFP, AP, BBC, The Guardian, ABC, The Hindu, The Journal, LAT, Anadolu, FIFA, TV5, College Football Pass.</span>' +
      '<i>Scenes are drawn illustrations, not photographs.</i></div>';
}
build();
