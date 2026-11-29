function svgWrap(body) {
  return '<svg viewBox="0 0 320 150" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}
function banner(label) {
  return '<rect x="0" y="126" width="320" height="24" fill="#9b2335"/>' +
    '<text x="10" y="143" fill="#ffffff" font-family="Segoe UI, Arial" font-size="15" font-weight="700">' + label + '</text>';
}
function artLead(n) {
  if (n === 1) {
    return svgWrap(
      '<rect width="320" height="150" fill="#0e1c36"/>' +
      '<rect x="0" y="92" width="320" height="34" fill="#1b2a4a"/>' +
      '<rect x="18" y="58" width="46" height="68" fill="#8d99ae"/>' +
      '<polygon points="18,58 41,28 64,58" fill="#6e7c93"/>' +
      '<polygon points="34,28 41,12 48,28" fill="#c0392b"/>' +
      '<rect x="36" y="70" width="8" height="12" fill="#e6c15a"/>' +
      '<rect x="90" y="78" width="70" height="48" fill="#6e7c93"/>' +
      '<polygon points="90,78 125,52 160,78" fill="#5c6b80"/>' +
      '<rect x="108" y="96" width="10" height="16" fill="#e6c15a"/>' +
      '<rect x="128" y="90" width="8" height="12" fill="#e6c15a"/>' +
      '<rect x="200" y="70" width="18" height="56" fill="#8d99ae"/>' +
      '<polygon points="200,70 209,48 218,70" fill="#6e7c93"/>' +
      '<circle cx="248" cy="36" r="5" fill="#f4f7fb"/>' +
      '<circle cx="276" cy="28" r="4" fill="#f4f7fb"/>' +
      '<circle cx="230" cy="22" r="3.5" fill="#f4f7fb"/>' +
      '<circle cx="300" cy="40" r="3" fill="#f4f7fb"/>' +
      '<circle cx="186" cy="30" r="3" fill="#f4f7fb"/>' +
      '<path d="M250 40 L210 88" stroke="#e23b3b" stroke-width="2"/>' +
      '<path d="M278 32 L240 78" stroke="#f0d78c" stroke-width="2"/>' +
      '<path d="M188 34 L150 70" stroke="#e23b3b" stroke-width="2"/>' +
      banner('1,246 DRONES')
    );
  }
  if (n === 2) {
    return svgWrap(
      '<rect width="320" height="150" fill="#e7eef6"/>' +
      '<path d="M150 18 L176 28 L186 48 L178 78 L160 108 L142 86 L134 58 L140 36 Z" fill="#3d6b4f" stroke="#1d3557" stroke-width="2"/>' +
      '<rect x="28" y="48" width="70" height="58" rx="3" fill="#9b2335"/>' +
      '<rect x="40" y="40" width="46" height="14" fill="#f6f1e6"/>' +
      '<rect x="48" y="62" width="30" height="6" fill="#f6f1e6"/>' +
      '<path d="M70 78 l8 8 l16 -18" fill="none" stroke="#1b6b43" stroke-width="4"/>' +
      '<polygon points="230,30 258,40 230,50" fill="#1d3557"/>' +
      '<polygon points="250,58 278,68 250,78" fill="#1d3557"/>' +
      '<polygon points="214,70 238,78 214,86" fill="#5c6b80"/>' +
      '<rect x="236" y="36" width="22" height="3" fill="#1d3557"/>' +
      '<rect x="256" y="64" width="22" height="3" fill="#1d3557"/>' +
      banner('10 OF 22')
    );
  }
  return svgWrap(
    '<rect width="320" height="150" fill="#1a365d"/>' +
    '<rect x="16" y="36" width="120" height="14" fill="#2c5282"/>' +
    '<rect x="16" y="56" width="120" height="14" fill="#2c5282"/>' +
    '<rect x="16" y="76" width="120" height="14" fill="#2c5282"/>' +
    '<rect x="16" y="96" width="120" height="14" fill="#2c5282"/>' +
    '<rect x="150" y="70" width="36" height="40" fill="#c4b48a"/>' +
    '<circle cx="168" cy="58" r="12" fill="#f3d5b5"/>' +
    '<rect x="158" y="70" width="20" height="28" fill="#f6f1e6"/>' +
    '<rect x="210" y="40" width="22" height="70" fill="#9b2335"/>' +
    '<rect x="238" y="62" width="22" height="48" fill="#c0392b"/>' +
    '<rect x="266" y="84" width="22" height="26" fill="#e07a5f"/>' +
    '<path d="M221 36 L292 96" stroke="#f0d78c" stroke-width="3"/>' +
    banner('12 YEARS')
  );
}
