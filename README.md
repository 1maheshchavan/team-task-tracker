# 🚀 Team Task Tracker API

A role-based team task management REST API built using Node.js, Express, Prisma, PostgreSQL, and Redis caching.

---

## 📌 Features

### 🔐 Authentication
- User Register / Login
- JWT Authentication (Access Token)
- Role-based access control (RBAC)

### 👥 Roles
- ADMIN → Full access (users, tasks)
- MANAGER → Manage tasks & assign users
- MEMBER → Only assigned tasks access

---

### 📋 Task Management
- Create task
- Update task status
- Delete task (Admin only)
- Task filtering (status, priority, assignee)
- Pagination support

---

### 🔁 Status Flow