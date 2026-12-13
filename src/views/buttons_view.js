import { BUTTON_TYPES, MAX_BUTTONS_NUM } from '../protocol.js';
import { getLang } from '../i18n.js';

const TICK_US = 500;

function updateRowControls(row, assigned) {
  for (const control of row.querySelectorAll('select, input[type=checkbox]')) {
    control.disabled = !assigned;
  }
}

export class ButtonsView {
  constructor() {
    this.timersOpen = false;
    this.autoFocus = localStorage.getItem('fj_auto_button') !== '0';
    this.prevPhyState = new Uint8Array(16);
    this.phyCells = [];
    this.shiftPills = [];
    this.rowEls = [];
  }

  render(container, ctx) {
    const { config } = ctx;
    const ru = getLang() === 'ru';
    const count = Math.min(config.computeResources().totalButtons, MAX_BUTTONS_NUM);

    const scroll = container.querySelector('.logical-panel .table-wrap');
    const previousTop = scroll?.scrollTop || 0;
    const previousLeft = scroll?.scrollLeft || 0;
    container.innerHTML = `
      <div class="button-layout">
        <section class="card shift-strip" data-help-topic="ShiftKey">
          <strong>${ru ? 'Логическая кнопка' : 'Logical button'}</strong>
          <div id="bvShiftInputs"></div>
        </section>
        <section class="card physical-panel">
          <div class="card-head">
            <h2 data-help-topic="Physical">${ru ? 'Физические кнопки' : 'Physical buttons'}</h2>
          </div>
          <div class="live-scroll">
            <div id="bvPhyGrid" class="btn-grid"></div>
          </div>
        </section>
        <section class="card logical-panel">
          <div class="card-head">
            <h2 data-help-topic="Logical">${ru ? 'Логические кнопки' : 'Logical buttons'}</h2>
            <label class="inline-check" data-help-topic="Auto"><input id="bvAutoFocus" type="checkbox" ${this.autoFocus ? 'checked' : ''}>
              ${ru ? 'Автоназначение при нажатии' : 'Auto-assign on press'}
            </label>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th data-help-topic="Input">${ru ? 'Физ. №' : 'Physical'}</th>
                  <th data-help-topic="Disable">${ru ? 'Откл' : 'Dis'}</th>
                  <th data-help-topic="Invert">${ru ? 'Инв' : 'Inv'}</th>
                  <th data-help-topic="Action">${ru ? 'Функция' : 'Function'}</th>
                  <th data-help-topic="Shift">Shift</th>
                  <th data-help-topic="Delay">${ru ? 'Задержка' : 'Delay'}</th>
                  <th data-help-topic="Press">${ru ? 'Удержание' : 'Press'}</th>
                </tr>
              </thead>
              <tbody id="bvTableBody"></tbody>
            </table>
          </div>
        </section>
        <details class="card timers" ${this.timersOpen ? 'open' : ''}>
          <summary>${ru ? 'Настройки таймеров' : 'Timer settings'}</summary>
          <div class="form-grid">
            <label data-help-topic="Timers">${ru ? 'Таймер 1 (мс)' : 'Timer 1 (ms)'}<input id="btT1" type="number" min="0" max="65535" value="${config.getButtonTimer(0)}" /></label>
            <label data-help-topic="Timers">${ru ? 'Таймер 2 (мс)' : 'Timer 2 (ms)'}<input id="btT2" type="number" min="0" max="65535" value="${config.getButtonTimer(1)}" /></label>
            <label data-help-topic="Timers">${ru ? 'Таймер 3 (мс)' : 'Timer 3 (ms)'}<input id="btT3" type="number" min="0" max="65535" value="${config.getButtonTimer(2)}" /></label>
            <label data-help-topic="Debounce">${ru ? 'Антидребезг (мс)' : 'Debounce (ms)'}<input id="btDeb" type="number" min="0" max="65535" value="${config.getButtonDebounceMs()}" /></label>
            <label data-help-topic="ZoneDelay">${ru ? 'Оси в кнопки (мс)' : 'Axis buttons (ms)'}<input id="btA2b" type="number" min="0" max="65535" value="${config.getA2bDebounceMs()}" /></label>
            <label data-help-topic="EncoderPress">${ru ? 'Импульс энкод. (мс)' : 'Encoder press (ms)'}<input id="btEnc" type="number" min="1" max="255" value="${config.getEncoderPressTimeMs()}" /></label>
            <label data-help-topic="Polling">${ru ? 'Опрос кнопок (мкс)' : 'Button poll (µs)'}<input id="btPoll" type="number" min="${TICK_US}" max="10000" step="${TICK_US}" value="${config.getButtonPollingTicks() * TICK_US}" /></label>
            <label data-help-topic="Polling">${ru ? 'Опрос энкодеров (мкс)' : 'Encoder poll (µs)'}<input id="btPollEnc" type="number" min="${TICK_US}" max="10000" step="${TICK_US}" value="${config.getEncoderPollingTicks() * TICK_US}" /></label>
          </div>
        </details>
      </div>
    `;
    container.querySelector('.timers').ontoggle = event => { this.timersOpen = event.target.open; };
    this.inputsRoot = container.querySelector('#bvTableBody');
    const auto = container.querySelector('#bvAutoFocus');
    auto.onchange = () => {
      this.autoFocus = auto.checked;
      localStorage.setItem('fj_auto_button', auto.checked ? '1' : '0');
    };

    const grid = container.querySelector('#bvPhyGrid');
    this.phyCells = [];
    for (let i = 0; i < count; ++i) {
      const cell = document.createElement('div');
      cell.className = 'btn-cell';
      cell.textContent = i + 1;
      grid.appendChild(cell);
      this.phyCells.push(cell);
    }

    // Shift pills + inputs
    this.shiftPills = [];

    const si = container.querySelector('#bvShiftInputs');
    for (let i = 0; i < 5; ++i) {
      const lbl = document.createElement('label');
      lbl.innerHTML = `<span>Shift ${i + 1}</span><input type="number" min="0" max="128" value="${config.getShiftButton(i) + 1}" />`;
      lbl.querySelector('input').disabled = count === 0;
      this.shiftPills.push(lbl.querySelector('span'));
      lbl.querySelector('input').addEventListener('change', (e) => {
        const value = Math.max(0, Math.min(MAX_BUTTONS_NUM, parseInt(e.target.value, 10) || 0));
        config.setShiftButton(i, value - 1);
        e.target.value = value;
        ctx.onDirtyOnly();
      });
      si.appendChild(lbl);
    }

    // Timers
    const bindNum = (id, fn) => container.querySelector(id).addEventListener('change', (e) => {
      const field = e.target;
      field.value = Math.max(+field.min, Math.min(+field.max, parseInt(field.value, 10) || 0));
      if (field.step) {
        const step = Number(field.step);
        // Match Qt, rounding a half tick down.
        const lower = Math.floor(field.value / step) * step;
        field.value = field.value - lower > step / 2 ? lower + step : lower;
      }
      fn(+field.value);
      ctx.onDirtyOnly();
    });
    bindNum('#btA2b', v => config.setA2bDebounceMs(v));
    bindNum('#btPollEnc', v => config.setEncoderPollingTicks(v / TICK_US));
    bindNum('#btT1', (v) => config.setButtonTimer(0, v));
    bindNum('#btT2', (v) => config.setButtonTimer(1, v));
    bindNum('#btT3', (v) => config.setButtonTimer(2, v));
    bindNum('#btDeb', (v) => config.setButtonDebounceMs(v));
    bindNum('#btEnc', (v) => config.setEncoderPressTimeMs(v));
    bindNum('#btPoll', (v) => config.setButtonPollingTicks(v / TICK_US));

    // The logical table always contains all 128 rows, in firmware order.
    this.rowEls = [];
    const typeOptions = BUTTON_TYPES.map(([id, en, ruName]) => `<option value="${id}">${ru ? ruName : en}</option>`).join('');
    const shiftOpts = [0, 1, 2, 3, 4, 5].map((s) => `<option value="${s}">${s === 0 ? '—' : `Shift ${s}`}</option>`).join('');
    const timerOpts = [0, 1, 2, 3].map((t) => `<option value="${t}">${t === 0 ? '—' : `T${t}`}</option>`).join('');

    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
      const b = config.getButton(i);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${i + 1}</strong></td>
        <td>
          <input type="number" data-f="physicalNum" data-help-topic="Input" min="0" max="${count}" value="${b.physicalNum + 1}" />
        </td>
        <td><input type="checkbox" data-f="isDisabled" data-help-topic="Disable" ${b.isDisabled ? 'checked' : ''} /></td>
        <td><input type="checkbox" data-f="isInverted" data-help-topic="Invert" ${b.isInverted ? 'checked' : ''} /></td>
        <td><select data-f="type" data-help-dynamic="buttonFunc">${typeOptions}</select></td>
        <td><select data-f="shiftMod" data-help-topic="Shift">${shiftOpts}</select></td>
        <td><select data-f="delayTimer" data-help-topic="Delay">${timerOpts}</select></td>
        <td><select data-f="pressTimer" data-help-topic="Press">${timerOpts}</select></td>
      `;
      const physical = tr.querySelector('[data-f="physicalNum"]');
      physical.disabled = count === 0;
      physical.setAttribute('aria-label', (ru ? 'Вход кнопки ' : 'Input for button ') + (i + 1));
      tr.querySelector('[data-f="type"]').value = String(b.type);
      tr.querySelector('[data-f="shiftMod"]').value = String(b.shiftMod);
      tr.querySelector('[data-f="delayTimer"]').value = String(b.delayTimer);
      tr.querySelector('[data-f="pressTimer"]').value = String(b.pressTimer);

      updateRowControls(tr, b.physicalNum >= 0 && b.physicalNum < count);
      tr.addEventListener('change', (ev) => {
        const el = ev.target;
        const f = el.dataset.f;
        if (!f) return;
        const cur = config.getButton(i);
        if (f === 'physicalNum') {
          cur.physicalNum = Math.max(0, Math.min(count, parseInt(el.value, 10) || 0)) - 1;
          el.value = cur.physicalNum + 1;
          updateRowControls(tr, cur.physicalNum >= 0);
        } else {
          cur[f] = el.type === 'checkbox' ? el.checked : Number(el.value);
        }
        config.setButton(i, cur);
        ctx.onDirtyOnly();
      });

      this.inputsRoot.appendChild(tr);
      this.rowEls.push(tr);
    }
    container.querySelector('.table-wrap').scrollTo(previousLeft, previousTop);
  }

  updateTelemetry(t) {
    if (!this.rowEls.length) return;
    const focused = document.activeElement;
    const field = this.autoFocus && document.hasFocus() && this.inputsRoot.contains(focused)
      && focused?.dataset?.f === 'physicalNum' ? focused : null;
    let assigned = false;
    for (let i = 0; i < MAX_BUTTONS_NUM; ++i) {
      const byte = i >> 3;
      const mask = 1 << (i & 7);
      this.rowEls[i].classList.toggle('row-active', !!(t.logButtons[byte] & mask));
      if (i >= this.phyCells.length) continue;
      const pressed = !!(t.phyButtons[byte] & mask);
      this.phyCells[i].classList.toggle('on', pressed);
      if (field && !assigned && pressed && !(this.prevPhyState[byte] & mask)) {
        field.value = i + 1;
        field.dispatchEvent(new Event('change', { bubbles: true }));
        assigned = true;
      }
    }
    this.prevPhyState.set(t.phyButtons);
    for (let i = 0; i < 5; ++i) {
      if (this.shiftPills[i]) this.shiftPills[i].classList.toggle('on', !!(t.shiftState & (1 << i)));
    }
  }
}
