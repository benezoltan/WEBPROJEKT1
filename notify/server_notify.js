/*Server-Sent Events (SSE – egyirányú stream szervertől kliensnek): 
A kliens egy normál HTTP kapcsolatot nyit (text/event-stream), amit a szerver nyitva tart, 
és ezen keresztül küldi ki az eseményeket (pl. élő hírfolyam, státuszfrissítés, AI-válasz streamelése). 
Egyszerűbb, beépített újracsatlakozással (EventSource), ha csak szerver→kliens irány kell. 

Az SSE (Server-Sent Events) azt valósítja meg, hogy a böngésző nyitva tart egy sima HTTP kapcsolatot a 
/events végponton, és amikor a szerveren történik egy változás (például POST /api/items), 
a szerver azonnal, kérés nélkül küld ki egy eseményt minden csatlakozott kliensnek.
A hagyományos HTTP kérésekkel szemben itt a válasz nem zárul le (res.end() nincs), 
hanem a szerver fokozatosan ír bele újabb eseményblokkokat.
*/

import express from 'express';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let clients = [];
let items = ['Első elem', 'Második elem'];

// SSE stream végpont a kliensnek
app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  clients.push(res);

  req.on('close', () => {
    clients = clients.filter((client) => client !== res);
  });
});

function notifyClients(eventName = 'updated') {
  for (const client of clients) {
    client.write(`event: ${eventName}\n`);
    client.write(`data: ${JSON.stringify({ at: Date.now() })}\n\n`);
  }
}

// Adatlekérés
app.get('/api/items', (req, res) => {
  res.json({ items });
});

// Példa változásra: új elem hozzáadása -> szólunk a klienseknek
app.post('/api/items', (req, res) => {
  const { name } = req.body;
  if (!name?.trim()) {
    return res.status(400).json({ error: 'Hiányzó név' });
  }

  items.push(name.trim());
  notifyClients('items_changed');
  res.status(201).json({ ok: true });
});

app.listen(3000, () => {
  console.log('Szerver fut: http://localhost:3000');
});