// charts.js — small SVG chart builders. No library, no network: every chart is
// drawn from the numbers in data.js, so the page works fully offline.

const GREEN = '#0e5e46';
const GREEN_LIGHT = '#3d8a6d';
const AMBER = '#d97706';
const TEAL = '#0e7490';
const SLATE = '#64748b';
const GRID = '#e3e0d6';

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceMax(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  const scaled = value / power;
  const nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return nice * power;
}

// Vertical bar chart. points: [{label, value}], highlightIndex marks one bar amber.
export function barChart(points, { width = 640, height = 300, unit = '', highlightIndex = -1 } = {}) {
  const padL = 46, padR = 12, padT = 14, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.value);
  const hi = niceMax(Math.max(...values, 0.1));
  const lo = Math.min(0, Math.min(...values));
  const span = hi - lo || 1;
  const yAt = (v) => padT + innerH - ((v - lo) / span) * innerH;
  const slot = innerW / points.length;
  const barW = Math.min(34, slot * 0.62);
  let out = svgOpen(width, height, 'Bar chart');
  for (let i = 0; i <= 4; i += 1) {
    const y = padT + (innerH * i) / 4;
    const v = hi - (span * i) / 4;
    out += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : String(Number(v.toFixed(1)))}</text>`;
  }
  out += `<line x1="${padL}" y1="${yAt(0).toFixed(1)}" x2="${width - padR}" y2="${yAt(0).toFixed(1)}" stroke="${SLATE}" stroke-width="1"/>`;
  points.forEach((p, i) => {
    const top = Math.min(yAt(0), yAt(p.value));
    const h = Math.abs(yAt(p.value) - yAt(0));
    const x = padL + slot * i + (slot - barW) / 2;
    const color = p.value < 0 ? '#b91c1c' : (i === highlightIndex ? AMBER : GREEN);
    out += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="2" fill="${color}"><title>${p.label}: ${p.value}${unit}</title></rect>`;
    if (i % Math.ceil(points.length / 8) === 0 || i === points.length - 1) {
      out += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.label}</text>`;
    }
  });
  return `${out}</svg>`;
}

// Line chart with dots. points: [{label, value}].
export function lineChart(points, { width = 640, height = 300, unit = '', color = GREEN } = {}) {
  const padL = 46, padR = 16, padT = 16, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const xAt = (i) => padL + (innerW * i) / (points.length - 1);
  const yAt = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  let out = svgOpen(width, height, 'Line chart');
  for (let i = 0; i <= 4; i += 1) {
    const y = padT + (innerH * i) / 4;
    const v = hi - ((hi - lo) * i) / 4;
    out += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${Number(v.toFixed(1)).toLocaleString('en-US')}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.value).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2"><title>${p.label}: ${p.value}${unit}</title></circle>`;
    if (i === points.length - 1) {
      out += `<text x="${xAt(i).toFixed(1)}" y="${yAt(p.value).toFixed(1) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${p.value}${unit}</text>`;
    }
    if (i % Math.ceil(points.length / 6) === 0 || i === points.length - 1) {
      out += `<text x="${xAt(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.label}</text>`;
    }
  });
  return `${out}</svg>`;
}

// Horizontal bars, good for rankings. rows: [{label, value, display}].
export function hbarChart(rows, { width = 640, barHeight = 26, gap = 10, unit = '' } = {}) {
  const padL = 150, padR = 64, padT = 6;
  const height = padT + rows.length * (barHeight + gap) + 8;
  const max = Math.max(...rows.map((r) => r.value), 1);
  let out = svgOpen(width, height, 'Horizontal bar chart');
  rows.forEach((r, i) => {
    const y = padT + i * (barHeight + gap);
    const w = ((width - padL - padR) * r.value) / max;
    out += `<text x="${padL - 8}" y="${y + barHeight / 2 + 4}" text-anchor="end" font-size="12" fill="#1f2a26">${r.label}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="${barHeight}" rx="3" fill="${i === 0 ? AMBER : GREEN}"><title>${r.label}: ${r.display ?? r.value}${unit}</title></rect>`;
    out += `<text x="${padL + w + 8}" y="${y + barHeight / 2 + 4}" font-size="12" font-weight="600" fill="#1f2a26">${r.display ?? r.value}</text>`;
  });
  return `${out}</svg>`;
}

// Donut chart with a centre label. slices: [{label, value, color}].
export function donutChart(slices, { size = 260, centre = '' } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = slices.reduce((s, x) => s + x.value, 0);
  let angle = -Math.PI / 2;
  let out = svgOpen(size, size, 'Donut chart');
  slices.forEach((s) => {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    out += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${s.value}%</title></path>`;
  });
  out += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="800" fill="#14201c">${centre}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${SLATE}">of the population</text>`;
  return `${out}</svg>`;
}

export const PALETTE = [GREEN, AMBER, TEAL, GREEN_LIGHT, '#b45309', '#155e75', '#78716c'];
