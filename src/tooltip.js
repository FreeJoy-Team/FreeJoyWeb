// Rich floating tooltip engine matching FreeJoyConfiguratorQt Help popups:
// displays Title, Pin badge, Meaning, inline SVG diagram (wiring or feature waveform/graph),
// separate-power caption, and "Next step" guidance in EN/RU.

import { PIN_NAMES } from './protocol.js';
import { PIN_TYPE_MAP } from './pins_meta.js';
import { getLang } from './i18n.js';
import { PIN_HELP, PIN_HELP_STRINGS, TOPIC_HELP } from './help_data.js';
import { illustration, pinWiring } from './help_diagrams.js';

const STORAGE_KEY = 'fj_tooltips_enabled';

let enabled = localStorage.getItem(STORAGE_KEY) !== '0';
let tooltipEl = null;
let currentAnchor = null;
let showTimer = null;
let hideTimer = null;
let getConfigFn = () => null;
let visibleSince = 0;

export function areTooltipsEnabled() {
  return enabled;
}

export function setTooltipsEnabled(val) {
  enabled = !!val;
  localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
  if (!enabled) hideTooltipNow();
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buttonFuncTopic(typeId) {
  const t = Number(typeId);
  if (t === 0) return 'Normal';
  if (t === 1) return 'Toggle';
  if (t === 2) return 'Both';
  if (t === 3) return 'On';
  if (t === 4) return 'Off';
  if (t === 9 || t === 14) return 'PovCenter';
  if (t >= 5 && t <= 22) return 'Pov';
  if (t === 23 || t === 24) return 'EncoderPair';
  if (t >= 25 && t <= 28) return 'Radio';
  if (t === 29) return 'CycleHold';
  if (t === 30) return 'CyclePulse';
  return 'Action';
}

export function axisFuncTopic(funcId) {
  const f = Number(funcId);
  if (f === 1) return 'Plus';
  if (f === 2) return 'Minus';
  if (f === 3) return 'Equal';
  return 'Mix';
}

export function rgbEffectTopic(effId) {
  const e = Number(effId);
  if (e === 0) return 'Static';
  if (e === 1) return 'SimHub';
  if (e === 2) return 'Rainbow';
  if (e === 3) return 'Flow';
  return 'Strip';
}

export function buildPinHelpContent(pinTypeId, pinName) {
  const lang = getLang();
  const ru = lang === 'ru';
  const typeDef = PIN_TYPE_MAP.get(pinTypeId);
  const helpEntry = PIN_HELP[pinTypeId];
  if (!helpEntry) return null;

  const text = ru ? helpEntry.ru : helpEntry.en;
  let next = text.next;
  if (pinTypeId === 11 && pinName === 'B6') {
    next = ru ? PIN_HELP_STRINGS.b6Warn.ru : PIN_HELP_STRINGS.b6Warn.en;
  }
  const title = typeDef ? (ru ? typeDef.ru : typeDef.en) : String(pinTypeId);
  const wiring = pinWiring(pinTypeId, pinName || 'PIN');
  return {
    title,
    badge: pinName || '',
    meaning: text.meaning,
    next,
    svg: wiring ? wiring.svg : '',
    caption: wiring && wiring.separatePower
      ? (ru ? PIN_HELP_STRINGS.separatePower.ru : PIN_HELP_STRINGS.separatePower.en)
      : '',
  };
}

export function buildTopicHelpContent(topicName) {
  const entry = TOPIC_HELP[topicName];
  if (!entry) return null;
  const lang = getLang();
  const text = lang === 'ru' ? entry.ru : entry.en;
  return {
    title: text.title,
    badge: '',
    meaning: text.meaning,
    next: text.next,
    svg: entry.diagram ? illustration(entry.diagram) : '',
    caption: '',
  };
}

function resolveAnchorContent(el) {
  if (!el) return null;

  // Dynamic select-value-aware topics
  const dyn = el.dataset.helpDynamic;
  if (dyn) {
    const sel = el.tagName === 'SELECT' ? el : el.querySelector('select');
    if (sel) {
      if (dyn === 'buttonFunc') return buildTopicHelpContent(buttonFuncTopic(sel.value));
      if (dyn === 'axisFunc') return buildTopicHelpContent(axisFuncTopic(sel.value));
      if (dyn === 'rgbEffect') return buildTopicHelpContent(rgbEffectTopic(sel.value));
      if (dyn === 'shiftRegType') {
        const v = Number(sel.value);
        return buildTopicHelpContent(v >= 2 ? 'PullUp' : 'PullDown');
      }
      if (dyn === 'ledMonoType') {
        const v = Number(sel.value);
        return buildTopicHelpContent(v === 1 ? 'LedInverse' : 'LedNormal');
      }
    }
  }

  if (el.dataset.helpPinIdx !== undefined) {
    const idx = parseInt(el.dataset.helpPinIdx, 10);
    const cfg = getConfigFn();
    if (cfg && Number.isFinite(idx) && idx >= 0 && idx < PIN_NAMES.length) {
      return buildPinHelpContent(cfg.getPin(idx), PIN_NAMES[idx]);
    }
  }

  if (el.dataset.helpPinType !== undefined) {
    const typeId = parseInt(el.dataset.helpPinType, 10);
    const pinName = el.dataset.helpPinName || 'PIN';
    if (Number.isFinite(typeId)) {
      return buildPinHelpContent(typeId, pinName);
    }
  }

  if (el.dataset.helpTopic) {
    return buildTopicHelpContent(el.dataset.helpTopic);
  }

  return null;
}

export function renderHelpCardHtml(content) {
  if (!content) return '';
  return `
    <div class="fj-tip-head">
      <div class="fj-tip-title">${escapeHtml(content.title)}</div>
      ${content.badge ? `<span class="fj-tip-badge">${escapeHtml(content.badge)}</span>` : ''}
    </div>
    ${content.meaning ? `<div class="fj-tip-meaning">${escapeHtml(content.meaning)}</div>` : ''}
    ${content.svg ? `<div class="fj-tip-diagram">${content.svg}${content.caption ? `<div class="fj-tip-caption">${escapeHtml(content.caption)}</div>` : ''}</div>` : ''}
    ${content.next ? `<div class="fj-tip-next">${escapeHtml(content.next)}</div>` : ''}
  `;
}

function positionTooltip(anchor) {
  if (!tooltipEl || !anchor) return;
  const r = anchor.getBoundingClientRect();
  const margin = 12;
  const gap = 10;

  tooltipEl.style.left = '0px';
  tooltipEl.style.top = '0px';
  const tw = tooltipEl.offsetWidth || 356;
  const th = tooltipEl.offsetHeight || 180;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let left;
  let top;

  // Prefer placing to the right or left for tall/compact rows (like pin rows) or below/above otherwise
  const preferSide = anchor.dataset.helpPinIdx !== undefined || anchor.dataset.helpSide === '1';
  if (preferSide) {
    if (r.right + gap + tw + margin <= vw) {
      left = r.right + gap;
    } else if (r.left - gap - tw >= margin) {
      left = r.left - gap - tw;
    } else {
      left = Math.max(margin, Math.min(vw - tw - margin, r.left));
    }
    top = r.top + r.height / 2 - th / 2;
  } else {
    left = r.left + r.width / 2 - tw / 2;
    if (r.bottom + gap + th + margin <= vh) {
      top = r.bottom + gap;
    } else if (r.top - gap - th >= margin) {
      top = r.top - gap - th;
    } else if (r.right + gap + tw + margin <= vw) {
      left = r.right + gap;
      top = r.top;
    } else {
      top = Math.max(margin, vh - th - margin);
    }
  }

  left = Math.max(margin, Math.min(vw - tw - margin, left));
  top = Math.max(margin, Math.min(vh - th - margin, top));

  tooltipEl.style.left = `${Math.round(left)}px`;
  tooltipEl.style.top = `${Math.round(top)}px`;
}

function showTooltipFor(anchor) {
  if (!enabled || !tooltipEl || !anchor || !document.body.contains(anchor)) return;
  const content = resolveAnchorContent(anchor);
  if (!content) {
    hideTooltipNow();
    return;
  }
  tooltipEl.innerHTML = renderHelpCardHtml(content);
  tooltipEl.classList.add('visible');
  positionTooltip(anchor);
  visibleSince = Date.now();
}

export function hideTooltipNow() {
  clearTimeout(showTimer);
  clearTimeout(hideTimer);
  currentAnchor = null;
  if (tooltipEl) tooltipEl.classList.remove('visible');
}

function findHelpAnchor(target) {
  if (!target || !(target instanceof Element)) return null;
  return target.closest('[data-help-topic], [data-help-pin-idx], [data-help-pin-type], [data-help-dynamic]');
}

export function initTooltipSystem(getConfig) {
  getConfigFn = getConfig;
  if (tooltipEl) return;

  tooltipEl = document.createElement('div');
  tooltipEl.id = 'fjTooltip';
  tooltipEl.className = 'fj-tooltip';
  tooltipEl.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltipEl);

  document.addEventListener('pointerover', (e) => {
    if (!enabled || e.pointerType === 'touch' || e.buttons) return;
    const anchor = findHelpAnchor(e.target);
    if (!anchor) return;
    if (anchor === currentAnchor && tooltipEl.classList.contains('visible')) return;
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    currentAnchor = anchor;
    const fast = tooltipEl.classList.contains('visible') || (Date.now() - visibleSince < 350);
    showTimer = setTimeout(() => showTooltipFor(anchor), fast ? 200 : 650);
  });

  document.addEventListener('pointerout', (e) => {
    const fromAnchor = findHelpAnchor(e.target);
    if (!fromAnchor) return;
    const toAnchor = findHelpAnchor(e.relatedTarget);
    if (toAnchor === fromAnchor) return;
    clearTimeout(showTimer);
    if (!toAnchor) {
      hideTimer = setTimeout(() => {
        currentAnchor = null;
        if (tooltipEl) tooltipEl.classList.remove('visible');
      }, 90);
    }
  });

  // Update tooltip immediately if a focused/hovered select changes its value
  document.addEventListener('change', (e) => {
    if (!enabled || !tooltipEl.classList.contains('visible')) return;
    const anchor = findHelpAnchor(e.target);
    if (anchor && anchor === currentAnchor) {
      showTooltipFor(anchor);
    }
  });

  document.addEventListener('pointerdown', (e) => {
    hideTooltipNow();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTooltipNow();
  });

  window.addEventListener('scroll', hideTooltipNow, true);
  window.addEventListener('resize', hideTooltipNow);
}
