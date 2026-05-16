#!/usr/bin/env node
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { db, migrate } = require('../config/database');

// Ensure tables exist
migrate();

const seedFile = path.join(__dirname, 'seeds', 'sample-sauces.sql');
const sql = fs.readFileSync(seedFile, 'utf-8');

try {
  db.exec(sql);
  const count = db.prepare('SELECT COUNT(*) as count FROM sauces').get().count;
  console.log(`Seeded successfully! ${count} sauces in the database.`);
} catch (err) {
  if (err.message.includes('UNIQUE constraint')) {
    console.log('Some sauces already exist — skipping duplicates.');
    const count = db.prepare('SELECT COUNT(*) as count FROM sauces').get().count;
    console.log(`${count} sauces in the database.`);
  } else {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}
