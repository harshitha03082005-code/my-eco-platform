const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Middleware to verify admin
function verifyAdmin(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: '⚠️ No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'default_secret', (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: '⚠️ Invalid or expired token' });
    }

    // Check if user is admin (teacher/club leader)
    db.query('SELECT role FROM users WHERE id = ?', [decoded.id], (err, results) => {
      if (err || results.length === 0) {
        return res.status(404).json({ error: '⚠️ User not found' });
      }

      if (results[0].role !== 'admin' && results[0].role !== 'teacher') {
        return res.status(403).json({ error: '⚠️ Only admins can access this' });
      }

      req.userId = decoded.id;
      next();
    });
  });
}

// GET dashboard stats for admin
router.get('/dashboard', verifyAdmin, (req, res) => {
  try {
    // Get total users
    db.query('SELECT COUNT(*) as total FROM users', (err, users) => {
      if (err) {
        return res.status(500).json({ error: '❌ Database error' });
      }

      // Get pending activities
      db.query(
        'SELECT COUNT(*) as pending FROM activity_submissions WHERE status = "pending"',
        (err, pending) => {
          if (err) {
            return res.status(500).json({ error: '❌ Database error' });
          }

          // Get total activities submitted
          db.query(
            'SELECT COUNT(*) as total FROM activity_submissions',
            (err, activities) => {
              if (err) {
                return res.status(500).json({ error: '❌ Database error' });
              }

              // Get approved activities
              db.query(
                'SELECT COUNT(*) as approved FROM activity_submissions WHERE status = "approved"',
                (err, approved) => {
                  if (err) {
                    return res.status(500).json({ error: '❌ Database error' });
                  }

                  return res.status(200).json({
                    totalUsers: users[0].total,
                    pendingActivities: pending[0].pending,
                    totalActivities: activities[0].total,
                    approvedActivities: approved[0].approved
                  });
                }
              );
            }
          );
        }
      );
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: '❌ Error getting dashboard' });
  }
});

// GET all students
router.get('/students', verifyAdmin, (req, res) => {
  try {
    db.query(
      `SELECT 
        id, 
        username, 
        email, 
        xp, 
        level, 
        streak, 
        createdAt 
      FROM users 
      WHERE role = 'student' 
      ORDER BY xp DESC`,
      (err, results) => {
        if (err) {
          return res.status(500).json({ error: '❌ Database error' });
        }

        return res.status(200).json(results);
      }
    );
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ error: '❌ Error retrieving students' });
  }
});

// GET student details with activity submissions
router.get('/student/:studentId', verifyAdmin, (req, res) => {
  try {
    const studentId = req.params.studentId;

    db.query(
      'SELECT id, username, email, xp, level, streak FROM users WHERE id = ? AND role = "student"',
      [studentId],
      (err, userResults) => {
        if (err || userResults.length === 0) {
          return res.status(404).json({ error: '⚠️ Student not found' });
        }

        const student = userResults[0];

        db.query(
          `SELECT 
            id, 
            module_id, 
            activity_id, 
            status, 
            form_data, 
            submitted_at 
          FROM activity_submissions 
          WHERE user_id = ? 
          ORDER BY submitted_at DESC`,
          [studentId],
          (err, submissions) => {
            if (err) {
              return res.status(500).json({ error: '❌ Database error' });
            }

            return res.status(200).json({
              student,
              submissions
            });
          }
        );
      }
    );
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ error: '❌ Error retrieving student' });
  }
});

// GET pending activities for review
router.get('/pending-activities', verifyAdmin, (req, res) => {
  try {
    db.query(
      `SELECT 
        s.id, 
        s.user_id, 
        u.username, 
        u.email,
        s.module_id, 
        s.activity_id, 
        s.file_names, 
        s.form_data,
        s.submitted_at 
      FROM activity_submissions s 
      JOIN users u ON s.user_id = u.id 
      WHERE s.status = 'pending' 
      ORDER BY s.submitted_at ASC
      LIMIT 50`,
      (err, results) => {
        if (err) {
          return res.status(500).json({ error: '❌ Database error' });
        }

        return res.status(200).json(results);
      }
    );
  } catch (error) {
    console.error('Get pending activities error:', error);
    res.status(500).json({ error: '❌ Error retrieving pending activities' });
  }
});

// GET activity submission details
router.get('/submission/:submissionId', verifyAdmin, (req, res) => {
  try {
    const submissionId = req.params.submissionId;

    db.query(
      `SELECT 
        s.id, 
        s.user_id, 
        u.username, 
        u.email,
        s.module_id, 
        s.activity_id, 
        s.file_names, 
        s.form_data,
        s.admin_notes,
        s.status,
        s.submitted_at 
      FROM activity_submissions s 
      JOIN users u ON s.user_id = u.id 
      WHERE s.id = ?`,
      [submissionId],
      (err, results) => {
        if (err || results.length === 0) {
          return res.status(404).json({ error: '⚠️ Submission not found' });
        }

        return res.status(200).json(results[0]);
      }
    );
  } catch (error) {
    console.error('Get submission error:', error);
    res.status(500).json({ error: '❌ Error retrieving submission' });
  }
});

// POST review submission (approve/reject)
router.post('/review-submission/:submissionId', verifyAdmin, (req, res) => {
  try {
    const { submissionId } = req.params;
    const { status, points, badge, notes } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: '⚠️ Invalid status' });
    }

    // Get submission details
    db.query(
      'SELECT user_id FROM activity_submissions WHERE id = ?',
      [submissionId],
      (err, results) => {
        if (err || results.length === 0) {
          return res.status(404).json({ error: '❌ Submission not found' });
        }

        const userId = results[0].user_id;

        // Update submission status
        db.query(
          'UPDATE activity_submissions SET status = ?, admin_notes = ?, updated_at = NOW() WHERE id = ?',
          [status, notes || '', submissionId],
          (err) => {
            if (err) {
              return res.status(500).json({ error: '❌ Update failed' });
            }

            // If approved, add points and badge
            if (status === 'approved' && points) {
              db.query(
                'UPDATE users SET xp = xp + ?, level = CEIL((xp + ?) / 1000) + 1 WHERE id = ?',
                [points, points, userId],
                (err) => {
                  if (err) {
                    console.error('XP update error:', err);
                  }
                }
              );

              if (badge) {
                db.query(
                  'INSERT IGNORE INTO user_badges (user_id, badge_name) VALUES (?, ?)',
                  [userId, badge],
                  (err) => {
                    if (err && err.code !== 'ER_DUP_ENTRY') {
                      console.error('Badge insert error:', err);
                    }
                  }
                );
              }
            }

            return res.status(200).json({
              message: `✅ Activity ${status}!`,
              pointsAwarded: status === 'approved' ? points : 0
            });
          }
        );
      }
    );
  } catch (error) {
    console.error('Review submission error:', error);
    res.status(500).json({ error: '❌ Error reviewing submission' });
  }
});

// POST set user role
router.post('/set-role/:userId', verifyAdmin, (req, res) => {
  try {
    const { userId } = req.params;
    const { role } = req.body;

    if (!['student', 'teacher', 'admin'].includes(role)) {
      return res.status(400).json({ error: '⚠️ Invalid role' });
    }

    db.query(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, userId],
      (err) => {
        if (err) {
          return res.status(500).json({ error: '❌ Update failed' });
        }

        return res.status(200).json({ message: `✅ User role updated to ${role}` });
      }
    );
  } catch (error) {
    console.error('Set role error:', error);
    res.status(500).json({ error: '❌ Error updating role' });
  }
});

// GET leaderboard by module
router.get('/leaderboard/:moduleId', (req, res) => {
  try {
    const moduleId = req.params.moduleId;

    db.query(
      `SELECT 
        u.id, 
        u.username, 
        u.level, 
        u.xp, 
        COUNT(DISTINCT a.id) as activities_completed
      FROM users u 
      LEFT JOIN activity_submissions a ON u.id = a.user_id AND a.status = 'approved' AND a.module_id = ?
      GROUP BY u.id 
      ORDER BY u.xp DESC, u.username ASC
      LIMIT 100`,
      [moduleId],
      (err, results) => {
        if (err) {
          return res.status(500).json({ error: '❌ Database error' });
        }

        return res.status(200).json(results);
      }
    );
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: '❌ Error retrieving leaderboard' });
  }
});

module.exports = router;
