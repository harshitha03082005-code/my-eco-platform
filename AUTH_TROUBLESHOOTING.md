# 🔐 Login/Register Troubleshooting Guide

## Issues & Solutions

### 1. "Server error. Is your backend running?"

**Cause:** Backend server is not running

**Solutions:**
```bash
# Check if server is running on port 3000
netstat -an | grep 3000

# Kill any process on port 3000
lsof -i :3000
kill -9 <PID>

# Start server again
npm start
```

**Expected:** You should see:
```
✅ Connected to MySQL!
🚀 EcoPlatform Server Started
📍 URL: http://localhost:3000
```

---

### 2. "⚠️ Email not found" or "⚠️ Invalid password"

**Cause:** User doesn't exist or wrong password

**Solutions:**
- Verify you registered first
- Check email spelling (case-insensitive but exact)
- Reset password or re-register with correct email
- View registered users in database:

```sql
SELECT email, username FROM users;
```

---

### 3. "❌ Database connection failed"

**Cause:** MySQL not running or wrong credentials

**Solutions:**

**macOS:**
```bash
# Start MySQL
brew services start mysql

# Check if running
mysql -u root
```

**Windows:**
```bash
# Start MySQL service
net start MySQL80  # or your version

# Check connection
mysql -u root -p
```

**Linux:**
```bash
# Start MySQL
sudo systemctl start mysql

# Check status
sudo systemctl status mysql
```

**Verify credentials in `.env`:**
```bash
# Test connection manually
mysql -u root -p -h localhost -D ecoplatform
```

---

### 4. "⚠️ Email already registered"

**Cause:** Email already exists in database

**Solutions:**
- Use a different email
- Or delete the old user:

```sql
DELETE FROM users WHERE email = 'your@email.com';
```

---

### 5. "⚠️ Username already taken"

**Cause:** Username already exists

**Solutions:**
- Choose a different username
- Check existing usernames:

```sql
SELECT username FROM users;
```

---

### 6. "⚠️ All fields are required"

**Cause:** One or more fields are empty

**Solutions:**
- For Login: Email and password required
- For Register: Username, email, password, confirm password all required
- Check nothing is blank before submitting

---

### 7. "⚠️ Please enter a valid email address"

**Cause:** Email format is invalid

**Solutions:**
- Use format: `name@example.com`
- Include @ symbol
- Include domain with dot (e.g., .com)

---

### 8. "⚠️ Password must be at least 6 characters"

**Cause:** Password too short

**Solutions:**
- Use 6+ characters
- Combine letters, numbers, symbols for security
- Example: `MyPass123!`

---

### 9. "⚠️ Passwords do not match"

**Cause:** Confirm password doesn't match password

**Solutions:**
- Type password carefully in both fields
- Password is case-sensitive
- Check caps lock

---

### 10. "⚠️ Registration failed" (Generic error)

**Cause:** Unknown database or validation error

**Solutions:**
1. Check server logs in terminal (look for error message)
2. Verify .env file has correct database name
3. Check database tables exist:

```sql
USE ecoplatform;
SHOW TABLES;
DESC users;
```

4. Check for typos in email or fields
5. Try again with different data

---

## Step-by-Step Debugging

### Step 1: Verify Backend is Running

```bash
# In terminal
npm start

# Expected output:
# ✅ Connected to MySQL!
# 🚀 EcoPlatform Server Started
# 📍 URL: http://localhost:3000
```

### Step 2: Check Network Request

In browser:
1. Press F12 (Developer Tools)
2. Go to Network tab
3. Try login/register
4. Look for POST request to `/api/auth/login` or `/api/auth/register`
5. Click it and check Response tab for error details

### Step 3: Verify Database

```bash
mysql -u root -p
USE ecoplatform;

# Check if users table exists
SHOW TABLES;

# See all users
SELECT * FROM users;

# Check user with specific email
SELECT * FROM users WHERE email = 'test@example.com';
```

### Step 4: Test API Directly

```bash
# Test if server is responding
curl http://localhost:3000/api/health

# Test registration
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test99@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test99@example.com",
    "password": "password123"
  }'
```

---

## Browser Console Errors

Open browser console (F12) and look for messages like:

| Error | Meaning |
|-------|---------|
| `fetch() failed` | Network error - check server is running |
| `JSON.parse error` | Server returned invalid data |
| `TypeError: Cannot read property` | JavaScript error - check app.js |
| `CORS error` | Backend CORS not configured |

---

## .env File Checklist

```bash
# ✅ File exists?
ls -la .env

# ✅ Has correct values?
cat .env

# ✅ Has no extra spaces?
DB_HOST=localhost (NOT DB_HOST = localhost)

# ✅ Correct database name?
DB_NAME=ecoplatform

# ✅ Correct MySQL credentials?
# Test: mysql -u [USER] -p[PASSWORD] -h [HOST] -D [DATABASE]
```

---

## Common Error Messages Explained

### "ER_ACCESS_DENIED_FOR_USER"
```
Your MySQL password is wrong
→ Check DB_PASSWORD in .env
```

### "ER_NO_DB_ERROR"
```
Database doesn't exist
→ Run: CREATE DATABASE ecoplatform;
```

### "ER_NO_SUCH_TABLE"
```
Users table doesn't exist
→ Run database setup SQL commands
```

### "ER_DUP_ENTRY"
```
Email or username already exists
→ Use different email/username or delete old user
```

### "ENOTFOUND localhost"
```
MySQL server not running
→ Start MySQL: npm install mysql2
```

---

## Reset Everything (Nuclear Option)

If all else fails:

```bash
# 1. Stop server
# Press Ctrl+C in terminal

# 2. Delete database
mysql -u root -p -e "DROP DATABASE IF EXISTS ecoplatform;"

# 3. Run database setup
# Run all SQL CREATE commands from DATABASE_SETUP.md

# 4. Start fresh
npm start

# 5. Test with new account
# Use http://localhost:3000/login.html
```

---

## Real-Time Debugging

### Enable verbose logging

Add to server.js (routes/auth.js):
```javascript
console.log('Register attempt:', { username, email, password: '***' });
console.log('Database query result:', results);
```

### Monitor requests

```bash
# Watch all requests
npm start 2>&1 | grep -i "post\|error\|failed"
```

### Show all queries

```sql
-- Enable query log
SET GLOBAL general_log = 'ON';
SET GLOBAL log_output = 'TABLE';

-- View log
SELECT * FROM mysql.general_log;

-- Disable when done
SET GLOBAL general_log = 'OFF';
```

---

## Test Accounts

After setup, test with these:

```
Username: testuser
Email: test@example.com
Password: password123
```

Or create your own:

```
Username: (any 3+ chars)
Email: (valid format)
Password: (6+ chars)
Confirm: (must match)
```

---

## Contact Info

If still stuck:
1. Check ALL error messages in console (F12)
2. Check terminal where npm start is running
3. Verify .env file exists with correct values
4. Try fresh database setup
5. Test with curl commands to isolate issue

---

## Working Setup Checklist

- [ ] MySQL is running and accessible
- [ ] `.env` file exists with correct credentials
- [ ] `npm install` completed successfully
- [ ] Database `ecoplatform` exists
- [ ] All tables created (users, progress, user_badges)
- [ ] `npm start` shows "✅ Connected to MySQL!"
- [ ] Frontend loads at http://localhost:3000
- [ ] Can create test account
- [ ] Can login with test account
- [ ] Token stored in localStorage (F12 → Application → Local Storage)
- [ ] Dashboard loads after login

Once all ✅ are checked, your auth is working!

---

**Need more help?** Check the main README.md or API_DOCS.md files!
