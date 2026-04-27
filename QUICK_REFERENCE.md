# 🌿 EcoPlatform - Quick Reference Card

## 🚀 Getting Started (2 minutes)

```bash
# 1. Install
npm install

# 2. Create .env
touch .env

# 3. Add to .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=ecoplatform
JWT_SECRET=secret123
PORT=3000

# 4. Start
npm start

# 5. Open
http://localhost:3000
```

---

## 📚 Module System

### All 4 Modules
| Icon | Module | Questions | Difficulties |
|------|--------|-----------|-------|
| 🌡️ | Climate & Global Warming | 3 | ✅ Easy, Medium, Hard |
| 🌊 | Oceans & Marine Life | 3 | ✅ Easy, Medium, Hard |
| 🦁 | Wildlife & Biodiversity | 3 | ✅ Easy, Medium, Hard |
| ⚡ | Renewable Energy | 3 | ✅ Easy, Medium, Hard |

**Total: 36 questions**

---

## 🎯 XP System

```
Easy     = 10 XP per question (max 50)
Medium   = 12 XP per question (max 60) [+2 bonus]
Hard     = 15 XP per question (max 75) [+5 bonus]

Perfect Score (100%)  = +50% bonus
Great Job (80%+)      = ⭐ Badge
Passed (50%+)         = ✅ Badge
```

---

## 🏆 Badge Levels

| Badge | XP Needed | Icon |
|-------|-----------|------|
| Eco Beginner | 50 | 🌱 |
| Green Learner | 200 | 🌿 |
| Earth Guardian | 500 | 🌍 |
| Eco Master | 1000 | 🏆 |
| Perfect Score | 100% | 🔥 |
| Great Job | 80%+ | ⭐ |
| Passed | 50%+ | ✅ |

---

## 📂 File Organization

```
public/
  ├── index.html          (Home)
  ├── login.html          (Login/Register)
  ├── modules.html        (Module selection) ✨ NEW
  ├── quiz.html           (Quiz interface)  📊 Enhanced
  ├── dashboard.html      (User dashboard)  📊 Enhanced
  ├── leaderboard.html    (Rankings)        📊 Enhanced
  ├── app.js              (Main logic)      📊 Enhanced
  ├── modules.js          (Module data)     ✨ NEW
  ├── questions.js        (Old questions)   
  └── style.css           (Styling)
```

---

## 🔧 Edit Modules

**File:** `public/modules.js`

```javascript
{
  id: 'module-id',
  name: '🎨 Module Name',
  icon: '🎨',
  description: 'Description',
  questions: [
    {
      id: 1,
      text: 'Question?',
      image: 'url',
      options: ['A', 'B', 'C', 'D'],
      correct: 0,              // Answer index
      difficulty: 'Easy',       // Easy/Medium/Hard
      explanation: 'Why...'
    }
  ]
}
```

---

## 🎨 Change Colors

**File:** `public/style.css`

```css
/* Main colors */
--primary: #52b788    (Green)
--light: #74c69d      (Light Green)
--dark: #0f2027       (Dark)
--card: #1b4332       (Card BG)
--gold: #d4a017       (Badges)

/* Easy/Medium/Hard */
.difficulty-easy      (Green)
.difficulty-medium    (Orange #f4a261)
.difficulty-hard      (Red #e76f51)
```

---

## 📊 API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile/:id
```

### Quiz
```
GET  /api/quiz
POST /api/quiz/submit
GET  /api/quiz/badges/:userId
POST /api/quiz/check-badges/:userId
```

### Leaderboard
```
GET  /api/leaderboard
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Module not loading | Check `modules.js` is loaded before `app.js` |
| Images not showing | Check image URLs are valid |
| Quiz freezing | Clear cache: `Ctrl+Shift+Delete` |
| Login fails | Check `.env` JWT_SECRET |
| DB error | Verify MySQL running and credentials |
| XP not updating | Check `progress` table exists |

---

## 🔑 Environment Variables

| Variable | Example | Required |
|----------|---------|----------|
| DB_HOST | localhost | ✅ Yes |
| DB_USER | root | ✅ Yes |
| DB_PASSWORD | pass123 | ✅ Yes |
| DB_NAME | ecoplatform | ✅ Yes |
| JWT_SECRET | key123 | ✅ Yes |
| PORT | 3000 | ❌ No |

---

## 📄 Key Features

| Feature | Status | Location |
|---------|--------|----------|
| 4 Learning Modules | ✅ | `modules.js` |
| Multiple Difficulties | ✅ | `quiz.html` |
| Question Images | ✅ | `modules.js` |
| Explanations | ✅ | `modules.js` |
| Module Progress | ✅ | `dashboard.html` |
| XP System | ✅ | `app.js` |
| Badges | ✅ | `dashboard.html` |
| Leaderboard | ✅ | `leaderboard.html` |
| Responsive Design | ✅ | `style.css` |

---

## 🎯 User Flow

```
1. Home (index.html)
   ↓ Click "Get Started"
2. Login/Register (login.html)
   ↓ Enter credentials
3. Dashboard (dashboard.html)
   ↓ Click "Choose Module"
4. Modules (modules.html)
   ↓ Select module + difficulty
5. Quiz (quiz.html)
   ↓ Answer questions
6. Results
   ↓ View XP earned
7. Back to Dashboard
```

---

## 📈 Database Tables

### users
```sql
id INT | username VARCHAR | xp INT | level INT | streak INT
```

### progress
```sql
id INT | user_id INT | module_id VARCHAR | score INT | xp_earned INT
```

### user_badges
```sql
id INT | user_id INT | badge_name VARCHAR
```

---

## 🔄 Update Module Questions

**Location:** `public/modules.js`

```javascript
// Find the module
const climateModule = QUIZ_MODULES[0];

// Add new question
climateModule.questions.push({
  id: 99,
  text: 'New question?',
  image: 'url',
  options: ['A', 'B', 'C', 'D'],
  correct: 1,
  difficulty: 'Medium',
  explanation: 'Explanation...'
});
```

---

## 💻 Terminal Commands

```bash
# Start server
npm start

# Stop server
Ctrl + C

# View logs
npm start  # Shows logs in terminal

# Install package
npm install package-name

# Update dependencies
npm update

# Check Node version
node --version

# Check installed packages
npm list
```

---

## 🌐 URLs

```
Home          http://localhost:3000
Modules       http://localhost:3000/modules.html
Quiz          http://localhost:3000/quiz.html
Dashboard     http://localhost:3000/dashboard.html
Leaderboard   http://localhost:3000/leaderboard.html
Login         http://localhost:3000/login.html
```

---

## 🎁 Add New Database Fields

```sql
-- Add streak to users
ALTER TABLE users ADD COLUMN streak INT DEFAULT 0;

-- Add difficulty tracking
ALTER TABLE progress ADD COLUMN difficulty VARCHAR(50);

-- Add module tracking
ALTER TABLE progress ADD COLUMN module_id VARCHAR(255);
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 480px) { ... }

/* Tablet */
@media (max-width: 768px) { ... }

/* Small Desktop */
@media (max-width: 1024px) { ... }

/* Large Desktop */
@media (min-width: 1440px) { ... }
```

---

## 🔒 Security Quick Tips

✅ Use strong JWT_SECRET (32+ chars)
✅ Never commit `.env` to git
✅ Hash passwords with bcryptjs
✅ Use environment variables for secrets
✅ Validate all user inputs
✅ Use HTTPS in production

---

## 📚 Documentation Links

- **Features:** See `FEATURES.md`
- **Setup:** See `SETUP.md`
- **API:** See `API_DOCS.md`
- **Enhancements:** See `ENHANCEMENTS.md`
- **This Card:** See `QUICK_REFERENCE.md`

---

## ⚡ Performance Tips

1. **Compress images** → Use smaller JPGs
2. **Minify code** → For production
3. **Database indexes** → On frequently queried columns
4. **Browser caching** → CSS/JS static files
5. **Lazy load images** → Load on scroll

---

## 🎯 Next Steps

1. ✅ Set up `.env` file
2. ✅ Create MySQL database
3. ✅ Run `npm install`
4. ✅ Start server with `npm start`
5. ✅ Visit `http://localhost:3000`
6. ✅ Create account & take quiz!
7. ⭐ Customize modules in `modules.js`
8. 🎨 Update colors in `style.css`

---

## 📞 Quick Debugging

```javascript
// In browser console (F12):
console.log(QUIZ_MODULES);         // See modules
console.log(filteredQuestions);    // See current questions
console.log(localStorage);          // See stored data
console.log(currentQuestion);       // Debug quiz

// In Node terminal:
npm start                           // See server logs
curl http://localhost:3000/api/    // Test endpoints
```

---

## 🏆 You're All Set!

Your enhanced EcoPlatform is ready with:
- 📚 4 full modules
- 🖼️ Images in every question
- ⚡ 3 difficulty levels
- 📊 Advanced dashboards
- 🏆 Improved leaderboards
- 📖 Complete documentation

**Start learning now!** 🌿🌍

---

*Version 1.0 | April 7, 2026*  
*Keep this card handy for quick reference!*
