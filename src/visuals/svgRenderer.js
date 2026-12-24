/**
 * Crisp Colorful Interactive SVG & Visual Diagram Renderer
 * Replaces blurry PDF scans with razor-sharp, color-coded vector maps, charts, floor plans & timetables.
 */

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function pieSlicePath(cx, cy, r, startDeg, endDeg) {
  const start = polarToCartesian(cx, cy, r, endDeg);
  const end = polarToCartesian(cx, cy, r, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(1)} ${end.y.toFixed(1)} Z`;
}

function buildPieSvg(title, totalDevLabel, slices) {
  let cursor = 0;
  const cx = 155, cy = 126, r = 82;
  const paths = [];
  const legendItems = [];

  slices.forEach((sl) => {
    const sweep = (sl.pct / 100) * 360;
    const mid = cursor + sweep / 2;
    const d = pieSlicePath(cx, cy, r, cursor, cursor + sweep);
    const lblPt = polarToCartesian(cx, cy, r * 0.64, mid);
    paths.push(`
      <path d="${d}" fill="${sl.color}" stroke="#FFFFFF" stroke-width="2" class="svg-pie-slice">
        <title>${sl.label} (${sl.tag})</title>
      </path>
      ${sl.pct >= 7 ? `<text x="${lblPt.x.toFixed(1)}" y="${(lblPt.y + 4).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">${sl.tag}</text>` : ''}
    `);
    legendItems.push(`
      <div class="pie-legend-row">
        <span class="pie-swatch" style="background:${sl.color}"></span>
        <span class="pie-legend-name">${sl.label}</span>
        <span class="pie-legend-tag">${sl.tag}</span>
      </div>
    `);
    cursor += sweep;
  });

  return `
    <div class="svg-pie-card">
      <div class="svg-pie-head">
        <span class="svg-pie-badge">${title}</span>
        <span class="svg-pie-sub">${totalDevLabel}</span>
      </div>
      <svg viewBox="0 0 310 245" class="svg-responsive" role="img" aria-label="${title} pie chart">
        ${paths.join('')}
        <circle cx="${cx}" cy="${cy}" r="22" fill="#FFFDF9"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#14181F" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">1987</text>
      </svg>
      <div class="pie-legend-list">${legendItems.join('')}</div>
    </div>
  `;
}

function renderU1A17Pies() {
  const exportsPie = buildPieSvg('EXPORTS (1987)', 'Developed: 80% · Developing: ?', [
    { label: 'European Community', pct: 49, color: '#2D4A9E', tag: 'EC' },
    { label: 'Rest of Western Europe', pct: 10, color: '#3B82F6', tag: 'RWE' },
    { label: 'North America', pct: 16, color: '#0284C7', tag: 'NA' },
    { label: 'Other developed countries', pct: 5, color: '#38BDF8', tag: 'OD' },
    { label: 'Centrally planned economies', pct: 2, color: '#F59E0B', tag: 'CP' },
    { label: 'Oil-exporting countries', pct: 7, color: '#E85D2A', tag: 'OE' },
    { label: 'Other developing countries', pct: 11, color: '#0D9488', tag: 'ODev' },
  ]);

  const importsPie = buildPieSvg('IMPORTS (1987)', 'Developed: 86% · Developing: ?', [
    { label: 'European Community', pct: 53, color: '#2D4A9E', tag: 'EC' },
    { label: 'Rest of Western Europe', pct: 14, color: '#3B82F6', tag: 'RWE' },
    { label: 'North America', pct: 11, color: '#0284C7', tag: 'NA' },
    { label: 'Other developed countries', pct: 8, color: '#38BDF8', tag: 'OD' },
    { label: 'Centrally planned economies', pct: 2, color: '#F59E0B', tag: 'CP' },
    { label: 'Oil-exporting countries', pct: 2, color: '#E85D2A', tag: 'OE' },
    { label: 'Other developing countries', pct: 10, color: '#0D9488', tag: 'ODev' },
  ]);

  return `
    <div class="svg-dual-pie-grid">
      ${exportsPie}
      ${importsPie}
    </div>
    <div class="svg-legend-bar">
      <span><i style="background:#2D4A9E"></i> Developed Countries (Blue tones)</span>
      <span><i style="background:#0D9488"></i> Developing Countries (Teal & Coral)</span>
      <span><i style="background:#F59E0B"></i> Centrally Planned Economies (Amber)</span>
    </div>
  `;
}

function renderU3A08Maps() {
  const mkCard = (letter, pinX, pinY) => `
    <div class="svg-mini-map-card">
      <div class="mini-map-letter">Map ${letter}</div>
      <svg viewBox="0 0 200 185" class="svg-responsive">
        <rect x="6" y="6" width="188" height="173" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
        <!-- City blocks -->
        <rect x="14" y="14" width="44" height="44" rx="4" fill="#E2E8F0"/>
        <rect x="74" y="14" width="52" height="44" rx="4" fill="#E2E8F0"/>
        <rect x="144" y="14" width="42" height="44" rx="4" fill="#E2E8F0"/>
        <rect x="14" y="72" width="44" height="42" rx="4" fill="#E2E8F0"/>
        <rect x="74" y="72" width="52" height="42" rx="4" fill="#E2E8F0"/>
        <rect x="144" y="72" width="42" height="42" rx="4" fill="#E2E8F0"/>
        <rect x="14" y="128" width="44" height="43" rx="4" fill="#E2E8F0"/>
        <rect x="74" y="128" width="52" height="43" rx="4" fill="#E2E8F0"/>
        <rect x="144" y="128" width="42" height="43" rx="4" fill="#E2E8F0"/>
        <!-- Roads -->
        <rect x="58" y="6" width="16" height="173" fill="#FFFFFF"/>
        <rect x="126" y="6" width="18" height="173" fill="#FEF3C7"/>
        <rect x="6" y="58" width="188" height="14" fill="#FFFFFF"/>
        <rect x="6" y="114" width="188" height="14" fill="#FFFFFF"/>
        <!-- Road labels -->
        <text x="66" y="102" transform="rotate(-90 66 102)" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">Beach Road</text>
        <text x="135" y="102" transform="rotate(-90 135 102)" text-anchor="middle" fill="#92400E" font-size="9.5" font-weight="800">Broadway</text>
        <!-- Direction arrow up Broadway -->
        <path d="M135 168 L135 150 M131 155 L135 149 L139 155" stroke="#E85D2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M135 50 L135 32 M131 37 L135 31 L139 37" stroke="#E85D2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <!-- Target X marker -->
        <g transform="translate(${pinX}, ${pinY})">
          <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#E85D2A"/>
          <text x="0" y="5" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">X</text>
        </g>
      </svg>
    </div>
  `;
  return `
    <div class="svg-map-grid-2">
      ${mkCard('A', 96, 36)}
      ${mkCard('B', 38, 36)}
      ${mkCard('C', 38, 150)}
      ${mkCard('D', 96, 150)}
    </div>
  `;
}

function renderU3A09Town() {
  return `
  <svg viewBox="0 0 560 440" class="svg-responsive svg-map-canvas" role="img" aria-label="Town Map with locations 1 to 8">
    <rect x="8" y="8" width="544" height="424" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Roads -->
    <rect x="8" y="64" width="544" height="28" fill="#E2E8F0"/>
    <rect x="8" y="290" width="544" height="30" fill="#E2E8F0"/>
    <rect x="190" y="8" width="28" height="424" fill="#E2E8F0"/>
    <rect x="366" y="8" width="28" height="424" fill="#E2E8F0"/>
    <!-- Road Labels -->
    <text x="292" y="82" text-anchor="middle" fill="#1E293B" font-size="12" font-weight="800">Second Avenue</text>
    <text x="292" y="309" text-anchor="middle" fill="#1E293B" font-size="12" font-weight="800">First Avenue</text>
    <text x="204" y="190" transform="rotate(-90 204 190)" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Smith Road</text>
    <text x="380" y="190" transform="rotate(-90 380 190)" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Hill Road</text>

    <!-- Fixed Landmarks -->
    <rect x="44" y="102" width="136" height="38" rx="6" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.8"/>
    <text x="112" y="125" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">Hair Dresser's</text>

    <rect x="54" y="168" width="126" height="92" rx="6" fill="#E0E7FF" stroke="#4F46E5" stroke-width="1.8"/>
    <text x="117" y="210" text-anchor="middle" fill="#312E81" font-size="12" font-weight="700">Office</text>
    <text x="117" y="227" text-anchor="middle" fill="#312E81" font-size="12" font-weight="700">Building</text>

    <rect x="284" y="182" width="72" height="82" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
    <text x="320" y="218" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700">Post</text>
    <text x="320" y="235" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700">Office</text>

    <rect x="228" y="348" width="88" height="62" rx="8" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.2"/>
    <text x="272" y="376" text-anchor="middle" fill="#115E59" font-size="12" font-weight="800">Bus</text>
    <text x="272" y="393" text-anchor="middle" fill="#115E59" font-size="12" font-weight="800">Station</text>

    <rect x="406" y="330" width="52" height="58" rx="6" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.8"/>
    <text x="432" y="364" text-anchor="middle" fill="#831843" font-size="12" font-weight="700">Pub</text>

    <!-- Numbered Target Lots 1-8 -->
    ${[
      { n: 1, x: 126, y: 18, w: 54, h: 38 },
      { n: 2, x: 228, y: 18, w: 54, h: 38 },
      { n: 3, x: 406, y: 18, w: 54, h: 38 },
      { n: 4, x: 274, y: 102, w: 82, h: 38 },
      { n: 5, x: 406, y: 102, w: 96, h: 38 },
      { n: 6, x: 406, y: 162, w: 96, h: 98 },
      { n: 7, x: 468, y: 330, w: 36, h: 58 },
      { n: 8, x: 512, y: 330, w: 34, h: 58 },
    ].map((b) => `
      <g class="map-lot">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="7" fill="#FFF7ED" stroke="#E85D2A" stroke-width="2.2"/>
        <circle cx="${b.x + b.w / 2}" cy="${b.y + b.h / 2}" r="13" fill="#E85D2A"/>
        <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + 4.5}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace">${b.n}</text>
      </g>
    `).join('')}
  </svg>`;
}

function renderU3A10Street() {
  return `
  <svg viewBox="0 0 560 440" class="svg-responsive svg-map-canvas" role="img" aria-label="Street Plan with Hanover Road, Street Lane, Woodlawn Lane, Elm Avenue">
    <rect x="8" y="8" width="544" height="424" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Curved Street Lane & Straight Roads -->
    <path d="M 10 112 Q 70 112 106 80 Q 158 34 252 34 L 552 34" stroke="#E2E8F0" stroke-width="26" fill="none"/>
    <path d="M 122 86 Q 108 135 108 190 L 108 432" stroke="#E2E8F0" stroke-width="24" fill="none"/>
    <rect x="258" y="34" width="28" height="398" fill="#E2E8F0"/>
    <rect x="8" y="248" width="544" height="24" fill="#E2E8F0"/>
    <rect x="8" y="342" width="544" height="24" fill="#E2E8F0"/>
    <!-- Zebra crossing on Hanover Road -->
    <g fill="#475569">
      <rect x="262" y="68" width="20" height="4"/><rect x="262" y="76" width="20" height="4"/>
      <rect x="262" y="84" width="20" height="4"/><rect x="262" y="92" width="20" height="4"/>
    </g>
    <!-- Start Dot -->
    <circle cx="272" cy="48" r="6" fill="#E85D2A"/>
    <text x="292" y="52" fill="#E85D2A" font-size="10.5" font-weight="800">START ●</text>

    <!-- Road Labels -->
    <text x="206" y="40" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Street Lane</text>
    <text x="272" y="218" transform="rotate(-90 272 218)" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Hanover Road</text>
    <text x="184" y="264" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">Woodlawn Lane</text>
    <text x="184" y="358" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">Elm Avenue</text>

    <!-- Buildings -->
    <rect x="28" y="40" width="66" height="44" rx="7" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>
    <text x="61" y="66" text-anchor="middle" fill="#4C1D95" font-size="12" font-weight="700">Church</text>

    <rect x="372" y="10" width="94" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
    <text x="419" y="25" text-anchor="middle" fill="#92400E" font-size="11" font-weight="700">Bank</text>

    <rect x="372" y="54" width="138" height="72" rx="7" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
    <text x="441" y="94" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="700">Post Office</text>

    <rect x="22" y="176" width="68" height="62" rx="7" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.8"/>
    <text x="56" y="204" text-anchor="middle" fill="#831843" font-size="11.5" font-weight="700">King's</text>
    <text x="56" y="220" text-anchor="middle" fill="#831843" font-size="11.5" font-weight="700">Hotel</text>

    <rect x="172" y="168" width="76" height="72" rx="7" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.8"/>
    <text x="210" y="208" text-anchor="middle" fill="#9A3412" font-size="12.5" font-weight="800">K Mart</text>

    <rect x="296" y="158" width="108" height="82" rx="7" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
    <text x="350" y="204" text-anchor="middle" fill="#991B1B" font-size="12.5" font-weight="800">ABC Cinema</text>

    <rect x="150" y="278" width="100" height="56" rx="7" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.8"/>
    <text x="200" y="310" text-anchor="middle" fill="#854D0E" font-size="11.5" font-weight="700">Bank of Asia</text>

    <rect x="296" y="278" width="196" height="56" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
    <text x="394" y="310" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">Park</text>

    <rect x="154" y="372" width="94" height="46" rx="7" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
    <text x="201" y="400" text-anchor="middle" fill="#115E59" font-size="12" font-weight="800">Bus Station</text>
  </svg>`;
}

function renderU3A11Maple() {
  const lots = [
    { l: 'A', x: 146, y: 120, w: 50, h: 48 },
    { l: 'B', x: 222, y: 120, w: 56, h: 48 },
    { l: 'C', x: 304, y: 120, w: 52, h: 48 },
    { l: 'D', x: 146, y: 204, w: 86, h: 42 },
    { l: 'E', x: 298, y: 204, w: 68, h: 42 },
    { l: 'F', x: 404, y: 204, w: 62, h: 52 },
    { l: 'G', x: 146, y: 290, w: 84, h: 54 },
    { l: 'H', x: 252, y: 290, w: 50, h: 54 },
    { l: 'I', x: 416, y: 382, w: 66, h: 38 },
  ];
  return `
  <svg viewBox="0 0 560 440" class="svg-responsive svg-map-canvas" role="img" aria-label="Map of Maple Town A-I">
    <rect x="8" y="8" width="544" height="424" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Streets -->
    <rect x="8" y="54" width="544" height="24" fill="#E2E8F0"/>
    <rect x="8" y="172" width="544" height="24" fill="#E2E8F0"/>
    <rect x="8" y="352" width="544" height="24" fill="#E2E8F0"/>
    <rect x="116" y="54" width="24" height="378" fill="#E2E8F0"/>
    <rect x="364" y="54" width="26" height="142" fill="#E2E8F0"/>
    <rect x="372" y="172" width="24" height="260" fill="#E2E8F0"/>

    <!-- Road names -->
    <text x="235" y="70" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">High Street</text>
    <text x="255" y="188" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">West Street</text>
    <text x="255" y="368" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Station Road</text>
    <text x="128" y="270" transform="rotate(-90 128 270)" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">North Street</text>
    <text x="377" y="128" transform="rotate(-90 377 128)" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">South Street</text>
    <text x="384" y="280" transform="rotate(-90 384 280)" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">Market Street</text>

    <!-- Zebra crossings -->
    <g fill="#475569">
      <rect x="119" y="318" width="18" height="3.5"/><rect x="119" y="324" width="18" height="3.5"/><rect x="119" y="330" width="18" height="3.5"/>
      <rect x="330" y="356" width="3.5" height="16"/><rect x="337" y="356" width="3.5" height="16"/><rect x="344" y="356" width="3.5" height="16"/>
    </g>

    <!-- Train Station & Bank -->
    <rect x="18" y="382" width="90" height="40" rx="8" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.2"/>
    <text x="63" y="400" text-anchor="middle" fill="#115E59" font-size="11.5" font-weight="800">Train</text>
    <text x="63" y="415" text-anchor="middle" fill="#115E59" font-size="11.5" font-weight="800">Station</text>

    <rect x="314" y="290" width="52" height="54" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
    <text x="340" y="321" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="700">Bank</text>

    ${lots.map((b) => `
      <g class="map-lot">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="7" fill="#EEF2FF" stroke="#2D4A9E" stroke-width="2"/>
        <circle cx="${b.x + b.w / 2}" cy="${b.y + b.h / 2}" r="13" fill="#2D4A9E"/>
        <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + 4.5}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace">${b.l}</text>
      </g>
    `).join('')}
  </svg>`;
}

function renderU3A12Town() {
  const lots = [
    { l: 'A', x: 140, y: 40, w: 50, h: 48 },
    { l: 'B', x: 256, y: 40, w: 68, h: 48 },
    { l: 'C', x: 140, y: 158, w: 50, h: 42 },
    { l: 'D', x: 266, y: 158, w: 58, h: 42 },
    { l: 'E', x: 360, y: 122, w: 48, h: 36 },
    { l: 'F', x: 360, y: 164, w: 48, h: 40 },
    { l: 'G', x: 140, y: 234, w: 80, h: 46 },
    { l: 'H', x: 360, y: 234, w: 88, h: 40 },
    { l: 'I', x: 360, y: 282, w: 32, h: 40 },
    { l: 'J', x: 400, y: 282, w: 36, h: 40 },
    { l: 'K', x: 444, y: 282, w: 42, h: 40 },
    { l: 'L', x: 140, y: 356, w: 122, h: 52 },
  ];
  return `
  <svg viewBox="0 0 560 440" class="svg-responsive svg-map-canvas" role="img" aria-label="Town Street Plan A-L">
    <rect x="8" y="8" width="544" height="424" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Streets -->
    <rect x="8" y="94" width="544" height="24" fill="#E2E8F0"/>
    <rect x="8" y="206" width="544" height="24" fill="#E2E8F0"/>
    <rect x="8" y="326" width="544" height="24" fill="#E2E8F0"/>
    <rect x="110" y="8" width="24" height="424" fill="#E2E8F0"/>
    <rect x="330" y="8" width="24" height="424" fill="#E2E8F0"/>

    <!-- Street names -->
    <text x="210" y="110" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">High Street</text>
    <text x="210" y="222" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Oxford Road</text>
    <text x="210" y="342" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Victoria Road</text>
    <text x="122" y="278" transform="rotate(-90 122 278)" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">Lake Street</text>
    <text x="342" y="200" transform="rotate(-90 342 200)" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800">Church Road</text>

    <!-- Landmarks -->
    <rect x="18" y="24" width="84" height="62" rx="8" fill="#FFEDD5" stroke="#EA580C" stroke-width="2"/>
    <text x="60" y="59" text-anchor="middle" fill="#9A3412" font-size="12" font-weight="800">Car Park</text>

    <rect x="364" y="20" width="174" height="66" rx="8" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
    <text x="451" y="57" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">Park</text>

    <rect x="242" y="280" width="82" height="42" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
    <text x="283" y="305" text-anchor="middle" fill="#92400E" font-size="11" font-weight="700">Coffee Shop</text>

    <path d="M18 358 Q68 356 96 384 Q102 414 78 424 L18 424 Z" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.8"/>
    <text x="54" y="400" text-anchor="middle" fill="#075985" font-size="12" font-weight="800">Lake</text>

    <rect x="364" y="358" width="124" height="54" rx="7" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>
    <text x="426" y="389" text-anchor="middle" fill="#4C1D95" font-size="12.5" font-weight="800">Church</text>

    ${lots.map((b) => `
      <g class="map-lot">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6" fill="#FFF7ED" stroke="#E85D2A" stroke-width="2"/>
        <circle cx="${b.x + b.w / 2}" cy="${b.y + b.h / 2}" r="12" fill="#E85D2A"/>
        <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + 4}" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">${b.l}</text>
      </g>
    `).join('')}
  </svg>`;
}

function renderU3A14Campus() {
  return `
  <svg viewBox="0 0 560 360" class="svg-responsive svg-map-canvas" role="img" aria-label="University Campus Map">
    <rect x="14" y="14" width="532" height="332" rx="14" fill="#F8FAFC" stroke="#334155" stroke-width="2.5"/>
    <!-- Buildings -->
    <rect x="16" y="16" width="144" height="62" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <text x="88" y="51" text-anchor="middle" fill="#92400E" font-size="13" font-weight="800">Coffee Bar</text>

    <rect x="252" y="16" width="222" height="62" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
    <text x="363" y="44" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="800">Student Union</text>
    <text x="363" y="62" text-anchor="middle" fill="#1E40AF" font-size="11.5" font-weight="600">North Building</text>

    <rect x="16" y="122" width="108" height="92" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
    <text x="70" y="158" text-anchor="middle" fill="#4C1D95" font-size="12.5" font-weight="800">Y M C A</text>
    <text x="70" y="176" text-anchor="middle" fill="#5B21B6" font-size="11">Residential</text>
    <text x="70" y="191" text-anchor="middle" fill="#5B21B6" font-size="11">Centre</text>

    <rect x="158" y="122" width="152" height="92" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
    <text x="234" y="162" text-anchor="middle" fill="#075985" font-size="13" font-weight="800">Computer</text>
    <text x="234" y="180" text-anchor="middle" fill="#0369A1" font-size="11.5">Central Building</text>

    <rect x="348" y="122" width="196" height="92" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
    <text x="446" y="162" text-anchor="middle" fill="#115E59" font-size="13.5" font-weight="800">Library</text>
    <text x="446" y="180" text-anchor="middle" fill="#0F766E" font-size="11.5">East Building</text>

    <rect x="64" y="300" width="174" height="44" fill="#FFEDD5" stroke="#EA580C" stroke-width="2"/>
    <text x="151" y="327" text-anchor="middle" fill="#9A3412" font-size="13" font-weight="800">West Building</text>

    <rect x="292" y="300" width="212" height="44" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
    <text x="398" y="327" text-anchor="middle" fill="#831843" font-size="13" font-weight="800">South Building</text>

    <!-- Main Entrance Gate -->
    <rect x="6" y="254" width="18" height="32" fill="#E85D2A" rx="3"/>
    <text x="30" y="267" fill="#E85D2A" font-size="11.5" font-weight="800">Main</text>
    <text x="30" y="281" fill="#E85D2A" font-size="11.5" font-weight="800">Entrance →</text>
  </svg>`;
}

function renderU3A16Room() {
  const zones = [
    { n: 1, x: 42, y: 120, w: 68, h: 42, hint: 'Zone 1' },
    { n: 2, x: 118, y: 162, w: 60, h: 48, hint: 'Zone 2' },
    { n: 3, x: 186, y: 158, w: 62, h: 56, hint: 'Zone 3' },
    { n: 4, x: 42, y: 230, w: 68, h: 42, hint: 'Zone 4' },
    { n: 5, x: 182, y: 266, w: 148, h: 50, hint: 'Zone 5' },
    { n: 6, x: 182, y: 80, w: 80, h: 36, hint: 'Zone 6' },
    { n: 7, x: 278, y: 40, w: 94, h: 32, hint: 'Zone 7' },
    { n: 8, x: 406, y: 66, w: 108, h: 90, hint: 'Zone 8' },
    { n: 9, x: 382, y: 256, w: 126, h: 60, hint: 'Zone 9' },
  ];
  return `
  <svg viewBox="0 0 560 360" class="svg-responsive svg-map-canvas" role="img" aria-label="Kevin's Bed-Sitting Room Floor Plan with 9 numbered furniture zones">
    <!-- Outer Room Shell -->
    <rect x="28" y="28" width="504" height="300" rx="10" fill="#FFFDF9" stroke="#1E293B" stroke-width="3"/>
    <!-- Kitchen cutout top-left -->
    <rect x="28" y="28" width="236" height="46" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.5"/>
    <text x="95" y="56" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="800">Kitchen</text>
    <text x="234" y="56" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">door</text>
    <!-- Fireplace left wall -->
    <rect x="28" y="168" width="28" height="52" fill="#FED7AA" stroke="#C2410C" stroke-width="2"/>
    <text x="14" y="198" transform="rotate(-90 14 198)" text-anchor="middle" fill="#9A3412" font-size="10.5" font-weight="800">fireplace</text>
    <!-- Windows -->
    <rect x="412" y="20" width="96" height="14" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
    <text x="460" y="15" text-anchor="middle" fill="#0369A1" font-size="10.5" font-weight="800">window</text>
    <rect x="186" y="322" width="144" height="14" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
    <text x="258" y="352" text-anchor="middle" fill="#0369A1" font-size="10.5" font-weight="800">window</text>
    <!-- Entrance door right wall -->
    <rect x="524" y="242" width="14" height="48" rx="3" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>
    <text x="514" y="270" text-anchor="end" fill="#92400E" font-size="11" font-weight="800">door</text>

    <!-- Numbered furniture placement zones -->
    ${zones.map((z) => `
      <g class="map-lot">
        <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="${z.x + z.w / 2}" cy="${z.y + z.h / 2}" r="13" fill="#4F46E5"/>
        <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 4.5}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace">${z.n}</text>
      </g>
    `).join('')}
  </svg>`;
}

function renderU3A17Village() {
  const houses = [
    { l: 'A', x: 56, y: 342 },
    { l: 'B', x: 74, y: 312 },
    { l: 'C', x: 96, y: 282 },
    { l: 'D', x: 186, y: 274 },
    { l: 'E', x: 222, y: 270 },
    { l: 'F', x: 316, y: 260 },
    { l: 'G', x: 356, y: 270 },
    { l: 'H', x: 392, y: 298 },
    { l: 'I', x: 420, y: 326 },
    { l: 'J', x: 452, y: 356 },
  ];
  return `
  <svg viewBox="0 0 540 410" class="svg-responsive svg-map-canvas" role="img" aria-label="Village map showing road from Andover through Grand Town and houses A to J">
    <rect x="8" y="8" width="524" height="394" rx="14" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    <!-- River arc -->
    <path d="M 16 376 Q 110 175 268 175 Q 405 175 516 394" stroke="#7DD3FC" stroke-width="18" fill="none" stroke-linecap="round"/>
    <text x="115" y="232" fill="#0369A1" font-size="11.5" font-weight="800">River</text>
    <text x="415" y="232" fill="#0369A1" font-size="11.5" font-weight="800">River</text>

    <!-- Roads -->
    <path d="M 12 20 Q 150 96 248 96 Q 380 86 526 24" stroke="#64748B" stroke-width="4" fill="none"/>
    <path d="M 248 96 L 268 175 L 254 272 L 154 400" stroke="#64748B" stroke-width="4" fill="none"/>
    <path d="M 254 272 L 380 400" stroke="#64748B" stroke-width="3.5" fill="none"/>
    <!-- M8 curved road -->
    <path d="M 38 400 Q 112 256 264 256 Q 384 256 492 400" stroke="#475569" stroke-width="6" fill="none"/>
    <text x="28" y="318" fill="#1E293B" font-size="12" font-weight="800">M8</text>
    <text x="478" y="318" fill="#1E293B" font-size="12" font-weight="800">M8</text>

    <!-- Towns & Landmarks -->
    <circle cx="248" cy="96" r="6" fill="#1E293B"/>
    <text x="208" y="68" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="800">Andover</text>
    <text x="268" y="132" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">Grand Town</text>
    <rect x="260" y="166" width="18" height="16" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <text x="268" y="158" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="800">Town Hall</text>

    <!-- Chateau -->
    <path d="M228 242 L236 226 L244 242 Z" fill="#A855F7"/>
    <rect x="230" y="242" width="12" height="10" fill="#7E22CE"/>
    <text x="202" y="248" text-anchor="middle" fill="#581C87" font-size="11.5" font-weight="800">Chateau</text>

    <!-- Houses A-J -->
    ${houses.map((h) => `
      <g class="map-lot">
        <rect x="${h.x - 12}" y="${h.y - 12}" width="24" height="24" rx="5" fill="#E85D2A" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${h.x}" y="${h.y + 4}" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">${h.l}</text>
      </g>
    `).join('')}
  </svg>`;
}

function renderU3A18Timetable() {
  const monSat = [
    ['▲', '0730 sx', '0914'], ['▲', '0730 so', '0924'], ['▲✕', '0830 sx', '1009'],
    ['', '0900 so', '1043'], ['■', '0930 sx', '1115'], ['', '1030', '1206'],
    ['', '1130 sx', '1310'], ['', '1200 so', '1342'], ['', '1225 sx', '1409'],
    ['', '1330 sx', '1507'], ['', '1330 so', '1524'], ['', '1430 sx', '1610'],
    ['', '1500 so', '1654'], ['', '1525 sx', '1702'], ['', '1630 so', '1823'],
    ['▼', '1630 fsx', '1824'], ['▼', '1630 fo', '1824'], ['▼', '1705 fsx', '1849'],
    ['▼', '1705 fo', '1849'], ['■✕', '1725 fsx', '1901'], ['▼✕', '1725 fo', '1901'],
    ['', '1730 so', '1918'], ['', '1830', '2010'], ['', '1930 sx', '2113'],
    ['', '2000 so', '2159'], ['', '2040 sx', '2222'], ['D', '2100 so b', '2340'],
    ['A●', '2200 so', '2352'], ['●', '2300 sx', '0023'], ['●', '2330 sx', '0124'],
    ['A●', '2330 so', '0131'],
  ];
  const sun = [
    ['B', '1030', '1247'], ['C', '1030', '1300'], ['B', '1230', '1450'],
    ['C', '1230', '1456'], ['', '1430', '1652'], ['', '1635', '1837'],
    ['', '1735', '1927'], ['', '1835', '2031'], ['', '1935', '2126'],
    ['●', '2035', '2227'], ['●', '2205', '0010'], ['', '2305', '0109'],
  ];

  return `
  <div class="timetable-studio-card">
    <div class="tt-header">
      <div>
        <div class="tt-brand">INTERCITY · BRITISH RAIL</div>
        <div class="tt-route">London St. Pancras → Nottingham</div>
      </div>
      <div class="tt-valid">Principal train service · 2 Oct 1989 to 13 May 1990</div>
    </div>
    <div class="tt-grid">
      <div class="tt-col">
        <div class="tt-col-title">Mondays to Saturdays</div>
        <table class="tt-table">
          <thead><tr><th>Note</th><th>London depart</th><th>Nottingham arrive</th></tr></thead>
          <tbody>
            ${monSat.map(([n, dep, arr]) => `<tr><td class="tt-sym">${n}</td><td class="mono">${dep}</td><td class="mono">${arr}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="tt-col">
        <div class="tt-col-title">Sundays</div>
        <table class="tt-table">
          <thead><tr><th>Note</th><th>London depart</th><th>Nottingham arrive</th></tr></thead>
          <tbody>
            ${sun.map(([n, dep, arr]) => `<tr><td class="tt-sym">${n}</td><td class="mono">${dep}</td><td class="mono">${arr}</td></tr>`).join('')}
          </tbody>
        </table>
        <div class="tt-legend">
          <h4>Timetable Codes &amp; Symbols</h4>
          <ul>
            <li><strong>A</strong> Until 16 December and from 31 March</li>
            <li><strong>B</strong> Until 17 December and from 1 April</li>
            <li><strong>C</strong> 24 December to 25 March · <strong>D</strong> From 23 December</li>
            <li><strong>b</strong> Change at Derby · <strong>fo</strong> Fridays only · <strong>fxs</strong> Fridays &amp; Saturdays excepted</li>
            <li><strong>so</strong> Saturdays only · <strong>sx</strong> Saturdays excepted</li>
            <li><strong>✕</strong> Meal service (hot food for First Class; light food &amp; drinks available)</li>
            <li><strong>▲</strong> OUTWARD SAVER tickets NOT valid · <strong>▼</strong> RETURN SAVER NOT valid</li>
            <li><strong>■</strong> SAVERS NOT valid on this train · <strong>●</strong> NOT an InterCity service</li>
          </ul>
        </div>
      </div>
    </div>
  </div>`;
}

function renderLineGraph({ years, yMax, yStep, lines, title }) {
  const W = 560, H = 310, padL = 52, padR = 26, padT = 26, padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xFor = (i) => padL + (i / (years.length - 1)) * plotW;
  const yFor = (v) => padT + plotH - (v / yMax) * plotH;

  const yTicks = [];
  for (let v = 0; v <= yMax; v += yStep) {
    const y = yFor(v);
    yTicks.push(`
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${v === 0 ? '#64748B' : '#E2E8F0'}" stroke-width="${v === 0 ? 1.8 : 1}"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#475569" font-size="11" font-family="JetBrains Mono, monospace">${v}</text>
    `);
  }

  const xTicks = years.map((yr, i) => `
    <text x="${xFor(i)}" y="${H - 14}" text-anchor="middle" fill="#475569" font-size="11" font-family="JetBrains Mono, monospace">${yr}</text>
  `).join('');

  const paths = lines.map((ln) => {
    const pts = ln.points.map(([idx, val]) => `${xFor(idx).toFixed(1)},${yFor(val).toFixed(1)}`).join(' ');
    const badgePt = ln.points[0];
    return `
      <polyline points="${pts}" fill="none" stroke="${ln.color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${ln.points.map(([idx, val]) => `<circle cx="${xFor(idx).toFixed(1)}" cy="${yFor(val).toFixed(1)}" r="4" fill="#FFFFFF" stroke="${ln.color}" stroke-width="2.4"><title>${ln.label}: ${val}k (${years[idx]})</title></circle>`).join('')}
      <rect x="${xFor(badgePt[0]) + 6}" y="${yFor(badgePt[1]) - 18}" width="58" height="19" rx="9" fill="${ln.color}"/>
      <text x="${xFor(badgePt[0]) + 35}" y="${yFor(badgePt[1]) - 5}" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">${ln.label}</text>
    `;
  }).join('');

  return `
  <div class="svg-graph-card">
    <div class="svg-graph-head">${title} <span class="muted">(Numbers shown in thousand)</span></div>
    <svg viewBox="0 0 ${W} ${H}" class="svg-responsive" role="img" aria-label="${title}">
      ${yTicks.join('')}
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#64748B" stroke-width="1.8"/>
      ${xTicks}
      ${paths}
    </svg>
    <div class="svg-legend-bar">
      ${lines.map((ln) => `<span><i style="background:${ln.color}"></i> <strong>${ln.label}</strong></span>`).join('')}
    </div>
  </div>`;
}

function renderU3A19Graph() {
  return renderLineGraph({
    title: 'Visitors to London Parks & Attractions (1978–1987)',
    years: ['1978', '1979', '1980', '1981', '1982', '1983', '1984', '1985', '1986', '1987'],
    yMax: 100,
    yStep: 10,
    lines: [
      // London Zoo: starts ~59k, dips to 53k in 1981, rises steeply to ~95k in 1986
      { label: 'Line 1', color: '#E85D2A', points: [[0, 59], [1, 57], [2, 55], [3, 53], [4, 56], [5, 59], [6, 63], [7, 71], [8, 95]] },
      // Kew Gardens: starts ~48k, peaks 65k in 1981, declines steadily to 40k in 1987
      { label: 'Line 2', color: '#2D4A9E', points: [[0, 48], [1, 54], [2, 60], [3, 65], [4, 61], [5, 58], [6, 54], [7, 49], [8, 45], [9, 40]] },
      // Regent's Park: flat ~26k 1978-1981, slight rise to 30k in 1983, jumps to 40k in 1984, flat to 1987
      { label: 'Line 3', color: '#0D9488', points: [[0, 26], [1, 26], [2, 26], [3, 26], [4, 27], [5, 30], [6, 40], [7, 40], [8, 40], [9, 40]] },
    ],
  });
}

function renderU3A20Graph() {
  return renderLineGraph({
    title: 'Visitors to Exhibition Centre, Museum & Art Gallery (1978–1986)',
    years: ['1978', '1979', '1980', '1981', '1982', '1983', '1984', '1985', '1986'],
    yMax: 50,
    yStep: 5,
    lines: [
      // Exhibition Centre: ~39k down to 35.5k in 1983, rises to 50k in 1986
      { label: 'Line 1', color: '#2D4A9E', points: [[0, 39], [1, 38], [2, 37.5], [3, 36.8], [4, 36], [5, 35.5], [6, 38], [7, 44], [8, 50]] },
      // Museum: 25k down to 16.5k in 1982, stays flat ~17k
      { label: 'Line 2', color: '#D97706', points: [[0, 25], [1, 22.5], [2, 20.5], [3, 18.5], [4, 16.8], [5, 16.8], [6, 16.8], [7, 17], [8, 17]] },
      // Art Gallery: 15k dips to 10k in 1980, rises past Museum to 28k in 1986
      { label: 'Line 3', color: '#0D9488', points: [[0, 15], [1, 12.5], [2, 10], [3, 14], [4, 18], [5, 21.5], [6, 25.5], [7, 26.8], [8, 28]] },
    ],
  });
}

function renderU7T4Campus() {
  const lots = [
    { l: 'A', x: 18, y: 18, w: 46, h: 40 },
    { l: 'B', x: 96, y: 18, w: 196, h: 40 },
    { l: 'C', x: 96, y: 92, w: 72, h: 80 },
    { l: 'D', x: 96, y: 190, w: 72, h: 122 },
    { l: 'E', x: 224, y: 170, w: 112, h: 66 },
    { l: 'F', x: 224, y: 252, w: 112, h: 60 },
    { l: 'G', x: 96, y: 344, w: 244, h: 42 },
  ];
  return `
  <svg viewBox="0 0 540 404" class="svg-responsive svg-map-canvas" role="img" aria-label="University Campus Map A to G">
    <rect x="8" y="8" width="524" height="388" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <!-- Streets -->
    <rect x="66" y="8" width="24" height="388" fill="#E2E8F0"/>
    <rect x="344" y="8" width="24" height="388" fill="#E2E8F0"/>
    <rect x="66" y="64" width="466" height="22" fill="#E2E8F0"/>
    <rect x="66" y="318" width="466" height="22" fill="#E2E8F0"/>
    <!-- Street names -->
    <text x="194" y="79" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">School Lane</text>
    <text x="78" y="210" transform="rotate(-90 78 210)" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Mary's Road</text>
    <text x="356" y="210" transform="rotate(-90 356 210)" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">Candle Lane</text>
    <text x="200" y="333" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800">High Street</text>

    <!-- Fixed Campus Buildings -->
    <rect x="18" y="72" width="44" height="170" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
    <text x="40" y="158" transform="rotate(-90 40 158)" text-anchor="middle" fill="#1E3A8A" font-size="11.5" font-weight="800">Main Building</text>

    <rect x="374" y="18" width="144" height="40" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
    <text x="446" y="42" text-anchor="middle" fill="#075985" font-size="11.5" font-weight="800">Computer Centre</text>

    <rect x="224" y="92" width="112" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
    <text x="280" y="125" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="800">Shopping Center</text>

    <rect x="376" y="92" width="142" height="58" rx="6" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.8"/>
    <text x="447" y="125" text-anchor="middle" fill="#4C1D95" font-size="12" font-weight="800">Science Building</text>

    <rect x="376" y="176" width="142" height="136" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
    <text x="447" y="248" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">Cafeteria</text>

    <rect x="376" y="344" width="142" height="42" rx="6" fill="#FCE7F3" stroke="#DB2777" stroke-width="1.8"/>
    <text x="447" y="369" text-anchor="middle" fill="#831843" font-size="11.5" font-weight="800">University Chapel</text>

    <!-- Target Lots A-G -->
    ${lots.map((b) => `
      <g class="map-lot">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="7" fill="#FFF7ED" stroke="#E85D2A" stroke-width="2.2"/>
        <circle cx="${b.x + b.w / 2}" cy="${b.y + b.h / 2}" r="13" fill="#E85D2A"/>
        <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + 4.5}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace">${b.l}</text>
      </g>
    `).join('')}
  </svg>`;
}

const REGISTRY = {
  'u1-a17-pies': renderU1A17Pies,
  'u3-a08-maps': renderU3A08Maps,
  'u3-a09-town': renderU3A09Town,
  'u3-a10-street': renderU3A10Street,
  'u3-a11-maple': renderU3A11Maple,
  'u3-a12-town': renderU3A12Town,
  'u3-a14-campus': renderU3A14Campus,
  'u3-a16-room': renderU3A16Room,
  'u3-a17-village': renderU3A17Village,
  'u3-a18-timetable': renderU3A18Timetable,
  'u3-a19-graph': renderU3A19Graph,
  'u3-a20-graph': renderU3A20Graph,
  'u7-t4-campus': renderU7T4Campus,
};

export function renderSvgVisual(svgId) {
  const fn = REGISTRY[svgId];
  if (!fn) return `<div class="svg-fallback">Visual "${svgId}"</div>`;
  return fn();
}
