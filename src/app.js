import { icon } from './icons.js';
// FreeJoy Web Configurator — main application controller.
import {
  CPUID_CORTEX_M3_R1P1,
  DeviceConfigBuffer,
  formatCpuid,
  formatFirmwareVersion,
} from './protocol.js';
import { FreeJoyFlasherWebHID, FreeJoyWebHID } from './webhid.js';
import { getLang, setLang, t } from './i18n.js';
import { renderPinsView } from './views/pins_view.js';
import { ButtonsView } from './views/buttons_view.js';
import { AxesView } from './views/axes_view.js';
import { CurvesView } from './views/curves_view.js';
import { LedsView, renderEncodersView, renderShiftsView } from './views/peripherals_view.js';
import { renderAdvancedView } from './views/advanced_view.js';
import {
  areTooltipsEnabled,
  hideTooltipNow,
  initTooltipSystem,
  setTooltipsEnabled,
} from './tooltip.js';

const $ = (id) => document.getElementById(id);

for (const el of document.querySelectorAll('[data-icon], [data-tab]')) {
  el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon || el.dataset.tab, el.dataset.tab ? 20 : 18));
}

function label(id, value) {
  const span = $(id).querySelector('span');
  if (span.textContent !== value) span.textContent = value;
}

function confirmReset(title, message, action, callback) {
  hideTooltipNow();
  const dialog = $('confirmDialog');
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('p').textContent = message;
  dialog.querySelector('[value=cancel]').textContent = getLang() === 'ru' ? 'Отмена' : 'Cancel';
  dialog.querySelector('[value=confirm]').textContent = action;
  dialog.returnValue = '';
  dialog.onclose = () => { if (dialog.returnValue === 'confirm') callback(); };
  dialog.showModal();
}

// Keep the original storage keys for existing browser profiles.
const themes = new Map([
  ['dark', 'Midnight'],
  ['light', 'Arctic'],
  ['charcoal', 'Charcoal'],
]);
const savedTheme = localStorage.getItem('fj_theme');
const state = {
  tab: 'pins',
  scale: Number(localStorage.getItem('fj_text_scale')) || 100,
  theme: themes.has(savedTheme) ? savedTheme : 'charcoal',
  config: new DeviceConfigBuffer(),
  deviceSnapshot: null,
  lastTelemetry: null,
  firmwareVersion: 0,
  selectedFwBytes: null,
  selectedFwName: '',
  flashProgress: 0,
  logLines: [],
  pktCounter: 0,
  transferring: false,
};

const buttonsView = new ButtonsView();
const axesView = new AxesView();
const curvesView = new CurvesView();
const ledsView = new LedsView();

function setScale(value) {
  state.scale = [100,110,120].includes(value) ? value : 100;
  localStorage.setItem('fj_text_scale', String(state.scale));
  document.documentElement.style.fontSize = state.scale + '%';
}
function isDark() { return state.theme !== 'light'; }

function themeChoices() {
  return Array.from(themes, ([id, name]) => `
    <button class="theme-choice" data-theme-choice="${id}" aria-pressed="${state.theme === id}">
      <span class="theme-sample" data-theme="${id}" aria-hidden="true"></span>
      ${name} ${icon('check', 16)}
    </button>`).join('');
}

function updateThemeLabel() {
  const title = getLang() === 'ru' ? 'Выбор темы' : 'Choose theme';
  $('themeHeading').textContent = title;
  $('btnTheme').title = title + ' · ' + themes.get(state.theme);
  $('btnTheme').setAttribute('aria-label', $('btnTheme').title);
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  updateThemeLabel();
  for (const button of document.querySelectorAll('[data-theme-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === state.theme));
  }
}

function showToast(msg, type = 'info') {
  const host = $('toastHost');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.classList.add('fade'); setTimeout(() => el.remove(), 250); }, 3200);
}

function addLog(msg, level = 'info') {
  const ts = new Date().toTimeString().slice(0, 8);
  const pfx = level === 'error' ? '[ERR] ' : level === 'warn' ? '[WRN] ' : '';
  state.logLines.push(`${ts} ${pfx}${msg}`);
  if (state.logLines.length > 500) state.logLines.shift();
  const box = document.getElementById('advLogBox');
  if (box) {
    box.textContent = state.logLines.join('\n');
    box.scrollTop = box.scrollHeight;
  }
}

const hid = new FreeJoyWebHID({
  onTelemetry: handleTelemetry,
  onLog: addLog,
  onDisconnect: () => {
    handleDisconnected();
    showToast(getLang() === 'ru' ? 'Устройство отключено' : 'Device disconnected', 'warn');
  },
});

const flasher = new FreeJoyFlasherWebHID({ onLog: addLog });

function handleDisconnected() {
  state.lastTelemetry = null;
  state.firmwareVersion = 0;
  buttonsView.prevPhyState.fill(0);
  axesView.calibrating.clear();
  state.deviceSnapshot = null;
  updateTopBar();
  if (['buttons','axes','curves','advanced'].includes(state.tab)) renderActiveTab();
}

function updateNavLabels() {
  updateThemeLabel();
  $('appSub').textContent = t('appSub');
  const ru = getLang() === 'ru';
  document.documentElement.lang = getLang();
  $('pktRate').textContent = `0 ${ru ? 'Гц' : 'Hz'}`;
  $('sections').textContent = ru ? 'Настройка' : 'Configuration';
  $('profiles').textContent = ru ? 'Файлы конфигурации' : 'Configuration files';
  $('openMenu').title = ru ? 'Открыть меню' : 'Open menu';
  $('closeMenu').title = ru ? 'Закрыть меню' : 'Close menu';
  $('btnLang').title = ru ? 'Switch to English' : 'Переключить на русский';
  document.querySelector('.drop-overlay').textContent = ru ? 'Отпустите файл .cfg или .bin для загрузки' : 'Drop a .cfg or .bin file here';
  for (const [id, key] of Object.entries({btnRead:'readCfg', btnWrite:'writeCfg', lblOpenCfg:'openCfg', btnSaveCfg:'saveCfg', btnResetCfg:'resetAll'})) {
    label(id, t(key));
    $(id).setAttribute('aria-label', t(key));
    if (id === 'btnRead' || id === 'btnWrite') $(id).title = t(key);
  }
  $('browserWarning').textContent = t('browserWarn');
  $('btnLang').textContent = getLang().toUpperCase();

  const map = {
    pins: 'navPins', buttons: 'navButtons', axes: 'navAxes', curves: 'navCurves',
    shifts: 'navShifts', encoders: 'navEncoders', leds: 'navLeds', advanced: 'navAdvanced',
  };
  document.querySelectorAll('.nav-btn').forEach((b) => {
    const labelEl = b.querySelector('.nav-label');
    if (labelEl && map[b.dataset.tab]) labelEl.textContent = t(map[b.dataset.tab]);
  });
}

function updateTopBar() {
  const connected = !!(hid.device && hid.device.opened);
  const res = state.config.computeResources();
  const limitBlocked = res.buttonsLimitExceeded || res.ledsLimitExceeded;

  label('btnConnect', connected ? t('disconnect') : t('connect'));
  $('btnConnect').disabled = state.transferring || !FreeJoyWebHID.isSupported();
  $('btnConnect').classList.toggle('primary', !connected);
  $('btnRead').disabled = state.transferring || !connected;
  $('btnWrite').disabled = state.transferring || !connected || limitBlocked;

  const statusEl = $('statusText');
  const badgeEl = $('hwBadge');
  const metaEl = $('deviceMeta');

  if (!connected) {
    statusEl.className = 'status offline';
    statusEl.textContent = `${t('disconnected')}`;
    metaEl.textContent = '';
    metaEl.title = '';
    badgeEl.classList.add('hidden');
    badgeEl.title = '';
    updateDirtyState();
    return;
  }

  const vid = hid.device.vendorId.toString(16).padStart(4, '0').toUpperCase();
  const pid = hid.device.productId.toString(16).padStart(4, '0').toUpperCase();
  metaEl.textContent = `${hid.device.productName || 'FreeJoy'} · ${vid}:${pid}`;

  metaEl.title = metaEl.textContent;
  const tel = state.lastTelemetry;
  if (!tel) {
    statusEl.className = 'status online';
    statusEl.textContent = `${t('connectedWait')}`;
    badgeEl.classList.add('hidden');
    return;
  }

  statusEl.className = 'status online';
  statusEl.textContent = `${t('fwVersion')} ${formatFirmwareVersion(tel.firmwareVersion)}`;

  if (tel.hasHwInfo) {
    const hex = formatCpuid(tel.cpuid);
    badgeEl.classList.remove('hidden');
    if (tel.probableClone) {
      badgeEl.className = 'hw-badge warning';
      badgeEl.textContent = '⚠';
      badgeEl.title = t('cloneTip', hex);
    } else {
      badgeEl.className = 'hw-badge online';
      badgeEl.textContent = '✔';
      badgeEl.title = t('genuineTip', hex, tel.cpuid === CPUID_CORTEX_M3_R1P1);
    }
  } else {
    badgeEl.classList.add('hidden');
    badgeEl.title = '';
  }
  updateDirtyState();
}

function updateDirtyState() {
  const dirty = state.deviceSnapshot && !state.config.equals(state.deviceSnapshot);
  $('btnWrite').classList.toggle('pending', !!dirty);
}

function makeCtx() {
  return {
    confirmReset,
    setScale,
    config: state.config,
    deviceSnapshot: state.deviceSnapshot,
    lastTelemetry: state.lastTelemetry,
    hid,
    flasher,
    state,
    isDark,
    themeChoices,
    onChange: () => {
      updateTopBar();
      renderActiveTab();
    },
    onDirtyOnly: () => {
      updateTopBar();
    },
    onLog: addLog,
    onToast: showToast,
    onDisconnected: handleDisconnected,
    onHostLedMask: (mask) => {
      hid.sendLedMask(mask).catch((err) => addLog(`Host LED error: ${err.message}`, 'warn'));
    },
    replaceConfig: (nextCfg) => {
      state.config = nextCfg;
      updateTopBar();
      renderActiveTab();
    },
  };
}

function renderActiveTab() {
  ledsView.destroy();
  const root = $('tabRoot');
  const ctx = makeCtx();
  const titleBtn = document.querySelector(`.nav-btn[data-tab="${state.tab}"] .nav-label`);
  $('pageTitle').textContent = state.tab === 'pins'
    ? (getLang() === 'ru' ? 'Назначение пинов' : 'Pin assignments')
    : titleBtn.textContent;
  root.dataset.view = state.tab;
  hideTooltipNow();

  switch (state.tab) {
    case 'pins': renderPinsView(root, ctx); break;
    case 'buttons': buttonsView.render(root, ctx); break;
    case 'axes': axesView.render(root, ctx); break;
    case 'curves': curvesView.render(root, ctx); break;
    case 'shifts': renderShiftsView(root, ctx); break;
    case 'encoders': renderEncodersView(root, ctx); break;
    case 'leds': ledsView.render(root, ctx); break;
    case 'advanced': renderAdvancedView(root, ctx); break;
  }
}

let rafQueued = false;
function handleTelemetry(tel) {
  state.lastTelemetry = tel;
  state.firmwareVersion = tel.firmwareVersion;
  state.pktCounter++;
  if (rafQueued) return;
  rafQueued = true;
  requestAnimationFrame(() => {
    rafQueued = false;
    const cur = state.lastTelemetry;
    if (!cur) return;
    updateTopBar();
    if (state.tab === 'buttons') buttonsView.updateTelemetry(cur);
    else if (state.tab === 'axes') axesView.updateTelemetry(cur, makeCtx());
    else if (state.tab === 'curves') curvesView.updateTelemetry(cur);
  });
}

setInterval(() => {
  $('pktRate').textContent = `${state.pktCounter} ${getLang() === 'ru' ? 'Гц' : 'Hz'}`;
  state.pktCounter = 0;
}, 1000);

// ---- Top bar actions ----
$('btnConnect').addEventListener('click', async () => {
  try {
    if (hid.device && hid.device.opened) {
      await hid.disconnect();
      handleDisconnected();
      addLog('Отключено пользователем');
    } else {
      const dev = await hid.connect();
      if (dev) {
        updateTopBar();
        if (state.tab === 'advanced') renderActiveTab();
        showToast(getLang() === 'ru' ? `Подключено: ${dev.productName || 'FreeJoy'}` : `Connected: ${dev.productName || 'FreeJoy'}`);
      }
    }
  } catch (err) {
    addLog(`Ошибка подключения: ${err.message}`, 'error');
    showToast(err.message, 'error');
  }
});

$('btnRead').addEventListener('click', async () => {
  state.transferring = true;
  updateTopBar();
  try {
    const raw = await hid.readConfig((p, n) => { label('btnRead', `${p}/${n}…`); });
    state.config = new DeviceConfigBuffer(raw);
    state.deviceSnapshot = state.config.clone();
    renderActiveTab();
    showToast(getLang() === 'ru' ? 'Конфигурация считана с платы' : 'Configuration received');
  } catch (err) {
    addLog(`Ошибка чтения: ${err.message}`, 'error');
    showToast(err.message, 'error');
  } finally {
    state.transferring = false;
    label('btnRead', t('readCfg'));
    updateTopBar();
  }
});

$('btnWrite').addEventListener('click', async () => {
  state.transferring = true;
  updateTopBar();
  try {
    const outgoing = state.config.clone();
    await hid.writeConfig(outgoing.raw, state.firmwareVersion, (p, n) => { label('btnWrite', `${p}/${n}…`); });
    if (hid.device?.opened) state.deviceSnapshot = outgoing;
    showToast(getLang() === 'ru' ? 'Конфигурация записана! Плата перезагружается…' : 'Configuration written! Rebooting…');
    if (state.tab === 'advanced') renderActiveTab();
  } catch (err) {
    addLog(`Ошибка записи: ${err.message}`, 'error');
    showToast(err.message, 'error');
  } finally {
    state.transferring = false;
    label('btnWrite', t('writeCfg'));
    updateTopBar();
  }
});

// ---- File load / save / reset ----
$('lblOpenCfg').addEventListener('click', () => $('inputCfgFile').click());
async function loadCfgFile(file) {
  const text = await file.text();
  const { origVersion, clampedButtons } = state.config.loadFromIni(text);
  renderActiveTab();
  updateTopBar();
  const note = clampedButtons ? ` (сброшено устаревших ButtonType: ${clampedButtons})` : '';
  addLog(`Загружен ${file.name} (ver=0x${origVersion.toString(16)})${note}`);
  showToast(getLang() === 'ru' ? `Загружен ${file.name}${note}` : `Loaded ${file.name}`);
}

$('inputCfgFile').addEventListener('change', async (e) => {
  const f = e.target.files?.[0];
  e.target.value = '';
  if (f) await loadCfgFile(f);
});

$('btnSaveCfg').addEventListener('click', () => {
  const ini = state.config.exportToIni();
  const blob = new Blob([ini], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const name = (state.config.getDeviceName() || 'freejoy').replace(/[^a-z0-9._-]+/gi, '_');
  a.download = `${name}.cfg`;
  a.click();
  URL.revokeObjectURL(a.href);
  addLog(`Сохранён файл ${a.download}`);
  showToast(getLang() === 'ru' ? `Сохранён ${a.download}` : `Saved ${a.download}`);
});

$('btnResetCfg').addEventListener('click', () => {
  const ru = getLang() === 'ru';
  confirmReset(ru ? 'Сбросить все настройки?' : 'Reset all settings?',
    ru ? 'Несохранённые изменения пропадут. Настройки на плате сохранятся до записи.' : 'Unsaved edits will be lost. The device keeps its settings until you write to it.',
    ru ? 'Сбросить' : 'Reset', resetConfig);
});

function resetConfig() {
  state.config.resetDefaults();
  renderActiveTab();
  updateTopBar();
  addLog('Конфигурация сброшена к заводским настройкам');
  showToast(getLang() === 'ru' ? 'Конфигурация сброшена' : 'Configuration reset');
}

// ---- Drag & Drop (.cfg or .bin) ----
window.addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('drag-over'); });
window.addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('drag-over'); });
window.addEventListener('drop', async (e) => {
  e.preventDefault();
  document.body.classList.remove('drag-over');
  const f = e.dataTransfer?.files?.[0];
  if (!f) return;
  if (f.name.toLowerCase().endsWith('.cfg') || f.name.toLowerCase().endsWith('.ini')) {
    await loadCfgFile(f);
  } else if (f.name.toLowerCase().endsWith('.bin')) {
    state.selectedFwBytes = new Uint8Array(await f.arrayBuffer());
    state.selectedFwName = f.name;
    switchTab('advanced');
    showToast(getLang() === 'ru' ? `Файл прошивки ${f.name} готов во вкладке «Дополнительно»` : `Firmware ${f.name} ready in Advanced & Flash`);
  }
});

// ---- Theme, Language, Tooltips & Tabs ----
function syncTipsBtn() {
  const btn = $('btnTips');
  if (!btn) return;
  const on = areTooltipsEnabled();
  if ($('advTips')) $('advTips').checked = on;
  btn.classList.toggle('tip-off', !on);
  btn.setAttribute('aria-pressed', String(on));
  btn.title = getLang() === 'ru'
    ? (on ? 'Подсказки включены (нажмите, чтобы отключить)' : 'Подсказки отключены (нажмите, чтобы включить)')
    : (on ? 'Tooltips enabled (click to disable)' : 'Tooltips disabled (click to enable)');
}

$('btnTips').addEventListener('click', () => {
  setTooltipsEnabled(!areTooltipsEnabled());
  syncTipsBtn();
  showToast(
    getLang() === 'ru'
      ? (areTooltipsEnabled() ? 'Всплывающие подсказки включены' : 'Всплывающие подсказки отключены')
      : (areTooltipsEnabled() ? 'Help tooltips enabled' : 'Help tooltips disabled'),
  );
});

$('themeOptions').innerHTML = themeChoices();
$('themeMenu').addEventListener('beforetoggle', event => {
  if (event.newState === 'open') hideTooltipNow();
});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-theme-choice]');
  if (!button) return;
  if ($('themeMenu').contains(button)) {
    $('themeMenu').hidePopover();
    $('btnTheme').focus({ preventScroll: true });
  }
  const next = button.dataset.themeChoice;
  if (state.theme === next || !themes.has(next)) return;
  const wasDark = isDark();
  state.theme = next;
  localStorage.setItem('fj_theme', state.theme);
  applyTheme();
  // Only pin assignments use inline colours that depend on the colour scheme.
  if (state.tab === 'pins' && wasDark !== isDark()) renderActiveTab();
});

$('btnLang').addEventListener('click', () => {
  setLang(getLang() === 'ru' ? 'en' : 'ru');
  updateNavLabels();
  syncTipsBtn();
  updateTopBar();
  renderActiveTab();
});

const narrow = matchMedia('(max-width: 1039px)');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  $('sidebar').inert = narrow.matches && !open;
  document.querySelector('.main-col').inert = open;
  $('openMenu').setAttribute('aria-expanded', String(open));
  if (open) $('closeMenu').focus();
}
$('openMenu').onclick = () => setMenu(true);
$('closeMenu').onclick = $('shade').onclick = () => { setMenu(false); $('openMenu').focus(); };
matchMedia('(max-width: 720px)').addEventListener('change', () => {
  if (state.tab === 'pins') renderActiveTab();
});
narrow.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')
      && !$('confirmDialog').open && !$('themeMenu').matches(':popover-open')) $('closeMenu').click();
});
setMenu(false);

function switchTab(tab) {
  setMenu(false);
  $('tabRoot').scrollTop = 0;
  hideTooltipNow();
  state.tab = tab;
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tab);
    b.setAttribute('aria-current', b.dataset.tab === tab ? 'page' : 'false');
  });
  renderActiveTab();
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ---- Init ----
if (!FreeJoyWebHID.isSupported()) {
  $('browserWarning').classList.remove('hidden');
  $('btnConnect').disabled = true;
}

initTooltipSystem(() => state.config);
setScale(state.scale);
document.documentElement.dataset.theme = state.theme;
syncTipsBtn();
updateNavLabels();
updateTopBar();
switchTab(state.tab);
addLog('FreeJoy Web Configurator готов.');

// Silent auto-reconnect for already authorized WebHID devices
hid.reconnectAuthorized().then((dev) => {
  if (dev) {
    updateTopBar();
    if (state.tab === 'advanced') renderActiveTab();
  }
}).catch(() => {});
