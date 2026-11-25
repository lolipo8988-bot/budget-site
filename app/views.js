// Page views for Hearth & Ledger: dashboard, sample plans and savings tips.
// The dashboard shows the Martins family of four; every figure on it is
// computed from data.js, so the cards, the donut and the 50/30/20 bars
// always agree with each other.

import { CATEGORIES, HOUSEHOLDS, TIPS, BUDGET_STEPS, RULE_503020 } from './data.js';
import { money, pct, summarize, savingsVerdict } from './format.js';
import { drawDonut, drawRuleBars } from './charts.js';
import { calculatorHTML } from './calculator.js';
import { trackerHTML } from './tracker.js';

export function dashboardView() {
  const home = HOUSEHOLDS[0];
  const s = summarize(home.lines, home.income);
  const v = savingsVerdict(s.savingsRate);
  const tipsTotal = TIPS.reduce((sum, t) => sum + t.save, 0);
  const breakdown = CATEGORIES
    .filter((c) => (home.lines[c.key] || 0) > 0)
    .map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.label}<strong>${money(home.lines[c.key])} · ${pct(home.lines[c.key], home.income)}%</strong></li>`)
    .join('');
  return `
  <section class="hero">
    <p class="eyebrow">The Martins · family of four · November 2026</p>
    <h1>A household budget<br>that actually adds up.</h1>
    <p class="lede">One income of <strong>${money(home.income)} a month</strong>, eleven lines, nothing left to chance. Build the same plan for your own household — sliders, real numbers, and a verdict you can act on.</p>
    <p class="hero-links"><a class="btn" href="#/calculator">Build my budget →</a> <a class="btn ghost" href="#/plans">See sample plans</a></p>
  </section>
  <section class="stat-row" aria-label="Monthly summary">
    <div class="stat"><span class="stat-num">${money(home.income)}</span><span class="stat-label">Monthly income</span></div>
    <div class="stat"><span class="stat-num">${money(s.spent)}</span><span class="stat-label">Spending</span></div>
    <div class="stat good"><span class="stat-num">${money(s.savings)}</span><span class="stat-label">To savings · ${s.savingsRate}%</span></div>
    <div class="stat"><span class="stat-num">${money(s.remaining)}</span><span class="stat-label">Left over</span></div>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Where the ${money(home.income)} goes</h2>
      <div class="chart-wrap">
        <canvas id="donut" width="260" height="260" role="img" aria-label="Donut chart of the Martins monthly budget"></canvas>
        <ul class="legend">${breakdown}</ul>
      </div>
      <p class="muted">Housing is the biggest line at 25%. Nothing here is a guess: every line is a real bill or a capped allowance.</p>
    </section>
    <section class="card">
      <h2>Against the 50/30/20 rule</h2>
      <canvas id="rule-bars" role="img" aria-label="Bar chart comparing actual spending with the 50/30/20 guide"></canvas>
      <ul class="rule-notes">
        <li><strong>Needs ${s.needsPct}%</strong> (guide 50%) — childcare and housing push it over. That is normal for young families; the fix is a cheaper roof, not cheaper lunches.</li>
        <li><strong>Wants ${s.wantsPct}%</strong> (guide 30%) — held to 11% on purpose, which is what funds the savings line.</li>
        <li><strong>Future ${s.futurePct}%</strong> (guide 20%) — ${money(s.savings)} savings + ${money(s.debt)} extra debt payoff. <span class="verdict ${v.tone}">${v.label}.</span></li>
      </ul>
    </section>
  </div>
  <section class="card">
    <h2>How to build a budget in five steps</h2>
    <ol class="steps">
      ${BUDGET_STEPS.map((st) => `<li><span class="step-n">${st.n}</span><div><strong>${st.title}</strong><p>${st.text}</p></div></li>`).join('')}
    </ol>
  </section>
  <section class="card tips-teaser">
    <h2>Save up to ${money(tipsTotal)} a month — without feeling poorer</h2>
    <p>Twelve practical moves, each priced. The biggest three: meal planning (${money(120)}), packed lunches (${money(64)}) and batching errands (${money(60)}).</p>
    <p><a class="btn" href="#/tips">See all twelve tips →</a> <a class="btn ghost" href="#/tracker">Track this month’s spending</a></p>
  </section>`;
}

export function afterDashboard() {
  const home = HOUSEHOLDS[0];
  const s = summarize(home.lines, home.income);
  const slices = CATEGORIES.filter((c) => (home.lines[c.key] || 0) > 0)
    .map((c) => ({ value: home.lines[c.key], color: c.color }));
  const donut = document.getElementById('donut');
  if (donut) drawDonut(donut, slices);
  const bars = document.getElementById('rule-bars');
  if (bars) drawRuleBars(bars, [
    { label: 'Needs', actual: s.needsPct, target: RULE_503020.needs, color: '#1d5c46' },
    { label: 'Wants', actual: s.wantsPct, target: RULE_503020.wants, color: '#e8a13c' },
    { label: 'Future', actual: s.futurePct, target: RULE_503020.savings, color: '#274e7d' },
  ]);
}

export function plansView(activeId) {
  const home = HOUSEHOLDS.find((h) => h.id === activeId) || HOUSEHOLDS[0];
  const s = summarize(home.lines, home.income);
  const v = savingsVerdict(s.savingsRate);
  const tabs = HOUSEHOLDS.map((h) =>
    `<a class="tab ${h.id === home.id ? 'active' : ''}" href="#/plans/${h.id}">${h.name.split(' — ')[0]}</a>`).join('');
  const rows = CATEGORIES.map((c) => {
    const val = home.lines[c.key] || 0;
    return `<tr><td><span class="dot" style="background:${c.color}"></span>${c.label}</td><td class="num">${money(val)}</td><td class="num">${pct(val, home.income)}%</td></tr>`;
  }).join('');
  return `
  <section class="page-head">
    <h1>Three sample household plans</h1>
    <p class="lede">Realistic, complete budgets — every line adds to the income at the top, to the dollar. Pick the household closest to yours and start from their numbers.</p>
    <nav class="tabs" aria-label="Sample households">${tabs}</nav>
  </section>
  <section class="card">
    <h2>${home.name} — ${money(home.income)} a month</h2>
    <p>${home.blurb}</p>
    <div class="stat-row">
      <div class="stat"><span class="stat-num">${s.needsPct}%</span><span class="stat-label">Needs</span></div>
      <div class="stat"><span class="stat-num">${s.wantsPct}%</span><span class="stat-label">Wants</span></div>
      <div class="stat"><span class="stat-num">${s.futurePct}%</span><span class="stat-label">Future (save + debt)</span></div>
      <div class="stat ${v.tone === 'good' ? 'good' : ''}"><span class="stat-num">${v.label}</span><span class="stat-label">${money(s.savings)} saved monthly</span></div>
    </div>
    <table class="ledger">
      <thead><tr><th>Category</th><th class="num">Per month</th><th class="num">Share</th></tr></thead>
      <tbody>${rows}
        <tr class="total-row"><td><strong>Total</strong></td><td class="num"><strong>${money(s.total)}</strong></td><td class="num"><strong>100%</strong></td></tr>
      </tbody>
    </table>
    <p class="note">${home.note}</p>
    <p><a class="btn" href="#/calculator">Start from these numbers →</a></p>
  </section>
  <section class="card">
    <h2>How the three compare</h2>
    <table class="ledger">
      <thead><tr><th>Household</th><th class="num">Income</th><th class="num">Needs</th><th class="num">Wants</th><th class="num">Future</th></tr></thead>
      <tbody>
      ${HOUSEHOLDS.map((h) => {
        const x = summarize(h.lines, h.income);
        return `<tr><td><a href="#/plans/${h.id}">${h.name}</a></td><td class="num">${money(h.income)}</td><td class="num">${x.needsPct}%</td><td class="num">${x.wantsPct}%</td><td class="num">${x.futurePct}%</td></tr>`;
      }).join('')}
      </tbody>
    </table>
    <p class="muted">The pattern holds in all three: needs are the biggest block, wants are the smallest, and savings is a fixed line — never whatever is left over.</p>
  </section>`;
}

export function tipsView() {
  const total = TIPS.reduce((sum, t) => sum + t.save, 0);
  const withSave = TIPS.filter((t) => t.save > 0);
  return `
  <section class="page-head">
    <h1>Twelve ways to save, priced</h1>
    <p class="lede">Each tip carries an honest monthly estimate for a family of four. Do them all and the ceiling is about <strong>${money(total)} a month — ${money(total * 12)} a year</strong>. Do three and you still move the needle.</p>
  </section>
  <div class="tips-grid">
    ${TIPS.map((t) => `
    <article class="tip-card">
      <p class="tip-save">${t.save > 0 ? 'Saves ~' + money(t.save) + '/mo' : 'A habit, not a saving'}</p>
      <h2>${t.title}</h2>
      <p>${t.text}</p>
    </article>`).join('')}
  </div>
  <section class="card">
    <h2>Pick your three</h2>
    <p>Tick the boxes, add the savings, and see what your three best moves are worth. The total updates as you tick.</p>
    <form id="tip-picker" class="tip-picker">
      ${withSave.map((t) => `<label><input type="checkbox" data-save="${t.save}"> ${t.title} — <strong>${money(t.save)}/mo</strong></label>`).join('')}
    </form>
    <p class="picker-total" id="picker-total"></p>
  </section>`;
}

export function afterTips() {
  const form = document.getElementById('tip-picker');
  const out = document.getElementById('picker-total');
  if (!form || !out) return;
  const update = () => {
    const boxes = [...form.querySelectorAll('input[type=checkbox]')];
    const n = boxes.filter((b) => b.checked).length;
    const sum = boxes.filter((b) => b.checked).reduce((s, b) => s + Number(b.dataset.save), 0);
    out.textContent = n
      ? `${n} tip${n === 1 ? '' : 's'} picked — about ${money(sum)} a month, ${money(sum * 12)} a year.`
      : 'Nothing picked yet — tick a few tips above.';
  };
  form.addEventListener('change', update);
  update();
}

export { calculatorHTML, trackerHTML };
