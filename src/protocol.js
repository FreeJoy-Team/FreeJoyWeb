// Complete FreeJoy 1.8.0b0 binary protocol, dev_config_t (1170 B), params_report_t, CRC16 & .cfg INI codec.
// Every byte offset and bitfield mask is verified against application/Inc/common_types.h via gcc offsetof.

export const FIRMWARE_VERSION = 0x1800;
export const DEV_CONFIG_SIZE = 1170;
export const CONFIG_CHUNKS = Math.ceil(DEV_CONFIG_SIZE / 62); // 19
export const MAX_AXIS_NUM = 8;
export const MAX_BUTTONS_NUM = 128;
export const USED_PINS_NUM = 30;
export const MAX_SHIFT_REG_NUM = 4;
export const MAX_LEDS_NUM = 24;
export const MAX_ENCODERS_NUM = 16;
export const NUM_RGB_LEDS = 50;

export const REPORT_ID_JOY = 1;
export const REPORT_ID_PARAM = 2;
export const REPORT_ID_CONFIG_IN = 3;
export const REPORT_ID_CONFIG_OUT = 4;
export const REPORT_ID_FIRMWARE = 5;
export const REPORT_ID_LED = 6;
export const REPORT_ID_FLASH = 4;

export const CPUID_CORTEX_M3_R1P1 = 0x411FC231;
export const CPUID_CORTEX_M3_R2P0 = 0x412FC230;

export const PIN_NAMES = [
  'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10', 'A15',
  'B0', 'B1', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15',
  'C13', 'C14', 'C15',
];

export const AXIS_NAMES = ['X', 'Y', 'Z', 'Rx', 'Ry', 'Rz', 'Slider 1', 'Slider 2'];

export const BUTTON_TYPES = [
  [0, 'Button normal', 'Обычная кнопка'],
  [1, 'Button toggle', 'Переключатель (Toggle)'],
  [2, 'Toggle switch ON/OFF', 'Тумблер ВКЛ/ВЫКЛ'],
  [3, 'Toggle switch ON', 'Тумблер ВКЛ'],
  [4, 'Toggle switch OFF', 'Тумблер ВЫКЛ'],
  [5, 'POV1 Up', 'POV1 Вверх'],
  [6, 'POV1 Right', 'POV1 Вправо'],
  [7, 'POV1 Down', 'POV1 Вниз'],
  [8, 'POV1 Left', 'POV1 Влево'],
  [9, 'POV1 Center', 'POV1 Центр'],
  [10, 'POV2 Up', 'POV2 Вверх'],
  [11, 'POV2 Right', 'POV2 Вправо'],
  [12, 'POV2 Down', 'POV2 Вниз'],
  [13, 'POV2 Left', 'POV2 Влево'],
  [14, 'POV2 Center', 'POV2 Центр'],
  [15, 'POV3 Up', 'POV3 Вверх'],
  [16, 'POV3 Right', 'POV3 Вправо'],
  [17, 'POV3 Down', 'POV3 Вниз'],
  [18, 'POV3 Left', 'POV3 Влево'],
  [19, 'POV4 Up', 'POV4 Вверх'],
  [20, 'POV4 Right', 'POV4 Вправо'],
  [21, 'POV4 Down', 'POV4 Вниз'],
  [22, 'POV4 Left', 'POV4 Влево'],
  [23, 'Encoder A', 'Энкодер A'],
  [24, 'Encoder B', 'Энкодер B'],
  [25, 'Radio button 1', 'Радиокнопка 1'],
  [26, 'Radio button 2', 'Радиокнопка 2'],
  [27, 'Radio button 3', 'Радиокнопка 3'],
  [28, 'Radio button 4', 'Радиокнопка 4'],
  [29, 'Sequential toggle', 'Последоват. перекл.'],
  [30, 'Sequential button', 'Последоват. кнопка'],
];

export const SHIFT_REG_TYPES = [
  [0, '74HC165 Pull-Down'],
  [1, 'CD4021 Pull-Down'],
  [2, '74HC165 Pull-Up'],
  [3, 'CD4021 Pull-Up'],
];

export const ENCODER_TYPES = [
  [0, '1x (1 импульс / шаг)'],
  [1, '2x (2 импульса / шаг)'],
  [2, '4x (4 импульса / шаг)'],
];

export const LED_MONO_TYPES = [
  [0, 'Normal', 'Обычный'],
  [1, 'Inverted', 'Инверсный'],
];

export const RGB_EFFECTS = [
  [0, 'Static', 'Статический'],
  [1, 'SimHub', 'SimHub (USB COM)'],
  [2, 'Rainbow', 'Радуга'],
  [3, 'Flow', 'Перелив'],
];

export const I2C_ADDRESSES = [
  [0x36, 'AS5600 (0x36)'],
  [0x48, 'ADS1115_00 (0x48)'],
  [0x49, 'ADS1115_01 (0x49)'],
  [0x4A, 'ADS1115_10 (0x4A)'],
  [0x4B, 'ADS1115_11 (0x4B)'],
];

export const AXIS_FUNCTIONS = [
  [0, 'None', 'Нет'],
  [1, 'Plus (+)', 'Сложение (+)'],
  [2, 'Minus (-)', 'Вычитание (-)'],
  [3, 'Equal (=)', 'Равно (=)'],
];

export const AXIS_BUTTON_TYPES_13 = [
  [0, 'Function enable', 'Вкл. функции'],
  [1, 'Prescale enable', 'Вкл. масштаба'],
  [2, 'Center', 'Центрирование'],
  [3, 'Reset', 'Сброс триммера'],
  [4, 'Down', 'Триммер вниз'],
  [5, 'Up', 'Триммер вверх'],
];

export const AXIS_BUTTON_TYPES_2 = [
  [0, 'Function enable', 'Вкл. функции'],
  [1, 'Prescale enable', 'Вкл. масштаба'],
  [2, 'Center', 'Центрирование'],
  [3, 'Reset', 'Сброс триммера'],
];

export const PWM_PIN_LABELS = ['PA8', 'PB0', 'PB1', 'PB4'];
export const PWM_PIN_INDICES = [8, 12, 13, 15]; // A8, B0, B1, B4

export function formatFirmwareVersion(ver) {
  const hex = (ver & 0xFFFF).toString(16).padStart(4, '0');
  return `v${hex[0]}.${hex[1]}.${hex[2]}b${hex[3]}`;
}

export function formatCpuid(cpuid) {
  return '0x' + (cpuid >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

// CRC-16 matching utils/crc16.c (polynomial 0xA001, init 0x0000)
const CRC16_TABLE = (() => {
  const table = new Uint16Array(256);
  for (let i = 0; i < 256; ++i) {
    let value = 0;
    let temp = i;
    for (let j = 0; j < 8; ++j) {
      if (((value ^ temp) & 1) !== 0) value = (value >>> 1) ^ 0xA001;
      else value = value >>> 1;
      temp >>>= 1;
    }
    table[i] = value;
  }
  return table;
})();

export function crc16(bytes) {
  let crc = 0;
  for (let i = 0; i < bytes.length; ++i) {
    const idx = (crc ^ bytes[i]) & 0xFF;
    crc = ((crc >>> 8) ^ CRC16_TABLE[idx]) & 0xFFFF;
  }
  return crc;
}

export class TelemetryAssembler {
  constructor() {
    this.raw = new Uint8Array(68);
    this.hasPart0 = false;
    this.hasPart1 = false;
    this.hasHwInfo = false;
    this.cpuid = 0;
  }

  reset() {
    this.raw.fill(0);
    this.hasPart0 = false;
    this.hasPart1 = false;
    this.hasHwInfo = false;
    this.cpuid = 0;
  }

  feed(data) {
    if (data.byteLength < 63) return null;
    const part = data.getUint8(0);
    if (part === 0) {
      for (let i = 0; i < 62; ++i) this.raw[i] = data.getUint8(1 + i);
      this.hasPart0 = true;
    } else if (part === 1) {
      const rem = this.raw.length - 62;
      for (let i = 0; i < rem; ++i) this.raw[62 + i] = data.getUint8(1 + i);
      const isFjhw =
        data.getUint8(55) === 0x46 &&
        data.getUint8(56) === 0x4A &&
        data.getUint8(57) === 0x48 &&
        data.getUint8(58) === 0x57;
      this.hasHwInfo = isFjhw;
      this.cpuid = isFjhw ? data.getUint32(59, true) : 0;
      this.hasPart1 = true;
    } else {
      return null;
    }

    if (!this.hasPart0 || !this.hasPart1) return null;

    const dv = new DataView(this.raw.buffer, this.raw.byteOffset, this.raw.byteLength);
    const firmwareVersion = dv.getUint16(0, true);
    const rawAxes = new Int16Array(MAX_AXIS_NUM);
    const axes = new Int16Array(MAX_AXIS_NUM);
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      rawAxes[i] = dv.getInt16(2 + i * 2, true);
      axes[i] = dv.getInt16(18 + i * 2, true);
    }
    const phyButtons = new Uint8Array(16);
    const logButtons = new Uint8Array(16);
    phyButtons.set(this.raw.subarray(34, 50));
    logButtons.set(this.raw.subarray(50, 66));
    const shiftState = this.raw[66];

    return {
      firmwareVersion,
      rawAxes,
      axes,
      phyButtons,
      logButtons,
      shiftState,
      hasHwInfo: this.hasHwInfo,
      cpuid: this.cpuid,
      probableClone: this.hasHwInfo && this.cpuid === CPUID_CORTEX_M3_R2P0,
    };
  }
}

export class DeviceConfigBuffer {
  constructor(bytes) {
    this.raw = new Uint8Array(DEV_CONFIG_SIZE);
    if (bytes) {
      this.raw.set(bytes.subarray(0, DEV_CONFIG_SIZE));
    } else {
      this.resetDefaults();
    }
    this.dv = new DataView(this.raw.buffer);
  }

  clone() { return new DeviceConfigBuffer(this.raw); }

  equals(other) {
    if (!other || other.raw.length !== this.raw.length) return false;
    for (let i = 0; i < this.raw.length; ++i) {
      if (this.raw[i] !== other.raw[i]) return false;
    }
    return true;
  }

  resetDefaults() {
    this.raw.fill(0);
    const dv = new DataView(this.raw.buffer);
    dv.setUint16(0, FIRMWARE_VERSION, true);
    this.setDeviceName('FreeJoy v1.8.0');
    dv.setUint16(28, 50, true);
    this.raw[30] = 20;
    this.raw[31] = 5;
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const off = 62 + i * 30;
      dv.setInt16(off + 0, -32767, true);
      dv.setInt16(off + 2, 0, true);
      dv.setInt16(off + 4, 32767, true);
      this.raw[off + 6] = 0x01;
      for (let j = 0; j < 11; ++j) dv.setInt8(off + 7 + j, -100 + j * 20);
      this.raw[off + 18] = 15;
      dv.setInt8(off + 20, -1);
      dv.setInt8(off + 22, -1);
      dv.setInt8(off + 23, -1);
      dv.setInt8(off + 24, -1);
      this.raw[off + 25] = 50;
      this.raw[off + 26] = 0x48;
      this.raw[off + 27] = (4 & 7) | ((3 & 3) << 3) | ((5 & 7) << 5);
      this.raw[off + 28] = 100;
      // Default A2B evenly spaced points
      const a2b = 694 + i * 14;
      this.raw[a2b + 0] = 0;
      this.raw[a2b + 1] = 128;
      this.raw[a2b + 2] = 255;
      this.raw[a2b + 13] = 0;
    }
    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) dv.setInt8(302 + i * 3, -1);
    dv.setUint16(686, 50, true);
    dv.setUint16(688, 200, true);
    dv.setUint16(690, 300, true);
    dv.setUint16(692, 50, true);
    for (let i = 0; i < 5; ++i) dv.setInt8(822 + i, -1);
    dv.setUint16(828, 0x0483, true);
    dv.setUint16(830, 0x5757, true);
    for (let i = 0; i < MAX_LEDS_NUM; ++i) dv.setInt8(840 + i * 2, -1);
    this.raw[912] = 5;
    this.raw[913] = 1;
    this.raw[916] = 64; // rgb_brightness default
    dv.setUint16(918, 20, true); // rgb_delay_ms default
    for (let i = 0; i < NUM_RGB_LEDS; ++i) dv.setInt8(920 + i * 5 + 3, -1);
  }

  // ---- Header & USB ----
  getFirmwareVersion() { return this.dv.getUint16(0, true); }
  setFirmwareVersion(v) { this.dv.setUint16(0, v & 0xFFFF, true); }

  getDeviceName() {
    let end = 26;
    for (let i = 0; i < 26; ++i) if (this.raw[2 + i] === 0) { end = i; break; }
    return new TextDecoder('ascii').decode(this.raw.subarray(2, 2 + end));
  }
  setDeviceName(str) {
    const clean = String(str || '').slice(0, 26);
    for (let i = 0; i < 26; ++i) {
      const code = i < clean.length ? clean.charCodeAt(i) : 0;
      this.raw[2 + i] = code < 128 ? code : 0x3F;
    }
  }

  getButtonDebounceMs() { return this.dv.getUint16(28, true); }
  setButtonDebounceMs(v) { this.dv.setUint16(28, Math.max(0, Math.min(65535, v | 0)), true); }

  getEncoderPressTimeMs() { return this.raw[30]; }
  setEncoderPressTimeMs(v) { this.raw[30] = Math.max(1, Math.min(255, v | 0)); }

  getExchangePeriodMs() { return this.raw[31]; }
  setExchangePeriodMs(v) { this.raw[31] = Math.max(1, Math.min(255, v | 0)); }

  getButtonTimer(idx) { return this.dv.getUint16(686 + idx * 2, true); }
  setButtonTimer(idx, v) { this.dv.setUint16(686 + idx * 2, Math.max(0, Math.min(65535, v | 0)), true); }

  getA2bDebounceMs() { return this.dv.getUint16(692, true); }
  setA2bDebounceMs(v) { this.dv.setUint16(692, Math.max(0, Math.min(65535, v | 0)), true); }

  getShiftButton(idx) { return this.dv.getInt8(822 + idx); }
  setShiftButton(idx, v) { this.dv.setInt8(822 + idx, v); }

  getVid() { return this.dv.getUint16(828, true); }
  setVid(v) { this.dv.setUint16(828, v & 0xFFFF, true); }

  getPid() { return this.dv.getUint16(830, true); }
  setPid(v) { this.dv.setUint16(830, v & 0xFFFF, true); }

  getButtonPollingTicks() { return this.raw[912]; }
  setButtonPollingTicks(v) { this.raw[912] = Math.max(1, Math.min(255, v | 0)); }

  getEncoderPollingTicks() { return this.raw[913]; }
  setEncoderPollingTicks(v) { this.raw[913] = Math.max(1, Math.min(255, v | 0)); }

  // ---- Pins ----
  getPin(i) { return this.dv.getInt8(32 + i); }
  setPin(i, v) { this.dv.setInt8(32 + i, v); }

  // ---- Axes ----
  getAxis(i) {
    const o = 62 + i * 30;
    const b6 = this.raw[o + 6];
    const b18 = this.raw[o + 18];
    const b19 = this.raw[o + 19];
    const b21 = this.raw[o + 21];
    const b27 = this.raw[o + 27];
    const curve = [];
    for (let j = 0; j < 11; ++j) curve.push(this.dv.getInt8(o + 7 + j));
    return {
      calibMin: this.dv.getInt16(o + 0, true),
      calibCenter: this.dv.getInt16(o + 2, true),
      calibMax: this.dv.getInt16(o + 4, true),
      outEnabled: !!(b6 & 0x01),
      inverted: !!(b6 & 0x02),
      isCentered: !!(b6 & 0x04),
      function: (b6 >> 3) & 0x03,
      filter: (b6 >> 5) & 0x07,
      curve,
      resolution: b18 & 0x0F,
      channel: (b18 >> 4) & 0x0F,
      deadbandSize: b19 & 0x7F,
      isDynamicDeadband: !!(b19 & 0x80),
      sourceMain: this.dv.getInt8(o + 20),
      sourceSecondary: b21 & 0x07,
      offsetAngle: (b21 >> 3) & 0x0F,
      button1: this.dv.getInt8(o + 22),
      button2: this.dv.getInt8(o + 23),
      button3: this.dv.getInt8(o + 24),
      divider: this.raw[o + 25],
      i2cAddress: this.raw[o + 26],
      button1Type: b27 & 0x07,
      button2Type: (b27 >> 3) & 0x03,
      button3Type: (b27 >> 5) & 0x07,
      prescaler: this.raw[o + 28],
    };
  }

  setAxis(i, a) {
    const o = 62 + i * 30;
    this.dv.setInt16(o + 0, Math.max(-32767, Math.min(32767, a.calibMin | 0)), true);
    this.dv.setInt16(o + 2, Math.max(-32767, Math.min(32767, a.calibCenter | 0)), true);
    this.dv.setInt16(o + 4, Math.max(-32767, Math.min(32767, a.calibMax | 0)), true);
    this.raw[o + 6] =
      (a.outEnabled ? 1 : 0) |
      (a.inverted ? 2 : 0) |
      (a.isCentered ? 4 : 0) |
      ((a.function & 3) << 3) |
      ((a.filter & 7) << 5);
    if (a.curve && a.curve.length === 11) {
      for (let j = 0; j < 11; ++j) {
        this.dv.setInt8(o + 7 + j, Math.max(-100, Math.min(100, a.curve[j] | 0)));
      }
    }
    this.raw[o + 18] = (a.resolution & 0x0F) | ((a.channel & 0x0F) << 4);
    this.raw[o + 19] = (Math.min(127, Math.max(0, a.deadbandSize | 0)) & 0x7F) | (a.isDynamicDeadband ? 0x80 : 0);
    this.dv.setInt8(o + 20, a.sourceMain);
    this.raw[o + 21] = (a.sourceSecondary & 0x07) | ((a.offsetAngle & 0x0F) << 3);
    this.dv.setInt8(o + 22, a.button1);
    this.dv.setInt8(o + 23, a.button2);
    this.dv.setInt8(o + 24, a.button3);
    this.raw[o + 25] = a.divider & 0xFF;
    this.raw[o + 26] = a.i2cAddress & 0xFF;
    this.raw[o + 27] = (a.button1Type & 7) | ((a.button2Type & 3) << 3) | ((a.button3Type & 7) << 5);
    this.raw[o + 28] = a.prescaler & 0xFF;
  }

  // ---- Axis to Buttons ----
  getAxisToButtons(i) {
    const o = 694 + i * 14;
    const points = [];
    for (let j = 0; j < 13; ++j) points.push(this.raw[o + j]);
    return { buttonsCnt: this.raw[o + 13], points };
  }
  setAxisToButtons(i, a2b) {
    const o = 694 + i * 14;
    const cnt = Math.max(0, Math.min(12, a2b.buttonsCnt | 0));
    this.raw[o + 13] = cnt;
    for (let j = 0; j < 13; ++j) {
      this.raw[o + j] = Math.max(0, Math.min(255, (a2b.points[j] ?? 0) | 0));
    }
  }

  // ---- Logical Buttons ----
  getButton(i) {
    const o = 302 + i * 3;
    const b1 = this.raw[o + 1];
    const b2 = this.raw[o + 2];
    return {
      physicalNum: this.dv.getInt8(o),
      type: b1 & 0x1F,
      shiftMod: (b1 >> 5) & 0x07,
      isInverted: !!(b2 & 0x01),
      isDisabled: !!(b2 & 0x02),
      delayTimer: (b2 >> 2) & 0x07,
      pressTimer: (b2 >> 5) & 0x07,
    };
  }
  setButton(i, b) {
    const o = 302 + i * 3;
    this.dv.setInt8(o, b.physicalNum);
    const type = b.type >= 0 && b.type <= 30 ? b.type : 0;
    this.raw[o + 1] = (type & 0x1F) | ((b.shiftMod & 7) << 5);
    this.raw[o + 2] =
      (b.isInverted ? 1 : 0) |
      (b.isDisabled ? 2 : 0) |
      ((b.delayTimer & 7) << 2) |
      ((b.pressTimer & 7) << 5);
  }

  // ---- Shift Registers ----
  getShiftRegister(i) {
    const o = 806 + i * 4;
    return { type: this.raw[o], buttonCnt: this.raw[o + 1] };
  }
  setShiftRegister(i, sr) {
    const o = 806 + i * 4;
    this.raw[o] = sr.type & 0xFF;
    this.raw[o + 1] = Math.max(0, Math.min(128, sr.buttonCnt | 0));
  }

  // ---- Encoders ----
  getEncoder(i) { return this.raw[896 + i]; }
  setEncoder(i, v) { this.raw[896 + i] = Math.max(0, Math.min(2, v | 0)); }

  // ---- PWM LEDs ----
  getLedPwm(i) {
    const o = 832 + i * 2;
    const b = this.raw[o + 1];
    return { dutyCycle: this.raw[o], axisNum: b & 7, isAxis: !!(b & 8) };
  }
  setLedPwm(i, p) {
    const o = 832 + i * 2;
    this.raw[o] = Math.max(0, Math.min(100, p.dutyCycle | 0));
    this.raw[o + 1] = (p.axisNum & 7) | (p.isAxis ? 8 : 0);
  }

  // ---- Mono LEDs ----
  getLedTimer(i) { return this.dv.getUint16(888 + i * 2, true); }
  setLedTimer(i, v) { this.dv.setUint16(888 + i * 2, Math.max(0, Math.min(65535, v | 0)), true); }

  getLedMono(i) {
    const o = 840 + i * 2;
    const b = this.raw[o + 1];
    let timer = (b >> 3) & 0x0F;
    if (timer & 8) timer -= 16;
    return { inputNum: this.dv.getInt8(o), type: b & 7, timer };
  }
  setLedMono(i, l) {
    const o = 840 + i * 2;
    this.dv.setInt8(o, l.inputNum);
    this.raw[o + 1] = (l.type & 7) | ((l.timer & 0x0F) << 3);
  }

  // ---- ARGB LEDs ----
  getRgbSettings() {
    return {
      effect: this.raw[914],
      count: this.raw[915],
      brightness: this.raw[916],
      delayMs: this.dv.getUint16(918, true),
    };
  }
  setRgbSettings(s) {
    this.raw[914] = Math.max(0, Math.min(3, s.effect | 0));
    this.raw[915] = Math.max(0, Math.min(NUM_RGB_LEDS, s.count | 0));
    this.raw[916] = Math.max(0, Math.min(255, s.brightness | 0));
    this.dv.setUint16(918, Math.max(0, Math.min(65535, s.delayMs | 0)), true);
  }

  getRgbLed(i) {
    const o = 920 + i * 5;
    const f = this.raw[o + 4];
    return {
      r: this.raw[o + 0],
      g: this.raw[o + 1],
      b: this.raw[o + 2],
      inputNum: this.dv.getInt8(o + 3),
      isInverted: !!(f & 1),
      isDisabled: !!(f & 2),
    };
  }
  setRgbLed(i, l) {
    const o = 920 + i * 5;
    this.raw[o + 0] = l.r & 0xFF;
    this.raw[o + 1] = l.g & 0xFF;
    this.raw[o + 2] = l.b & 0xFF;
    this.dv.setInt8(o + 3, l.inputNum);
    this.raw[o + 4] = (l.isInverted ? 1 : 0) | (l.isDisabled ? 2 : 0);
  }

  // ---- Resource counters (matches FreeJoyQt CurrentConfig limits) ----
  computeResources() {
    let axisSources = 0;
    let singleButtons = 0;
    let btnRows = 0;
    let btnCols = 0;
    let singleLeds = 0;
    let ledRows = 0;
    let ledCols = 0;
    let shiftRegLatches = 0;
    let shiftRegData = 0;
    let shiftRegClk = 0;
    let hasFastEncoder = false;
    let hasI2c = false;
    let hasRgbPin = false;
    let hasUart = false;
    const pwmPinsActive = [false, false, false, false];
    const axisSourcePins = [];

    const AXIS_PIN_ENUMS = new Set([5, 11, 12, 13, 14, 15, 16, 17, 18, 27]);
    for (let i = 0; i < USED_PINS_NUM; ++i) {
      const p = this.getPin(i);
      if (AXIS_PIN_ENUMS.has(p)) {
        axisSources++;
        axisSourcePins.push({ pinIdx: i, name: PIN_NAMES[i], pinType: p });
      }
      if (p === 1 || p === 2) singleButtons++;
      else if (p === 3) btnRows++;
      else if (p === 4) btnCols++;
      else if (p === 6) hasFastEncoder = true;
      else if (p === 19) shiftRegLatches++;
      else if (p === 20) shiftRegData++;
      else if (p === 28) shiftRegClk++;
      else if (p === 21) {
        const idx = PWM_PIN_INDICES.indexOf(i);
        if (idx >= 0) pwmPinsActive[idx] = true;
      } else if (p === 22) singleLeds++;
      else if (p === 23) ledRows++;
      else if (p === 24) ledCols++;
      else if (p === 25 || p === 26) hasI2c = true;
      else if (p === 29 || p === 30) hasRgbPin = true;
      else if (p === 31) hasUart = true;
    }

    let a2bButtons = 0;
    for (let i = 0; i < MAX_AXIS_NUM; ++i) a2bButtons += this.getAxisToButtons(i).buttonsCnt;

    let shiftRegButtons = 0;
    const activeShiftRegs = Math.min(shiftRegData, Math.max(shiftRegLatches, 0) > 0 ? 4 : 0);
    for (let i = 0; i < MAX_SHIFT_REG_NUM; ++i) {
      if (i < shiftRegData) shiftRegButtons += this.getShiftRegister(i).buttonCnt;
    }

    const matrixButtons = btnRows * btnCols;
    const totalButtons = singleButtons + matrixButtons + shiftRegButtons + a2bButtons;
    const totalLeds = singleLeds + ledRows * ledCols;

    return {
      axisSources,
      axisSourcePins,
      singleButtons,
      btnRows,
      btnCols,
      matrixButtons,
      shiftRegButtons,
      activeShiftRegs,
      shiftRegLatches,
      shiftRegData,
      shiftRegClk,
      a2bButtons,
      totalButtons,
      singleLeds,
      ledRows,
      ledCols,
      totalLeds,
      hasFastEncoder,
      hasI2c,
      hasRgbPin,
      hasUart,
      pwmPinsActive,
      buttonsLimitExceeded: totalButtons > MAX_BUTTONS_NUM,
      ledsLimitExceeded: totalLeds > MAX_LEDS_NUM,
    };
  }

  // ---- Diff summary vs another DeviceConfigBuffer ----
  diffAgainst(other) {
    if (!other) return [];
    const changes = [];
    if (this.getDeviceName() !== other.getDeviceName()) {
      changes.push(`DeviceName: "${other.getDeviceName()}" -> "${this.getDeviceName()}"`);
    }
    if (this.getVid() !== other.getVid() || this.getPid() !== other.getPid()) {
      changes.push(`VID/PID: ${other.getVid().toString(16)}:${other.getPid().toString(16)} -> ${this.getVid().toString(16)}:${this.getPid().toString(16)}`);
    }
    if (this.getExchangePeriodMs() !== other.getExchangePeriodMs()) {
      changes.push(`USB Exchange: ${other.getExchangePeriodMs()} -> ${this.getExchangePeriodMs()} ms`);
    }
    for (let i = 0; i < USED_PINS_NUM; ++i) {
      if (this.getPin(i) !== other.getPin(i)) {
        changes.push(`Pin ${PIN_NAMES[i]}: ${other.getPin(i)} -> ${this.getPin(i)}`);
      }
    }
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const a = this.getAxis(i), b = other.getAxis(i);
      if (JSON.stringify(a) !== JSON.stringify(b)) changes.push(`Axis ${AXIS_NAMES[i]} modified`);
      if (JSON.stringify(this.getAxisToButtons(i)) !== JSON.stringify(other.getAxisToButtons(i))) {
        changes.push(`Axis ${AXIS_NAMES[i]} A2B modified`);
      }
    }
    let btnChanged = 0;
    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
      if (JSON.stringify(this.getButton(i)) !== JSON.stringify(other.getButton(i))) btnChanged++;
    }
    if (btnChanged) changes.push(`Logical buttons modified: ${btnChanged}`);
    for (let i = 0; i < MAX_SHIFT_REG_NUM; ++i) {
      if (JSON.stringify(this.getShiftRegister(i)) !== JSON.stringify(other.getShiftRegister(i))) {
        changes.push(`Shift Register #${i + 1} modified`);
      }
    }
    let encChanged = 0;
    for (let i = 0; i < MAX_ENCODERS_NUM; ++i) if (this.getEncoder(i) !== other.getEncoder(i)) encChanged++;
    if (encChanged) changes.push(`Encoders modified: ${encChanged}`);
    if (JSON.stringify(this.getRgbSettings()) !== JSON.stringify(other.getRgbSettings())) {
      changes.push('ARGB settings modified');
    }
    let rgbChanged = 0;
    for (let i = 0; i < NUM_RGB_LEDS; ++i) {
      if (JSON.stringify(this.getRgbLed(i)) !== JSON.stringify(other.getRgbLed(i))) rgbChanged++;
    }
    if (rgbChanged) changes.push(`ARGB LEDs modified: ${rgbChanged}`);
    let ledChanged = 0;
    for (let i = 0; i < MAX_LEDS_NUM; ++i) {
      if (JSON.stringify(this.getLedMono(i)) !== JSON.stringify(other.getLedMono(i))) ledChanged++;
    }
    if (ledChanged) changes.push(`Mono LEDs modified: ${ledChanged}`);
    for (let i = 0; i < 4; ++i) {
      if (JSON.stringify(this.getLedPwm(i)) !== JSON.stringify(other.getLedPwm(i))) {
        changes.push(`PWM ${PWM_PIN_LABELS[i]} modified`);
      }
    }
    if (!changes.length && !this.equals(other)) changes.push('Timers / auxiliary parameters modified');
    return changes;
  }

  // ---- .cfg INI import/export (100% compatible with FreeJoyConfiguratorQt) ----
  loadFromIni(text) {
    const sections = {};
    let cur = '';
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith(';') || line.startsWith('#')) continue;
      if (line.startsWith('[') && line.endsWith(']')) {
        cur = line.slice(1, -1);
        if (!sections[cur]) sections[cur] = {};
      } else {
        const eq = line.indexOf('=');
        if (eq > 0 && cur) sections[cur][line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
      }
    }
    const g = (sec, key, def) => (sections[sec] && key in sections[sec] ? sections[sec][key] : def);
    const gi = (sec, key, def) => {
      const v = g(sec, key, undefined);
      if (v === undefined) return def;
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? n : def;
    };
    const gh = (sec, key, def) => {
      const v = g(sec, key, undefined);
      if (v === undefined) return def;
      const n = parseInt(v, 16);
      return Number.isFinite(n) ? n : def;
    };
    const gb = (sec, key, def) => {
      const v = g(sec, key, undefined);
      if (v === undefined) return def;
      return v === 'true' || v === '1';
    };

    this.resetDefaults();
    const origVersion = gh('DeviceUsbConfig', 'FirmwareVersion', FIRMWARE_VERSION);
    this.setFirmwareVersion(origVersion);
    this.setDeviceName(g('DeviceUsbConfig', 'DeviceName', this.getDeviceName()));
    this.setVid(gh('DeviceUsbConfig', 'Vid', this.getVid()));
    this.setPid(gh('DeviceUsbConfig', 'Pid', this.getPid()));
    this.setExchangePeriodMs(gi('DeviceUsbConfig', 'USBExchange', this.getExchangePeriodMs()));

    for (let i = 0; i < USED_PINS_NUM; ++i) this.setPin(i, gi('PinsConfig', PIN_NAMES[i], this.getPin(i)));
    for (let i = 0; i < 5; ++i) this.setShiftButton(i, gi('ShiftConfig', `Shift${i}`, -1));

    this.setButtonTimer(0, gi('TimersConfig', 'Timer1', 50));
    this.setButtonTimer(1, gi('TimersConfig', 'Timer2', 200));
    this.setButtonTimer(2, gi('TimersConfig', 'Timer3', 300));
    this.setButtonDebounceMs(gi('TimersConfig', 'Debounce', 50));
    this.setEncoderPressTimeMs(gi('TimersConfig', 'EncoderPress', 20));
    this.setButtonPollingTicks(gi('TimersConfig', 'ButtonsPolling', 5));
    this.setEncoderPollingTicks(gi('TimersConfig', 'EncodersPolling', 1));

    let clampedButtons = 0;
    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
      const s = `ButtonsConfig_${i}`;
      let type = gi(s, 'ButtonType', 0);
      if (type < 0 || type > 30) { clampedButtons++; type = 0; }
      this.setButton(i, {
        physicalNum: gi(s, 'ButtonPhysicNumber', -1),
        type,
        shiftMod: gi(s, 'ShiftMod', 0),
        isInverted: !!gi(s, 'Inverted', 0),
        isDisabled: !!gi(s, 'Disabled', 0),
        delayTimer: gi(s, 'DelayTimer', 0),
        pressTimer: gi(s, 'PressTimer', 0),
      });
    }

    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const s = `AxesConfig_${i}`;
      const cs = `AxesCurvesConfig_${i}`;
      const curAx = this.getAxis(i);
      const curve = [];
      for (let j = 0; j < 11; ++j) curve.push(gi(cs, `Point_${j}`, curAx.curve[j]));
      this.setAxis(i, {
        calibMin: gi(s, 'CalibMin', curAx.calibMin),
        calibCenter: gi(s, 'CalibCenter', curAx.calibCenter),
        calibMax: gi(s, 'CalibMax', curAx.calibMax),
        isCentered: !!gi(s, 'IsCentered', curAx.isCentered ? 1 : 0),
        outEnabled: !!gi(s, 'OutEnabled', curAx.outEnabled ? 1 : 0),
        inverted: !!gi(s, 'Inverted', curAx.inverted ? 1 : 0),
        function: gi(s, 'Function', curAx.function),
        filter: gi(s, 'Filter', curAx.filter),
        resolution: gi(s, 'Resolution', curAx.resolution),
        channel: gi(s, 'Channel', curAx.channel),
        deadbandSize: gi(s, 'DeadbandSize', curAx.deadbandSize),
        isDynamicDeadband: !!gi(s, 'DynDeadbandEnabled', curAx.isDynamicDeadband ? 1 : 0),
        sourceMain: gi(s, 'SourceMain', curAx.sourceMain),
        sourceSecondary: gi(s, 'SourceSecond', curAx.sourceSecondary),
        offsetAngle: gi(s, 'OffsetAngle', curAx.offsetAngle),
        button1: gi(s, 'Button1', curAx.button1),
        button2: gi(s, 'Button2', curAx.button2),
        button3: gi(s, 'Button3', curAx.button3),
        divider: gi(s, 'Divider', curAx.divider),
        i2cAddress: gi(s, 'I2cAddress', curAx.i2cAddress),
        button1Type: gi(s, 'Button1Type', curAx.button1Type),
        button2Type: gi(s, 'Button2Type', curAx.button2Type),
        button3Type: gi(s, 'Button3Type', curAx.button3Type),
        prescaler: gi(s, 'Prescaler', curAx.prescaler),
        curve,
      });

      const a2b = `Axes2bConfig_${i}`;
      const pts = [];
      for (let j = 0; j < 13; ++j) pts.push(gi(a2b, `Point_${j}`, 0));
      this.setAxisToButtons(i, { buttonsCnt: gi(a2b, 'ButtonsCount', 0), points: pts });
    }

    for (let i = 0; i < MAX_SHIFT_REG_NUM; ++i) {
      const s = `ShiftRegsConfig_${i}`;
      this.setShiftRegister(i, { type: gi(s, 'ShiftType', 0), buttonCnt: gi(s, 'ButtonCnt', 0) });
    }
    for (let i = 0; i < MAX_ENCODERS_NUM; ++i) this.setEncoder(i, gi(`EncodersConfig_${i}`, 'EncType', 0));

    const pwmPins = ['PinPA8', 'PinPB0', 'PinPB1', 'PinPB4'];
    for (let i = 0; i < 4; ++i) {
      this.setLedPwm(i, {
        dutyCycle: gi('LedsPWMConfig', pwmPins[i], 0),
        isAxis: gb('LedsPWMConfig', `${pwmPins[i]}_AxisEnabled`, false),
        axisNum: gi('LedsPWMConfig', `${pwmPins[i]}_AxisNum`, 0),
      });
    }
    for (let i = 0; i < 4; ++i) this.setLedTimer(i, gi('LedsMonoConfig', `Timer_${i + 1}`, 0));
    for (let i = 0; i < MAX_LEDS_NUM; ++i) {
      const s = `LedsConfig_${i}`;
      this.setLedMono(i, { inputNum: gi(s, 'InputNum', -1), type: gi(s, 'LedType', 0), timer: gi(s, 'Timer', 0) });
    }

    this.setRgbSettings({
      effect: gi('LedsRGBConfig', 'Effect', 0),
      count: gi('LedsRGBConfig', 'Count', 0),
      brightness: gi('LedsRGBConfig', 'Brightness', 64),
      delayMs: gi('LedsRGBConfig', 'Delay', 20),
    });
    for (let i = 0; i < NUM_RGB_LEDS; ++i) {
      this.setRgbLed(i, {
        r: gi('LedsRGBConfig', `Red_${i}`, 0),
        g: gi('LedsRGBConfig', `Green_${i}`, 0),
        b: gi('LedsRGBConfig', `Blue_${i}`, 0),
        inputNum: gi('LedsRGBConfig', `InputNum_${i}`, -1),
        isInverted: gb('LedsRGBConfig', `Inverted_${i}`, false),
        isDisabled: false,
      });
    }

    this.setFirmwareVersion(FIRMWARE_VERSION);
    return { origVersion, clampedButtons };
  }

  exportToIni() {
    const out = [];
    out.push('[DeviceUsbConfig]');
    out.push(`FirmwareVersion=${this.getFirmwareVersion().toString(16)}`);
    out.push(`DeviceName=${this.getDeviceName()}`);
    out.push(`Vid=${this.getVid().toString(16)}`);
    out.push(`Pid=${this.getPid().toString(16)}`);
    out.push(`USBExchange=${this.getExchangePeriodMs()}`);
    out.push('');
    out.push('[PinsConfig]');
    for (let i = 0; i < USED_PINS_NUM; ++i) out.push(`${PIN_NAMES[i]}=${this.getPin(i)}`);
    out.push('');
    out.push('[ShiftConfig]');
    for (let i = 0; i < 5; ++i) out.push(`Shift${i}=${this.getShiftButton(i)}`);
    out.push('');
    out.push('[TimersConfig]');
    out.push(`Timer1=${this.getButtonTimer(0)}`);
    out.push(`Timer2=${this.getButtonTimer(1)}`);
    out.push(`Timer3=${this.getButtonTimer(2)}`);
    out.push(`Debounce=${this.getButtonDebounceMs()}`);
    out.push(`EncoderPress=${this.getEncoderPressTimeMs()}`);
    out.push(`ButtonsPolling=${this.getButtonPollingTicks()}`);
    out.push(`EncodersPolling=${this.getEncoderPollingTicks()}`);
    out.push('');
    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
      const b = this.getButton(i);
      out.push(`[ButtonsConfig_${i}]`);
      out.push(`ButtonPhysicNumber=${b.physicalNum}`);
      out.push(`ButtonType=${b.type}`);
      out.push(`ShiftMod=${b.shiftMod}`);
      out.push(`Inverted=${b.isInverted ? 1 : 0}`);
      out.push(`Disabled=${b.isDisabled ? 1 : 0}`);
      out.push(`DelayTimer=${b.delayTimer}`);
      out.push(`PressTimer=${b.pressTimer}`);
      out.push('');
    }
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const a = this.getAxis(i);
      out.push(`[AxesConfig_${i}]`);
      out.push(`CalibMin=${a.calibMin}`);
      out.push(`CalibCenter=${a.calibCenter}`);
      out.push(`CalibMax=${a.calibMax}`);
      out.push(`IsCentered=${a.isCentered ? 1 : 0}`);
      out.push(`OutEnabled=${a.outEnabled ? 1 : 0}`);
      out.push(`Inverted=${a.inverted ? 1 : 0}`);
      out.push(`Function=${a.function}`);
      out.push(`Filter=${a.filter}`);
      out.push(`Resolution=${a.resolution}`);
      out.push(`Channel=${a.channel}`);
      out.push(`DeadbandSize=${a.deadbandSize}`);
      out.push(`DynDeadbandEnabled=${a.isDynamicDeadband ? 1 : 0}`);
      out.push(`SourceMain=${a.sourceMain}`);
      out.push(`SourceSecond=${a.sourceSecondary}`);
      out.push(`OffsetAngle=${a.offsetAngle}`);
      out.push(`Button1=${a.button1}`);
      out.push(`Button2=${a.button2}`);
      out.push(`Button3=${a.button3}`);
      out.push(`Divider=${a.divider}`);
      out.push(`I2cAddress=${a.i2cAddress}`);
      out.push(`Button1Type=${a.button1Type}`);
      out.push(`Button2Type=${a.button2Type}`);
      out.push(`Button3Type=${a.button3Type}`);
      out.push(`Prescaler=${a.prescaler}`);
      out.push('');
      out.push(`[AxesCurvesConfig_${i}]`);
      for (let j = 0; j < 11; ++j) out.push(`Point_${j}=${a.curve[j]}`);
      out.push('');
    }
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const a2b = this.getAxisToButtons(i);
      out.push(`[Axes2bConfig_${i}]`);
      out.push(`ButtonsCount=${a2b.buttonsCnt}`);
      for (let j = 0; j < 13; ++j) out.push(`Point_${j}=${a2b.points[j]}`);
      out.push('');
    }
    for (let i = 0; i < MAX_SHIFT_REG_NUM; ++i) {
      const sr = this.getShiftRegister(i);
      out.push(`[ShiftRegsConfig_${i}]`);
      out.push(`ShiftType=${sr.type}`);
      out.push(`ButtonCnt=${sr.buttonCnt}`);
      out.push('');
    }
    for (let i = 0; i < MAX_ENCODERS_NUM; ++i) {
      out.push(`[EncodersConfig_${i}]`);
      out.push(`EncType=${this.getEncoder(i)}`);
      out.push('');
    }
    out.push('[LedsPWMConfig]');
    const pwmPins = ['PinPA8', 'PinPB0', 'PinPB1', 'PinPB4'];
    for (let i = 0; i < 4; ++i) {
      const p = this.getLedPwm(i);
      out.push(`${pwmPins[i]}=${p.dutyCycle}`);
      out.push(`${pwmPins[i]}_AxisEnabled=${p.isAxis ? 'true' : 'false'}`);
      out.push(`${pwmPins[i]}_AxisNum=${p.axisNum}`);
    }
    out.push('');
    out.push('[LedsMonoConfig]');
    for (let i = 0; i < 4; ++i) out.push(`Timer_${i + 1}=${this.getLedTimer(i)}`);
    out.push('');
    for (let i = 0; i < MAX_LEDS_NUM; ++i) {
      const l = this.getLedMono(i);
      out.push(`[LedsConfig_${i}]`);
      out.push(`InputNum=${l.inputNum}`);
      out.push(`LedType=${l.type}`);
      out.push(`Timer=${l.timer}`);
      out.push('');
    }
    const rgb = this.getRgbSettings();
    out.push('[LedsRGBConfig]');
    out.push(`Effect=${rgb.effect}`);
    out.push(`Count=${rgb.count}`);
    out.push(`Brightness=${rgb.brightness}`);
    out.push(`Delay=${rgb.delayMs}`);
    for (let i = 0; i < NUM_RGB_LEDS; ++i) {
      const l = this.getRgbLed(i);
      out.push(`Red_${i}=${l.r}`);
      out.push(`Green_${i}=${l.g}`);
      out.push(`Blue_${i}=${l.b}`);
      out.push(`InputNum_${i}=${l.inputNum}`);
      out.push(`Inverted_${i}=${l.isInverted ? 'true' : 'false'}`);
    }
    return out.join('\r\n') + '\r\n';
  }
}
