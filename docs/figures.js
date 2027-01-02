// Small diagrams use invented geometry. All strings here are local constants.
export const glyphs = {
  map: 'M4 9l10-4 12 4 10-4v26l-10 4-12-4-10 4z M14 5v26m12-22v26M8 22l10-9 7 6 7-6',
  voice: 'M6 17v6m6-12v18m6-24v30m6-23v16m6-13v10m6-7v4',
  forms: 'M9 12l10-8 10 8-10 9zM9 20l10 9 10-9M9 28l10 9 10-9M32 6v9m-4-5h8',
  book: 'M20 11Q12 5 3 8v24q9-3 17 3 8-6 17-3V8q-9-3-17 3v24M7 15q5-1 9 2M7 21q5-1 9 2M25 18l4-4 4 4-4 4z',
  shuffle: 'M3 10h5c11 0 11 20 23 20h5m-6-6 6 6-6 6M3 30h5q5 0 9-6m6-8q4-6 9-6h4m-6-6 6 6-6 6',
  route: 'M9 33h19c10 0 10-13 0-13H11C1 20 1 7 11 7h10M25 7l5-5 5 5-5 5zM3 33l4-4 4 4-4 4zM16 17v6',
  burst: 'M20 1l5 14 13 5-13 5-5 14-5-14-13-5 13-5zM20 10v20M6 6l6 6m16 16 6 6m0-28-6 6M12 28l-6 6',
  boxes: 'M4 4h13v13H4zM23 4h13v13H23zM4 23h13v13H4zM23 23h13v13H23zM26 29.5l3.5-3.5 3.5 3.5-3.5 3.5z',
  link: 'M17 25l-2 2a8 8 0 0 1-11-11l7-7a8 8 0 0 1 11 0M23 15l2-2a8 8 0 0 1 11 11l-7 7a8 8 0 0 1-11 0M11 24l17-9',
  duo: 'M19 35H2l2-9 8-4 8 4M6 12a6 6 0 1 1 12 0 6 6 0 1 1-12 0M22 12a6 6 0 1 1 12 0 6 6 0 1 1-12 0M20 29l1 6h17l-2-9-8-4-4 2',
  signal: 'M20 15l5 5-5 5-5-5zM12 11a12 12 0 0 0 0 18m16-18a12 12 0 0 1 0 18M8 6a18 18 0 0 0 0 28M32 6a18 18 0 0 1 0 28',
  save: 'M6 4h23l6 6v26H5V4zM12 4v11h14V4M11 36V22h18v14M21 8v3M15 27h9',
  compass: 'M4 20a16 16 0 1 0 32 0 16 16 0 1 0-32 0M20 1v5m0 28v5M1 20h5m28 0h5m-10-9-5 13-13 5 5-13zM16 16l8 8',
  world: 'M3 20a17 17 0 1 0 34 0 17 17 0 1 0-34 0M20 3c-11 5-11 29 0 34 11-5 11-29 0-34zM3 20h34M6 11q14 6 28 0M6 29q14-6 28 0',
  sheet: 'M8 3h17l8 8v26H8zM24 3v10h9M13 19h14M13 24h8M14 30l3 3 8-6',
  person: 'M8 28l9-4M14 17a6 6 0 1 0 12 0 6 6 0 1 0-12 0M23 24l9 4M4 10V4h7m18 0h7v6m0 20v6h-7m-18 0H4v-6',
  palette: 'M20 3C14 12 8 18 8 25a12 12 0 0 0 24 0C32 18 26 12 20 3zM13 25a7 7 0 0 0 7 7m7-15L12 25M6 10l3-3-3-3-3 3zM33 12l4-4-4-4-4 4z',
  exchange: 'M5 12h29l-8-8M35 28H6l8 8M20 15l5 5-5 5-5-5z',
  branch: 'M19 36V19l-8-8M19 28l11-11V9M7 4l4 4-4 4-4-4zM30 1l4 4-4 4-4-4zM15 36l4-4 4 4-4 3zM19 22v-9',
  cube: 'M20 2 36 11v18L20 38 4 29V11zM4 11l16 9 16-9M20 38V20M12 7l16 9v8M4 21l8 4v8',
  mind: 'M7 12l8-8h10l8 8v16l-8 8H15l-8-8zM20 5v30m-13-16h7l6 6 6-6h7M11 10l5 5m8 0 5-5M13 29l3-3m8 0 3 3',
  bolt: 'M24 2 7 23h11l-2 15 17-21H22zM10 9 5 15m25 16 5-6',
  replay: 'M9 8a16 16 0 1 1-4 17M4 4v9h9M17 13l10 7-10 7z',
  target: 'M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M12 20a8 8 0 1 0 16 0 8 8 0 1 0-16 0M20 1v10m0 18v10M1 20h10m18 0h10M19 20h2',
  cycle: 'M4 16A16 16 0 0 1 34 12M35 5v10h-9M36 24A16 16 0 0 1 6 28M5 35V25h9M16 20l4-4 4 4-4 4z',
  list: 'M3 9l4-4 4 4-4 4zM3 20l4-4 4 4-4 4zM3 31l4-4 4 4-4 4zM16 9h20M16 20h15m-15 11h20',
  swords: 'M7 5l7 2 17 20-4 4L7 12zM24 34l10-10m-5 5 7 7m-2-3-2 2M5 35l11-11m-9 0 9 9M23 14l6-7 7-2-2 7-8 6',
  peaks: 'M2 30l10-17 5 8L26 6l12 24zM12 30l6-10m2-3 5 3 2-4 5 2M7 35h26',
  film: 'M3 6h34v28H3zM3 12h34M3 28h34M10 6v6m7-6v6m7-6v6m7-6v6M10 28v6m7-6v6m7-6v6m7-6v6M17 16l7 4-7 4z',
  screen: 'M3 6h34v23H3zM13 35h14m-7-6v6M8 15v-4h6m12 13h6v-5',
  speed: 'M5 30a17 17 0 1 1 30 0H5zM16 29a5 5 0 1 1 8 0M20 20l9-9m-9-2v4M8 19l4 1m16 0 4-1M11 12l3 3',
  layers: 'm3 12 17-9 17 9-17 9zM3 20l17 9 17-9M3 28l17 9 17-9',
  disc: 'M3 20a17 17 0 1 0 34 0 17 17 0 1 0-34 0M15 20a5 5 0 1 0 10 0 5 5 0 1 0-10 0M8 19a12 12 0 0 1 12-11M32 21a12 12 0 0 1-12 11M9 27l4-3m18-11-4 3',
  audio: 'M3 17v6m6-12v18m6-24v30m6-22v14m6-19v24m6-18v12m5-8v4',
  pad: 'M5 13c2-6 6-5 11-3h8c5-2 9-3 11 3l3 15c1 5-3 7-7 3l-6-6H15l-6 6c-4 4-8 2-7-3zM12 13v8m-4-4h8m10 3h1m2-6h1',
  sliders: 'M3 9h7m6 0h21M3 20h21m6 0h7M3 31h11m6 0h17M10 9l3-3 3 3-3 3zM24 20l3-3 3 3-3 3zM14 31l3-3 3 3-3 3z',
  text: 'M4 13V6h23v7M15 6v26m-6 0h12m1-11v-4h14v4m-7-4v16m-4 0h8',
  cursor: 'M6 4l28 13-12 4 9 12-5 4-9-13-7 9zM25 7l4-4m2 8 5-2',
  drive: 'M3 24l5-17h24l5 17v9H3zM3 24h34m-27 5h2m4 0h2M20 9v10m-5-5 5 5 5-5'
};

const ice = '#79e1ff', warm = '#ffbd72', ink = '#dff7ff';
const dots = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');

function line(x, y, endX, endY, color = ice, width = 1, extra = '') {
  return `<path d="M${x} ${y}L${endX} ${endY}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
}

function orb(x, y, radius, color, fill = 'none', extra = '') {
  return `<circle cx="${x}" cy="${y}" r="${radius}" stroke="${color}" fill="${fill}" ${extra}/>`;
}

function label(x, y, text, size = 13, color = ink, extra = '') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${extra}>${text}</text>`;
}

function diamond(x, y, r, color = ice) {
  return `<g transform="translate(${x} ${y}) scale(${r / 10})" fill="${color}">
    <path d="M0 -10 8 0 0 10 -8 0Z"/>
    <path d="M0 -10V0L-8 0Z" fill="#fff" opacity=".7"/>
    <path d="M0 0V10L-8 0Z" fill="#000c23" opacity=".6"/>
    <path d="M0 0H8L0 10Z" fill="#002338" opacity=".32"/>
  </g>`;
}

function ticks(cx, cy, r, count, length, interval, color = ice) {
  return dots(count, i => {
    const angle = i * Math.PI * 2 / count;
    const x = Math.sin(angle), y = -Math.cos(angle), major = i % interval === 0;
    const inner = r - (major ? length : 3);
    return line(cx + r*x, cy + r*y, cx + inner*x, cy + inner*y, color,
      major ? 1.6 : .7, major ? 'opacity=".87"' : 'opacity=".4"');
  });
}

function twinkle(x, y, r) {
  return `<path transform="translate(${x} ${y}) scale(${r})" fill="#c6edff" opacity=".86"
    d="M0 -1 .15 -.15 1 0 .15 .15 0 1 -.15 .15 -1 0 -.15 -.15Z"/>`;
}

const background = `<defs>
    <pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse">
    <path d="M0 12V0H12" fill="none" stroke="#85caf3" stroke-width=".6" opacity=".26"/>
    </pattern>
    <linearGradient id="glaze" x1=".15" y1="0" x2=".65" y2="1">
    <stop stop-color="#ceffff"/>
    <stop offset=".48" stop-color="#42cee8"/>
    <stop offset="1" stop-color="#166da1"/>
    </linearGradient>
    <linearGradient id="slate" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#23628a"/>
    <stop offset="1" stop-color="#071626"/>
    </linearGradient>
    <radialGradient id="haze">
    <stop stop-color="#287eaa" stop-opacity=".34"/>
    <stop offset="1" stop-color="#0b2f52" stop-opacity="0"/>
    </radialGradient>
    </defs>
    <rect width="360" height="270" fill="url(#haze)"/>` +
  dots(76, i => orb(11 + i*83 % 337, 10 + (i*53 + i*i) % 242, i % 6 === 0 ? 1.15 : .55,
    'none', '#bbe9fc', `opacity="${(i % 7 + 1) / 11}"`));

function minimap(two, tr) {
  const steps = [
    [0,62,80], [121,62,59], [252,62,108], [72,113,202], [307,113,53],
    [0,164,124], [159,164,57], [258,164,102], [0,216,91], [119,216,174], [319,216,41]
  ];
  function slab([x, y, width]) {
    return `<g transform="translate(${x} ${y})">
      <path d="M0 0H${width}v15h-8l-3 5-5-5H4L0 8Z" fill="url(#slate)"/>
      ${line(0, 0, width, 0, '#9ce5fa', 2)}${line(0, 4, width, 4, '#5198bd')}
      ${dots(Math.floor(width / 12), i => line(5 + i*12, 6, 5 + i*12, 10 + i%5, '#266288'))}
    </g>`;
  }
  function ladder(x, y) {
    return `<g transform="translate(${x} ${y})" stroke="#4f91a5" stroke-width="1.6">
      <path d="M0 0v51M12 0v51"/>${dots(6, i => line(0, 6 + i*8, 12, 6 + i*8, '#5095a4', 1.4))}
    </g>`;
  }
  function pin(x, y, type) {
    const color = { item: '#fdcf62', key: '#b2f085', enemy: '#ff777d' }[type];
    const symbol = {
      item: orb(0, 0, 3, 'none', color),
      key: diamond(0, 0, 5.2, color),
      enemy: `<path d="M-3 -3 3 3M3 -3 -3 3" stroke="${color}" stroke-width="2"/>`
    };
    return `<g transform="translate(${x} ${y})">
      <circle r="11" fill="${color}" opacity=".08"/>
      <circle r="6.6" fill="#04162b" stroke="${color}" opacity=".88"/>${symbol[type]}
    </g>`;
  }
  function player(x, y, color, name) {
    return `<g transform="translate(${x} ${y})">
      ${orb(0, 0, 12, color, 'none', 'opacity=".4"')}${orb(0, 0, 5, '#071928', color)}
      <path d="M-5-19h10L0-13Z" fill="${color}"/>${label(0, -23, name, 12, color, 'font-weight="700"')}
    </g>`;
  }
  return `<rect width="360" height="233" fill="url(#mesh)"/>
    <path fill="#2073a3" opacity=".17" d="M0 76H50V97H0ZM198 127H232V152H198ZM12 179H49V216H12ZM289 77H360V90H289ZM263 177H280V216H263Z"/>
    ${ladder(150, 62)}${ladder(76, 113)}${ladder(269, 164)}${steps.map(slab).join('')}
    <path d="M301 61V35q9-13 18 0v26ZM303 41h14m-9 0V59m5-18V59" fill="#d39a4133" stroke="#fdb664" stroke-width="1.6"/>
    ${pin(42, 49, 'item')}${pin(207, 100, 'enemy')}${pin(244, 100, 'enemy')}
    ${pin(143, 203, 'item')}${pin(306, 150, 'key')}${pin(58, 202, 'enemy')}
    ${player(181, 151, '#fff', two ? tr('P1', 'J1') : tr('You', 'Tú'))}
    ${two ? player(109, 100, warm, tr('P2', 'J2')) : ''}
    <rect y="236" width="360" height="34" fill="#04111f"/>${line(0, 236, 360, 236, '#244654')}
    ${pin(36, 253, 'item')}${label(66, 258, tr('Item', 'Objeto'))}
    ${pin(140, 253, 'key')}${label(170, 258, tr('Key', 'Llave'))}
    ${pin(240, 253, 'enemy')}${label(282, 258, tr('Enemy', 'Enemigo'))}`;
}

function worlds(separate, tr) {
  const left = separate ? 86 : 121, right = 360 - left;
  function planet(x, r, color) {
    return orb(x, 127, r, color, '#062036', 'stroke-opacity=".67"') +
      orb(x, 127, r - 6, color, 'none', 'stroke-opacity=".4" stroke-dasharray="2 7"') +
      `<ellipse cx="${x}" cy="127" rx="${r * .58}" ry="${r}" fill="none" stroke="${color}" opacity=".23"/>
       <ellipse cx="${x}" cy="127" rx="${r}" ry="${r * .44}" fill="none" stroke="${color}" opacity=".29"/>` +
      ticks(x, 127, r + 10, 48, 6, 6, color);
  }
  function token(x, color, name) {
    return orb(x, 127, 29, 'none', color, 'opacity=".09"') + orb(x, 127, 22, color, '#0c2438') +
      diamond(x, 127, 16, color) + label(x, 171, name, 14, color, 'font-weight="700"');
  }
  const paths = separate
    ? planet(left, 58, ice) + planet(right, 58, warm) +
      `<path fill="none" stroke="#87e7fb" stroke-width="1.6" stroke-dasharray="4 5" d="M86 98Q180 -6 274 98M86 156Q180 260 274 156"/>
       <path d="m200 44 8 7-11 3m-36 157-8-7 11-3" fill="#c8f9ff"/>` + diamond(181, 47, 9, warm) + diamond(182, 206, 9)
    : planet(180, 100, ice) + line(left, 127, right, 127, '#d8faff', 1.6) +
      diamond(180, 127, 13) + diamond(180, 16, 6) + diamond(180, 239, 6);
  return twinkle(320, 39, 6) + twinkle(42, 189, 4) + twinkle(60, 43, 3) + paths +
    token(left, ice, tr('P1', 'J1')) + token(right, warm, tr('P2', 'J2'));
}

function imports(index, tr) {
  const edition = [
    [28, tr('N64 · USA Rev. 2', 'N64 · EE. UU. Rev. 2')],
    [33, 'PC · GOG'],
    [33, tr('PS1 · USA v1.1', 'PS1 · EE. UU. v1.1')],
    [null, tr('Custom package', 'Paquete propio')]
  ];
  const [count, source] = edition[index];
  const columns = count === 28 ? 7 : 11;
  const width = columns === 7 ? 16 : 11.4;
  const gems = count ? dots(count, i => {
    const x = 258 + (i % columns - (columns - 1) / 2) * width;
    return diamond(x, 159 + Math.floor(i / columns) * 13.4, columns === 7 ? 5.5 : 4.6, i % 2 ? ice : '#a5eaff');
  }) : line(249, 163, 267, 163, ice, 2) + line(258, 154, 258, 172, ice, 2);
  const shape = '<path d="M0 12 12 0H109L121 12V141L109 153H12L0 141Z" stroke-width="1.35"/>';
  const file = (x, y, angle) => `<g transform="translate(${x} ${y}) rotate(${angle} 60 75)" stroke="#387e98" fill="#0c293d">${shape}</g>`;
  const bust = `<g transform="translate(33 40)">
    <path d="M5 96 14 78 45 65 46 54 38 46 34 24 39 10 55 2 72 10 77 24 73 46 65 54 66 65 97 78 106 96 55 109Z" fill="url(#glaze)" stroke="#99eeff"/>
    <path d="M55 2 39 10 34 24 55 18ZM34 24 38 46 55 43 43 34ZM55 18V43L66 34 77 24ZM46 54 45 65 55 72 65 54 55 60ZM14 78 45 65 32 80 5 96ZM55 109 66 65 97 78 74 82Z" fill="#175f85"/>
    <path d="M39 10 43 34 55 18ZM55 43 73 46 55 60ZM45 65 32 80 55 109ZM97 78 74 82 106 96Z" fill="#c6f5ff" opacity=".63"/>
    <path d="M38 46 55 60 73 46 66 34 43 34 38 46M45 65 55 72 66 65M55 60V34L34 24" fill="none" stroke="#91dff8" opacity=".85"/>
    </g>`;
  return `<rect width="360" height="270" fill="url(#mesh)" opacity=".38"/>
    ${twinkle(313, 33, 5)}${twinkle(37, 24, 4)}${twinkle(165, 42, 3)}
    <g transform="translate(0 27)">${count ? file(21, 15, -12) + file(33, 24, -6) : ''}
      <g transform="translate(28 32)" stroke="#79dff6" fill="#061c2d">${shape}
        <path fill="url(#haze)" d="M5 5H116V147H5Z"/>
        <path d="M9 19V10H20M102 10H113V19M9 134V143H20M101 143H112V134"/>
      </g>
      ${bust}${line(52, 160, 125, 160, '#428ea4')}${diamond(88, 160, 7)}
    </g>
    ${label(258, 91, count ?? '.soul', count ? 67 : 44, ink, 'class="number"')}
    ${label(258, 130, count ? tr('fighters', 'luchadores') : tr('Custom fighter', 'Personaje propio'), 16, ice)}
    ${gems}${label(180, 247, source, 14, '#c3d8e8')}`;
}

function replay(index, tr) {
  const seconds = [30, 15, 7.5][index], span = seconds / 30, angle = 2 * Math.PI * span;
  const ring = orb(180, 127, 91, '#204c63', 'none', 'stroke-width="4"') +
    orb(180, 127, 91, ice, 'none', `transform="rotate(-90 180 127)" stroke-width="4" pathLength="100" stroke-dasharray="${100 * span} 100"`) +
    orb(180 + 91 * Math.sin(angle), 127 - 91 * Math.cos(angle), 6, ice, ink, 'class="glint"');
  const wave = dots(53, i => {
    const x = 24 + i * 6, r = 4 + Math.cos(i) * 2 + Math.sin(i * 8.8) ** 4 * 15;
    return line(x, 128 - r, x, 128 + r, ice, 2, 'opacity=".28"');
  });
  const duration = tr(String(seconds), String(seconds).replace('.', ',')) + ' s';
  return wave + orb(180, 127, 113, '#276a89', '#071827') + orb(180, 127, 87, 'none', 'url(#haze)') +
    ticks(180, 127, 105, 60, 12, 5) + ring + '<path d="M174 66 190 76 174 86Z" fill="#9eeaff"/>' +
    label(180, 139, duration, 56, ink, 'class="number"') +
    label(180, 175, tr('Clip length', 'Duración'), 14, ice) +
    label(180, 255, tr('Training speed', 'Velocidad de práctica'), 13, '#b3d3e7');
}

function widescreen(wide, tr) {
  const width = wide ? 328 : 246, x = (360 - width) / 2;
  const rect = `x="${x}" y="40" width="${width}" height="184.5"`;
  const image = 'x="16" y="40" width="328" height="184.5" preserveAspectRatio="xMidYMid slice"';
  return `<clipPath id="viewport"><rect ${rect}/></clipPath>
    <image ${image} opacity=".18"/><image ${image} clip-path="url(#viewport)"/>
    <rect ${rect} fill="none" stroke="#9bdbf2"/>
    ${line(x, 26, 360-x, 26, '#4e98af')}${diamond(x, 26, 4)}${diamond(360-x, 26, 4)}
    <rect x="148" y="9" width="64" height="30" fill="#051523"/>
    ${label(180, 31, wide ? '16:9' : '4:3', 14)}
    ${label(180, 250, wide ? tr('Wide view', 'Vista panorámica') : tr('Original view', 'Vista original'), 14, ice)}`;
}

function keycap(x, y, width, text) {
  return `<g transform="translate(${x} ${y})">
    <rect x="${-width/2}" y="-16" width="${width}" height="35" rx="4" fill="#26506a" stroke="#4c91b2"/>
    <rect x="${-width/2}" y="-19" width="${width}" height="34" rx="4" fill="#112c41" stroke="${ice}"/>
    ${label(0, 3, text, 14, ice, 'font-weight="700"')}
  </g>`;
}

function gamepad() {
  const buttons = [[247, 68, 'Y', warm], [247, 109, 'A', '#91e4bf'], [226, 89, 'X', ice], [268, 89, 'B', '#fda293']];
  return `<path d="M67 76C77 27 98 22 147 46H213C263 22 283 27 293 76L309 151Q311 192 283 181L232 135H128L77 181Q49 192 51 151Z" fill="url(#slate)" stroke="#82d8fa" stroke-width="2"/>
    <path d="M90 83h14V69h14V83h14v14h-14v14h-14V97H90Z" stroke="#9cbcc9" fill="#071826"/>` +
    orb(150, 111, 16, '#71bbd9', '#092034') + orb(210, 111, 16, ice, '#092034') +
    orb(150, 111, 10, '#49687c') + orb(210, 111, 12, ice) + label(210, 115, 'RS', 11) + diamond(180, 72, 10) +
    buttons.map(([x, y, name, color]) => orb(x, y, 9.5, color, '#081827') + label(x, y+4, name, 11, color)).join('') +
    keycap(110, 35, 46, 'LT') + keycap(250, 35, 46, 'RT');
}

function keyboard() {
  const keys = dots(4, row => dots(10, column => {
    const x = 45 + column * 27 + [0, 0, 5, 13][row], y = 43 + row * 35;
    const key = { '0-5': 'F6', '2-2': 'D', '3-2': 'C' }[row + '-' + column];
    if (key) return `<g transform="translate(${x + 11} ${y + 12}) scale(.85)">${keycap(0, 0, 30, key)}</g>`;
    return `<rect x="${x}" y="${y}" width="22" height="24" rx="3" fill="#103049" stroke="#336684"/>`;
  }));
  return '<rect x="30" y="28" width="300" height="159" rx="7" fill="#081827" stroke="#5794ae"/>' + keys;
}

function controls(usePad, tr) {
  const keys = usePad ? ['LT', 'RT', 'RS'] : ['C', 'D', 'F6'];
  const actions = [tr('Turn', 'Girar'), tr('Use', 'Usar'), tr('Replay', 'Repetición')];
  return (usePad ? gamepad() : keyboard()) + keys.map((key, i) =>
    label(70 + i*110, 219, key, 15, ice, 'font-weight="700"') +
    label(70 + i*110, 241, actions[i], 14)).join('');
}

const illustrations = { campaign: minimap, together: worlds, fighters: imports, practice: replay, picture: widescreen, controls };

// Only local drawing functions and literal labels contribute to the SVG.
export function illustration(topic, index, language) {
  const tr = (en, es) => language === 'es' ? es : en;
  return `<svg viewBox="0 0 360 270" aria-hidden="true" text-anchor="middle">
    ${background}${illustrations[topic](index, tr)}
  </svg>`;
}
