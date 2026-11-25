// Money formatting and budget arithmetic for Hearth & Ledger.
// All totals are computed from the same numbers the page shows, so a
// figure on screen can never disagree with the chart beside it.

export function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function moneyExact(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

// Group totals (needs / wants / debt / savings) for a set of lines.
// Debt is folded into savings for the 50/30/20 comparison: paying debt
// down is building net worth, same as saving.
export function summarize(lines, income) {
  const needs = ['housing', 'groceries', 'transport', 'utilities', 'childcare', 'insurance']
    .reduce((s, k) => s + (lines[k] || 0), 0);
  const wants = ['fun', 'personal', 'misc'].reduce((s, k) => s + (lines[k] || 0), 0);
  const debt = lines.debt || 0;
  const savings = lines.savings || 0;
  const spent = needs + wants + debt;
  const total = spent + savings;
  return {
    needs,
    wants,
    debt,
    savings,
    spent,
    total,
    remaining: income - total,
    savingsRate: pct(savings + debt, income),
    needsPct: pct(needs, income),
    wantsPct: pct(wants, income),
    futurePct: pct(savings + debt, income),
  };
}

// A plain-language verdict for a savings rate, used on the dashboard and
// the calculator so both pages judge by the same bar.
export function savingsVerdict(rate) {
  if (rate >= 20) return { label: 'On track', tone: 'good', text: '20% or more to savings and debt payoff is the gold standard — keep it automatic.' };
  if (rate >= 10) return { label: 'Getting there', tone: 'ok', text: '10–19% is a solid start. The next $50 a month usually hides in subscriptions or takeaways.' };
  if (rate > 0) return { label: 'Thin cushion', tone: 'warn', text: 'Under 10% leaves little room for a broken boiler. Even $25 more a month moves the needle.' };
  return { label: 'No savings yet', tone: 'warn', text: 'Nothing is reaching savings. Start with any amount — $25 on payday beats $0 with a plan.' };
}
