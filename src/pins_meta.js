// Hardware pin capabilities, HSL hues, and auto-interactions matching FreeJoyQt pincombobox.h.
import { PIN_NAMES } from './protocol.js';

// Pin indices into PIN_NAMES (0..29):
// 0..7=A0..A7, 8=A8, 9=A9, 10=A10, 11=A15, 12=B0, 13=B1, 14=B3, 15=B4, 16=B5,
// 17=B6, 18=B7, 19=B8, 20=B9, 21=B10, 22=B11, 23=B12, 24=B13, 25=B14, 26=B15, 27=C13, 28=C14, 29=C15

export const PIN_CAPS = {
  ANALOG: new Set([0, 1, 2, 3, 4, 5, 6, 7]),
  PWM: new Set([8, 12, 13, 15]),       // A8, B0, B1, B4
  RGB: new Set([10]),                  // A10
  FAST_ENC: new Set([8, 9]),           // A8, A9
  SPI_SCK: 14,                         // B3
  SPI_MISO: 15,                        // B4
  SPI_MOSI: 16,                        // B5
  TLE_GEN: 17,                         // B6
  I2C_SCL: 21,                         // B10
  I2C_SDA: 22,                         // B11
  UART_TX: 9,                          // A9
};

// Pin types with EN/RU labels, HSL hue (same as FreeJoyQt), allowed pin filter, and auto-interactions
export const PIN_TYPE_DEFS = [
  { id: 0, en: 'Not Used', ru: 'Свободен', hue: null, allow: () => true },
  { id: 1, en: 'Button to GND', ru: 'Кнопка на GND', hue: 210, allow: () => true },
  { id: 2, en: 'Button to VCC', ru: 'Кнопка на VCC', hue: 53, allow: () => true },
  { id: 3, en: 'Button Row', ru: 'Ряд кнопок', hue: 172, allow: () => true },
  { id: 4, en: 'Button Column', ru: 'Столбец кнопок', hue: 267, allow: () => true },
  { id: 5, en: 'Axis Analog', ru: 'Аналоговая ось', hue: 120, allow: (i) => PIN_CAPS.ANALOG.has(i) },
  { id: 6, en: 'Fast Encoder', ru: 'Быстрый энкодер', hue: 63, allow: (i) => PIN_CAPS.FAST_ENC.has(i), pair: { 8: [9, 6], 9: [8, 6] } },
  { id: 19, en: 'ShiftReg LATCH', ru: 'Регистр LATCH', hue: 78, allow: () => true },
  { id: 20, en: 'ShiftReg DATA', ru: 'Регистр DATA', hue: 99, allow: () => true },
  { id: 28, en: 'ShiftReg CLK', ru: 'Регистр CLK', hue: 136, allow: () => true },
  { id: 11, en: 'TLE5011 CS', ru: 'TLE5011 CS', hue: 153, allow: (i) => i !== 14 && i !== 16 && i !== 17, auto: [[14, 7], [16, 8], [17, 10]] },
  { id: 12, en: 'TLE5012B CS', ru: 'TLE5012B CS', hue: 161, allow: (i) => i !== 14 && i !== 16 && i !== 17, auto: [[14, 7], [16, 8], [17, 10]] },
  { id: 13, en: 'MCP3201 CS', ru: 'MCP3201 CS', hue: 182, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 14, en: 'MCP3202 CS', ru: 'MCP3202 CS', hue: 190, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 15, en: 'MCP3204 CS', ru: 'MCP3204 CS', hue: 199, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 16, en: 'MCP3208 CS', ru: 'MCP3208 CS', hue: 218, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 17, en: 'MLX90393 CS', ru: 'MLX90393 CS', hue: 237, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 27, en: 'MLX90363 CS', ru: 'MLX90363 CS', hue: 251, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 18, en: 'AS5048A CS', ru: 'AS5048A CS', hue: 284, allow: (i) => i !== 14 && i !== 15 && i !== 16, auto: [[14, 7], [16, 8], [15, 9]] },
  { id: 22, en: 'LED Single', ru: 'Одиночный LED', hue: 39, allow: () => true },
  { id: 23, en: 'LED Row', ru: 'Ряд LED', hue: 25, allow: () => true },
  { id: 24, en: 'LED Column', ru: 'Столбец LED', hue: 10, allow: () => true },
  { id: 21, en: 'LED PWM', ru: 'ШИМ светодиод', hue: 352, allow: (i) => PIN_CAPS.PWM.has(i) },
  { id: 29, en: 'LED WS2812B', ru: 'ARGB WS2812B', hue: 305, allow: (i) => PIN_CAPS.RGB.has(i) },
  { id: 30, en: 'LED PL9823', ru: 'ARGB PL9823', hue: 326, allow: (i) => PIN_CAPS.RGB.has(i) },
  { id: 7, en: 'SPI SCK', ru: 'SPI SCK', hue: 149, allow: (i) => i === PIN_CAPS.SPI_SCK },
  { id: 8, en: 'SPI MOSI', ru: 'SPI MOSI', hue: 177, allow: (i) => i === PIN_CAPS.SPI_MOSI },
  { id: 9, en: 'SPI MISO', ru: 'SPI MISO', hue: 192, allow: (i) => i === PIN_CAPS.SPI_MISO },
  { id: 10, en: 'TLE5011 GEN', ru: 'TLE5011 GEN', hue: 88, allow: (i) => i === PIN_CAPS.TLE_GEN },
  { id: 25, en: 'I2C SCL', ru: 'I2C SCL', hue: 226, allow: (i) => i === PIN_CAPS.I2C_SCL, auto: [[22, 26]] },
  { id: 26, en: 'I2C SDA', ru: 'I2C SDA', hue: 257, allow: (i) => i === PIN_CAPS.I2C_SDA, auto: [[21, 25]] },
  { id: 31, en: 'UART TX', ru: 'UART TX', hue: 339, allow: (i) => i === PIN_CAPS.UART_TX },
];

export const PIN_TYPE_MAP = new Map(PIN_TYPE_DEFS.map((d) => [d.id, d]));

export function pinTypeColor(pinTypeId, dark = true) {
  const def = PIN_TYPE_MAP.get(pinTypeId);
  if (!def || def.hue === null) return null;
  return {
    ink: `hsl(${def.hue}, 82%, ${dark ? 78 : 23}%)`,
    bg: `hsla(${def.hue}, 82%, ${dark ? 55 : 45}%, ${dark ? 0.16 : 0.12})`,
    border: `hsla(${def.hue}, 82%, ${dark ? 58 : 42}%, 0.55)`,
  };
}

export function getAllowedPinTypes(pinIdx) {
  return PIN_TYPE_DEFS.filter((d) => d.allow(pinIdx));
}

// Physical layout rows for Blue Pill and ContrLite
export const BLUEPILL_LEFT_ROWS = [
  { type: 'pin', idx: 23 }, { type: 'pin', idx: 24 }, { type: 'pin', idx: 25 }, { type: 'pin', idx: 26 },
  { type: 'pin', idx: 8 },  { type: 'pin', idx: 9 },  { type: 'pin', idx: 10 },
  { type: 'fixed', label: 'A11', text: 'USBD−' }, { type: 'fixed', label: 'A12', text: 'USBD+' },
  { type: 'pin', idx: 11 }, { type: 'pin', idx: 14 }, { type: 'pin', idx: 15 }, { type: 'pin', idx: 16 },
  { type: 'pin', idx: 17 }, { type: 'pin', idx: 18 }, { type: 'pin', idx: 19 }, { type: 'pin', idx: 20 },
  { type: 'power', label: '5V', text: '5V' }, { type: 'power', label: 'GND', text: 'GND' }, { type: 'power', label: '3.3V', text: '3.3V' },
];

export const BLUEPILL_RIGHT_ROWS = [
  { type: 'power', label: 'GND', text: 'GND' }, { type: 'power', label: 'GND', text: 'GND' },
  { type: 'power', label: '3.3V', text: '3.3V' }, { type: 'fixed', label: 'RST', text: 'RESET' },
  { type: 'pin', idx: 22 }, { type: 'pin', idx: 21 }, { type: 'pin', idx: 13 }, { type: 'pin', idx: 12 },
  { type: 'pin', idx: 7 },  { type: 'pin', idx: 6 },  { type: 'pin', idx: 5 },  { type: 'pin', idx: 4 },
  { type: 'pin', idx: 3 },  { type: 'pin', idx: 2 },  { type: 'pin', idx: 1 },  { type: 'pin', idx: 0 },
  { type: 'pin', idx: 29 }, { type: 'pin', idx: 28 }, { type: 'pin', idx: 27 },
  { type: 'power', label: 'VB', text: 'VBUS' },
];

// Apply pin assignment + automatic companion pins (SPI/I2C/FastEncoder)
export function assignPinWithInteractions(config, pinIdx, newType) {
  const prev = config.getPin(pinIdx);
  config.setPin(pinIdx, newType);
  const def = PIN_TYPE_MAP.get(newType);
  if (def && def.auto) {
    for (const [otherIdx, otherType] of def.auto) {
      config.setPin(otherIdx, otherType);
    }
  }
  if (def && def.pair && def.pair[pinIdx]) {
    const [otherIdx, otherType] = def.pair[pinIdx];
    config.setPin(otherIdx, otherType);
  }
  // Clear Fast Encoder pair if turned off
  if (prev === 6 && newType !== 6) {
    const other = pinIdx === 8 ? 9 : 8;
    if (config.getPin(other) === 6) config.setPin(other, 0);
  }
}

export function getPinName(idx) {
  return PIN_NAMES[idx] || `#${idx}`;
}
