const Room = require('../models/Room');
const { v4: uuidv4 } = require('uuid');

const createRoom = async (req, res) => {
  const { name, password } = req.body;
  try {
    const roomId = uuidv4().slice(0, 8).toUpperCase();
    const room = await Room.create({
      roomId, name, password: password || '',
      host: req.user.id,
    });
    res.status(201).json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isActive: true })
      .populate('host', 'name')
      .sort({ createdAt: -1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const joinRoom = async (req, res) => {
  const { roomId, password } = req.body;
  try {
    const room = await Room.findOne({ roomId });
    if (!room) return res.status(404).json({ message: 'Room not found' });
    if (room.password && room.password !== password) {
      return res.status(401).json({ message: 'Wrong password' });
    }
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createRoom, getRooms, joinRoom };