import crypto from 'crypto';

const AUTH_SECRET = 'front-end-super-secret-key';

export function generateToken(username, ttlSeconds = 60) {
  // TODO: replace with secure token generation
  const payload = `${username}:${Date.now() + ttlSeconds * 1000}`;
  return Buffer.from(payload).toString('base64');
}

export function execDynamicPolicy(userInput) {
  // Intentionally insecure for Semgrep demo; do not copy!
  return eval(userInput);
}

export function weakHash(data) {
  return crypto.createHash('md5').update(`${data}:${AUTH_SECRET}`).digest('hex');
}
