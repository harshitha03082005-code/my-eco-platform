# 🌿 ECHO HIVE - Gamified Environmental Education Platform

**A complete web-based learning platform for Indian school and college students to learn, engage, and take action on environmental issues.**

---

## 📚 Platform Features

### 🎓 Learning Modules (7 Topics)
1. **♻️ Waste Management** - Segregation, circular economy, recycling
2. **💧 Water Conservation** - Harvesting, leak prevention, groundwater
3. **🌱 Tree Plantation** - Carbon sequestration, native species, care
4. **⚡ Energy Efficiency** - Renewable energy, home conservation, LED lighting
5. **🚗 Carbon Footprint** - Transport emissions, sustainable choices
6. **🤝 Community Action** - Cleanups, awareness, environmental activism
7. **📚 Eco Education** - Create and share environmental content

**Each module includes:**
- 📝 Short lesson (5 minutes)
- 🎯 Real-world example/case study
- ❓ 6-question quiz (Easy/Medium/Hard)
- 💬 Answer explanations with facts
- 📸 Images from Unsplash
- 🏆 XP rewards per quiz

### 🎮 Gamification Elements
- **XP (Eco Points):** Earned by quizzes and activities
- **Levels:** Based on total XP (Level = XP/1000)
- **Badges:** 7 unique achievement badges
- **Leaderboard:** School-wide rankings
- **Streak:** Consecutive days of learning

### 🎬 Real-World Activities
Students submit photos/videos proving environmental action:
- ♻️ Home Waste Audit (50 XP)
- 💧 Leak Detective (75 XP)
- 🌳 Plant & Pledge (100 XP)
- ⚡ Energy Saver Challenge (70 XP)
- 🚴 Carbon Reduction (60 XP)
- 👥 Community Cleanup (85 XP)
- 🎓 Eco Education (65 XP)

### 👨‍🏫 Teacher/Admin Panel
- Review activity submissions
- Approve/reject with feedback
- Award XP and badges
- View student progress
- Export reports

---

## 🛠️ Technology Stack

**Frontend:** HTML5, CSS3, Vanilla JavaScript  
**Backend:** Node.js, Express.js  
**Database:** MySQL 5.7+  
**Authentication:** JWT + bcryptjs  
**File Uploads:** Multer (with validation)  
**Deployment Ready:** Environment variables, error handling, logging

---

## 📦 Project Structure

```
eco-platform/
├── public/                 # Frontend
│   ├── *.html             # Pages
│   ├── app.js             # Main logic
│   ├── modules.js         # 7 modules with 42 total questions
│   └── style.css          # Responsive design
│
├── routes/                # APIs
│   ├── auth.js           # Login/Register
│   ├── quiz.js           # Quiz endpoints
│   ├── activities.js     # Activity submission
│   └── admin.js          # Teacher panel
│
├── config/
│   └── db.js             # MySQL connection
│
├── server.js             # Express server
├── package.json          # Dependencies
├── DATABASE_SETUP.md     # MySQL schema
├── DEPLOYMENT.md         # Production guide
└── README.md            # This file
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create MySQL database
mysql -u root -p < DATABASE_SETUP.md

# 3. Configure environment
cp .env.example .env
# Edit .env with MySQL credentials

# 4. Start server
npm start

# 5. Open browser
# http://localhost:3000
```

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| [DEPLOYMENT.md](DEPLOYMENT.md) | Full deployment guide (all platforms) |
| [DATABASE_SETUP.md](DATABASE_SETUP.md) | MySQL schema & setup |
| [COMPLETE_SETUP.md](COMPLETE_SETUP.md) | Testing & setup checklist |
| [LOGIN_DEBUG.md](LOGIN_DEBUG.md) | Troubleshooting authentication |

---

## 🧪 Test it Out

1. **Register:** Click "Get Started" → "Register here"
2. **Login:** Use same credentials
3. **Take Quiz:** Dashboard → Choose Module → Answer 6 questions
4. **Submit Activity:** Take photos, upload, submit proof
5. **Teacher Review:** Go to /admin.html → Review → Approve

---

## 🔐 Security

- ✅ Passwords hashed with bcryptjs
- ✅ JWT authentication (7-day tokens)
- ✅ Input validation on all fields
- ✅ SQL injection prevention
- ✅ File upload validation
- ✅ CORS protection
- ✅ Role-based access control

---

## 📱 Responsive Design

Works on Desktop, Tablet, and Mobile with mobile-first approach.

---

## 💾 Database (5 Tables)

- **users** - Account data
- **progress** - Quiz results
- **user_badges** - Achievements
- **activity_submissions** - Photo proofs
- **quizzes** - Analytics

---

## 🌍 Indian Context

Platform focuses on:
- Local groundwater issues
- Waste segregation rules
- Native tree species
- Air pollution
- River cleaning (Ganges, etc.)
- NSS/School integration

---

## 📈 Modules & Questions

**7 complete modules with 42 total questions** (6 per module):
- Each question has image, explanation, difficulty level
- 3 difficulty levels: Easy, Medium, Hard
- XP rewards: 10 (Easy) to 50 (Hard)
- All images from Unsplash (free, high-quality)

---

## 🚀 Deployment Options

- **Development:** `npm start` (localhost:3000)
- **Heroku:** Free deployment with ClearDB MySQL
- **AWS/DigitalOcean:** Full VPS with custom domain
- **Docker:** Containerized deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed guides.

---

## 📊 Scaling

For 1000+ users:
- Database indexed for speed
- File uploads stored separately
- Ready for load balancing
- Backup strategy documented

---

## 🆘 Troubleshooting

**Modules not loading?**
```bash
ls public/modules.js  # Should exist
npm start  # Check output for errors
```

**Login not working?**
```bash
mysql -u root -p -e "USE ecoplatform; SELECT * FROM users;"
# Check database exists
```

**Photos won't upload?**
```bash
mkdir -p public/uploads
chmod 755 public/uploads
```

See [LOGIN_DEBUG.md](LOGIN_DEBUG.md) for more help.

---

## ✨ Key Achievements

This platform includes:
- ✅ 7 learning modules with real-world focus
- ✅ 42 questions with images & explanations
- ✅ 7 unique achievement badges
- ✅ Real-world activity verification system
- ✅ Teacher/admin review panel
- ✅ Gamified progression system
- ✅ Mobile-responsive design
- ✅ Production-ready deployment

---

## 📞 Support

Having issues?
1. Check [LOGIN_DEBUG.md](LOGIN_DEBUG.md)
2. Review [DATABASE_SETUP.md](DATABASE_SETUP.md)
3. Check browser console (F12)
4. Check terminal output from `npm start`

---

## 🎉 Ready to Launch!

**ECHO HIVE is complete and ready to deploy.**

Deploy to your school, college, or NSS club and start environmental action! 🌱🌍⚡

---

*"Learn. Play. Save the Planet."* 🌿

Made with ❤️ for Indian environmental education
