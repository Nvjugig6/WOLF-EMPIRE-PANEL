// ============================================================================
//  migrate.js — runs db/schema.sql on boot (idempotent)  👑🐺🔥
// ============================================================================
const fs = require('fs');
const path = require('path');
const { pool } = require('./db');
const cfg = require('./config');

async function run() {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
  try {
    await pool.query(sql);
    console.log('✅ Database schema OK');
  } catch (e) {
    console.error('❌ Migration failed:', e.message);
    process.exit(1);
  }
}

if (require.main === module) {
  run().then(() => { pool.end(); process.exit(0); });
}

module.exports = { run };
