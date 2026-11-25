// Router for Hearth & Ledger (hash routes, no build step):
//   #/                  dashboard — the Martins family budget, charts, steps
//   #/calculator        budget calculator with sliders and a savings goal
//   #/plans[/<id>]      three complete sample household plans
//   #/tips              twelve priced savings tips with a picker
//   #/tracker           expense tracker (localStorage, on-device only)
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboardView, afterDashboard, plansView, tipsView, afterTips } from './views.js';
import { calculatorHTML, calculatorState, bindCalculator } from './calculator.js';
import { trackerHTML, trackerState, bindTracker } from './tracker.js';

const app = document.getElementById('app');
const calcState = calculatorState();
const trackState = trackerState();

function setActiveNav(route) {
  for (const a of document.querySelectorAll('[data-nav]')) {
    a.classList.toggle('active', a.dataset.nav === route);
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const planMatch = hash.match(/^#\/plans\/([^/?]+)/);
  let route = 'dashboard';
  if (hash.startsWith('#/calculator')) route = 'calculator';
  else if (hash.startsWith('#/plans')) route = 'plans';
  else if (hash.startsWith('#/tips')) route = 'tips';
  else if (hash.startsWith('#/tracker')) route = 'tracker';
  setActiveNav(route);

  if (route === 'calculator') {
    document.title = 'Budget Calculator | Hearth & Ledger';
    app.innerHTML = `<section class="page-head"><h1>Budget calculator</h1><p class="lede">Your income, your lines, your verdict. Move a slider and watch the savings rate, the leftover and the months to your emergency fund move with it.</p></section>` + calculatorHTML(calcState);
    bindCalculator(calcState);
  } else if (route === 'plans') {
    document.title = 'Sample Household Plans | Hearth & Ledger';
    app.innerHTML = plansView(planMatch ? decodeURIComponent(planMatch[1]) : 'martins');
  } else if (route === 'tips') {
    document.title = 'Savings Tips | Hearth & Ledger';
    app.innerHTML = tipsView();
    afterTips();
  } else if (route === 'tracker') {
    document.title = 'Expense Tracker | Hearth & Ledger';
    app.innerHTML = `<section class="page-head"><h1>Expense tracker</h1><p class="lede">Every dollar out, in one book. Entries are stored on this device only — nothing leaves your browser.</p></section>` + trackerHTML(trackState);
    bindTracker(trackState);
  } else {
    document.title = 'Hearth & Ledger — A Household Budget That Adds Up';
    app.innerHTML = dashboardView();
    afterDashboard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
