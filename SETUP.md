# 🌍 EcoPlatform - Complete Setup & Deployment Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [New Features Overview](#new-features-overview)
3. [File Structure](#file-structure)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [Features Detailed](#features-detailed)
7. [Customization](#customization)
8. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd eco-platform
npm install
```

### 2. Create .env File
```bash
touch .env
```

Add these variables:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecoplatform
JWT_SECRET=your_secret_key_here
PORT=3000
```

### 3. Start the Server
```bash
npm start
# or
node server.js
```

### 4. Open in Browser
```
http://localhost:3000
```

---

## ✨ New Features Overview

### 🎓 Learning Modules System
Your platform now has **4 complete learning modules**:

| Module | Icon | Difficulty | Questions |
|--------|------|-----------|-----------|
| Climate & Global Warming | 🌡️ | Easy, Medium, Hard | 3 each |
| Oceans & Marine Life | 🌊 | Easy, Medium, Hard | 3 each |
| Wildlife & Biodiversity | 🦁 | Easy, Medium, Hard | 3 each |
| Renewable Energy | ⚡ | Easy, Medium, Hard | 3 each |

**Total: 36 questions across all modules and difficulties**

### 🖼️ Visual Learning
- Every question includes a **contextual image**
- Beautiful image display in quiz interface
- Uses royalty-free environmental photography
- Improves knowledge retention

### ⚡ Difficulty Levels
```
Easy     → 0 bonus XP   (Foundation level)
Medium   → +2 bonus XP  (Intermediate)
Hard     → +5 bonus XP  (Advanced)
```

### 🎯 Enhanced User Dashboard
- **Visual profile** with level circle
- **Module progress** tracking
- **Statistics dashboard** with 4 key metrics
- **Achievement badges** display
- **XP progression bar** with visual feedback

### 🏆 Improved Leaderboard
- **Podium display** for top 3
- **50+ player rankings** (scalable)
- **Time-based filtering** (All Time, Weekly, Monthly)
- **Streak tracking** and display
- **Level badges** on rankings

### 💡 Learning Support
- **Explanations** for every answer
- **Correct answer highlighting**
- **Difficulty badges** on each question
- **Progress visualization** during quiz
- **Performance summary** after quiz

---

## 📁 File Structure

### New Files Created:
```
public/
  ├── modules.html          📚 Module selection page
  └── modules.js            🎓 Module definitions with images
  
FEATURES.md                 📖 Feature documentation
API_DOCS.md                 🔌 API reference guide
SETUP.md                    ⚙️ This file
```

### Enhanced Files:
```
public/
  ├── index.html            💫 Redesigned home with features
  ├── quiz.html             🎯 Enhanced quiz interface
  ├── dashboard.html        📊 Upgraded user dashboard
  ├── leaderboard.html      🏆 Improved rankings
  ├── login.html            🔐 Modern login page
  ├── app.js                🚀 Complete quiz logic
  └── style.css             🎨 Enhanced styling
```

---

## ⚙️ Configuration

### Environment Variables (.env)
```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=ecoplatform

# JWT
JWT_SECRET=your_secret_key_min_32_chars

# Server
PORT=3000
NODE_ENV=development
```

### Database Setup
```sql
-- Create database
CREATE DATABASE ecoplatform;

-- Create users table  
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  xp INT DEFAULT 0,
  level INT DEFAULT 1,
  streak INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create progress table
CREATE TABLE progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  module_id VARCHAR(255),
  difficulty VARCHAR(50),
  score INT,
  total_questions INT,
  xp_earned INT,
  completedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create badges table
CREATE TABLE user_badges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  badge_name VARCHAR(255),
  earnedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 🏃 Running the Application

### Development Mode
```bash
npm install
node server.js
```

Then visit: `http://localhost:3000`

### Production Mode
```bash
NODE_ENV=production npm start
```

### Check if Running
```bash
# Test server
curl http://localhost:3000

# Test API
curl http://localhost:3000/api/leaderboard
```

---

## 🎯 Features Detailed

### Module Selection Flow
```
Home → Login → Dashboard → Modules Page → Select Module + Difficulty → Quiz → Results
```

### XP System
```
Question Score × 10 = Base XP
+ Difficulty Multiplier (1.0, 1.2, 1.5)
+ Perfect Score Bonus (+50%)
= Final XP Earned
```

### Level Progression
```
Level 1:   0-100 XP
Level 2:   100-250 XP
Level 3:   250-450 XP
... (every 50-150 XP)
```

### Badge System
```
🌱 Eco Beginner    (50 XP)
🌿 Green Learner   (200 XP)
🌍 Earth Guardian  (500 XP)
🏆 Eco Master      (1000 XP)
🔥 Perfect Score   (100% on quiz)
⭐ Great Job       (80%+ on quiz)
✅ Passed          (50%+ on quiz)
```

---

## 🎨 Customization Guide

### Adding a New Module

Edit `/public/modules.js`:

```javascript
{
  id: 'your-topic',
  name: '🌍 Topic Name',
  icon: '🌍',
  description: 'Brief description',
  image: 'https://image-url.jpg',
  questions: [
    {
      id: 1,
      text: 'Question text?',
      image: 'https://image-url.jpg',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correct: 0,  // Index of correct answer
      difficulty: 'Easy',  // Easy, Medium, or Hard
      explanation: 'Why this answer is correct and important...'
    }
    // Add more questions...
  ]
}
```

### Changing Color Scheme

Edit `/public/style.css`:

```css
/* Primary colors */
:root {
  --primary-green: #52b788;
  --light-green: #74c69d;
  --dark-bg: #0f2027;
  --card-bg: #1b4332;
  --accent: #d4a017;  /* Gold for badges */
}

/* Apply to element */
button {
  background: var(--primary-green);
}
```

### Customizing Leaderboard

Edit `/public/leaderboard.html`:

```javascript
// Replace mockLeaderboard with actual API call
const mockLeaderboard = [
  { 
    rank: 1, 
    username: 'Player Name',
    xp: 5000,
    level: 15,
    streak: 45
  },
  // Add more...
];
```

### Adjusting XP Rewards

Edit `/public/app.js`:

```javascript
function endQuiz() {
  // Change XP calculation
  const percentage = Math.round((score / filteredQuestions.length) * 100);
  const baseXP = Math.ceil(percentage / 10);
  
  const bonusXP = currentDifficulty === 'Hard' ? 5 : 
                  currentDifficulty === 'Medium' ? 2 : 0;
  
  const xpEarned = baseXP + bonusXP;
  // ...
}
```

---

## 🔍 Troubleshooting

### Issue: "Cannot find module 'mysql2'"
**Solution:**
```bash
npm install mysql2
```

### Issue: Database connection failed
**Solution:**
1. Check `.env` file has correct credentials
2. Verify MySQL is running
3. Ensure database `ecoplatform` exists

```bash
mysql -u root -p
CREATE DATABASE ecoplatform;
```

### Issue: Quiz questions not loading
**Solution:**
1. Check browser console (F12) for errors
2. Ensure `modules.js` is loaded before `app.js`
3. Clear cache: `Ctrl+Shift+Delete`

### Issue: Login not working
**Solution:**
1. Verify JWT_SECRET in `.env`
2. Check user email doesn't exist
3. Password must be 6+ characters

### Issue: XP not updating
**Solution:**
1. Check database schema is correct
2. Verify `progress` table exists
3. Check API response in Network tab

### Issue: Images not showing in quiz
**Solution:**
1. Verify image URLs are valid
2. Check CORS is enabled in server
3. Open browser console for 404 errors

---

## 📊 File Size Overview

```
Total JavaScript: ~50 KB
Total CSS: ~8 KB
Total HTML: ~40 KB
Images: External (Unsplash)
Server: ~15 KB
```

---

## 🔐 Security Considerations

✅ Passwords hashed with bcryptjs
✅ JWT tokens for auth
✅ CORS protection
✅ Input validation required
✅ Environment variables for secrets

⚠️ TODO:
- [ ] Rate limiting on API
- [ ] HTTPS in production
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF tokens

---

## 📈 Performance Tips

1. **Lazy load images**: Use image loading attribute
2. **Minify CSS/JS**: For production
3. **Database indexing**: On user_id and module_id
4. **Caching**: Browser cache for static assets
5. **CDN**: For image delivery

---

## 🚀 Deployment Options

### Heroku
```bash
heroku create eco-platform
git push heroku main
```

### AWS
1. EC2 instance with Node.js
2. RDS for MySQL database
3. S3 for static files

### DigitalOcean
1. Droplet with Node.js
2. App Platform for auto-deployment
3. Managed databases

### Vercel (Frontend Only)
1. Deploy Frontend separately
2. Connect to backend API

---

## 📞 Support & Issues

For help:
1. Check FEATURES.md for features list
2. Check API_DOCS.md for endpoints
3. Review console errors (F12)
4. Check server logs in terminal

---

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [JWT Auth Guide](https://jwt.io/)
- [REST API Best Practices](https://restfulapi.net/)

---

## 📝 License & Attribution

- Environmental images from [Unsplash](https://unsplash.com/)
- Icons from Unicode emoji set
- Built with Express.js, MySQL, and Vanilla JS

---

**Version:** 1.0  
**Last Updated:** April 7, 2026  
**Maintenance Status:** ✅ Active

Happy Learning! 🌿🌍
