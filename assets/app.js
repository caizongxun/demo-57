/* ==========================================================================
   WHITLOCK & CO. CPAs — Interactive Logic
   Theme persistence, Practice Scope Explorer, Quarterly Tax & Reserve Estimator,
   Statutory Filing Calendar & Document Checklist, Partner Consultation Desk.
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_THEME = 'wc_theme';

  var SERVICES = {
    tax: {
      code: 'PRACTICE 01 · TAX',
      title: 'Business Tax Strategy & S-Corp Election',
      fee: '$3,200 – $6,800 / yr',
      cadence: 'Quarterly planning + federal & multi-state returns',
      summary: 'Proactive entity structuring, reasonable-compensation analysis for S-Corp owners, and year-round safe-harbor estimated payment scheduling.',
      deliverables: [
        'Federal 1120-S / 1065 / 1120 & state filings',
        'Quarterly safe-harbor tax projections',
        'S-Corp reasonable salary benchmarking',
        'Owner K-1 & pass-through QBI optimization'
      ]
    },
    bookkeeping: {
      code: 'PRACTICE 02 · CLOSE',
      title: 'Monthly Bookkeeping, Close & Payroll',
      fee: '$950 – $2,400 / mo',
      cadence: '10-business-day monthly close',
      summary: 'Accrual-basis ledger management, bank and merchant reconciliations, automated multi-state payroll compliance, and clean GAAP-ready statements.',
      deliverables: [
        'Monthly P&L, Balance Sheet & Cash Flow',
        'Bank, credit card & Stripe reconciliations',
        'Multi-state payroll & 1099-NEC filings',
        'Dedicated senior staff accountant'
      ]
    },
    cfo: {
      code: 'PRACTICE 03 · CFO',
      title: 'Fractional CFO & 13-Week Cash Forecasting',
      fee: '$2,800 – $5,500 / mo',
      cadence: 'Bi-weekly executive cash & board review',
      summary: 'Rolling 13-week cash runway modeling, unit-economics margin analysis, lender covenants, and investor-grade board reporting packets.',
      deliverables: [
        'Rolling 13-week cash-flow & runway model',
        'Gross margin & cohort pricing diagnostics',
        'Board deck & bank covenant reporting',
        'Annual operating budget & hiring plan'
      ]
    },
    audit: {
      code: 'PRACTICE 04 · ASSURANCE',
      title: 'R&D Tax Credits & Audit Readiness',
      fee: '$4,500 – $9,200 / engagement',
      cadence: 'Project-based or annual assurance cycle',
      summary: 'Contemporaneous Section 41 R&D credit documentation, technical memo substantiation, and pre-audit workpaper tie-outs for Series A/B companies.',
      deliverables: [
        'Section 41 R&D study & Form 6765 support',
        'ASC 606 revenue recognition tie-outs',
        'Audit-ready trial balance & schedules',
        'Direct liaison with external auditors'
      ]
    }
  };

  var DEADLINES = {
    sole: [
      { date: 'Jan 15', title: 'Q4 Prior-Year Estimated Tax Due (Form 1040-ES)', tag: 'Estimated' },
      { date: 'Jan 31', title: '1099-NEC & W-2 Recipient Filing Deadline', tag: 'Compliance' },
      { date: 'Apr 15', title: 'Federal Form 1040 + Schedule C & Q1 Estimated Tax', tag: 'Primary Filing' },
      { date: 'Jun 15', title: 'Q2 Federal & State Estimated Tax Installment', tag: 'Estimated' },
      { date: 'Sep 15', title: 'Q3 Federal & State Estimated Tax Installment', tag: 'Estimated' }
    ],
    scorp: [
      { date: 'Jan 31', title: 'W-2 Officer Payroll & 1099-NEC Distribution', tag: 'Payroll' },
      { date: 'Mar 15', title: 'Form 1120-S / 1065 Return & Partner K-1 Issuance', tag: 'Primary Filing' },
      { date: 'Apr 15', title: 'Owner Personal Return & Q1 Estimated Payment', tag: 'Owner Tax' },
      { date: 'Sep 15', title: 'Extended 1120-S / 1065 Return & Q3 Estimate', tag: 'Extension' },
      { date: 'Dec 15', title: 'Year-End Officer Salary & Retirement Plan Cutoff', tag: 'Planning' }
    ],
    ccorp: [
      { date: 'Jan 31', title: 'Annual W-2 / 1099-NEC & Payroll Reconciliations', tag: 'Payroll' },
      { date: 'Apr 15', title: 'Form 1120 Corporate Return & Q1 Corporate Estimate', tag: 'Primary Filing' },
      { date: 'Jun 15', title: 'Q2 Corporate Estimated Tax Installment', tag: 'Estimated' },
      { date: 'Sep 15', title: 'Q3 Corporate Estimated Tax Installment', tag: 'Estimated' },
      { date: 'Oct 15', title: 'Extended Form 1120 Final Filing Deadline', tag: 'Extension' }
    ]
  };

  var sharedState = {
    serviceKey: 'tax',
    estimateSummary: 'S-Corporation · $250,000 net profit · Est. $16,625 / quarter (Illustrative Estimate)',
    readinessText: '2 of 6 Documents Ready'
  };

  function fmtUSD(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-theme-choice') === theme;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function initThemes() {
    var saved = 'folio';
    try {
      var s = localStorage.getItem(STORAGE_THEME);
      if (s === 'folio' || s === 'ledger' || s === 'slate') saved = s;
    } catch (e) {}
    applyTheme(saved);
    var btns = document.querySelectorAll('[data-theme-choice]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyTheme(this.getAttribute('data-theme-choice'));
      });
    }
  }

  function initDrawer() {
    var openBtn = document.getElementById('menuToggleBtn');
    var closeBtn = document.getElementById('drawerCloseBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!openBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && closeBtn) closeBtn.focus();
    }

    openBtn.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer) setOpen(false); });
    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () { setOpen(false); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  function syncConsultContext() {
    var ctxEl = document.getElementById('consultAttachedContext');
    var svcSel = document.getElementById('consultService');
    if (svcSel && SERVICES[sharedState.serviceKey]) {
      svcSel.value = sharedState.serviceKey;
    }
    if (ctxEl) {
      ctxEl.textContent = 'Attached Brief: ' + sharedState.estimateSummary + ' | Checklist: ' + sharedState.readinessText;
    }
  }

  function initPracticeExplorer() {
    var tabs = document.querySelectorAll('[data-service-tab]');
    var codeEl = document.getElementById('scopeCode');
    var titleEl = document.getElementById('scopeTitle');
    var feeEl = document.getElementById('scopeFee');
    var cadEl = document.getElementById('scopeCadence');
    var sumEl = document.getElementById('scopeSummary');
    var listEl = document.getElementById('scopeDeliverables');
    var loadBtn = document.getElementById('scopeLoadBtn');
    if (!tabs.length) return;

    function render(key) {
      var svc = SERVICES[key] || SERVICES.tax;
      sharedState.serviceKey = key;
      codeEl.textContent = svc.code;
      titleEl.textContent = svc.title;
      feeEl.textContent = svc.fee;
      cadEl.textContent = svc.cadence;
      sumEl.textContent = svc.summary;
      listEl.innerHTML = svc.deliverables.map(function (d) { return '<li>' + d + '</li>'; }).join('');
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle('is-active', tabs[i].getAttribute('data-service-tab') === key);
      }
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        render(this.getAttribute('data-service-tab'));
      });
    }
    if (loadBtn) {
      loadBtn.addEventListener('click', function () {
        syncConsultContext();
        var sec = document.getElementById('consultation');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
    }
    render('tax');
  }

  function initTaxEstimator() {
    var entitySel = document.getElementById('estEntity');
    var profitRange = document.getElementById('estProfitRange');
    var profitDisplay = document.getElementById('estProfitDisplay');
    var stateSel = document.getElementById('estState');
    var retireSel = document.getElementById('estRetire');
    var presetBtns = document.querySelectorAll('[data-profit-preset]');
    var annualEl = document.getElementById('outAnnualTax');
    var quarterEl = document.getElementById('outQuarterlyTax');
    var monthlyEl = document.getElementById('outMonthlyReserve');
    var effEl = document.getElementById('outEffectiveRate');
    var retainEl = document.getElementById('outRetainedCash');
    var attachBtn = document.getElementById('attachEstimateBtn');
    if (!entitySel || !profitRange) return;

    function compute() {
      var entity = entitySel.value;
      var profit = Number(profitRange.value) || 250000;
      var stateRate = Number(stateSel.value) || 0;
      var retireRate = Number(retireSel.value) || 0;

      profitDisplay.textContent = fmtUSD(profit);

      var retirementContrib = Math.min(69000, profit * retireRate);
      var taxable = Math.max(0, profit - retirementContrib);

      // Simplified illustrative federal + payroll/SE model (explicitly labeled estimate only)
      var fedRate = 0.22;
      if (entity === 'ccorp') {
        fedRate = 0.21;
      } else if (taxable > 600000) {
        fedRate = 0.30;
      } else if (taxable > 300000) {
        fedRate = 0.26;
      } else if (taxable > 150000) {
        fedRate = 0.22;
      } else {
        fedRate = 0.17;
      }

      var payrollOrSe = 0;
      if (entity === 'sole') {
        payrollOrSe = Math.min(taxable, 168600) * 0.141 + Math.max(0, taxable - 168600) * 0.029;
      } else if (entity === 'scorp') {
        var reasonableSalary = Math.min(168600, Math.max(55000, profit * 0.42));
        payrollOrSe = reasonableSalary * 0.153;
      }

      var fedTax = taxable * fedRate;
      var stateTax = taxable * stateRate;
      var totalTax = fedTax + stateTax + payrollOrSe;
      var quarterly = totalTax / 4;
      var monthlyReserve = totalTax / 12;
      var effRate = profit > 0 ? (totalTax / profit) * 100 : 0;
      var retained = Math.max(0, profit - totalTax - retirementContrib);

      annualEl.textContent = fmtUSD(totalTax);
      quarterEl.textContent = fmtUSD(quarterly);
      monthlyEl.textContent = fmtUSD(monthlyReserve);
      effEl.textContent = effRate.toFixed(1) + '%';
      retainEl.textContent = fmtUSD(retained);

      var entityNames = { sole: 'Sole Prop / LLC', scorp: 'S-Corporation', ccorp: 'C-Corporation' };
      sharedState.estimateSummary = entityNames[entity] + ' · ' + fmtUSD(profit) +
        ' net profit · Est. ' + fmtUSD(quarterly) + ' / qtr (' + effRate.toFixed(1) + '% eff., Illustrative Estimate)';

      for (var i = 0; i < presetBtns.length; i++) {
        presetBtns[i].classList.toggle('is-active', Number(presetBtns[i].getAttribute('data-profit-preset')) === profit);
      }
    }

    entitySel.addEventListener('change', compute);
    profitRange.addEventListener('input', compute);
    stateSel.addEventListener('change', compute);
    retireSel.addEventListener('change', compute);

    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function () {
        profitRange.value = this.getAttribute('data-profit-preset');
        compute();
      });
    }

    if (attachBtn) {
      attachBtn.addEventListener('click', function () {
        syncConsultContext();
        var sec = document.getElementById('consultation');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
    }
    compute();
  }

  function initFilingPlanner() {
    var entityBtns = document.querySelectorAll('[data-deadline-entity]');
    var listEl = document.getElementById('deadlineList');
    var docChecks = document.querySelectorAll('.doc-check');
    var badgeEl = document.getElementById('docReadinessBadge');
    if (!listEl) return;

    function renderDeadlines(key) {
      var items = DEADLINES[key] || DEADLINES.scorp;
      listEl.innerHTML = items.map(function (d) {
        return '<li class="deadline-item"><div><span class="deadline-date">' + d.date +
          '</span><div style="font-weight:600;margin-top:2px;">' + d.title + '</div></div>' +
          '<span class="badge">' + d.tag + '</span></li>';
      }).join('');
      for (var i = 0; i < entityBtns.length; i++) {
        entityBtns[i].classList.toggle('is-active', entityBtns[i].getAttribute('data-deadline-entity') === key);
      }
    }

    function updateReadiness() {
      var count = 0;
      for (var i = 0; i < docChecks.length; i++) {
        if (docChecks[i].checked) count++;
      }
      sharedState.readinessText = count + ' of ' + docChecks.length + ' Documents Ready';
      if (badgeEl) badgeEl.textContent = sharedState.readinessText;
      syncConsultContext();
    }

    for (var i = 0; i < entityBtns.length; i++) {
      entityBtns[i].addEventListener('click', function () {
        renderDeadlines(this.getAttribute('data-deadline-entity'));
      });
    }
    for (var j = 0; j < docChecks.length; j++) {
      docChecks[j].addEventListener('change', updateReadiness);
    }

    renderDeadlines('scorp');
    updateReadiness();
  }

  function initConsultationDesk() {
    var form = document.getElementById('consultForm');
    if (!form) return;

    var svcSel = document.getElementById('consultService');
    var formatSel = document.getElementById('consultFormat');
    var slotSel = document.getElementById('consultSlot');
    var nameIn = document.getElementById('consultName');
    var companyIn = document.getElementById('consultCompany');
    var emailIn = document.getElementById('consultEmail');
    var errName = document.getElementById('errConsultName');
    var errEmail = document.getElementById('errConsultEmail');
    var ticketBox = document.getElementById('consultTicketBox');
    var ticketCode = document.getElementById('consultTicketCode');
    var ticketBody = document.getElementById('consultTicketBody');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errName.textContent = '';
      errEmail.textContent = '';
      var ok = true;
      var nm = nameIn.value.trim();
      var em = emailIn.value.trim();
      if (nm.length < 2) {
        errName.textContent = 'Please enter your full name (at least 2 characters).';
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        errEmail.textContent = 'Please provide a valid work email address.';
        ok = false;
      }
      if (!ok) {
        ticketBox.classList.remove('is-visible');
        return;
      }

      var svc = SERVICES[svcSel.value] || SERVICES.tax;
      var co = companyIn.value.trim() || 'Independent Entity';
      var idNum = 1000 + ((nm.length * 293 + em.length * 167 + co.length * 83) % 8900);
      ticketCode.textContent = 'Partner Review Scheduled · WC-' + idNum;
      ticketBody.textContent = nm + ' (' + co + ', ' + em + ') requested a ' + formatSel.value +
        ' consultation for ' + svc.title + ' during ' + slotSel.value + '. ' +
        sharedState.estimateSummary + '. Document status: ' + sharedState.readinessText + '.';
      ticketBox.classList.add('is-visible');
    });

    syncConsultContext();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemes();
    initDrawer();
    initPracticeExplorer();
    initTaxEstimator();
    initFilingPlanner();
    initConsultationDesk();
  });
})();
