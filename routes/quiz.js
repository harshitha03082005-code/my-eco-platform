const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all quiz questions
router.get('/', (req, res) => {
  db.query('SELECT * FROM quizzes', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// SUBMIT quiz score
router.post('/submit', (req, res) => {
  const { userId, score, xpEarned } = req.body;

  const sql = 'INSERT INTO progress (user_id, score, xp_earned) VALUES (?, ?, ?)';
  db.query(sql, [userId, score, xpEarned], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    // Update total XP in users table
    db.query('UPDATE users SET xp = xp + ? WHERE id = ?', [xpEarned, userId], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ message: '🎉 Score saved!', xpEarned });
    });
  });
});

module.exports = router;
// GET user badges
router.get('/badges/:userId', (req, res) => {
  db.query('SELECT badge_name FROM user_badges WHERE user_id = ?',
    [req.params.userId], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
});

// CHECK and award badges automatically
router.post('/check-badges/:userId', (req, res) => {
  const userId = req.params.userId;

  db.query('SELECT xp FROM users WHERE id = ?', [userId], (err, results) => {
    if (err || !results.length) return res.status(500).end();

    const xp = results[0].xp;
    const badgesToAward = [];

    if (xp >= 50)  badgesToAward.push('🌱 Eco Beginner');
    if (xp >= 200) badgesToAward.push('🌿 Green Learner');
    if (xp >= 500) badgesToAward.push('🌳 Eco Warrior');
    if (xp >= 1000) badgesToAward.push('🌍 Planet Guardian');

    badgesToAward.forEach(badge => {
      db.query(
        'INSERT IGNORE INTO user_badges (user_id, badge_name) VALUES (?, ?)',
        [userId, badge]
      );
    });

    // Update level (every 100 XP = 1 level)
    const newLevel = Math.floor(xp / 100) + 1;
    db.query('UPDATE users SET level = ? WHERE id = ?', [newLevel, userId]);

    res.json({ message: 'Badges checked!' });
  });
});