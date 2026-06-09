const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io setup with WebSocket support for real-time updates
const io = new Server(server, {
  cors: { 
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

// Store user socket connections for notifications
const userSockets = {};

// expose userSockets map on io so controllers can emit notifications
io.userSockets = userSockets;

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // User joins with their ID
  socket.on('userConnect', (userId) => {
    userSockets[userId] = socket.id;
    socket.userId = userId;
    console.log(`User ${userId} connected with socket ${socket.id}`);
  });

  // Join project room
  socket.on('joinProject', (projectId) => {
    socket.join(projectId);
    socket.to(projectId).emit('userJoinedProject', { userId: socket.userId, message: 'A user joined the project' });
    console.log(`User joined project: ${projectId}`);
  });

  // Leave project room
  socket.on('leaveProject', (projectId) => {
    socket.leave(projectId);
    socket.to(projectId).emit('userLeftProject', { userId: socket.userId, message: 'A user left the project' });
    console.log(`User left project: ${projectId}`);
  });

  // Task events - real-time updates
  socket.on('taskUpdated', (data) => {
    socket.to(data.projectId).emit('taskUpdated', data);
    console.log('Task updated:', data.taskId);
  });

  socket.on('taskCreated', (data) => {
    socket.to(data.projectId).emit('taskCreated', data);
    console.log('Task created:', data.taskId);
  });

  socket.on('taskDeleted', (data) => {
    socket.to(data.projectId).emit('taskDeleted', data);
    console.log('Task deleted:', data.taskId);
  });

  socket.on('taskStatusChanged', (data) => {
    socket.to(data.projectId).emit('taskStatusChanged', data);
    console.log('Task status changed:', data.taskId, data.status);
  });

  // Comment events
  socket.on('commentAdded', (data) => {
    socket.to(data.projectId).emit('commentAdded', data);
    console.log('Comment added:', data.commentId);
  });

  socket.on('commentDeleted', (data) => {
    socket.to(data.projectId).emit('commentDeleted', data);
    console.log('Comment deleted:', data.commentId);
  });

  // Notification events
  socket.on('sendNotification', (data) => {
    const recipientSocketId = userSockets[data.recipientId];
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('notification', data);
      console.log('Notification sent to:', data.recipientId);
    }
  });

  socket.on('disconnect', () => {
    if (socket.userId) {
      delete userSockets[socket.userId];
    }
    console.log('User disconnected:', socket.id);
  });
});

// Export io for use in controllers if needed
app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));

app.get('/', (req, res) => res.send('Project Management API Running ✅'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5002;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});