// node foto.js <proyecto>/portada.html <salida.jpg> [ancho alto] · portada con los personajes del formato nuevo
const { chromium } = require('playwright'), path = require('path');
(async () => { const [h, o, w = 1080, a = 1920] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: +a } });
  await p.goto('file://' + path.resolve(h)); await p.waitForFunction(() => document.title === 'ok', null, { timeout: 30000 }); await p.screenshot({ path: o, type: 'jpeg', quality: 90 }); await b.close(); })();
