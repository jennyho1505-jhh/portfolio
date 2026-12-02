/* Minimal SVG charting core. No libraries.
   Every chart is redrawn on resize so text never scales with the viewport. */

const NS = 'http://www.w3.org/2000/svg';
const fmt = (v, d = 2) => (v === null || v === undefined || Number.isNaN(v)) ? '—' : (+v).toFixed(d).replace(/\.?0+$/, '') || '0';
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

function el(tag, attrs = {}, parent = null) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

function text(parent, x, y, str, o = {}) {
  const t = el('text', {
    x, y, 'text-anchor': o.anchor || 'start', 'font-size': o.size || 12,
    'font-weight': o.weight || 400, fill: o.fill || 'var(--text-secondary)'
  }, parent);
  t.textContent = str;
  return t;
}

/* Rounded only at the data end, anchored to the baseline. */
function barPath(x, y, w, h, r = 4, up = true) {
  r = Math.max(0, Math.min(r, w / 2, h));
  return up
    ? `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h}Z`
    : `M${x} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}h${w - 2 * r}a${r} ${r} 0 0 0 ${r} ${-r}V${y}Z`;
}

function niceTicks(lo, hi, count = 5) {
  const span = hi - lo || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(+v.toPrecision(12));
  return out;
}

/* ---- tooltip ---------------------------------------------------------- */
const tip = document.createElement('div');
tip.className = 'tip';
tip.setAttribute('role', 'status');
document.body.appendChild(tip);

function hoverable(node, html) {
  node.style.cursor = 'default';
  const show = ev => {
    tip.innerHTML = html;
    tip.classList.add('on');
    const r = tip.getBoundingClientRect();
    let x = ev.clientX + 14, y = ev.clientY - r.height - 10;
    if (x + r.width > innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y < 8) y = ev.clientY + 18;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  };
  node.addEventListener('mouseenter', show);
  node.addEventListener('mousemove', show);
  node.addEventListener('mouseleave', () => tip.classList.remove('on'));
}

/* ---- chart shell ------------------------------------------------------ */
const registry = [];

function mount(id, height, draw, minWidth = 0) {
  const host = document.getElementById(id);
  if (!host) return;
  const render = () => {
    const w = Math.max(320, minWidth, host.clientWidth);
    host.innerHTML = '';
    const h = typeof height === 'function' ? height(w) : height;
    const svg = el('svg', {
      viewBox: `0 0 ${w} ${h}`, width: w, height: h,
      role: 'img', 'font-family': 'inherit'
    }, host);
    draw(svg, w, h);
  };
  registry.push(render);
  render();
}

let t0;
addEventListener('resize', () => { clearTimeout(t0); t0 = setTimeout(() => registry.forEach(r => r()), 150); });

/* Grid + axes drawn recessive, labels in text inks. */
function frame(svg, w, h, pad, xTicks, yTicks, xScale, yScale, opts = {}) {
  const g = el('g', {}, svg);
  yTicks.forEach(v => {
    const y = yScale(v);
    el('line', { x1: pad.l, x2: w - pad.r, y1: y, y2: y, stroke: 'var(--grid)', 'stroke-width': 1 }, g);
    text(g, pad.l - 8, y + 4, opts.yFmt ? opts.yFmt(v) : fmt(v, 3), { anchor: 'end', size: 11.5 });
  });
  el('line', { x1: pad.l, x2: pad.l, y1: pad.t, y2: h - pad.b, stroke: 'var(--axis)', 'stroke-width': 1 }, g);
  el('line', { x1: pad.l, x2: w - pad.r, y1: h - pad.b, y2: h - pad.b, stroke: 'var(--axis)', 'stroke-width': 1 }, g);
  if (xTicks) xTicks.forEach(v => {
    const x = xScale(v);
    text(g, x, h - pad.b + 18, opts.xFmt ? opts.xFmt(v) : fmt(v, 2), { anchor: 'middle', size: 11.5 });
  });
  if (opts.yTitle) {
    const t = text(g, 0, 0, opts.yTitle, { anchor: 'middle', size: 11.5 });
    t.setAttribute('transform', `translate(14 ${(pad.t + h - pad.b) / 2}) rotate(-90)`);
  }
  if (opts.xTitle) text(g, (pad.l + w - pad.r) / 2, h - 6, opts.xTitle, { anchor: 'middle', size: 11.5 });
  return g;
}

function legend(svg, w, pad, items) {
  const g = el('g', {}, svg);
  let x = pad.l;
  items.forEach(it => {
    el('rect', { x, y: 10, width: 11, height: 11, rx: 3, fill: it.color }, g);
    const t = text(g, x + 17, 20, it.label, { size: 12, fill: 'var(--text-primary)' });
    x += 17 + it.label.length * 6.6 + 20;
  });
  return g;
}
