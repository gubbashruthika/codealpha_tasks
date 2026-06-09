import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5002';
let socket = null;

export const initSocket = (userId) => {
  if (!socket) {
    socket = io(SOCKET_URL, { transports: ['websocket', 'polling'] });
  }
  if (userId) {
    socket.emit('userConnect', userId);
  }
  return socket;
};

export const getSocket = () => socket;

export default { initSocket, getSocket };
