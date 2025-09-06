// Import the sqlite3 module.
const sqlite3 = require('sqlite3').verbose();

// Connect to a new or existing database file. 
// The file will be created if it does not exist.
const db = new sqlite3.Database('./mydatabase.db', sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
  if (err) {
    // Log any errors that occur during connection.
    console.error('Error opening database: ' + err.message);
  } else {
    console.log('Successfully connected to the SQLite database.');

    // Run a function to start database operations after a successful connection.
    dbOperations(db);
  }
});

function dbOperations(db) {
  // Use a serialize() block to ensure commands run one after another in order.
  db.serialize(() => {
    // 1. Create a tasks table if it doesn't already exist.
    db.run(`CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      dueDate TEXT,
      status TEXT,
      createdAt INTEGER
    )`);
    console.log('Table "tasks" created or already exists.');

    // 2. Insert new data into the table.
    // The placeholder `?` prevents SQL injection.
    const insert = db.prepare('INSERT INTO tasks (id, title, description, dueDate, status, createdAt) VALUES (?, ?, ?, ?, ?, ?)');
    insert.run('t-1234', 'Sample Task', 'A sample task description', '2025-10-26', 'pending', Date.now());
    insert.run('t-5678', 'Another Task', 'Another sample task description', '2025-10-27', 'in-progress', Date.now());
    insert.finalize();
    console.log('Two sample tasks inserted.');

    // 3. Query the data from the table.
    db.all('SELECT * FROM tasks', [], (err, rows) => {
      if (err) {
        console.error('Error fetching data: ' + err.message);
      } else {
        console.log('--- Fetched Data ---');
        rows.forEach((row) => {
          console.log(`ID: ${row.id}, Title: ${row.title}, Status: ${row.status}`);
        });
      }
    });
  });

  // 4. Close the database connection when all operations are finished.
  db.close((err) => {
    if (err) {
      console.error('Error closing database: ' + err.message);
    } else {
      console.log('Database connection closed.');
    }
  });
}