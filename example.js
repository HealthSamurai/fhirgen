const db = require('./db');

// Example: Creating a table
db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`, (err) => {
    if (err) {
        console.error('Error creating table:', err);
        return;
    }
    console.log('Users table created or already exists');
});

// Example: Inserting data
const insertUser = (name, email) => {
    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.run(sql, [name, email], function(err) {
        if (err) {
            console.error('Error inserting user:', err);
            return;
        }
        console.log(`User inserted with ID: ${this.lastID}`);
    });
};

// Example: Querying data
const getUsers = () => {
    db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) {
            console.error('Error querying users:', err);
            return;
        }
        console.log('Users:', rows);
    });
}; 