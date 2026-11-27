#!/usr/bin/env node
// Renders assets/img/og-image.png (1200×630) from brand fonts + logo with Playwright.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const root = './';
  const html = `<!doctype html><html><head><link rel="stylesheet" href="${root}css/fonts.css"><style>
  body{margin:0;width:1200px;height:630px;background:#F1F0EC;font-family:Inter;display:flex;flex-direction:column;justify-content:space-between;padding:56px 64px;box-sizing:border-box}
  .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0A0A0A;padding-bottom:22px;font:500 18px 'JetBrains Mono';letter-spacing:.06em;text-transform:uppercase}
  img{height:46px}
  h1{font:400 128px/.86 Anton;text-transform:uppercase;margin:0;color:#0A0A0A}
  .c{display:inline-block;height:.72em;width:1.5em;border-radius:999px;vertical-align:.02em}
  .k{background:#0A0A0A}.p{background:#FF4A1C}.b{background:#1384E7}
  .foot{border-top:2px solid #0A0A0A;padding-top:20px;font:500 18px 'JetBrains Mono';letter-spacing:.06em;text-transform:uppercase;display:flex;justify-content:space-between}
  </style></head><body><div class="top"><img src="${root}img/logo-color.png"><span>We deliver unbelievable TAT.</span></div>
  <h1>We make <span class="c k"></span> videos.<br>A lot <span class="c p"></span> of them.</h1>
  <div class="foot"><span>AI-enabled video production</span><span>Execution is everything.</span></div></body></html>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const fs = require('fs'); const tmp = path.resolve('assets/_og.html'); fs.writeFileSync(tmp, html);
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); fs.unlinkSync(tmp); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'assets/img/og-image.png' }); await b.close(); console.log('assets/img/og-image.png');
})();
