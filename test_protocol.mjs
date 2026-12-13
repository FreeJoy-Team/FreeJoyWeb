import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  CPUID_CORTEX_M3_R1P1,
  CPUID_CORTEX_M3_R2P0,
  DEV_CONFIG_SIZE,
  DeviceConfigBuffer,
  FIRMWARE_VERSION,
  TelemetryAssembler,
  crc16,
  formatCpuid,
  formatFirmwareVersion,
} from './src/protocol.js';
import { assignPinWithInteractions, getAllowedPinTypes } from './src/pins_meta.js';

// 1. Struct size & defaults
const cfg = new DeviceConfigBuffer();
assert.equal(cfg.raw.length, DEV_CONFIG_SIZE);
assert.equal(cfg.getFirmwareVersion(), FIRMWARE_VERSION);
assert.equal(cfg.getVid(), 0x0483);
assert.equal(cfg.getPid(), 0x5757);
assert.equal(cfg.getExchangePeriodMs(), 5);

// 2. Pin hardware constraints & auto-interactions
assert.ok(getAllowedPinTypes(0).some((d) => d.id === 5));   // A0 allows Axis Analog
assert.ok(!getAllowedPinTypes(14).some((d) => d.id === 5)); // B3 does NOT allow Axis Analog
assert.ok(getAllowedPinTypes(10).some((d) => d.id === 29)); // A10 allows WS2812B
assert.ok(!getAllowedPinTypes(0).some((d) => d.id === 29)); // A0 does NOT allow WS2812B

assignPinWithInteractions(cfg, 0, 18); // AS5048A CS on A0 -> auto-wires B3=SCK, B4=MISO, B5=MOSI
assert.equal(cfg.getPin(14), 7);
assert.equal(cfg.getPin(15), 9);
assert.equal(cfg.getPin(16), 8);
assignPinWithInteractions(cfg, 21, 25); // B10=I2C SCL -> auto-wires B11=I2C SDA
assert.equal(cfg.getPin(22), 26);

// 3. Full round-trip across ALL sections (Axes, A2B, Buttons, Shifts, ShiftReg, Encoders, PWM, Mono LEDs, ARGB)
cfg.setDeviceName('12345678901234567890123456');
cfg.setVid(0xCAFE);
cfg.setPid(0xBABE);
cfg.setAxisToButtons(0, { buttonsCnt: 3, points: [0, 85, 170, 255, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
cfg.setShiftRegister(0, { type: 2, buttonCnt: 16 });
cfg.setEncoder(2, 2);
cfg.setLedPwm(1, { dutyCycle: 75, axisNum: 3, isAxis: true });
cfg.setLedTimer(0, 250);
cfg.setLedMono(0, { inputNum: 5, type: 1, timer: 2 });
cfg.setRgbSettings({ effect: 2, count: 20, brightness: 120, delayMs: 35 });
cfg.setRgbLed(4, { r: 10, g: 200, b: 99, inputNum: 3, isInverted: true, isDisabled: false });

const snapshot = cfg.clone();
const ini = cfg.exportToIni();
const cfg2 = new DeviceConfigBuffer();
cfg2.loadFromIni(ini);
assert.deepEqual(cfg2.getAxisToButtons(0), cfg.getAxisToButtons(0));
assert.deepEqual(cfg2.getShiftRegister(0), cfg.getShiftRegister(0));
assert.equal(cfg2.getEncoder(2), 2);
assert.deepEqual(cfg2.getLedPwm(1), cfg.getLedPwm(1));
assert.equal(cfg2.getLedTimer(0), 250);
assert.deepEqual(cfg2.getLedMono(0), cfg.getLedMono(0));
assert.deepEqual(cfg2.getRgbSettings(), cfg.getRgbSettings());
assert.deepEqual(cfg2.getRgbLed(4), cfg.getRgbLed(4));
assert.equal(cfg2.diffAgainst(snapshot).length, 0);

cfg2.setDeviceName('Changed');
assert.ok(cfg2.diffAgainst(snapshot).length >= 1);

// 4. Resource counters
const r = cfg.computeResources();
assert.equal(r.axisSources, 1);
assert.equal(r.a2bButtons, 3);
assert.equal(r.hasI2c, true);

// 5. Real rgb.cfg clamping test
const rgbPath = 'C:/Users/123/Documents/FreeJoy/configs/rgb.cfg';
if (fs.existsSync(rgbPath)) {
  const rgbCfg = new DeviceConfigBuffer();
  const res = rgbCfg.loadFromIni(fs.readFileSync(rgbPath, 'utf8'));
  assert.equal(res.clampedButtons, 5);
  assert.equal(rgbCfg.getButton(1).type, 0);
}

// 6. TelemetryAssembler + FJHW + CPUID
const asm = new TelemetryAssembler();
const p0 = new Uint8Array(63);
p0[0] = 0; p0[1] = 0x00; p0[2] = 0x18;
new DataView(p0.buffer).setInt16(1 + 18, 12345, true);
assert.equal(asm.feed(new DataView(p0.buffer)), null);

const p1 = new Uint8Array(63);
p1[0] = 1;
p1[55] = 0x46; p1[56] = 0x4A; p1[57] = 0x48; p1[58] = 0x57;
new DataView(p1.buffer).setUint32(59, CPUID_CORTEX_M3_R2P0, true);
const tClone = asm.feed(new DataView(p1.buffer));
assert.equal(formatFirmwareVersion(tClone.firmwareVersion), 'v1.8.0b0');
assert.equal(tClone.probableClone, true);
assert.equal(formatCpuid(tClone.cpuid), '0x412FC230');

new DataView(p1.buffer).setUint32(59, CPUID_CORTEX_M3_R1P1, true);
assert.equal(asm.feed(new DataView(p1.buffer)).probableClone, false);

// 7. CRC16
assert.equal(crc16(new TextEncoder().encode('123456789')), 0xBB3D);

console.log('PASS: Full FreeJoyWeb protocol, pin rules, round-trip, diff, resources, FJHW/CPUID, CRC16');
