// Simple mock server for /api/categorise
// Run with: node mock-server.js

const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // CORS
  const allowed = '*';
  res.setHeader('Access-Control-Allow-Origin', allowed);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === '/api/categorise' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const text = (parsed.todoText || '').toLowerCase();

        // very small rule-based mock categorizer
        let category = 'General';
        if (/\bbuy\b|\bpurchase\b|\bshopping\b/.test(text)) category = 'Shopping';
        else if (/\bmeeting\b|\bwork\b|\bproject\b/.test(text)) category = 'Work';
        else if (/\bcall\b|\bemail\b|\bcontact\b/.test(text)) category = 'Personal';
        else if (/\bclean\b|\bhouse\b|\brepair\b/.test(text)) category = 'Household';
        else if (/\brun\b|\bexercise\b|\bdoctor\b/.test(text)) category = 'Health';

        res.setHeader('Content-Type', 'application/json');
        res.writeHead(200);
        res.end(JSON.stringify({ category }));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Bad request' }));
      }
    });
    return;
  }

  // Otherwise return 404 for API paths
  if (req.url.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Not Found' }));
    return;
  }

  // Simple response for root
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Mock server running');
});

server.listen(port, () => {
  console.log(`Mock server listening on http://localhost:${port}`);
});
