import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { project, publicFiles } from '../scripts/public-files.mjs';

const output = path.join(project, '_site');
const read = (filename) => readFile(path.join(output, filename), 'utf8');
const html = await read('index.html');
const references = (markup) =>
  Array.from(markup.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/g), (match) => match[2]);

async function assertPublicFile(filename) {
  const info = await stat(path.join(output, filename)).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    assert.fail(`Missing published file: ${filename}`);
  });
  assert.ok(info.isFile() && info.size > 0, `Expected a nonempty public file: ${filename}`);
}

function localResource(base, owner, reference) {
  if (!reference || reference.startsWith('#')) return null;
  const url = new URL(reference, new URL(owner, base));
  if (url.origin !== base.origin) return null;
  assert.ok(url.pathname.startsWith(base.pathname), `${owner}: ${reference} escapes ${base.pathname}`);
  return decodeURIComponent(url.pathname.slice(base.pathname.length));
}

test('the Pages build includes public resources and excludes local production files', async () => {
  const published = await readdir(output);
  assert.deepEqual(published.sort(), ['.nojekyll', ...publicFiles].sort());
  for (const local of ['.github', 'node_modules', 'production', 'scripts', 'tests']) {
    assert.ok(!published.includes(local), `Local folder was published: ${local}`);
  }

  for (const pathname of ['/', '/project/']) {
    const base = new URL(pathname, 'https://example.test');
    for (const reference of references(html)) {
      const filename = localResource(base, 'index.html', reference);
      if (!filename) continue;
      await assertPublicFile(filename);
      if (!filename.endsWith('.css')) continue;
      const css = await read(filename);
      for (const [, asset] of css.matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/g)) {
        const stylesheetAsset = localResource(base, filename, asset);
        if (stylesheetAsset) await assertPublicFile(stylesheetAsset);
      }
    }
  }
  for (const filename of ['assets/audio/dry.mp3', 'assets/audio/fx.mp3']) {
    await assertPublicFile(filename);
  }
});

function downloadCard(product) {
  const id = `download-${product}`;
  const card = html.match(new RegExp(`<article\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</article>`))?.[1];
  assert.ok(card, `Missing ${product} download card`);
  const summary = card.match(/<p class="install-platform">([^<]+)<\/p>/)?.[1];
  assert.ok(summary, `Missing ${product} platform summary`);
  const version = summary.match(/\bv\d+\.\d+\.\d+\b/)?.[0];
  assert.ok(version, `Missing ${product} release version`);
  const actions = card.match(/<div class="actions install-links">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(actions, `Missing ${product} download actions`);
  const [download] = references(actions);
  return { card, summary, version, download };
}

test('each download matches the advertised version and includes its installer instructions', () => {
  const mymio = downloadCard('mymio');
  assert.equal(
    mymio.download,
    `https://github.com/getmymio/mymio-app/archive/refs/tags/${mymio.version}.zip`,
  );
  assert.match(mymio.summary, /\bmacOS\b/);
  assert.match(mymio.card, /<code>setup\.bat<\/code>/);
  assert.match(mymio.card, /<code>setup\.command<\/code>/);
  assert.match(mymio.card, /Intel Mac, choose the workspace-only setup/);

  const larynx = downloadCard('larynx');
  const archive = `Larynx-${larynx.version.slice(1)}-windows-x64.rar`;
  assert.equal(
    larynx.download,
    `https://github.com/getmymio/Larynx/releases/download/${larynx.version}/${archive}`,
  );
  assert.ok(larynx.card.includes(`<strong>${archive}</strong>`));
  assert.ok(larynx.card.includes('%PROGRAMDATA%\\obs-studio\\plugins'));
});

test('navigation and install guide links resolve in the released Facecast page', async () => {
  const context = { window: {} };
  for (const file of ['assets/mymio-guides.js', 'assets/larynx-guides.js']) {
    runInNewContext(await read(file), context, { filename: file });
  }
  const guides = [...context.window.mymioGuides, ...context.window.larynxGuides];
  const guideIds = new Set(guides.map((guide) => guide.id));
  assert.equal(guides.length, guideIds.size, 'Guide IDs must be unique');
  for (const guide of guides) {
    assert.equal(guide.steps.length, 3, `The guide player needs three steps: ${guide.id}`);
  }

  const pageIds = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]));
  for (const reference of references(html).filter((link) => link.startsWith('#'))) {
    const available = reference.startsWith('#guide/')
      ? guideIds.has(reference.slice('#guide/'.length))
      : pageIds.has(reference.slice(1));
    assert.ok(available, `Unresolved page link: ${reference}`);
  }
  assert.ok(pageIds.has('facecast-demo'), 'The Facecast demo needs a mount element');
  assert.ok(references(html).includes('./assets/facecast-demo.js'));
  assert.ok(references(html).includes('./assets/facecast-demo.css'));
});
