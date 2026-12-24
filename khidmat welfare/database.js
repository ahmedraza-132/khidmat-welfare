const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./khidmat.db');

db.serialize(() => {
    // Users/Customers Table
    db.run(`CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT,
        phone TEXT,
        address TEXT,
        package_name TEXT,
        package_price INTEGER,
        status TEXT DEFAULT 'Pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

module.exports = db;