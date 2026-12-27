// Tiny static server for previewing the homepage locally.
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
// The live site's security headers, read from vercel.json, so anything they block shows up here first.
const headers = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8')).headers[0].headers;
http.createServer((req, res) => {
  headers.forEach(h => res.setHeader(h.key, h.value));
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]); } catch { p = '\0'; }
  if (p.includes('\0')) { res.writeHead(400); return res.end('bad address'); } // a broken address gets an error, not a crash
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  // A folder without its trailing slash (e.g. /style-guide) redirects to it, as static hosts do.
  const q = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  if (!p.endsWith('/') && fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    res.writeHead(301, { Location: p + '/' + q }); return res.end();
  }
  // A page's clean URL with a slash (e.g. /menu/) redirects to the clean URL, so its relative paths resolve.
  const bare = req.url.split('?')[0];
  if (bare.length > 1 && bare.endsWith('/') && !fs.existsSync(path.join(root, bare)) && fs.existsSync(path.join(root, bare.slice(0, -1) + '.html'))) {
    res.writeHead(301, { Location: bare.slice(0, -1) + q }); return res.end();
  }
  // A clean URL (e.g. /menu) serves the matching .html page, as static hosts with clean URLs do.
  const page = !path.extname(f) && !fs.existsSync(f) && fs.existsSync(f + '.html') ? f + '.html' : f;
  fs.readFile(page, (err, data) => {
    // Anything missing gets the 404 page, with a 404 status, as static hosts do.
    if (err) return fs.readFile(path.join(root, '404.html'), (gone, html) => {
      res.writeHead(404, { 'Content-Type': gone ? 'text/plain' : types['.html'], 'Cache-Control': 'no-store' });
      res.end(gone ? 'not found' : html);
    });
    res.writeHead(200, { 'Content-Type': types[path.extname(page)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(8737, '127.0.0.1');
