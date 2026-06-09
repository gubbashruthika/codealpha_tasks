const express    = require('express');
const cors       = require('cors');
const dotenv     = require('dotenv');
const http       = require('http');
const { Server } = require('socket.io');
const connectDB  = require('./config/db');

dotenv.config();
connectDB();

const app        = express();
const server     = http.createServer(app);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const PORT       = process.env.PORT || 5003;

const io = new Server(server, {
  cors: { origin: CLIENT_URL, methods: ['GET', 'POST'] },
});

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth',  require('./routes/authRoutes'));
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/files', require('./routes/fileRoutes'));

const rooms = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('joinRoom', ({ roomId, userName }) => {
    socket.join(roomId);
    socket.userName = userName;
    socket.roomId = roomId;

    if (!rooms[roomId]) rooms[roomId] = [];
    rooms[roomId].push({ id: socket.id, userName });

    socket.to(roomId).emit('userJoined', {
      userId: socket.id,
      userName,
      users: rooms[roomId],
    });

    socket.emit('roomUsers', rooms[roomId]);
  });

  socket.on('offer', ({ to, offer }) => {
    io.to(to).emit('offer', { from: socket.id, offer });
  });

  socket.on('answer', ({ to, answer }) => {
    io.to(to).emit('answer', { from: socket.id, answer });
  });

  socket.on('iceCandidate', ({ to, candidate }) => {
    io.to(to).emit('iceCandidate', { from: socket.id, candidate });
  });

  socket.on('chatMessage', ({ roomId, message, userName }) => {
    io.to(roomId).emit('chatMessage', {
      userName,
      message,
      time: new Date().toLocaleTimeString(),
    });
  });

  socket.on('draw', ({ roomId, drawData }) => {
    socket.to(roomId).emit('draw', drawData);
  });

  socket.on('clearBoard', (roomId) => {
    socket.to(roomId).emit('clearBoard');
  });

  socket.on('fileShared', ({ roomId, fileData }) => {
    socket.to(roomId).emit('fileShared', fileData);
  });

  socket.on('screenShareStarted', ({ roomId, userName }) => {
    socket.to(roomId).emit('screenShareStarted', { userId: socket.id, userName });
  });

  socket.on('screenShareStopped', (roomId) => {
    socket.to(roomId).emit('screenShareStopped', { userId: socket.id });
  });

  socket.on('disconnect', () => {
    const roomId = socket.roomId;

    if (roomId && rooms[roomId]) {
      rooms[roomId] = rooms[roomId].filter((u) => u.id !== socket.id);
      if (rooms[roomId].length === 0) delete rooms[roomId];

      io.to(roomId).emit('userLeft', {
        userId: socket.id,
        userName: socket.userName,
        users: rooms[roomId] || [],
      });
    }

    console.log('User disconnected:', socket.id);
  });
});

app.get('/', (req, res) => res.send('Video Call API Running'));

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
    console.error('Stop the existing server using that port, or change PORT in backend/.env.');
    process.exit(1);
  }

  console.error('Server error:', err.message);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
