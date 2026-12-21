import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import test from 'node:test';
import { project } from '../scripts/public-files.mjs';

test('the local preview supports seeking in gameplay clips', async t => {
  const server = spawn(process.execPath, ['scripts/preview.mjs'], {
    cwd: project, env: { ...process.env, PORT: '0' }, windowsHide: true,
  });
  t.after(() => server.kill());
  const [message] = await once(server.stdout, 'data');
  const origin = message.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0];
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
