/* global process */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDir, '..');
dotenv.config({ path: path.join(projectRoot, '.env') });

function required(name, fallback = '') {
  const value = process.env[name] ?? fallback;
  return String(value).trim();
}

export const config = {
  port: Number(required('PORT', '5000')),
  nodeEnv: required('NODE_ENV', 'development'),
  projectRoot,
  mysql: {
    host: required('MYSQL_ADDON_HOST', required('DB_HOST', '127.0.0.1')),
    port: Number(required('MYSQL_ADDON_PORT', required('DB_PORT', '3306'))),
    user: required('MYSQL_ADDON_USER', required('DB_USER', 'root')),
    password: required('MYSQL_ADDON_PASSWORD', required('DB_PASSWORD', '')),
    database: required('MYSQL_ADDON_DB', required('DB_NAME', 'shaikat_portfolio')),
  },
  adminUsername: required('ADMIN_USERNAME', 'admin'),
  adminPasswordHash: required('ADMIN_PASSWORD_HASH'),
  sessionSecret: required('SESSION_SECRET'),
  frontendOrigins: required('FRONTEND_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};
