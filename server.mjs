import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { handleApiRequest } from './src/router.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load local .env
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      const k = trimmed.slice(0, idx).trim();
      const v = trimmed.slice(idx + 1).trim();
      if (!(k in process.env)) process.env[k] = v;
    }
  }
}

const PORT = Number(process.env.PORT || 8787);

const MIME_MAP = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  try {
    const fullUrl = `http://${req.headers.host || 'localhost'}${req.url}`;
    const urlObj = new URL(fullUrl);
    const pathname = urlObj.pathname;

    if (pathname.startsWith('/api/')) {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const bodyBuf = Buffer.concat(chunks);

      const webReq = new Request(fullUrl, {
        method: req.method,
        headers: req.headers,
        body: ['GET', 'HEAD'].includes(req.method) ? undefined : bodyBuf,
      });

      const localCtx = { waitUntil: (p) => Promise.resolve(p).catch(() => {}) };
      const webResp = await handleApiRequest(webReq, process.env, localCtx);
      const respHeaders = {};
      webResp.headers.forEach((v, k) => {
        respHeaders[k] = v;
      });
      const respBuf = Buffer.from(await webResp.arrayBuffer());
      res.writeHead(webResp.status, respHeaders);
      return res.end(respBuf);
    }

    const pubDir = path.join(__dirname, 'public');
    const relPath = pathname === '/' ? '/index.html' : pathname;
    const safePath = path.normalize(path.join(pubDir, relPath));
    if (!safePath.startsWith(pubDir) || !fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(fs.readFileSync(path.join(pubDir, 'index.html')));
    }

    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_MAP[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    return res.end(fs.readFileSync(safePath));
  } catch (err) {
    console.error('[Server Error]', err);
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, message: err.message }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🧠 PocketBrain-OS 个人全维知识库已启动！`);
  console.log(`   💻 本机访问: http://localhost:${PORT}`);
  console.log(`   ⚡ 快捷呼出: http://localhost:${PORT}/?capture=1`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`   📱 局域网访问: http://${net.address}:${PORT}`);
      }
    }
  }
});
