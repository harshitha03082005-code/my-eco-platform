# 🚀 ECHO HIVE Complete Deployment Guide

**Full platform setup, testing, and production deployment for the ECHO HIVE environmental education platform.**

---

## 📋 Project Overview

**ECHO HIVE** is a gamified environmental education platform with:
- ✅ 7 learning modules with quizzes
- ✅ Real-world activities with photo submission
- ✅ Badge & XP tracking system
- ✅ Admin verification panel for teachers
- ✅ Leaderboard with filtering
- ✅ Offline activity logging
- ✅ Responsive mobile-first design

---

## 🛠️ Technology Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- Responsive design (mobile-first)
- LocalStorage for offline data
- Fetch API for async requests

**Backend:**
- Node.js + Express.js
- MySQL 5.7+
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- multer (file uploads)

**Deployment Ready:**
- All dependencies in package.json
- Environment variables via .env
- Error handling & logging
- CORS enabled for APIs

---

## 1️⃣ LOCAL DEVELOPMENT SETUP

### Step 1.1: Install Dependencies

```bash
cd /path/to/eco-platform

# Install all packages
npm install

# Verify installation
npm list
```

**Key packages installed:**
- express (v5.2.1) - Web framework
- mysql2 (v3.20.0) - Database client
- bcryptjs (v3.0.3) - Password hashing
- jsonwebtoken (v9.0.3) - Auth tokens
- cors (latest) - Cross-origin requests
- multer (latest) - File uploads
- dotenv (latest) - Environment config

### Step 1.2: Create .env File

In project root (/eco-platform/.env):

```bash
# Copy template
cp .env.example .env

# Edit with your values
nano .env   # or use VS Code
```

**Complete .env template:**

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_root_password
DB_NAME=ecoplatform

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Secret (password for tokens)
# Generate using: openssl rand -base64 32
JWT_SECRET=your_32_character_random_string_here_minimum_32_chars

# File Upload Configuration
UPLOAD_DIR=public/uploads
MAX_FILE_SIZE=52428800

# Email (optional, for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

**Generate secure JWT_SECRET:**
```bash
# On Mac/Linux
openssl rand -base64 32

# On Windows PowerShell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((1..32 | ForEach-Object {[char](Get-Random -Minimum 33 -Maximum 127)}) -join ''))
```

### Step 1.3: Setup MySQL Database

```bash
# Start MySQL (Mac)
mysql.server start

# Or Homebrew
brew services start mysql-server

# Create database and tables
mysql -u root -p < DATABASE_SETUP.md
# (Copy entire SQL block from DATABASE_SETUP.md)
```

**Verify database:**
```bash
mysql -u root -p

USE ecoplatform;
SHOW TABLES;  -- Should show 5 tables
SELECT COUNT(*) FROM users;  -- Should return 0
```

### Step 1.4: Start Development Server

```bash
# From project root
npm start

# Expected output:
# ✅ Connected to MySQL!
# 🚀 EcoPlatform Server Started
# 📍 URL: http://localhost:3000
# ✅ Ready to accept connections
```

### Step 1.5: Test in Browser

Open: http://localhost:3000

**You should see:**
- 🌿 ECHO HIVE homepage
- Hero section with "Learn. Play. Save the Planet"
- Feature cards
- "Get Started" button

---

## 2️⃣ TESTING THE PLATFORM

### Test 2.1: Complete User Journey

**1. Register New Account**
```
1. Click "Get Started" → "Register here"
2. Fill form:
   - Username: testuser (3+ chars)
   - Email: test@example.com
   - Password: password123 (6+ chars)
   - Confirm: password123
3. Click "Register →"
4. See: "✅ Registration successful!"
```

**Verify in database:**
```bash
mysql -u root -p ecoplatform
SELECT * FROM users WHERE email = 'test@example.com';
# Should show new user with role='student'
```

**2. Login with Same Credentials**
```
1. Link switches to Login
2. Email: test@example.com
3. Password: password123
4. Click "Login →"
5. See: "✅ Login successful!"
6. Redirects to Dashboard
```

**Verify in localStorage (Browser F12):**
```javascript
// In browser console
localStorage.getItem('token')  // Should show JWT
localStorage.getItem('username')  // Should show 'testuser'
localStorage.getItem('userXP')  // Should show '0'
```

**3. Take a Quiz**
```
1. Dashboard → Choose a Module
2. Select: ♻️ Waste Management
3. Choose Difficulty: Easy
4. Answer 6 questions
5. See results: Score + XP earned
6. XP updates in localStorage
```

**Verify progress in database:**
```bash
SELECT * FROM progress WHERE user_id = 1;
# Should show completed quiz
```

**4. Submit an Activity**
```
1. Module page → Choose Activity: "Home Waste Audit"
2. Upload 2 photos (can use any image files)
3. Fill form responses
4. Click "Submit for Verification"
5. See: "✅ Activity submitted!"
```

**5. Check Admin Panel (Teacher View)**
```
1. Login as a teacher (set role='teacher')
2. Go to: http://localhost:3000/admin.html
3. See pending activity submissions
4. Click "Review"
5. Approve → XP awarded + badge given
```

### Test 2.2: API Testing with curl

**1. Health Check**
```bash
curl http://localhost:3000/api/health

# Response:
# {"status":"✅ Server is running","uptime":123...}
```

**2. Register via API**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"curluser",
    "email":"curl@test.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'

# Response:
# {"message":"✅ User registered successfully!","userId":2}
```

**3. Login via API**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"curl@test.com",
    "password":"password123"
  }'

# Response:
# {"message":"✅ Login successful!","token":"eyJ...","username":"curluser"}
```

**4. Get User Profile**
```bash
TOKEN="your_jwt_token_here"

curl -X GET http://localhost:3000/api/auth/profile/1 \
  -H "Authorization: Bearer $TOKEN"

# Response:
# {"id":1,"username":"curluser","email":"curl@test.com","xp":0,"level":1}
```

### Test 2.3: Browser DevTools Testing

**1. Check Console (F12)**
```
- No red errors
- Login/Register logs showing
- Network requests successful
```

**2. Check Network Tab**
```
- POST /api/auth/login → 200 OK
- GET /api/quiz (module data) → 200 OK
- POST /api/activities/submit → 201 Created
```

**3. Check LocalStorage**
```
- token: eyJ...
- userId: 1
- username: testuser
- userLevel: 1
- userXP: 0
```

---

## 3️⃣ PRODUCTION DEPLOYMENT

### Deploy to Heroku

#### 3.1: Prepare Project

```bash
# Add Procfile
echo "web: npm start" > Procfile

# Add runtime
echo "18.17.0" > .node-version

# Ensure package-lock.json exists
npm i

# Commit to git
git add .
git commit -m "Ready for deployment"
```

#### 3.2: Setup Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create Heroku app
heroku create your-ecoplatform-app

# Add MySQL (ClearDB)
heroku addons:create cleardb:ignite

# Get database URL
heroku config | grep CLEARDB_DATABASE_URL
```

#### 3.3: Update config/db.js for Heroku

```javascript
// config/db.js
let connection;

if (process.env.CLEARDB_DATABASE_URL) {
  // Production: Parse Heroku URL
  const url = require('url');
  const dbUrl = url.parse(process.env.CLEARDB_DATABASE_URL);
  
  connection = mysql.createConnection({
    host: dbUrl.hostname,
    user: dbUrl.auth.split(':')[0],
    password: dbUrl.auth.split(':')[1],
    database: dbUrl.pathname.slice(1)
  });
} else {
  // Development: Use .env
  connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });
}
```

#### 3.4: Set Environment Variables

```bash
# Database config
heroku config:set DB_HOST=your_host
heroku config:set DB_USER=your_user
heroku config:set DB_PASSWORD=your_password
heroku config:set DB_NAME=ecoplatform

# JWT Secret
heroku config:set JWT_SECRET="your_secure_32_char_secret"

# Node env
heroku config:set NODE_ENV=production
```

#### 3.5: Deploy

```bash
# Push to Heroku
git push heroku main

# Monitor logs
heroku logs --tail

# Test deployment
heroku open
# Should see homepage at https://your-ecoplatform-app.herokuapp.com
```

### Deploy to AWS/DigitalOcean

#### 3.1: Setup Server

```bash
# Ubuntu 20.04 LTS instance

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL
sudo apt install -y mysql-server

# Install PM2 (process manager)
sudo npm install -g pm2
```

#### 3.2: Clone and Setup

```bash
# Clone repo
git clone your_repo /opt/eco-platform
cd /opt/eco-platform

# Install dependencies
npm install --production

# Create .env
cp .env.example .env
# Edit with production values
nano .env
```

#### 3.3: Setup MySQL

```bash
# Secure MySQL
sudo mysql_secure_installation

# Create database
mysql -u root -p < DATABASE_SETUP.md
```

#### 3.4: Start with PM2

```bash
# Create ecosystem config
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'eco-platform',
    script: './server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
EOF

# Start with PM2
pm2 start ecosystem.config.js
pm2 startup
pm2 save
```

#### 3.5: Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx config
sudo cat > /etc/nginx/sites-available/eco-platform << 'EOF'
upstream eco-platform {
  server 127.0.0.1:3000;
  server 127.0.0.1:3001;
  server 127.0.0.1:3002;
  server 127.0.0.1:3003;
}

server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://eco-platform;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }

  location /public {
    alias /opt/eco-platform/public;
  }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/eco-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 3.6: Setup SSL (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

---

## 4️⃣ MONITORING & MAINTENANCE

### Monitor Server Health

```bash
# Check PM2 status
pm2 status
pm2 logs eco-platform

# Monitor system
htop

# Check disk space
df -h
```

### Database Maintenance

```bash
# Regular backups
mysqldump -u root -p ecoplatform > backup_$(date +%Y%m%d_%H%M%S).sql

# Check table sizes
SELECT table_name, ROUND(((data_length + index_length) / 1024 / 1024), 2) AS size_mb
FROM information_schema.tables
WHERE table_schema = 'ecoplatform';

# Optimize tables
OPTIMIZE TABLE users;
OPTIMIZE TABLE progress;
OPTIMIZE TABLE activity_submissions;
```

### Monitor Logs

```bash
# Application logs
tail -f /opt/eco-platform/logs/app.log

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# MySQL logs
sudo tail -f /var/log/mysql/error.log
```

---

## 5️⃣ SCALING & OPTIMIZATION

### Frontend Optimization

```bash
# Minify CSS/JS
npm install -D uglify-js clean-css

# Enable gzip compression
# (Already enabled in Nginx config)

# Cache static files
# Update Nginx to add Cache-Control headers
```

### Database Optimization

```sql
-- Add indexes for common queries
CREATE INDEX idx_users_xp ON users(xp);
CREATE INDEX idx_progress_user_module ON progress(user_id, module_id);
CREATE INDEX idx_activity_status ON activity_submissions(status);

-- Archive old data (> 1 year)
DELETE FROM quizzes WHERE completed_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);
```

### Load Balancing

```bash
# Use multiple Node instances (already in PM2 config)
# Use MySQL replication for read scaling
# Use Redis for session caching (optional)
```

---

## ✅ DEPLOYMENT CHECKLIST

- [ ] MySQL database created with all 5 tables
- [ ] .env file configured with all variables
- [ ] npm install completed
- [ ] npm start successful (no errors)
- [ ] Register accounts working
- [ ] Login with new account working
- [ ] Quiz completion working
- [ ] Activity submission working
- [ ] Admin panel accessible
- [ ] All APIs responding (test with curl)
- [ ] LocalStorage saving correctly
- [ ] Responsive design on mobile (test)
- [ ] Database backup strategy in place
- [ ] SSL certificate active (production)
- [ ] Email notifications configured (optional)
- [ ] Analytics setup (optional)

---

## 🆘 TROUBLESHOOTING DEPLOYMENT

### "Database connection failed"

```bash
# Check MySQL is running
sudo systemctl status mysql

# Test connection
mysql -u root -p -e "USE ecoplatform; SHOW TABLES;"

# Check .env credentials
cat .env | grep DB_
```

### "Port 3000 already in use"

```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### "Upload directory doesn't exist"

```bash
# Create uploads directory
mkdir -p public/uploads
chmod 755 public/uploads
```

### "JWT token expired"

```bash
# Token lasts 7 days, user must login again
# Or extend token expiry in routes/auth.js:
// expiresIn: '30d'  (instead of '7d')
```

---

## 📞 Support & Documentation

- **API Docs:** See API_DOCS.md
- **Database:** See DATABASE_SETUP.md  
- **Setup:** See COMPLETE_SETUP.md
- **Debug:** See LOGIN_DEBUG.md
- **Features:** See FEATURES.md

---

## 🎉 Success Criteria

Your deployment is complete when:

✅ Users can register and login  
✅ Quiz modules load and score  
✅ Activities can be submitted  
✅ Teachers can review activities  
✅ Leaderboard shows users ranked by XP  
✅ Badges awarded upon approval  
✅ Mobile-responsive design works  
✅ HTTPS enabled (production)  
✅ Database backups automated  
✅ Error logging in place  

---

**Ready to launch ECHO HIVE! 🌿🌍⚡**
