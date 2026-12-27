import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { prints } from './desk-prints.mjs';
import { extensionPrints } from './extension-prints.mjs';
import { downloadPrint } from './download-print.mjs';
import { consoleArt } from './console.mjs';
import { gamePages } from './game-guides.mjs';
import { productPage } from './products.mjs';
import { project } from './public-files.mjs';

const pages = {
  ...gamePages,
  home: {
    assets: ['encore'],
  },
  lyv: {
    title: 'Lyv! by Mymio — Stream control and audience games',
    description: 'Plan the show, rehearse with sample chat, bring guests on air, run viewer games and control OBS from Lyv! by Mymio.',
    assets: ['product-scenery'],
  },
  yap: {
    title: 'Yap! by Mymio — Local voices and spoken alerts',
    description: 'Build your voice library, rehearse spoken alerts, set up chat personas and dub a video with Yap! by Mymio.',
    assets: ['broadcast-story', 'output-preview', 'product-experiments', 'product-plates', 'product-scenery'],
  },
  workflows: {
    title: 'Streaming workflows',
    description: 'Try Lyv! chat and guest controls, follow a Yap! alert into OBS or see how to review clips in Studio.',
    assets: ['first-broadcast-art', 'broadcast-story', 'workflow-art'],
  },
  addons: {
    title: 'Add-ons',
    description: 'Explore Yap! extensions, Lyv! stream tools and setup guides for earlier Mymio builds.',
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
    description: 'Find and play step-by-step guides for Lyv! and Yap! by Mymio, Facecast, Launchpad, Studio, and Larynx.',
    assets: ['mymio-guides', 'larynx-guides', 'guide-art'],
  },
  downloads: {
    title: 'Downloads',
    description: 'Download Lyv! and Yap!, follow setup instructions, or get Larynx microphone filters for OBS.',
    assets: ['projects', 'download-stats'],
  },
};

export const pageNames = Object.keys(pages).filter((name) => name !== 'home');

export async function renderPage(name) {
  if (!Object.hasOwn(pages, name)) throw new Error('Unknown page: ' + name);
  const page = pages[name];
  let markup = await readFile(path.join(project, 'index.html'), 'utf8');

  if (name === 'home') {
    markup = markup.replace('<!-- console -->', consoleArt);
  } else {
    let content = page.render ? page.render() : await readFile(path.join(project, 'pages', name + '.html'), 'utf8');
    if (name === 'lyv' || name === 'yap') content = productPage(name, content);
    if (name.startsWith('addons/')) content = extensionPrints(name, content);
    if (name === 'downloads') content = downloadPrint(content);
    markup = markup
      .replace('data-page="home"', 'data-page="' + name + '"')
      .replace(/<title>[^<]*<\/title>/, '<title>' + page.title + ' | Mymio</title>')
      .replace(/name="description"\s+content="[^"]*"/, 'name="description" content="' + page.description + '"')
      .replace(/(<main id="main">)\s*[\s\S]*?(    <\/main>)/, (_, start, end) => start + '\n' + content + end)
      .replace(/((?:href|src|poster)=")\.\//g, '$1' + '../'.repeat(name.split('/').length));
  }

  markup = markup.replace(/<!-- print:([a-z-]+) -->/g, (_, id) => prints[id] ?? '');
  if (!markup.includes('id="motion-control"')) {
    markup = markup.replace(/<a [^>]*class="button nav-start"[^>]*>.*?<\/a>/, link =>
      '<div class="press-controls"><button type="button" id="motion-control" class="scope-switch" aria-label="Pause site animations" hidden></button>' + link + '</div>');
  }

  const origin = 'https://getmymio.github.io/';
  const canonical = origin + (name === 'home' ? '' : name + '/');
  const share = name.startsWith('lyv') || ['addons/launchpad', 'addons/trivioza'].includes(name) ? 'lyv'
    : name === 'yap' || name === 'facecast' || name.startsWith('addons/') ? 'yap' : 'home';
  const title = markup.match(/<title>([^<]+)<\/title>/)[1];
  const description = markup.match(/name="description"\s+content="([^"]*)"/)[1];
  markup = markup.replace('  </head>', `    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Mymio" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${origin}assets/share-${share}.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>`);

  if (name !== 'guides') {
    markup = markup.replace(/^    <dialog\b[\s\S]*?^    <\/dialog>\r?\n/m, '');
  }
  if (name.startsWith('lyv/')) {
    markup = markup.replace('data-destination="lyv"', 'data-destination="lyv" aria-current="location"');
  } else if (name === 'facecast' || name.startsWith('addons/')) {
    markup = markup.replace('data-destination="addons"', 'data-destination="addons" aria-current="location"');
  } else {
    markup = markup.replace('data-destination="' + name + '"', 'data-destination="' + name + '" aria-current="page"');
  }
  const enabledAssets = new Set(['editorial-motion', 'products', 'print', ...page.assets]);
  if (!enabledAssets.has('product-scenery')) enabledAssets.add('print-motion');
  if (['home', 'workflows', 'addons', 'guides', 'facecast'].includes(name)) enabledAssets.add('desk-prints');
  if (name.startsWith('addons/')) enabledAssets.add('extension-prints');
  if (name === 'downloads') enabledAssets.add('download-print');
  return markup.replace(/^    <(?:link|script)\b[^\n]*assets\/([\w-]+)\.(?:css|js)"[^\n]*\r?\n/gm,
    (line, name) => enabledAssets.has(name) ? line : '');
}
