/* MzansiSpins — shared behaviour: mobile nav, sticky claim bar, spin-dial gauges */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- Payment Methods nav dropdown (mobile accordion) ----------
     Desktop reveals the panel on hover/focus via CSS alone. On mobile,
     the accordion nav needs a tap target that expands the panel without
     following the parent link straight to the hub page. */
  document.querySelectorAll('.nav-dropdown__caret').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const item = btn.closest('.nav-dropdown');
      if (!item) return;
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- Spin-dial rating gauges ----------
     Usage: <span class="dial" data-score="4.6" data-max="5"></span>
     Renders an SVG radial gauge + the numeric score. */
  document.querySelectorAll('.dial[data-score]').forEach((el) => {
    const score = parseFloat(el.dataset.score);
    const max = parseFloat(el.dataset.max || '5');
    const size = parseInt(el.dataset.size || '44', 10);
    const stroke = 4;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, score / max));
    const offset = c * (1 - pct);

    el.innerHTML = `
      <svg class="dial__svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle class="track" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}"></circle>
        <circle class="fill" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${stroke}"
          stroke-dasharray="${c}" stroke-dashoffset="${offset}"></circle>
      </svg>
      <span class="dial__score">${score.toFixed(1)} <span>/ ${max}</span></span>
    `;
  });

  /* ---------- Sticky claim bar (review pages) ----------
     Reveals once the primary hero CTA scrolls out of view. */
  const heroCta = document.querySelector('[data-hero-cta]');
  const stickyBar = document.querySelector('.sticky-cta');
  if (heroCta && stickyBar) {
    const io = new IntersectionObserver(
      ([entry]) => {
        stickyBar.classList.toggle('is-visible', !entry.isIntersecting);
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(heroCta);
  }
});
