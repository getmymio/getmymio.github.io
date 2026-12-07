import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const products = {
  mymio: { repo: 'mymio-app', asset: /^Mymio-[\w.-]+-source\.zip$/i },
  larynx: { repo: 'Larynx', asset: /^Larynx-[\w.-]+-windows-x64\.(rar|zip)$/i },
};
const publicSnapshot = 'https://getmymio.github.io/assets/download-stats.json';

async function request(url, headers = {}) {
  return fetch(url, { headers, signal: AbortSignal.timeout(12_000) });
}

async function releases(repo, read) {
  const base = `https://api.github.com/repos/getmymio/${repo}/releases`;
  let next = `${base}?per_page=100`;
  const all = [];
  const seen = new Set();
  while (next) {
    if (next.split('?')[0] !== base || seen.has(next)) throw new Error('Unexpected release pagination.');
    seen.add(next);
    const response = await read(next, { Accept: 'application/vnd.github+json' });
    if (!response.ok) throw new Error(`GitHub returned ${response.status} for ${repo}.`);
    const page = await response.json();
    if (!Array.isArray(page)) throw new Error('Unexpected release data.');
    all.push(...page);
    next = response.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
  }
  return all;
}

export async function snapshot(previous = {}, read = request, now = new Date()) {
  const updated = now.toISOString();
  const day = updated.slice(0, 10);
  const results = await Promise.all(Object.entries(products).map(async ([key, { repo, asset }]) => {
    const old = previous.products?.[key];
    try {
      const versions = (await releases(repo, read)).filter(release => !release.draft).flatMap(release => {
        const files = (release.assets || []).filter(file => asset.test(file.name)
          && Number.isSafeInteger(file.download_count) && file.download_count >= 0);
        return files.length ? [{ tag: release.tag_name, count: files.reduce((sum, file) => sum + file.download_count, 0) }] : [];
      });
      const total = versions.reduce((sum, row) => sum + row.count, 0);
      const history = [...(old?.history || []).filter(row => row.day < day), { day, total }].slice(-90);
      return [key, { total, versions, updated, history }];
    } catch (error) {
      console.warn(error.message);
      return [key, old ?? null];
    }
  }));
  return { products: Object.fromEntries(results) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let previous;
  try {
    const response = await request(publicSnapshot);
    if (response.ok) previous = await response.json();
  } catch (error) {
    console.warn('Previous download snapshot unavailable:', error.message);
  }
  const data = await snapshot(previous);
  await writeFile(new URL('../_site/assets/download-stats.json', import.meta.url), JSON.stringify(data) + '\n');
}
