const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.EXPENSES_DB_USER,
    host: process.env.EXPENSES_DB_HOST,
    database: process.env.EXPENSES_DB_NAME,
    password: process.env.EXPENSES_DB_PASSWORD,
    port: process.env.EXPENSES_DB_PORT,
});

module.exports = pool;
