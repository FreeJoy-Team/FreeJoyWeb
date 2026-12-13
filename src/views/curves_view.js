// Interactive SVG 11-point Axes Curves editor with drag-and-drop handles, 8 presets, copy-to-axis, and live crosshair.
import { AXIS_NAMES, MAX_AXIS_NUM } from '../protocol.js';
import { getLang } from '../i18n.js';

const CURVE_PRESETS = [
  { name: 'Линейная', en: 'Linear', pts: [-100, -80, -60, -40, -20, 0, 20, 40, 60, 80, 100] },
  { name: 'Инверсия', en: 'Inverted', pts: [100, 80, 60, 40, 20, 0, -20, -40, -60, -80, -100] },
  { name: 'Экспонента +', en: 'Exp +', pts: [-100, -98, -94, -86, -74, -56, -34, -8, 22, 58, 100] },
  { name: 'Экспонента −', en: 'Exp −', pts: [-100, -58, -22, 8, 34, 56, 74, 86, 94, 98, 100] },
  { name: 'S-кривая 1', en: 'S-Curve 1', pts: [-100, -60, -24, -10, -3, 0, 3, 10, 24, 60, 100] },
  { name: 'S-кривая 2', en: 'S-Curve 2', pts: [-100, -92, -80, -62, -38, 0, 38, 62, 80, 92, 100] },
  { name: 'Мёртвая зона', en: 'Deadzone', pts: [-100, -75, -50, -25, 0, 0, 0, 25, 50, 75, 100] },
  { name: 'Ноль', en: 'Flat 0', pts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
];

function previewPoints(values) {
  return values.map((v, k) => `${4 + k * 8.2},${4 + (100 - v) * .22}`).join(' ');
}

export class CurvesView {
  constructor() {
    this.selectedAxis = 0;
    this.crosshairs = [];
  }

  render(container, ctx) {
    const { config, onChange } = ctx;
    const ru = getLang() === 'ru';
    const curAxis = config.getAxis(this.selectedAxis);

    container.innerHTML = `
      <div class="curves-layout">
        <div class="mini-curves-grid" id="leftAxes" data-help-topic="SelectAxis"></div>
        <div class="card curve-edit">
          <div class="card-head">
            <h2 data-help-topic="Curve">${ru ? 'Ось' : 'Axis'} ${AXIS_NAMES[this.selectedAxis]}</h2>
            <div class="btn-row" data-help-topic="StoreCurve">
              <select id="curveCopyTarget" style="width:auto;">
                ${AXIS_NAMES.map((n, idx) => `<option value="${idx}">${ru ? 'Копировать в' : 'Copy to'} ${n}</option>`).join('')}
              </select>
              <button id="btnCopyCurve" class="btn sm">${ru ? 'Копировать' : 'Copy'}</button>
            </div>
          </div>

          <div class="curve-editor-wrap" aria-label="Curve">
            <svg id="curveSvg" class="curve-svg" viewBox="0 0 560 360" xmlns="http://www.w3.org/2000/svg"></svg>
          </div>
        </div>

        <div class="mini-curves-grid" id="rightAxes" data-help-topic="SelectAxis"></div>
        <div class="card curve-profiles">
          <div class="card-head"><h2 data-help-topic="Preset">${ru ? 'Профили кривых' : 'Curve Presets'}</h2></div>
          <div class="preset-grid" id="curvePresetsGrid" data-help-topic="Preset"></div>

        </div>
      </div>
    `;

    container.querySelector('#curveCopyTarget').value = String((this.selectedAxis + 1) % MAX_AXIS_NUM);
    container.querySelector('#btnCopyCurve').addEventListener('click', () => {
      const target = parseInt(container.querySelector('#curveCopyTarget').value, 10);
      const src = config.getAxis(this.selectedAxis);
      const dst = config.getAxis(target);
      dst.curve = [...src.curve];
      config.setAxis(target, dst);
      onChange();
    });

    // Presets
    const pg = container.querySelector('#curvePresetsGrid');
    for (const p of CURVE_PRESETS) {
      const b = document.createElement('button');
      b.className = 'btn sm';
      const points = p.pts.map((v, i) => `${i * 5 + 2},${17 - v * .15}`).join(' ');
      b.innerHTML = `<svg viewBox="0 0 54 34" aria-hidden="true"><polyline vector-effect="non-scaling-stroke" stroke-linecap="round" points="${points}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/></svg>${ru ? p.name : p.en}`;
      b.addEventListener('click', () => {
        const a = config.getAxis(this.selectedAxis);
        a.curve = [...p.pts];
        config.setAxis(this.selectedAxis, a);
        onChange();
      });
      pg.appendChild(b);
    }

    // SVG plot geometry
    const PAD_L = 44, PAD_R = 20, PAD_T = 20, PAD_B = 34;
    const W = 560 - PAD_L - PAD_R;
    const H = 360 - PAD_T - PAD_B;
    const xOf = (idx) => PAD_L + (idx / 10) * W;
    const yOf = (val) => PAD_T + ((100 - val) / 200) * H;
    const valOfY = (y) => Math.max(-100, Math.min(100, Math.round(100 - ((y - PAD_T) / H) * 200)));

    const svg = container.querySelector('#curveSvg');
    const curve = [...curAxis.curve];

    const drawSvg = () => {
      let grid = '';
      for (let i = 0; i <= 10; ++i) {
        const x = xOf(i);
        grid += `<line x1="${x}" y1="${PAD_T}" x2="${x}" y2="${PAD_T + H}" stroke="var(--line)" stroke-width="${i === 5 ? 1.4 : 0.8}" stroke-dasharray="${i === 5 ? '' : '3 3'}"/>`;
        grid += `<text x="${x}" y="${PAD_T + H + 18}" text-anchor="middle" fill="var(--muted)" font-size="10">${-100 + i * 20}</text>`;
      }
      for (let v = -100; v <= 100; v += 25) {
        const y = yOf(v);
        grid += `<line x1="${PAD_L}" y1="${y}" x2="${PAD_L + W}" y2="${y}" stroke="var(--line)" stroke-width="${v === 0 ? 1.4 : 0.8}" stroke-dasharray="${v === 0 ? '' : '3 3'}"/>`;
        grid += `<text x="${PAD_L - 8}" y="${y + 3}" text-anchor="end" fill="var(--muted)" font-size="10">${v}</text>`;
      }

      const polyPts = curve.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
      const areaPts = `${xOf(0)},${yOf(0)} ${polyPts} ${xOf(10)},${yOf(0)}`;

      const handles = curve.map((v, i) => `
        <g class="curve-pt" data-pt="${i}" tabindex="0" role="slider" aria-orientation="vertical"
           aria-label="${ru ? 'Вход' : 'Input'} ${i * 20 - 100}%" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${v}">
          <circle cx="${xOf(i)}" cy="${yOf(v)}" r="12" fill="transparent"/>
          <circle cx="${xOf(i)}" cy="${yOf(v)}" r="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5"/>
          <text x="${xOf(i)}" y="${yOf(v) - 11}" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">${v}</text>
        </g>
      `).join('');

      svg.innerHTML = `
        <rect x="${PAD_L}" y="${PAD_T}" width="${W}" height="${H}" fill="var(--bg)" stroke="var(--line)" rx="4"/>
        ${grid}
        <polygon points="${areaPts}" fill="var(--accent-dim)" opacity="0.45"/>
        <polyline points="${polyPts}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linejoin="round"/>
        <line id="liveCrossX" x1="${PAD_L}" y1="${PAD_T}" x2="${PAD_L}" y2="${PAD_T + H}" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4 3" visibility="hidden"/>
        <circle id="liveCrossDot" cx="${PAD_L}" cy="${yOf(0)}" r="5" fill="#ef4444" visibility="hidden"/>
        ${handles}
      `;
      this.liveX = svg.querySelector('#liveCrossX');
      this.liveDot = svg.querySelector('#liveCrossDot');
    };

    drawSvg();

    const updatePoint = (i, value) => {
      if (value === curve[i]) return;
      curve[i] = value;
      const axis = config.getAxis(this.selectedAxis);
      axis.curve = [...curve];
      config.setAxis(this.selectedAxis, axis);
      drawSvg();
      const preview = container.querySelector('.mini-curve-tile.active polyline');
      preview.setAttribute('points', previewPoints(curve));
      ctx.onDirtyOnly();
    };

    svg.addEventListener('keydown', ev => {
      const point = ev.target.closest('[data-pt]');
      if (!point) return;
      const i = Number(point.dataset.pt);
      const step = ev.shiftKey ? 10 : 1;
      const values = {
        ArrowUp: curve[i] + step, ArrowRight: curve[i] + step,
        ArrowDown: curve[i] - step, ArrowLeft: curve[i] - step,
        Home: -100, End: 100,
      };
      if (!Object.hasOwn(values, ev.key)) return;
      ev.preventDefault();
      updatePoint(i, Math.max(-100, Math.min(100, values[ev.key])));
      svg.querySelector(`[data-pt="${i}"]`).focus({ preventScroll: true });
    });

    let draggingIdx = -1;
    svg.addEventListener('pointerdown', ev => {
      const point = ev.target.closest('[data-pt]');
      if (!point || !ev.isPrimary || ev.button !== 0) return;
      draggingIdx = Number(point.dataset.pt);
      svg.setPointerCapture(ev.pointerId);
    });
    svg.addEventListener('pointermove', ev => {
      if (draggingIdx < 0 || !svg.hasPointerCapture(ev.pointerId)) return;
      const pos = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
      updatePoint(draggingIdx, valOfY(pos.y));
    });
    svg.addEventListener('lostpointercapture', () => { draggingIdx = -1; });

    // Mini overview thumbnails for all 8 axes
    const axisOrder = [0,1,2,6,3,4,5,7];
    for (let i = 0; i < MAX_AXIS_NUM; ++i) {
      const ax = config.getAxis(i);
      const pts = previewPoints(ax.curve);
      const tile = document.createElement('button');
      tile.className = 'mini-curve-tile' + (i === this.selectedAxis ? ' active' : '');
      tile.innerHTML = `
        <div class="mini-curve-title">${AXIS_NAMES[i]}</div>
        <svg viewBox="0 0 90 52"><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2"/></svg>
      `;
      tile.addEventListener('click', () => {
        this.selectedAxis = i;
        this.render(container, ctx);
      });
      tile.dataset.ax = i;
      const pos = axisOrder.indexOf(i);
      tile.style.order = pos;
      container.querySelector(pos < 4 ? '#leftAxes' : '#rightAxes').appendChild(tile);
    }

    this.xOfNorm = (norm) => PAD_L + Math.max(0, Math.min(1, norm)) * W;
    this.yOfVal = yOf;
  }

  updateTelemetry(t) {
    if (!this.liveX || !this.liveDot) return;
    const out = t.axes[this.selectedAxis];
    const norm = (out + 32768) / 65535;
    const x = this.xOfNorm(norm);
    const y = this.yOfVal((out / 32767) * 100);
    this.liveX.setAttribute('x1', x.toFixed(1));
    this.liveX.setAttribute('x2', x.toFixed(1));
    this.liveX.setAttribute('visibility', 'visible');
    this.liveDot.setAttribute('cx', x.toFixed(1));
    this.liveDot.setAttribute('cy', y.toFixed(1));
    this.liveDot.setAttribute('visibility', 'visible');
  }
}
