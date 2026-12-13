// Lightweight RU / EN i18n dictionary for FreeJoy Web Configurator.

const STRINGS = {
  ru: {
    appSub: 'WEB CONFIGURATOR',
    disconnected: 'Отключено',
    connectedWait: 'Подключено…',
    fwVersion: 'Версия прошивки',
    connect: 'Подключить',
    disconnect: 'Отключить',
    readCfg: 'Считать',
    writeCfg: 'Записать',
    openCfg: 'Открыть .cfg',
    saveCfg: 'Сохранить .cfg',
    resetAll: 'Сбросить всё',
    navPins: 'Пины',
    navButtons: 'Кнопки',
    navAxes: 'Оси',
    navCurves: 'Кривые осей',
    navShifts: 'Регистры',
    navEncoders: 'Энкодеры',
    navLeds: 'LED и ШИМ',
    navAdvanced: 'Дополнительно',
    cloneTip: (hex) => `Плата сообщает о ядре Cortex-M3 r2p0 (CPUID ${hex}). Устройство скорее всего клон, полный функционал не гарантирован.`,
    genuineTip: (hex, isR1P1) => isR1P1 ? `Ядро: Cortex-M3 r1p1 (CPUID ${hex})` : `CPUID ${hex}`,
    browserWarn: 'WebHID не поддерживается этим браузером. Откройте страницу в Chrome, Edge, Opera или Brave.',
  },
  en: {
    appSub: 'WEB CONFIGURATOR',
    disconnected: 'Disconnected',
    connectedWait: 'Connected…',
    fwVersion: 'Device firmware',
    connect: 'Connect',
    disconnect: 'Disconnect',
    readCfg: 'Read',
    writeCfg: 'Write',
    openCfg: 'Open .cfg',
    saveCfg: 'Save .cfg',
    resetAll: 'Reset all',
    navPins: 'Pins',
    navButtons: 'Buttons',
    navAxes: 'Axes',
    navCurves: 'Axis curves',
    navShifts: 'Shift Registers',
    navEncoders: 'Encoders',
    navLeds: 'LEDs / PWM',
    navAdvanced: 'Advanced & Flash',
    cloneTip: (hex) => `This board reports Cortex-M3 r2p0 (CPUID ${hex}). It is likely a clone; full functionality is not guaranteed.`,
    genuineTip: (hex, isR1P1) => isR1P1 ? `Core: Cortex-M3 r1p1 (CPUID ${hex})` : `CPUID ${hex}`,
    browserWarn: 'WebHID is not supported by this browser. Open this page in Chrome, Edge, Opera, or Brave.',
  },
};

let currentLang = localStorage.getItem('fj_lang') || 'ru';
if (!STRINGS[currentLang]) currentLang = 'ru';

export function getLang() { return currentLang; }
export function setLang(lang) {
  if (STRINGS[lang]) {
    currentLang = lang;
    localStorage.setItem('fj_lang', lang);
  }
}
export function t(key, ...args) {
  const val = STRINGS[currentLang]?.[key] ?? STRINGS.ru[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}
