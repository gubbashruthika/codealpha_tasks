# CodeAlpha Social Media Platform

A full-stack social media platform built for CodeAlpha Task 2. The app supports user authentication, professional profiles, posts, comments, likes, and following users.

## Features

- User registration and login with JWT authentication
- Editable user profiles with bio, headline, company, location, website, skills, and cover color
- Create, view, like, and delete posts
- Comment on posts
- Follow and unfollow users
- Feed views for all posts, following, and trending content
- MongoDB database for users, posts, comments, followers, and likes

## Tech Stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express.js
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
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/codealpha_social_media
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
backend/     Express API, models, routes, controllers, middleware
frontend/    React frontend built with Vite
```

## CodeAlpha Task 2 Coverage

This project includes user profiles, posts, comments, likes, follow system, frontend, backend, authentication, and database integration.
