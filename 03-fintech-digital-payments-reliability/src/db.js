const fs = require('node:fs');
const path = require('node:path');
const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');
function readDb() { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
function writeDb(data) { fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2) + '\n'); }
module.exports = { readDb, writeDb };
