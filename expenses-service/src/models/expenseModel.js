const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.EXPENSES_DB_USER,
  host: 'expenses-db', 
  database: 'expenses_db',
  password: process.env.EXPENSES_DB_PASS,
  port: 5432,
});

const Expense = {
  async create(description, amount, paidBy) {
    const query = 'INSERT INTO expenses (description, amount, paid_by) VALUES ($1, $2, $3) RETURNING *';
    const values = [description, amount, paidBy];
    const res = await pool.query(query, values);
    return res.rows[0];
  },
  async getAll() {
    const res = await pool.query('SELECT * FROM expenses ORDER BY created_at DESC');
    return res.rows;
  }
};

module.exports = Expense;