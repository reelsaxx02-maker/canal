// clip.mjs <dir> <desde> <hasta> <salida.mp4> · vista previa rápida de un tramo (960×540, 15 fps, sin audio)
import { createRequire } from 'node:module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process';
const [dir, a, b, out, vert] = process.argv.slice(2); const W = vert ? 1080 : 1920, H = vert ? 1920 : 1080;
let chromium; for (const x of [dir, path.dirname(dir), '/root/.claude/skills/videos-explicativos-claude']) { try { ({ chromium } = createRequire(path.join(x, 'package.json'))('playwright')); break; } catch {} }
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.png': 'image/png' };
const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise((ok) => s.listen(0, ok));
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 0.5 });
await pg.goto(`http://127.0.0.1:${s.address().port}/escena.html`);
await pg.waitForFunction(() => window.__listo || window.__error, null, { timeout: 60000 });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clip-')); let i = 0;
for (let t = +a; t < +b; t += 1 / 15) { await pg.evaluate((x) => window.seek(x), t); await pg.screenshot({ path: path.join(tmp, String(i++).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 80 }); }
await br.close(); s.close();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '15', '-i', path.join(tmp, '%05d.jpg'), '-pix_fmt', 'yuv420p', '-vf', vert ? 'scale=540:960' : 'scale=960:540', out]);
fs.rmSync(tmp, { recursive: true }); console.log('✓', out, i, 'fotogramas');
