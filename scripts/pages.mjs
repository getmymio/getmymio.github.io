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
    description: 'Explore four optional Mymio extensions for avatars, broadcast controls, and video editing.',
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
    assets: ['projects'],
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
      .replace(/((?:href|src)=")\.\//g, '$1../');
  }

  if (name !== 'guides') {
    markup = markup.replace(/^    <dialog\b[\s\S]*?^    <\/dialog>\r?\n/m, '');
  }
  if (name === 'facecast') {
    markup = markup.replace('data-destination="addons"', 'data-destination="addons" aria-current="location"');
  } else {
    markup = markup.replace('data-destination="' + name + '"', 'data-destination="' + name + '" aria-current="page"');
  }
  const enabledAssets = new Set(['editorial-motion', ...page.assets]);
  return markup.replace(/^    <(?:link|script)\b[^\n]*assets\/([\w-]+)\.(?:css|js)"[^\n]*\r?\n/gm,
    (line, name) => enabledAssets.has(name) ? line : '');
}
