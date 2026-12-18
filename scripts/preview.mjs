import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 4173);
const BASE_PATH = (() => {
  let b = process.env.PREVIEW_BASE_PATH || '/';
  if (!b.startsWith('/')) b = '/' + b;
  if (!b.endsWith('/')) b += '/';
  return b;
})();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

export function createStaticServer(distDir = DIST, basePath = BASE_PATH) {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (basePath !== '/') {
      if (!pathname.startsWith(basePath)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        const f404 = path.join(distDir, '404.html');
        res.end(fs.existsSync(f404) ? fs.readFileSync(f404) : '404 Not Found');
        return;
      }
      pathname = '/' + pathname.slice(basePath.length);
    }

    let target = path.join(distDir, pathname);
    if (pathname.endsWith('/')) {
      target = path.join(target, 'index.html');
    } else if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, 'index.html');
    }

    const resolved = path.resolve(target);
    if (!resolved.startsWith(path.resolve(distDir)) || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      const f404 = path.join(distDir, '404.html');
      res.end(fs.existsSync(f404) ? fs.readFileSync(f404) : '404 Not Found');
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(resolved).pipe(res);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const srv = createStaticServer(DIST, BASE_PATH);
  srv.listen(PORT, '127.0.0.1', () => {
    console.log(`Serving dist/ at http://127.0.0.1:${PORT}${BASE_PATH}`);
  });
}
