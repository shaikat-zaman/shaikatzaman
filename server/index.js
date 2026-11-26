/* global process */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import path from 'node:path';
import { config } from './config.js';
import { initializeDatabase, pool } from './db.js';
import { createSession, verifyPassword, verifySession } from './security.js';

const app = express();
const api = express.Router();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'frame-src': ["'self'", 'https://www.google.com', 'https://www.youtube-nocookie.com'],
      'img-src': ["'self'", 'data:', 'https:'],
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
      'connect-src': ["'self'", 'https:'],
    },
  },
}));
app.use(cors({
  origin(origin, callback) {
    if (!origin || config.frontendOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,
}));
app.use(express.json({ limit: '24kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages have been sent from this network. Please try again later.' },
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again later.' },
});

function requireAdmin(req, res, next) {
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  const session = verifySession(token);
  if (!session || session.username !== config.adminUsername) {
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
  req.admin = session;
  return next();
}

function text(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function validateHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return ['https:', 'http:'].includes(parsed.protocol) && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function validateSocial(body) {
  const label = text(body?.label, 80);
  const url = text(body?.url, 2048);
  const icon = text(body?.icon, 30).toLowerCase() || 'globe';
  const sortOrder = Number.isInteger(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0;
  const allowedIcons = new Set(['github', 'linkedin', 'youtube', 'facebook', 'instagram', 'globe', 'link', 'x']);
  if (label.length < 2) return { error: 'Enter a social link name with at least 2 characters.' };
  if (!validateHttpUrl(url)) return { error: 'Enter a valid http or https URL.' };
  if (!allowedIcons.has(icon)) return { error: 'Choose a supported icon.' };
  return { value: { label, url, icon, sortOrder: Math.max(-1000, Math.min(1000, sortOrder)) } };
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

api.post('/contact', contactLimiter, async (req, res, next) => {
  try {
    const name = text(req.body?.name, 120);
    const email = text(req.body?.email, 254).toLowerCase();
    const reason = text(req.body?.reason, 60);
    const projectType = text(req.body?.projectType, 60);
    const message = text(req.body?.message, 5000);
    const allowedReasons = new Set(['project', 'job', 'research', 'consultation', 'general']);
    const allowedProjectTypes = new Set(['web-development', 'frontend', 'backend-api', 'ai-automation', 'research', 'ui-ux', 'other', 'not-sure']);
    const services = Array.isArray(req.body?.services)
      ? [...new Set(req.body.services.map((item) => text(item, 50)).filter(Boolean))].slice(0, 10)
      : [];

    if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (!allowedReasons.has(reason)) return res.status(400).json({ error: 'Please choose what you would like to discuss.' });
    if (!allowedProjectTypes.has(projectType)) return res.status(400).json({ error: 'Please choose a project type.' });
    if (message.length < 15) return res.status(400).json({ error: 'Please add a little more detail (at least 15 characters).' });

    const [result] = await pool.execute(
      `INSERT INTO contact_messages (name, email, reason, project_type, services, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, reason, projectType, JSON.stringify(services), message],
    );
    return res.status(201).json({ id: result.insertId, message: 'Thanks. Your message has been sent.' });
  } catch (error) {
    return next(error);
  }
});

api.get('/social-links', async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, label, url, icon FROM social_links
       WHERE is_active = 1 ORDER BY sort_order ASC, id ASC`,
    );
    res.json({ items: rows });
  } catch (error) {
    next(error);
  }
});

api.post('/admin/login', loginLimiter, async (req, res) => {
  const username = text(req.body?.username, 80);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!config.adminPasswordHash || !config.sessionSecret || config.sessionSecret.length < 32) {
    return res.status(503).json({ error: 'Admin login is not configured. Add ADMIN_PASSWORD_HASH and SESSION_SECRET to the server environment.' });
  }
  const usernameMatches = username === config.adminUsername;
  const passwordMatches = await verifyPassword(password, config.adminPasswordHash);
  if (!usernameMatches || !passwordMatches) {
    return res.status(401).json({ error: 'The username or password is incorrect.' });
  }
  return res.json({ ...createSession(username), username });
});

api.get('/admin/me', requireAdmin, (req, res) => {
  res.json({ username: req.admin.username });
});

api.get('/admin/overview', requireAdmin, async (_req, res, next) => {
  try {
    const [[messageStats]] = await pool.query(`
      SELECT COUNT(*) AS total,
             SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) AS unread,
             SUM(CASE WHEN DATE(created_at) = CURDATE() THEN 1 ELSE 0 END) AS today
      FROM contact_messages
    `);
    const [[socialStats]] = await pool.query('SELECT COUNT(*) AS total FROM social_links WHERE is_active = 1');
    res.json({ messages: messageStats, socialLinks: socialStats.total });
  } catch (error) {
    next(error);
  }
});

api.get('/admin/messages', requireAdmin, async (req, res, next) => {
  try {
    const search = text(req.query.search, 120);
    const status = text(req.query.status, 10);
    const page = Math.max(1, Math.min(1000, Number.parseInt(req.query.page, 10) || 1));
    const pageSize = 30;
    const where = [];
    const values = [];
    if (search) {
      where.push('(name LIKE ? OR email LIKE ? OR message LIKE ?)');
      values.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (status === 'unread') where.push('is_read = 0');
    if (status === 'read') where.push('is_read = 1');
    const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const [[count]] = await pool.execute(`SELECT COUNT(*) AS total FROM contact_messages ${clause}`, values);
    const [items] = await pool.execute(
      `SELECT id, name, email, reason, project_type AS projectType, services, message,
              is_read AS isRead, created_at AS createdAt
       FROM contact_messages ${clause}
       ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...values, pageSize, (page - 1) * pageSize],
    );
    const normalized = items.map((item) => ({
      ...item,
      id: Number(item.id),
      isRead: Boolean(item.isRead),
      services: typeof item.services === 'string' ? JSON.parse(item.services) : (item.services || []),
    }));
    res.json({ items: normalized, page, pageSize, total: count.total });
  } catch (error) {
    next(error);
  }
});

api.patch('/admin/messages/:id/read', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid message ID.' });
    const isRead = Boolean(req.body?.isRead);
    const [result] = await pool.execute('UPDATE contact_messages SET is_read = ? WHERE id = ?', [isRead ? 1 : 0, id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Message not found.' });
    res.json({ message: 'Message updated.' });
  } catch (error) {
    next(error);
  }
});

api.delete('/admin/messages/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid message ID.' });
    const [result] = await pool.execute('DELETE FROM contact_messages WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Message not found.' });
    res.json({ message: 'Message deleted.' });
  } catch (error) {
    next(error);
  }
});

api.get('/admin/social-links', requireAdmin, async (_req, res, next) => {
  try {
    const [items] = await pool.query(
      `SELECT id, label, url, icon, sort_order AS sortOrder, is_active AS isActive
       FROM social_links ORDER BY sort_order ASC, id ASC`,
    );
    res.json({ items: items.map((item) => ({ ...item, id: Number(item.id), isActive: Boolean(item.isActive) })) });
  } catch (error) {
    next(error);
  }
});

api.post('/admin/social-links', requireAdmin, async (req, res, next) => {
  const parsed = validateSocial(req.body);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  try {
    const { label, url, icon, sortOrder } = parsed.value;
    const [result] = await pool.execute(
      'INSERT INTO social_links (label, url, icon, sort_order, is_active) VALUES (?, ?, ?, ?, 1)',
      [label, url, icon, sortOrder],
    );
    res.status(201).json({ id: result.insertId, message: 'Social link created.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'That URL is already in your social links.' });
    next(error);
  }
});

api.put('/admin/social-links/:id', requireAdmin, async (req, res, next) => {
  const parsed = validateSocial(req.body);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid social link ID.' });
  try {
    const { label, url, icon, sortOrder } = parsed.value;
    const [result] = await pool.execute(
      'UPDATE social_links SET label = ?, url = ?, icon = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [label, url, icon, sortOrder, req.body?.isActive === false ? 0 : 1, id],
    );
    if (!result.affectedRows) {
      const [existing] = await pool.execute('SELECT id FROM social_links WHERE id = ? LIMIT 1', [id]);
      if (!existing.length) return res.status(404).json({ error: 'Social link not found.' });
    }
    res.json({ message: 'Social link updated.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'That URL is already used by another social link.' });
    next(error);
  }
});

api.delete('/admin/social-links/:id', requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid social link ID.' });
    const [result] = await pool.execute('DELETE FROM social_links WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Social link not found.' });
    res.json({ message: 'Social link deleted.' });
  } catch (error) {
    next(error);
  }
});

app.use('/api', api);
app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));

if (config.nodeEnv === 'production') {
  const distPath = path.join(config.projectRoot, 'dist');
  app.use(express.static(distPath, { maxAge: '1h', index: false }));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use((error, _req, res, next) => {
  void next;
  if (error.message === 'Origin is not allowed by CORS') {
    return res.status(403).json({ error: 'This origin is not allowed.' });
  }
  console.error('[server error]', error.message);
  return res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
});

async function start() {
  if (!config.adminPasswordHash || !config.sessionSecret || config.sessionSecret.length < 32) {
    console.warn('Admin authentication is not configured. Add ADMIN_PASSWORD_HASH and SESSION_SECRET before exposing the admin route.');
  }
  await initializeDatabase();
  app.listen(config.port, '0.0.0.0', () => {
    console.log(`Portfolio API listening on port ${config.port}`);
  });
}

start().catch((error) => {
  console.error('Unable to start the portfolio server:', error.message);
  process.exit(1);
});
