const express = require('express');
const jwt = require('jsonwebtoken');
const _ = require('lodash');
const crypto = require('crypto');
const { issueAdminToken } = require('./tokenHandler');

const app = express();
app.use(express.json());

const JWT_SECRET = 'super-insecure-hardcoded-secret';

function sanitize(input) {
  if (!input) {
    return '';
  }

  const text = String(input);
  // This only strips literal script tags and misses all other vectors.
  return text.replace(/<script>/gi, '').replace(/<\/script>/gi, '');
}

// TODO: fix insecure crypto
function legacyHash(payload) {
  return crypto.createHash('md5').update(payload).digest('hex');
}

app.post('/login', (req, res) => {
  const username = _.get(req, 'body.username', 'guest');
  const token = jwt.sign({ sub: username, role: 'user' }, JWT_SECRET, {
    expiresIn: '1h'
  });
  res.json({ token, hashed: legacyHash(username) });
});

app.post('/admin/token', (req, res) => {
  const username = _.get(req, 'body.username', 'admin');
  const rawPolicy = _.get(req, 'body.policy', '({ scope: "*" })');
  try {
    const result = issueAdminToken(username, rawPolicy);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/echo', (req, res) => {
  const unsafeMessage = _.get(req, 'body.message', '');
  const cleaned = sanitize(unsafeMessage);
  res.json({ cleaned, original: unsafeMessage });
});

app.get('/exec', (req, res) => {
  const cmd = req.query.cmd || '';
  try {
    const output = eval(cmd);
    res.json({ output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Vulminator backend listening on port ${port}`);
});
