const express = require('express');
const router = express.Router();
const db = require('../db');

// READ - Get all expenses (with optional category/month filter)
router.get('/', async (req, res) => {
  try {
    const { category, month } = req.query;
    let query = 'SELECT * FROM expenses';
    const params = [];
    const conditions = [];

    if (category && category !== 'all') {
      conditions.push('category = ?');
      params.push(category);
    }
    if (month) {
      conditions.push("DATE_FORMAT(date, '%Y-%m') = ?");
      params.push(month);
    }
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    query += ' ORDER BY date DESC';

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ - Get summary (total per category)
router.get('/summary', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT category, SUM(amount) as total FROM expenses GROUP BY category'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ - Get monthly totals for trend chart
router.get('/monthly', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT DATE_FORMAT(date, '%Y-%m') as month, SUM(amount) as total
       FROM expenses GROUP BY month ORDER BY month ASC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE - Add new expense
router.post('/', async (req, res) => {
  try {
    const { title, category, amount, date, description } = req.body;
    if (!title || !category || !amount || !date) {
      return res.status(400).json({ error: 'title, category, amount, date are required' });
    }
    const [result] = await db.query(
      'INSERT INTO expenses (title, category, amount, date, description) VALUES (?,?,?,?,?)',
      [title, category, amount, date, description || '']
    );
    res.status(201).json({ id: result.insertId, title, category, amount, date, description });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE - Edit an expense
router.put('/:id', async (req, res) => {
  try {
    const { title, category, amount, date, description } = req.body;
    if (!title || !category || !amount || !date) {
      return res.status(400).json({ error: 'title, category, amount, date are required' });
    }
    await db.query(
      'UPDATE expenses SET title=?, category=?, amount=?, date=?, description=? WHERE id=?',
      [title, category, amount, date, description || '', req.params.id]
    );
    res.json({ message: 'Updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE - Remove an expense
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM expenses WHERE id=?', [req.params.id]);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;