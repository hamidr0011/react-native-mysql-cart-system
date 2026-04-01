const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
app.use(cors());

const PORT = 5006;
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'task_06_ecommerce_details_cart',
});

app.get('/product/:id', async (req, res) => {
  const [rows] = await pool.query('SELECT id, image, title, price, description FROM products WHERE id = ?', [req.params.id]);
  res.json(rows[0] || null);
});

app.listen(PORT, () => console.log(`Task 6 API running on ${PORT}`));



