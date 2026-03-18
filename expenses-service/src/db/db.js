const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.EXPENSES_DB_USER,
    host: process.env.EXPENSES_DB_HOST,
    database: process.env.EXPENSES_DB_NAME,
    password: process.env.EXPENSES_DB_PASSWORD,
    port: process.env.EXPENSES_DB_PORT,
});

async function connectDB() {
    try {
        await pool.query('SELECT NOW()');
        console.log('✅ Connected to PostgreSQL');
    } catch (err) {
        console.error('❌ Failed to connect to PostgreSQL:', err.message);
        process.exit(1); // optionnel : arrêter l'app si la DB est inaccessible
    }
}

module.exports = { pool, connectDB };
