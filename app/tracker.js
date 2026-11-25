// The expense tracker: add, list and total this month's spending.
// Entries live in localStorage on the visitor's own device, so the list
// survives a reload and nothing is ever sent anywhere. If storage is
// unavailable (private mode, blocked), it simply keeps the list in memory.

import { SEED_EXPENSES, CATEGORIES } from './data.js';
import { moneyExact, money } from './format.js';

const KEY = 'hearth-ledger-expenses-v1';

export function loadExpenses() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch { /* storage unavailable — fall through to seeds */ }
  return SEED_EXPENSES.map((e) => ({ ...e }));
}

export function saveExpenses(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* in-memory only */ }
}

export function trackerState() {
  return { expenses: loadExpenses(), filter: 'all' };
}

export function trackerTotal(list) {
  return list.reduce((s, e) => s + e.amount, 0);
}

export function trackerHTML(state) {
  const total = trackerTotal(state.expenses);
  const cats = CATEGORIES.filter((c) => c.key !== 'savings')
    .map((c) => `<option value="${c.key}">${c.label}</option>`).join('');
  return `<section class="card">
    <h2>November 2026 — spending so far</h2>
    <p class="muted">Ten entries are already in the book, totalling <strong>${moneyExact(total)}</strong>. Add your own below — the total, the category split and the budget check update at once.</p>
    <div class="tracker-total"><span class="stat-num" id="tracker-total-num">${moneyExact(total)}</span><span class="stat-label">spent in November</span></div>
    <form id="expense-form" class="expense-form">
      <label>Date <input type="date" id="ex-date" value="2026-11-26" required></label>
      <label>What was it? <input type="text" id="ex-item" placeholder="e.g. Weekly groceries" maxlength="80" required></label>
      <label>Category <select id="ex-cat">${cats}</select></label>
      <label>Amount ($) <input type="number" id="ex-amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit" class="btn">Add expense</button>
    </form>
    <p class="hint" id="tracker-check"></p>
  </section>
  <section class="card">
    <h2>All entries</h2>
    <label class="filter-line">Show
      <select id="ex-filter">
        <option value="all">All categories</option>
        ${CATEGORIES.filter((c) => c.key !== 'savings').map((c) => `<option value="${c.key}">${c.label}</option>`).join('')}
      </select>
    </label>
    <table class="ledger">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody id="ex-rows"></tbody>
    </table>
  </section>`;
}

function catLabel(key) {
  const c = CATEGORIES.find((x) => x.key === key);
  return c ? c.label : key;
}

export function renderTrackerRows(state) {
  const rows = document.getElementById('ex-rows');
  if (!rows) return;
  const list = state.filter === 'all'
    ? state.expenses
    : state.expenses.filter((e) => e.category === state.filter);
  rows.innerHTML = list.map((e, i) => {
    const idx = state.expenses.indexOf(e);
    return `<tr><td>${e.date}</td><td>${escapeHtml(e.item)}</td><td>${catLabel(e.category)}</td><td class="num">${moneyExact(e.amount)}</td><td><button class="link-btn" data-del="${idx}" type="button">Remove</button></td></tr>`;
  }).join('') || '<tr><td colspan="5" class="muted">Nothing in this category yet.</td></tr>';
  const total = trackerTotal(state.expenses);
  const totalNum = document.getElementById('tracker-total-num');
  if (totalNum) totalNum.textContent = moneyExact(total);
  const check = document.getElementById('tracker-check');
  if (check) {
    const groceries = state.expenses.filter((e) => e.category === 'groceries').reduce((s, e) => s + e.amount, 0);
    check.textContent = `Groceries so far: ${moneyExact(groceries)} of the Martins’ $850 monthly grocery line. Total spending ${moneyExact(total)} — on pace for about ${money(Math.round(total * 30 / 26))} by the 30th.`;
  }
}

export function bindTracker(state) {
  renderTrackerRows(state);
  const form = document.getElementById('expense-form');
  if (form) form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const item = document.getElementById('ex-item').value.trim();
    const amount = Number(document.getElementById('ex-amount').value);
    const date = document.getElementById('ex-date').value || '2026-11-26';
    const category = document.getElementById('ex-cat').value;
    if (!item || !(amount > 0)) return;
    state.expenses.unshift({ date, item, category, amount });
    saveExpenses(state.expenses);
    form.reset();
    document.getElementById('ex-date').value = '2026-11-26';
    renderTrackerRows(state);
  });
  const filter = document.getElementById('ex-filter');
  if (filter) filter.addEventListener('change', () => { state.filter = filter.value; renderTrackerRows(state); });
  const rows = document.getElementById('ex-rows');
  if (rows) rows.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-del]');
    if (!btn) return;
    state.expenses.splice(Number(btn.dataset.del), 1);
    saveExpenses(state.expenses);
    renderTrackerRows(state);
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
