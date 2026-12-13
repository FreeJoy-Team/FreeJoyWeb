import { areTooltipsEnabled } from '../tooltip.js';
import { icon } from '../icons.js';
// Advanced settings: USB config, Quick Starter Presets, Diff vs board, FreeJoy Flasher (WebHID), Diagnostics & Log.
import { DeviceConfigBuffer, crc16 } from '../protocol.js';
import { assignPinWithInteractions } from '../pins_meta.js';
import { getLang } from '../i18n.js';

const STARTER_PRESETS = [
  {
    id: 'empty',
    ru: 'Пустой профиль',
    en: 'Empty Profile',
    descRu: 'Все пины свободны, заводские настройки',
    descEn: 'All pins unused, factory defaults',
    apply(cfg) { cfg.resetDefaults(); },
  },
  {
    id: 'stick',
    ru: 'Джойстик: 2 оси + 8 кнопок',
    en: 'Joystick: 2 Axes + 8 Buttons',
    descRu: 'A0/A1 (X/Y) + B3..B10 (кнопки на GND) + 1:1',
    descEn: 'A0/A1 (X/Y) + B3..B10 (Button GND) + 1:1',
    apply(cfg) {
      cfg.resetDefaults();
      cfg.setDeviceName('FreeJoy Stick');
      cfg.setPin(0, 5); cfg.setPin(1, 5);
      for (let i = 0; i < 2; ++i) { const a = cfg.getAxis(i); a.sourceMain = i; a.outEnabled = true; cfg.setAxis(i, a); }
      const bPins = [14, 15, 16, 17, 18, 19, 20, 21];
      bPins.forEach((p, idx) => {
        cfg.setPin(p, 1);
        cfg.setButton(idx, { physicalNum: idx, type: 0, shiftMod: 0, isInverted: false, isDisabled: false, delayTimer: 0, pressTimer: 0 });
      });
    },
  },
  {
    id: 'pedals',
    ru: 'Педали на 3 оси',
    en: 'Pedals: 3 Axes',
    descRu: 'A0, A1, A2 → X, Y, Z (12-бит АЦП, фильтр 2)',
    descEn: 'A0, A1, A2 → X, Y, Z (12-bit ADC, filter 2)',
    apply(cfg) {
      cfg.resetDefaults();
      cfg.setDeviceName('FreeJoy Pedals');
      for (let i = 0; i < 3; ++i) {
        cfg.setPin(i, 5);
        const a = cfg.getAxis(i);
        a.sourceMain = i; a.outEnabled = true; a.filter = 2;
        cfg.setAxis(i, a);
      }
    },
  },
  {
    id: 'btnbox',
    ru: 'Кнопочная панель + 2 энкодера',
    en: 'Button Box + 2 Encoders',
    descRu: 'Матрица 4×4 (16 кнопок) + 2 энкодера',
    descEn: '4×4 matrix (16 buttons) + 2 encoders',
    apply(cfg) {
      cfg.resetDefaults();
      cfg.setDeviceName('FreeJoy ButtonBox');
      [0, 1, 2, 3].forEach((p) => cfg.setPin(p, 3));   // Rows A0..A3
      [4, 5, 6, 7].forEach((p) => cfg.setPin(p, 4));   // Cols A4..A7
      for (let i = 0; i < 16; ++i) {
        let type = 0;
        if (i === 12 || i === 14) type = 23; // Encoder A
        if (i === 13 || i === 15) type = 24; // Encoder B
        cfg.setButton(i, { physicalNum: i, type, shiftMod: 0, isInverted: false, isDisabled: false, delayTimer: 0, pressTimer: 0 });
      }
    },
  },
  {
    id: 'simhub',
    ru: 'SimHub ARGB (20 LED, A10)',
    en: 'SimHub ARGB (20 LEDs, A10)',
    descRu: 'WS2812B на пине A10, режим SimHub, яркость 64',
    descEn: 'WS2812B on PA10, SimHub mode, brightness 64',
    apply(cfg) {
      cfg.resetDefaults();
      cfg.setDeviceName('FreeJoy SimHub');
      assignPinWithInteractions(cfg, 10, 29);
      cfg.setRgbSettings({ effect: 1, count: 20, brightness: 64, delayMs: 20 });
    },
  },
];

export function renderAdvancedView(container, ctx) {
  const { config, deviceSnapshot, hid, flasher, state, onChange, onLog, onToast } = ctx;
  const ru = getLang() === 'ru';
  const connected = !!(hid.device && hid.device.opened);

  container.innerHTML = `
    <div class="grid-2">
      <!-- USB Settings -->
      <div class="card">
        <div class="card-head"><h2>${icon('plug')}${ru ? 'Настройки USB и устройства' : 'USB & Device Settings'}</h2></div>
        <div class="form-grid compact">
          <label data-help-topic="UsbName">${ru ? 'Имя устройства (до 26 ASCII)' : 'Device Name (max 26 ASCII)'}
            <input id="advName" type="text" maxlength="26" value="${config.getDeviceName().replace(/"/g, '&quot;')}" />
          </label>
          <label data-help-topic="UsbId">VID (hex)
            <input id="advVid" type="text" maxlength="4" value="${config.getVid().toString(16).padStart(4, '0').toUpperCase()}" />
          </label>
          <label data-help-topic="UsbId">PID (hex)
            <input id="advPid" type="text" maxlength="4" value="${config.getPid().toString(16).padStart(4, '0').toUpperCase()}" />
          </label>
          <label data-help-topic="UsbPeriod">${ru ? 'Период опроса USB (1–255 мс)' : 'USB Exchange Period (1–255 ms)'}
            <input id="advExch" type="number" min="1" max="255" value="${config.getExchangePeriodMs()}" />
          </label>
          <label data-help-topic="ZoneDelay">${ru ? 'Антидребезг A2B (мс)' : 'A2B Debounce (ms)'}
            <input id="advA2bDeb" type="number" min="0" max="65535" value="${config.getA2bDebounceMs()}" />
          </label>
        </div>
        <div class="btn-row" style="margin-top:14px;">
          <button id="advDownloadBin" class="btn sm">${ru ? 'Скачать dev_config.bin' : 'Export dev_config.bin'}</button>
          <label class="btn sm file-btn">
            ${ru ? 'Загрузить dev_config.bin' : 'Import dev_config.bin'}
            <input id="advUploadBin" type="file" accept=".bin" class="visually-hidden" />
          </label>
        </div>
      </div>

      <section class="card preferences">
        <div class="card-head"><h2>${icon('advanced')}${ru ? 'Настройки приложения' : 'Application settings'}</h2></div>
        <div class="pref-row">
          <span data-help-topic="Language">${ru ? 'Язык' : 'Language'}</span>
          <div class="segmented">
            <button data-language="ru" aria-pressed="${ru}">Русский</button>
            <button data-language="en" aria-pressed="${!ru}">English</button>
          </div>
        </div>
        <div class="pref-row">
          <span data-help-topic="Theme">${ru ? 'Тема' : 'Theme'}</span>
          <div class="segmented">
            <button data-theme-choice="dark" aria-pressed="${ctx.isDark()}">${icon('moon',16)} ${ru ? 'Тёмная' : 'Dark'}</button>
            <button data-theme-choice="light" aria-pressed="${!ctx.isDark()}">${icon('sun',16)} ${ru ? 'Светлая' : 'Light'}</button>
          </div>
        </div>
        <label class="pref-row">${ru ? 'Размер текста' : 'Text size'}
          <select id="textScale">${[100,110,120].map(v=>`<option value="${v}" ${v===state.scale ? 'selected':''}>${v}%</option>`).join('')}</select>
        </label>
        <label class="pref-row">${ru ? 'Показывать подсказки' : 'Show tooltips'}<input type="checkbox" id="advTips" ${areTooltipsEnabled() ? 'checked':''}></label>
      </section>
    <!-- FreeJoy Flasher (WebHID) -->
    <div class="card">
      <div class="card-head">
        <h2>${icon('write')}${ru ? 'Обновление прошивки' : 'Firmware Updater (FreeJoy Flasher WebHID)'}</h2>
        <span id="flStatus" class="pill">${flasher.device && flasher.device.opened ? (ru ? 'Загрузчик подключён' : 'Flasher connected') : (ru ? 'Не подключён' : 'Not connected')}</span>
      </div>
      <p class="muted" style="margin-top:0;">
        ${ru
          ? '1) Переведите плату в режим загрузчика (0483:BEBA). 2) Подключите FreeJoy Flasher в окне браузера. 3) Выберите или перетащите файл FreeJoy.bin (до 55 296 Б) и нажмите «Прошить».'
          : '1) Enter bootloader mode (0483:BEBA). 2) Connect FreeJoy Flasher in the browser picker. 3) Choose or drop FreeJoy.bin (≤ 55 296 B) and click Flash.'}
      </p>
      <div class="btn-row fl-actions">
        <button id="flEnterBoot" class="btn sm" data-help-topic="Boot" ${connected ? '' : 'disabled'}>1. ${ru ? 'В режим прошивки' : 'Enter Flash Mode'}</button>
        <button id="flConnect" class="btn sm" data-help-topic="Boot">2. ${ru ? 'Подключить Flasher' : 'Connect Flasher'}</button>
        <label class="btn sm file-btn" data-help-topic="Flash">
          3. ${ru ? 'Выбрать .bin' : 'Choose .bin'}
          <input id="flFile" type="file" accept=".bin" class="visually-hidden" />
        </label>
        <button id="flStart" class="btn sm primary" data-help-topic="Flash" ${(flasher.device && flasher.device.opened && state.selectedFwBytes) ? '' : 'disabled'}>4. ${ru ? 'Прошить' : 'Flash Firmware'}</button>
      </div>
      <div id="flInfo" class="muted" style="margin-top:10px;">
        ${state.selectedFwBytes
          ? `<span id="firmwareName"></span> — ${state.selectedFwBytes.length} Б, CRC16 = 0x${crc16(state.selectedFwBytes).toString(16).toUpperCase().padStart(4, '0')}`
          : (ru ? 'Файл прошивки не выбран' : 'No firmware file selected')}
      </div>
      <div class="progress-track"><div id="flProgress" class="progress-fill" style="width:${state.flashProgress || 0}%"></div></div>
    </div>

      <!-- Diff vs board -->
      <div class="card">
        <div class="card-head">
          <h2>${icon('list')}${ru ? 'Изменения относительно платы' : 'Unsaved Changes vs Board'}</h2>
          <span class="pill" id="changesCount"></span>
        </div>
        <div id="changeSummary"></div>
      </div>
    </div>

    <!-- Starter presets -->
    <div class="card">
      <div class="card-head">
        <h2>${ru ? 'Шаблоны конфигурации' : 'Quick Starter Presets'}</h2>
        <span class="muted">${ru ? 'Шаблон заменит текущие настройки' : 'A preset replaces current settings'}</span>
      </div>
      <div class="presets-cards" id="presetsHost"></div>
    </div>

    <!-- Event Log -->
    <div class="card">
      <div class="card-head">
        <h2 data-help-topic="Log">${ru ? 'Журнал WebHID' : 'WebHID Event Log'}</h2>
        <button id="advClearLog" class="btn ghost sm">${ru ? 'Очистить' : 'Clear'}</button>
      </div>
      <pre id="advLogBox" class="log-box"></pre>
    </div>
  `;

  container.querySelector('#advLogBox').textContent = state.logLines.join('\n');
  for (const change of container.querySelectorAll('[data-language], [data-theme-choice]')) {
    change.onclick = () => {
      if (change.getAttribute('aria-pressed') === 'false') {
        document.getElementById(change.dataset.language ? 'btnLang' : 'btnTheme').click();
      }
    };
  }
  container.querySelector('#advTips').onchange = () => document.getElementById('btnTips').click();
  container.querySelector('#textScale').onchange = e => ctx.setScale(Number(e.target.value));
  if (state.selectedFwBytes) container.querySelector('#firmwareName').textContent = state.selectedFwName;
  function updateChanges() {
    const summary = container.querySelector('#changeSummary');
    const diff = deviceSnapshot ? config.diffAgainst(deviceSnapshot) : [];
    if (deviceSnapshot && !config.equals(deviceSnapshot) && !diff.length) {
      diff.push(ru ? 'Изменены параметры устройства' : 'Device settings changed');
    }
    container.querySelector('#changesCount').textContent = String(diff.length);
    summary.replaceChildren();
    if (!deviceSnapshot) {
      summary.className = 'muted';
      summary.textContent = ru ? 'Считайте конфигурацию с платы, чтобы увидеть отличия перед записью.' : 'Read the configuration from the device to review changes before writing.';
    } else if (!diff.length) {
      summary.className = 'inline-alert success';
      summary.textContent = ru ? 'Конфигурация совпадает с записанной на плате.' : 'Configuration matches the board.';
    } else {
      summary.className = '';
      const list = document.createElement('ul');
      list.className = 'diff-list';
      for (const entry of diff) {
        const li = document.createElement('li');
        li.textContent = entry;
        list.appendChild(li);
      }
      summary.appendChild(list);
    }
  }
  updateChanges();
  // USB handlers
  container.querySelector('#advName').addEventListener('input', (e) => { config.setDeviceName(e.target.value); updateChanges(); ctx.onDirtyOnly(); });

  container.querySelector('#advVid').addEventListener('change', (e) => { const v = parseInt(e.target.value, 16); if (Number.isFinite(v)) config.setVid(v); onChange(); });
  container.querySelector('#advPid').addEventListener('change', (e) => { const v = parseInt(e.target.value, 16); if (Number.isFinite(v)) config.setPid(v); onChange(); });
  container.querySelector('#advExch').addEventListener('change', (e) => { config.setExchangePeriodMs(parseInt(e.target.value, 10) || 5); onChange(); });
  container.querySelector('#advA2bDeb').addEventListener('change', (e) => { config.setA2bDebounceMs(parseInt(e.target.value, 10) || 50); onChange(); });

  container.querySelector('#advDownloadBin').addEventListener('click', () => {
    const blob = new Blob([config.raw], { type: 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'dev_config_1170.bin';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  container.querySelector('#advUploadBin').addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (bytes.length < 1170) {
      onToast(ru ? 'Файл меньше 1170 байт' : 'File is smaller than 1170 bytes', 'error');
      return;
    }
    ctx.replaceConfig(new DeviceConfigBuffer(bytes));
    onToast(ru ? `Загружен бинарный конфиг ${f.name}` : `Loaded binary config ${f.name}`);
  });

  // Presets
  const ph = container.querySelector('#presetsHost');
  for (const p of STARTER_PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'preset-card';
    btn.innerHTML = `${icon({empty:'reset',stick:'axes',pedals:'curves',btnbox:'buttons',simhub:'leds'}[p.id],22)}<strong>${ru ? p.ru : p.en}</strong><span>${ru ? p.descRu : p.descEn}</span>`;
    btn.onclick = () => ctx.confirmReset(
      ru ? `Применить «${p.ru}»?` : `Apply “${p.en}”?`,
      ru ? 'Шаблон заменит все текущие настройки. На плату он запишется только по вашей команде.' : 'This replaces all current settings. The device is unchanged until you write to it.',
      ru ? 'Применить' : 'Apply', () => {
      p.apply(config);
      onLog(`Применён шаблон: ${ru ? p.ru : p.en}`);
      onToast(ru ? `Шаблон «${p.ru}» применён` : `Applied "${p.en}"`);
      onChange();
    });
    ph.appendChild(btn);
  }

  // Flasher handlers
  container.querySelector('#flEnterBoot').addEventListener('click', async () => {
    try {
      await hid.enterBootloader();
      await hid.disconnect();
      ctx.onDisconnected();
      onToast(ru ? 'Плата перезагружена в загрузчик' : 'Board rebooted into Flasher');
    } catch (err) {
      onLog(`Ошибка перехода в загрузчик: ${err.message}`, 'error');
      onToast(err.message, 'error');
    }
  });

  container.querySelector('#flConnect').addEventListener('click', async () => {
    try {
      const dev = await flasher.connect();
      if (dev) {
        onToast(ru ? 'FreeJoy Flasher подключён' : 'FreeJoy Flasher connected');
        renderAdvancedView(container, ctx);
      }
    } catch (err) {
      onLog(`Ошибка подключения загрузчика: ${err.message}`, 'error');
      onToast(err.message, 'error');
    }
  });

  container.querySelector('#flFile').addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    state.selectedFwBytes = new Uint8Array(await f.arrayBuffer());
    state.selectedFwName = f.name;
    renderAdvancedView(container, ctx);
  });

  container.querySelector('#flStart').addEventListener('click', async () => {
    if (!state.selectedFwBytes) return;
    const startBtn = container.querySelector('#flStart');
    const prog = container.querySelector('#flProgress');
    startBtn.disabled = true;
    try {
      await flasher.flash(state.selectedFwBytes, (pct) => {
        state.flashProgress = pct;
        if (prog) prog.style.width = `${pct}%`;
      });
      await flasher.close();
      onToast(ru ? 'Прошивка успешно завершена!' : 'Firmware flashed successfully!');
      renderAdvancedView(container, ctx);
    } catch (err) {
      onLog(`Ошибка прошивки: ${err.message}`, 'error');
      onToast(err.message, 'error');
      startBtn.disabled = false;
    }
  });

  container.querySelector('#advClearLog').addEventListener('click', () => {
    state.logLines = [];
    const box = container.querySelector('#advLogBox');
    if (box) box.textContent = '';
  });
}
