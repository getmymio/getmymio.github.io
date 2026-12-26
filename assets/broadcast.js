(() => {
  const tv = document.querySelector('svg[data-broadcast]');
  const next = document.querySelector('[data-next-scene]');
  if (!tv || !next) return;

  const captions = [
    'Lyv! · Ari types !fish in chat to cast a line.',
    'Lyv! · A bass jumps out of the lake. Ari caught it!',
    'Yap! · A voice alert reads “Ari tipped five dollars.”',
  ];
  let visible = !('IntersectionObserver' in window);
  let timer;
  function schedule() {
    clearTimeout(timer);
    const playing = visible && !document.hidden && document.documentElement.dataset.motion === 'on';
    tv.toggleAttribute('data-playing', playing);
    if (playing) timer = setTimeout(advance, 4300);
  }

  function advance() {
    const index = (Number(tv.dataset.index) + 1) % captions.length;
    tv.dataset.index = index;
    tv.setAttribute('aria-label', captions[index]);
    schedule();
  }

  tv.setAttribute('aria-label', captions[0]);
  next.hidden = false;
  next.addEventListener('click', advance);
  window.addEventListener('mymio-motion', schedule);
  document.addEventListener('visibilitychange', schedule);
  if (!visible) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .1;
      schedule();
    }, { threshold: .1 }).observe(tv);
  }
  schedule();
})();
