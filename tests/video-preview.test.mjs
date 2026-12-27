import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { project } from '../scripts/public-files.mjs';

test('chapter controls wait for cues and play the selected time in the existing video', async () => {
  const script = await readFile(new URL('../assets/game-guide.js', import.meta.url), 'utf8');
  const track = Object.assign(new EventTarget(), { readyState: 0, LOADED: 2, track: { mode: 'disabled', cues: [] } });
  const player = { querySelector: () => track, currentTime: 0, async play() { this.started = true; } };
  const choice = Object.assign([], { add(option) { this.push(option); } });
  const form = Object.assign(new EventTarget(), { hidden: true });
  const ids = { 'game-chapters': form, 'chapter-choice': choice, 'game-overview': player };
  const document = { querySelectorAll: () => [], getElementById: id => ids[id] };
  function Option(text, value) { this.text = text; this.value = value; }
  runInNewContext(script, { document, Option });
  assert.equal(track.track.mode, 'hidden');
  track.dispatchEvent(new Event('load'));
  assert.equal(form.hidden, true);
  track.track.cues = [{ startTime: 0, text: 'Setup' }, { startTime: 65.25, text: 'Rage Climber' }];
  track.dispatchEvent(new Event('load'));
  assert.equal(form.hidden, false);
  assert.equal(choice.length, 2);
  assert.match(choice[1].text, /1:05.*Rage Climber/);
  choice.value = choice[1].value;
  assert.equal(player.started, undefined);
  assert.equal(form.dispatchEvent(new Event('submit', { cancelable: true })), false);
  assert.equal(player.currentTime, 65.25);
  assert.equal(player.started, true);
  track.dispatchEvent(new Event('error'));
  assert.equal(form.hidden, true);
});

test('chapter links seek the selected layout in place and respect modified clicks', async () => {
  const script = await readFile(new URL('../assets/game-guide.js', import.meta.url), 'utf8');
  const link = Object.assign(new EventTarget(), { dataset: {seek: '6.567'} });
  const lesson = { currentTime: 0, async play() { this.started = true; }, focus() {}, scrollIntoView() {} };
  const document = {
    querySelectorAll: s => s === '.game-cues [data-seek]' ? [link] : [],
    getElementById: id => id === 'game-tutorial' ? lesson : null,
  };
  runInNewContext(script, { document });
  const click = ctrlKey => link.dispatchEvent(Object.assign(new Event('click', {cancelable: true}), {button: 0, ctrlKey}));
  assert.equal(click(true), true);
  assert.equal(lesson.currentTime, 0);
  assert.equal(click(false), false);
  assert.equal(lesson.currentTime, 6.567);
  assert.equal(lesson.started, true);
});

test('changing tutorial orientation keeps the playhead, captions and separate replay intact', async () => {
  const script = await readFile(new URL('../assets/game-guide.js', import.meta.url), 'utf8');
  const players = ['lesson', 'replay'].map(id => {
    const track = { mode: 'showing' };
    const video = {
      currentTime: 23, paused: false, querySelector: () => ({track}),
      set src(url) { this.url = url; this.currentTime = 0; this.paused = true; track.mode = 'disabled'; },
      async play() { this.paused = false; },
    };
    const links = ['wide', 'tall'].map((layout, i) => Object.assign(new EventTarget(), {
      current: i === 0, href: id + '-' + layout + '.mp4', dataset: {poster: layout + '.webp'},
      hasAttribute() { return this.current; },
      setAttribute() { this.current = true; },
      removeAttribute() { this.current = false; },
    }));
    return { video, track, links, classList: { toggle() {} }, querySelectorAll: () => links,
      querySelector: selector => selector === 'video' ? video : {} };
  });
  const document = { querySelectorAll: s => s === '.game-clip' ? players : [], getElementById: () => null };
  runInNewContext(script, { document, matchMedia: () => ({ matches: false }) });
  const [lesson, replay] = players;
  const click = Object.assign(new Event('click', { cancelable: true }), { button: 0 });
  assert.equal(lesson.links[1].dispatchEvent(click), false);
  assert.equal(lesson.video.url, 'lesson-tall.mp4');
  assert.equal(lesson.video.currentTime, 23);
  assert.equal(lesson.video.paused, false);
  assert.equal(lesson.track.mode, 'showing');
  assert.equal(replay.video.url, undefined);
  assert.equal(replay.links[0].current, true);
});

test('narration and gameplay take turns, and a finished video can replay', async () => {
  const script = await readFile(new URL('../assets/game-guide.js', import.meta.url), 'utf8');
  const players = Array.from({ length: 2 }, () => Object.assign(new EventTarget(), {
    nextElementSibling: new EventTarget(),
    paused: true,
    async play() { this.paused = false; this.dispatchEvent(new Event('play')); },
    pause() { this.paused = true; },
  }));
  const [tutorial, clip] = players;
  const race = Object.assign(new EventTarget(), { open: false, querySelector: () => tutorial });
  const link = new EventTarget();
  const ids = { 'climber-race': race, 'watch-race': link };
  runInNewContext(script, { document: {
    querySelectorAll: selector => selector === '.clip-frame video' ? players : [],
    getElementById: id => ids[id],
  } });
  link.dispatchEvent(new Event('click'));
  assert.equal(race.open, true);
  tutorial.nextElementSibling.dispatchEvent(new Event('click'));
  assert.equal(tutorial.paused, false);
  assert.equal(tutorial.nextElementSibling.hidden, true);
  await clip.play();
  assert.equal(tutorial.paused, true);
  assert.equal(clip.paused, false);
  await tutorial.play();
  assert.equal(clip.paused, true);
  race.open = false;
  race.dispatchEvent(new Event('toggle'));
  assert.equal(tutorial.paused, true);
  tutorial.dispatchEvent(new Event('ended'));
  assert.equal(tutorial.nextElementSibling.hidden, false);
});

test('the local preview serves caption tracks and supports seeking in gameplay clips', async t => {
  const server = spawn(process.execPath, ['scripts/preview.mjs'], {
    cwd: project, env: { ...process.env, PORT: '0' }, windowsHide: true,
  });
  t.after(() => server.kill());
  const [message] = await once(server.stdout, 'data');
  const origin = message.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  const captions = await fetch(origin + '/mymio-web/assets/games/tutorials/rift.vtt');
  assert.match(captions.headers.get('content-type'), /^text\/vtt/);
  assert.match(await captions.text(), /^WEBVTT\b/);
  for (const id of ['millwater', 'borrowed-walls', 'ferry-hungry']) {
    for (const kind of ['tutorials', 'clips']) {
      for (const layout of ['', '-mobile']) {
        const media = `${origin}/mymio-web/assets/games/${kind}/${id}${layout}.mp4`;
        const part = await fetch(media, { headers: { Range: 'bytes=4-7' } });
        assert.equal(part.status, 206, media);
        assert.equal(await part.text(), 'ftyp', media);
      }
    }
  }
  const url = origin + '/mymio-web/assets/games/clips/rift.mp4';
  const metadata = await fetch(url, { method: 'HEAD' });
  assert.equal(metadata.headers.get('content-type'), 'video/mp4');
  assert.equal(metadata.headers.get('accept-ranges'), 'bytes');
  const size = Number(metadata.headers.get('content-length'));
  assert.ok(size > 8);
  const request = range => fetch(url, { headers: { Range: 'bytes=' + range } });
  const part = await request('4-7');
  assert.equal(part.status, 206);
  assert.equal(part.headers.get('content-range'), `bytes 4-7/${size}`);
  assert.equal(await part.text(), 'ftyp');
  const tail = await request('-8');
  assert.equal((await tail.arrayBuffer()).byteLength, 8);
  const invalid = await request(size + '-');
  assert.equal(invalid.status, 416);
  assert.equal(invalid.headers.get('content-range'), `bytes */${size}`);
});
