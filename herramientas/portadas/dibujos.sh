#!/bin/bash
# bash dibujos.sh 030 034 … → miniaturas/d-<n>.jpg (portadas DIBUJADAS para los vídeos antiguos; datos en dibujos.html, objeto X)
cd "$(dirname "$0")"; sed 's#"motor/#"/root/.claude/skills/videos-explicativos-claude/motor/#g' dibujos.html > pa.html
cat > d.js <<'J'
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(); for (const n of process.argv.slice(2)) { const h = n === '120', p = await b.newPage({ viewport: { width: h ? 1920 : 1080, height: h ? 1080 : 1920 } }); p.on('pageerror', (e) => console.log(n, e.message)); await p.goto('file://' + path.resolve('pa.html') + '#' + n); await p.waitForFunction(() => document.title === 'ok', null, { timeout: 15000 }); await p.screenshot({ path: `../../miniaturas/d-${n}.jpg`, type: 'jpeg', quality: 90 }); console.log('ok', n); } await b.close(); })();
J
node d.js "$@"; rm -f pa.html d.js
