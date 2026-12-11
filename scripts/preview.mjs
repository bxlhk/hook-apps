import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4173);
const notFound = await readFile(join(dist, '404.html'));
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
};

const server = createServer(async (request, response) => {
  function send(status, type, body, headers = {}) {
    response.writeHead(status, { 'Content-Type': type, ...headers });
    response.end(request.method === 'HEAD' ? undefined : body);
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    send(405, 'text/plain; charset=utf-8', 'Method Not Allowed', { Allow: 'GET, HEAD' });
    return;
  }

  try {
    const url = new URL(request.url, `http://${host}`);
    const path = decodeURIComponent(url.pathname);
    if (path.includes('\\') || path.includes('\0') || path.split('/').some((part) => part.startsWith('.'))) {
      send(404, contentTypes['.html'], notFound);
      return;
    }
    let file = path;
    if (path.endsWith('/')) file += 'index.html';
    else if (!extname(path)) file += '.html';
    const body = await readFile(join(dist, file));
    if (path.endsWith('.html') && path !== '/404.html') {
      const location = url.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '') + url.search;
      send(308, contentTypes['.html'], '', { Location: location });
      return;
    }
    const type = contentTypes[extname(file).toLowerCase()] ?? 'application/octet-stream';
    send(path === '/404.html' ? 404 : 200, type, body);
  } catch (error) {
    if (error instanceof URIError || error.code === 'ERR_INVALID_URL') {
      send(400, 'text/plain; charset=utf-8', 'Bad Request');
    } else if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) {
      send(404, contentTypes['.html'], notFound);
    } else {
      console.error(error);
      send(500, 'text/plain; charset=utf-8', 'Internal Server Error');
    }
  }
});

server.on('error', (error) => {
  console.error(`预览启动失败：${error.message}`);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log(`本地预览：http://${host}:${server.address().port}/`);
});
