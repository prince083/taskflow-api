# 🚀 PRODUCT REQUIREMENT DOCUMENT (PRD)

## 🧩 1. Product Overview

**Product Name:** TaskFlow API System  
**Type:** Scalable Backend API + Minimal Frontend  
**Goal:** Build a secure, scalable REST API with authentication & role-based access, along with a simple UI to test APIs.

**Users:**
- Admin
- Normal User

---

## 🎯 2. Objectives
- Implement secure authentication (JWT)
- Build role-based access control
- Create CRUD APIs for tasks
- Ensure clean architecture & scalability
- Provide basic frontend for API interaction

---

## ⚙️ 3. Tech Stack
**Backend:**
- **Framework:** Django + Django REST Framework (DRF)
- **Auth:** JWT (SimpleJWT)
- **DB:** PostgreSQL (or SQLite for demo)
- **Docs:** Swagger (drf-yasg)

**Frontend:**
- React.js (Vite recommended)

**Optional:**
- Redis (caching)
- Docker

---

## 👥 4. User Roles
### 1. User
- Register/Login
- Create, Read, Update, Delete own tasks

### 2. Admin
- View all users
- Manage all tasks (global access)

---

## 🔐 5. Authentication & Security
- JWT आधारित authentication
- Password hashing using Django Auth
- Token expiration & refresh
- Input validation (Serializer level)
- Role-based permissions

---

## 📦 6. Core Features
### ✅ 6.1 Authentication APIs
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`

### ✅ 6.2 User APIs (Admin only)
- `GET /api/v1/users/`
- `GET /api/v1/users/{id}`

### ✅ 6.3 Task APIs
**Entity:** Task  
**Fields:**
- id
- title
- description
- status (pending/completed)
- user (FK)
- created_at

**Endpoints:**
- `POST /api/v1/tasks/`
- `GET /api/v1/tasks/`
- `GET /api/v1/tasks/{id}`
- `PUT /api/v1/tasks/{id}`
- `DELETE /api/v1/tasks/{id}`

---

## 🧱 7. Database Schema
### User Table
- id
- username
- email
- password
- role (admin/user)

### Task Table
- id
- title
- description
- status
- user_id (FK)
- created_at

---

## 🧩 8. System Architecture
```
Client (React)
     ↓
Django REST API
     ↓
Service Layer (Business Logic)
     ↓
Database (Postgres)
```

---

## 📁 9. Folder Structure (Scalable)
```
backend/
 ├── apps/
 │    ├── users/
 │    ├── tasks/
 │
 ├── core/
 │    ├── settings/
 │    ├── permissions/
 │
 ├── api/
 │    ├── v1/
 │
frontend/
 ├── src/
 │    ├── pages/
 │    ├── components/
 │    ├── services/
```

---

## 🎨 10. Frontend Features
**Pages:**
- Login/Register Page
- Dashboard
- Task CRUD UI

**Features:**
- JWT storage (localStorage)
- Protected routes
- API integration via Axios
- Error/success handling

---

## 📑 11. API Documentation
- Swagger UI (`/swagger/`)
- Postman Collection

---

## ⚡ 12. Error Handling
Standard response format:
```json
{
  "success": false,
  "message": "Invalid credentials",
  "data": null
}
```

---

## 🚀 13. Scalability Notes (IMPORTANT FOR SELECTION)
Include this in README:
- Modular apps (users/tasks separation)
- API versioning (`/api/v1/`)
- Can scale into microservices:
  - Auth Service
  - Task Service
- Add Redis for caching
- Add load balancer (Nginx)
- Docker for deployment

---

## 📦 14. Deliverables Checklist
- [x] GitHub repo
- [x] Working APIs
- [x] Frontend connected
- [x] Swagger/Postman
- [x] README with setup
- [x] Scalability notes
