const fs = require('fs');
const path = require('path');
const pool = require('../src/db/pool');

async function main() {
  const schemaPath = path.join(__dirname, '../db/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  await pool.query(schemaSql);
  // eslint-disable-next-line no-console
  console.log('Database schema applied successfully.');
}

main()
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Failed to initialize database:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
