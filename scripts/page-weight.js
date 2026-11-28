const { chromium } = require('playwright');
const paths = ['', 'solutions/', 'solutions/ai-video-ads/', 'solutions/ai-microdrama/', 'solutions/white-label-video-production/', 'solutions/ugc-content/', 'solutions/podcast-editing/', 'solutions/influencer-marketing/', 'work/', 'about/', 'infrastructure/', 'academy/', 'careers/', 'enquire/', 'contact/', 'privacy-policy/', 'terms-and-conditions/', '404.html'];
(async () => { const b = await chromium.launch(); const out = [];
for (const [w, vp] of [[1440, 'desktop'], [390, 'mobile']]) for (const p of paths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } }); const pg = await ctx.newPage();
  let bytes = 0, img = 0, vid = 0; const fn = async (r) => { try { const len = (await r.body()).length; bytes += len; if (/\.(webp|avif|png|jpg)$/.test(r.url())) img += len; if (/\.mp4$/.test(r.url())) vid += len; } catch (e) {} };
  pg.on('response', fn);
  await pg.goto((process.env.BASE || 'http://localhost:8080/BlueMinch-website/') + p, { waitUntil: 'networkidle' });
  const initial = bytes;
  await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } });
  await pg.waitForLoadState('networkidle'); await pg.waitForTimeout(300);
  out.push([vp, '/' + p, (initial / 1024).toFixed(0), (bytes / 1024).toFixed(0), (img / 1024).toFixed(0), (vid / 1024).toFixed(0)]); await ctx.close();
}
console.log('| Viewport | Page | Initial load KB | Fully scrolled KB | of which images KB | of which video KB |\n|---|---|---|---|---|---|');
out.forEach(r => console.log('| ' + r.join(' | ') + ' |')); await b.close(); })();
