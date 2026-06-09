import { useRef, useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { API_BASE_URL } from '../config';

// STUN servers — free Google servers that help
// browsers find each other across networks
const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

const socket = io(API_BASE_URL);

const useWebRTC = (roomId, userName) => {
  const [peers, setPeers]               = useState({});
  const [localStream, setLocalStream]   = useState(null);
  const [isMuted, setIsMuted]           = useState(false);
  const [isCamOff, setIsCamOff]         = useState(false);
  const [isSharing, setIsSharing]       = useState(false);
  const [messages, setMessages]         = useState([]);
  const [participants, setParticipants] = useState([]);
  const [sharedFiles, setSharedFiles]   = useState([]);

  const peerConnections = useRef({});
  const localStreamRef  = useRef(null);
  const screenStreamRef = useRef(null);

  // ── Create peer connection to another user ──
  const createPeerConnection = useCallback((userId, stream) => {
    const pc = new RTCPeerConnection(ICE_SERVERS);

    // Add local tracks to connection
    stream.getTracks().forEach(track => pc.addTrack(track, stream));

    // When we get ICE candidates, send them to the other user
    pc.onicecandidate = (e) => {
      if (e.candidate) {
        socket.emit('iceCandidate', { to: userId, candidate: e.candidate });
      }
    };

    // When we receive remote stream, save it
    pc.ontrack = (e) => {
      setPeers(prev => ({
        ...prev,
        [userId]: { ...prev[userId], stream: e.streams[0] }
      }));
    };

    peerConnections.current[userId] = pc;
    return pc;
  }, []);

  // ── Main setup ──
  useEffect(() => {
    if (!roomId || !userName) return;

    const activePeerConnections = peerConnections.current;

    // Get camera & microphone
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((stream) => {
        localStreamRef.current = stream;
        setLocalStream(stream);

        // Join the room
        socket.emit('joinRoom', { roomId, userName });

        // ── Someone already in room ──
        socket.on('roomUsers', (users) => {
          setParticipants(users);
          // Create offer for each existing user
          users.forEach(async (user) => {
            if (user.id === socket.id) return;
            const pc = createPeerConnection(user.id, stream);
            setPeers(prev => ({ ...prev, [user.id]: { userName: user.userName } }));
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            socket.emit('offer', { to: user.id, offer });
          });
        });

        // ── New user joined ──
        socket.on('userJoined', async ({ userId, userName: joinedName, users }) => {
          setParticipants(users);
          setPeers(prev => ({ ...prev, [userId]: { userName: joinedName } }));
        });

        // ── Received offer ──
        socket.on('offer', async ({ from, offer }) => {
          const pc = createPeerConnection(from, stream);
          await pc.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit('answer', { to: from, answer });
        });

        // ── Received answer ──
        socket.on('answer', async ({ from, answer }) => {
          const pc = peerConnections.current[from];
          if (pc) await pc.setRemoteDescription(new RTCSessionDescription(answer));
        });

        // ── Received ICE candidate ──
        socket.on('iceCandidate', async ({ from, candidate }) => {
          const pc = peerConnections.current[from];
          if (pc) await pc.addIceCandidate(new RTCIceCandidate(candidate));
        });

        // ── User left ──
        socket.on('userLeft', ({ userId, users }) => {
          setParticipants(users);
          setPeers(prev => {
            const updated = { ...prev };
            delete updated[userId];
            return updated;
          });
          if (peerConnections.current[userId]) {
            peerConnections.current[userId].close();
            delete peerConnections.current[userId];
          }
        });

        // ── Chat messages ──
        socket.on('chatMessage', (msg) => {
          setMessages(prev => [...prev, msg]);
        });

        // ── Whiteboard draw ──
        // handled directly in Whiteboard component

        // ── File shared ──
        socket.on('fileShared', (fileData) => {
          setSharedFiles(prev => [...prev, fileData]);
        });
      })
      .catch((err) => {
        console.error('Camera/Mic error:', err);
        alert('Please allow camera and microphone access!');
      });

    return () => {
      // Cleanup on leave
      localStreamRef.current?.getTracks().forEach(t => t.stop());
      Object.values(activePeerConnections).forEach(pc => pc.close());
      socket.emit('leaveRoom', roomId);
      socket.removeAllListeners();
    };
  }, [roomId, userName, createPeerConnection]);

  // ── Toggle Mute ──
  const toggleMute = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!audioTrack.enabled);
    }
  };

  // ── Toggle Camera ──
  const toggleCamera = () => {
    const videoTrack = localStreamRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsCamOff(!videoTrack.enabled);
    }
  };

  // ── Screen Share ──
  const toggleScreenShare = async () => {
    if (!isSharing) {
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        screenStreamRef.current = screenStream;
        const screenTrack = screenStream.getVideoTracks()[0];

        // Replace video track in all peer connections
        Object.values(peerConnections.current).forEach(pc => {
          const sender = pc.getSenders().find(s => s.track?.kind === 'video');
          if (sender) sender.replaceTrack(screenTrack);
        });

        // Update local stream display
        setLocalStream(screenStream);
        setIsSharing(true);
        socket.emit('screenShareStarted', { roomId, userName });

        // When user stops sharing from browser UI
        screenTrack.onended = () => stopScreenShare();
      } catch (err) {
        console.error('Screen share error:', err);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    screenStreamRef.current?.getTracks().forEach(t => t.stop());
    const camTrack = localStreamRef.current?.getVideoTracks()[0];
    Object.values(peerConnections.current).forEach(pc => {
      const sender = pc.getSenders().find(s => s.track?.kind === 'video');
      if (sender && camTrack) sender.replaceTrack(camTrack);
    });
    setLocalStream(localStreamRef.current);
    setIsSharing(false);
    socket.emit('screenShareStopped', roomId);
  };

  // ── Send Chat ──
  const sendMessage = (message) => {
    socket.emit('chatMessage', { roomId, message, userName });
  };

  // ── Share File ──
  const shareFile = (fileData) => {
    setSharedFiles(prev => [...prev, fileData]);
    socket.emit('fileShared', { roomId, fileData });
  };

  return {
    socket, localStream, peers, isMuted, isCamOff,
    isSharing, messages, participants, sharedFiles,
    toggleMute, toggleCamera, toggleScreenShare, sendMessage, shareFile,
  };
};

export default useWebRTC;
