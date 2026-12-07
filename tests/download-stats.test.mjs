import assert from 'node:assert/strict';
import { test } from 'node:test';
import { snapshot } from '../scripts/download-stats.mjs';

const published = (tag_name, ...assets) => ({ tag_name, assets });
const asset = (name, download_count) => ({ name, download_count });
const response = (body, link) => Response.json(body, { headers: link ? { link } : {} });

test('counts only the setup packages across release pages and upserts the current UTC day', async () => {
  const previous = { products: { mymio: { history: [{ day: '2026-12-05', total: 2 }, { day: '2026-12-06', total: 3 }] } } };
  const next = 'https://api.github.com/repos/getmymio/mymio-app/releases?page=2';
  const read = async url => {
    if (url === next) return response([published('v0.2.1', asset('Mymio-0.2.1-source.zip', 2))]);
    if (url.includes('/Larynx/')) return response([
      published('v0.1.0', asset('Larynx-0.1.0-windows-x64.rar', 7),
        asset('Larynx-0.1.0-source.zip', 3), asset('SHA256SUMS.txt', 10)),
    ]);
    return response([
      published('v0.2.2', asset('Mymio-0.2.2-source.zip', 5)),
      { ...published('v0.3.0', asset('Mymio-0.3.0-source.zip', 20)), draft: true },
    ], `<${next}>; rel="next"`);
  };
  const { products } = await snapshot(previous, read, new Date('2026-12-06T12:00:00Z'));
  assert.equal(products.mymio.total, 7);
  assert.deepEqual(products.mymio.versions, [{ tag: 'v0.2.2', count: 5 }, { tag: 'v0.2.1', count: 2 }]);
  assert.deepEqual(products.mymio.history, [{ day: '2026-12-05', total: 2 }, { day: '2026-12-06', total: 7 }]);
  assert.equal(products.larynx.total, 7);
});

test('keeps the last known count when GitHub is unavailable', async () => {
  const old = { total: 2, versions: [], history: [] };
  const result = await snapshot({ products: { larynx: old } }, async () => new Response(null, { status: 503 }));
  assert.equal(result.products.larynx, old);
  assert.equal(result.products.mymio, null);
});
