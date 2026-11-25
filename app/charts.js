// Canvas charts for Hearth & Ledger — drawn with plain canvas, no library,
// so the first load stays small. Both charts also render a text legend
// beside them with the same numbers, so the figures are readable even
// without the picture.

// Donut: shares of monthly income by category.
export function drawDonut(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const size = 260;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, size, size);
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
  const inner = r * 0.58;
  let a = -Math.PI / 2;
  for (const s of slices) {
    if (!s.value) continue;
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    a += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1d2b24';
  ctx.font = '700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#5a6b60';
  ctx.fillText('a month', cx, cy + 20);
}

// Horizontal bars: actual share vs the 50/30/20 guide, one row per group.
export function drawRuleBars(canvas, rows) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = 560;
  const h = rows.length * 64 + 8;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = '100%';
  canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const maxPct = 80;
  const barX = 150;
  const barW = w - barX - 70;
  rows.forEach((row, i) => {
    const y = 14 + i * 64;
    ctx.fillStyle = '#1d2b24';
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(row.label, barX - 12, y + 15);
    // guide (target) bar — pale track
    ctx.fillStyle = '#e6e0d2';
    ctx.fillRect(barX, y, barW, 16);
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(barX, y, (row.target / maxPct) * barW, 16);
    // actual bar — solid, below
    ctx.fillStyle = row.color;
    ctx.fillRect(barX, y + 22, (row.actual / maxPct) * barW, 16);
    ctx.fillStyle = '#1d2b24';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.actual + '% actual  ·  ' + row.target + '% guide', barX, y + 54);
  });
}
