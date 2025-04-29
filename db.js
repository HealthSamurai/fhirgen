const sqlite3 = require('sqlite3').verbose();

// Create a new database or open existing one
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database:', err);
        return;
    }
    console.log('Connected to SQLite database');
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

// Export the database connection
module.exports = db; 