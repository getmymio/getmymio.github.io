import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { renderPage, pageNames } from '../scripts/pages.mjs';

test('all sixteen Lyv guides lead with a captioned tutorial and keep gameplay separate', async () => {
  const library = await renderPage('lyv/games');
  const ids = [...library.matchAll(/href="\.\.\/\.\.\/lyv\/games\/([a-z-]+)\/"/g)].map(match => match[1]);
  assert.deepEqual(ids, [
    'rift', 'boss', 'farm', 'aisle', 'climber', 'village', 'empty-saddle', 'tower', 'cork',
    'dungeon', 'estate', 'lastshop', 'seal', 'wagons', 'millwater', 'ferry-hungry',
  ]);
  const shelf = await renderPage('lyv');
  const shelfIds = [...shelf.matchAll(/href="\.\.\/lyv\/games\/([a-z-]+)\/"/g)].map(match => match[1]);
  assert.deepEqual(shelfIds, ids, 'The Lyv shelf and the games directory should follow the same order');
  assert.match(library, /<track kind="chapters"[^>]*src="\.\.\/\.\.\/assets\/games\/tutorials\/lyv-eight-games\.chapters\.vtt"/);
  assert.match(library, /<form id="game-chapters" hidden>/);
  assert.match(library, /<label for="chapter-choice">Chapter<\/label>\s*<select id="chapter-choice"/);
  const pages = [library, ...await Promise.all(ids.map(id => renderPage('lyv/games/' + id)))];
  for (const [i, html] of pages.entries()) {
    const id = i ? ids[i - 1] : 'lyv-eight-games';
    const [tutorial] = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/) ?? [];
    assert.ok(tutorial?.includes(`assets/games/tutorials/${id}.mp4`), id);
    assert.ok(tutorial.includes(`assets/games/tutorials/${id}.vtt`), id);
    assert.match(tutorial, /<track\b[^>]*kind="captions"[^>]*srclang="en"[^>]*\bdefault\b/);
    assert.match(tutorial, /<video\b[^>]*controls[^>]*playsinline[^>]*preload="none"/);
    assert.doesNotMatch(tutorial, /\bautoplay\b/);
    assert.doesNotMatch(html, /class="game-short"|\bundefined\b|\blyv-six-games\b/);
    if (!i) continue;
    assert.doesNotMatch(html, /kind="chapters"|id="game-chapters"/);
    const wide = ['seal', 'cork', 'aisle', 'wagons', 'boss', 'millwater', 'empty-saddle', 'ferry-hungry'].includes(id);
    assert.match(tutorial, wide ? /width="1920" height="1080"/ : /width="1080" height="1920"/);
    const paired = wide && id !== 'seal';
    assert.equal(html.includes('aria-label="Tutorial video layout"'), paired);
    assert.equal(html.includes(`assets/games/tutorials/${id}-mobile.mp4`), paired);
    assert.match(tutorial, /aria-label="How to play /);
    assert.ok(html.includes(`href="../../../lyv/games/${ids[i % ids.length]}/"`), id);
    assert.match(html, /id="game-video"/);
    assert.match(html, /Start live round.*?OBS sources.*?Copy 16:9 link.*?Copy 9:16 link.*?Show on OBS/s);
    assert.equal(html.includes('id="climber-race"'), id === 'climber');
    assert.doesNotMatch(html, /Host the preview build|This game is in development/);
  }
});

test('the new co-op guides teach both phases and Rage Climber explains shared survival', async () => {
  const climb = await renderPage('lyv/games/climber');
  assert.match(climb, /!climb (left|right)/);
  assert.match(climb, /!brace/);
  assert.match(climb, /!route/);
  assert.match(climb, /15 seconds/);
  assert.match(climb, /v0\.2\.0.*?!hop right.*?!vault left/s);
  assert.match(climb, /href="#climber-race"/);
  const race = climb.match(/<details id="climber-race">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(race?.includes('climber-race-mobile.webp'));
  assert.match(race, /climber-race\.mp4".*?<track kind="captions"[^>]*climber-race\.vtt" default/s);
  assert.match(race, /!push/);
  assert.doesNotMatch(climb, /Height decides the winner|First to ledge/);
  const tower = await renderPage('lyv/games/tower');
  for (const action of ['!power', '!cover 17', '!claw 17', '!radio']) assert.ok(tower.includes(action));
  const shop = await renderPage('lyv/games/lastshop');
  for (const action of ['!forge', '!ward', '!brew', '!rune', '!rush', '!shop']) assert.ok(shop.includes(action));
});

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

test('Encore keeps an accessible opening and working routes through every homepage chapter', async () => {
  const home = await renderPage('home');
  const scenes = [...home.matchAll(/<section\b[^>]*data-encore-scene[^>]*>[\s\S]*?<\/section>/g)].map(match => match[0]);
  const destinations = [
    './lyv/', './lyv/#first-show', './lyv/games/', './yap/#first-voice',
    './guides/#guide/revoice', './downloads/#use-both', './addons/studio/', './downloads/',
  ];
  assert.equal(scenes.length, destinations.length);
  destinations.forEach((url, n) => assert.ok(scenes[n].includes('href="' + url + '"'), url));
  assert.match(scenes[0], /<img src="\.\/assets\/encore.webp" alt="[^"]+"/);
  assert.doesNotMatch(home, /Watch scroll|assets\/duet\./);
  assert.match(home, /data-remix/);
  for (const name of ['home', ...pageNames]) {
    const page = await renderPage(name);
    for (const type of ['js', 'css'])
      assert.equal(page.includes('assets/encore.' + type), name === 'home', name);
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

test('only Lyv! and Yap! load the scroll artwork, alongside their own interactive previews', async () => {
  const scenes = {
    lyv: ['audience-print', 'camera-spot', 'data-view', ['poll', 'quiz', 'lake']],
    yap: ['headset-print', 'songbird-spot', 'data-scope', ['voice', 'filter', 'mix']],
  };
  for (const name of ['home', ...pageNames]) {
    const page = await renderPage(name);
    for (const type of ['js', 'css']) {
      assert.equal(page.includes('assets/product-scenery.' + type), name in scenes, name);
    }
    if (!(name in scenes)) continue;
    const [hero, chapter, toggle, modes] = scenes[name];
    for (const art of [hero, chapter]) {
      assert.match(page, new RegExp('<svg [^>]*' + art + '[^>]*aria-hidden="true"'), name);
    }
    assert.equal(page.match(/id="motion-control"/g)?.length, 1, name);
    for (const mode of modes) {
      assert.ok(page.includes(toggle + '="' + mode + '"'), name + ' ' + mode);
    }
  }
});

test('motion controls are in the footer, with Remix only on the Encore page', async () => {
  for (const name of ['home', ...pageNames]) {
    const html = await renderPage(name);
    const footer = html.match(/<footer>[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer?.includes('id="motion-control"'), name);
    assert.equal(footer.includes('data-remix'), name === 'home', name);
    assert.doesNotMatch(html.replace(footer, ''), /id="motion-control"|data-remix|press-controls/, name);
  }
});

test('every illustrated page has one motion control and only its own artwork', async () => {
  for (const name of ['home', ...pageNames]) {
    const html = await renderPage(name);
    assert.equal(html.match(/id="motion-control"/g)?.length, 1, name);
    assert.doesNotMatch(html, /<!-- print:/, name);
    const product = name === 'lyv' || name === 'yap';
    assert.equal(html.includes('assets/print-motion.js'), !product, name);
    assert.equal(html.includes('assets/extension-prints.css'), name.startsWith('addons/'), name);
    assert.equal(html.includes('assets/download-print.css'), name === 'downloads', name);
    if (product) continue;
    const prints = [...html.matchAll(/<svg\b[^>]*\bscroll-print\b[^>]*>/g)];
    assert.ok(prints.length, name);
    for (const [tag] of prints) assert.match(tag, /aria-hidden="true"/, name);
  }
});
