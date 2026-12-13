// Shift Registers, Encoders, and LEDs / PWM / ARGB (with animated preview & live Host LED Test).
import {
  AXIS_NAMES,
  ENCODER_TYPES,
  LED_MONO_TYPES,
  MAX_BUTTONS_NUM,
  MAX_ENCODERS_NUM,
  MAX_LEDS_NUM,
  MAX_SHIFT_REG_NUM,
  NUM_RGB_LEDS,
  PIN_NAMES,
  PWM_PIN_LABELS,
  RGB_EFFECTS,
  SHIFT_REG_TYPES,
} from '../protocol.js';
import { getLang } from '../i18n.js';

export function renderShiftsView(container, ctx) {
  const { config, onChange } = ctx;
  const ru = getLang() === 'ru';
  const res = config.computeResources();

  const latchPins = [], dataPins = [], clkPins = [];
  for (let i = 0; i < PIN_NAMES.length; ++i) {
    const p = config.getPin(i);
    if (p === 19) latchPins.push(PIN_NAMES[i]);
    if (p === 20) dataPins.push(PIN_NAMES[i]);
    if (p === 28) clkPins.push(PIN_NAMES[i]);
  }

  container.innerHTML = `<div class="stack" id="srCards"></div>
    <p class="muted" data-help-topic="Registers">${ru ? 'Назначьте LATCH, CLK и DATA на вкладке «Пины». Всего кнопок с регистров' : 'Set LATCH, CLK and DATA in Pins. Shift register buttons'} · ${res.shiftRegButtons}</p>`;
  const host = container.querySelector('#srCards');
  const field = (topic, label, value) => `<div data-help-topic="${topic}"><span>${label}</span>${value || '—'}</div>`;
  for (let i = 0; i < MAX_SHIFT_REG_NUM; ++i) {
    const sr = config.getShiftRegister(i);
    const data = dataPins[i];
    // Match the shared LATCH / CLK lines in ShiftRegisterInit.
    const latch = latchPins[i] || (data && latchPins[Math.min(latchPins.length, MAX_SHIFT_REG_NUM)-1]);
    const clock = clkPins[i] || (data && latch && clkPins[Math.min(clkPins.length, MAX_SHIFT_REG_NUM)-1]);
    const card = document.createElement('section');
    card.className = 'card register-row' + (latch && clock && data ? ' active' : '');
    card.innerHTML = `
      <strong class="channel">${i + 1}</strong>
      ${field('Latch', 'LATCH', latch)}
      ${field('Clock', 'CLK', clock)}
      ${field('Data', 'DATA', data)}
      <label data-help-dynamic="shiftRegType">${ru ? 'Тип регистра' : 'Register type'}
        <select data-f="type">${SHIFT_REG_TYPES.map(([v, lbl]) => `<option value="${v}" ${v === sr.type ? 'selected' : ''}>${lbl}</option>`).join('')}</select>
      </label>
      ${field('Registers', ru ? 'Регистров' : 'Registers', String(Math.ceil(sr.buttonCnt/8)))}
      <label data-help-topic="Registers">${ru ? 'Кнопок' : 'Buttons'}
        <input type="number" data-f="buttonCnt" min="0" max="128" value="${sr.buttonCnt}" />
      </label>`;
    card.addEventListener('change', () => {
      config.setShiftRegister(i, {
        type: parseInt(card.querySelector('[data-f="type"]').value, 10) || 0,
        buttonCnt: parseInt(card.querySelector('[data-f="buttonCnt"]').value, 10) || 0,
      });
      onChange();
    });
    host.appendChild(card);
  }
}

export function renderEncodersView(container, ctx) {
  const { config, onDirtyOnly } = ctx;
  const ru = getLang() === 'ru';
  const inputs = [[], []];
  for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
    const type = config.getButton(i).type;
    if (type === 23 || type === 24) inputs[type-23].push((ru ? 'Кнопка ' : 'Button ') + (i+1));
  }
  const header = `<div class="encoder-row encoder-head"><span></span><span>${ru ? 'Вход A' : 'Input A'}</span>
    <span>${ru ? 'Вход B' : 'Input B'}</span><span>${ru ? 'Тип энкодера' : 'Encoder type'}</span></div>`;
  const row = (index, a, b) => {
    const name = index ? (ru ? 'Энкодер ' : 'Encoder ') + index : (ru ? 'Быстрый энкодер' : 'Fast encoder');
    const mode = config.getEncoder(index);
    return `<div class="encoder-row ${a && b ? 'active' : ''}">
      <strong class="channel">${index || 'F'}</strong>
      <span>${a || '—'}</span><span>${b || '—'}</span>
      <select aria-label="${name}" data-encoder="${index}" data-help-topic="Rate">
        ${ENCODER_TYPES.filter(([v]) => index || v).map(([v]) =>
          `<option value="${v}" ${v === mode ? 'selected' : ''}>${ru ? 'Энкодер' : 'Encoder'} ${1 << v}×</option>`).join('')}
      </select>
    </div>`;
  };
  container.innerHTML = `
    <section class="card encoder-panel">
      <h2 data-help-topic="Fast">${ru ? 'Быстрый энкодер' : 'Fast encoder'}</h2>
      ${header}${row(0, config.getPin(8) === 6 && 'A8', config.getPin(9) === 6 && 'A9')}
    </section>
    <section class="card encoder-panel">
      <h2 data-help-topic="Slow">${ru ? 'Медленные энкодеры' : 'Slow encoders'}</h2>
      ${header}
      ${Array.from({ length: MAX_ENCODERS_NUM-1 }, (_, i) => row(i+1, inputs[0][i], inputs[1][i])).join('')}
    </section>`;
  for (const select of container.querySelectorAll('[data-encoder]')) {
    select.onchange = () => {
      config.setEncoder(Number(select.dataset.encoder), Number(select.value));
      onDirtyOnly();
    };
  }
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((x) => (x & 0xFF).toString(16).padStart(2, '0')).join('');
}
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return { r: 255, g: 255, b: 255 };
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

export class LedsView {
  constructor() {
    this.selectedRgb = new Set([0]);
    this.hostLedMask = 0;
    this.animTimer = null;
    this.phase = 0;
    this.rgbDots = [];
  }

  destroy() {
    if (this.animTimer) { clearInterval(this.animTimer); this.animTimer = null; }
  }

  render(container, ctx) {
    this.destroy();
    const { config, onChange, onHostLedMask } = ctx;
    const ru = getLang() === 'ru';
    const res = config.computeResources();
    const rgb = config.getRgbSettings();

    this.selectedRgb = new Set([...this.selectedRgb].filter(i => i < Math.max(10, rgb.count)));
    if (!this.selectedRgb.size) this.selectedRgb.add(0);
    const firstSel = [...this.selectedRgb][0] ?? 0;
    const selLed = config.getRgbLed(Math.min(NUM_RGB_LEDS - 1, firstSel));

    container.innerHTML = `
      <div class="grid-2">
        <!-- PWM LEDs -->
        <div class="card">
          <div class="card-head">
            <h2 data-help-topic="Pwm">${ru ? 'ШИМ светодиодов' : 'PWM LEDs'}</h2>
            <span class="muted">PA8, PB0, PB1, PB4</span>
          </div>
          <div id="pwmList" class="stack"></div>
        </div>

        <!-- Mono LEDs + Host LED Test -->
        <div class="card">
          <div class="card-head">
            <h2 data-help-topic="Mono">${ru ? 'Светодиоды и таймеры' : 'Mono LEDs & Blink Timers'}</h2>
            <span class="muted" data-help-topic="LedTotal">${ru ? 'Настроено:' : 'Configured:'} <strong>${res.totalLeds}</strong> / ${MAX_LEDS_NUM}</span>
          </div>
          <div class="table-wrap" style="max-height:240px;margin-top:8px;">
            <table class="data-table">
              <thead><tr><th>#</th><th data-help-topic="LedButton">${ru ? 'Вход (0=выкл)' : 'Input'}</th><th data-help-topic="LedNormal">${ru ? 'Тип' : 'Type'}</th><th data-help-topic="Blink">${ru ? 'Таймер' : 'Timer'}</th></tr></thead>
              <tbody id="monoLedBody"></tbody>
            </table>
          </div>
          <div class="mini-grid-4" id="ledTimers" data-help-topic="Blink"></div>
          <details class="host-test"><summary data-help-topic="Host">${ru ? 'Проверка светодиодов по USB' : 'USB LED test'}</summary>
            <div class="host-led-row" id="hostLedRow"></div>
          </details>
        </div>
      </div>

      <!-- ARGB WS2812B / PL9823 -->
      <div class="card">
        <div class="card-head">
          <h2 data-help-topic="Strip">${ru ? 'Адресные светодиоды ARGB (WS2812B / PL9823, пин A10)' : 'Addressable ARGB LEDs (WS2812B / PL9823, Pin A10)'}</h2>
          <span class="pill" data-help-topic="Strip">${res.hasRgbPin ? (ru ? 'Пин A10 активен' : 'Pin A10 active') : (ru ? 'Назначьте A10 в Пинах' : 'Assign A10 in Pins')}</span>
        </div>

        <div class="form-grid compact">
          <label data-help-dynamic="rgbEffect">${ru ? 'Режим эффекта' : 'Effect'}
            <select id="rgbEffect">
              ${RGB_EFFECTS.map(([v, en, r]) => `<option value="${v}" ${v === rgb.effect ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}
            </select>
          </label>
          <label data-help-topic="Strip">${ru ? 'Количество (0–50)' : 'LED Count (0–50)'}
            <input id="rgbCount" type="number" min="0" max="50" value="${rgb.count}" />
          </label>
          <label data-help-topic="Strip">${ru ? 'Яркость (0–255)' : 'Brightness (0–255)'}
            <input id="rgbBright" type="range" min="0" max="255" value="${rgb.brightness}" />
          </label>
          <label data-help-topic="Interval">${ru ? 'Задержка эффекта (мс)' : 'Effect Delay (ms)'}
            <input id="rgbDelay" type="number" min="0" max="65535" value="${rgb.delayMs}" />
          </label>
        </div>

        <div class="card-subhead">${ru ? 'Предпросмотр ленты · Shift + клик для выбора нескольких LED' : 'Live Strip Preview (click / Shift+click to select)'}</div>
        <div id="rgbStripPreview" class="rgb-strip"></div>

        <div class="rgb-editor-bar">
          <label class="inline-check" data-help-topic="Color">${ru ? 'Цвет выбранных:' : 'Color:'}
            <input id="rgbColorPicker" type="color" value="${rgbToHex(selLed.r, selLed.g, selLed.b)}" />
          </label>
          <div class="swatch-row" data-help-topic="Color">
            ${['#ff0000', '#ff8800', '#ffee00', '#00ff55', '#00e5ff', '#2563eb', '#a855f7', '#ffffff', '#000000']
              .map((c) => `<button class="swatch" data-swatch="${c}" style="background:${c}" title="${c}"></button>`).join('')}
          </div>
          <label class="inline-check" data-help-topic="LedButton">${ru ? 'Вход. кнопка (0=всегда):' : 'Input btn:'}
            <input id="rgbInputBtn" type="number" min="0" max="128" value="${selLed.inputNum + 1}" style="width:62px;" />
          </label>
          <label class="inline-check" data-help-topic="LedInverse">
            <input id="rgbInvert" type="checkbox" ${selLed.isInverted ? 'checked' : ''} /> ${ru ? 'Инверсия' : 'Invert'}
          </label>
          <button id="rgbSelectAll" class="btn sm ghost">${ru ? 'Выбрать все' : 'Select all'}</button>
        </div>
      </div>
    `;

    // PWM list
    const pwmHost = container.querySelector('#pwmList');
    for (let i = 0; i < 4; ++i) {
      const p = config.getLedPwm(i);
      const row = document.createElement('div');
      row.className = 'subcard' + (res.pwmPinsActive[i] ? ' active' : '');
      row.innerHTML = `
        <div class="pwm-row">
          <strong data-help-topic="Pwm">${PWM_PIN_LABELS[i]}</strong>
          <input type="range" data-f="dutyCycle" data-help-topic="Pwm" min="0" max="100" value="${p.dutyCycle}" />
          <span class="mono" data-duty>${p.dutyCycle}%</span>
          <label class="inline-check" data-help-topic="PwmAxis"><input type="checkbox" data-f="isAxis" ${p.isAxis ? 'checked' : ''} /> ${ru ? 'От оси' : 'Axis'}</label>
          <select data-f="axisNum" data-help-topic="PwmAxis" style="width:92px;" ${p.isAxis ? '' : 'disabled'}>
            ${AXIS_NAMES.map((n, idx) => `<option value="${idx}" ${idx === p.axisNum ? 'selected' : ''}>${n}</option>`).join('')}
          </select>
        </div>
      `;
      row.addEventListener('input', () => {
        const duty = parseInt(row.querySelector('[data-f="dutyCycle"]').value, 10) || 0;
        row.querySelector('[data-duty]').textContent = `${duty}%`;
      });
      row.addEventListener('change', () => {
        const isAx = row.querySelector('[data-f="isAxis"]').checked;
        config.setLedPwm(i, {
          dutyCycle: parseInt(row.querySelector('[data-f="dutyCycle"]').value, 10) || 0,
          isAxis: isAx,
          axisNum: parseInt(row.querySelector('[data-f="axisNum"]').value, 10) || 0,
        });
        onChange();
      });
      pwmHost.appendChild(row);
    }

    // Mono timers
    const timersEl = container.querySelector('#ledTimers');
    for (let i = 0; i < 4; ++i) {
      const l = document.createElement('label');
      l.innerHTML = `<span>${ru ? 'Таймер' : 'Timer'} ${i + 1} (${ru ? 'мс' : 'ms'})</span><input type="number" min="0" max="65535" value="${config.getLedTimer(i)}" />`;
      l.querySelector('input').addEventListener('change', (e) => {
        config.setLedTimer(i, parseInt(e.target.value, 10) || 0);
        onChange();
      });
      timersEl.appendChild(l);
    }

    // Host LED Test buttons (24 bits)
    const hostRow = container.querySelector('#hostLedRow');
    for (let i = 0; i < MAX_LEDS_NUM; ++i) {
      const b = document.createElement('button');
      b.className = 'btn-cell host-led-btn' + ((this.hostLedMask & (1 << i)) ? ' on' : '');
      b.textContent = String(i + 1);
      b.title = `Host LED #${i + 1}`;
      b.addEventListener('click', () => {
        this.hostLedMask ^= (1 << i);
        b.classList.toggle('on', !!(this.hostLedMask & (1 << i)));
        onHostLedMask(this.hostLedMask);
      });
      hostRow.appendChild(b);
    }

    // Mono LEDs table
    const monoBody = container.querySelector('#monoLedBody');
    const monoCount = Math.max(res.totalLeds, 8);
    for (let i = 0; i < Math.min(MAX_LEDS_NUM, monoCount); ++i) {
      const l = config.getLedMono(i);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td><input type="number" data-f="inputNum" data-help-topic="LedButton" min="0" max="128" value="${l.inputNum + 1}" style="width:64px;" /></td>
        <td><select data-f="type" data-help-dynamic="ledMonoType">${LED_MONO_TYPES.map(([v, en, r]) => `<option value="${v}" ${v === l.type ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}</select></td>
        <td><select data-f="timer" data-help-topic="Blink">
          <option value="-1" ${l.timer < 0 ? 'selected' : ''}>—</option>
          ${[0, 1, 2, 3].map((t) => `<option value="${t}" ${t === l.timer ? 'selected' : ''}>T${t + 1}</option>`).join('')}
        </select></td>
      `;
      tr.addEventListener('change', () => {
        config.setLedMono(i, {
          inputNum: Math.min(128, Math.max(0, parseInt(tr.querySelector('[data-f="inputNum"]').value, 10) || 0)) - 1,
          type: parseInt(tr.querySelector('[data-f="type"]').value, 10) || 0,
          timer: parseInt(tr.querySelector('[data-f="timer"]').value, 10),
        });
        tr.querySelector('[data-f="inputNum"]').value = config.getLedMono(i).inputNum + 1;
        ctx.onDirtyOnly();
      });
      monoBody.appendChild(tr);
    }

    // ARGB settings & strip
    const saveRgbHead = () => {
      config.setRgbSettings({
        effect: parseInt(container.querySelector('#rgbEffect').value, 10) || 0,
        count: parseInt(container.querySelector('#rgbCount').value, 10) || 0,
        brightness: parseInt(container.querySelector('#rgbBright').value, 10) || 0,
        delayMs: parseInt(container.querySelector('#rgbDelay').value, 10) || 0,
      });
      onChange();
    };
    ['#rgbEffect', '#rgbCount', '#rgbBright', '#rgbDelay'].forEach((id) => {
      container.querySelector(id).addEventListener('change', saveRgbHead);
    });

    const stripEl = container.querySelector('#rgbStripPreview');
    this.rgbDots = [];
    const shownCount = Math.max(rgb.count, 10);
    for (let i = 0; i < Math.min(NUM_RGB_LEDS, shownCount); ++i) {
      const l = config.getRgbLed(i);
      const dot = document.createElement('button');
      dot.className = 'rgb-dot' + (this.selectedRgb.has(i) ? ' selected' : '') + (i >= rgb.count ? ' inactive' : '');
      dot.textContent = String(i + 1);
      dot.style.setProperty('--led', `rgb(${l.r},${l.g},${l.b})`);
      dot.setAttribute('aria-pressed', String(this.selectedRgb.has(i)));
      dot.addEventListener('click', (ev) => {
        if (ev.shiftKey) {
          if (this.selectedRgb.has(i) && this.selectedRgb.size > 1) this.selectedRgb.delete(i);
          else this.selectedRgb.add(i);
        } else {
          this.selectedRgb = new Set([i]);
        }
        this.render(container, ctx);
      });
      stripEl.appendChild(dot);
      this.rgbDots.push(dot);
    }

    const applyColorToSelected = (hex) => {
      const { r, g, b } = hexToRgb(hex);
      for (const idx of this.selectedRgb) {
        const cur = config.getRgbLed(idx);
        cur.r = r; cur.g = g; cur.b = b;
        config.setRgbLed(idx, cur);
        this.rgbDots[idx]?.style.setProperty('--led', hex);
      }
      container.querySelector('#rgbColorPicker').value = hex;
      ctx.onDirtyOnly();
    };
    container.querySelector('#rgbColorPicker').addEventListener('input', (e) => applyColorToSelected(e.target.value));
    container.querySelectorAll('[data-swatch]').forEach((sw) => {
      sw.addEventListener('click', () => applyColorToSelected(sw.dataset.swatch));
    });
    container.querySelector('#rgbInputBtn').addEventListener('change', (e) => {
      const inp = (parseInt(e.target.value, 10) || 0) - 1;
      for (const idx of this.selectedRgb) {
        const cur = config.getRgbLed(idx);
        cur.inputNum = inp;
        config.setRgbLed(idx, cur);
      }
      onChange();
    });
    container.querySelector('#rgbInvert').addEventListener('change', (e) => {
      for (const idx of this.selectedRgb) {
        const cur = config.getRgbLed(idx);
        cur.isInverted = e.target.checked;
        config.setRgbLed(idx, cur);
      }
      onChange();
    });
    container.querySelector('#rgbSelectAll').addEventListener('click', () => {
      this.selectedRgb = new Set(Array.from({ length: Math.max(rgb.count, 1) }, (_, i) => i));
      this.render(container, ctx);
    });

    // Live animation for Rainbow / Flow effects
    if (rgb.effect === 2 || rgb.effect === 3) {
      let offset = 0;
      this.animTimer = setInterval(() => {
        this.phase = (this.phase + 6) % 360;
        const n = Math.min(rgb.count, this.rgbDots.length);
        if (!n) return;
        offset = (offset + 1) % n;
        for (let i = 0; i < n; ++i) {
          const saved = config.getRgbLed((i - offset + n) % n);
          const [r, g, b] = rgb.effect === 2
            ? hslToRgb((this.phase + i * 360 / n) % 360, 0.95, 0.52)
            : [saved.r, saved.g, saved.b];
          this.rgbDots[i].style.setProperty('--led', `rgb(${r},${g},${b})`);
        }
      }, Math.max(16, rgb.delayMs));
    }
  }
}
