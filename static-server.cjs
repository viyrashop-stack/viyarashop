const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, 'dist');
const mime = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', ico: 'image/x-icon' };

http.createServer((request, response) => {
  const requested = decodeURIComponent(request.url.split('?')[0]);
  let file = path.join(root, requested === '/' ? 'index.html' : requested);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, 'index.html');
  const extension = path.extname(file).slice(1);
  response.writeHead(200, { 'Content-Type': mime[extension] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
}).listen(4173, '0.0.0.0');
