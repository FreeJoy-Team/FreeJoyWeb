// WebHID transport for FreeJoy (v1.7+ / v1.8+) and FreeJoy Flasher bootloader.
import {
  CONFIG_CHUNKS,
  DEV_CONFIG_SIZE,
  REPORT_ID_CONFIG_IN,
  REPORT_ID_CONFIG_OUT,
  REPORT_ID_FIRMWARE,
  REPORT_ID_FLASH,
  REPORT_ID_LED,
  REPORT_ID_PARAM,
  TelemetryAssembler,
  crc16,
} from './protocol.js';

function getOutputReportLength(device, reportId, fallback) {
  for (const col of device.collections || []) {
    for (const rep of col.outputReports || []) {
      if (rep.reportId === reportId) {
        let bits = 0;
        for (const item of rep.items || []) {
          bits += (item.reportSize || 0) * (item.reportCount || 0);
        }
        const bytes = Math.ceil(bits / 8);
        if (bytes > 0) return bytes;
      }
    }
  }
  return fallback;
}

export class FreeJoyWebHID {
  constructor({ onTelemetry, onLog, onDisconnect } = {}) {
    this.device = null;
    this.onTelemetry = onTelemetry || (() => {});
    this.onLog = onLog || (() => {});
    this.onDisconnect = onDisconnect || (() => {});
    this.telemetry = new TelemetryAssembler();
    this.keepaliveTimer = null;
    this.waiter = null;
    this.busy = false;
    this.packetCount = 0;
    this._onInputReport = this._handleInputReport.bind(this);
    this._onHidDisconnect = this._handleDisconnect.bind(this);
    if (navigator.hid) {
      navigator.hid.addEventListener('disconnect', this._onHidDisconnect);
    }
  }

  static isSupported() {
    return typeof navigator !== 'undefined' && 'hid' in navigator;
  }

  async connect() {
    if (!FreeJoyWebHID.isSupported()) {
      throw new Error('WebHID не поддерживается этим браузером. Используйте Chrome, Edge, Opera или Brave.');
    }
    const devices = await navigator.hid.requestDevice({
      filters: [{ usagePage: 0xFF00, usage: 0x01 }],
    });
    if (!devices.length) return null;
    return this.attach(devices[0]);
  }

  async reconnectAuthorized() {
    if (!FreeJoyWebHID.isSupported()) return null;
    const devices = await navigator.hid.getDevices();
    const match = devices.find((d) =>
      (d.collections || []).some((c) => c.usagePage === 0xFF00 && c.usage === 0x01)
    );
    if (!match) return null;
    return this.attach(match);
  }

  async attach(device) {
    if (this.device && this.device !== device) {
      await this.disconnect();
    }
    if (!device.opened) {
      await device.open();
    }
    this.device = device;
    this.telemetry.reset();
    this.packetCount = 0;
    this.device.addEventListener('inputreport', this._onInputReport);
    this.onLog(`Подключено: ${device.productName || 'FreeJoy'} (VID=0x${device.vendorId.toString(16).padStart(4, '0').toUpperCase()} PID=0x${device.productId.toString(16).padStart(4, '0').toUpperCase()})`);
    await this._sendKeepalive();
    this.keepaliveTimer = setInterval(() => {
      if (!this.busy && this.device && this.device.opened) {
        this._sendKeepalive().catch((err) => this.onLog(`Keepalive error: ${err.message}`, 'warn'));
      }
    }, 5000);
    return device;
  }

  async disconnect() {
    if (this.keepaliveTimer) {
      clearInterval(this.keepaliveTimer);
      this.keepaliveTimer = null;
    }
    if (this.waiter) {
      this.waiter.reject(new Error('Устройство отключено'));
      this.waiter = null;
    }
    if (this.device) {
      const dev = this.device;
      this.device = null;
      try { dev.removeEventListener('inputreport', this._onInputReport); } catch {}
      try { if (dev.opened) await dev.close(); } catch {}
    }
    this.telemetry.reset();
  }

  _handleDisconnect(ev) {
    if (this.device && ev.device === this.device) {
      this.onLog('Устройство физически отключено', 'warn');
      this.disconnect().finally(() => this.onDisconnect());
    }
  }

  async _sendKeepalive() {
    if (!this.device || !this.device.opened) return;
    const len = getOutputReportLength(this.device, REPORT_ID_PARAM, 1);
    const buf = new Uint8Array(len);
    await this.device.sendReport(REPORT_ID_PARAM, buf);
  }

  _handleInputReport(ev) {
    const { reportId, data } = ev;
    if (this.waiter && this.waiter.reportId === reportId) {
      const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      if (this.waiter.predicate(bytes)) {
        const w = this.waiter;
        this.waiter = null;
        w.resolve(new Uint8Array(bytes));
        return;
      }
    }
    if (reportId === REPORT_ID_PARAM) {
      this.packetCount++;
      const parsed = this.telemetry.feed(data);
      if (parsed) this.onTelemetry(parsed);
    }
  }

  _waitReport(reportId, predicate, timeoutMs) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.waiter && this.waiter.timer === timer) {
          this.waiter = null;
          reject(new Error('TIMEOUT'));
        }
      }, timeoutMs);
      this.waiter = {
        reportId,
        predicate,
        timer,
        resolve: (val) => { clearTimeout(timer); resolve(val); },
        reject: (err) => { clearTimeout(timer); reject(err); },
      };
    });
  }

  async _exchange(reportId, payload, expectedSeq, deadlineMs) {
    const outLen = getOutputReportLength(this.device, reportId, payload.length);
    const outBuf = new Uint8Array(outLen);
    outBuf.set(payload.subarray(0, outLen));

    while (performance.now() < deadlineMs) {
      const waitPromise = this._waitReport(
        reportId,
        (bytes) => bytes.length >= 1 && (bytes[0] === expectedSeq || bytes[0] === 0xFE),
        250
      );
      await this.device.sendReport(reportId, outBuf);
      try {
        const resp = await waitPromise;
        if (resp[0] === 0xFE) {
          throw new Error('Устройство отклонило пакет (несовместимая версия прошивки 0xFE)');
        }
        return resp;
      } catch (err) {
        if (err.message !== 'TIMEOUT') throw err;
      }
    }
    throw new Error(`Тайм-аут обмена (report=${reportId}, seq=${expectedSeq})`);
  }

  async readConfig(onProgress) {
    if (!this.device || !this.device.opened) throw new Error('Нет подключения к устройству');
    this.busy = true;
    const raw = new Uint8Array(DEV_CONFIG_SIZE);
    const deadline = performance.now() + 6000;
    try {
      for (let part = 1; part <= CONFIG_CHUNKS; ++part) {
        const resp = await this._exchange(REPORT_ID_CONFIG_IN, new Uint8Array([part]), part, deadline);
        // resp is 63 bytes: [seq, 62 payload bytes]
        const offset = (part - 1) * 62;
        const copyLen = Math.min(62, DEV_CONFIG_SIZE - offset);
        raw.set(resp.subarray(1, 1 + copyLen), offset);
        if (onProgress) onProgress(part, CONFIG_CHUNKS);
      }
      this.onLog(`Конфигурация считана (${DEV_CONFIG_SIZE} байт, ${CONFIG_CHUNKS} пакетов)`);
      return raw;
    } finally {
      this.busy = false;
      setTimeout(() => this._sendKeepalive().catch(() => {}), 2100);
    }
  }

  async writeConfig(rawBytes, firmwareVersion, onProgress) {
    if (!this.device || !this.device.opened) throw new Error('Нет подключения к устройству');
    if (rawBytes.length !== DEV_CONFIG_SIZE) throw new Error('Неверный размер конфигурации');
    this.busy = true;
    const img = new Uint8Array(rawBytes);
    if (firmwareVersion) {
      img[0] = firmwareVersion & 0xFF;
      img[1] = (firmwareVersion >> 8) & 0xFF;
    }
    const deadline = performance.now() + 8000;
    try {
      // Exact protocol from Qt HidDevice::writeConfigToDevice:
      // send part 0 (zeros) -> wait ack 1 -> send part 1 -> wait ack 2 -> ... -> send last part (commits & reboots!)
      let payload = new Uint8Array(63);
      payload[0] = 0;
      for (let part = 1; part <= CONFIG_CHUNKS; ++part) {
        await this._exchange(REPORT_ID_CONFIG_OUT, payload, part, deadline);
        payload = new Uint8Array(63);
        payload[0] = part;
        const offset = (part - 1) * 62;
        const copyLen = Math.min(62, DEV_CONFIG_SIZE - offset);
        payload.set(img.subarray(offset, offset + copyLen), 1);
        if (onProgress) onProgress(part, CONFIG_CHUNKS);
      }
      // Last packet commits Flash and resets MCU — never retry it.
      const outLen = getOutputReportLength(this.device, REPORT_ID_CONFIG_OUT, 63);
      const finalBuf = new Uint8Array(outLen);
      finalBuf.set(payload.subarray(0, outLen));
      await this.device.sendReport(REPORT_ID_CONFIG_OUT, finalBuf);
      this.onLog('Конфигурация записана. Плата перезагружается...');
    } finally {
      this.busy = false;
    }
  }

  async enterBootloader() {
    if (!this.device || !this.device.opened) throw new Error('Нет подключения к устройству');
    const outLen = getOutputReportLength(this.device, REPORT_ID_FIRMWARE, 63);
    const buf = new Uint8Array(outLen);
    const cmd = new TextEncoder().encode('bootloader run');
    buf.set(cmd, 0);
    await this.device.sendReport(REPORT_ID_FIRMWARE, buf);
    this.onLog('Отправлена команда перехода в FreeJoy Flasher ("bootloader run")');
  }

  async sendLedMask(mask32) {
    if (!this.device || !this.device.opened) return;
    const outLen = getOutputReportLength(this.device, REPORT_ID_LED, 4);
    const buf = new Uint8Array(outLen);
    const dv = new DataView(buf.buffer);
    dv.setUint32(0, mask32 >>> 0, true);
    await this.device.sendReport(REPORT_ID_LED, buf);
  }
}

// ---- WebHID Bootloader Flasher (VID 0x0483, PID 0xBEBA, Report ID 4) ----
export class FreeJoyFlasherWebHID {
  constructor({ onLog } = {}) {
    this.device = null;
    this.onLog = onLog || (() => {});
  }

  async connect() {
    if (!FreeJoyWebHID.isSupported()) throw new Error('WebHID не поддерживается');
    const devices = await navigator.hid.requestDevice({
      filters: [{ vendorId: 0x0483, productId: 0xBEBA }],
    });
    if (!devices.length) return null;
    const dev = devices[0];
    if (!dev.opened) await dev.open();
    this.device = dev;
    this.onLog(`Загрузчик подключён: ${dev.productName || 'FreeJoy Flasher'} (0x${dev.vendorId.toString(16)}:0x${dev.productId.toString(16)})`);
    return dev;
  }

  async flash(firmwareBytes, onProgress) {
    if (!this.device || !this.device.opened) throw new Error('Загрузчик не подключён');
    if (firmwareBytes.length === 0 || firmwareBytes.length > 55296) {
      throw new Error(`Недопустимый размер прошивки: ${firmwareBytes.length} Б (макс. 55 296 Б)`);
    }
    const len = firmwareBytes.length;
    const checksum = crc16(firmwareBytes);
    this.onLog(`Старт прошивки: ${len} Б, CRC16=0x${checksum.toString(16).toUpperCase().padStart(4, '0')}`);

    const outLen = getOutputReportLength(this.device, REPORT_ID_FLASH, 63);

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        cleanup();
        reject(new Error('Тайм-аут прошивки (50 с)'));
      }, 50000);

      const onInput = async (ev) => {
        if (ev.reportId !== REPORT_ID_FLASH || ev.data.byteLength < 2) return;
        const cnt = (ev.data.getUint8(0) << 8) | ev.data.getUint8(1);
        if ((cnt & 0xF000) === 0xF000) {
          cleanup();
          if (cnt === 0xF000) {
            if (onProgress) onProgress(100);
            this.onLog('Прошивка успешно завершена (0xF000)!');
            resolve();
          } else if (cnt === 0xF001) reject(new Error('Ошибка размера прошивки (0xF001)'));
          else if (cnt === 0xF002) reject(new Error('Ошибка CRC16 (0xF002)'));
          else if (cnt === 0xF003) reject(new Error('Ошибка стирания Flash (0xF003)'));
          else reject(new Error(`Неизвестный статус загрузчика: 0x${cnt.toString(16)}`));
          return;
        }
        const start = (cnt - 1) * 60;
        if (cnt === 0 || start >= len) {
          cleanup();
          reject(new Error(`Загрузчик запросил некорректный пакет #${cnt}`));
          return;
        }
        const chunk = new Uint8Array(outLen);
        chunk[0] = (cnt >> 8) & 0xFF;
        chunk[1] = cnt & 0xFF;
        chunk[2] = 0;
        const sliceLen = Math.min(60, len - start);
        chunk.set(firmwareBytes.subarray(start, start + sliceLen), 3);
        const pct = Math.min(99, Math.floor((start * 100) / len));
        if (onProgress) onProgress(pct);
        try {
          await this.device.sendReport(REPORT_ID_FLASH, chunk);
        } catch (err) {
          cleanup();
          reject(err);
        }
      };

      const cleanup = () => {
        clearTimeout(timeout);
        if (this.device) {
          try { this.device.removeEventListener('inputreport', onInput); } catch {}
        }
      };

      this.device.addEventListener('inputreport', onInput);

      // Header packet (without reportId): [0, 0, 0, lenLo, lenHi, crcLo, crcHi, ...]
      const hdr = new Uint8Array(outLen);
      hdr[3] = len & 0xFF;
      hdr[4] = (len >> 8) & 0xFF;
      hdr[5] = checksum & 0xFF;
      hdr[6] = (checksum >> 8) & 0xFF;
      this.device.sendReport(REPORT_ID_FLASH, hdr).catch((err) => {
        cleanup();
        reject(err);
      });
    });
  }

  async close() {
    if (this.device) {
      try { if (this.device.opened) await this.device.close(); } catch {}
      this.device = null;
    }
  }
}
