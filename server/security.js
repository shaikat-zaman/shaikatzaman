/* global Buffer */
import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { config } from './config.js';

const scrypt = promisify(scryptCallback);
const SESSION_TTL_SECONDS = 60 * 60 * 12;

export async function verifyPassword(password, encodedHash) {
  if (!encodedHash || !encodedHash.startsWith('scrypt$')) return false;
  const [, salt, expectedHex] = encodedHash.split('$');
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, 'hex');
  if (expected.length !== 64) return false;
  const actual = await scrypt(password, salt, 64);
  return timingSafeEqual(expected, actual);
}

export function createSession(username) {
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(JSON.stringify({ sub: username, iat: now, exp: now + SESSION_TTL_SECONDS }))
    .toString('base64url');
  const signature = createHmac('sha256', config.sessionSecret).update(payload).digest('base64url');
  return { token: `${payload}.${signature}`, expiresIn: SESSION_TTL_SECONDS };
}

export function verifySession(token) {
  if (!token || !config.sessionSecret) return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;
  const expected = createHmac('sha256', config.sessionSecret).update(payload).digest();
  let actual;
  try {
    actual = Buffer.from(signature, 'base64url');
  } catch {
    return null;
  }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.sub || !Number.isInteger(data.exp) || data.exp <= Math.floor(Date.now() / 1000)) return null;
    return { username: data.sub };
  } catch {
    return null;
  }
}

export function createPasswordHash(password) {
  const salt = randomBytes(16).toString('hex');
  return scrypt(password, salt, 64).then((key) => `scrypt$${salt}$${key.toString('hex')}`);
}
