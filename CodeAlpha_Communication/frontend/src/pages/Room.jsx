import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import useWebRTC from '../hooks/useWebRTC';
import VideoGrid from '../components/VideoGrid';
import Controls from '../components/Controls';
import ChatPanel from '../components/ChatPanel';
import Whiteboard from '../components/Whiteboard';
import FileShare from '../components/FileShare';
import ParticipantsList from '../components/ParticipantsList';

const Room = () => {
  const { roomId }           = useParams();
  const [searchParams]       = useSearchParams();
  const userName             = searchParams.get('name') || 'User';
  const [activePanel, setActivePanel] = useState(null);

  const {
    socket, localStream, peers,
    isMuted, isCamOff, isSharing,
    messages, participants, sharedFiles,
    toggleMute, toggleCamera, toggleScreenShare,
    sendMessage, shareFile,
  } = useWebRTC(roomId, userName);

  const panelMap = {
    chat:  <ChatPanel messages={messages} sendMessage={sendMessage} userName={userName} />,
    board: <Whiteboard socket={socket} roomId={roomId} />,
    files: <FileShare sharedFiles={sharedFiles} shareFile={shareFile} />,
  };

  return (
    <div style={s.room}>
      {/* Top Info Bar */}
      <div style={s.topBar}>
        <span style={s.roomId}>🔴 LIVE · Room: <strong>{roomId}</strong></span>
        <ParticipantsList participants={participants} />
      </div>

      {/* Main Area */}
      <div style={s.main}>
        {/* Video Grid */}
        <div style={{ ...s.videoArea, flex: activePanel ? '0 0 65%' : '1' }}>
          <VideoGrid localStream={localStream} peers={peers} />
        </div>

        {/* Side Panel */}
        {activePanel && (
          <div style={s.sidePanel}>
            {panelMap[activePanel]}
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <Controls
        isMuted={isMuted}
        isCamOff={isCamOff}
        isSharing={isSharing}
        toggleMute={toggleMute}
        toggleCamera={toggleCamera}
        toggleScreenShare={toggleScreenShare}
        activePanel={activePanel}
        setActivePanel={setActivePanel}
      />
    </div>
  );
};

const s = {
  room:      { display:'flex', flexDirection:'column', height:'100vh', background:'#111827', overflow:'hidden' },
  topBar:    { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 16px', background:'#1f2937', borderBottom:'1px solid #374151', flexWrap:'wrap', gap:'8px' },
  roomId:    { color:'#9ca3af', fontSize:'13px' },
  main:      { display:'flex', flex:1, overflow:'hidden' },
  videoArea: { overflowY:'auto', transition:'flex 0.3s' },
  sidePanel: { flex:'0 0 35%', borderLeft:'1px solid #374151', overflowY:'auto' },
};

export default Room;