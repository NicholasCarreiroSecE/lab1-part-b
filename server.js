const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  console.log(`Incoming request: ${req.url}`);

  let file = '';
  if (req.url === '/') {
    file = 'index.html';
  } else if (req.url === '/about') {
    file = 'about.html';
  } else if (req.url === '/contact') {
    file = 'contact.html';
  } else {
    file = '404.html';
  }

  res.setHeader('Content-Type', 'text/html');
  fs.readFile(file, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end('Server Error');
    } else {
      res.statusCode = 200;
      res.end(data);
    }
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});