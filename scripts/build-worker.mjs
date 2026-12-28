import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

const routerSrc = fs
  .readFileSync(path.join(rootDir, 'src/router.mjs'), 'utf8')
  .replace(/^export\s+/gm, '');

const indexHtml = fs.readFileSync(path.join(rootDir, 'public/index.html'), 'utf8');
const manifestJson = fs.readFileSync(path.join(rootDir, 'public/manifest.json'), 'utf8');
const iconSvg = fs.readFileSync(path.join(rootDir, 'public/icon.svg'), 'utf8');
const iconLightSvg = fs.readFileSync(path.join(rootDir, 'public/icon-light.svg'), 'utf8');
const swJs = fs.readFileSync(path.join(rootDir, 'public/sw.js'), 'utf8');

const workerBundle = `// Auto-generated Cloudflare Pages (_worker.js) & Workers bundle for PocketBrain-OS
const INDEX_HTML = ${JSON.stringify(indexHtml)};
const STATIC_ASSETS = {
  '/': { body: INDEX_HTML, ct: 'text/html; charset=utf-8' },
  '/index.html': { body: INDEX_HTML, ct: 'text/html; charset=utf-8' },
  '/manifest.json': { body: ${JSON.stringify(manifestJson)}, ct: 'application/json; charset=utf-8' },
  '/icon.svg': { body: ${JSON.stringify(iconSvg)}, ct: 'image/svg+xml' },
  '/icon-light.svg': { body: ${JSON.stringify(iconLightSvg)}, ct: 'image/svg+xml' },
  '/sw.js': { body: ${JSON.stringify(swJs)}, ct: 'application/javascript; charset=utf-8' },
};

${routerSrc}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    if (pathname.startsWith('/api/')) {
      return handleApiRequest(request, env, ctx);
    }
    const asset = STATIC_ASSETS[pathname] || STATIC_ASSETS['/index.html'];
    return new Response(asset.body, {
      headers: {
        'Content-Type': asset.ct,
        'Cache-Control': pathname === '/' || pathname === '/sw.js' || pathname.endsWith('.html') ? 'no-cache' : 'public, max-age=3600',
      },
    });
  }
};
`;

const distDir = path.join(rootDir, 'dist');
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'worker.mjs'), workerBundle);

const pagesDir = path.join(rootDir, 'pages-dist');
fs.mkdirSync(pagesDir, { recursive: true });
fs.writeFileSync(path.join(pagesDir, '_worker.js'), workerBundle);
for (const file of ['index.html', 'manifest.json', 'icon.svg', 'icon-light.svg', 'sw.js']) {
  fs.copyFileSync(path.join(rootDir, 'public', file), path.join(pagesDir, file));
}

console.log('✅ Built dist/worker.mjs and pages-dist/_worker.js successfully.');
