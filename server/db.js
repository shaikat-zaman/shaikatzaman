import mysql from 'mysql2/promise';
import { config } from './config.js';

export const pool = mysql.createPool({
  host: config.mysql.host,
  port: config.mysql.port,
  user: config.mysql.user,
  password: config.mysql.password,
  database: config.mysql.database,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 5,
  idleTimeout: 60_000,
  queueLimit: 0,
  enableKeepAlive: true,
  decimalNumbers: true,
  charset: 'utf8mb4',
});

const initialSocialLinks = [
  ['GitHub', 'https://github.com/shaikat-zaman', 'github', 10],
  ['LinkedIn', 'https://www.linkedin.com/in/shaikatzamanshipon/', 'linkedin', 20],
  ['YouTube', 'https://www.youtube.com/@factsofshaikatzaman/featured', 'youtube', 30],
  ['Facebook', 'https://www.facebook.com/EngrShaikatZaman/', 'facebook', 40],
  ['Facebook Page', 'https://www.facebook.com/factsofShaikatzaman?mibextid=ZbWKwL', 'facebook', 50],
];

export async function initializeDatabase() {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(254) NOT NULL,
        reason VARCHAR(60) NOT NULL,
        project_type VARCHAR(60) NOT NULL,
        services JSON NULL,
        message TEXT NOT NULL,
        is_read TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        INDEX idx_contact_created (created_at),
        INDEX idx_contact_read (is_read)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS social_links (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        label VARCHAR(80) NOT NULL,
        url VARCHAR(2048) NOT NULL,
        icon VARCHAR(30) NOT NULL DEFAULT 'globe',
        sort_order INT NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_social_url (url(512)),
        INDEX idx_social_active_order (is_active, sort_order)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    for (const [label, url, icon, sortOrder] of initialSocialLinks) {
      await connection.execute(
        `INSERT IGNORE INTO social_links (label, url, icon, sort_order, is_active)
         VALUES (?, ?, ?, ?, 1)`,
        [label, url, icon, sortOrder],
      );
    }
  } finally {
    connection.release();
  }
}
