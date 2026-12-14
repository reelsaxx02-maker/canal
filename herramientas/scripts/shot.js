const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 800 }, deviceScaleFactor: +process.argv[3] || 1 });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(400);
  await p.screenshot({ path: process.argv[4], fullPage: true }); await b.close(); })();
