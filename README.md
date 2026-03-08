# Freelance Platform

A full-stack freelance marketplace built with a Django (REST API) backend and a React (Vite) frontend, using a MySQL database.

## Prerequisites

*   **Python 3.12+**: Installed and available on your system.
*   **Node.js & npm**: Installed for the frontend.
*   **MySQL**: Running locally with a database named `freelance_platform`.

## Project Structure

```text
freelance-platform/
├── backend/            # Django REST API
│   ├── apps/           # Backend applications (users, jobs, etc.)
│   ├── config/         # Django core settings
│   └── venv/           # Python virtual environment
└── frontend/           # React + Vite UI
    ├── src/            # Frontend source code
    └── package.json    # Frontend dependencies
```

## How to Run

### 1. Database Setup
Ensure MySQL is running and you have created the database:
```sql
CREATE DATABASE freelance_platform;
```
The current configuration uses:
*   **User**: `root`
*   **Password**: `Root@123`

### 2. Run the Backend
Open a terminal in the `backend/` directory:
```bash
# Navigate to backend
cd backend

# Run migrations (already done, but for future changes)
.\venv\Scripts\python.exe manage.py migrate

# Start the server
.\venv\Scripts\python.exe manage.py runserver
```
The API is available at: `http://127.0.0.1:8000/api/jobs/`

### 3. Run the Frontend
Open a separate terminal in the `frontend/` directory:
```bash
# Navigate to frontend
cd frontend

# Install dependencies (if not done)
npm install

# Start the dev server
npm run dev
```
The UI typically runs at: `http://localhost:5173/` (or similar).

## Key API Endpoints
*   `GET /api/jobs/`: List all available jobs.
*   `GET /admin/`: Django Administration panel.
