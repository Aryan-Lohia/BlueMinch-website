#!/usr/bin/env node
// Local static server that mimics GitHub Pages project hosting under /BlueMinch-website/.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.env.OUT || '_site'), BASE = process.env.BASE || '/BlueMinch-website/', PORT = +process.env.PORT || 8080;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.mp4': 'video/mp4', '.webm': 'video/webm', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/' || u === BASE.slice(0, -1)) { res.writeHead(302, { Location: BASE }); return res.end(); }
  if (!u.startsWith(BASE)) return send404();
  let f = path.join(ROOT, u.slice(BASE.length));
  if (!f.startsWith(ROOT)) return send404();
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!u.endsWith('/')) { res.writeHead(301, { Location: u + '/' }); return res.end(); }
    f = path.join(f, 'index.html');
  }
  if (!fs.existsSync(f)) return send404();
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
  function send404() { res.writeHead(404, { 'Content-Type': types['.html'] }); fs.createReadStream(path.join(ROOT, '404.html')).pipe(res); }
});
server.listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}${BASE}`));
module.exports = server;
