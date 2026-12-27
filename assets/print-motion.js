// The illustrations are complete without JS. Travel only moves details within the prints.
(() => {
  const prints = document.querySelectorAll('.scroll-print');
  if (!prints.length) return;
  const root = document.documentElement;
  const active = new Set();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const running = () => root.dataset.motion === 'on' && !reduce.matches && !document.hidden;
  function paint() {
    frame = 0;
    if (!running()) return;
    const h = innerHeight;
    const progress = scrollY / Math.max(1, root.scrollHeight - h);
    const updates = [];
    for (const el of active) {
      const box = el.getBoundingClientRect();
      // The guide illustration sits in a sticky column and follows the whole index.
      const t = el.hasAttribute('data-page-travel') ? progress : (h - box.top) / (h + box.height);
      updates.push([el, Math.min(1, Math.max(0, t)).toFixed(4)]);
    }
    for (const [el, value] of updates) {
      if (el.style.getPropertyValue('--travel') !== value) el.style.setProperty('--travel', value);
    }
  }
  function request() {
    if (active.size && !frame && running()) frame = requestAnimationFrame(paint);
  }
  function sync() {
    if (running()) request();
    else for (const el of prints) el.style.removeProperty('--travel');
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const {target, isIntersecting} = entry;
      if (isIntersecting) active.add(target);
      else active.delete(target);
      target.classList.toggle('in-print', isIntersecting);
    }
    request();
  }, {rootMargin: '80px 0px'});
  for (const el of prints) observer.observe(el);
  const layout = new ResizeObserver(request);
  layout.observe(document.getElementById('main'));
  window.addEventListener('scroll', request, {passive: true});
  window.addEventListener('resize', request);
  window.addEventListener('mymio-motion', sync);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
})();
