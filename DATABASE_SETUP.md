# 🗄️ ECHO HIVE Database Setup Guide

Complete MySQL database configuration for the full ECHO HIVE platform with all features including activities, badges, and admin functionality.

## 📋 Prerequisites

- MySQL Server 5.7+ installed and running
- MySQL Client access or MySQL Workbench  
- Database creation privileges

## ⚡ Quick Setup (Copy & Paste All)

### Step 1: Open MySQL Terminal

```bash
# Mac/Linux
mysql -u root -p

# Windows (if mysql is in PATH)
mysql -u root -p

# Then enter your MySQL root password
```

### Step 2: Create Database & All Tables

Copy and paste this ENTIRE BLOCK at once:

```sql
-- Drop old database if exists
DROP DATABASE IF EXISTS ecoplatform;

-- Create database
CREATE DATABASE ecoplatform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ecoplatform;

-- ========== USERS TABLE ==========
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student', 'teacher', 'admin') DEFAULT 'student',
  xp INT DEFAULT 0,
  level INT DEFAULT 1,
  streak INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_xp (xp),
  INDEX idx_level (level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== USER BADGES TABLE ==========
CREATE TABLE user_badges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  badge_name VARCHAR(255) NOT NULL,
  earnedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_badge (user_id, badge_name),
  INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== PROGRESS TABLE (Quiz Results) ==========
CREATE TABLE progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  module_id VARCHAR(255) NOT NULL,
  difficulty VARCHAR(50),
  score INT,
  total_questions INT,
  xp_earned INT DEFAULT 0,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_module (user_id, module_id),
  INDEX idx_completed (completed_at),
  INDEX idx_difficulty (difficulty)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== ACTIVITY SUBMISSIONS TABLE (NEW) ==========
CREATE TABLE activity_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  module_id VARCHAR(255) NOT NULL,
  activity_id VARCHAR(255) NOT NULL,
  file_names JSON,
  form_data JSON,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  admin_notes TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_module (module_id),
  INDEX idx_submitted (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== QUIZZES TABLE (Analytics) ==========
CREATE TABLE quizzes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  module_id VARCHAR(255),
  difficulty VARCHAR(50),
  score INT,
  total_questions INT,
  time_taken INT,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_module (module_id),
  INDEX idx_completed (completed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== VERIFY TABLES CREATED ==========
SHOW TABLES;
```

### Step 3: Verify All Tables

Check that all 5 tables were created:

```bash
USE ecoplatform;
SHOW TABLES;
```

**Expected output:**
```
+---------------------------+
| Tables_in_ecoplatform     |
+---------------------------+
| activity_submissions      |
| progress                  |
| quizzes                   |
| user_badges               |
| users                     |
+---------------------------+
```

---

## 📊 Table Descriptions

### users Table
Stores user accounts, authentication, and profile information.

```
- id: Auto-increment primary key
- username: Unique username
- email: Unique email (used for login)
- password: Bcrypt hashed password
- role: student | teacher | admin
- xp: Eco Points (0-100000+)
- level: Calculated as floor(xp/1000)
- streak: Days studied consecutively
- createdAt, updatedAt: Timestamps
```

### user_badges Table
Records achievements earned by completing activities.

```
- id: Primary key
- user_id: FK to users.id
- badge_name: Badge earned (e.g., "Water Warrior")
- earnedAt: Timestamp when earned
- UNIQUE: (user_id, badge_name) prevents duplicates
```

**Badge Types (7 total):**
- ♻️ Budding Segregator (Waste Management)
- 💧 Water Warrior (Water Conservation)
- 🌳 Green Guardian (Tree Plantation)
- ⚡ Energy Saver (Energy Efficiency)
- 🚴 Carbon Cutter (Carbon Footprint)
- 👥 Community Hero (Community Action)
- 🎓 Eco Educator (Environmental Education)

### progress Table
Quiz completion records and scoring.

```
- id: Primary key
- user_id: FK to users.id
- module_id: Which module (waste, water, plantation, etc.)
- difficulty: Easy | Medium | Hard
- score: Questions answered correctly
- total_questions: 6 (for standard quizzes)
- xp_earned: Points awarded (10-50 depending on difficulty)
- completed_at: When quiz was taken
- INDEX (user_id, module_id): Fast lookups
```

### activity_submissions Table (NEW)
Real-world activity submissions with photo/video proof.

```
- id: Primary key
- user_id: FK to users.id
- module_id: Related module
- activity_id: Activity name
- file_names: JSON array of uploaded files
- form_data: JSON with student responses
- status: pending | approved | rejected
- admin_notes: Teacher feedback
- submitted_at: Submission timestamp
- updated_at: Review timestamp
- INDEX (status): Fast pending retrieval
```

**Status Flow:**
1. Student uploads photos + form → status='pending'
2. Teacher reviews in admin panel
3. Teacher approves → Update users.xp, Insert badge
4. Or rejects → Send feedback, student can resubmit

### quizzes Table
Historical quiz data for analytics and leaderboard.

```
- id: Primary key
- user_id: FK to users.id
- module_id: Module completed
- difficulty: Difficulty level
- score: Final score
- total_questions: Number of questions
- time_taken: Seconds to complete quiz
- completed_at: When completed
```

---

## 🔐 Create Secure Database User (Optional but Recommended)

Instead of using root, create an app-specific user:

```sql
-- Create limited user
CREATE USER 'ecoapp'@'localhost' IDENTIFIED BY 'YourSecurePassword123!';

-- Grant only needed permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON ecoplatform.* TO 'ecoapp'@'localhost';
FLUSH PRIVILEGES;

-- Verify
SHOW GRANTS FOR 'ecoapp'@'localhost';
```

Then update `.env`:
```
DB_USER=ecoapp
DB_PASSWORD=YourSecurePassword123!
```

---

## 🆘 Troubleshooting

### "Access denied for user 'root'"
```bash
mysql -u root
# (no password if not set)
```

### "Unknown database 'ecoplatform'"
Make sure you ran CREATE DATABASE command.

### "Duplicate entry" errors on INSERT
```sql
-- Check for duplicates
SELECT * FROM users WHERE email = 'test@test.com';
-- Delete conflicting entry
DELETE FROM users WHERE id = 999;
```

### View all databases
```sql
SHOW DATABASES;
```

---

## 🔄 Backup & Restore

### Backup all data
```bash
mysqldump -u root -p ecoplatform > backup_$(date +%Y%m%d).sql
```

### Restore backup
```bash
mysql -u root -p ecoplatform < backup.sql
```

---

## 🏁 Next Steps

1. ✅ Create database and tables (done)
2. Create `.env` file (see COMPLETE_SETUP.md)
3. Run `npm start`
4. Test registration at http://localhost:3000/login.html
5. Verify user appears in database:
   ```sql
   SELECT * FROM users;
   ```

See `COMPLETE_SETUP.md` for full platform setup and testing!
