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

  // Keep the document in normal flow. Only intentional vertical wheel gestures
  // travel along this curve. Keyboard, touch, anchor links and history stay native.
  const landmarks = [
    '#apps', '[data-encore-scene]', '#games', '#demos', '.journey', '#tools', '#questions',
    '#lab', '.first-broadcast:not([data-story-scroll])', '[data-story-scroll] .chapter-count',
    '.addon-list', '#install-addons', '.addon-doc-body section[id]', '.fc-bench', '.facecast-notes',
    '#download-lyv', '#download-yap', '#use-both', '#download-mymio', '#download-larynx',
    '.game-walkthrough', '.game-directory .games-list', '#how-to-play', '.game-invite', '#host-game',
    '#guide-grid .guide-entry:nth-child(6n+1)',
  ].join(', ');
  function measureStops(end) {
    const height = window.innerHeight;
    const positions = [];
    const desk = document.querySelector('[data-story-scroll] .broadcast-desk');
    for (const el of document.querySelectorAll(landmarks)) {
      const box = el.getBoundingClientRect();
      if (!box.height) continue;
      // Center the feature, or frame its heading when it is taller than the viewport.
      let inset = Math.max(height * .055, (height - box.height) / 2);
      if (el.matches('[data-encore-scene]')) inset = Math.max(0, (height - box.height) / 2);
      if (desk && el.matches('.chapter-count')) {
        // Same reading line as the pinned rehearsal preview.
        inset = Math.min(height * .43, 46 + desk.offsetHeight * .4) - box.height / 2;
      }
      positions.push(Math.round(window.scrollY + box.top - inset));
    }
    const spacing = Math.min(height * .24, 230);
    const edge = spacing / 2;
    const stops = [0];
    for (const y of positions.sort((a, b) => a - b)) {
      if (y - stops.at(-1) >= (stops.length === 1 ? edge : spacing) && end - y >= edge) stops.push(y);
    }
    stops.push(end);
    return stops;
  }

  // Poppy blends a linear advance with smoothstep. Use distance instead of a
  // timer, so momentum slows near a landmark and never starts a tour on its own.
  const pace = t => .22 * t + .78 * t * t * (3 - 2 * t);
  function mapPosition(stops, y, inverse = false) {
    const i = stops.findIndex(stop => stop >= y);
    if (i <= 0 || stops[i] === y) return y;
    const start = stops[i - 1], span = stops[i] - start;
    const t = (y - start) / span;
    if (!inverse) return start + span * pace(t);
    // Pick up at the exact visible pixel after a native scroll or layout change.
    let low = 0, high = 1;
    for (let n = 0; n < 18; n++) {
      const mid = (low + high) / 2;
      if (pace(mid) < t) low = mid;
      else high = mid;
    }
    return start + span * (low + high) / 2;
  }

  let travel = null;
  function cancelTravel() {
    if (travel) cancelAnimationFrame(travel.frame);
    travel = null;
  }
  function advance(now) {
    const run = travel;
    if (Math.abs(window.scrollY - run.visible) > 1.5) return cancelTravel();
    const dt = Math.min(50, Math.max(0, now - run.time));
    run.time = now;
    if (now >= run.resume) {
      const remaining = run.goal - run.position;
      const direction = Math.sign(remaining);
      const distance = Math.abs(remaining);
      const height = window.innerHeight;
      // Limit the speed of a normal turn. A deliberate fast fling can pass several stops.
      const speed = height / 1150 + Math.max(0, distance - height * .8) / 170;
      const step = Math.min(distance * -Math.expm1(-dt / 94), speed * dt);
      // Keep fractional input between frames until the gesture has ended.
      const settled = distance < .5 && now - run.inputTime > 80;
      let next = settled ? run.goal : run.position + direction * step;
      const hit = run.stops.find(y => (y - run.position) * direction > 0 && (next - y) * direction >= 0);
      if (hit !== undefined && distance < height * .55) {
        next = hit;
        run.resume = now + 110;
      }
      run.position = next;
      run.visible = mapPosition(run.stops, next);
      window.scrollTo({ top: run.visible, behavior: 'instant' });
      if (next === run.goal) return cancelTravel();
    }
    run.frame = requestAnimationFrame(advance);
  }

  function localScroll(event) {
    for (const node of event.composedPath()) {
      if (node === document.body || node === root) break;
      if (!node.matches) continue;
      if (node.matches('dialog, input, textarea, select, [contenteditable]')) return true;
      if (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY))
        return true;
    }
    return false;
  }

  function scrollPage(event) {
    if (event.defaultPrevented || !event.cancelable || !event.deltaY ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) || event.ctrlKey || event.metaKey ||
        event.altKey || event.shiftKey || root.dataset.motion !== 'on' || reducedMotion.matches ||
        document.hidden || document.body.classList.contains('modal-open') || localScroll(event))
      return cancelTravel();

    const height = window.innerHeight, end = root.scrollHeight - height;
    const direction = Math.sign(event.deltaY);
    const y = window.scrollY;
    if ((direction < 0 && y <= 0) || (direction > 0 && y >= end)) return cancelTravel();
    if (travel && (travel.end !== end || Math.abs(y - travel.visible) > 1.5)) cancelTravel();
    event.preventDefault();

    if (!travel) {
      const stops = measureStops(end);
      const position = mapPosition(stops, y, true);
      travel = { stops, end, visible: y, position, target: position, direction,
        time: performance.now(), resume: 0, frame: requestAnimationFrame(advance) };
    }
    const run = travel;
    if (direction !== run.direction) {
      run.direction = direction;
      run.target = run.position;
      run.resume = 0;
    }
    run.inputTime = performance.now();
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? height : 1;
    run.target = Math.max(0, Math.min(end, run.target + event.deltaY * unit * .8));
    // Land a little early or late on a chapter, but never pull back on a reader
    // who is already moving away. Keep unrounded input for small trackpad deltas.
    const near = run.stops.find(stop =>
      (stop - run.position) * direction > 0 && Math.abs(stop - run.target) <= Math.min(60, height * .065));
    run.goal = near ?? run.target;
  }

  for (const event of ['pointerdown', 'touchstart', 'keydown', 'resize', 'blur', 'pagehide', 'hashchange'])
    window.addEventListener(event, cancelTravel, { passive: true });

  function syncMotion() {
    cancelTravel();
    if (root.dataset.motion === 'on' && !reducedMotion.matches && !document.hidden &&
        !document.body.classList.contains('modal-open'))
      window.addEventListener('wheel', scrollPage, { passive: false });
    else window.removeEventListener('wheel', scrollPage);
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
