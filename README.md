# Task Management Application

This repository contains a full-stack Task Management Application.

## Services
- Backend: Node.js + Express + MongoDB
- Frontend: React (Context API)
- Authentication: JWT
- RBAC: Admin / Manager / Regular User (separate MongoDB collections)

## Quick start

### Backend
1. Go to `backend/` and copy `.env.example` to `.env` and set values.
2. Install:
   ```
   npm install
   ```
3. Seed initial admin:
   ```
   node seedAdmin.js
   ```
   Admin credentials: mohibullahshk@gmail.com / Admin@123
4. Run:
   ```
   npm run dev
   ```

### Frontend
1. Go to `frontend/` and copy `.env.example` to `.env`.
2. Install:
   ```
   npm install
   ```
3. Run:
   ```
   npm start
   ```

### Postman
Import `postman/TaskApp.postman_collection.json` into Postman and update environment variables:
- baseUrl: http://localhost:5000/api
- token: (set after login)
- managerId, regularUserId, taskId: (set from responses)
