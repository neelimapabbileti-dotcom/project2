# 📚 ExamPlanner AI

An AI-powered exam preparation and study planning web application built with the **MERN stack** (MongoDB, Express, React, Node.js).

---

## ✨ Features

- 🔐 **Authentication** — Register & Login with JWT-secured sessions
- 📖 **Subjects Management** — Add subjects with emoji, color, difficulty, priority, chapters & study hours
- 📅 **Exam Schedule** — Standard & Temporary exam scheduling with date, time, venue, and weightage
- 📆 **Calendar View** — Visual monthly calendar with exam markers
- 🤖 **AI Study Planner** — Auto-generate daily study schedules based on your subjects
- 📊 **Progress Tracking** — Syllabus coverage and study time metrics
- 👤 **Profile** — View your profile and logout
- 📱 **Responsive Design** — Works on both desktop and mobile

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/neelimapabbileti-dotcom/project2.git
cd project2
```

### 2. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Install & run the backend
```bash
cd server
npm install
node server.js
```

### 4. Install & run the frontend
```bash
cd client
npm install
npm run dev
```

### 5. Open the app
Visit [http://localhost:5173](http://localhost:5173)

---

## 🗂️ Project Structure

```
project2/
├── client/           # React + Vite frontend
│   └── src/
│       ├── pages/    # Landing, Auth, Dashboard, Subjects, Exams, Calendar, Planner, Progress, Profile
│       ├── components/ # Sidebar, BottomNav
│       ├── layouts/  # DashboardLayout
│       └── styles.css
├── server/           # Express + MongoDB backend
│   ├── models/       # User, Subject, Exam Mongoose models
│   ├── routes/       # auth, subjects, exams API routes
│   ├── middleware/   # JWT auth middleware
│   └── server.js
├── .env.example      # Environment variable template
└── .gitignore
```

---

## 🔒 Security

- `.env` is excluded from version control via `.gitignore`
- Passwords are hashed with **bcryptjs**
- API routes are protected with **JWT middleware**

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React 18, Vite, React Router |
| Backend   | Node.js, Express 5      |
| Database  | MongoDB Atlas, Mongoose |
| Auth      | JWT, bcryptjs           |
| Styling   | Vanilla CSS             |
