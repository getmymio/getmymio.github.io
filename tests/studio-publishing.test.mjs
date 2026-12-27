import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {project} from '../scripts/public-files.mjs';

const read = (name) => readFile(path.join(project, '_site', name), 'utf8');

test('the published downloads support the YouTube planner in the Studio guide', async () => {
  const studio = await read('addons/studio/index.html');
  const downloads = await read('downloads/index.html');
  for (const [page, repo, asset, minimum] of [
    [downloads, 'mymio-app', 'Yap-desktop.zip', '0.2.4'],
    [studio, 'mymio-studio', 'studio.zip', '0.1.1'],
  ]) {
    const prefix = 'https://github.com/getmymio/' + repo + '/releases/download/v';
    const link = page.split('href="').map(part => part.split('"')[0])
      .find(url => url.startsWith(prefix) && url.endsWith('/' + asset));
    const version = link?.slice(prefix.length).split('/')[0];
    assert.ok(version && version.localeCompare(minimum, 'en', {numeric:true}) >= 0,
      'The guide needs ' + repo + ' ' + minimum + ' or newer');
  }
  for (const step of ['Choose desktop client JSON', 'Separate schedule for Shorts', 'Selected weekdays', 'Review upload', 'Plan private uploads']) {
    assert.ok(studio.includes(step), 'Missing publishing step ' + step);
  }
  assert.ok(studio.includes('href="https://console.cloud.google.com/auth/overview/personal"'));
  assert.ok(studio.includes('href="https://console.cloud.google.com/apis/library/youtube.googleapis.com"'));
  assert.match(studio, /seven days before/);
  const copy = await Promise.all(['addons/index.html', 'yap/index.html', 'site.js', 'assets/mymio-guides.js'].map(read));
  assert.doesNotMatch([studio, ...copy].join('\n'), /Latest Studio source|current Studio source|Studio v0\.1\.0|Scheduled videos upload now/i);
});
