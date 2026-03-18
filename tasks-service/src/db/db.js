const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.TASKS_DB_HOST,
  port: process.env.TASKS_DB_PORT,
  user: process.env.TASKS_DB_USER,
  password: process.env.TASKS_DB_PASSWORD,
  database: process.env.TASKS_DB_NAME
});

module.exports = pool;