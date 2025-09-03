const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'navodya',
  password: 'navodya2001',
  database: 'todo_task',
  port: 3306
});

module.exports = db.promise();
