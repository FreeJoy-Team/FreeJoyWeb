// Exact 1:1 port of FreeJoyConfiguratorQt/src/widgets/pins/pinwiring.cpp and src/widgets/helpdiagrams.cpp.

function escXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------- Pin wiring diagrams (pinwiring.cpp) ----------
const W_ACTIVE = '#46efd2';
const W_SIGNAL = '#98bfff';
const W_SUPPLY = '#ffbc70';
const W_GROUND = '#b1bdcf';

function wLabel(x, y, text, color) {
  return `<text x='${x}' y='${y + 5}' fill='${color}'>${escXml(text)}</text>`;
}

function wTerminal(x, y, name, color) {
  return `<rect x='${x - 31}' y='${y - 13}' width='62' height='26' rx='6' fill='#192538' stroke='${color}'/>` +
    wLabel(x, y, name, color);
}

function wWire(x, y, end, color) {
  return `<path d='M${x} ${y}H${end}' stroke='${color}' stroke-width='2'/>`;
}

function wModule(name, lines, separatePower = true) {
  let y = 44;
  let result =
    `<rect x='14' y='7' width='98' height='${37 + lines.length * 22}' rx='8' fill='#172539' stroke='#364960'/>` +
    `<rect x='224' y='7' width='102' height='${37 + lines.length * 22}' rx='8' fill='#172539' stroke='#364960'/>` +
    wLabel(63, 23, 'FreeJoy', '#e7edf7') +
    wLabel(275, 23, name, '#e7edf7');
  for (const line of lines) {
    const color = line.color || W_SIGNAL;
    result += wLabel(63, y, line.from, color) + wLabel(275, y, line.to, color);
    result += wWire(112, y, 224, color);
    result += `<circle cx='112' cy='${y}' r='3.5' fill='${color}'/>` +
      `<circle cx='224' cy='${y}' r='3.5' fill='${color}'/>`;
    y += 22;
  }
  return { body: result, height: 51 + 22 * lines.length, separatePower };
}

function pinCircuit(type, pin) {
  const gnd = { from: 'GND', to: 'GND', color: W_GROUND };
  const vcc = { from: '3.3 V', to: 'VCC', color: W_SUPPLY };
  const cs = { from: pin, to: 'CS', color: W_ACTIVE };
  const clock = { from: 'B3', to: 'SCK', color: W_SIGNAL };
  const data = { from: 'B5', to: 'DATA', color: W_SIGNAL };
  const gen = { from: 'B6', to: 'CLK / GEN', color: W_SIGNAL };
  const mosi = { from: 'B5', to: 'MOSI', color: W_SIGNAL };
  const miso = { from: 'B4', to: 'MISO', color: W_SIGNAL };

  switch (type) {
    case 1: // BUTTON_GND
    case 2: // BUTTON_VCC
    case 3: // BUTTON_ROW
    case 4: { // BUTTON_COLUMN
      const matrix = type === 3 || type === 4;
      const end = type === 2 ? W_SUPPLY : matrix ? W_SIGNAL : W_GROUND;
      const name = type === 2 ? '3.3 V' : matrix ? 'COL' : 'GND';
      return {
        body: wTerminal(46, 49, type === 4 ? 'ROW' : pin, type === 4 ? W_SIGNAL : W_ACTIVE) +
          wTerminal(294, 49, type === 4 ? pin : name, type === 4 ? W_ACTIVE : end) +
          wWire(77, 49, 119, W_GROUND) +
          wWire(165, 49, 263, W_GROUND) +
          `<g stroke='#edf4ff' stroke-width='3' stroke-linecap='round' fill='#101724'>` +
          `<path d='M119 49L159 27'/><circle cx='119' cy='49' r='4'/><circle cx='165' cy='49' r='4'/></g>` +
          (matrix
            ? `<path fill='#ffbc70' d='M224 38V60L204 49Z'/><path stroke='#ffbc70' stroke-width='3' d='M204 37V61'/>`
            : ''),
        height: 92,
        separatePower: false,
      };
    }
    case 5: // AXIS_ANALOG
      return {
        body: wTerminal(46, 60, pin, W_ACTIVE) +
          wTerminal(294, 22, '3.3 V', W_SUPPLY) +
          wTerminal(294, 98, 'GND', W_GROUND) +
          `<g stroke-width='2' fill='none'>` +
          `<path stroke='#ffbc70' d='M263 22H175V32'/>` +
          `<path stroke='#b1bdcf' d='M263 98H175V88'/>` +
          `<rect x='166' y='32' width='18' height='56' stroke='#e7edf7'/>` +
          `<path stroke='#46efd2' d='M77 60H156'/></g>` +
          `<path fill='#46efd2' d='M166 60L152 53V67Z'/>` +
          wLabel(219, 60, '10 kΩ', W_GROUND),
        height: 120,
        separatePower: false,
      };
    case 21: // LED_PWM
    case 22: // LED_SINGLE
    case 23: // LED_ROW
    case 24: { // LED_COLUMN
      const column = type === 24;
      const row = type === 23;
      return {
        body: wTerminal(46, 51, column ? 'ROW' : pin, column ? W_SIGNAL : W_ACTIVE) +
          wTerminal(294, 51, row ? 'COL' : column ? pin : 'GND', row ? W_SIGNAL : column ? W_ACTIVE : W_GROUND) +
          wWire(77, 51, 263, W_GROUND) +
          `<path fill='#46efd2' d='M123 39V63L145 51Z'/>` +
          `<path stroke='#46efd2' stroke-width='3' d='M145 38V64'/>` +
          `<path stroke='#46efd2' stroke-width='1.8' fill='none' d='M132 34l11 -11h-6m6 0v6M144 34l11 -11h-6m6 0v6'/>` +
          `<rect x='182' y='43' width='42' height='16' stroke='#ffbc70' stroke-width='2' fill='#101724'/>` +
          wLabel(203, 29, 'R', W_SUPPLY) +
          wLabel(117, 72, '+', W_ACTIVE) +
          wLabel(151, 72, '−', W_GROUND),
        height: 92,
        separatePower: false,
      };
    }
    case 29: // LED_RGB_WS2812B
    case 30: { // LED_RGB_PL9823
      const strip = wModule(
        type === 29 ? 'WS2812B' : 'PL9823',
        [{ from: '5 V', to: '5 V', color: W_SUPPLY }, { from: pin, to: 'DIN', color: W_ACTIVE }, gnd],
        false,
      );
      strip.body +=
        `<path stroke='#ffbc70' stroke-width='2' d='M157 44V66'/>` +
        `<circle cx='157' cy='44' r='3' fill='#ffbc70'/>` +
        `<circle cx='157' cy='66' r='3' fill='#46efd2'/>` +
        `<rect x='151' y='48' width='12' height='14' fill='#101724' stroke='#ffbc70'/>` +
        wLabel(190, 54, '1 kΩ', W_SUPPLY);
      return strip;
    }
    case 19: // SHIFT_REG_LATCH
    case 20: // SHIFT_REG_DATA
    case 28: // SHIFT_REG_CLK
      return wModule('74HC165', [
        vcc,
        { from: type === 19 ? pin : 'LATCH', to: 'SH/LD', color: type === 19 ? W_ACTIVE : W_SIGNAL },
        { from: type === 28 ? pin : 'CLK', to: 'CLK', color: type === 28 ? W_ACTIVE : W_SIGNAL },
        { from: type === 20 ? pin : 'DATA', to: 'QH', color: type === 20 ? W_ACTIVE : W_SIGNAL },
        gnd,
      ], false);
    case 13: // MCP3201_CS
      return wModule('MCP3201', [cs, { from: 'B3', to: 'CLK' }, { from: 'B4', to: 'DOUT' }, gnd]);
    case 14: // MCP3202_CS
    case 15: // MCP3204_CS
    case 16: // MCP3208_CS
      return wModule(
        type === 14 ? 'MCP3202' : type === 15 ? 'MCP3204' : 'MCP3208',
        [cs, { from: 'B3', to: 'CLK' }, { from: 'B4', to: 'DOUT' }, { from: 'B5', to: 'DIN' }, gnd],
      );
    case 17: // MLX90393_CS
    case 18: // AS5048A_CS
    case 27: // MLX90363_CS
      return wModule(
        type === 18 ? 'AS5048A' : type === 27 ? 'MLX90363' : 'MLX90393',
        [cs, clock, miso, mosi, gnd],
      );
    case 11: // TLE5011_CS
      if (pin === 'B6') {
        return wModule('TLE5011', [{ from: 'CS', to: 'CS' }, clock, data, { from: pin, to: 'CLK / GEN', color: W_ACTIVE }, gnd]);
      }
      return wModule('TLE5011', [cs, clock, data, gen, gnd]);
    case 12: // TLE5012_CS
      return wModule('TLE5012B', [cs, clock, data, gnd]);
    case 10: // TLE5011_GEN
      return wModule('TLE5011', [{ from: 'CS', to: 'CS' }, clock, data, { from: pin, to: 'CLK / GEN', color: W_ACTIVE }, gnd]);
    case 7: // SPI_SCK
    case 8: // SPI_MOSI
    case 9: // SPI_MISO
      return wModule('SPI', [
        { from: 'CS', to: 'CS' },
        { from: 'B3', to: 'SCK', color: type === 7 ? W_ACTIVE : W_SIGNAL },
        { from: 'B4', to: 'MISO', color: type === 9 ? W_ACTIVE : W_SIGNAL },
        { from: 'B5', to: 'MOSI', color: type === 8 ? W_ACTIVE : W_SIGNAL },
        gnd,
      ]);
    case 25: // I2C_SCL
    case 26: // I2C_SDA
      return wModule('AS5600', [
        vcc,
        { from: 'B10', to: 'SCL', color: type === 25 ? W_ACTIVE : W_SIGNAL },
        { from: 'B11', to: 'SDA', color: type === 26 ? W_ACTIVE : W_SIGNAL },
        gnd,
      ], false);
    case 6: // FAST_ENCODER
      return wModule('A / B', [
        { from: 'A8', to: 'A', color: pin === 'A8' ? W_ACTIVE : W_SIGNAL },
        { from: 'A9', to: 'B', color: pin === 'A9' ? W_ACTIVE : W_SIGNAL },
        gnd,
      ]);
    case 31: // UART_TX
      return wModule('ESP32-C3', [{ from: 'A9 · TX', to: 'GPIO20 · RX', color: W_ACTIVE }, gnd]);
    default:
      return null;
  }
}

export function pinWiring(type, pin = 'PIN') {
  const res = pinCircuit(type, pin);
  if (!res || !res.body) return null;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 ${res.height}' ` +
    `font-size='13' font-weight='600' text-anchor='middle' font-family='Segoe UI,system-ui,sans-serif'>` +
    `${res.body}</svg>`;
  return { svg, separatePower: res.separatePower };
}

// ---------- Feature diagrams (helpdiagrams.cpp) ----------
const D_BLUE = '#86baff';
const D_TEAL = '#42ecd3';
const D_MUTED = '#70859e';

function dLine(path, color = D_TEAL, width = 2) {
  return `<path d='${path}' stroke='${color}' stroke-width='${width}'/>`;
}
function dLabel(x, y, text, color = '#e3ecff') {
  return `<text x='${x}' y='${y}' fill='${color}' font-size='13' font-weight='600' text-anchor='middle' font-family='Segoe UI,system-ui,sans-serif'>${escXml(text)}</text>`;
}
function dDot(x, y, color, r = 5) {
  return `<circle cx='${x}' cy='${y}' r='${r}' fill='${color}'/>`;
}
function dBox(x, y, w, h, color = '#24334a') {
  return `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='5' fill='${color}'/>`;
}

function dWaveforms(output, input = 'M62 36H104V14H164V36H216V14H276V36H318', a = 'IN', b = 'OUT') {
  let grid = '';
  for (const x of [104, 164, 216, 276]) grid += dLine(`M${x} 9v82`, '#2c394f', 1);
  return grid + dLabel(31, 30, a, D_BLUE) + dLabel(31, 78, b, D_TEAL) + dLine(input, D_BLUE) + dLine(output);
}

function dGraph(path) {
  let grid = '';
  for (let i = 0; i <= 8; ++i) grid += dLine(`M${42 + i * 33} 12V84`, '#26354b', 1);
  for (let i = 0; i <= 4; ++i) grid += dLine(`M42 ${12 + i * 18}h264`, '#26354b', 1);
  return grid + dLine('M42 84L306 12', D_MUTED, 1) + dLine(path) +
    dLabel(22, 18, '+') + dLabel(22, 53, '0') + dLabel(22, 87, '−');
}

function dLeds(type) {
  const rainbow = ['#ff636a', '#ffae58', '#ffe072', '#8af58d', '#3de6dd', '#61adff', '#9284ff', '#ee84ff'];
  let strip = '';
  for (let i = 0; i < 8; ++i) {
    const x = 30 + 40 * i;
    strip += dBox(x - 15, 15, 30, 30);
    strip += dDot(x, 30, type === 'Rainbow' ? rainbow[i] : rainbow[Math.floor(i / 2) * 2], 9);
    if (type === 'Flow') {
      strip += dBox(x - 15, 60, 30, 30) + dDot(x, 75, rainbow[Math.floor(((i + 7) % 8) / 2) * 2], 9);
      if (i < 7) strip += dLine(`M${x + 9} 44l22 16h-7m7 0v-7`, D_MUTED, 1);
    } else {
      strip += dLabel(x, 70, String(i + 1));
    }
  }
  return strip;
}

function dTransfer(type) {
  const device = type === 'Read' || type === 'Write';
  const intoApp = type === 'Read' || type === 'Open';
  let drawing = dBox(215, 15, 104, 70) + dLabel(267, 73, 'FreeJoy');
  drawing += dLine('M241 29h52M241 40h52M241 51h52', D_MUTED);
  drawing += dDot(253, 29, D_TEAL, 4) + dDot(281, 40, D_TEAL, 4) + dDot(264, 51, D_TEAL, 4);
  if (device) {
    drawing += dBox(21, 15, 104, 70) + dLabel(73, 73, 'USB');
    drawing += dLine('M58 25h30v28H58zM47 29h7m-7 10h7m-7 10h7M92 29h7m-7 10h7m-7 10h7', D_BLUE);
    drawing += dBox(66, 32, 14, 14, D_BLUE);
  } else {
    drawing += dBox(21, 15, 104, 70) + dLabel(73, 73, '.cfg');
    drawing += dLine('M61 24h15l9 9v21H61zM76 24v9h9M67 40h12m-12 7h8', D_BLUE);
  }
  return drawing + dLine(intoApp ? 'M140 50H200l-9 -9m9 9l-9 9' : 'M200 50H140l9 -9m-9 9l9 9', D_TEAL, 3);
}

function drawDiagram(type) {
  switch (type) {
    case 'Normal': return dWaveforms('M62 84H104V62H164V84H216V62H276V84H318');
    case 'Inverse': return dWaveforms('M62 62H104V84H164V62H216V84H276V62H318');
    case 'Toggle': return dWaveforms('M62 84H104V62H216V84H318');
    case 'On': return dWaveforms('M62 84H104V62h20V84H216V62h20V84H318');
    case 'Off': return dWaveforms('M62 84H164V62h20V84H276V62h20V84H318');
    case 'Both': return dWaveforms('M62 84H104V62h20V84H164V62h20V84H216V62h20V84H276V62h20V84H318');
    case 'Delay':
      return dWaveforms('M62 84H136V62H276V84H318', 'M62 36H104V14H276V36H318') +
        dLine('M104 50h32m-6 -4l6 4 -6 4', '#ffc470');
    case 'Pulse':
      return dWaveforms('M62 84H104V62H141V84H318', 'M62 36H104V14H276V36H318');
    case 'Blink':
      return dWaveforms('M62 84H104V62h30V84h30V62h30V84h30V62h30V84H318', 'M62 36H104V14H276V36H318');
    case 'Debounce':
      return dWaveforms('M62 84H143V62H298V84H318', 'M62 36H104V14h6V36h7V14h6V36h5V14H276V36h6V14h6V36H318');
    case 'Encoder':
      return dWaveforms('M62 84H134V62H194V84H246V62H306V84H318', 'M62 36H104V14H164V36H216V14H276V36H318', 'A', 'B');
    case 'Pwm':
      return dWaveforms(
        'M62 84H70V62h48V84h16V62h48V84h16V62h48V84h16V62h48V84H318',
        'M62 36H70V14h16V36h48V14h16V36h48V14h16V36h48V14h16V36H318',
        '25%',
        '75%',
      );
    case 'Range':
      return dLine('M26 50H314', D_MUTED, 6) + dLine('M65 50H283', D_TEAL, 6) +
        dDot(65, 50, D_BLUE, 8) + dDot(165, 50, D_TEAL, 8) + dDot(283, 50, D_BLUE, 8) +
        dLabel(65, 30, 'MIN') + dLabel(165, 30, '0') + dLabel(283, 30, 'MAX') +
        dLabel(65, 80, '−100%') + dLabel(283, 80, '+100%');
    case 'Zones':
      return dBox(20, 32, 76, 36) + dBox(100, 32, 123, 36, '#15504e') + dBox(227, 32, 93, 36) +
        dLabel(58, 55, '1') + dLabel(161, 55, '2', D_TEAL) + dLabel(273, 55, '3') +
        dLine('M98 22v56M225 22v56', D_BLUE) + dDot(98, 22, D_BLUE) + dDot(225, 22, D_BLUE);
    case 'Axis': return dGraph('M42 84L306 12') + dDot(207, 39, D_TEAL);
    case 'Reverse': return dGraph('M42 12L306 84');
    case 'Curve':
      return dGraph('M42 84Q86 50 174 48T306 12') +
        dDot(42, 84, D_TEAL) + dDot(174, 48, D_TEAL) + dDot(306, 12, D_TEAL);
    case 'Dead': return dBox(143, 12, 62, 72, '#173a43') + dGraph('M42 84L143 48H205L306 12');
    case 'Scale': return dGraph('M42 66L306 30') + dLabel(269, 59, '50%', D_TEAL);
    case 'Offset': return dGraph('M42 72L306 24') + dLine('M42 36L173 12V84L306 60', D_BLUE);
    case 'Steps': return dGraph('M42 84h33v-9h33v-9h33v-9h33v-9h33v-9h33v-9h33v-9h33v-9');
    case 'Filter':
      return dLine(
        'M24 72l18 -9 14 14 12 -23 10 16 15 -13 14 9 10 -16 16 17 20 -25 12 9 15 -23 14 7 11 -14 15 13 13 -15 12 15 12 -8 16 5 17 -13 12 13 16 -9',
        D_BLUE,
        1,
      ) + dLine('M24 70C145 70 115 61 176 41S262 26 318 26', D_TEAL, 3);
    case 'Plus':
    case 'Minus':
    case 'Equal':
    case 'Mix': {
      const op = type === 'Plus' ? '+' : type === 'Minus' ? '−' : type === 'Equal' ? '= Y' : 'ƒ';
      return dBox(30, 12, 65, 32) + dBox(30, 56, 65, 32) + dBox(240, 33, 72, 34, '#15504e') +
        dLabel(62, 33, 'X', D_BLUE) + dLabel(62, 77, 'Y', D_BLUE) +
        dLine('M95 28H125L151 50M95 72H125L151 50', D_BLUE) +
        dDot(170, 50, '#26394e', 20) + dLabel(170, 55, op) +
        dLine('M190 50H231l-6 -5m6 5l-6 5') + dLabel(276, 55, 'OUT', D_TEAL);
    }
    case 'Pov':
      return dBox(151, 6, 38, 88) + dBox(124, 32, 92, 36) + dDot(170, 50, D_TEAL, 7) +
        dLine('M164 23l6 -6 6 6M164 77l6 6 6 -6M142 44l-6 6 6 6M198 44l6 6 -6 6', D_BLUE);
    case 'Radio':
    case 'Cycle':
      return dDot(74, 50, '#273750', 19) + dDot(170, 50, '#15504e', 19) + dDot(266, 50, '#273750', 19) +
        dLabel(74, 55, '1') + dLabel(170, 55, '2', D_TEAL) + dLabel(266, 55, '3') +
        (type === 'Cycle' ? dLine('M100 50h44l-6 -5m6 5l-6 5M196 50h44l-6 -5m6 5l-6 5M266 75v11H74V75l-5 5m5 -5l5 5', D_BLUE) : '');
    case 'Mapping':
    case 'Shift':
      return dDot(59, 50, '#26394e', 21) + dLabel(59, 55, '1', D_BLUE) +
        dLine('M80 50H132L161 27H236l-6 -5m6 5l-6 5M132 50L161 73H236l-6 -5m6 5l-6 5') +
        dBox(244, 12, 69, 30) + dBox(244, 58, 69, 30) +
        dLabel(278, 32, '№ 5') + dLabel(278, 78, '№ 6') +
        (type === 'Shift' ? dLabel(107, 82, '+ Shift 1', D_BLUE) : '');
    case 'Indicator':
      return dBox(27, 30, 80, 40) + dLabel(67, 55, '№ 5', D_BLUE) +
        dLine('M119 50H216l-7 -7m7 7l-7 7') +
        dDot(247, 50, '#15504e', 20) + dDot(247, 50, D_TEAL, 10) +
        dLabel(294, 55, 'LED');
    case 'Chain':
      return dBox(12, 35, 75, 38) + dBox(135, 35, 70, 38) + dBox(253, 35, 70, 38) +
        dLabel(50, 59, 'MCU') + dLabel(170, 59, '1 – 8', D_BLUE) + dLabel(288, 59, '9 – 16', D_BLUE) +
        dLine('M135 54H91l6 -5m-6 5l6 5M253 54H209l6 -5m-6 5l6 5') +
        dLine('M50 35V20H288V35M170 20V35', D_BLUE) + dLabel(111, 44, 'DATA', D_TEAL);
    case 'Down':
    case 'Up': {
      const up = type === 'Up';
      return dLabel(45, 54, up ? '3.3 V' : 'GND') + dLabel(295, 54, up ? 'GND' : '3.3 V') +
        dLine('M73 50H98M146 50H206M240 50H263M170 50V77', D_BLUE) +
        dBox(98, 39, 48, 22) + dLabel(122, 55, 'R') + dDot(170, 50, D_BLUE, 4) +
        dDot(206, 50, D_TEAL, 4) + dDot(240, 50, D_TEAL, 4) + dLine('M206 50L235 31') + dLabel(170, 91, 'IN');
    }
    case 'Matrix':
      return dLine('M56 34H284M56 66H284', D_MUTED) + dLine('M100 12V88M170 12V88M240 12V88', D_BLUE) +
        dDot(100, 34, D_TEAL) + dDot(170, 34, D_TEAL) + dDot(240, 34, D_TEAL) +
        dDot(100, 66, D_TEAL) + dDot(170, 66, D_TEAL) + dDot(240, 66, D_TEAL);
    case 'Strip':
    case 'Rainbow':
    case 'Flow':
      return dLeds(type);
    case 'Read':
    case 'Write':
    case 'Open':
    case 'Save':
      return dTransfer(type);
    default:
      return '';
  }
}

export function illustration(diagram) {
  if (!diagram || diagram === 'None') return '';
  const body = drawDiagram(diagram);
  if (!body) return '';
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 100' fill='none' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`;
}
