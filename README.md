# AI-Powered Learning Support Assistant
### Foundational Literacy Development — Authentication Module

---

## Project Structure

```
AI_Learners space/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   └── authController.js      # Register / Login / Profile logic
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT protect middleware
│   ├── models/
│   │   └── Learner.js             # Mongoose schema
│   ├── routes/
│   │   └── authRoutes.js          # API routes
│   ├── utils/
│   │   └── generateToken.js       # JWT token generator
│   ├── .env                       # Environment variables
│   ├── .env.example               # Example env file
│   ├── package.json
│   └── server.js                  # Entry point
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js           # Axios instance with interceptors
    │   ├── components/
    │   │   └── ProtectedRoute.jsx # Route guard for auth
    │   ├── context/
    │   │   └── AuthContext.jsx    # Global auth state
    │   ├── pages/
    │   │   ├── Register.jsx       # Registration page
    │   │   ├── Login.jsx          # Login page
    │   │   ├── Dashboard.jsx      # Dashboard after login
    │   │   ├── Auth.module.css    # Styles for Register & Login
    │   │   └── Dashboard.module.css
    │   ├── App.jsx                # Routes
    │   ├── main.jsx
    │   └── index.css              # Global CSS variables
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- npm

---

## Setup & Run

### 1. Backend

```bash
cd backend
# Update .env with your MongoDB URI if needed
npm install
npm run dev        # development (nodemon)
# or
npm start          # production
```

Server runs at: `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

---

## API Endpoints

| Method | Route               | Access  | Description            |
|--------|---------------------|---------|------------------------|
| POST   | /api/auth/register  | Public  | Register a new learner |
| POST   | /api/auth/login     | Public  | Login and get JWT      |
| GET    | /api/auth/profile   | Private | Get learner profile    |

### Register — Request Body
```json
{
  "fullName": "Priya Sharma",
  "email": "priya@example.com",
  "mobileNumber": "9876543210",
  "age": 22,
  "gender": "Female",
  "preferredLanguage": "Hindi",
  "educationalBackground": "Undergraduate",
  "password": "securepass123"
}
```

### Login — Request Body
```json
{
  "email": "priya@example.com",
  "password": "securepass123"
}
```

### Profile — Authorization Header
```
Authorization: Bearer <jwt_token>
```

---

## Environment Variables (backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai_learners_db
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```
