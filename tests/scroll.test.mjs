import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = await readFile(new URL('../assets/editorial-motion.js', import.meta.url), 'utf8');

// A 400px section at y=1000 is centered at scrollY=800 in an 800px viewport.
function page(top = 1000, height = 400) {
  const window = new EventTarget();
  const preference = new EventTarget();
  const document = new EventTarget();
  const root = { dataset: { motion: 'on' }, scrollHeight: 2400, toggleAttribute() {} };
  const section = {
    matches: s => s.includes('#apps'),
    getBoundingClientRect: () => ({ top: top - window.scrollY, height }),
  };
  Object.assign(document, {
    documentElement: root, body: { classList: { contains: () => false } },
    getElementById: () => null, querySelector: () => null,
    querySelectorAll: s => s.includes('#apps') ? [section] : [],
  });
  const frames = new Map();
  let clock = 0, seq = 0;
  const tick = (n = 1) => {
    for (let i = 0; i < n; i++) {
      clock += 16;
      const pending = [...frames.values()];
      frames.clear();
      pending.forEach(fn => fn(clock));
    }
    return window.scrollY;
  };
  Object.assign(window, {
    window, document, scrollY: 0, innerHeight: 800, performance: { now: () => clock },
    scrollTo: ({ top }) => { window.scrollY = Math.round(top); },
    requestAnimationFrame: fn => { frames.set(++seq, fn); return seq; },
    cancelAnimationFrame: id => frames.delete(id),
    matchMedia: () => preference,
  });
  runInNewContext(script, window);
  const wheel = (deltaY, extra = {}) => {
    const event = Object.assign(new Event('wheel', { cancelable: true }), { deltaY, deltaX: 0, deltaMode: 0, ...extra });
    window.dispatchEvent(event);
    return event.defaultPrevented;
  };
  return { window, preference, root, tick, wheel, frames };
}

test('a wheel gesture eases to a chapter center without advancing by itself', () => {
  const { wheel, tick, frames } = page();
  assert.equal(tick(30), 0);
  assert.ok(wheel(990));
  const start = tick(5);
  assert.ok(start > 0 && start < 400);
  assert.equal(tick(90), 800);
  assert.equal(frames.size, 0);
  assert.ok(wheel(120));
  const next = tick(60);
  assert.ok(next > 800 && next < 920);
  assert.ok(wheel(-120));
  assert.equal(tick(60), 800);
});

test('a short section close to the header still gets a stop without trapping the next gesture', () => {
  const { wheel, tick } = page(390);
  wheel(270);
  assert.equal(tick(70), 190);
  wheel(100);
  assert.ok(tick(60) > 190);
});

test('a tall chapter holds its heading in view and updates after content expands', () => {
  const { wheel, tick, root } = page(720, 1000);
  wheel(850);
  assert.equal(tick(90), 676);
  root.scrollHeight = 3000;
  wheel(3000);
  assert.equal(tick(150), 2200);
  assert.equal(wheel(100), false);
  wheel(-1900);
  assert.equal(tick(140), 676);
});

test('crossing a chapter slows down and reverses immediately, without losing the next scroll', () => {
  const { wheel, tick } = page();
  wheel(1200);
  const path = Array.from({length: 90}, () => tick());
  assert.ok(path.filter(y => y === 800).length >= 3);
  assert.ok(path.at(-1) > 800);
  assert.ok(path.every((y,i) => !i || y >= path[i-1]));
  wheel(360);
  const before = tick(5);
  wheel(-120);
  assert.ok(tick(3) < before);
  assert.ok(tick(90) < before);
});

test('fractional trackpad ticks add up when leaving a centered landmark', () => {
  const { wheel, tick, window, frames } = page();
  window.scrollY = 800;
  for (let i = 0; i < 150; i++) {
    wheel(.5);
    tick();
  }
  const moved = tick(60);
  assert.ok(moved > 810 && moved < 850, 'fine movement ended at ' + moved);
  assert.equal(frames.size, 0);
});

test('pause, reduced motion, zoom, horizontal gestures and keyboard navigation stay native', () => {
  const { window, root, wheel, tick, preference } = page();
  for (const flags of [{ ctrlKey:true }, { shiftKey:true }, { deltaX:200 }, { metaKey:true }])
    assert.equal(wheel(120, flags), false);
  preference.matches = true;
  assert.equal(wheel(120), false);
  preference.matches = false;
  root.dataset.motion = 'off';
  assert.equal(wheel(120), false);
  root.dataset.motion = 'on';
  assert.ok(wheel(500));
  const y = tick(3);
  assert.ok(y > 0 && y < 400);
  window.dispatchEvent(new Event('keydown'));
  assert.equal(tick(30), y);
  assert.ok(wheel(300));
  assert.ok(tick(2) > y);
  window.scrollY = 1200;
  assert.equal(tick(60), 1200, 'a native jump cancels queued motion');
});
