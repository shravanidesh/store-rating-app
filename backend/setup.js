const mysql = require('mysql2');
const fs = require('fs');
require('dotenv').config();

// Create database connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  multipleStatements: true
});

// Read and execute SQL file
const sqlScript = fs.readFileSync('./config/init.sql', 'utf8');

connection.query(sqlScript, (err, results) => {
  if (err) {
    console.error('Error setting up database:', err);
  } else {
    console.log('Database setup completed successfully!');
    console.log('Tables created: users, stores, ratings');
  }
  connection.end();
});