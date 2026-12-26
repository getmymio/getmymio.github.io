import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { renderPage, pageNames } from '../scripts/pages.mjs';

test('every genre in the filter corresponds to a featured game', async () => {
  const page = await renderPage('lyv');
  const tags = [...page.matchAll(/data-genre="([^"]+)"/g)].map(match => match[1]);
  const choices = [...page.matchAll(/<option>([^<]+)<\/option>/g)].map(match => match[1]);
  assert.ok(choices.length > 0);
  assert.deepEqual(choices, [...new Set(tags)].sort());
});

test('each product can start its own demo and visitors can skip directly to setup', async () => {
  const workflows = await renderPage('workflows');
  for (const name of ['lyv', 'yap']) {
    const page = await renderPage(name);
    const target = page.match(/workflows\/\?story=(\w+)#lab/)?.[1];
    assert.ok(target && workflows.includes('data-story="' + target + '"'), name);
    for (const id of ['tools', 'questions', name === 'lyv' ? 'first-show' : 'first-voice']) {
      assert.ok(page.includes('href="#' + id + '"') && page.includes('id="' + id + '"'), id);
    }
  }
  const controller = await readFile(new URL('../site.js', import.meta.url), 'utf8');
  const art = await readFile(new URL('../assets/workflow-art.js', import.meta.url), 'utf8');
  for (const [,story] of workflows.matchAll(/data-story="(\w+)"/g)) {
    assert.ok(controller.includes(story + ': {') && art.includes('function ' + story + '('), story);
  }
});

test('the illustration has a static alternative and loads only on the cover', async () => {
  const home = await renderPage('home');
  assert.match(home, /<noscript><img src="\.\/assets\/duet.webp"/);
  assert.match(home, /data-remix/);
  assert.match(home, /assets\/duet.js/);
  for (const name of pageNames) {
    const page = await renderPage(name);
    assert.ok(!page.includes('assets/duet.js') && page.includes('assets/print.css'), name);
  }
});

test('shared links use the public URL and a bundled product preview', async () => {
  for (const name of ['home', ...pageNames]) {
    const html = await renderPage(name);
    const url = 'https://getmymio.github.io/' + (name === 'home' ? '' : name + '/');
    assert.ok(html.includes('property="og:url" content="' + url + '"'), name);
    const asset = html.match(/property="og:image" content="https:\/\/getmymio\.github\.io\/(assets\/share-\w+\.jpg)"/)?.[1];
    assert.ok(asset && (await readFile(new URL('../' + asset, import.meta.url))).length > 0, name);
    if (['home', 'lyv', 'yap'].includes(name)) assert.equal(asset, 'assets/share-' + name + '.jpg');
  }
});
