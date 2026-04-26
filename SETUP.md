# MindBridge — Setup Guide

## Prerequisites

- Node.js v18+
- MySQL 8.x running locally
- npm

---

## 1. Database Setup

```bash
# Create DB and tables
mysql -u root -p < database/schema.sql

# Load sample data
mysql -u root -p mindbridge_db < database/seed.sql
```

**Seed login credentials** (all use password: `password123`):

| Email | Role |
|---|---|
| admin@mindbridge.com | Admin |
| dr.arjun@mindbridge.com | Doctor |
| dr.priya@mindbridge.com | Doctor |
| patient.ravi@gmail.com | Patient |
| patient.ananya@gmail.com | Patient |

---

## 2. Backend Setup

```bash
cd server
npm install
```

Create `/server/.env`:
```
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=mindbridge_db
JWT_SECRET=mindbridge_super_secret_key_change_in_prod
```

```bash
npm run dev
# Server runs on http://localhost:3001
```

---

## 3. Frontend Setup

```bash
cd client
npm install
```

Create `/client/.env`:
```
VITE_API_URL=http://localhost:3001/api
```

```bash
npm run dev
# App runs on http://localhost:5173
```

---

## 4. Backend package.json (server)

```json
{
  "name": "mindbridge-server",
  "version": "1.0.0",
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  },
  "dependencies": {
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "dotenv": "^16.4.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "mysql2": "^3.7.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.3"
  }
}
```

---

## 5. Frontend package.json (client)

```json
{
  "name": "mindbridge-client",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.6.7",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "recharts": "^2.12.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}
```

---

## 6. Project Structure Quick Reference

```
mindbridge/
├── client/          # Vite + React frontend
├── server/          # Node.js + Express backend
└── database/        # SQL files
    ├── schema.sql   # Run first
    ├── seed.sql     # Run second
    └── queries.sql  # Reference queries
```

---

## 7. Testing the API

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient.ravi@gmail.com","password":"password123"}'

# Use token in subsequent requests
curl http://localhost:3001/api/patient/dashboard \
  -H "Authorization: Bearer <token>"
```
