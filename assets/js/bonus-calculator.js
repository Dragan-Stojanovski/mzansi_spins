/* MzansiSpins — Bonus Calculator widgets (vanilla JS, no dependencies)
   Figures used here are derived directly from the verified operator terms
   published elsewhere on this site (welcome-bonuses, deposit-match-bonuses,
   no-deposit-bonuses, free-spins and cashback-bonuses pages). Nothing here
   invents a rate or figure that isn't already stated/derivable on those pages. */
(function () {
  'use strict';

  function formatR(n) {
    n = Math.max(0, Math.round(n));
    return 'R' + n.toLocaleString('en-US');
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  /* Pantherbet's tiered wagering rate, reverse-engineered from the exact
     worked examples on /bonuses/deposit-match-bonuses/:
     R100 & R500 deposits -> 35x, R1,000 deposit -> 30x, R5,000 deposit (tier cap) -> 25x. */
  function pantherbetRate(deposit) {
    if (deposit >= 5000) return 25;
    if (deposit >= 1000) return 30;
    return 35;
  }

  function set(root, sel, text) {
    var el = root.querySelector(sel);
    if (el) el.textContent = text;
  }

  /* ---------- Welcome bonus / Deposit match shared engine ---------- */
  function initMatchCalc(root, opts) {
    var numInput = root.querySelector('.bc-deposit-num');
    var rangeInput = root.querySelector('.bc-deposit-range');
    if (!numInput || !rangeInput) return;

    function render(deposit) {
      var pbBelowMin = deposit < 30;
      var pbBonus = Math.min(deposit, 5000);
      var pbRate = pantherbetRate(Math.max(deposit, 30));
      var pbWagering = pbBonus * pbRate;
      var pbTotal = deposit + pbBonus;

      set(root, '.bc-pb-rate', pbBelowMin ? '—' : pbRate + 'x');
      set(root, '.bc-pb-bonus', pbBelowMin ? '—' : formatR(pbBonus));
      set(root, '.bc-pb-wagering', pbBelowMin ? '—' : formatR(pbWagering));
      set(root, '.bc-pb-total', pbBelowMin ? '—' : formatR(pbTotal));
      set(root, '.bc-pb-daily', pbBelowMin ? '—' : formatR(pbWagering / 7) + ' /day');

      var pbNote = root.querySelector('.bc-pb-note');
      if (pbNote) {
        pbNote.textContent = pbBelowMin
          ? 'Below Pantherbet’s R30 minimum deposit for this tier.'
          : (deposit >= 5000
            ? 'Deposit hits the R5,000 tier cap — Pantherbet’s best-case 25x rate applies.'
            : (deposit >= 1000
              ? 'Deposits of R1,000+ unlock Pantherbet’s improved 30x rate.'
              : 'Deposits under R1,000 are wagered at 35x — deposit R1,000+ to drop to 30x.'));
      }

      if (opts && opts.spins) {
        set(root, '.bc-pb-spins', pbBelowMin ? '—' : 'Up to 250 (tier 1 cap)');
      }

      var tbBelowMin = deposit < 10;
      var tbBonus = Math.min(deposit, 5000);
      var tbWagering = tbBonus * 40;
      var tbTotal = deposit + tbBonus;
      set(root, '.bc-tb-bonus', tbBelowMin ? '—' : formatR(tbBonus));
      set(root, '.bc-tb-wagering', tbBelowMin ? '—' : formatR(tbWagering));
      set(root, '.bc-tb-total', tbBelowMin ? '—' : formatR(tbTotal));
      set(root, '.bc-tb-daily', tbBelowMin ? '—' : formatR(tbWagering / 30) + ' /day');
    }

    function sync(val) {
      val = clamp(parseInt(val, 10) || 0, 0, 10000);
      numInput.value = val;
      rangeInput.value = Math.min(val, 5000);
      render(val);
    }

    numInput.addEventListener('input', function () { sync(numInput.value); });
    rangeInput.addEventListener('input', function () { sync(rangeInput.value); });
    sync(numInput.value || 500);
  }

  /* ---------- No-deposit bonus (Hollywoodbets) ---------- */
  function initNoDepositCalc(root) {
    var numInput = root.querySelector('.bc-win-num');
    var rangeInput = root.querySelector('.bc-win-range');
    if (!numInput || !rangeInput) return;

    function render(winnings) {
      var balance = 25 + winnings;
      var wagering = balance * 1; /* 100% wagering on the combined R25 credit + spin winnings */
      set(root, '.bc-nd-balance', formatR(balance));
      set(root, '.bc-nd-wagering', formatR(wagering));
    }

    function sync(val) {
      val = clamp(parseInt(val, 10) || 0, 0, 600);
      numInput.value = val;
      rangeInput.value = val;
      render(val);
    }

    numInput.addEventListener('input', function () { sync(numInput.value); });
    rangeInput.addEventListener('input', function () { sync(rangeInput.value); });
    sync(numInput.value || 70);
  }

  /* ---------- Free spins value estimator ---------- */
  function initFreeSpinsCalc(root) {
    var select = root.querySelector('.bc-offer-select');
    var depositWrap = root.querySelector('.bc-fs-deposit-wrap');
    var depositInput = root.querySelector('.bc-fs-deposit');
    var winInput = root.querySelector('.bc-fs-win');
    if (!select || !winInput) return;

    var tiers = {
      pb1: { spins: 'Up to 250', game: 'Gates of Olympus', needsDeposit: true },
      pb2: { spins: 'Up to 100', game: 'Aviator ("Avia Spins")', needsDeposit: true },
      pb3: { spins: 'Up to 100', game: 'Big Bass Bonanza', needsDeposit: true },
      hb: { spins: '50', game: 'Spina Zonke / Habanero', needsDeposit: false }
    };

    function render() {
      var tier = tiers[select.value];
      var winnings = clamp(parseFloat(winInput.value) || 0, 0, 2000);
      set(root, '.bc-fs-spins', tier.spins);
      set(root, '.bc-fs-game', tier.game);

      if (tier.needsDeposit) {
        if (depositWrap) depositWrap.style.display = '';
        var deposit = clamp(parseInt(depositInput ? depositInput.value : 0, 10) || 0, 0, 10000);
        var belowMin = deposit < 30;
        var rate = pantherbetRate(Math.max(deposit, 30));
        var wagering = winnings * rate;
        set(root, '.bc-fs-rate', belowMin ? '—' : rate + 'x');
        set(root, '.bc-fs-wagering', belowMin ? '—' : formatR(wagering));
        set(root, '.bc-fs-expiry', '7 days (this tier)');
        set(root, '.bc-fs-stakevalue', '—');
      } else {
        if (depositWrap) depositWrap.style.display = 'none';
        set(root, '.bc-fs-rate', '100% (of combined offer)');
        set(root, '.bc-fs-wagering', formatR(winnings * 1));
        set(root, '.bc-fs-expiry', '24 hours');
        set(root, '.bc-fs-stakevalue', formatR(30));
      }
    }

    select.addEventListener('change', render);
    winInput.addEventListener('input', render);
    if (depositInput) depositInput.addEventListener('input', render);
    render();
  }

  /* ---------- Cashback estimator (Pantherbet) ---------- */
  function initCashbackCalc(root) {
    var lossInput = root.querySelector('.bc-loss-num');
    var lossRange = root.querySelector('.bc-loss-range');
    var rateRange = root.querySelector('.bc-rate-range');
    if (!lossInput || !rateRange) return;

    function render() {
      var loss = clamp(parseInt(lossInput.value, 10) || 0, 0, 20000);
      var rate = clamp(parseInt(rateRange.value, 10) || 0, 0, 20);
      var cashback = loss * (rate / 100);
      set(root, '.bc-cb-amount', formatR(cashback));
      set(root, '.bc-cb-rate-label', rate + '%');
      if (lossRange) lossRange.value = loss;
    }

    lossInput.addEventListener('input', render);
    if (lossRange) {
      lossRange.addEventListener('input', function () {
        lossInput.value = lossRange.value;
        render();
      });
    }
    rateRange.addEventListener('input', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var welcome = document.querySelector('.bonus-calc[data-calc="welcome"]');
    if (welcome) initMatchCalc(welcome, { spins: true });

    var match = document.querySelector('.bonus-calc[data-calc="match"]');
    if (match) initMatchCalc(match, { spins: false });

    var noDeposit = document.querySelector('.bonus-calc[data-calc="no-deposit"]');
    if (noDeposit) initNoDepositCalc(noDeposit);

    var freeSpins = document.querySelector('.bonus-calc[data-calc="free-spins"]');
    if (freeSpins) initFreeSpinsCalc(freeSpins);

    var cashback = document.querySelector('.bonus-calc[data-calc="cashback"]');
    if (cashback) initCashbackCalc(cashback);
  });
})();
