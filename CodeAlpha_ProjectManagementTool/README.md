# CodeAlpha Project Management Tool

A full-stack collaborative project management app built for CodeAlpha Task 3. The app supports authentication, group projects, Kanban task boards, task assignment, task comments, and notifications.

## Features

- User registration and login with JWT authentication
- Create and manage group projects
- Add project members
- Create, update, assign, and delete tasks
- Kanban board for task workflow management
- Task comments for team communication
- Notifications for project and task activity
- Real-time support with Socket.io
- MongoDB database for users, projects, tasks, comments, and notifications

## Tech Stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express.js, Socket.io
- Database: MongoDB, Mongoose
- Authentication: JWT, bcryptjs

## Getting Started

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `backend/.env` if needed:

```env
PORT=5002
MONGO_URI=mongodb://127.0.0.1:27017/codealpha_project_management
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown by Vite, usually:

```text
http://localhost:5173
```

## Project Structure

```text
backend/     Express API, Socket.io server, models, routes, controllers, middleware
frontend/    React frontend built with Vite
```

## CodeAlpha Task 3 Coverage

This project includes group projects, task assignment, task comments, authentication, project boards, task cards, notifications, frontend, backend, and database integration.
