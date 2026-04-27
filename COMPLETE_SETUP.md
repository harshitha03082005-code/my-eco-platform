# ✅ Complete Setup & Testing Guide

## 🚀 Quick Setup (5 minutes)

### 1. Database Setup

Open MySQL and run these commands:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS ecoplatform;
USE ecoplatform;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  xp INT DEFAULT 0,
  level INT DEFAULT 1,
  streak INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create progress table
CREATE TABLE IF NOT EXISTS progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  module_id VARCHAR(255),
  difficulty VARCHAR(50),
  score INT,
  total_questions INT,
  xp_earned INT,
  completedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create badges table
CREATE TABLE IF NOT EXISTS user_badges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  badge_name VARCHAR(255),
  earnedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 2. Create .env File

In the project root directory (eco-platform/), create a `.env` file:

```bash
# Windows/Mac/Linux - Create empty file first
touch .env

# Then edit it with this content:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_root_password
DB_NAME=ecoplatform
JWT_SECRET=your_super_secret_key_minimum_32_characters_for_security
PORT=3000
```

**Replace:**
- `your_mysql_root_password` → Your actual MySQL root password
- `your_super_secret_key_*` → A long random string (use a password generator)

### 3. Install & Start

```bash
# Install dependencies
npm install

# Start server
npm start
```

**Expected output:**
```
✅ Connected to MySQL!
🚀 EcoPlatform Server Started
📍 URL: http://localhost:3000
⚙️  Environment: development
✅ Ready to accept connections
```

---

## ✅ Testing Checklist

### Test 1: Frontend Loads

1. Open browser → `http://localhost:3000`
2. You should see the home page with:
   - 🌿 EcoPlatform logo
   - Hero section with "Learn. Play. Save the Planet."
   - Feature cards
   - "Get Started" button

### Test 2: Server Health

```bash
# In terminal (from project directory)
curl http://localhost:3000/api/health

# Expected response:
# {"status":"✅ Server is running",...}
```

### Test 3: Register New Account

1. Click "Get Started" button
2. Click "Register here" link
3. Fill form:
   - Username: `testuser` (or any 3+ chars)
   - Email: `test@example.com` (or unique email)
   - Password: `password123`
   - Confirm: `password123`
4. Click "Register →"

**Expected:**
- ✅ Green message: "Registration successful!"
- Form switches to Login mode
- You can now login

### Test 4: Login to Dashboard

1. Email: `test@example.com`
2. Password: `password123`
3. Click "Login →"

**Expected:**
- ✅ Green message: "Login successful!"
- Redirects to Dashboard
- Shows username and level
- Shows module progress cards

### Test 5: Try a Quiz

1. On Dashboard, click "📚 Choose a Module"
2. Select a module (e.g., 🌡️ Climate)
3. Choose difficulty (e.g., "Easy")
4. Answer 3 questions
5. See results with XP earned

**Expected:**
- Questions load with images ✓
- Can select answers ✓
- See feedback (✅ Correct / ❌ Wrong) ✓
- See explanation ✓
- Results show XP ✓

### Test 6: Verify Database

```sql
-- Check registered user
USE ecoplatform;
SELECT * FROM users WHERE email = 'test@example.com';

-- Should show:
-- id | username | email | xp | level | ...
-- 1  | testuser | test@example.com | 0 | 1 | ...
```

### Test 7: Logout & Login Again

1. Click "Logout" in dashboard navbar
2. Redirected to home page
3. Try logging in again with same credentials
4. Should work! ✅

---

## 📊 Data Flow Verification

### When you Register:

```
Frontend Form
    ↓
/api/auth/register (POST)
    ↓
Backend validates input
    ↓
Check if email exists
    ↓
Hash password with bcryptjs
    ↓
Insert into users table
    ↓
Return success response
    ↓
User sees: ✅ Registration successful!
```

### When you Login:

```
Frontend Form
    ↓
/api/auth/login (POST)
    ↓
Backend validates input
    ↓
Find user by email
    ↓
Compare password hash
    ↓
Generate JWT token
    ↓
Return token + user data
    ↓
Frontend stores in localStorage
    ↓
User sees dashboard ✅
```

---

## 🔍 Debug Mode

### View Terminal Logs

Run server with logs:
```bash
npm start 2>&1 | tee server.log

# This shows:
# Every request made
# Database connection status
# Any errors that occur
```

### Browser Console (F12)

1. Press F12 in browser
2. Go to Console tab
3. Try register/login
4. Watch for any JavaScript errors

### Network Tab (F12)

1. Press F12 → Network tab
2. Try register/login
3. Look for POST request to `/api/auth/register` or `/api/auth/login`
4. Click request → Response tab to see backend response

### LocalStorage (F12)

1. Press F12 → Application tab
2. Left sidebar → Local Storage
3. Click `http://localhost:3000`
4. After login, you should see:
   - token
   - userId
   - username
   - userEmail
   - userLevel
   - userXP

---

## ❌ Troubleshooting

### "Server error. Is your backend running?"

```bash
# Check if npm start is running in terminal
# You should see:
# ✅ Connected to MySQL!

# If not, start it:
npm start

# If still fails, check MySQL:
mysql -u root -p
# Type your password, you should enter MySQL shell
```

### "❌ Database connection failed"

```bash
# Verify .env file exists
cat .env

# Should show:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=...

# Test connection manually
mysql -u root -p -h localhost -D ecoplatform
# If this fails, check MySQL password/running status
```

### "⚠️ All fields are required"

Make sure you filled:
- For Register: username, email, password, confirm password
- For Login: email, password

### "⚠️ Email already registered"

Use a different email:
```sql
-- Check registered emails
SELECT email FROM users;

-- Or delete old user
DELETE FROM users WHERE email = 'test@example.com';
```

### User data not saved in database

1. Check database tables exist:
```sql
USE ecoplatform;
SHOW TABLES;
-- Should show: users, progress, user_badges
```

2. Check connection works:
```bash
npm start
# Look for: ✅ Connected to MySQL!
```

3. Check .env credentials are correct

---

## 🎯 Success Criteria

Your setup is working when:

✅ `npm start` shows "✅ Connected to MySQL!"  
✅ Can open http://localhost:3000  
✅ Can register with any email  
✅ Can login with registered email  
✅ Dashboard loads after login  
✅ Can see username on dashboard  
✅ Can select and take a quiz  
✅ XP updates after quiz  
✅ Can logout and login again  
✅ User data persists in database  

---

## 📝 Test Data

Use these to test:

**Test User 1:**
- Username: ecowarrior
- Email: eco@test.com
- Password: secure123

**Test User 2:**
- Username: planethero
- Email: planet@test.com
- Password: password456

---

## 🔄 Full Reset (If Needed)

```bash
# 1. Stop server
# Press Ctrl+C in terminal

# 2. Drop and recreate database
mysql -u root -p
# Enter password, then:
DROP DATABASE IF EXISTS ecoplatform;
CREATE DATABASE ecoplatform;
USE ecoplatform;

# 3. Run all CREATE TABLE commands from above

# 4. Start fresh
npm start

# 5. Try register/login again
```

---

## 📞 Need Help?

1. **Check logs**: Look at terminal where `npm start` is running
2. **Check console**: Press F12 in browser, look for errors
3. **Read guides**:
   - `AUTH_TROUBLESHOOTING.md` → Auth-specific issues
   - `DATABASE_SETUP.md` → Database setup issues
   - `README.md` → General info

---

## 🎉 You're Ready!

Once all ✅ are green, your EcoPlatform is ready to use!

1. Open http://localhost:3000
2. Click "Get Started"
3. Register → Login → Explore modules → Take quizzes
4. Watch your XP grow! 🚀

---

**Happy Learning!** 🌿🌍⚡
