const pool = require('../db/db.js');

const Expense = {
  async create(description, amount, paidBy) {
    const query = 'INSERT INTO expenses_db (description, amount, paid_by) VALUES ($1, $2, $3) RETURNING *';
    const values = [description, amount, paidBy];
    const res = await pool.query(query, values);
    console.log("Created expense:", res.rows[0]);
    return res.rows[0];
  },
  async getAll() {
    const res = await pool.query('SELECT * FROM expenses_db ORDER BY created_at DESC');
    return res.rows;
  }
};

module.exports = Expense;