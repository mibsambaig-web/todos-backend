const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  database: 'testdb',
  host: 'localhost',
  port: 5432,
});

// GET all todos
app.get('/todos', async (req, res) => {
  const result = await pool.query('SELECT * FROM todos');
  res.json(result.rows);
});

// POST new todo
app.post('/todos', async (req, res) => {
  const { task } = req.body;
  const result = await pool.query(
    'INSERT INTO todos (task) VALUES ($1) RETURNING *',
    [task]
  );
  res.json(result.rows[0]);
});

// UPDATE todo done status
app.put('/todos/:id', async (req, res) => {
  const { id } = req.params;
  const result = await pool.query(
    'UPDATE todos SET done = true WHERE id = $1 RETURNING *',
    [id]
  );
  res.json(result.rows[0]);
});

// DELETE todo
app.delete('/todos/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM todos WHERE id = $1', [id]);
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});