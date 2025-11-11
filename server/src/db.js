import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const dbPath = path.join(process.cwd(), 'data.sqlite')
const firstTime = !fs.existsSync(dbPath)
const db = new Database(dbPath)

if (firstTime) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      password_hash TEXT,
      is_verified INTEGER DEFAULT 0,
      otp TEXT,
      otp_expires INTEGER,
      reset_code TEXT,
      reset_expires INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
  `)
}

// Best-effort migrations if DB already existed
try { db.exec('ALTER TABLE users ADD COLUMN reset_code TEXT'); } catch {}
try { db.exec('ALTER TABLE users ADD COLUMN reset_expires INTEGER'); } catch {}

export default db
