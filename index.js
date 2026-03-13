const http = require('http');
const fs = require('fs');
const path = require('path');
const processor = require('./processor');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:3000');

  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
    const filePath = path.join(__dirname, 'public', 'index.html');
    fs.readFile(filePath, 'utf8', (error, data) => {
      if (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error al cargar index.html');
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/style.css') {
    const filePath = path.join(__dirname, 'public', 'style.css');
    fs.readFile(filePath, 'utf8', (error, data) => {
      if (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error al cargar style.css');
      }
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/script.js') {
    const filePath = path.join(__dirname, 'public', 'script.js');
    fs.readFile(filePath, 'utf8', (error, data) => {
      if (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error al cargar script.js');
      }
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(data);
    });
    return;
  }

  processor(req, res);
});

server.listen(3000, () => {
  console.log('Servidor encendido en http://127.0.0.1:3000');
});
