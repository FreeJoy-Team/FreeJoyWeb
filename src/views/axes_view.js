// Axes view: 8 axis cards, live Raw/Out bars, 1-click Live Calibration, A2B threshold slider, Extended settings.
import {
  AXIS_BUTTON_TYPES_13,
  AXIS_BUTTON_TYPES_2,
  AXIS_FUNCTIONS,
  AXIS_NAMES,
  I2C_ADDRESSES,
  MAX_AXIS_NUM,
} from '../protocol.js';
import { icon } from '../icons.js';
import { PIN_TYPE_MAP } from '../pins_meta.js';
import { getLang } from '../i18n.js';

export class AxesView {
  constructor() {
    this.calibrating = new Set(); // axis indices currently recording min/max
    this.expanded = new Set();    // axis indices with Extended drawer open
    this.dom = [];
  }

  render(container, ctx) {
    const { config, onChange } = ctx;
    const ru = getLang() === 'ru';
    const res = config.computeResources();

    // Build dynamic axis source list: -1=None, -2=Encoder, -3=I2C, plus configured axis pins
    const sourceOpts = [
      [-1, ru ? 'Нет' : 'None'],
      [-2, ru ? 'Энкодер' : 'Encoder'],
      ...(res.hasI2c ? [[-3, 'I2C']] : []),
      ...res.axisSourcePins.map((p) => {
        const def = PIN_TYPE_MAP.get(p.pinType);
        return [p.pinIdx, `${p.name} — ${def ? (ru ? def.ru : def.en) : p.pinType}`];
      }),
    ];

    container.innerHTML = `<div class="axes-cards" id="axesCardsRoot"></div>`;
    const root = container.querySelector('#axesCardsRoot');
    this.dom = [];

    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const a = config.getAxis(i);
      const a2b = config.getAxisToButtons(i);
      const isCal = this.calibrating.has(i);
      const isExp = this.expanded.has(i);

      // Ensure current sourceMain appears even if its pin wasn't configured yet
      const optsForAxis = [...sourceOpts];
      if (!optsForAxis.some(([v]) => v === a.sourceMain)) {
        optsForAxis.push([a.sourceMain, `#${a.sourceMain}`]);
      }

      const card = document.createElement('div');
      card.className = 'card axis-card' + (isCal ? ' calibrating' : '');
      card.innerHTML = `
        <div class="axis-body">
          <div class="axis-source">
            <div class="axis-title-group">
              <strong class="axis-badge">${AXIS_NAMES[i]}</strong>
              <label class="inline-check" data-help-topic="Output"><input type="checkbox" data-f="outEnabled" ${a.outEnabled ? 'checked' : ''} />${ru ? 'Выход' : 'Output'}</label>
              <label class="inline-check" data-help-topic="Reverse"><input type="checkbox" data-f="inverted" ${a.inverted ? 'checked' : ''} />${ru ? 'Инверсия' : 'Invert'}</label>
            </div>
            <label class="a2b-head" data-help-topic="Zones">${ru ? 'Кнопки из оси' : 'Axis buttons'}
              <input type="number" data-a2b-cnt min="0" max="12" value="${a2b.buttonsCnt}" />
            </label>
            <label data-help-topic="Source">${ru ? 'Источник оси' : 'Axis source'}
              <select data-f="sourceMain">
                ${optsForAxis.map(([v, lbl]) => `<option value="${v}" ${v === a.sourceMain ? 'selected' : ''}>${lbl}</option>`).join('')}
              </select>
            </label>
          </div>
          <div class="axis-monitor">
            <div class="axis-value" data-help-topic="Monitor">Out<div class="bar-track"><div class="bar-fill" data-bar-out style="width:50%"></div><strong data-out>0</strong></div></div>
            <div class="axis-value" data-help-topic="Monitor">Raw<div class="bar-track"><div class="bar-fill raw" data-bar-raw style="width:50%"></div><strong data-raw>0</strong></div></div>
            <div class="a2b-points" data-a2b-points data-help-topic="Zones"></div>
            <button class="link-btn" data-act="toggleExt" aria-expanded="${isExp}" data-help-topic="Extended">${ru ? 'Расширенные настройки' : 'Extended settings'} ${icon('down',16)}</button>
          </div>
          <div class="axis-cal">
            <div class="btn-row">
              <button class="btn sm ${isCal ? 'primary' : ''}" data-act="calib" data-help-topic="Calibrate">${isCal ? (ru ? 'Стоп' : 'Stop') : (ru ? 'Калибровать' : 'Calibrate')}</button>
              <button class="btn sm" data-act="center" data-help-topic="SetCenter">${ru ? 'Центр' : 'Set center'}</button>
              <button class="btn icon-btn" data-act="resetCal" data-help-topic="ResetCal" aria-label="${ru ? 'Сбросить калибровку' : 'Reset calibration'}">${icon('reset',16)}</button>
            </div>
            <label data-help-topic="Endpoints">${ru ? 'Минимум' : 'Minimum'}<input type="number" data-f="calibMin" min="-32767" max="32767" value="${a.calibMin}" /></label>
            <div data-help-topic="Center"><label class="inline-check"><input type="checkbox" data-f="isCentered" ${a.isCentered ? 'checked' : ''}>${ru ? 'Центр' : 'Center'}</label>
              <input type="number" aria-label="${ru ? 'Центр' : 'Center'}" data-f="calibCenter" min="-32767" max="32767" value="${a.calibCenter}" /></div>
            <label data-help-topic="Endpoints">${ru ? 'Максимум' : 'Maximum'}<input type="number" data-f="calibMax" min="-32767" max="32767" value="${a.calibMax}" /></label>
          </div>
        </div>

        <div class="axis-ext ${isExp ? '' : 'hidden'}">
          <div class="form-grid compact">
            <label data-help-topic="Filter">${ru ? 'Фильтр (0–7)' : 'Filter (0–7)'}<input type="number" data-f="filter" min="0" max="7" value="${a.filter}" /></label>
            <label data-help-topic="Dead">${ru ? 'Мёртвая зона' : 'Deadband'}<input type="number" data-f="deadbandSize" min="0" max="127" value="${a.deadbandSize}" /></label>
            <label class="inline-check" style="align-self:end;padding-bottom:6px;" data-help-topic="Dynamic"><input type="checkbox" data-f="isDynamicDeadband" ${a.isDynamicDeadband ? 'checked' : ''} /> ${ru ? 'Динам. мёртвая зона' : 'Dynamic deadband'}</label>
            <label data-help-topic="Resolution">${ru ? 'Разрядность (бит)' : 'Resolution (bits)'}<input type="number" data-f="resolution" min="1" max="16" value="${a.resolution + 1}" /></label>
            <label data-help-topic="Channel">${ru ? 'Канал / Энкодер' : 'Channel / Encoder'}<input type="number" data-f="channel" min="0" max="15" value="${a.channel}" /></label>
            <label data-help-topic="Offset">${ru ? 'Сдвиг угла (°)' : 'Offset angle (°)'}<input type="number" data-f="offsetAngle" min="0" max="225" step="15" value="${a.offsetAngle * 15}" /></label>
            <label data-help-topic="Scale">${ru ? 'Масштаб (%)' : 'Prescaler (%)'}<input type="number" data-f="prescaler" min="0" max="255" value="${a.prescaler}" /></label>
            <label data-help-topic="Address">${ru ? 'Адрес I2C' : 'I2C Address'}
              <select data-f="i2cAddress">
                ${I2C_ADDRESSES.map(([v, lbl]) => `<option value="${v}" ${v === a.i2cAddress ? 'selected' : ''}>${lbl}</option>`).join('')}
              </select>
            </label>
            <label data-help-dynamic="axisFunc">${ru ? 'Функция микса' : 'Mix Function'}
              <select data-f="function">
                ${AXIS_FUNCTIONS.map(([v, en, r]) => `<option value="${v}" ${v === a.function ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}
              </select>
            </label>
            <label data-help-topic="Mix">${ru ? 'Вторая ось' : 'Secondary Axis'}
              <select data-f="sourceSecondary">
                ${AXIS_NAMES.map((n, idx) => `<option value="${idx}" ${idx === a.sourceSecondary ? 'selected' : ''}>${n}</option>`).join('')}
              </select>
            </label>
            <label data-help-topic="Trim">${ru ? 'Шаг триммера' : 'Step Divider'}<input type="number" data-f="divider" min="1" max="255" value="${a.divider}" /></label>
            <label data-help-topic="Aux">${ru ? 'Кнопка 1 (0=выкл)' : 'Aux Btn 1'}<input type="number" data-f="button1" min="0" max="128" value="${a.button1 + 1}" /></label>
            <label data-help-topic="Aux">${ru ? 'Тип кнопки 1' : 'Btn 1 Type'}
              <select data-f="button1Type">
                ${AXIS_BUTTON_TYPES_13.map(([v, en, r]) => `<option value="${v}" ${v === a.button1Type ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}
              </select>
            </label>
            <label data-help-topic="Aux">${ru ? 'Кнопка 2 (0=выкл)' : 'Aux Btn 2'}<input type="number" data-f="button2" min="0" max="128" value="${a.button2 + 1}" /></label>
            <label data-help-topic="Aux">${ru ? 'Тип кнопки 2' : 'Btn 2 Type'}
              <select data-f="button2Type">
                ${AXIS_BUTTON_TYPES_2.map(([v, en, r]) => `<option value="${v}" ${v === a.button2Type ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}
              </select>
            </label>
            <label data-help-topic="Aux">${ru ? 'Кнопка 3 (0=выкл)' : 'Aux Btn 3'}<input type="number" data-f="button3" min="0" max="128" value="${a.button3 + 1}" /></label>
            <label data-help-topic="Aux">${ru ? 'Тип кнопки 3' : 'Btn 3 Type'}
              <select data-f="button3Type">
                ${AXIS_BUTTON_TYPES_13.map(([v, en, r]) => `<option value="${v}" ${v === a.button3Type ? 'selected' : ''}>${ru ? r : en}</option>`).join('')}
              </select>
            </label>
          </div>
        </div>
      `;

      // A2B point chips
      const ptsHost = card.querySelector('[data-a2b-points]');
      if (a2b.buttonsCnt > 0) {
        for (let p = 0; p <= a2b.buttonsCnt; ++p) {
          const inp = document.createElement('input');
          inp.type = 'number';
          inp.min = '0';
          inp.max = '255';
          inp.value = String(a2b.points[p]);
          inp.title = `Point ${p + 1} (0..255)`;
          inp.className = 'a2b-pt-input';
          inp.addEventListener('change', () => {
            const curA2b = config.getAxisToButtons(i);
            curA2b.points[p] = Math.max(0, Math.min(255, parseInt(inp.value, 10) || 0));
            config.setAxisToButtons(i, curA2b);
            onChange();
          });
          ptsHost.appendChild(inp);
        }
      }

      card.querySelector('[data-a2b-cnt]').addEventListener('change', (e) => {
        const cnt = Math.max(0, Math.min(12, parseInt(e.target.value, 10) || 0));
        const curA2b = config.getAxisToButtons(i);
        curA2b.buttonsCnt = cnt;
        if (cnt > 0) {
          for (let p = 0; p <= cnt; ++p) {
            curA2b.points[p] = Math.round((p * 255) / cnt);
          }
        }
        config.setAxisToButtons(i, curA2b);
        onChange();
      });

      card.addEventListener('change', (ev) => {
        const el = ev.target;
        const f = el.dataset.f;
        if (!f) return;
        const cur = config.getAxis(i);
        if (el.type === 'checkbox') cur[f] = el.checked;
        else if (f === 'resolution') cur.resolution = Math.max(0, Math.min(15, (parseInt(el.value, 10) || 16) - 1));
        else if (f === 'offsetAngle') cur.offsetAngle = Math.max(0, Math.min(15, Math.round((parseInt(el.value, 10) || 0) / 15)));
        else if (f === 'button1' || f === 'button2' || f === 'button3') cur[f] = (parseInt(el.value, 10) || 0) - 1;
        else cur[f] = parseInt(el.value, 10) || 0;
        if (!cur.isCentered && (f === 'calibMin' || f === 'calibMax')) {
          cur.calibCenter = Math.round((cur.calibMin + cur.calibMax) / 2);
        }
        config.setAxis(i, cur);
        onChange();
      });

      card.querySelector('[data-act="calib"]').addEventListener('click', () => {
        if (this.calibrating.has(i)) {
          this.calibrating.delete(i);
          ctx.onLog(`Калибровка оси ${AXIS_NAMES[i]} завершена`);
        } else {
          this.calibrating.add(i);
          const cur = config.getAxis(i);
          const rawNow = ctx.state.lastTelemetry ? ctx.state.lastTelemetry.rawAxes[i] : 0;
          cur.calibMin = rawNow;
          cur.calibMax = rawNow;
          cur.calibCenter = rawNow;
          config.setAxis(i, cur);
          ctx.onLog(`Калибровка оси ${AXIS_NAMES[i]} начата — подвигайте ось от края до края`);
        }
        onChange();
      });

      card.querySelector('[data-act="center"]').addEventListener('click', () => {
        const cur = config.getAxis(i);
        const rawNow = ctx.state.lastTelemetry ? ctx.state.lastTelemetry.rawAxes[i] : 0;
        cur.calibCenter = rawNow;
        cur.isCentered = true;
        config.setAxis(i, cur);
        onChange();
      });

      card.querySelector('[data-act="resetCal"]').addEventListener('click', () => {
        this.calibrating.delete(i);
        const cur = config.getAxis(i);
        cur.calibMin = -32767;
        cur.calibCenter = 0;
        cur.calibMax = 32767;
        cur.isCentered = false;
        config.setAxis(i, cur);
        onChange();
      });

      card.querySelector('[data-act="toggleExt"]').addEventListener('click', () => {
        if (this.expanded.has(i)) this.expanded.delete(i);
        else this.expanded.add(i);
        this.render(container, ctx);
      });

      root.appendChild(card);
      this.dom.push({
        rawText: card.querySelector('[data-raw]'),
        outText: card.querySelector('[data-out]'),
        barRaw: card.querySelector('[data-bar-raw]'),
        barOut: card.querySelector('[data-bar-out]'),
        minInp: card.querySelector('[data-f="calibMin"]'),
        centerInp: card.querySelector('[data-f="calibCenter"]'),
        maxInp: card.querySelector('[data-f="calibMax"]'),
      });
    }
  }

  updateTelemetry(t, ctx) {
    if (!this.dom.length) return;
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const raw = t.rawAxes[i];
      const out = t.axes[i];
      const d = this.dom[i];
      d.rawText.textContent = String(raw);
      d.outText.textContent = String(out);
      d.barRaw.style.width = `${Math.max(0, Math.min(100, ((raw + 32768) / 65535) * 100)).toFixed(1)}%`;
      d.barOut.style.width = `${Math.max(0, Math.min(100, ((out + 32768) / 65535) * 100)).toFixed(1)}%`;

      if (this.calibrating.has(i)) {
        const cur = ctx.config.getAxis(i);
        let changed = false;
        if (raw < cur.calibMin) { cur.calibMin = raw; changed = true; }
        if (raw > cur.calibMax) { cur.calibMax = raw; changed = true; }
        if (changed) {
          if (!cur.isCentered) cur.calibCenter = Math.round((cur.calibMin + cur.calibMax) / 2);
          ctx.config.setAxis(i, cur);
          d.minInp.value = String(cur.calibMin);
          d.centerInp.value = String(cur.calibCenter);
          d.maxInp.value = String(cur.calibMax);
          ctx.onDirtyOnly();
        }
      }
    }
  }
}
