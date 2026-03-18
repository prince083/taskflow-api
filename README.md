# 🚀 TaskFlow API System

A secure, scalable REST API for task management built with **Django REST Framework** and a modern **React (Vite)** frontend featuring a **Claymorphism** design.

## 🌟 Key Features
- **JWT-based Auth**: Secure login/registration with `SimpleJWT`.
- **Role-based Access**: Custom permissions for `Admin` and `User`.
- **Global Search & Filter**: Admins can manage all tasks; users see only theirs.
- **Claymorphism UI**: Beautiful "Coffee & Leafy Green" theme with soft shadows.
- **Scalable Architecture**: Modular apps (`users`, `tasks`) and API versioning (`/api/v1/`).
- **Complete Documentation**: Integrated **Swagger** (at `/swagger/`).

---

## 🛠️ Project Structure
```text
.
├── backend/            # Django Project
│   ├── apps/           # Modular apps (users, tasks)
│   ├── core/           # Settings & API routing
│   ├── manage.py
│   └── Dockerfile
├── frontend/           # React + Vite Project
│   ├── src/            # Components & Pages
│   ├── index.css       # Claymorphism Design System
│   └── Dockerfile
└── docker-compose.yml  # Docker orchestration
```

---

## 🚀 Quick Start (Local Setup)

### Backend
1. Navigate to `backend/`
2. Install dependencies: `pip install -r requirements.txt`
3. Run migrations: `python manage.py migrate`
4. Start server: `python manage.py runserver`

### Frontend
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

---

## 🐳 Docker Setup
Run the entire system with a single command:
```bash
docker-compose up --build
```
Access points:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- API Docs: `http://localhost:8000/swagger/`

---

## 🔐 Credentials (Auto-created during setup)
- **Superuser**: `admin` / `password123`

---

## 📑 API Endpoints (v1)
| Method | Endpoint | Description | Permission |
|--------|----------|-------------|------------|
| POST | `/api/v1/auth/register/` | Register new user | Public |
| POST | `/api/v1/auth/login/` | Get JWT Tokens | Public |
| GET | `/api/v1/tasks/` | List your tasks | Authenticated |
| POST | `/api/v1/tasks/` | Create a task | Authenticated |
| GET | `/api/v1/users/` | List all users | Admin Only |

---

## 🎨 Design Philosophy
The UI uses **Claymorphism**, a modern design trend characterized by soft, inner and outer shadows that give elements a tactile, 3D "clay" feel. Combined with a earthy **Coffee and Leafy Green** palette, the app promotes productivity and focus.

---

## 🚀 Scalability & Future Growth

To satisfy enterprise requirements, TaskFlow is designed with high scalability in mind:

1.  **Microservices Readiness**:
    - The `users` and `tasks` apps are decoupled. They can be extracted into independent microservices with minimal refactoring.
    - API Gateway (Nginx/Kong) can be introduced to route `/api/v1/auth` and `/api/v1/tasks` to separate clusters.

2.  **Caching (Implementation Ready)**:
    - **Redis** is already configured in `settings.py`. It can be used for session storage, full-page caching, and throttling to reduce database load.

3.  **Database Scaling**:
    - Current setup uses **PostgreSQL** in production (Docker).
    - For high-read traffic, **Read Replicas** can be added. For high-write traffic, the system supports **horizontal partitioning (sharding)** by user ID.

4.  **Load Balancing**:
    - The **Docker Compose** structure allows for multiple backend containers to run behind a single Load Balancer (like HAProxy or Nginx), ensuring 99.9% availability.

5.  **Logging & Monitoring**:
    - Integrated **Error Logging** system saves critical failures to `debug.log`. 
    - The system is ready to integrate with **Sentry** (Error tracking) or **Prometheus/Grafana** (Metrics).
