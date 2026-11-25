[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lolipo8988-bot/budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lolipo8988-bot/budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Hearth & Ledger — a household budget site

A complete, working household budget site in plain static files. No build
step, no network requests, no account: open `app/index.html` from any
static server and it works on desktop and phone.

## What it does

- **Dashboard** (`#/`) — the Martins, a family of four on $6,800/month:
  income/spending/savings summary, a donut chart of where the money goes,
  actual vs 50/30/20-rule bars, and a five-step guide to building a budget.
- **Budget Calculator** (`#/calculator`) — set take-home pay, then drag a
  slider or type an amount for each of 11 categories. Totals, leftover,
  savings rate and months to a $10,000 emergency fund update live.
- **Sample Plans** (`#/plans`) — three complete household budgets that add
  up to the dollar: a family of four ($6,800), a young couple ($4,200) and
  a single parent ($3,900), with a comparison table.
- **Savings Tips** (`#/tips`) — twelve practical tips, each priced in
  dollars per month (up to ~$560/month combined), plus a picker that totals
  the tips you choose.
- **Expense Tracker** (`#/tracker`) — add, filter and remove expenses;
  stored in localStorage on the visitor's own device, never sent anywhere.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

## Hand it in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Structure

- `app/index.html` — shell, navigation, footer
- `app/main.js` — hash router
- `app/views.js` — dashboard, plans and tips pages
- `app/calculator.js` — budget calculator logic
- `app/tracker.js` — expense tracker (localStorage)
- `app/data.js` — sample households, tips, seed expenses
- `app/format.js` — money formatting and budget arithmetic
- `app/charts.js` — canvas donut + 50/30/20 bars (no library)
- `app/style.css` — all styling (system fonts only)

## License

MIT — see `LICENSE`.
