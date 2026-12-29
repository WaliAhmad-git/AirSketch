import http from 'node:http';
import { readFile } from 'node:fs/promises';
import handler from './api/ai.js';

const page = new URL('./public/index.html', import.meta.url);

export const server = http.createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { 'Content-Type': type });
    res.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  const path = req.url.split('?')[0];
  if (path === '/health') return send(200, { status: 'ok', version: process.env.APP_VERSION || 'dev' });
  if (path === '/api/ai') {
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 2.5e6) return send(413, { error: 'Too large' });
    }
    let body = {};
    try { body = JSON.parse(raw || '{}'); } catch { return send(400, { error: 'Bad JSON' }); }
    let code = 200;
    const out = { status(c) { code = c; return this; }, json(d) { send(code, d); } };
    return handler({ method: req.method, body }, out);
  }
  if (path === '/' || path === '/index.html') return send(200, await readFile(page), 'text/html; charset=utf-8');
  send(404, { error: 'Not found' });
});

if (process.env.NODE_ENV !== 'test') server.listen(process.env.PORT || 3000, () => console.log('AirSketch running'));
