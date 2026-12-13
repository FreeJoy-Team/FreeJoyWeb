import { icon } from '../icons.js';
// Interactive exact Blue Pill SVG pinout, hardware-validated pin selectors, HSL coloring,
// resource summary, live Qt-style pin tooltips, and interactive wiring preview card.
import { MAX_BUTTONS_NUM, MAX_LEDS_NUM, PIN_NAMES } from '../protocol.js';
import {
  BLUEPILL_LEFT_ROWS,
  BLUEPILL_RIGHT_ROWS,
  PIN_TYPE_DEFS,
  assignPinWithInteractions,
  getAllowedPinTypes,
  pinTypeColor,
} from '../pins_meta.js';
import { getLang } from '../i18n.js';
import { buildExactBluePillSvg } from '../bluepill_svg.js';
import { buildPinHelpContent, renderHelpCardHtml } from '../tooltip.js';

let showWiring = false;
const groups = [
  [1, 'Кнопки и энкодеры', 'Buttons and encoders'],
  [19, 'Сдвиговые регистры', 'Shift registers'],
  [5, 'Аналоговые оси', 'Analog axes'],
  [13, 'SPI', 'SPI'],
  [26, 'I²C', 'I²C'],
  [31, 'UART', 'UART'],
  [29, 'Адресные LED', 'ARGB LEDs'],
  [21, 'ШИМ светодиодов', 'PWM LEDs'],
  [22, 'Одиночные LED', 'Mono LEDs'],
  [6, 'Быстрый энкодер', 'Fast encoder'],
];
let preferList = false;
let onlyActive = false;
let query = '';

let previewPinType = 1; // Default to Button to GND so user immediately sees a wiring diagram
let previewPinName = 'A0';

export function renderPinsView(container, ctx) {
  const { config, onChange, isDark } = ctx;
  const lang = getLang();
  const ru = lang === 'ru';
  const res = config.computeResources();

  const activePins = new Set();
  for (let i = 0; i < PIN_NAMES.length; ++i) {
    if (config.getPin(i) !== 0) activePins.add(i);
  }


  const detail = (title, value, topic = '', used = Number(value)) =>
    `<div class="stat-row ${used ? 'used' : ''}" ${topic ? `data-help-topic="${topic}"` : ''}><span>${title}</span><strong>${value}</strong></div>`;
  const total = (title, value, max, topic) =>
    `<div class="stat-row total ${value > max ? 'over' : value ? 'used' : ''}" data-help-topic="${topic}">${title}<strong>${value} <small>/ ${max}</small></strong></div>`;
  const feature = (name, enabled) => `<span class="feature ${enabled ? 'enabled' : ''}">${name}</span>`;
  const listMode = matchMedia('(max-width: 720px)').matches || preferList;
  container.innerHTML = `
    <div class="pins-layout">
      <section class="card pins-board-card ${listMode ? 'list-mode' : ''}">
        <div class="card-head board-title">
          <h2 data-help-topic="Board">${icon('pins', 21)} Blue Pill <small>STM32F103C8T6</small><span class="pin-count" title="${ru ? 'Занято пинов' : 'Assigned pins'}">${activePins.size} / ${PIN_NAMES.length}</span></h2>
          <div class="btn-row">
            <div class="segmented">
              <button id="boardMode" aria-pressed="${!listMode}">${icon('pins',16)} ${ru ? 'Плата' : 'Board'}</button>
              <button id="listMode" aria-pressed="${listMode}">${icon('list',16)} ${ru ? 'Список' : 'List'}</button>
            </div>
            <button id="btnClearAllPins" class="btn ghost sm" ${activePins.size ? '' : 'disabled'}>
              ${icon('clear',16)} ${ru ? 'Очистить' : 'Clear pins'}
            </button>
          </div>
        </div>
        <div class="list-tools">
          <input type="search" id="pinFilter" aria-label="${ru ? 'Поиск пина' : 'Find pin'}" placeholder="${ru ? 'Поиск по пину или функции' : 'Search by pin or function'}">
          <label class="inline-check"><input type="checkbox" id="assignedOnly">${ru ? 'Занятые' : 'Assigned'}</label>
        </div>
        <div class="bp-grid">
          <div id="bpLeft" class="bp-col"></div>
          <div class="bp-center">${buildExactBluePillSvg(activePins)}</div>
          <div id="bpRight" class="bp-col"></div>
        </div>
        <p id="noPins" hidden>${ru ? 'Подходящих пинов нет' : 'No matching pins'}</p>
      </section>
      <div class="pins-side">
        <section class="card resources-card">
          <div class="card-head">
            <h2>${icon('resources',20)}${ru ? 'Конфигурация' : 'Current config'}</h2>
          </div>
          <div id="pinStats">
            ${detail(ru ? 'Источники осей' : 'Axis sources', res.axisSources)}
            ${detail(ru ? 'Одиночные кнопки' : 'Single buttons', res.singleButtons)}
            ${detail(ru ? 'Матрица кнопок' : 'Button matrix', `${res.btnRows} × ${res.btnCols} = ${res.matrixButtons}`, 'Matrix', res.btnCols || res.btnRows)}
            ${detail(ru ? 'Кнопки регистров' : 'Shift register buttons', res.shiftRegButtons, 'Registers')}
            ${detail(ru ? 'Кнопки из осей' : 'Axis buttons', res.a2bButtons, 'Zones')}
            ${detail(ru ? 'Одиночные LED' : 'Single LEDs', res.singleLeds)}
            ${detail(ru ? 'Матрица LED' : 'LED matrix', `${res.ledRows} × ${res.ledCols}`, '', res.ledRows || res.ledCols)}
            ${total(ru ? 'Всего кнопок' : 'Total buttons', res.totalButtons, MAX_BUTTONS_NUM, 'Total')}
            ${total(ru ? 'Всего светодиодов' : 'Total LEDs', res.totalLeds, MAX_LEDS_NUM, 'LedTotal')}
          </div>
          <div class="features">
            ${feature((ru ? 'ШИМ ' : 'PWM ') + res.pwmPinsActive.filter(Boolean).length, res.pwmPinsActive.some(Boolean))}
            ${feature('ARGB', res.hasRgbPin)}${feature('I²C', res.hasI2c)}
            ${feature(ru ? 'Быстр. энкодер' : 'Fast encoder', res.hasFastEncoder)}
          </div>
          ${res.buttonsLimitExceeded ? `<div class="inline-alert danger">${ru ? 'Больше 128 кнопок. Запись заблокирована.' : 'Over 128 buttons. Write blocked.'}</div>` : ''}
          ${res.ledsLimitExceeded ? `<div class="inline-alert danger">${ru ? 'Больше 24 светодиодов. Запись заблокирована.' : 'Over 24 LEDs. Write blocked.'}</div>` : ''}
        </section>
        <section class="card pin-helper">
          <div class="card-head">
            <h2>${icon('help',20)}${ru ? 'Подсказки по пинам' : 'Pin Info'}</h2>
            <button id="wiringToggle" class="link-btn" aria-expanded="${showWiring}"></button>
          </div>
          <div id="pinGroups">
            ${groups.map(([id, name, en]) => `<button data-help-pin-type="${id}" data-help-side="1">
              ${ru ? name : en} ${icon('info',16)}
            </button>`).join('')}
          </div>
          <div class="wiring-preview-card" id="wiringPreview">
          <div class="card-head"><h3>${ru ? 'Схема подключения' : 'Wiring diagram'}</h3>
            <span class="fj-tip-badge" id="previewPin"></span>
          </div>
          <select id="wiringPreviewSelect" aria-label="${ru ? 'Пример подключения' : 'Wiring example'}">
            ${PIN_TYPE_DEFS.map(d => `<option value="${d.id}">${ru ? d.ru : d.en}</option>`).join('')}
          </select>
          <div class="muted" id="matchingPins"></div>
          <div id="wiringPreviewBody"></div>
          </div>
        </section>
      </div>
    </div>`;

  const find = id => container.querySelector('#' + id);
  const highlight = type => {
    for (const field of container.querySelectorAll('.pin-select')) {
      const match = type && (field.querySelector(`option[value="${type}"]`) ||
        (type === 26 && field.querySelector('option[value="25"]')));
      field.closest('.bp-row').classList.toggle('compatible', !!match);
    }
  };
  function setWiringView(show) {
    showWiring = show;
    highlight(null);
    find('pinGroups').hidden = show;
    find('wiringPreview').hidden = !show;
    find('wiringToggle').setAttribute('aria-expanded', String(show));
    find('wiringToggle').textContent = show ? (ru ? 'К списку' : 'Back') : (ru ? 'Схемы' : 'Wiring');
  }
  find('wiringToggle').onclick = () => setWiringView(!showWiring);
  for (const button of find('pinGroups').children) {
    const id = Number(button.dataset.helpPinType);
    button.onpointerenter = button.onfocus = () => highlight(id);
    button.onpointerleave = button.onblur = () => highlight(null);
    button.onclick = () => {
      updatePreview(id, 'PIN');
      setWiringView(true);
      find('wiringToggle').focus({preventScroll:true});
    };
  }
  setWiringView(showWiring);
  const filter = () => {
    query = find('pinFilter').value;
    onlyActive = find('assignedOnly').checked;
    let visible = 0;
    for (const row of container.querySelectorAll('.bp-row')) {
      const field = row.querySelector('select');
      const text = row.querySelector('.pin-chip').textContent + ' ' +
        (field ? field.selectedOptions[0]?.textContent : row.querySelector('.pin-fixed').textContent);
      row.hidden = listMode && ((onlyActive && (!field || !Number(field.value))) ||
        !text.toLowerCase().includes(query.trim().toLowerCase()));
      if (!row.hidden) visible++;
    }
    find('noPins').hidden = visible > 0;
  };
  find('pinFilter').value = query;
  find('assignedOnly').checked = onlyActive;
  find('pinFilter').oninput = find('assignedOnly').onchange = filter;
  find('boardMode').onclick = find('listMode').onclick = e => {
    preferList = e.currentTarget.id === 'listMode';
    renderPinsView(container, ctx);
    find(preferList ? 'pinFilter' : 'boardMode').focus({preventScroll:true});
  };
  const previewSel = find('wiringPreviewSelect');
  const previewBody = find('wiringPreviewBody');
  const updatePreview = (typeId, pinName) => {
    previewPinType = typeId;
    previewPinName = pinName;
    previewSel.value = String(typeId);
    find('previewPin').textContent = pinName;
    const available = PIN_NAMES.filter((_, idx) => getAllowedPinTypes(idx).some(d =>
      d.id === typeId || (typeId === 26 && d.id === 25)));
    find('matchingPins').textContent = available.length === PIN_NAMES.length
      ? (ru ? 'Все настраиваемые пины' : 'All editable pins') : available.join(', ');
    previewBody.innerHTML = renderHelpCardHtml(buildPinHelpContent(typeId, pinName));
  };
  previewSel.addEventListener('change', () => {
    updatePreview(parseInt(previewSel.value, 10) || 0, 'PIN');
  });
  updatePreview(previewPinType, previewPinName);

  const makeRow = (rowDef, isLeft) => {
    const row = document.createElement('div');
    row.className = `bp-row ${isLeft ? 'left' : 'right'}`;

    if (rowDef.type !== 'pin') {
      const badge = document.createElement('span');
      badge.className = `pin-chip ${rowDef.type}`;
      badge.textContent = rowDef.label;
      if (rowDef.label === 'GND') badge.classList.add('gnd');
      const box = document.createElement('div');
      box.className = `pin-fixed ${rowDef.type}`;
      box.innerHTML = icon('lock',13);
      box.append(rowDef.text);
      if (isLeft) row.append(box, badge);
      else row.append(badge, box);
      return row;
    }

    const idx = rowDef.idx;
    const curVal = config.getPin(idx);
    const col = pinTypeColor(curVal, isDark());

    row.dataset.bank = PIN_NAMES[idx][0];
    row.dataset.helpPinIdx = String(idx);

    const badge = document.createElement('span');
    badge.className = 'pin-chip' + (curVal ? ' active' : '');
    badge.textContent = PIN_NAMES[idx];
    if (col) {
      badge.style.color = col.ink;
      badge.style.background = col.bg;
      badge.style.borderColor = col.border;
    }

    const sel = document.createElement('select');
    sel.className = 'pin-select';
    sel.setAttribute('aria-label', PIN_NAMES[idx]);
    if (col) {
      sel.style.color = col.ink;
      sel.style.backgroundColor = col.bg;
      sel.style.borderColor = col.border;
      sel.style.fontWeight = '600';
    }
    for (const def of getAllowedPinTypes(idx)) {
      const opt = document.createElement('option');
      opt.value = String(def.id);
      opt.textContent = ru ? def.ru : def.en;
      sel.appendChild(opt);
    }
    sel.value = String(curVal);
    sel.addEventListener('change', () => {
      const next = parseInt(sel.value, 10) || 0;
      previewPinType = next;
      previewPinName = PIN_NAMES[idx];
      assignPinWithInteractions(config, idx, next);
      onChange();
      const nextField = container.querySelector(`select[aria-label="${PIN_NAMES[idx]}"]`);
      if (nextField?.offsetWidth) nextField.focus({preventScroll:true});
    });

    // Mirror hovered/focused configured pin into the side Wiring Reference card too
    const preview = () => {
      const t = config.getPin(idx);
      if (t !== 0) updatePreview(t, PIN_NAMES[idx]);
    };
    row.addEventListener('pointerenter', preview);
    sel.addEventListener('focus', preview);

    if (isLeft) row.append(sel, badge);
    else row.append(badge, sel);
    return row;
  };

  const leftEl = container.querySelector('#bpLeft');
  const rightEl = container.querySelector('#bpRight');
  for (const r of BLUEPILL_LEFT_ROWS) leftEl.appendChild(makeRow(r, true));
  for (const r of BLUEPILL_RIGHT_ROWS) rightEl.appendChild(makeRow(r, false));

  filter();
  find('btnClearAllPins').onclick = () => ctx.confirmReset(
    ru ? 'Очистить назначения пинов?' : 'Clear all pin assignments?',
    ru ? 'Все настраиваемые пины станут свободными. Остальные настройки сохранятся.' : 'All editable pins will be released. Other settings will stay unchanged.',
    ru ? 'Очистить' : 'Clear pins', () => {
      for (let i = 0; i < PIN_NAMES.length; ++i) config.setPin(i, 0);
      query = '';
      onlyActive = false;
      previewPinName = 'A0';
      previewPinType = 1;
      onChange();
    });
}
