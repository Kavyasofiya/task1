const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./notes.db", (err) => {

  if (err) {
    console.log("Database Error");
  } else {
    console.log("Connected to SQLite Database");
  }

});

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL
    )
  `);

});

module.exports = db;