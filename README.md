
# NeuralTrace
## AI-Powered Observability & Root Cause Intelligence Platform

NeuralTrace is an individual full-stack AI/ML project designed to monitor application behaviour, analyze telemetry and help developers investigate potential system failures.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- SQLAlchemy
- PyMySQL

### Database
- MySQL 8

## Implemented Features

- FastAPI health-check endpoint
- MySQL database connectivity
- Project creation and retrieval
- Service creation and retrieval
- SQLAlchemy database models
- Interactive Swagger documentation
- React project management dashboard
- React and FastAPI integration
- Database-backed project and service management

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/v1/health | Health check |
| POST | /api/v1/projects | Create project |
| GET | /api/v1/projects | List projects |
| GET | /api/v1/projects/{id} | Get project |
| POST | /api/v1/projects/{id}/services | Create service |
| GET | /api/v1/projects/{id}/services | List services |

## Project Structure

```text
NeuralTrace/
├── frontend/
│   └── src/
│       ├── components/
│       └── services/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── ml/
├── docs/
├── README.md
└── .gitignore
```

## Local Setup

### Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Create `backend/.env` with your local MySQL configuration:

```env
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=neuraltrace_app
MYSQL_PASSWORD=YOUR_PASSWORD
MYSQL_DATABASE=neuraltrace_core
```

Start backend:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API documentation:
http://127.0.0.1:8000/docs

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend:
http://localhost:5173

## Future Development

- OpenTelemetry instrumentation
- Application log collection
- Metrics monitoring
- Distributed tracing
- Machine learning anomaly detection
- Incident correlation
- Root cause intelligence
- Analytics dashboard
- Authentication and user management

## Project Status

Week 1 completed:
- Project setup
- React frontend
- FastAPI backend
- MySQL integration
- Project and service APIs
- Frontend and backend integration
- Initial application testing

AI/ML and telemetry features are planned for future development.
