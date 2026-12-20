(() => {
  const controls = document.querySelector('.switch-view');
  if (!controls) return;
  const scenes = document.querySelectorAll('[data-screen]');
  const buttons = controls.querySelectorAll('[data-view]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const scene of scenes) scene.hidden = scene.dataset.screen !== button.dataset.view;
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    });
  }
  controls.hidden = false;

  const shelf = document.querySelector('.browse-games');
  const cards = [...document.querySelectorAll('.games-list article')];
  if (!shelf || !cards.length) return;
  const select = shelf.querySelector('select');
  const size = matchMedia('(max-width: 760px)');
  let page = 0;
  function display(delta = 0) {
    const matches = cards.filter(card => !select.value || card.dataset.genre === select.value);
    const limit = size.matches ? 1 : 3;
    const pages = Math.ceil(matches.length / limit);
    page = (page + delta + pages) % pages;
    const start = page * limit;
    const visible = matches.slice(start, start + limit);
    for (const card of cards) card.hidden = !visible.includes(card);
    const range = visible.length > 1 ? `${start + 1}–${start + visible.length}` : start + 1;
    shelf.querySelector('[role="status"]').textContent = `${range} of ${matches.length}`;
    for (const button of shelf.querySelectorAll('button')) button.disabled = pages < 2;
  }
  function reset() {
    page = 0;
    display();
  }
  for (const button of shelf.querySelectorAll('button')) {
    button.addEventListener('click', () => display(Number(button.dataset.dir)));
  }
  select.addEventListener('change', reset);
  size.addEventListener('change', reset);
  shelf.hidden = false;
  reset();
})();
