const express = require('express');
const router = express.Router();
const pool = require('../db/db.js');
const taskSchema = require('../validators/taskValidator');

// POST /tasks
router.post('/', async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const { title, assigned_to, due_date } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO tasks_db (title, assigned_to, due_date)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, assigned_to, due_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /tasks
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks_db ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /tasks/:id/complete
router.patch('/:id/complete', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `UPDATE tasks_db
       SET completed = TRUE
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task non trouvée' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;