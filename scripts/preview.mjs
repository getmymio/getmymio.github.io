import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { project, publicFiles } from './public-files.mjs';
import { pageNames, renderPage } from './pages.mjs';

const root = await realpath(project);
const port = Number(process.env.PORT ?? '4173');
const projectPrefix = '/mymio-web/';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
};

const server = createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === projectPrefix.slice(0, -1)) {
      response.writeHead(308, { Location: projectPrefix }).end();
      return;
    }
    const relative = pathname.startsWith(projectPrefix)
      ? pathname.slice(projectPrefix.length)
      : pathname.slice(1);
    const directory = relative.replace(/\/(?:index\.html)?$/, '');
    if (directory === 'lyv/games/borrowed-walls' || directory === 'assets/games/borrowed-walls/play.html') {
      response.writeHead(308, {Location: url.pathname.replace('/borrowed-walls', '/empty-saddle') + url.search}).end();
      return;
    }
    const page = !relative || relative === 'index.html'
      ? 'home'
      : pageNames.includes(directory) ? directory : null;
    if (page) {
      if (relative && relative === directory) {
        response.writeHead(308, { Location: pathname + '/' + url.search }).end();
        return;
      }
      const html = await renderPage(page);
      response.writeHead(200, {
        'Content-Type': types['.html'],
        'Cache-Control': 'no-store',
      }).end(request.method === 'HEAD' ? undefined : html);
      return;
    }
    const filename = relative || 'index.html';
    if (!publicFiles.includes(filename) && !filename.startsWith('assets/')) {
      response.writeHead(404).end();
      return;
    }
    if (filename.includes('\\') || filename.split('/').includes('..') || filename.includes(':')) {
      response.writeHead(400).end();
      return;
    }
    const target = await realpath(path.join(root, filename));
    const resolved = path.relative(root, target).split(path.sep).join('/');
    const file = await stat(target);
    if (
      (!publicFiles.includes(resolved) && !resolved.startsWith('assets/')) ||
      !file.isFile()
    ) {
      response.writeHead(404).end();
      return;
    }
    const type = types[path.extname(target).toLowerCase()] || 'application/octet-stream';
    const headers = {
      'Content-Type': type,
      'Content-Length': file.size,
      'Cache-Control': 'no-store',
    };
    // A browser requests a single byte range when seeking or changing camera layouts.
    let range;
    if (type.startsWith('video/')) {
      headers['Accept-Ranges'] = 'bytes';
      const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
      if (request.method === 'GET' && match && (match[1] || match[2])) {
        const start = match[1] ? Number(match[1]) : Math.max(0, file.size - Number(match[2]));
        const end = match[1] && match[2] ? Math.min(file.size - 1, Number(match[2])) : file.size - 1;
        if (start > end) {
          response.writeHead(416, { 'Content-Range': `bytes */${file.size}` }).end();
          return;
        }
        headers['Content-Range'] = `bytes ${start}-${end}/${file.size}`;
        headers['Content-Length'] = end - start + 1;
        range = { start, end };
      }
    }
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === 'HEAD') response.end();
    else {
      const stream = createReadStream(target, range);
      response.once('close', () => stream.destroy());
      stream.on('error', () => response.destroy()).pipe(response);
    }
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 404).end();
  }
});
server.on('error', (error) => {
  console.error(
    error.code === 'EADDRINUSE'
      ? `Port ${port} is in use. Set PORT to an available port.`
      : error.message,
  );
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}`;
  console.log(`Local preview  ${url}/\nProject Pages   ${url}${projectPrefix}`);
});
