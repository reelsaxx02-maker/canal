import { createRequire } from 'node:module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [dir, t, out] = process.argv.slice(2);
let chromium; for (const b of [dir, path.dirname(dir), '/root/.claude/skills/videos-explicativos-claude']) { try { ({ chromium } = createRequire(path.join(b, 'package.json'))('playwright')); break; } catch {} }
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.png': 'image/png' };
const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise((ok) => s.listen(0, ok));
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
await pg.goto(`http://127.0.0.1:${s.address().port}/escena.html`);
await pg.waitForFunction(() => window.__listo || window.__error, null, { timeout: 60000 });
await pg.evaluate((x) => window.seek(x), +t);
await pg.addStyleTag({ content: '#subs,#titular,[id^="cBib"],[id^="cHis"],[id^="cHip"],#barraP{display:none!important}' });
await pg.evaluate((x) => window.seek(x), +t);
await pg.screenshot({ path: out }); await br.close(); s.close();
