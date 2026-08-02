# Aura — AI Interview Portal

[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Gemini](https://img.shields.io/badge/AI-Gemini%20Flash%201.5-blue?logo=google-gemini&logoColor=white)](https://ai.google.dev/)

Aura is a production-ready, hyper-realistic AI-powered interview preparation portal. It is engineered to help candidates ace technical, behavioral, and system design interviews by providing personalized simulated mock environments, real-time response evaluations, and deep resume compatibility analytics.

---

## 🌟 Key Features

### 1. Simulated Mock Interviews
- **Custom Configuration:** Customize your practice session by choosing target job title, company standard (e.g., Google, Stripe), and difficulty level.
- **Multiple Formats:** Supports **Technical** (coding & architecture), **Behavioral** (culture & soft skills), **System Design** (scalability & trade-offs), and **Rapid Fire** (quick conceptual quizzes) modes.
- **Dynamic Question Generation:** Utilizes the Gemini 1.5 Flash model to compile unique questions tailored precisely to your focus skills.

### 2. Intelligent Evaluation & Feedback
- **STAR Method Checking:** Analyzes behavioral answers against the *Situation, Task, Action, and Result* framework.
- **Communication Metrics:** Evaluates grammar, tone, clarity, and keyword density.
- **Actionable Tips:** Delivers concrete advice on how to optimize each answer.

### 3. ATS Resume Analyzer
- **CV Parsing:** Extract text directly from uploaded PDFs in a secure memory buffer.
- **Role Alignment Score:** Calculates a percentage compatibility score against target job roles.
- **Improvement Action Points:** Highlights missing keywords and qualification gaps to optimize CV parsing before applying.

### 4. Progress Analytics
- **Performance Trends:** Interactive area charts tracking score progression across multiple mock sessions.
- **Achievements & Streaks:** Tracks study streaks and celebrates perfect scores or topic mastery.

---

## 🏗️ Architecture & Tech Stack

Aura is built on a modern decoupled architecture:

```
┌─────────────────────────────────┐
│           Vite + React          │  ◄── (Frontend - Port 5173)
└────────────────┬────────────────┘
                 │ (REST API / JSON / JWT)
                 ▼
┌─────────────────────────────────┐
│         Node.js + Express       │  ◄── (Backend API - Port 5000)
└──────────────┬───┬──────────────┘
               │   │
               │   └──────────────────► [ Google Gemini AI API ]
               ▼
┌─────────────────────────────────┐
│     MongoDB Atlas (Cloud DB)    │
└─────────────────────────────────┘
```

### Technology Highlights
- **Frontend:** React 19, TypeScript, Vite, Framer Motion, Recharts, Lucide React, CSS Modules.
- **Backend:** Node.js, Express, Mongoose, Multer (memory buffers), PDF-parse.
- **Database:** MongoDB Atlas (NoSQL cloud cluster).
- **AI Engine:** Google Generative AI (Gemini SDK) via `gemini-flash-latest`.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB Atlas** connection string
- **Google AI Studio API Key** (Gemini API Key)

### Installation

1. **Clone the Repository:**
   ```bash
   git clone <repository-url>
   cd ai-interview-portal
   ```

2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

### Configuration

Create a `.env` file inside the `backend` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_key_here
GEMINI_API_KEY=your_google_gemini_api_key
```

### Running Locally

1. **Start the Backend Server:**
   From the `backend` folder, run:
   ```bash
   npm run dev
   ```
   *The console should output: `Server running on port 5000` & `MongoDB Connected`.*

2. **Start the Frontend Development Server:**
   From the root folder of the project, run:
   ```bash
   npm run dev
   ```
   *The dev server will spin up and host the app at: `http://localhost:5173/`.*

---

## 🔌 API Endpoints Summary

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| **POST** | `/register` | Register a new user | No |
| **POST** | `/login` | Log in existing user and get JWT | No |
| **GET** | `/profile` | Retrieve user profile data | Yes |
| **PUT** | `/profile` | Update profile fields / photo | Yes |

### Resume Analyzer (`/api/resume`)
| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| **POST** | `/analyze` | Upload and analyze PDF resume | Yes |
| **GET** | `/history` | Fetch historical resume analysis logs | Yes |

### Interviews (`/api/interview`)
| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| **POST** | `/create` | Generate a new AI mock interview | Yes |
| **POST** | `/submit` | Submit answers for grading & feedback | Yes |
| **GET** | `/history` | Fetch completed interview stats & history | Yes |
| **GET** | `/roadmap` | Get AI career guidance / training roadmap | Yes |
| **GET** | `/:id` | Fetch specific interview questions/results | Yes |
| **DELETE**| `/:id` | Delete interview from dashboard history | Yes |

---

## 🔒 Security Practices
- **Password Encryption:** Salted and hashed using `bcryptjs` before database persistence.
- **Route Protection:** API routes are guarded with an Express middleware verifying signed JWT headers.
- **Secure File Processing:** Resumes uploaded via Multer are stored in-memory, parsed instantly, and never saved permanently to disk or public folders.
