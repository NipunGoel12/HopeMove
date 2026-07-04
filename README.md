# HopeMove

HopeMove is a rehabilitation platform for paralysis and stroke patients. It helps patients and caregivers follow a structured recovery program through daily exercises, progress tracking, AI support, and future doctor consultation.

## Tech Stack

| Layer    | Technologies                                      |
| -------- | ------------------------------------------------- |
| Frontend | React, Vite, React Router, Tailwind CSS, Shadcn UI |
| Backend  | FastAPI, Python, JWT, bcrypt                      |
| Database | MongoDB Atlas                                     |

## Project Structure

```
hopemove/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── lib/
│   ├── package.json
│   └── vite.config.js
├── backend/           # FastAPI application
│   ├── app/
│   ├── server.py
│   └── requirements.txt
└── README.md
```

## MongoDB Atlas Setup

1. **Create a MongoDB Atlas account** at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).

2. **Create a new cluster** (free M0 tier works for development).

3. **Create a database user:**
   - Go to **Database Access** → **Add New Database User**
   - Choose a username and strong password
   - Grant **Read and write to any database** (or restrict to `hopemove`)

4. **Allow network access:**
   - Go to **Network Access** → **Add IP Address**
   - For development, add `0.0.0.0/0` (allow from anywhere)
   - For production, restrict to your server IP

5. **Get your connection string:**
   - Go to **Database** → **Connect** → **Drivers**
   - Copy the connection string, e.g.:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<username>` and `<password>` with your credentials

6. **Configure the backend:**
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit `.env` and set:
   ```
   MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   MONGODB_DB_NAME=hopemove
   JWT_SECRET_KEY=your-super-secret-jwt-key-change-in-production
   ```

### MongoDB Collections

The app automatically creates these collections:

| Collection          | Purpose                              |
| ------------------- | ------------------------------------ |
| `users`             | Email and hashed passwords           |
| `patient_profiles`  | Patient registration details         |
| `exercise_progress` | Per-exercise completion tracking     |

## Installation

### Prerequisites

- Node.js 18+
- Python 3.11+
- MongoDB Atlas cluster

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Default API URL is http://127.0.0.1:8000
```

## Run Instructions

Open two terminal windows:

### Terminal 1 — Backend

```bash
cd backend
# Activate venv first (see above)
uvicorn server:app --reload
```

API runs at: `http://127.0.0.1:8000`  
API docs: `http://127.0.0.1:8000/docs`

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

App runs at: `http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint              | Description        |
| ------ | --------------------- | ------------------ |
| POST   | `/api/auth/register`  | Register new user  |
| POST   | `/api/auth/login`     | Login              |
| GET    | `/api/auth/me`        | Get current user   |

### Progress

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| GET    | `/api/progress`  | Get exercise progress    |
| POST   | `/api/progress`  | Update exercise progress |

## Routes

| Path          | Page                  | Protected |
| ------------- | --------------------- | --------- |
| `/`           | Home                  | No        |
| `/auth`       | Login / Signup        | No        |
| `/dashboard`  | Dashboard             | Yes       |
| `/exercises`  | 30-Day Program        | Yes       |
| `/ai-support` | AI Support (Coming Soon) | Yes    |
| `/doctor`     | Doctor (Coming Soon)  | Yes       |

## License

MIT
