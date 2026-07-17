const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 480, height: 720 } });
  await page.goto('file://' + path.join(__dirname, 'demarcacao.html'));
  const el = await page.$('#canvas');
  await el.screenshot({ path: path.join(__dirname, 'fotos', 'foto-04-area-demarcada.jpg'), quality: 92, type: 'jpeg' });
  await browser.close();
  console.log('ok');
})();
