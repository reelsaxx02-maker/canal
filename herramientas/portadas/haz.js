if (!process.env.ESTILO_VIEJO) { console.error('ESTILO RETIRADO el 25-dic (el usuario: «demasiado infantiles»). Lee LEEME.md y usa cine.js'); process.exit(1); }
// uso: node haz.js [id…]  → miniaturas/v2-<id>.jpg (vertical 1080×1920; "fmt":"h" = 1280×720)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const { ARTE } = require('./arte.js'); global.window = global; require('../personaje/bolt.js'); const Bolt = global.Bolt || window.Bolt;
const L = JSON.parse(fs.readFileSync(__dirname + '/portadas.json')), ids = process.argv.slice(2);
const F = fs.readFileSync(path.join(process.env.HOME, '.claude/skills/videos-explicativos-claude/motor/fuentes/bricolage-700.ttf')).toString('base64');
const OUT = path.join(__dirname, '../../miniaturas');
function pagina(p) {
  const h = p.fmt === 'h', W = h ? 1280 : 1080, H = h ? 720 : 1920, cx = h ? 760 : 600, cy = h ? 370 : 1080;
  const rayos = [...Array(18)].map((_, i) => { const a = i * 20 * Math.PI / 180, b = a + .175, R = 2200; return `<path d="M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R} L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R}Z" fill="#fff" opacity=".13"/>`; }).join('');
  const maxW = h ? 560 : 960, x0 = h ? 40 : W / 2, anc = h ? 'start' : 'middle';
  const lineas = p.t.map((t, i) => ({ t, fuerte: i === p.t.length - 1 }));
  const base = h ? 150 : (p.t.length > 2 ? 168 : 200);
  let y = h ? 190 : 235, tx = '';
  for (const l of lineas) {
    const tam = Math.min(base * (l.fuerte ? 1.18 : 1), maxW / (l.t.length * .66)); y += l === lineas[0] ? tam * .55 : l.fuerte ? tam * .84 + 46 : tam * .98;
    const ww = l.t.length * tam * .64 + tam * .5;
    if (l.fuerte) tx += `<g transform="rotate(-3 ${x0} ${y})"><rect x="${h ? x0 - 14 : x0 - ww / 2}" y="${y - tam * .84}" width="${ww}" height="${tam * 1.08}" rx="${tam * .16}" fill="${p.ac}" stroke="#15151c" stroke-width="12"/><text class="m" data-w="${ww - tam * .35}" x="${h ? x0 - 14 + ww / 2 : x0}" y="${y}" font-size="${tam}" text-anchor="middle" fill="#15151c">${l.t}</text></g>`;
    else tx += `<text x="${x0}" y="${y}" font-size="${tam}" text-anchor="${anc}" fill="#fff" stroke="#15151c" stroke-width="${tam * .2}" stroke-linejoin="round" paint-order="stroke">${l.t}</text>`;
  }
  const bw = h ? 1.35 : 2.0, bx = h ? 925 : -70, by = h ? 150 : 1080;
  const arte = h ? `translate(765 390) scale(.72)` : `translate(650 1190) scale(.98)`;
  return `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Bric;src:url(data:font/ttf;base64,${F})}body{margin:0}text{font-family:Bric;font-weight:800;letter-spacing:-.01em}</style>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${Bolt.defs()}<defs>
<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${h ? 800 : 1150}"><stop offset="0" stop-color="${p.col[0]}"/><stop offset="1" stop-color="${p.col[1]}"/></radialGradient>
<pattern id="pt" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="17" cy="17" r="6" fill="#000" opacity=".13"/></pattern>
<filter id="peg" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${h ? 7 : 9}" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="b"/><feDropShadow in="b" dx="0" dy="16" stdDeviation="12" flood-color="#000" flood-opacity=".45" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>${rayos}<rect y="${H * .6}" width="${W}" height="${H * .4}" fill="url(#pt)"/>
<g filter="url(#peg)"><g transform="${arte}">${ARTE[p.arte]()}</g></g>
<g filter="url(#peg)"><g transform="translate(${bx} ${by}) scale(${bw})">${Bolt.svg({ ex: p.bolt[0], pose: p.bolt[1], habla: .6 })}</g></g>
${p.chapa ? `<rect x="36" y="34" width="${p.chapa.length * 21 + 40}" height="62" rx="31" fill="#15151c"/><text x="${56 + p.chapa.length * 10.5}" y="77" font-size="32" text-anchor="middle" fill="#fff">${p.chapa}</text>` : ''}
${tx}</svg><script>document.fonts.ready.then(()=>{document.querySelectorAll('text.m').forEach(t=>{const w=t.getComputedTextLength(),m=+t.dataset.w;if(w>m)t.setAttribute('font-size',t.getAttribute('font-size')*m/w)});document.title='ok'})</script>`;
}
(async () => {
  const b = await chromium.launch(); const T = L.filter(p => !ids.length || ids.includes(p.id));
  await Promise.all([0, 1, 2].map(async k => { for (let i = k; i < T.length; i += 3) { const p = T[i], h = p.fmt === 'h'; const g = await b.newPage({ viewport: { width: h ? 1280 : 1080, height: h ? 720 : 1920 } }); await g.setContent(pagina(p)); await g.waitForFunction(() => document.title === 'ok'); await g.screenshot({ path: `${OUT}/v2-${p.id}.jpg`, type: 'jpeg', quality: 90 }); await g.close(); } }));
  await b.close(); console.log('hechas', T.length);
})();
