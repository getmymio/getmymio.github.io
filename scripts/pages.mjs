import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { project } from './public-files.mjs';

const pages = {
  home: {
    assets: ['output-preview', 'product-experiments', 'product-plates'],
  },
  workflows: {
    title: 'Streaming workflows',
    description: 'Follow an alert from a microphone recording to OBS and explore other Mymio workflows.',
    assets: ['first-broadcast-art', 'broadcast-story', 'workflow-art'],
  },
  addons: {
    title: 'Add-ons',
    description: 'Install and use Facecast V1, Facecast V2, Launchpad, Studio, Trivioza, and Akustia in Mymio.',
    assets: [],
  },
  'addons/facecast-v1': {
    title: 'Facecast V1 setup guide',
    description: 'Set up a tracked avatar or interactive camera effects in OBS with Facecast V1.',
    assets: [],
  },
  'addons/facecast-v2': {
    title: 'Facecast V2 setup guide',
    description: 'Set up Facecast V2 tracking, design an illustrated avatar, and publish it to OBS.',
    assets: [],
  },
  'addons/launchpad': {
    title: 'Launchpad setup guide',
    description: 'Build a streaming control board, connect OBS, and pair a phone or tablet with Launchpad.',
    assets: [],
  },
  'addons/studio': {
    title: 'Studio setup guide',
    description: 'Edit recordings, save OBS replays, caption clips, and add voiceovers with Mymio Studio.',
    assets: [],
  },
  'addons/trivioza': {
    title: 'Trivioza setup guide',
    description: 'Set up a Twitch chat quiz, practice a round, and add the Trivioza game show to OBS.',
    assets: [],
  },
  'addons/akustia': {
    title: 'Akustia setup guide',
    description: 'Set up local music and vocal models, generate a song, and replace vocals with Akustia.',
    assets: [],
  },
  facecast: {
    title: 'Facecast demo',
    description: 'Try Facecast viewer effects, wardrobe changes, and gestures in a browser demo.',
    assets: ['facecast-demo'],
  },
  guides: {
    title: 'Field guide',
    description: 'Find and play step-by-step guides for Mymio Live, Facecast, Launchpad, Studio, and Larynx.',
    assets: ['mymio-guides', 'larynx-guides', 'guide-art'],
  },
  downloads: {
    title: 'Downloads',
    description: 'Download Mymio for Windows or macOS and install the Larynx audio filters for OBS.',
    assets: ['projects', 'download-stats'],
  },
};

export const pageNames = Object.keys(pages).filter((name) => name !== 'home');

export async function renderPage(name) {
  if (!Object.hasOwn(pages, name)) throw new Error('Unknown page: ' + name);
  const page = pages[name];
  let markup = await readFile(path.join(project, 'index.html'), 'utf8');

  if (name !== 'home') {
    const content = await readFile(path.join(project, 'pages', name + '.html'), 'utf8');
    markup = markup
      .replace('data-page="home"', 'data-page="' + name + '"')
      .replace(/<title>[^<]*<\/title>/, '<title>' + page.title + ' | Mymio</title>')
      .replace(/name="description"\s+content="[^"]*"/, 'name="description" content="' + page.description + '"')
      .replace(/(<main id="main">)\s*[\s\S]*?(    <\/main>)/, (_, start, end) => start + '\n' + content + end)
      .replace(/((?:href|src)=")\.\//g, '$1' + '../'.repeat(name.split('/').length));
  }

  if (name !== 'guides') {
    markup = markup.replace(/^    <dialog\b[\s\S]*?^    <\/dialog>\r?\n/m, '');
  }
  if (name === 'facecast' || name.startsWith('addons/')) {
    markup = markup.replace('data-destination="addons"', 'data-destination="addons" aria-current="location"');
  } else {
    markup = markup.replace('data-destination="' + name + '"', 'data-destination="' + name + '" aria-current="page"');
  }
  const enabledAssets = new Set(['editorial-motion', ...page.assets]);
  return markup.replace(/^    <(?:link|script)\b[^\n]*assets\/([\w-]+)\.(?:css|js)"[^\n]*\r?\n/gm,
    (line, name) => enabledAssets.has(name) ? line : '');
}
