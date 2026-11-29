(() => {
  'use strict';

  const section = document.querySelector('.first-broadcast');
  const graphic = document.getElementById('broadcast-art');
  if (!section || typeof window.renderFirstBroadcast !== 'function') return;

  const list = section.querySelector('.broadcast-chapters');
  const chapters = [...list.children];
  const markers = chapters.map((chapter) => chapter.querySelector('.chapter-count'));
  const buttons = [...section.querySelectorAll('[data-chapter]')];
  const figure = section.querySelector('.broadcast-desk');
  const number = document.getElementById('desk-number');
  const location = document.getElementById('desk-location');
  const summary = document.getElementById('desk-summary');
  const roomForPin = matchMedia('(min-width: 900px) and (min-height: 620px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = -1;
  let visible = false;
  let frame = 0;
  let jumpFrame = 0;

  function select(stage) {
    if (stage === current) return;
    current = stage;
    chapters.forEach((chapter, i) => {
      chapter.toggleAttribute('data-current', i === stage);
      chapter.toggleAttribute('data-passed', i < stage);
    });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === stage)));
    number.textContent = stage + 1 + ' / ' + chapters.length;
    location.textContent = chapters[stage].dataset.location;
    summary.textContent = chapters[stage].dataset.summary;
    window.renderFirstBroadcast(graphic, stage);
  }

  // Use the pinned preview's reading height as the point that advances the story.
  // Normal scrolling is always native and keeps working in either direction.
  function readingHeight() {
    return Math.min(window.innerHeight * 0.43, 46 + figure.offsetHeight * 0.4);
  }

  function updateFromScroll() {
    frame = 0;
    if (
      !visible ||
      document.hidden ||
      !section.hasAttribute('data-story-scroll') ||
      document.body.classList.contains('modal-open')
    )
      return;
    const line = readingHeight();
    const centers = markers.map((marker) => {
      const box = marker.getBoundingClientRect();
      return box.top + box.height / 2;
    });
    const span = centers.at(-1) - centers[0];
    if (span <= 0) return;
    const progress = Math.min(1, Math.max(0, (line - centers[0]) / span));
    list.style.setProperty('--path-length', span.toFixed(1) + 'px');
    list.style.setProperty('--drawn', progress.toFixed(4));
    const closest = centers.reduce(
      (best, y, i) => (Math.abs(y - line) < Math.abs(centers[best] - line) ? i : best),
      0,
    );
    if (jumpFrame) return;
    select(closest);
  }

  function schedule() {
    if (visible && !frame && section.hasAttribute('data-story-scroll'))
      frame = requestAnimationFrame(updateFromScroll);
  }

  buttons.forEach((button, stage) =>
    button.addEventListener('click', () => {
      select(stage);
      if (!section.hasAttribute('data-story-scroll')) return;
      const box = markers[stage].getBoundingClientRect();
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const start = window.scrollY;
      const target = Math.min(bottom, Math.max(0, start + box.top + box.height / 2 - readingHeight()));
      const started = performance.now();
      interrupt();
      // Only explicit chapter jumps animate the viewport. Using a cancellable
      // frame here leaves wheel, touch and keyboard scrolling under browser control.
      function advance(time) {
        const progress = Math.max(0, Math.min(1, (time - started) / 235));
        const eased = progress * progress * (3 - 2 * progress);
        window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' });
        jumpFrame = progress < 1 ? requestAnimationFrame(advance) : 0;
        if (!jumpFrame) schedule();
      }
      jumpFrame = requestAnimationFrame(advance);
    }),
  );

  function chooseLayout() {
    interrupt();
    const scrolly =
      roomForPin.matches && !reduced.matches && document.documentElement.dataset.motion === 'on';
    section.toggleAttribute('data-story-scroll', scrolly);
    summary.setAttribute('aria-live', scrolly ? 'off' : 'polite');
    schedule();
  }

  section.setAttribute('data-story-ready', '');
  select(0);
  chooseLayout();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else interrupt();
  });
  observer.observe(section);
  new ResizeObserver(schedule).observe(list);
  // An intentional scroll interrupts a chapter jump immediately.
  function interrupt() {
    if (!jumpFrame) return;
    cancelAnimationFrame(jumpFrame);
    jumpFrame = 0;
    schedule();
  }
  window.addEventListener('pointerdown', interrupt, { passive: true });
  window.addEventListener('wheel', interrupt, { passive: true });
  window.addEventListener('touchstart', interrupt, { passive: true });
  window.addEventListener('keydown', (event) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key))
      interrupt();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  roomForPin.addEventListener('change', chooseLayout);
  reduced.addEventListener('change', chooseLayout);
  window.addEventListener('mymio-motion', chooseLayout);
  window.addEventListener('mymio-guide-visibility', schedule);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) interrupt();
    else schedule();
  });
})();
