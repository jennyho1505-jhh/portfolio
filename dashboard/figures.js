/* The figures. Each draw function is pure: data in, SVG out. */

const P = DATA.dim_project;
const NAME = Object.fromEntries(P.map(p => [p.project_id, p.project]));
const SHORT = { P01: 'Davey', P02: 'Ewart', P03: 'BIOC 3700', P04: 'BIOC 3300', P05: 'BIOC 3400' };
const C1 = 'var(--series-1)', C2 = 'var(--series-2)', INK = 'var(--text-primary)', MUTE = 'var(--text-secondary)';

const FACTS = ['fact_purification', 'fact_kinetics', 'fact_expression', 'fact_purity_qc',
  'fact_assay_panel', 'fact_standard_curve', 'fact_patient_dilution',
  'fact_fraction_screen', 'fact_build_stage', 'fact_outcome'];

/* ---------- tables ---------- */
function tbl(host, cols, rows) {
  const h = typeof host === 'string' ? document.getElementById(host) : host;
  if (!h) return;
  const th = cols.map(c => `<th class="${c.num ? 'num' : ''}">${c.label}</th>`).join('');
  const tr = rows.map(r => '<tr>' + cols.map(c => {
    const v = c.get(r);
    return `<td class="${c.num ? 'num' : ''}">${v === null || v === undefined || v === '' ? '<span style="color:var(--text-secondary)">—</span>' : v}</td>`;
  }).join('') + '</tr>').join('');
  h.innerHTML = `<table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
}
document.querySelectorAll('.datatoggle').forEach(b => b.addEventListener('click', () => {
  const t = document.getElementById(b.dataset.for);
  t.hidden = !t.hidden;
  b.textContent = t.hidden ? 'Show the numbers' : 'Hide the numbers';
}));

/* ---------- 1. technique matrix ---------- */
const CATS = [...new Set(DATA.dim_technique.map(t => t.category))];
const TECH = Object.fromEntries(DATA.dim_technique.map(t => [t.technique_id, t]));
const matrix = {};
P.forEach(p => { matrix[p.project_id] = Object.fromEntries(CATS.map(c => [c, []])); });
DATA.bridge_project_technique.forEach(b => {
  const t = TECH[b.technique_id];
  if (t) matrix[b.project_id][t.category].push(t.technique);
});

mount('c-matrix', w => 92 + P.length * 46, (svg, w) => {
  const gutter = w < 620 ? 86 : 108;
  const padR = 8, hdrH = 74, rowH = 46;
  const colW = (w - gutter - padR) / CATS.length;
  const max = Math.max(...P.flatMap(p => CATS.map(c => matrix[p.project_id][c].length)));

  CATS.forEach((c, i) => {
    const x = gutter + i * colW + colW / 2;
    const words = c.split(' ');
    const lines = words.length > 2 ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')] : [c];
    lines.forEach((ln, k) => text(svg, x, hdrH - 26 + k * 13, ln, { anchor: 'middle', size: 10.5 }));
  });

  P.forEach((p, r) => {
    const y = hdrH + r * rowH;
    text(svg, 0, y + rowH / 2 + 4, SHORT[p.project_id], { size: 13, weight: 600, fill: INK });
    CATS.forEach((c, i) => {
      const list = matrix[p.project_id][c], n = list.length;
      const x = gutter + i * colW;
      const cw = colW - 4, ch = rowH - 8;
      const rect = el('rect', {
        x: x + 2, y: y + 4, width: cw, height: ch, rx: 6,
        fill: n ? C1 : 'var(--grid)', 'fill-opacity': n ? (0.18 + 0.72 * (n / max)) : 0.5
      }, svg);
      if (n) {
        const t = text(svg, x + 2 + cw / 2, y + 4 + ch / 2 + 5, String(n),
          { anchor: 'middle', size: 13, weight: 600, fill: n / max > 0.55 ? '#fff' : INK });
        t.style.pointerEvents = 'none';
        hoverable(rect, `<b>${NAME[p.project_id]}</b><br><span class="muted">${c}</span><br>${list.join('<br>')}`);
      }
    });
  });
}, 720);

tbl('t-matrix',
  [{ label: 'Project', get: r => NAME[r.project_id] }, { label: 'Category', get: r => r.cat },
  { label: 'Techniques', num: true, get: r => r.list.length }, { label: 'Which', get: r => r.list.join(', ') }],
  P.flatMap(p => CATS.map(c => ({ project_id: p.project_id, cat: c, list: matrix[p.project_id][c] })).filter(x => x.list.length)));

/* ---------- 2+3. purification: two charts, one shared x ---------- */
const PUR = DATA.fact_purification;
const PUR_SHORT = ['Crude lysate', '54% AS sup.', '54% AS ppt.', 'Dialysed'];
const PUR_TINY = ['Crude', 'AS sup.', 'AS ppt.', 'Dialysed'];

function purifChart(id, key, label, color, fmtD) {
  mount(id, 228, (svg, w, h) => {
    const pad = { l: 56, r: 14, t: 30, b: 42 };
    const max = Math.max(...PUR.map(r => r[key])) * 1.18;
    const yS = v => h - pad.b - (v / max) * (h - pad.b - pad.t);
    const bw = (w - pad.l - pad.r) / PUR.length;
    frame(svg, w, h, pad, null, niceTicks(0, max, 4), null, yS, { yFmt: v => fmt(v, 1), yTitle: label });
    PUR.forEach((r, i) => {
      const x = pad.l + i * bw + bw * 0.22, bwid = bw * 0.56;
      const y = yS(r[key]);
      const p = el('path', { d: barPath(x, y, bwid, h - pad.b - y, 4, true), fill: color }, svg);
      hoverable(p, `<b>${r.stage}</b><br>${label}: ${fmtD(r[key])}<br><span class="muted">Specific activity ${fmt(r.specific_activity_u_per_mg, 3)} U/mg</span>`);
      text(svg, x + bwid / 2, y - 7, fmtD(r[key]), { anchor: 'middle', size: 12, weight: 600, fill: INK });
      text(svg, x + bwid / 2, h - pad.b + 17, (w < 560 ? PUR_TINY : PUR_SHORT)[i], { anchor: 'middle', size: 11, fill: MUTE });
    });
  });
}
purifChart('c-fold', 'fold_purification', 'Fold purification', C1, v => fmt(v, 2) + '×');
purifChart('c-yield', 'yield_pct', 'Yield (%)', C2, v => fmt(v, 1) + '%');

tbl('t-purif', [
  { label: 'Step', get: r => r.stage },
  { label: 'Volume (mL)', num: true, get: r => fmt(r.volume_ml, 1) },
  { label: 'Total units', num: true, get: r => fmt(r.total_units, 2) },
  { label: 'Total protein (mg)', num: true, get: r => fmt(r.total_protein_mg, 2) },
  { label: 'Sp. activity (U/mg)', num: true, get: r => fmt(r.specific_activity_u_per_mg, 3) },
  { label: 'Yield (%)', num: true, get: r => fmt(r.yield_pct, 2) },
  { label: 'Fold', num: true, get: r => fmt(r.fold_purification, 3) }], PUR);

/* ---------- 4. kinetics scatter ---------- */
const KIN = DATA.fact_kinetics.filter(r => r.km_mm !== null && r.vmax_mm_per_min !== null);
mount('c-kinetics', 360, (svg, w, h) => {
  const pad = { l: 62, r: 20, t: 42, b: 56 };
  const xs = KIN.map(r => r.km_mm), ys = KIN.map(r => r.vmax_mm_per_min);
  const xMax = Math.max(...xs) * 1.15, yMax = Math.max(...ys) * 1.22;
  const X = v => pad.l + (v / xMax) * (w - pad.l - pad.r);
  const Y = v => h - pad.b - (v / yMax) * (h - pad.b - pad.t);
  frame(svg, w, h, pad, niceTicks(0, xMax, 5), niceTicks(0, yMax, 5), X, Y, {
    yFmt: v => fmt(v, 3), xFmt: v => fmt(v, 1),
    yTitle: 'Vmax (mM/min)', xTitle: 'Km (mM) — lower means tighter binding'
  });
  const base = KIN.find(r => r.condition === 'Uninhibited');
  el('line', { x1: X(base.km_mm), x2: X(base.km_mm), y1: Y(base.vmax_mm_per_min), y2: h - pad.b, stroke: C2, 'stroke-width': 1.25, 'stroke-dasharray': '4 4', opacity: .65 }, svg);
  el('line', { x1: pad.l, x2: X(base.km_mm), y1: Y(base.vmax_mm_per_min), y2: Y(base.vmax_mm_per_min), stroke: C2, 'stroke-width': 1.25, 'stroke-dasharray': '4 4', opacity: .65 }, svg);
  legend(svg, w, pad, [{ label: 'Uninhibited (baseline)', color: C2 }, { label: 'With inhibitor', color: C1 }]);
  KIN.forEach(r => {
    const isBase = r.condition === 'Uninhibited', c = isBase ? C2 : C1;
    const cx = X(r.km_mm), cy = Y(r.vmax_mm_per_min);
    el('circle', { cx, cy, r: 8, fill: 'var(--surface-1)' }, svg);
    const dot = el('circle', { cx, cy, r: 6, fill: c, stroke: 'var(--surface-1)', 'stroke-width': 2 }, svg);
    hoverable(dot, `<b>${r.condition}</b><br>Km ${fmt(r.km_mm, 3)} mM · Vmax ${fmt(r.vmax_mm_per_min, 4)} mM/min<br><span class="muted">Expected: ${r.expected_behaviour}<br>Observed: ${r.observed_behaviour}</span>`);
    const right = cx < w - pad.r - 130;
    text(svg, cx + (right ? 13 : -13), cy + 4, r.condition,
      { anchor: right ? 'start' : 'end', size: 12, weight: isBase ? 600 : 400, fill: INK });
  });
});

tbl('t-kinetics', [
  { label: 'Condition', get: r => r.condition },
  { label: 'Inhibitor class', get: r => r.inhibitor_class },
  { label: 'Vmax (mM/min)', num: true, get: r => r.vmax_mm_per_min === null ? '' : fmt(r.vmax_mm_per_min, 4) },
  { label: 'Km (mM)', num: true, get: r => r.km_mm === null ? '' : fmt(r.km_mm, 3) },
  { label: 'Expected', get: r => r.expected_behaviour },
  { label: 'Observed', get: r => r.observed_behaviour }], DATA.fact_kinetics);

/* ---------- 5. expression, paired bars ---------- */
const EXP = DATA.fact_expression;
mount('c-expr', 330, (svg, w, h) => {
  const narrow = w < 660;
  const pad = { l: 54, r: 12, t: 42, b: narrow ? 64 : 46 };
  const max = Math.max(...EXP.map(r => r.e2_induced + r.e2_sd)) * 1.14;
  const Y = v => h - pad.b - (v / max) * (h - pad.b - pad.t);
  const gw = (w - pad.l - pad.r) / EXP.length;
  frame(svg, w, h, pad, null, niceTicks(0, max, 5), null, Y, { yFmt: v => fmt(v, 1), yTitle: 'Reporter output (A.U.)' });
  legend(svg, w, pad, [{ label: 'Uninduced (leak)', color: C1 }, { label: 'Induced', color: C2 }]);
  const bw = Math.max(4, (gw - 6) / 2 - 1);
  EXP.forEach((r, i) => {
    const gx = pad.l + i * gw + 3;
    [['e0_uninduced', 'e0_sd', C1, 'Uninduced'], ['e2_induced', 'e2_sd', C2, 'Induced']].forEach((s, k) => {
      const v = r[s[0]], sd = r[s[1]], x = gx + k * (bw + 2), y = Y(v);
      const p = el('path', { d: barPath(x, y, bw, h - pad.b - y, 3, true), fill: s[2] }, svg);
      hoverable(p, `<b>${r.variant}</b> — ${s[3]}<br>${fmt(v, 3)} ± ${fmt(sd, 3)} A.U.<br><span class="muted">Fold induction ${fmt(r.fold_induction, 1)}×</span>`);
      const cx = x + bw / 2;
      el('line', { x1: cx, x2: cx, y1: Y(v - sd), y2: Y(v + sd), stroke: INK, 'stroke-width': 1, opacity: .55 }, svg);
      el('line', { x1: cx - 2.5, x2: cx + 2.5, y1: Y(v + sd), y2: Y(v + sd), stroke: INK, 'stroke-width': 1, opacity: .55 }, svg);
    });
    const lx = gx + gw / 2 - 3;
    const best = r.fold_induction === Math.max(...EXP.map(e => e.fold_induction));
    const lab = text(svg, lx, h - pad.b + (narrow ? 12 : 17), r.variant,
      { anchor: narrow ? 'end' : 'middle', size: 11, weight: best ? 600 : 400, fill: best ? INK : MUTE });
    if (narrow) lab.setAttribute('transform', `rotate(-55 ${lx} ${h - pad.b + 12})`);
  });
});

/* ---------- 6. fold induction, sorted ---------- */
mount('c-fold-ind', 300, (svg, w, h) => {
  const sorted = [...EXP].sort((a, b) => b.fold_induction - a.fold_induction);
  const pad = { l: 54, r: 14, t: 34, b: 46 };
  const max = Math.max(...sorted.map(r => r.fold_induction)) * 1.16;
  const Y = v => h - pad.b - (v / max) * (h - pad.b - pad.t);
  const gw = (w - pad.l - pad.r) / sorted.length;
  frame(svg, w, h, pad, null, niceTicks(0, max, 5), null, Y, { yFmt: v => fmt(v, 0) + '×', yTitle: 'Fold induction' });
  text(svg, pad.l, 20, 'Dynamic range by variant, strongest first', { size: 12.5, fill: INK, weight: 600 });
  sorted.forEach((r, i) => {
    const x = pad.l + i * gw + gw * 0.16, bw = gw * 0.68, y = Y(r.fold_induction);
    const lead = i < 3;
    const p = el('path', { d: barPath(x, y, bw, h - pad.b - y, 4, true), fill: lead ? C1 : 'var(--axis)' }, svg);
    hoverable(p, `<b>${r.variant}</b><br>${fmt(r.fold_induction, 1)}× induction<br><span class="muted">leak ${fmt(r.e0_uninduced, 3)} → induced ${fmt(r.e2_induced, 3)}</span>`);
    if (lead) text(svg, x + bw / 2, y - 7, fmt(r.fold_induction, 1) + '×', { anchor: 'middle', size: 11.5, weight: 600, fill: INK });
    text(svg, x + bw / 2, h - pad.b + 16, r.variant, { anchor: 'middle', size: 10.5, fill: lead ? INK : MUTE });
  });
});

tbl('t-expr', [
  { label: 'Variant', get: r => r.variant },
  { label: 'Operator', get: r => r.operator },
  { label: 'Uninduced', num: true, get: r => `${fmt(r.e0_uninduced, 3)} ± ${fmt(r.e0_sd, 3)}` },
  { label: 'Induced', num: true, get: r => `${fmt(r.e2_induced, 3)} ± ${fmt(r.e2_sd, 3)}` },
  { label: 'Fold', num: true, get: r => fmt(r.fold_induction, 1) + '×' }],
  [...EXP].sort((a, b) => b.fold_induction - a.fold_induction));

/* ---------- 7. build stages (horizontal: long labels) ---------- */
const BLD = DATA.fact_build_stage;
mount('c-build', 46 + BLD.length * 34, (svg, w, h) => {
  const gut = w < 620 ? 128 : 190, padR = 56, padT = 34;
  const max = Math.max(...BLD.map(r => r.product_bp || 0)) * 1.05;
  const X = v => gut + (v / max) * (w - gut - padR);
  text(svg, 0, 16, 'Product length at each stage (bp)', { size: 12.5, weight: 600, fill: INK });
  BLD.forEach((r, i) => {
    const y = padT + i * 34;
    el('line', { x1: gut, x2: w - padR, y1: y + 23, y2: y + 23, stroke: 'var(--grid)', 'stroke-width': 1 }, svg);
    const name = r.stage.length > (w < 620 ? 18 : 28) ? r.stage.slice(0, (w < 620 ? 17 : 27)) + '…' : r.stage;
    text(svg, 0, y + 17, `${r.stage_no}. ${name}`, { size: 12, fill: INK });
    if (r.product_bp) {
      const bw = X(r.product_bp) - gut;
      const p = el('path', { d: barPath(gut, y + 4, Math.max(bw, 6), 18, 4, false), fill: C1 }, svg);
      p.setAttribute('d', `M${gut} ${y + 4}h${Math.max(bw, 6) - 4}a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h${-(Math.max(bw, 6) - 4)}Z`);
      hoverable(p, `<b>${r.stage}</b><br>${r.product} — ${r.product_bp} bp<br><span class="muted">${r.conditions}</span>`);
      text(svg, gut + Math.max(bw, 6) + 8, y + 17, r.product_bp + ' bp', { size: 11.5, weight: 600, fill: INK });
    } else {
      const d = el('circle', { cx: gut + 6, cy: y + 13, r: 4, fill: 'var(--axis)' }, svg);
      hoverable(d, `<b>${r.stage}</b><br>${r.product}<br><span class="muted">${r.conditions}</span>`);
      text(svg, gut + 18, y + 17, 'no length recorded', { size: 11.5, fill: MUTE });
    }
  });
});

tbl('t-build', [
  { label: '#', num: true, get: r => r.stage_no },
  { label: 'Stage', get: r => r.stage },
  { label: 'Conditions', get: r => r.conditions },
  { label: 'Product', get: r => r.product },
  { label: 'bp', num: true, get: r => r.product_bp || '' }], BLD);

/* ---------- 8. fraction screen ---------- */
const FR = DATA.fact_fraction_screen;
mount('c-fractions', 268, (svg, w, h) => {
  const pad = { l: 48, r: 14, t: 38, b: 48 };
  const max = Math.max(...FR.map(r => r.micrograph_count)) + 1;
  const Y = v => h - pad.b - (v / max) * (h - pad.b - pad.t);
  const gw = (w - pad.l - pad.r) / FR.length;
  frame(svg, w, h, pad, null, niceTicks(0, max, max), null, Y, { yFmt: v => fmt(v, 0), yTitle: 'Micrographs', xTitle: 'Chromatography fraction' });
  FR.forEach((r, i) => {
    const x = pad.l + i * gw + gw * 0.2, bw = gw * 0.6, y = Y(r.micrograph_count);
    const hot = r.micrograph_count >= 2;
    const p = el('path', { d: barPath(x, y, bw, h - pad.b - y, 4, true), fill: hot ? C1 : 'var(--axis)' }, svg);
    hoverable(p, `<b>Fraction ${r.fraction}</b><br>${r.micrograph_count} micrograph${r.micrograph_count > 1 ? 's' : ''} (images ${r.image_sequence})<br><span class="muted">${r.sample_label} · ${r.capture_date}</span>`);
    text(svg, x + bw / 2, y - 7, String(r.micrograph_count), { anchor: 'middle', size: 12, weight: 600, fill: INK });
    text(svg, x + bw / 2, h - pad.b + 17, String(r.fraction), { anchor: 'middle', size: 11.5, fill: MUTE });
  });
});

tbl('t-fractions', [
  { label: 'Fraction', num: true, get: r => r.fraction },
  { label: 'Micrographs', num: true, get: r => r.micrograph_count },
  { label: 'Images', get: r => r.image_sequence },
  { label: 'Sample', get: r => r.sample_label },
  { label: 'Captured', get: r => r.capture_date }], FR);

/* ---------- 9. purity, horizontal dots + acceptance band ---------- */
const QC = DATA.fact_purity_qc;
mount('c-purity', 54 + QC.length * 36, (svg, w, h) => {
  const gut = w < 620 ? 136 : 254, padR = 26, padT = 44;
  const label = r => `${SHORT[r.project_id]} · ${r.sample.replace(', repeat', '')}`;
  const vals = QC.map(r => r.ratio_260_230).filter(v => v !== null);
  const lo = 1.6, hi = Math.max(...vals, 2.2) * 1.06;
  const X = v => gut + ((v - lo) / (hi - lo)) * (w - gut - padR);
  el('rect', { x: X(2.0), y: padT - 14, width: X(2.2) - X(2.0), height: QC.length * 36 + 4, fill: C1, 'fill-opacity': .1, rx: 4 }, svg);
  text(svg, (X(2.0) + X(2.2)) / 2, padT - 20, 'acceptance window 2.0–2.2', { anchor: 'middle', size: 11, fill: MUTE });
  text(svg, 0, 16, 'A260/A230 by sample', { size: 12.5, weight: 600, fill: INK });
  [1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0].filter(v => v >= lo && v <= hi).forEach(v => {
    el('line', { x1: X(v), x2: X(v), y1: padT - 14, y2: padT + QC.length * 36 - 10, stroke: 'var(--grid)', 'stroke-width': 1 }, svg);
    text(svg, X(v), padT + QC.length * 36 + 6, fmt(v, 1), { anchor: 'middle', size: 11, fill: MUTE });
  });
  QC.forEach((r, i) => {
    const y = padT + i * 36;
    const nm = label(r);
    const cut = w < 620 ? 21 : 40;
    text(svg, 0, y + 4, nm.length > cut ? nm.slice(0, cut - 1) + '…' : nm, { size: 11.5, fill: INK });
    if (r.ratio_260_230 === null) {
      text(svg, gut + 8, y + 4, 'not recorded', { size: 11.5, fill: MUTE });
      return;
    }
    const cx = X(r.ratio_260_230);
    const low = r.ratio_260_230 < 2.0;
    el('circle', { cx, cy: y, r: 8, fill: 'var(--surface-1)' }, svg);
    const d = el('circle', { cx, cy: y, r: 6, fill: low ? C1 : C2, stroke: 'var(--surface-1)', 'stroke-width': 2 }, svg);
    hoverable(d, `<b>${r.sample}</b><br>A260/A230 ${fmt(r.ratio_260_230, 3)} — ${low ? 'below' : 'above'} window<br>A260/A280 ${fmt(r.ratio_260_280, 3)} · ${r.nucleic_acid_type}`);
    const right = cx < w - padR - 52;
    text(svg, cx + (right ? 12 : -12), y + 4, fmt(r.ratio_260_230, 2),
      { anchor: right ? 'start' : 'end', size: 11.5, weight: 600, fill: INK });
  });
});

tbl('t-purity', [
  { label: 'Project', get: r => SHORT[r.project_id] },
  { label: 'Sample', get: r => r.sample },
  { label: 'Type', get: r => r.nucleic_acid_type },
  { label: 'A260/A280', num: true, get: r => fmt(r.ratio_260_280, 3) },
  { label: 'A260/A230', num: true, get: r => r.ratio_260_230 === null ? '' : fmt(r.ratio_260_230, 3) },
  { label: 'ng/µL', num: true, get: r => r.concentration_ng_per_ul === null ? '' : fmt(r.concentration_ng_per_ul, 1) }], QC);

/* ---------- 10. standard curve ---------- */
const SC = DATA.fact_standard_curve, FIT = DATA.fit_standard_curve, PD = DATA.fact_patient_dilution;
mount('c-curve', 370, (svg, w, h) => {
  const pad = { l: 60, r: 22, t: 44, b: 56 };
  const xMax = 1.85, yMax = 1.85;
  const X = v => pad.l + (v / xMax) * (w - pad.l - pad.r);
  const Y = v => h - pad.b - (v / yMax) * (h - pad.b - pad.t);
  el('rect', { x: X(1.0), y: pad.t, width: X(xMax) - X(1.0), height: h - pad.b - pad.t, fill: 'var(--axis)', 'fill-opacity': .1 }, svg);
  frame(svg, w, h, pad, niceTicks(0, xMax, 5), niceTicks(0, yMax, 5), X, Y, {
    yFmt: v => fmt(v, 1), xFmt: v => fmt(v, 1),
    yTitle: 'A595', xTitle: 'Protein concentration (mg/mL)'
  });
  text(svg, X(1.0) + 7, pad.t + 15, 'beyond the top standard', { size: 11, fill: MUTE });
  legend(svg, w, pad, [{ label: 'BSA standard', color: C1 }, { label: 'Patient dilution', color: C2 }]);
  el('line', {
    x1: X(0), y1: Y(FIT.intercept), x2: X(1.0), y2: Y(FIT.slope * 1.0 + FIT.intercept),
    stroke: C1, 'stroke-width': 2, opacity: .85
  }, svg);
  el('line', {
    x1: X(1.0), y1: Y(FIT.slope + FIT.intercept), x2: X(xMax), y2: Y(FIT.slope * xMax + FIT.intercept),
    stroke: C1, 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: .5
  }, svg);
  text(svg, X(0.06), Y(0.22),
    `y = ${fmt(FIT.slope, 3)}x + ${fmt(FIT.intercept, 3)}`,
    { size: 12.5, weight: 600, fill: INK });
  text(svg, X(0.06), Y(0.22) + 17, `R² = ${fmt(FIT.r2, 3)} over 6 standards`,
    { size: 11.5, fill: MUTE });
  SC.forEach(r => {
    const d = el('circle', { cx: X(r.x_value), cy: Y(r.y_absorbance), r: 5.5, fill: C1, stroke: 'var(--surface-1)', 'stroke-width': 2 }, svg);
    hoverable(d, `<b>BSA standard</b><br>${fmt(r.x_value, 1)} mg/mL → A595 ${fmt(r.y_absorbance, 3)}`);
  });
  PD.forEach(r => {
    const x = (r.a595 - FIT.intercept) / FIT.slope;
    const cx = X(x), cy = Y(r.a595), off = !r.on_curve || x > 1.0;
    const g = el('g', {}, svg);
    el('path', { d: `M${cx - 6} ${cy - 6}L${cx + 6} ${cy + 6}M${cx + 6} ${cy - 6}L${cx - 6} ${cy + 6}`, stroke: C2, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
    if (off) el('circle', { cx, cy, r: 10, fill: 'none', stroke: C2, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, g);
    hoverable(g, `<b>Patient, ${r.dilution}</b><br>A595 ${fmt(r.a595, 3)}${off ? ' — off the curve, not used' : ''}<br>${r.derived_conc_mg_per_ml ? 'Derived: <b>' + fmt(r.derived_conc_mg_per_ml, 2) + ' mg/mL</b>' : '<span class="muted">no concentration derived</span>'}`);
    text(svg, cx, cy - (off ? 17 : 13), r.dilution, { anchor: 'middle', size: 11.5, weight: 600, fill: INK });
  });
});

tbl('t-curve', [
  { label: 'Point', get: r => r.kind },
  { label: 'x (mg/mL)', num: true, get: r => r.x === null ? '' : fmt(r.x, 3) },
  { label: 'A595', num: true, get: r => fmt(r.y, 3) },
  { label: 'Note', get: r => r.note }],
  [...SC.map(r => ({ kind: `BSA standard ${fmt(r.x_value, 1)} mg/mL`, x: r.x_value, y: r.y_absorbance, note: '' })),
  ...PD.map(r => ({
    kind: `Patient ${r.dilution}`, x: r.derived_conc_mg_per_ml, y: r.a595,
    note: r.on_curve === 'FALSE' || r.on_curve === false ? 'Off the curve — not used' : String(r.on_curve).replace('TRUE ', '')
  }))]);

/* ---------- 11. clinical panel ---------- */
const STATUS = { Normal: ['var(--good)', 'Normal'], Abnormal: ['var(--critical)', 'Abnormal'] };
tbl('t-panel', [
  { label: 'Assay', get: r => r.assay },
  { label: 'Method', get: r => r.method },
  { label: 'Result', get: r => r.result_value === null ? r.result_text : `${fmt(r.result_value, 3)} ${r.result_unit} — ${r.result_text}` },
  {
    label: 'Verdict', get: r => {
      const s = STATUS[r.verdict] || ['var(--axis)', r.verdict];
      return `<span class="statusdot"><i style="background:${s[0]}"></i>${s[1]}</span>`;
    }
  },
  { label: 'Rules out', get: r => r.condition_ruled_out || '' },
  { label: 'Run by me', get: r => r.run_by_me === 'TRUE' || r.run_by_me === true ? 'Yes' : 'No' }], DATA.fact_assay_panel);

/* ---------- 12. outcomes ---------- */
tbl('t-outcomes', [
  { label: 'Project', get: r => SHORT[r.project_id] },
  { label: 'Metric', get: r => r.metric },
  { label: 'Value', num: true, get: r => r.value >= 1e6 ? r.value.toExponential(1).replace('e+', ' × 10^') : fmt(r.value, 3) },
  { label: 'Unit', get: r => r.unit },
  { label: 'Note', get: r => r.note || '' }], DATA.fact_outcome);

/* ---------- filter + cards ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const my = d => d ? `${MONTHS.at(Number(String(d).slice(5, 7)) - 1)} ${String(d).slice(0, 4)}` : null;

function apply(sel) {
  const ids = sel === 'ALL' ? P.map(p => p.project_id) : [sel];
  let shown = 0;
  document.querySelectorAll('section.panel').forEach(s => {
    const scope = s.dataset.projects;
    const on = scope === 'ALL' ? sel === 'ALL' : scope.split(',').some(p => ids.includes(p));
    s.hidden = !on;
    if (on) shown++;
  });
  document.getElementById('empty').hidden = shown > 0;

  const techs = new Set(DATA.bridge_project_technique.filter(b => ids.includes(b.project_id)).map(b => b.technique_id));
  const measures = FACTS.reduce((n, t) => n + DATA[t].filter(r => ids.includes(r.project_id)).length, 0);
  const rows = P.filter(p => ids.includes(p.project_id));
  const starts = rows.map(r => r.term_start).filter(Boolean).sort();
  const ends = rows.map(r => r.term_end).filter(Boolean).sort();
  const span = starts.length ? `${my(starts[0])} – ${my(ends.at(-1))}` : '—';

  const cards = sel === 'ALL'
    ? [['Projects', P.length, '', 'Two research labs, three course labs'],
    ['Techniques', techs.size, '', 'Distinct methods across seven categories'],
    ['Recorded measurements', measures, '', 'Every one traceable to a report'],
    ['Span', span, '', 'First lab to most recent']]
    : [['Project', SHORT[sel], '', NAME[sel]],
    ['Techniques', techs.size, '', rows[0].domain],
    ['Recorded measurements', measures, '', rows[0].role],
    ['Span', span, '', rows[0].authorship || rows[0].lab]];

  document.getElementById('cards').innerHTML = cards.map(c =>
    `<div class="card"><div class="k">${c[0]}</div><div class="v">${c[1]}<span class="u">${c[2]}</span></div><div class="n">${c[3]}</div></div>`).join('');

  document.querySelectorAll('#filters .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === sel)));
  history.replaceState(null, '', sel === 'ALL' ? location.pathname : '#' + sel.toLowerCase());
}

const bar = document.getElementById('filters');
bar.innerHTML = '<span class="label">Project</span>' +
  [['ALL', 'All five']].concat(P.map(p => [p.project_id, SHORT[p.project_id]]))
    .map(([id, lab]) => `<button class="chip" data-p="${id}" aria-pressed="false">${lab}</button>`).join('');
bar.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (b) apply(b.dataset.p);
});

const hash = (location.hash || '').replace('#', '').toUpperCase();
apply(P.some(p => p.project_id === hash) ? hash : 'ALL');
