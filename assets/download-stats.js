(() => {
  const panel = document.querySelector('#download-stats');
  if (!panel) return;
  const source = new URL('download-stats.json', document.currentScript.src);
  const totals = panel.querySelector('[data-download-totals]');
  const status = panel.querySelector('[data-download-status]');
  const history = panel.querySelector('[data-download-history]');
  const number = new Intl.NumberFormat();
  const date = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' });
  let loaded = false;

  function node(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  function show(products) {
    const dates = new Map();
    for (const [key, name] of [['mymio', 'Mymio releases'], ['larynx', 'Larynx']]) {
      const product = products[key];
      const card = node('article', '');
      card.append(node('h3', name));
      if (!product) card.append(node('p', 'Count temporarily unavailable.'));
      else {
        card.append(node('p', number.format(product.total) + ' downloads'));
        const updated = node('p', 'Updated ' + date.format(new Date(product.updated)) + ' UTC');
        updated.className = 'install-note';
        card.append(updated);
        if (product.versions.length) {
          const versions = node('details', '');
          versions.append(node('summary', 'By version'));
          const list = node('ul', '');
          for (const release of product.versions) {
            list.append(node('li', release.tag + ' · ' + number.format(release.count)));
          }
          versions.append(list);
          card.append(versions);
        }
        for (const row of product.history) {
          if (!dates.has(row.day)) dates.set(row.day, {});
          dates.get(row.day)[key] = row.total;
        }
      }
      totals.append(card);
    }
    const body = history.querySelector('tbody');
    for (const day of [...dates.keys()].sort().reverse().slice(0, 14)) {
      const row = dates.get(day);
      const tr = node('tr', '');
      tr.append(node('td', day), ...['mymio', 'larynx'].map(key => (
        node('td', row[key] === undefined ? '—' : number.format(row[key]))
      )));
      body.append(tr);
    }
    history.hidden = !dates.size;
    status.textContent = '';
  }

  async function load() {
    if (!panel.open || loaded) return;
    loaded = true;
    status.textContent = 'Loading download counts…';
    try {
      const response = await fetch(source, { cache: 'no-cache', signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Download counts unavailable.');
      show((await response.json()).products);
    } catch {
      status.textContent = 'Download counts are temporarily unavailable. Try again later.';
      loaded = false;
      totals.replaceChildren();
      history.querySelector('tbody').replaceChildren();
      history.hidden = true;
    }
  }

  panel.addEventListener('toggle', load);
  if (location.hash === '#download-stats') panel.open = true;
  void load();
})();
