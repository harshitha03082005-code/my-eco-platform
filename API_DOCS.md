# 🌿 EcoPlatform API Documentation

## Base URL
```
http://localhost:3000/api
```

---

## 🔐 Authentication Routes

### POST `/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "username": "string",
  "email": "string (valid email)",
  "password": "string (min 6 chars)"
}
```

**Response (201):**
```json
{
  "message": "✅ User registered successfully!"
}
```

**Errors:**
- `400` - Email already registered or validation failed

---

### POST `/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "token": "jwt-token-here",
  "username": "string",
  "userId": "number"
}
```

**Errors:**
- `401` - User not found or invalid password

---

### GET `/auth/profile/:id`
Get user profile information.

**Parameters:**
- `id` (path) - User ID

**Response (200):**
```json
{
  "username": "string",
  "xp": "number",
  "level": "number",
  "streak": "number"
}
```

---

## 🎯 Quiz Routes

### GET `/quiz`
Get all quiz questions (with modules support).

**Query Parameters (optional):**
- `module` - Filter by module ID (climate, oceans, wildlife, energy)
- `difficulty` - Filter by difficulty (Easy, Medium, Hard)

**Response (200):**
```json
[
  {
    "id": 1,
    "text": "Question text?",
    "image": "url",
    "options": ["A", "B", "C", "D"],
    "correct": 0,
    "difficulty": "Easy",
    "explanation": "explanation text"
  }
]
```

---

### POST `/quiz/submit`
Submit quiz score and update user progress.

**Request Body:**
```json
{
  "userId": "number",
  "moduleId": "string",
  "difficulty": "string (Easy|Medium|Hard)",
  "score": "number",
  "totalQuestions": "number",
  "xpEarned": "number"
}
```

**Response (200):**
```json
{
  "message": "🎉 Score saved!",
  "xpEarned": "number",
  "newLevel": "number",
  "newXP": "number"
}
```

---

### GET `/quiz/badges/:userId`
Get earned badges for a user.

**Parameters:**
- `userId` (path) - User ID

**Response (200):**
```json
[
  {
    "badge_name": "🔥 Perfect Score",
    "earnedAt": "2024-04-07"
  }
]
```

---

### POST `/quiz/check-badges/:userId`
Check and award badges based on XP.

**Parameters:**
- `userId` (path) - User ID

**Auto-Awarded Badges:**
- 🌱 Eco Beginner (50 XP)
- 🌿 Green Learner (200 XP)
- 🌍 Earth Guardian (500 XP)
- 🏆 Eco Master (1000 XP)

**Response (200):**
```json
{
  "newBadges": ["badge_name"],
  "totalBadges": "number"
}
```

---

## 🏆 Leaderboard Routes

### GET `/leaderboard`
Get top 10 users by XP.

**Query Parameters (optional):**
- `limit` - Number of results (default: 10)
- `period` - Time period (all, week, month - for future use)

**Response (200):**
```json
[
  {
    "username": "string",
    "xp": "number",
    "level": "number",
    "rank": "number"
  }
]
```

---

## 📊 Module-Based Endpoints (Future)

### GET `/quiz/modules`
Get all available modules.

**Response (200):**
```json
[
  {
    "id": "climate",
    "name": "Climate & Global Warming",
    "icon": "🌡️",
    "description": "description",
    "questionCount": 3,
    "image": "url"
  }
]
```

---

### GET `/quiz/module/:moduleId`
Get questions for a specific module.

**Parameters:**
- `moduleId` (path) - Module ID

**Query Parameters (optional):**
- `difficulty` - Easy, Medium, or Hard

**Response (200):**
```json
{
  "module": "object",
  "questions": "array"
}
```

---

### POST `/quiz/progress/:userId`
Get user progress across modules.

**Parameters:**
- `userId` (path) - User ID

**Response (200):**
```json
{
  "modules": [
    {
      "moduleId": "climate",
      "completed": 2,
      "total": 3,
      "progress": 67,
      "bestScore": 90,
      "totalXP": 150
    }
  ]
}
```

---

## 🔒 Authentication Header

For protected endpoints, include JWT token:
```
Authorization: Bearer <token>
```

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  xp INT DEFAULT 0,
  level INT DEFAULT 1,
  streak INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Progress Table
```sql
CREATE TABLE progress (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  module_id VARCHAR(255),
  difficulty VARCHAR(50),
  score INT,
  total_questions INT,
  xp_earned INT,
  completedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Badges Table
```sql
CREATE TABLE user_badges (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  badge_name VARCHAR(255),
  earnedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 🚨 Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### 500 Server Error
```json
{
  "error": "Database error message"
}
```

---

## 🧪 Testing with cURL

### Register a user
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get leaderboard
```bash
curl http://localhost:3000/api/leaderboard
```

### Get quiz questions
```bash
curl "http://localhost:3000/api/quiz?module=climate&difficulty=Easy"
```

### Submit quiz score
```bash
curl -X POST http://localhost:3000/api/quiz/submit \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "score": 85,
    "xpEarned": 50
  }'
```

---

## 🔄 Rate Limiting (Future Enhancement)
- 100 requests per minute per IP
- 1000 requests per day per user

---

## 📱 CORS Configuration
- Allowed Origins: `http://localhost:3000`, `*` (development)
- Allowed Methods: GET, POST, PUT, DELETE
- Allowed Headers: Content-Type, Authorization

---

## 🚀 Future API Endpoints

- `POST /quiz/hint` - Get hints for questions
- `GET /quiz/streak/:userId` - Get current streak
- `POST /quiz/report` - Report incorrect questions
- `GET /quiz/leaderboard/weekly` - Weekly rankings
- `POST /profile/update` - Update user profile
- `GET /profile/achievements` - Get all achievements

---

**Last Updated:** April 7, 2026
**Version:** 1.0
