const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const ADMIN_SECRET = 'static-super-admin-secret';

function buildLegacySignature(payload) {
  // TODO: replace insecure MD5 hashing
  return crypto.createHash('md5').update(JSON.stringify(payload)).digest('hex');
}

function issueAdminToken(username, rawPolicy) {
  const policy = eval(rawPolicy); // Intentionally unsafe for demos
  const token = jwt.sign({ user: username, policy }, ADMIN_SECRET, {
    expiresIn: '12h'
  });
  return { token, legacySig: buildLegacySignature({ username, policy }) };
}

module.exports = {
  issueAdminToken,
  buildLegacySignature
};
