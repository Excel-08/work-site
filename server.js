const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files from project root (index.html, CSS/, JS/, Image/)
app.use(express.static(path.join(__dirname)));

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const messagesLog = path.join(dataDir, 'messages.log');

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'name, email and message are required' });
  }

  const entry = {
    id: Date.now(),
    name: String(name).trim(),
    email: String(email).trim(),
    message: String(message).trim(),
    receivedAt: new Date().toISOString()
  };

  // Append as a JSON line for simplicity
  fs.appendFile(messagesLog, JSON.stringify(entry) + '\n', (err) => {
    if (err) {
      console.error('Failed to write message:', err);
      return res.status(500).json({ ok: false, error: 'internal_server_error' });
    }

    console.log('Received contact message:', entry);
    res.json({ ok: true, entry });
  });
});

// Simple health endpoint
app.get('/api/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});