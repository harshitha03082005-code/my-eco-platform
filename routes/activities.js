const express = require('express');
const router = express.Router();
const db = require('../config/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../public/uploads');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/quicktime'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// GET all activities for a module
router.get('/:moduleId', (req, res) => {
  try {
    const moduleId = req.params.moduleId;

    const activities = {
      'waste': {
        id: 'waste',
        name: '♻️ Home Waste Audit',
        description: 'Segregate one day\'s household waste into 3 categories (Biodegradable, Recyclable, Non-recyclable). Take photos and log quantities.',
        points: 50,
        badge: 'Budding Segregator',
        duration: '1 day',
        instructions: [
          'Collect all waste from your home for 1 day',
          'Separate into 3 bins: Biodegradable, Recyclable, Non-recyclable',
          'Take 2 photos (before and after segregation)',
          'Estimate quantities (kg)',
          'Write what you learned'
        ],
        requirements: ['2 Photos', 'Waste Count', 'Written Reflection']
      },
      'water': {
        id: 'water',
        name: '💧 Leak Detective',
        description: 'Check your home for leaks (tap, flush, pipe) and fix one small leak. Document before/after.',
        points: 75,
        badge: 'Water Warrior',
        duration: '2-3 hours',
        instructions: [
          'Check kitchen tap for leaks',
          'Check bathroom tap and shower',
          'Check toilet flush for leaks',
          'Fix one leak (e.g., replace washer)',
          'Take before and after photos',
          'Calculate water saved per day'
        ],
        requirements: ['Before Photo', 'After Photo', 'Leak Type', 'Solution Applied']
      },
      'plantation': {
        id: 'plantation',
        name: '🌱 Plant & Pledge',
        description: 'Plant one native sapling and water it for 7 days. Log weekly photo.',
        points: 100,
        badge: 'Green Guardian',
        duration: '7 days',
        instructions: [
          'Choose a native tree species',
          'Plant in suitable soil and location',
          'Water daily for 7 days',
          'Take photo on Day 1 and Day 7',
          'Record plant location (geotag if possible)',
          'Pledge to care for it longer'
        ],
        requirements: ['Day 1 Photo', 'Day 7 Photo', 'Tree Species', 'Location/Geotag']
      },
      'carbon': {
        id: 'carbon',
        name: '🚴 Carbon Footprint Reduction',
        description: 'Reduce your carbon footprint: Use public transport, carpool, or walk for 3 days. Track and share your journey.',
        points: 60,
        badge: 'Carbon Cutter',
        duration: '3 days',
        instructions: [
          'Choose sustainable transport: walk, cycle, or public transport',
          'Use for at least 3 consecutive days',
          'Log daily miles/km traveled',
          'Calculate CO2 saved vs driving',
          'Take photos or screenshots of transport used',
          'Share your experience'
        ],
        requirements: ['3-Day Log', 'Evidence Photo', 'CO2 Calculation', 'Reflection']
      },
      'energy': {
        id: 'energy',
        name: '⚡ Energy Saver Challenge',
        description: 'Reduce home energy consumption for 7 days. Monitor and measure energy savings.',
        points: 70,
        badge: 'Energy Saver',
        duration: '7 days',
        instructions: [
          'Turn off lights when not needed',
          'Use natural light during day',
          'Reduce AC/heater usage',
          'Unplug unused devices',
          'Check electricity meter readings',
          'Calculate energy saved in kWh'
        ],
        requirements: ['Start Reading', 'End Reading', 'Energy Saved', 'Actions Taken']
      },
      'community': {
        id: 'community',
        name: '🤝 Community Cleanup',
        description: 'Organize or participate in a community cleanup. Collect waste, clean area, and document the impact.',
        points: 85,
        badge: 'Community Hero',
        duration: '3-4 hours',
        instructions: [
          'Gather 3-5 people from your community',
          'Choose an area to clean (park, street, water body)',
          'Collect waste responsibly',
          'Take before, during, and after photos',
          'Weigh collected waste if possible',
          'Reflect on community impact'
        ],
        requirements: ['Before Photo', 'Team Photo', 'After Photo', 'Waste Collected (kg)']
      },
      'education': {
        id: 'education',
        name: '📚 Environmental Education',
        description: 'Educate others: Create a poster, video, or presentation about an environmental topic. Share with your school/community.',
        points: 65,
        badge: 'Eco Educator',
        duration: '4-5 hours',
        instructions: [
          'Choose an environmental topic',
          'Research and gather information',
          'Create poster, video (30 sec), or slide presentation',
          'Include 5+ key facts',
          'Present to at least 10 people',
          'Document the presentation (photo/video)'
        ],
        requirements: ['Educational Material Photo', 'Audience Photo', 'Topic Summary', 'Reach (# of people)']
      }
    };

    return res.status(200).json(activities[moduleId] || {});
  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({ error: '❌ Error retrieving activities' });
  }
});

// POST submit activity (with file uploads)
router.post('/submit', upload.array('files', 5), (req, res) => {
  try {
    const { userId, moduleId, activityId, formData } = req.body;
    
    if (!userId || !moduleId || !activityId) {
      return res.status(400).json({ error: '⚠️ Missing required fields' });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: '⚠️ Please upload at least one file' });
    }

    const fileNames = req.files.map(f => f.filename);
    const submissionDate = new Date().toISOString();

    // Insert activity submission
    const sql = `INSERT INTO activity_submissions 
      (user_id, module_id, activity_id, file_names, form_data, status, submitted_at, updated_at) 
      VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)`;

    db.query(
      sql,
      [userId, moduleId, activityId, JSON.stringify(fileNames), formData || '{}', submissionDate, submissionDate],
      (err, result) => {
        if (err) {
          console.error('Insert error:', err);
          return res.status(500).json({ error: '❌ Database error. Please try again.' });
        }

        return res.status(201).json({
          message: '✅ Activity submitted for verification!',
          submissionId: result.insertId,
          status: 'pending'
        });
      }
    );
  } catch (error) {
    console.error('Submit activity error:', error);
    res.status(500).json({ error: '❌ Error submitting activity' });
  }
});

// GET user's activity submissions
router.get('/user/:userId', (req, res) => {
  try {
    const userId = req.params.userId;

    db.query(
      `SELECT 
        id, 
        module_id, 
        activity_id, 
        status, 
        file_names, 
        form_data, 
        admin_notes,
        submitted_at, 
        updated_at 
      FROM activity_submissions 
      WHERE user_id = ? 
      ORDER BY submitted_at DESC`,
      [userId],
      (err, results) => {
        if (err) {
          console.error('Query error:', err);
          return res.status(500).json({ error: '❌ Database error' });
        }

        return res.status(200).json(results);
      }
    );
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ error: '❌ Error retrieving submissions' });
  }
});

// GET pending submissions for admin
router.get('/admin/pending', (req, res) => {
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
      ORDER BY s.submitted_at ASC`,
      (err, results) => {
        if (err) {
          console.error('Query error:', err);
          return res.status(500).json({ error: '❌ Database error' });
        }

        return res.status(200).json(results);
      }
    );
  } catch (error) {
    console.error('Get pending error:', error);
    res.status(500).json({ error: '❌ Error retrieving pending activities' });
  }
});

// POST approve/reject activity submission
router.post('/:submissionId/review', (req, res) => {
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

            // If approved, add points and badge to user
            if (status === 'approved' && points) {
              db.query(
                'UPDATE users SET xp = xp + ?, level = CEIL(xp / 1000) WHERE id = ?',
                [points, userId],
                (err) => {
                  if (err) {
                    console.error('XP update error:', err);
                  }
                }
              );

              // Add badge if provided
              if (badge) {
                db.query(
                  'INSERT INTO user_badges (user_id, badge_name) VALUES (?, ?)',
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
    console.error('Review activity error:', error);
    res.status(500).json({ error: '❌ Error reviewing activity' });
  }
});

module.exports = router;
