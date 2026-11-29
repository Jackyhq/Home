import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number.parseInt(process.argv[2] ?? '4321', 10);
const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = process.env.PLAYWRIGHT_DIST_DIR?.trim() || 'dist';
const root = resolve(projectRoot, outputDirectory);
// Mirror the platform response headers so browser tests run under the production CSP.
const parseHeadersFile = async (path) => {
  try {
    const headers = {};
    let inGlobalBlock = false;
    for (const line of (await readFile(path, 'utf8')).split('\n')) {
      if (!line.trim() || line.trimStart().startsWith('#')) continue;
      if (!/^\s/.test(line)) {
        inGlobalBlock = line.trim() === '/*';
        continue;
      }
      if (!inGlobalBlock) continue;
      const separator = line.indexOf(':');
      headers[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    }
    return headers;
  } catch {
    return {};
  }
};
const platformHeaders = await parseHeadersFile(resolve(root, '_headers'));
const contentTypes = new Map([
  ['.avif', 'image/avif'],
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
  ['.xml', 'application/xml; charset=utf-8'],
]);

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    const requestedPath = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const filePath = resolve(root, `.${requestedPath}`);

    if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
      response.writeHead(403).end('Forbidden');
      return;
    }

    const fileStat = await stat(filePath);
    const finalPath = fileStat.isDirectory() ? resolve(filePath, 'index.html') : filePath;
    const body = await readFile(finalPath);
    response.writeHead(200, {
      ...platformHeaders,
      'Content-Type': contentTypes.get(extname(finalPath)) ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    response.end(body);
  } catch {
    try {
      const notFoundPage = await readFile(resolve(root, '404.html'));
      response.writeHead(404, { ...platformHeaders, 'Content-Type': 'text/html; charset=utf-8' });
      response.end(notFoundPage);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving ${outputDirectory} at http://127.0.0.1:${port}`);
});
