const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./partidos.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS partidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT,
      rival TEXT,
      torneo TEXT,
      estadio TEXT,
      goles_favor INTEGER,
      goles_contra INTEGER
    )
  `);
});

module.exports = db;