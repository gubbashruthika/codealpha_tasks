# MarketNest E-commerce App

MarketNest is a full-stack e-commerce project built for the CodeAlpha task. It includes product browsing, category filtering, user registration/login, cart management, checkout, and order tracking.

## Features

- Product listing with category filter
- Product details dialog
- Shopping cart drawer
- User registration and login with JWT authentication
- Order placement and order history
- MongoDB database connection with Mongoose
- Express REST API with a static frontend

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens, bcryptjs

## Getting Started

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Create the environment file:

```bash
cp ../.env.example ../.env
```

3. Update `../.env` if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/codealpha_ecommerce
JWT_SECRET=replace_with_a_long_random_secret
```

4. Start the server:

```bash
npm start
```

For development with nodemon:

```bash
npm run dev
```

5. Open the app:

```text
http://localhost:5000
```

## Project Structure

```text
backend/        Express app entry point and package files
config/         MongoDB connection
controllers/    Route controllers
middleware/     Authentication middleware
models/         Mongoose models
public/         Frontend files
routes/         API routes
```

## Environment Variables

The real `.env` file is ignored by Git. Use `.env.example` as the template.
