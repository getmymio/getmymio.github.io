import { cp, lstat, mkdir, realpath, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { project, publicFiles } from './public-files.mjs';
import { pageNames, renderPage } from './pages.mjs';

const root = await realpath(project);
const destination = path.join(root, '_site');

for (const file of publicFiles) {
  await lstat(path.join(root, file));
}

const previous = await lstat(destination).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
});
if (previous) {
  if (!previous.isDirectory() || (await realpath(destination)) !== destination) {
    throw new Error('The _site output path must be a directory inside the website project.');
  }
  await rm(destination, { recursive: true, force: true });
}

await mkdir(destination);
for (const file of publicFiles.filter((name) => name !== 'index.html')) {
  await cp(path.join(root, file), path.join(destination, file), {
    recursive: true,
    filter: async (source) => {
      if ((await lstat(source)).isSymbolicLink()) {
        throw new Error(`A public asset must be a regular file or directory: ${source}`);
      }
      return true;
    },
  });
}
await writeFile(path.join(destination, 'index.html'), await renderPage('home'));
for (const page of pageNames) {
  const directory = path.join(destination, page);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), await renderPage(page));
}
// Keep old guide and demo bookmarks working under root and project Pages URLs.
for (const [file,target] of [['lyv/games/borrowed-walls/index.html','../empty-saddle/'],
  ['assets/games/borrowed-walls/play.html','../empty-saddle/play.html']]) {
  const redirect = path.join(destination, file);
  await mkdir(path.dirname(redirect), {recursive: true});
  await writeFile(redirect, `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=${target}"><title>The Empty Saddle</title></head>
<body><a href="${target}">Open The Empty Saddle</a></body></html>`);
}
await writeFile(path.join(destination, '.nojekyll'), '');
console.log(`GitHub Pages files are ready in ${destination}`);
