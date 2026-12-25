// Portada de cine: foto realista oscura + titular sobrio. uso: node cine.js [id…]  (lee cine.json, fotos/<id>.*) → miniaturas/v3-<id>.jpg
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const L = JSON.parse(fs.readFileSync(__dirname + '/cine.json')), ids = process.argv.slice(2);
const F = fs.readFileSync(path.join(process.env.HOME, '.claude/skills/videos-explicativos-claude/motor/fuentes/bricolage-700.ttf')).toString('base64');
const pag = p => { const h = p.fmt === 'h', W = h ? 1280 : 1080, H = h ? 720 : 1920;
  const f = fs.readdirSync(__dirname + '/fotos').find(x => x.startsWith(p.id + '.')), img = fs.readFileSync(__dirname + '/fotos/' + f).toString('base64');
  const lin = p.t.map((t, i) => `<div class="l${i === p.f ? ' f' : ''}"><span>${t}</span></div>`).join('');
  return `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:B;src:url(data:font/ttf;base64,${F})}*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#000;font-family:B;color:#fff}
img{width:100%;height:100%;object-fit:cover;position:absolute}
.s{position:absolute;inset:0;background:${h ? 'linear-gradient(90deg,rgba(0,0,0,.88),rgba(0,0,0,.45) 45%,transparent 66%)' : 'linear-gradient(180deg,rgba(0,0,0,.86),rgba(0,0,0,.5) 28%,transparent 48%)'}}
.t{position:absolute;${h ? 'left:56px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center' : 'left:80px;right:80px;top:210px'}}
.l{line-height:1;margin-bottom:${h ? 10 : 14}px;text-shadow:0 4px 28px #000}.l span{white-space:nowrap;display:inline-block}.f{color:#ffc02e}</style>
<img src="data:image/webp;base64,${img}"><div class="s"></div><div class="t">${lin}</div>
<script>document.fonts.ready.then(()=>{const m=${h ? 620 : 920};document.querySelectorAll('.l span').forEach(s=>{s.style.fontSize='100px';s.parentNode.style.fontSize='100px';const z=Math.min(${h ? 124 : 176},100*m/s.offsetWidth);s.style.fontSize=z+'px';s.parentNode.style.fontSize=z+'px'});document.title='ok'})</script>`; };
(async () => { const b = await chromium.launch(); for (const p of L.filter(p => !ids.length || ids.includes(p.id))) { const h = p.fmt === 'h', g = await b.newPage({ viewport: { width: h ? 1280 : 1080, height: h ? 720 : 1920 } }); await g.setContent(pag(p)); await g.waitForFunction(() => document.title === 'ok'); await g.screenshot({ path: path.join(__dirname, `../../miniaturas/v3-${p.id}.jpg`), type: 'jpeg', quality: 90 }); await g.close(); } await b.close(); })();
