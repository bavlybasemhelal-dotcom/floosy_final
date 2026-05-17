const express = require('express');
const cors = require('cors');
const auth = require('./middleware/auth');

const app = express();

// ─── Core Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Public Routes (no auth required) ──────────────────────────────
app.use('/api/auth', require('./routes/auth'));

// ─── Protected Routes (JWT required) ───────────────────────────────
app.use('/api/users', auth, require('./routes/users'));
app.use('/api/notifications', auth, require('./routes/notifications'));
app.use('/api/bills', auth, require('./routes/bills'));
app.use('/api/categories', auth, require('./routes/categories'));
app.use('/api/goals', auth, require('./routes/goals'));
app.use('/api/incomes', auth, require('./routes/incomes'));
app.use('/api/expenses', auth, require('./routes/expenses'));
app.use('/api/wallets', auth, require('./routes/wallets'));
app.use('/api/allowance-transactions', auth, require('./routes/allowanceTransactions'));

// ─── Health Check ──────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Floosy API is running',
    data: { timestamp: new Date().toISOString() }
  });
});

// ─── 404 Handler ───────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    data: null
  });
});

// ─── Global Error Handler ──────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    data: null
  });
});

module.exports = app;
