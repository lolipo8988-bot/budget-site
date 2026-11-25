// Sample households, savings tips and seed expenses for Hearth & Ledger.
// Every plan's lines add up exactly to its stated monthly income; the site
// computes all totals from these numbers, so nothing can drift out of sync.

export const CATEGORIES = [
  { key: 'housing', label: 'Housing', group: 'needs', color: '#1d5c46' },
  { key: 'groceries', label: 'Groceries & food', group: 'needs', color: '#2e7d5b' },
  { key: 'transport', label: 'Transport', group: 'needs', color: '#4a9e7a' },
  { key: 'utilities', label: 'Utilities & bills', group: 'needs', color: '#6fb894' },
  { key: 'childcare', label: 'Childcare', group: 'needs', color: '#8a6d3b' },
  { key: 'insurance', label: 'Insurance & health', group: 'needs', color: '#a8845c' },
  { key: 'debt', label: 'Debt payments', group: 'debt', color: '#b3543f' },
  { key: 'fun', label: 'Fun & eating out', group: 'wants', color: '#e8a13c' },
  { key: 'personal', label: 'Clothing & personal', group: 'wants', color: '#d97b2f' },
  { key: 'misc', label: 'Household & misc', group: 'wants', color: '#c9a86a' },
  { key: 'savings', label: 'Savings', group: 'savings', color: '#274e7d' },
];

export const GROUP_LABELS = {
  needs: 'Needs — the must-pays',
  wants: 'Wants — the nice-to-haves',
  debt: 'Debt payments',
  savings: 'Savings & future',
};

// The 50/30/20 rule: 50% needs, 30% wants, 20% savings (debt counts toward
// savings here, as extra payments on what you owe).
export const RULE_503020 = { needs: 50, wants: 30, savings: 20 };

export const HOUSEHOLDS = [
  {
    id: 'martins',
    name: 'The Martins — family of four',
    blurb: 'Two working parents, two children (7 and 10), a three-bedroom home. Their biggest lever is housing at 25% of income — high, but they chose the school district on purpose.',
    income: 6800,
    lines: { housing: 1700, groceries: 850, transport: 620, utilities: 310, childcare: 720, insurance: 380, debt: 250, fun: 420, personal: 210, misc: 140, savings: 1200 },
    note: 'Needs run 67% here, well over the 50% guide — childcare and housing do that. They hold wants to 11% and still save 18% + 4% debt payoff, which is the trade that makes the plan work.',
  },
  {
    id: 'reyes',
    name: 'The Reyes — young couple, no kids',
    blurb: 'Both 28, renting a one-bedroom, one car between them, paying down a student loan. No childcare bill is the reason their savings rate is the highest of the three.',
    income: 4200,
    lines: { housing: 1250, groceries: 520, transport: 380, utilities: 190, childcare: 0, insurance: 240, debt: 180, fun: 300, personal: 140, misc: 100, savings: 900 },
    note: 'Needs 61%, wants 13%, savings + debt 26%. Their rule of thumb: every pay rise is split — half to the loan, half to fun — so lifestyle never eats the whole raise.',
  },
  {
    id: 'okafor',
    name: 'The Okafors — single parent, one child',
    blurb: 'One income, one 5-year-old, a two-bedroom flat near the bus line. The tightest plan here, and the one that leans hardest on the tips page.',
    income: 3900,
    lines: { housing: 1100, groceries: 480, transport: 340, utilities: 210, childcare: 450, insurance: 200, debt: 150, fun: 180, personal: 110, misc: 80, savings: 600 },
    note: 'Needs 71% — there is no slack to cut, only to protect. The $600 savings (15%) is automatic: it leaves the account on payday, before anything else can claim it.',
  },
];

export const TIPS = [
  { title: 'Plan meals before you shop', save: 120, text: 'Five dinners planned on Sunday, one list, one shop. Impulse buys are where grocery budgets leak — a list closes the leak.' },
  { title: 'Audit subscriptions once a quarter', save: 38, text: 'List every recurring charge, cancel what nobody opened in 30 days, and share the one streaming service the whole house actually watches.' },
  { title: 'Cook the bulk, freeze the rest', save: 45, text: 'Double the pot on Sunday: lentil soup, chilli, roast chicken. Three frozen portions replace three takeaway nights.' },
  { title: 'Switch to store brands for staples', save: 40, text: 'Rice, oats, tinned tomatoes, cleaning spray — the label changes, the contents rarely do. Keep the brand only where you can taste the difference.' },
  { title: 'Drive less, batch the errands', save: 60, text: 'One errand run a week instead of five, and the school run shared with a neighbour. Fuel and wear fall together.' },
  { title: 'Cut the energy vampires', save: 35, text: 'LED bulbs, a 2° lower thermostat in winter, and plugs switched off at the wall. Boring, measurable, and it repeats every month.' },
  { title: 'The 48-hour rule for wants', save: 52, text: 'Anything over $30 waits two days. Half of it is forgotten by then — that half was never a need, only a mood.' },
  { title: 'Pack lunches four days a week', save: 64, text: 'A $12 bought lunch versus about $3.50 from home, four days a week, is roughly $136 a month. Even two days a week saves $64.' },
  { title: 'Buy second-hand first', save: 30, text: 'Kids outgrow clothes before they wear them out. Resale groups and charity shops cover most of it at a third of the price.' },
  { title: 'Renegotiate one bill a year', save: 28, text: 'Phone, internet, insurance: call, quote a rival, ask for the retention deal. One afternoon a year, a lower bill every month after.' },
  { title: 'Pay yourself first, automatically', save: 0, text: 'Not a saving in itself — a habit that makes every other saving stick. The transfer leaves on payday; willpower is never asked.' },
  { title: 'One no-spend weekend a month', save: 48, text: 'Cook from the cupboard, walk to the park, borrow the film. A family of four typically finds $40–$60 hiding in an ordinary weekend.' },
];

export const SEED_EXPENSES = [
  { date: '2026-11-03', item: 'Weekly groceries — supermarket', category: 'groceries', amount: 212.40 },
  { date: '2026-11-05', item: 'Electricity bill', category: 'utilities', amount: 96.10 },
  { date: '2026-11-07', item: 'Fuel — family car', category: 'transport', amount: 58.00 },
  { date: '2026-11-09', item: 'School lunch money', category: 'childcare', amount: 40.00 },
  { date: '2026-11-11', item: 'Cinema night — family of four', category: 'fun', amount: 46.50 },
  { date: '2026-11-14', item: 'Weekly groceries — market', category: 'groceries', amount: 178.25 },
  { date: '2026-11-17', item: 'Kids’ winter coats (second-hand)', category: 'personal', amount: 62.00 },
  { date: '2026-11-20', item: 'Internet & phone', category: 'utilities', amount: 89.00 },
  { date: '2026-11-22', item: 'Takeaway Friday', category: 'fun', amount: 34.80 },
  { date: '2026-11-24', item: 'Bus passes — month', category: 'transport', amount: 74.00 },
];

export const BUDGET_STEPS = [
  { n: 1, title: 'Add up take-home pay', text: 'Use what actually lands in the account after tax — not the salary on paper. Two incomes? Add both, then budget as one household.' },
  { n: 2, title: 'List the must-pays first', text: 'Housing, food, transport, bills, childcare, insurance. These are your needs; if they pass 60% of income, housing or childcare is the lever, not coffee.' },
  { n: 3, title: 'Give savings a line of its own', text: 'Treat savings like a bill with a due date. Start with $100 a month if that is what fits — a line that exists beats a target that does not.' },
  { n: 4, title: 'Cap the wants, don’t ban them', text: 'Fun money with a number on it gets spent guilt-free. Fun money with no number eats the savings line by the 20th.' },
  { n: 5, title: 'Check in for 10 minutes a week', text: 'Sunday evening, one look at the tracker: what went out, what is left, one fix for next week. Budgets fail quietly, in weeks nobody looked.' },
];
