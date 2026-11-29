function cardSvg(body) {
  return '<svg viewBox="0 0 200 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}
function badge(label) {
  var w = Math.max(46, label.length * 7 + 10);
  return '<rect x="3" y="3" width="' + w + '" height="16" rx="2" fill="#9b2335"/>' +
    '<text x="7" y="15" fill="#ffffff" font-family="Segoe UI, Arial" font-size="11" font-weight="700">' + label + '</text>';
}
function fieldBadge(label) {
  var w = label.length * 6 + 8;
  return '<rect x="' + (197 - w) + '" y="3" width="' + w + '" height="16" rx="2" fill="#1a2744"/>' +
    '<text x="193" y="15" text-anchor="end" fill="#ffffff" font-family="Segoe UI, Arial" font-size="10.5" font-weight="700">' + label + '</text>';
}
function artCard(n, label, field) {
  var scenes = {
    4: '<rect width="200" height="80" fill="#f4efe4"/>' +
      '<rect x="40" y="22" width="90" height="48" fill="#f7f3ea" stroke="#1a2744" stroke-width="2"/>' +
      '<rect x="74" y="32" width="22" height="22" fill="#c0392b"/>' +
      '<rect x="82" y="36" width="6" height="14" fill="#fff"/>' +
      '<rect x="78" y="40" width="14" height="6" fill="#fff"/>' +
      '<ellipse cx="150" cy="18" rx="14" ry="5" fill="#5c6b80"/>' +
      '<rect x="52" y="58" width="14" height="12" fill="#6e7c93"/>' +
      '<rect x="100" y="58" width="14" height="12" fill="#6e7c93"/>',
    5: '<rect width="200" height="80" fill="#efe6d4"/>' +
      '<rect x="20" y="18" width="70" height="52" fill="#d7c4a3" stroke="#6b5344" stroke-width="2"/>' +
      '<path d="M48 18 L58 48 L40 70" fill="none" stroke="#6b5344" stroke-width="2"/>' +
      '<rect x="110" y="40" width="28" height="22" fill="#8d6b45"/>' +
      '<rect x="142" y="44" width="28" height="18" fill="#8d6b45"/>' +
      '<rect x="118" y="62" width="40" height="8" fill="#c0392b"/>',
    6: '<rect width="200" height="80" fill="#d9e2ec"/>' +
      '<circle cx="36" cy="40" r="10" fill="#1a2744"/>' +
      '<circle cx="58" cy="44" r="10" fill="#33415c"/>' +
      '<circle cx="78" cy="38" r="10" fill="#1a2744"/>' +
      '<rect x="110" y="36" width="70" height="22" fill="#5c6b80"/>' +
      '<rect x="150" y="28" width="16" height="10" fill="#9bb0c7"/>' +
      '<path d="M24 62 L40 50 L48 66 Z" fill="#9b2335"/>',
    7: '<rect width="200" height="80" fill="#efe6d4"/>' +
      '<rect x="24" y="28" width="36" height="40" fill="#d7c4a3" stroke="#6b5344"/>' +
      '<rect x="70" y="28" width="36" height="40" fill="#e7d7b8" stroke="#6b5344"/>' +
      '<rect x="116" y="28" width="36" height="40" fill="#d7c4a3" stroke="#6b5344"/>' +
      '<path d="M20 18 H160" stroke="#1a2744" stroke-width="2"/>' +
      '<path d="M150 18 L168 34" stroke="#c0392b" stroke-width="3"/>',
    8: '<rect width="200" height="80" fill="#d5e4ef"/>' +
      '<path d="M0 62 L40 40 L70 58 L110 34 L150 56 L200 38 L200 80 L0 80 Z" fill="#8a9a78"/>' +
      '<polygon points="36,28 52,34 36,40" fill="#1a2744"/>' +
      '<polygon points="90,16 108,22 90,28" fill="#1a2744"/>' +
      '<circle cx="70" cy="48" r="8" fill="#6b6b6b"/>' +
      '<circle cx="120" cy="50" r="7" fill="#6b6b6b"/>' +
      '<circle cx="156" cy="46" r="6" fill="#6b6b6b"/>',
    9: '<rect width="200" height="80" fill="#1b2433"/>' +
      '<rect x="16" y="40" width="16" height="30" fill="#8d99ae"/>' +
      '<rect x="38" y="28" width="18" height="42" fill="#6e7c93"/>' +
      '<rect x="62" y="36" width="14" height="34" fill="#8d99ae"/>' +
      '<path d="M30 20 Q90 8 140 36" fill="none" stroke="#e23b3b" stroke-width="2"/>' +
      '<circle cx="160" cy="48" r="10" fill="#e07a3d"/>',
    10: '<rect width="200" height="80" fill="#e7eef6"/>' +
      '<rect x="18" y="18" width="8" height="50" fill="#1a2744"/>' +
      '<rect x="32" y="18" width="8" height="50" fill="#1a2744"/>' +
      '<rect x="46" y="18" width="8" height="50" fill="#1a2744"/>' +
      '<rect x="90" y="46" width="18" height="22" fill="#5c6b80"/>' +
      '<rect x="114" y="22" width="18" height="46" fill="#9b2335"/>' +
      '<text x="88" y="16" fill="#1a2744" font-family="Segoe UI" font-size="11" font-weight="700">543</text>' +
      '<text x="112" y="16" fill="#9b2335" font-family="Segoe UI" font-size="11" font-weight="700">850</text>',
    11: '<rect width="200" height="80" fill="#e7f2ea"/>' +
      '<rect x="24" y="18" width="46" height="50" rx="6" fill="#1b6b43"/>' +
      '<path d="M120 22 L132 50 L108 50 Z" fill="#c0c6ce"/>' +
      '<rect x="114" y="48" width="16" height="8" fill="#c0c6ce"/>' +
      '<text x="150" y="48" fill="#1a2744" font-family="Georgia" font-size="20" font-weight="700">1-0</text>',
    12: '<rect width="200" height="80" fill="#e7eef6"/>' +
      '<polygon points="70,14 118,40 100,70 40,70 22,40" fill="#8d99ae" stroke="#1a2744" stroke-width="2"/>' +
      '<ellipse cx="150" cy="30" rx="22" ry="12" fill="#d5dbe8" stroke="#1a2744"/>' +
      '<rect x="146" y="36" width="8" height="12" fill="#1a2744"/>' +
      '<rect x="148" y="26" width="10" height="8" fill="#9b2335"/>',
    13: '<rect width="200" height="80" fill="#d5e4ef"/>' +
      '<rect x="16" y="36" width="70" height="6" fill="#8d6b45"/>' +
      '<rect x="46" y="20" width="6" height="22" fill="#6b5344"/>' +
      '<rect x="110" y="16" width="36" height="28" fill="#c5d4e4" stroke="#1a2744"/>' +
      '<path d="M118 22 L138 36" stroke="#1a2744" stroke-width="2"/>' +
      '<path d="M150 50 Q170 30 186 62" fill="none" stroke="#9b2335" stroke-width="2"/>'
  };
  return cardSvg((scenes[n] || '') + badge(label) + fieldBadge(field));
}
