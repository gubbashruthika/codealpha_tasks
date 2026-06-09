# CodeAlpha Real-Time Communication App

A full-stack real-time communication and collaboration app built for CodeAlpha Task 4. The app supports video rooms, screen sharing, chat, file sharing, whiteboard collaboration, and authentication.

## Features

- User registration and login with JWT authentication
- Create and join communication rooms
- Multi-user video calling with WebRTC signaling
- Real-time Socket.io communication
- Screen sharing controls
- Room chat messaging
- File sharing support
- Collaborative whiteboard drawing and clearing
- Participant list
- Backend room and file APIs

## Tech Stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express.js, Socket.io
- Real-time media: WebRTC
- Authentication: JWT, bcryptjs
- File uploads: Multer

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
PORT=5003
MONGO_URI=mongodb://127.0.0.1:27017/codealpha_communication
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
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
backend/     Express API, Socket.io server, room/file/auth routes
frontend/    React frontend with video room, chat, file sharing, and whiteboard UI
```

## CodeAlpha Task 4 Coverage

This project includes video calling, screen sharing, file sharing, whiteboard collaboration, authentication, WebRTC signaling, Socket.io real-time communication, frontend, and backend integration.

