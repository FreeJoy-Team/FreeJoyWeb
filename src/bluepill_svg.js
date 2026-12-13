// Exact 1:1 SVG port of FreeJoyConfiguratorQt/src/widgets/pins/bluepillboard.cpp (210 x 600 design coords).
import { BLUEPILL_LEFT_ROWS, BLUEPILL_RIGHT_ROWS } from './pins_meta.js';
import { PIN_NAMES } from './protocol.js';

function rowLabel(rowDef) {
  return rowDef.type === 'pin' ? PIN_NAMES[rowDef.idx] : rowDef.label;
}

export function buildExactBluePillSvg(activePins = new Set()) {
  const parts = [];
  const mark = (x, y, w, h, text, size, color = '#dbf5ff') =>
    `<text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + size * 0.35).toFixed(1)}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="600" font-family="Segoe UI,system-ui,sans-serif">${text}</text>`;
  const box = (x, y, w, h, r, fill, stroke = 'none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${stroke === 'none' ? 0 : 1}"/>`;

  // PCB base
  parts.push(box(1, 1, 208, 598, 8, 'url(#bpMask)', '#397aac'));

  // Copper traces under solder mask
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 4; ++i) {
      const x = 105 + sign * (15 + 4 * i);
      const end = x + sign * 18;
      parts.push(`<path d="M${x} 58 L${x} ${232 - 4 * i} L${end} ${250 - 4 * i} L${end} ${356 + 4 * i} L${x} ${374 + 4 * i} L${x} 545" fill="none" stroke="rgba(119,207,240,0.16)" stroke-width="1.4"/>`);
    }
  }

  // Side header rails, traces, gold pads, and silkscreen legends (20 rows per side)
  for (const left of [true, false]) {
    const rows = left ? BLUEPILL_LEFT_ROWS : BLUEPILL_RIGHT_ROWS;
    const x = left ? 14 : 196;
    parts.push(box(x - 11, 5, 22, 590, 6, 'rgba(3,12,27,0.55)', '#5188ae'));
    for (let i = 0; i < rows.length; ++i) {
      // Align exact centers with 20 equal rows (rowHeight 26 + gap 4 = 30px -> 600px total)
      const y = 15 + i * 30;
      const sign = left ? 1 : -1;
      const dy = i < 10 ? 1 : -1;
      const rDef = rows[i];
      const isUsed = rDef.type === 'pin' && activePins.has(rDef.idx);
      const traceColor = isUsed ? 'rgba(66,236,211,0.55)' : 'rgba(84,184,231,0.26)';
      parts.push(`<path d="M${x + 11 * sign} ${y + dy * 10} L${x + 34 * sign} ${y + dy * 10} L${x + 58 * sign} ${y + dy * 34} L${x + 58 * sign} ${y + dy * 59}" fill="none" stroke="${traceColor}" stroke-width="${isUsed ? 1.8 : 1.4}"/>`);
      parts.push(`<circle cx="${x + 58 * sign}" cy="${y + dy * 59}" r="2.1" fill="#0d2943" stroke="${traceColor}" stroke-width="1.1"/>`);
      parts.push(box(x - 7.5, y - 7.5, 15, 15, i === 0 ? 2 : 7.5, isUsed ? 'url(#bpRingActive)' : 'url(#bpRing)'));
      parts.push(box(x - 4.5, y - 4.5, 9, 9, 4.5, '#0a1422'));
      parts.push(mark(left ? 26 : 158, y - 10, 26, 20, rowLabel(rDef), 10.5, isUsed ? '#46efd2' : '#dbf5ff'));
    }
  }

  // Micro-USB connector
  parts.push(box(68, 3, 76, 52, 4, 'rgba(3,12,27,0.55)'));
  for (let i = 0; i < 5; ++i) parts.push(`<rect x="${90 + i * 7}" y="48" width="3" height="10" fill="#e6bc6c"/>`);
  parts.push(box(68, 0, 74, 51, 3, 'url(#bpMetalH)', '#4e6072'));
  parts.push(box(65, 0, 80, 7, 2, 'url(#bpMetalV)'));
  parts.push(`<rect x="68" y="7" width="74" height="2" fill="rgba(3,12,27,0.55)"/>`);
  for (const x of [79, 125]) {
    parts.push(box(x, 15, 6, 16, 1, '#243343'));
    parts.push(`<rect x="${x}" y="15" width="6" height="6" fill="#728195"/>`);
    parts.push(`<rect x="${x}" y="43" width="6" height="8" fill="rgba(3,12,27,0.55)"/>`);
  }
  parts.push(mark(87, 15, 36, 20, 'USB', 10, '#516479'));

  // RESET button & BOOT jumpers
  parts.push(mark(49, 79, 46, 18, 'RESET', 10));
  parts.push(box(52, 101, 42, 63, 4, 'rgba(3,12,27,0.55)'));
  parts.push(box(51, 99, 42, 62, 4, 'url(#bpMetalH)'));
  parts.push(box(56, 106, 32, 48, 3, '#39445a'));
  parts.push(box(59, 108, 26, 42, 4, 'url(#bpMetalV)'));
  for (const y of [111, 143]) {
    for (const x of [49, 90]) parts.push(`<rect x="${x}" y="${y}" width="5" height="6" fill="url(#bpMetalV)"/>`);
  }

  parts.push(mark(102, 63, 54, 17, 'BOOT', 10));
  parts.push(box(104, 83, 50, 93, 3, '#0b192c', '#dbf5ff'));
  for (const x of [109, 132]) {
    parts.push(box(x, 89, 17, 54, 2, '#d58a15'));
    parts.push(box(x + 1, 89, 15, 51, 2, '#ffcf46', '#ffe989'));
    parts.push(`<rect x="${x + 3}" y="96" width="11" height="37" fill="#f4ac21"/>`);
    for (const y of [97, 124, 153]) parts.push(`<rect x="${x + 5}" y="${y}" width="7" height="8" fill="url(#bpMetalD)"/>`);
  }
  parts.push(mark(103, 176, 52, 15, '0      1', 10));

  // SMD passives
  for (const y of [199, 215, 381]) {
    for (const x of [60, 85, 110, 135]) {
      parts.push(`<rect x="${x}" y="${y}" width="15" height="7" fill="url(#bpMetalH)"/>`);
      parts.push(`<rect x="${x + 3}" y="${y}" width="9" height="7" fill="${y === 215 ? '#b69976' : '#1d2b37'}"/>`);
    }
  }
  for (const x of [56, 144]) {
    for (const y of [239, 264, 333, 358]) {
      parts.push(`<rect x="${x}" y="${y}" width="9" height="15" fill="url(#bpMetalV)"/>`);
      parts.push(`<rect x="${x}" y="${y + 3}" width="9" height="9" fill="#b39573"/>`);
    }
  }

  // STM32F103C8T6 LQFP48 processor (rotated -45 deg, 48 leads)
  const leads = [];
  for (let side = 0; side < 4; ++side) {
    const rot = side * 90;
    let s = `<g transform="rotate(${rot})">`;
    for (let i = 0; i < 12; ++i) {
      const lx = (-32 + i * 5.6).toFixed(1);
      s += `<rect x="${lx}" y="35" width="3.2" height="13" fill="url(#bpMetalV)"/>`;
    }
    s += '</g>';
    leads.push(s);
  }
  parts.push(`
    <g transform="translate(105 302) scale(0.96) rotate(-45)">
      ${leads.join('')}
      ${box(-36, -36, 73, 74, 3, '#080f19')}
      ${box(-36, -36, 72, 72, 3, 'url(#bpChip)', '#0b111c')}
      ${box(-30, -30, 6, 6, 3, 'rgba(3,12,27,0.55)', '#4a5460')}
      ${mark(-36, -20, 72, 21, 'STM32', 14, '#dbf5ff')}
      ${mark(-36, 0, 72, 15, 'F103C8T6', 10, '#afbfce')}
    </g>
  `);

  // Lower board: 8.000 MHz crystal, 32kHz RTC crystal, PC13 & PWR LEDs, SWD header
  parts.push(box(53, 400, 106, 53, 26, 'rgba(3,12,27,0.55)'));
  parts.push(box(52, 397, 106, 52, 26, 'url(#bpMetalV)', '#dbf5ff'));
  parts.push(box(56, 401, 98, 44, 22, 'url(#bpMetalD)', '#617284'));
  parts.push(mark(62, 410, 86, 24, '8.000', 12, '#526378'));
  parts.push(box(66, 458, 78, 22, 2, '#15212f', '#dbf5ff'));
  parts.push(box(70, 461, 70, 16, 8, '#2c3643'));

  for (const x of [70, 140]) {
    parts.push(box(x - 10, 494, 20, 12, 2, 'url(#bpMetalH)'));
    parts.push(box(x - 6, 494, 12, 12, 2, x === 70 ? '#42dcaf' : '#ff657e'));
    parts.push(`<rect x="${x - 4}" y="495" width="8" height="2" fill="rgba(255,255,255,0.6)"/>`);
  }
  parts.push(mark(49, 507, 42, 15, 'PC13', 10));
  parts.push(mark(119, 507, 42, 15, 'PWR', 10));

  const swd = ['3V3', 'SWD', 'SWC', 'GND'];
  for (let i = 0; i < 4; ++i) {
    const x = 53 + 26 * i;
    parts.push(box(x, 537, 26, 26, 4, '#101926', '#354658'));
    parts.push(`<rect x="${x + 9}" y="546" width="8" height="8" fill="#efc677"/>`);
    parts.push(`<rect x="${x + 10}" y="547" width="5" height="5" fill="#fff2c2"/>`);
    parts.push(mark(x, 565, 26, 18, swd[i], 10));
  }

  return `
  <svg class="bp-svg" viewBox="0 0 210 600" xmlns="http://www.w3.org/2000/svg" aria-label="STM32F103C8T6 Blue Pill">
    <defs>
      <linearGradient id="bpMask" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#165589"/>
        <stop offset="45%" stop-color="#123c68"/>
        <stop offset="100%" stop-color="#092843"/>
      </linearGradient>
      <linearGradient id="bpMetalH" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#687b90"/><stop offset="9%" stop-color="#c0ceda"/>
        <stop offset="28%" stop-color="#edf4fb"/><stop offset="72%" stop-color="#9cacbf"/>
        <stop offset="94%" stop-color="#d7e1ea"/><stop offset="100%" stop-color="#8194a9"/>
      </linearGradient>
      <linearGradient id="bpMetalV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#687b90"/><stop offset="9%" stop-color="#c0ceda"/>
        <stop offset="28%" stop-color="#edf4fb"/><stop offset="72%" stop-color="#9cacbf"/>
        <stop offset="94%" stop-color="#d7e1ea"/><stop offset="100%" stop-color="#8194a9"/>
      </linearGradient>
      <linearGradient id="bpMetalD" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#687b90"/><stop offset="9%" stop-color="#c0ceda"/>
        <stop offset="28%" stop-color="#edf4fb"/><stop offset="72%" stop-color="#9cacbf"/>
        <stop offset="94%" stop-color="#d7e1ea"/><stop offset="100%" stop-color="#8194a9"/>
      </linearGradient>
      <linearGradient id="bpChip" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#384251"/><stop offset="100%" stop-color="#121923"/>
      </linearGradient>
      <linearGradient id="bpRing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff0b0"/><stop offset="100%" stop-color="#c78d36"/>
      </linearGradient>
      <linearGradient id="bpRingActive" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#99f6e4"/><stop offset="100%" stop-color="#14b8a6"/>
      </linearGradient>
    </defs>
    ${parts.join('')}
  </svg>`;
}
