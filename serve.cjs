const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const host = '127.0.0.1';
const port = Number(process.argv[2] || 8000);
const calculator = path.join(__dirname, 'index.html');

http.createServer(async (request, response) => {
  const route = request.url.split('?')[0];
  if (route !== '/' && route !== '/index.html' && route !== '/calculator.html') {
    response.writeHead(404).end('Not found');
    return;
  }

  try {
    const html = await readFile(calculator);
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
  } catch {
    response.writeHead(500).end('Unable to read index.html');
  }
}).listen(port, host, () => {
  console.log(`Pocket Calc is running at http://${host}:${port}/`);
});
