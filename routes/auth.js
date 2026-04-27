const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// REGISTER
router.post('/register', (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Input validation
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: '⚠️ All fields are required' });
    }

    if (username.length < 3) {
      return res.status(400).json({ error: '⚠️ Username must be at least 3 characters' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: '⚠️ Please enter a valid email address' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: '⚠️ Password must be at least 6 characters' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: '⚠️ Passwords do not match' });
    }

    // Check if user already exists
    db.query('SELECT email FROM users WHERE email = ?', [email], (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: '❌ Database error. Please try again.' });
      }

      if (results.length > 0) {
        return res.status(400).json({ error: '⚠️ Email already registered. Please login.' });
      }

      // Check if username is taken
      db.query('SELECT username FROM users WHERE username = ?', [username], (err, results) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: '❌ Database error. Please try again.' });
        }

        if (results.length > 0) {
          return res.status(400).json({ error: '⚠️ Username already taken. Please choose another.' });
        }

        // Hash password and register
        const hashedPassword = bcrypt.hashSync(password, 10);
        const sql = 'INSERT INTO users (username, email, password, xp, level, streak) VALUES (?, ?, ?, 0, 1, 0)';

        db.query(sql, [username, email, hashedPassword], (err, result) => {
          if (err) {
            console.error('Insert error:', err);
            return res.status(500).json({ error: '❌ Registration failed. Please try again.' });
          }

          return res.status(201).json({ 
            message: '✅ User registered successfully! You can now login.',
            userId: result.insertId
          });
        });
      });
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: '❌ Server error. Please try again.' });
  }
});

// LOGIN
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      return res.status(400).json({ error: '⚠️ Email and password are required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: '⚠️ Please enter a valid email address' });
    }

    // Check if user exists
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: '❌ Database error. Please try again.' });
      }

      if (results.length === 0) {
        return res.status(401).json({ error: '⚠️ Email not found. Please register first.' });
      }

      const user = results[0];

      // Check password
      const validPassword = bcrypt.compareSync(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: '⚠️ Invalid password. Please try again.' });
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email, username: user.username },
        process.env.JWT_SECRET || 'default_secret',
        { expiresIn: '7d' }
      );

      // Determine which XP column to use (xp or xp_points)
      const userXP = user.xp || user.xp_points || 0;
      const userRole = user.role || 'student';

      return res.status(200).json({
        message: '✅ Login successful!',
        token,
        username: user.username,
        userId: user.id,
        email: user.email,
        xp: userXP,
        level: user.level || 1,
        role: userRole
      });
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: '❌ Server error. Please try again.' });
  }
});

// GET user profile
router.get('/profile/:id', (req, res) => {
  try {
    const userId = req.params.id;

    db.query(
      'SELECT id, username, email, xp, level, streak FROM users WHERE id = ?',
      [userId],
      (err, results) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: 'Database error' });
        }

        if (results.length === 0) {
          return res.status(404).json({ error: 'User not found' });
        }

        return res.status(200).json(results[0]);
      }
    );
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// UPDATE user profile
router.put('/profile/:id', (req, res) => {
  try {
    const { username } = req.body;
    const userId = req.params.id;

    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    db.query(
      'UPDATE users SET username = ? WHERE id = ?',
      [username, userId],
      (err) => {
        if (err) {
          console.error('Update error:', err);
          return res.status(500).json({ error: 'Update failed' });
        }

        return res.status(200).json({ message: '✅ Profile updated successfully!' });
      }
    );
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;