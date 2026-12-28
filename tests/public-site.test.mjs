import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { runInNewContext, Script } from 'node:vm';
import { project, publicFiles } from '../scripts/public-files.mjs';
import { pageNames } from '../scripts/pages.mjs';

const output = path.join(project, '_site');
const read = (filename) => readFile(path.join(output, filename), 'utf8');
const documents = new Map(await Promise.all(
  ['index.html', ...pageNames.map((name) => name + '/index.html')].map(async (file) => [file, await read(file)]),
));
const downloadPage = documents.get('downloads/index.html');
const references = (markup) =>
  Array.from(markup.matchAll(/\b(?:href|src|poster)\s*=\s*(["'])(.*?)\1/g), (match) => match[2]);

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
  const filename = decodeURIComponent(url.pathname.slice(base.pathname.length));
  return !filename || filename.endsWith('/') ? filename + 'index.html' : filename;
}

test('every classic script shipped in a page parses before deployment', async () => {
  const base = new URL('https://example.test/');
  const scripts = new Set();
  for (const [owner, html] of documents) {
    for (const [tag, src] of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)) {
      if (tag.includes('type="module"')) continue;
      const filename = localResource(base, owner, src);
      if (filename) scripts.add(filename);
    }
  }
  assert.ok(scripts.has('assets/encore.js'));
  for (const filename of scripts) new Script(await read(filename), { filename });
});

test('the Pages build includes public resources and excludes local production files', async () => {
  const published = await readdir(output);
  const pageDirectories = new Set(pageNames.map((name) => name.split('/')[0]));
  assert.deepEqual(published.sort(), ['.nojekyll', ...publicFiles, ...pageDirectories].sort());
  for (const local of ['.github', 'node_modules', 'production', 'scripts', 'tests']) {
    assert.ok(!published.includes(local), `Local folder was published: ${local}`);
  }

  for (const pathname of ['/', '/project/']) {
    const base = new URL(pathname, 'https://example.test');
    for (const [owner, html] of documents) {
      for (const reference of references(html)) {
        const filename = localResource(base, owner, reference);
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
  }
  for (const filename of ['assets/audio/dry.mp3', 'assets/audio/fx.mp3']) {
    await assertPublicFile(filename);
  }
});

test('Lyv game guides have a matching clip, playable orders and host instructions', async () => {
  const shelf = references(documents.get('lyv/index.html'));
  const library = documents.get('lyv/games/index.html');
  assert.ok(library && shelf.includes('../lyv/games/'), 'Missing game guide directory on the Lyv page');
  assert.match(library, /src="\.\.\/\.\.\/assets\/games\/tutorials\/lyv-eight-games\.mp4"/);
  assert.match(library, /src="\.\.\/\.\.\/assets\/games\/tutorials\/lyv-eight-games\.vtt"/);
  const ids = [...library.matchAll(/href="\.\.\/\.\.\/lyv\/games\/([a-z-]+)\/"/g)].map(match => match[1]);
  assert.equal(ids.length, 16);
  const overviewIds = new Set(['dungeon', 'climber', 'farm', 'village', 'rift', 'estate', 'tower', 'lastshop']);
  const chapters = await read('assets/games/tutorials/lyv-eight-games.chapters.vtt');
  assert.match(chapters, /^\uFEFF?WEBVTT\b/);
  assert.ok(chapters.split('-->').length - 1 >= overviewIds.size + 1, 'Include setup and the eight games in the original overview');
  for (const id of ['lyv-eight-games', 'climber-race', ...ids]) {
    const captions = await read(`assets/games/tutorials/${id}.vtt`);
    assert.match(captions, /^\uFEFF?WEBVTT\b[\s\S]*?-->\s*[0-9:.]+[^\n]*\n\S/, id);
  }
  const invitations = new Set();
  for (const id of ids) {
    assert.ok(shelf.includes(`../lyv/games/${id}/`));
    const page = documents.get(`lyv/games/${id}/index.html`);
    const title = page.match(/<h1>([^<]+)<\/h1>/)[1];
    if (overviewIds.has(id)) assert.ok(chapters.includes(title), `Missing chapter for ${title}`);
    const [player] = page.match(/<video\b[^>]*\bid="game-video"[^>]*>/) ?? [];
    const version = id === 'boss' ? '?v=0.3.9-moves' : id === 'cork' ? '?v=0.3.9' : id === 'millwater' ? '?v=0.3.10' : id === 'ferry-hungry' ? '?v=0.3.11' : '';
    assert.ok(player?.includes(`src="../../../assets/games/clips/${id}.mp4${version}"`));
    assert.ok(player.includes(`poster="../../../assets/lyv-games/${id}.webp${version}"`));
    assert.ok(references(page).includes(`../../../assets/games/clips/${id}-mobile.mp4${version}`));
    assert.ok(references(page).includes(`../../../assets/games/tutorials/${id}.mp4${version}`));
    assert.ok(references(page).includes(`../../../assets/games/tutorials/${id}.vtt${version}`));
    await assertPublicFile(`assets/lyv-games/${id}-mobile.webp`);
    assert.match(player, /\bcontrols\b/);
    assert.match(player, /\bplaysinline\b/);
    assert.doesNotMatch(player, /\bautoplay\b/);
    assert.match(page, /Start rehearsal.*?Start live round/s);
    assert.match(page, /1920 × 1080.*?1080 × 1920/s);
    assert.match(page, /Music.*?Sound effects/s);
    const invitation = page.match(/<p id="chat-invite">([^<]+)<\/p>/)?.[1];
    assert.ok(invitation?.includes('!join') && /!\w+/.test(invitation.replace('!join', '')), id);
    invitations.add(invitation);
  }
  assert.equal(invitations.size, ids.length);
});

for (const [id, bundle] of [['wagons', 'wagon-preview'], ['boss', 'boss-preview'], ['cork', 'cork-preview'], ['millwater', 'millwater-preview'], ['empty-saddle', 'empty-saddle-preview'], ['ferry-hungry', 'ferry-hungry-preview']]) {
  test(`the ${id} demo works offline and links back to its guide`, async () => {
    const demo = `assets/games/${id}/play.html`;
    const page = documents.get(`lyv/games/${id}/index.html`);
    assert.ok(references(documents.get('lyv/games/index.html')).includes('../../' + demo));
    assert.ok(references(page).includes('../../../' + demo));
    const html = await read(demo);
    assert.ok(html.includes("connect-src 'none'"));
    assert.match(html, /Simulated chat/);
    assert.ok(references(html).includes(`../../../lyv/games/${id}/`));
    for (const link of references(html)) {
      await assertPublicFile(localResource(new URL('https://example.test/project/'), demo, link));
    }
    new Script(await read(`assets/games/${id}/${bundle}.bundle.js`));
  });
}

test('Boss, Catch! teaches the same fighter controls in the guide and the playable demo', async () => {
  const page = documents.get('lyv/games/boss/index.html');
  const demo = await read('assets/games/boss/play.html');
  assert.match(demo, /name="role" value="boss" checked/);
  assert.match(demo, /name="role" value="viewer"/);
  assert.match(demo, /aria-haspopup="dialog" aria-controls="roster"/);
  const fighters = [...page.matchAll(/play\.html\?champion=([a-z]+)"/g)].map(match => match[1]);
  assert.deepEqual(fighters, ['jinra', 'vey', 'brann', 'sova', 'raze', 'varro', 'silt', 'morrow', 'orrin']);
  const bundle = await read('assets/games/boss/boss-preview.bundle.js');
  for (const arena of ['Hollow Bell', 'Jade Abyss', 'The Red Quarry', 'The White Exile',
    'Furnace of Ash', 'Crimson Reliquary', 'The Drowned Sun', 'Wolfpine Pass', 'The Iron Verdict']) {
    assert.ok(bundle.includes(arena) && page.includes(arena), arena);
  }
  for (const move of ["Thunder Heel","Dusk Reversal","Chain Haul","Rime Spear","Slag Trail","Crimson Orbit","Sun Snare","Pack Howl","Last Appeal"]) {
    assert.ok(page.includes('R · ' + move) && bundle.includes(move), move);
  }
  await assertPublicFile('assets/games/boss/faces.webp');
  assert.match(demo, /value="1" selected>1×/);
  assert.match(page, /Fight as boss/);
  assert.ok(references(page).includes('../../../assets/games/boss/play.html?players=1&amp;speed=0.5'));
  assert.match(page, /<kbd>E<\/kbd>.*40.*100.*<kbd>Q<\/kbd>/);
  for (const key of ['left', 'right', 'up', 'down', 'a', 's', 'd', 'f', 'g', 'e', 'r', 'q']) {
    assert.ok(demo.includes(`data-key="${key}"`), key);
  }
  for (const combo of ['A A S', 'A S D', 'S A D', 'A D S', '↓ + S']) {
    assert.ok(demo.includes(combo) && page.includes(combo), combo);
  }
  for (const order of ['!cannon high hook', '!sling low', '!offer', '!fire 17']) {
    assert.ok(page.includes(`<code>${order}</code>`), order);
  }
  assert.doesNotMatch(page, /!catch high|!return cannon|!bat mid/);
});

test('Boss, Catch! chapter links target the captioned keyboard lesson, including without JS', async () => {
  const page = documents.get('lyv/games/boss/index.html');
  const cues = [...page.matchAll(/tutorials\/boss\.mp4\?v=0\.3\.9-moves#t=([\d.]+)" data-seek="\1" aria-controls="game-tutorial"/g)];
  assert.deepEqual(cues.map(match => +match[1]), [0, 6.43, 14.67, 23.17, 31.6, 40.13, 48.27, 55.8, 64.53, 76.73, 86.07, 93.5, 105, 110.93,
    120, 124, 128, 132, 136, 140, 144, 148, 152]);
  assert.match(page, /id="game-tutorial"/);
  const captions = await read('assets/games/tutorials/boss.vtt');
  for (const phrase of ['Fight as boss', 'A A S', 'A S D', 'pressing E', 'press R', 'press Q', '!cannon high hook']) {
    assert.ok(captions.includes(phrase), phrase);
  }
  await assertPublicFile('assets/games/tutorials/boss-mobile.mp4');
  const specials = page.match(/<nav class="game-cues" aria-label="Fighter specials">([\s\S]+?)<\/nav>/)?.[1];
  assert.ok(specials);
  const names = ['Vey · Dusk Reversal', 'Razek · Slag Trail', 'Brann · Chain Haul',
    'Soryn · Rime Spear', 'Varro · Crimson Orbit', 'Silt · Sun Snare',
    'Morrow · Pack Howl', 'Orrin · Last Appeal', 'Jinra · Thunder Heel'];
  for (const [i, move] of names.entries()) {
    const link = specials.match(new RegExp('data-seek="' + (120 + 4 * i) + '"[^\\n]+?</a>'))?.[0];
    assert.ok(link?.includes(move), move);
  }
  assert.equal([...captions.matchAll(/^00:02:\d\d\.\d+ --> /gm)].length, 9);
  assert.match(page, /poster="\.\.\/\.\.\/\.\.\/assets\/lyv-games\/boss-guide\.webp\?v=0\.3\.9-moves"/);
  for (const suffix of ['', '-mobile']) {
    const file = 'assets/lyv-games/boss-guide' + suffix + '.webp';
    await assertPublicFile(file);
    assert.ok(page.includes(`data-poster="../../../${file}?v=0.3.9-moves"`));
  }
});

test('Millwater teaches the two-part repair and links each chapter to the captioned film', async () => {
  const page = documents.get('lyv/games/millwater/index.html');
  const demo = await read('assets/games/millwater/play.html');
  assert.ok(demo.includes('millwater-preview.bundle.js?v=0.3.10'));
  assert.ok(demo.includes("img-src 'self'"));
  for (const atlas of ['land','homes','industry','terraces']) {
    await assertPublicFile('assets/games/millwater/millwater-' + atlas + '.webp');
  }
  const cues = [...page.matchAll(/tutorials\/millwater\.mp4\?v=0\.3\.10#t=([\d.]+)" data-seek="\1" aria-controls="game-tutorial"/g)];
  assert.equal(cues.length, 9);
  assert.ok(cues.every(([_, time], i) => +time < 60 && (!i || +time > +cues[i - 1][1])));
  for (const order of ['!build mill', '!floor 2', '!works tram', '!mode power', '!mode bread']) {
    assert.ok(page.includes(order), order);
  }
  const captions = await read('assets/games/tutorials/millwater.vtt');
  assert.equal(captions.split('-->').length - 1, 25);
  await assertPublicFile('assets/games/tutorials/millwater-mobile.mp4');
});

test('The Empty Saddle teaches the same political choices in both layouts and preserves old links', async () => {
  const page = documents.get('lyv/games/empty-saddle/index.html');
  assert.ok(page, 'Missing succession guide');
  const cues = [...page.matchAll(/tutorials\/empty-saddle\.mp4#t=([\d.]+)" data-seek="\1" aria-controls="game-tutorial"/g)];
  const starts = cues.map(match => +match[1]);
  assert.deepEqual(starts, [0, 8.03, 14.77, 22.67, 33.2, 42.17, 50.17, 58.9, 66.83, 73.57, 82.3]);
  for (const order of ['!back fox', '!ride ford', '!bribe', '!expose', '!pact 17', '!me']) {
    assert.ok(page.includes('<code>' + order + '</code>'), order);
  }
  assert.doesNotMatch(page, /Rookford|!watch G1|!mend|roof|cottage/i);
  const captions = await read('assets/games/tutorials/empty-saddle.vtt');
  for (const order of ['!join', '!ride', '!back', '!bribe', '!expose', '!pact']) assert.ok(captions.includes(order), order);
  await assertPublicFile('assets/games/tutorials/empty-saddle-mobile.mp4');
  const demo = await read('assets/games/empty-saddle/play.html');
  for (const id of ['wide','tall','chat','message','choices','pause','skip','reset','outcome']) {
    assert.ok(demo.includes('id="' + id + '"'), id);
  }
  for (const [file,target] of [['lyv/games/borrowed-walls/index.html','../empty-saddle/'],
    ['assets/games/borrowed-walls/play.html','../empty-saddle/play.html']]) {
    const html = await read(file);
    assert.ok(html.includes('http-equiv="refresh" content="0;url=' + target + '"'));
    assert.ok(references(html).includes(target));
    await assertPublicFile(localResource(new URL('https://example.test/project/'), file, target));
  }
});

test('Ferry Hungry chapter links land on the matching cooking, rescue and cooling commands', async () => {
  const page = documents.get('lyv/games/ferry-hungry/index.html');
  assert.ok(page, 'Missing kitchen guide');
  assert.ok(page.includes('<code>!garnish herb</code>'));
  const demo = await read('assets/games/ferry-hungry/play.html');
  assert.ok(demo.includes("img-src 'self' data:"));
  assert.ok(demo.includes('ferry-hungry-preview.bundle.js?v=0.3.11'));
  for (const atlas of ['sun', 'pier', 'night', 'cooks', 'food', 'kit']) {
    await assertPublicFile('assets/games/ferry-hungry/ferry-hungry-' + atlas + '.webp');
  }
  const links = [...page.matchAll(/tutorials\/ferry-hungry\.mp4\?v=0\.3\.11#t=([\d.]+)" data-seek="\1" aria-controls="game-tutorial"/g)];
  const starts = links.map(match => +match[1]);
  assert.deepEqual(starts, [0, 7.967, 14, 22.667, 32.167, 39.4, 46.233, 53.967, 61.867, 69.167, 77.9, 87.033]);
  assert.match(page, /Effects only/);
  assert.doesNotMatch(page, /hear the siege/i);
  assert.ok(page.includes('<code>!rush noodles</code>'));
  const captions = await read('assets/games/tutorials/ferry-hungry.vtt');
  const cues = [...captions.matchAll(/^00:(\d\d):(\d\d\.\d{3}) --> [^\n]+\n([^\n]+)/gm)]
    .map(([, minutes, seconds, text]) => ({ time: 60 * Number(minutes) + Number(seconds), text }));
  assert.equal(cues.length, 36);
  for (const [chapter, order] of [[3, '!join'], [3, '!me'], [4, '!cook egg'], [4, '!finish rice'], [7, '!pass 12'], [10, '!pass safe'], [11, '!cool']]) {
    assert.ok(page.includes(`<code>${order}</code>`), order);
    assert.ok(cues.some(({ time, text }) => time >= starts[chapter - 1] && time < starts[chapter] && text.includes(order)), order);
  }
  await assertPublicFile('assets/games/tutorials/ferry-hungry-mobile.mp4');
});

function downloadCard(product) {
  const id = `download-${product}`;
  const card = downloadPage.match(new RegExp(`<article\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</article>`))?.[1];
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
    `https://github.com/getmymio/mymio-app/releases/download/${mymio.version}/Mymio-${mymio.version.slice(1)}-source.zip`,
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

test('Windows downloads lead with the shared Core launcher from the Yap! preview', () => {
  const core = downloadCard('core');
  const primary = downloadPage.match(/<a class="button primary" href="([^"]+)"/)?.[1];
  assert.equal(primary, core.download);
  assert.equal(core.download, `https://github.com/getmymio/mymio-app/releases/download/${core.version}/Mymio-Launcher.zip`);
  assert.equal(core.version, downloadCard('yap').version);
  assert.match(core.summary, /Windows x64/);
  assert.ok(core.card.includes('<code>Open Mymio.cmd</code>'));
});

test('each app links to its current setup path, source archive and first run', () => {
  const home = documents.get('index.html');
  for (const [app, name, repo, start, guide] of [
    ['lyv', 'Lyv!', 'lyv', 'Open Lyv!.cmd', 'lyv-rehearsal'],
    ['yap', 'Yap!', 'mymio-app', 'Open Yap!.cmd', 'voices'],
  ]) {
    const page = documents.get(app + '/index.html');
    assert.ok(page && references(home).includes('./' + app + '/'));
    assert.ok(page.includes('<h1>' + name + ' <span>by Mymio</span></h1>'));
    assert.ok(page.includes('data-destination="' + app + '" aria-current="page"'));
    assert.ok(references(page).includes('../downloads/#download-' + app));
    assert.ok(references(page).includes('../guides/#guide/' + guide));
    const { card, download, version } = downloadCard(app);
    assert.ok(card.includes(start));
    assert.ok(card.includes('<code>Open Mymio.cmd</code>'));
    const source = 'https://github.com/getmymio/' + repo + '/archive/refs/heads/main.zip';
    assert.ok(references(card).includes(source));
    const primary = card.match(/<a class="button primary" href="([^"]+)"/)?.[1];
    assert.equal(primary, download);
    if (app === 'lyv') {
      const [major, minor, patch] = version.slice(1).split('.').map(Number);
      assert.ok(major > 0 || minor > 3 || (minor === 3 && patch >= 11), 'The updated Ferry Hungry needs Lyv v0.3.11 or newer');
      assert.equal(primary, `https://github.com/getmymio/lyv/releases/download/${version}/Lyv-Windows-x64.zip`);
      assert.match(card, /Windows x64.*?Portable ZIP/s);
      assert.match(card, /Node\.js 22 or newer.*?npm start/s);
      assert.match(card, /Rehearsal.*?Start rehearsal/s);
    } else {
      assert.equal(primary, `https://github.com/getmymio/mymio-app/releases/download/${version}/Yap-desktop.zip`);
      for (const command of ['setup.bat', 'setup.command', 'sh setup.sh']) {
        assert.ok(card.includes(`<code>${command}</code>`));
      }
      assert.match(card, /Apple silicon/);
      assert.match(card, /My Voices.*?Speech sandbox/s);
    }
    assert.ok(!card.includes('v0.2.2'));
  }
});

test('download statistics distinguish older release assets from the current apps', async () => {
  const stats = downloadPage.split('id="download-stats"')[1];
  assert.match(stats, /Mymio release ZIP.*?Larynx package.*?exclude Lyv! and Yap! downloads/s);
  const context = { window: {} };
  runInNewContext(await read('assets/projects.js'), context);
  const projects = context.window.mymioProjects;
  assert.equal(projects.lyv, 'https://github.com/getmymio/lyv');
  assert.equal(projects.mymio, 'https://github.com/getmymio/mymio-app');
  assert.equal(projects.larynx, 'https://github.com/getmymio/Larynx');
});

test('the game library and the voice previews ship with their own media and controls', () => {
  const lyv = documents.get('lyv/index.html');
  const yap = documents.get('yap/index.html');
  const art = references(lyv).filter(url => url.includes('/lyv-games/'));
  assert.equal(new Set(art).size, 16);
  for (const mode of ['poll', 'quiz', 'lake']) {
    assert.ok(lyv.includes('data-view="' + mode + '"') && lyv.includes('data-screen="' + mode + '"'));
  }
  for (const file of ['product-plates.js', 'output-preview.js']) {
    assert.ok(references(yap).includes('../assets/' + file));
    assert.ok(!references(lyv).includes('../assets/' + file));
  }
  assert.ok(yap.includes('data-art="live"') && yap.includes('data-art="fx"'));
});

test('the YouTube library walkthrough covers local review, confirmation and tracking', async () => {
  const context = { window: {} };
  for (const file of ['assets/mymio-guides.js', 'assets/guide-art.js', 'assets/workflow-art.js']) {
    runInNewContext(await read(file), context, { filename: file });
  }
  const { mymioGuides, renderGuideArt, renderWorkflowArt } = context.window;
  const guide = mymioGuides.find(g => g.id === 'studio-youtube');
  assert.ok(guide && references(documents.get('yap/index.html')).includes('../guides/#guide/studio-youtube'));
  const studio = documents.get('addons/studio/index.html');
  assert.match(studio, /Studio → YouTube/);
  assert.match(studio, /Add MP4/);
  assert.ok(references(studio).includes('../../workflows/?story=publishing#lab'));
  for (const [index, label] of ['Add MP4', 'Approve', 'Upcoming'].entries()) {
    for (const [render, id] of [[renderGuideArt, guide.id], [renderWorkflowArt, 'publishing']]) {
      const screen = { innerHTML: '' };
      render(screen, id, index);
      assert.ok(screen.innerHTML.includes(label), id + ' needs ' + label);
      assert.doesNotMatch(screen.innerHTML, /undefined|NaN/);
    }
  }
});

test('local fragments and deep links reach the right published page', async () => {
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

  const base = new URL('https://example.test/project/');
  const ids = new Map([...documents].map(([owner, page]) => [
    owner, new Set(Array.from(page.matchAll(/\bid="([^"]+)"/g), (match) => match[1])),
  ]));
  for (const [owner, page] of documents) {
    for (const reference of references(page)) {
      const url = new URL(reference, new URL(owner, base));
      if (url.origin !== base.origin || !url.hash) continue;
      const destination = reference.startsWith('#') ? owner : localResource(base, owner, reference);
      if (destination.endsWith('.mp4')) {
        await assertPublicFile(destination);
        assert.match(url.hash, /^#t=\d+(?:\.\d+)?$/, owner + ': invalid cue ' + reference);
        continue;
      }
      const available = url.hash.startsWith('#guide/')
        ? destination === 'guides/index.html' && guideIds.has(url.hash.slice('#guide/'.length))
        : ids.get(destination)?.has(url.hash.slice(1));
      assert.ok(available, owner + ': unresolved page link ' + reference);
    }
  }
  const facecast = documents.get('facecast/index.html');
  assert.ok(ids.get('facecast/index.html').has('facecast-demo'), 'The Facecast demo needs a mount element');
  assert.ok(references(facecast).includes('../assets/facecast-demo.js'));
  assert.ok(references(facecast).includes('../assets/facecast-demo.css'));
});

test('the homepage links to all public entry pages and the add-on catalog links to every setup guide', () => {
  const home = documents.get('index.html');
  assert.doesNotMatch(home, /\bid="(?:broadcast-art|facecast-demo|guide-grid|download-mymio|lab-art)"/);
  for (const page of ['addons', 'workflows', 'guides', 'downloads']) {
    assert.ok(references(home).includes('./' + page + '/'), 'Missing home link to ' + page);
  }
  const addons = documents.get('addons/index.html');
  for (const addon of ['facecast-v1', 'facecast-v2', 'launchpad', 'studio', 'trivioza', 'akustia']) {
    const card = addons.match(new RegExp('<article\\b[^>]*\\bid="' + addon + '"[^>]*>([\\s\\S]*?)</article>'))?.[1];
    assert.ok(card, 'Missing add-on card for ' + addon);
    const guidePath = 'addons/' + addon + '/';
    assert.ok(references(card).includes('../' + guidePath));
    const guide = documents.get(guidePath + 'index.html');
    assert.ok(guide, 'Missing guide page for ' + addon);
    for (const id of ['install', 'first-use', 'troubleshooting']) {
      assert.match(guide, new RegExp('<section id="' + id + '"'));
    }
    const repository = 'https://github.com/getmymio/mymio-' + addon;
    const links = references(guide);
    assert.ok(links.some((url) => url === repository || url === repository + '#readme'));
    assert.ok(links.includes(repository + '/releases/latest'));
    assert.ok(links.includes('../../addons/#install-addons'));
    const ids = [...guide.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate fragment in ' + guidePath);
  }
  assert.match(addons, /Open <strong>Add-ons<\/strong> in the Yap! sidebar/);
  assert.match(addons, /Using the public Mymio v0\.2\.2 preview/);
});
