(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pending = new Map();

  // A changed readout settles in place. Its controls and keyboard focus stay still.
  function settle(panel) {
    if (!panel?.animate || root.dataset.motion !== 'on' || reducedMotion.matches || document.hidden) return;
    if (document.body.classList.contains('modal-open') && !panel.closest('dialog')) return;

    const bounds = panel.getBoundingClientRect();
    if (!bounds.height || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

    pending.get(panel)?.cancel();
    const animation = panel.animate([{ opacity: 0.83 }, { opacity: 1 }], {
      duration: 150,
      easing: 'linear',
    });
    pending.set(panel, animation);
    const release = () => {
      if (pending.get(panel) === animation) pending.delete(panel);
    };
    animation.oncancel = release;
    animation.onfinish = release;
  }

  const labTitle = document.getElementById('stage-title');
  if (labTitle) {
    new MutationObserver(() => settle(labTitle.closest('.lab-readout'))).observe(labTitle, {
      childList: true,
    });
  }

  const guide = document.getElementById('dialog-body');
  if (guide) {
    new MutationObserver((changes) => {
      if (changes.some(({ target }) => target.id === 'guide-step-title')) {
        settle(guide.querySelector('.guide-description'));
      }
    }).observe(guide, { subtree: true, childList: true });
  }

  function syncMotion() {
    // The diagrams also read this attribute to suspend their playback indicators.
    root.toggleAttribute('data-page-asleep', document.hidden);
    pending.forEach((animation) => animation.cancel());
    pending.clear();
  }

  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  window.addEventListener('mymio-motion', syncMotion);
  window.addEventListener('mymio-guide-visibility', syncMotion);
  syncMotion();
})();
