// The budget calculator: income plus one slider-and-number pair per
// category. Every change recomputes the totals, the remaining balance,
// the savings rate and the months to reach the emergency-fund goal, live.

import { CATEGORIES } from './data.js';
import { money, pct, summarize, savingsVerdict } from './format.js';

export const DEFAULT_GOAL = 10000;

export function calculatorState() {
  return {
    income: 6800,
    lines: { housing: 1700, groceries: 850, transport: 620, utilities: 310, childcare: 720, insurance: 380, debt: 250, fun: 420, personal: 210, misc: 140, savings: 1200 },
    goal: DEFAULT_GOAL,
  };
}

export function calculatorHTML(state) {
  const rows = CATEGORIES.map((c) => {
    const v = state.lines[c.key] || 0;
    return `<div class="calc-row">
      <label for="in-${c.key}">${c.label}</label>
      <input type="range" id="rg-${c.key}" data-cat="${c.key}" min="0" max="3000" step="10" value="${v}" aria-label="${c.label} slider">
      <span class="calc-val" id="val-${c.key}">${money(v)}</span>
      <input type="number" id="in-${c.key}" data-cat="${c.key}" min="0" max="20000" step="10" value="${v}" aria-label="${c.label} amount in dollars">
    </div>`;
  }).join('');
  return `<section class="card">
    <h2>Your monthly income</h2>
    <div class="income-line">
      <label for="income">Take-home pay per month</label>
      <span class="dollar">$</span>
      <input type="number" id="income" min="0" max="100000" step="50" value="${state.income}">
      <span class="hint">After tax — what actually lands in the account.</span>
    </div>
  </section>
  <section class="card">
    <h2>Where it goes</h2>
    <p class="muted">Drag a slider or type an amount. Set a category to $0 when it does not apply to your household — the totals follow instantly.</p>
    ${rows}
  </section>
  <section class="card result-card" aria-live="polite">
    <h2>Your result</h2>
    <div class="result-grid" id="calc-result"></div>
    <div class="goal-line">
      <label for="goal">Emergency-fund goal</label>
      <span class="dollar">$</span>
      <input type="number" id="goal" min="0" max="1000000" step="500" value="${state.goal}">
      <p class="hint" id="goal-text"></p>
    </div>
    <p id="calc-verdict" class="verdict"></p>
  </section>`;
}

export function renderCalcResult(state) {
  const s = summarize(state.lines, state.income);
  const v = savingsVerdict(s.savingsRate);
  const el = document.getElementById('calc-result');
  if (!el) return;
  const over = s.remaining < 0;
  el.innerHTML = `
    <div class="stat"><span class="stat-num">${money(state.income)}</span><span class="stat-label">Income</span></div>
    <div class="stat"><span class="stat-num">${money(s.spent)}</span><span class="stat-label">Spending</span></div>
    <div class="stat"><span class="stat-num">${money(s.savings)}</span><span class="stat-label">To savings</span></div>
    <div class="stat ${over ? 'bad' : 'good'}"><span class="stat-num">${over ? '−' : ''}${money(Math.abs(s.remaining))}</span><span class="stat-label">${over ? 'Over budget' : 'Left over'}</span></div>
    <div class="stat"><span class="stat-num">${s.savingsRate}%</span><span class="stat-label">Savings rate</span></div>
    <div class="stat"><span class="stat-num">${s.needsPct}% / ${s.wantsPct}% / ${s.futurePct}%</span><span class="stat-label">Needs / Wants / Future</span></div>`;
  const months = s.savings > 0 ? Math.ceil(state.goal / s.savings) : null;
  const goalText = document.getElementById('goal-text');
  if (goalText) {
    goalText.textContent = months
      ? `At ${money(s.savings)} a month you reach ${money(state.goal)} in ${months} month${months === 1 ? '' : 's'} — about ${(months / 12).toFixed(1)} years.`
      : 'Add a monthly savings amount above and the months to your goal will show here.';
  }
  const verdict = document.getElementById('calc-verdict');
  if (verdict) {
    verdict.className = 'verdict ' + v.tone;
    verdict.textContent = `${v.label}: ${v.text}${over ? ' Right now spending is above income — trim the wants first; they are the only lines with no due date.' : ''}`;
  }
  for (const c of CATEGORIES) {
    const val = document.getElementById('val-' + c.key);
    if (val) val.textContent = money(state.lines[c.key] || 0);
  }
}

export function bindCalculator(state) {
  const sync = (key, value) => {
    state.lines[key] = value;
    const rg = document.getElementById('rg-' + key);
    const inp = document.getElementById('in-' + key);
    if (rg) rg.value = value;
    if (inp) inp.value = value;
    renderCalcResult(state);
  };
  for (const c of CATEGORIES) {
    const rg = document.getElementById('rg-' + c.key);
    const inp = document.getElementById('in-' + c.key);
    if (rg) rg.addEventListener('input', () => sync(c.key, Number(rg.value)));
    if (inp) inp.addEventListener('input', () => sync(c.key, Math.max(0, Number(inp.value) || 0)));
  }
  const income = document.getElementById('income');
  if (income) income.addEventListener('input', () => { state.income = Math.max(0, Number(income.value) || 0); renderCalcResult(state); });
  const goal = document.getElementById('goal');
  if (goal) goal.addEventListener('input', () => { state.goal = Math.max(0, Number(goal.value) || 0); renderCalcResult(state); });
  renderCalcResult(state);
}
