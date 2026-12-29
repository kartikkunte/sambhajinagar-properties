// Property Listing Website - Node.js server (no external packages needed)
// Run: node server.js  ->  open http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const properties = [
  { id: 1, title: '2 BHK Flat - Harmony Enclave', area: 'Sindhi Colony', type: 'Flat', price: 4200000, size: 935 },
  { id: 2, title: 'Residential Plot - Ample Advayam', area: 'Beed Bypass', type: 'Plot', price: 1800000, size: 1200 },
  { id: 3, title: '3 BHK Flat - Shubh Labh Heritage', area: 'Opp. Airport', type: 'Flat', price: 6500000, size: 950 },
  { id: 4, title: '2 BHK Row House - Bhuvi Madhurban', area: 'Beed Bypass', type: 'Row House', price: 3100000, size: 620 },
  { id: 5, title: 'Villa Plot - Urbano', area: 'Gandheli, Beed Bypass', type: 'Plot', price: 2500000, size: 1500 },
  { id: 6, title: '1 BHK Flat - Sara Vatika', area: 'Jalna Road', type: 'Flat', price: 1399000, size: 450 }
];

const enquiries = [];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  // API: list properties, with optional ?type=Flat&area=Beed filters
  if (url.pathname === '/api/properties') {
    let result = properties;
    const type = url.searchParams.get('type');
    const area = url.searchParams.get('area');
    if (type) result = result.filter(p => p.type === type);
    if (area) result = result.filter(p => p.area.toLowerCase().includes(area.toLowerCase()));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(result));
  }

  // API: submit an enquiry (POST)
  if (url.pathname === '/api/enquiry' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body || '{}');
      if (!data.name || !data.phone) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Name and phone are required' }));
      }
      enquiries.push({ ...data, at: new Date().toISOString() });
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Enquiry received. We will call you back!' }));
    });
    return;
  }

  // Serve the front-end page
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const file = path.join(__dirname, 'public', 'index.html');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(fs.readFileSync(file));
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));
