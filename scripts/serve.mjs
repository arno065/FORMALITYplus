import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const port = Number(process.env.PORT ?? 3000);
const formats = {
  '.apk': 'application/vnd.android.package-archive',
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.ttf': 'font/ttf', '.ico': 'image/x-icon',
};

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    let file = resolve(root, '.' + decodeURIComponent(pathname));
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(403).end();
      return;
    }
    const asset = await stat(file).catch(() => undefined);
    if (!asset?.isFile()) {
      if (extname(file)) {
        response.writeHead(404).end();
        return;
      }
      file = resolve(root, 'index.html');
      await stat(file);
    }
    response.writeHead(200, {
      'Content-Type': formats[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch {
    response.writeHead(500).end();
  }
}).listen(port, '0.0.0.0', () => console.log(`FORMALITY+ écoute sur le port ${port}`));
