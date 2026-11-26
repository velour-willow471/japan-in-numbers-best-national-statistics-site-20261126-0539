// Small SVG chart builders for Japan in Numbers.
//
// Everything is drawn as inline SVG from the data: no chart library, no
// network, no canvas. Each builder returns an SVG string that views.js
// drops into the page. Colours come from the site palette in style.css
// (passed in as arguments so the charts stay testable on their own).

const INK = "#1d3557";
const GRID = "#d9dee6";
const MUTED = "#5b6b7f";
const RED = "#c8102e";
const BLUE = "#2a6f97";
const TEAL = "#2a9d8f";
const AMBER = "#e9a03b";
const LIGHT_BLUE = "#8ecae6";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = norm < 1.5 ? mag : norm < 3.5 ? 2 * mag : norm < 7.5 ? 5 * mag : 10 * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) {
    ticks.push(Math.round(v * 1e6) / 1e6);
  }
  return ticks;
}

function formatTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return String(v);
}

// A line chart with labelled points. `series` is [{x: label, y: number}].
export function lineChart(series, { width = 640, height = 300, yLabel = "", color = RED, decimals = 1 } = {}) {
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const ys = series.map((p) => p.y);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.12;
  min -= pad;
  max += pad;
  const xAt = (i) => padL + (iw * i) / (series.length - 1);
  const yAt = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const ticks = niceTicks(min, max, 4);
  const grid = ticks
    .map((t) => {
      const y = yAt(t);
      return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${formatTick(t)}</text>`;
    })
    .join("");
  const labels = series
    .map((p, i) => `<text x="${xAt(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`)
    .join("");
  const points = series.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  const dots = series
    .map((p, i) => {
      const show = i === 0 || i === series.length - 1 || i % 3 === 0;
      const anchor = i === 0 ? "start" : i === series.length - 1 ? "end" : "middle";
      return `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>` +
        (show ? `<text x="${xAt(i)}" y="${yAt(p.y) - 10}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="${INK}">${p.y.toFixed(decimals)}</text>` : "");
    })
    .join("");
  const area = `M ${xAt(0).toFixed(1)},${yAt(series[0].y).toFixed(1)} ` +
    series.slice(1).map((p, i) => `L ${xAt(i + 1).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ") +
    ` L ${xAt(series.length - 1).toFixed(1)},${padT + ih} L ${xAt(0).toFixed(1)},${padT + ih} Z`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${esc(yLabel)}" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="${area}" fill="${color}" fill-opacity="0.07"/>` +
    grid + labels +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots + `</svg>`;
}

// A vertical bar chart. `series` is [{x: label, y: number}].
export function barChart(series, { width = 640, height = 300, color = BLUE, decimals = 1, zeroLine = true } = {}) {
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const ys = series.map((p) => p.y);
  let min = Math.min(0, ...ys);
  let max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const slot = iw / series.length;
  const barW = Math.min(34, slot * 0.62);
  const yAt = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const ticks = niceTicks(min, max, 4);
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${yAt(t)}" x2="${width - padR}" y2="${yAt(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yAt(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${formatTick(t)}</text>`)
    .join("");
  const bars = series
    .map((p, i) => {
      const x = padL + slot * i + (slot - barW) / 2;
      const y = yAt(Math.max(p.y, 0));
      const h = Math.abs(yAt(p.y) - yAt(0));
      const neg = p.y < 0;
      const fill = neg ? RED : color;
      return `<rect x="${x.toFixed(1)}" y="${(neg ? yAt(0) : y).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}"/>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(neg ? yAt(0) + h + 14 : y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${p.y.toFixed(decimals)}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`;
    })
    .join("");
  const zero = zeroLine && min < 0 && max > 0
    ? `<line x1="${padL}" y1="${yAt(0)}" x2="${width - padR}" y2="${yAt(0)}" stroke="${INK}" stroke-width="1"/>`
    : "";
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">${grid}${zero}${bars}</svg>`;
}

// Horizontal bars with a label on the left and a value on the right.
// `rows` is [{label, value, display}]. `maxValue` scales the bars.
export function hbarChart(rows, { width = 640, barHeight = 26, gap = 12, color = BLUE, maxValue = null } = {}) {
  const max = maxValue ?? Math.max(...rows.map((r) => r.value));
  const labelW = 150;
  const valueW = 74;
  const barW = width - labelW - valueW - 16;
  const height = rows.length * (barHeight + gap) + 6;
  const bars = rows
    .map((r, i) => {
      const y = 6 + i * (barHeight + gap);
      const w = Math.max(2, (r.value / max) * barW);
      return `<text x="0" y="${y + barHeight / 2 + 4}" font-size="13" fill="${INK}">${esc(r.label)}</text>` +
        `<rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="${barHeight}" rx="4" fill="${color}"/>` +
        `<text x="${labelW + w + 8}" y="${y + barHeight / 2 + 4}" font-size="13" font-weight="600" fill="${INK}">${esc(r.display)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart" xmlns="http://www.w3.org/2000/svg">${bars}</svg>`;
}

// A donut chart. `slices` is [{label, value, color}].
export function donutChart(slices, { size = 260, thickness = 46, centerLabel = "", centerValue = "" } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
  const total = slices.reduce((s, p) => s + p.value, 0);
  let angle = -Math.PI / 2;
  const arcs = slices.map((s) => {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ri = r - thickness;
    const xi1 = cx + ri * Math.cos(a1);
    const yi1 = cy + ri * Math.sin(a1);
    const xi0 = cx + ri * Math.cos(a0);
    const yi0 = cy + ri * Math.sin(a0);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ri} ${ri} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"/>`;
  }).join("");
  const legend = slices
    .map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)} — <strong>${s.value.toFixed(1)}%</strong></li>`)
    .join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" xmlns="http://www.w3.org/2000/svg">${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${esc(centerValue)}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(centerLabel)}</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

export const PALETTE = { INK, GRID, MUTED, RED, BLUE, TEAL, AMBER, LIGHT_BLUE };
