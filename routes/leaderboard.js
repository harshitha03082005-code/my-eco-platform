const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET top 10 users by XP
router.get('/', (req, res) => {
  db.query(
    'SELECT username, xp, level FROM users ORDER BY xp DESC LIMIT 10',
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

module.exports = router;