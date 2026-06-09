import { useNavigate } from 'react-router-dom';

const Controls = ({
  isMuted, isCamOff, isSharing,
  toggleMute, toggleCamera, toggleScreenShare,
  activePanel, setActivePanel,
}) => {
  const navigate = useNavigate();

  const buttons = [
    { icon: isMuted    ? '🔇' : '🎤',  label: isMuted    ? 'Unmute'    : 'Mute',        action: toggleMute,        active: isMuted,   color: isMuted   ? '#ef4444' : '#374151' },
    { icon: isCamOff   ? '📷' : '📹',  label: isCamOff   ? 'Cam On'    : 'Cam Off',      action: toggleCamera,      active: isCamOff,  color: isCamOff  ? '#ef4444' : '#374151' },
    { icon: isSharing  ? '🖥️' : '📺',  label: isSharing  ? 'Stop Share': 'Share Screen', action: toggleScreenShare, active: isSharing, color: isSharing ? '#f59e0b' : '#374151' },
    { icon: '💬', label: 'Chat',        action: () => setActivePanel(activePanel === 'chat'  ? null : 'chat'),  color: activePanel === 'chat'  ? '#4f46e5' : '#374151' },
    { icon: '✏️', label: 'Whiteboard',  action: () => setActivePanel(activePanel === 'board' ? null : 'board'), color: activePanel === 'board' ? '#4f46e5' : '#374151' },
    { icon: '📁', label: 'Files',       action: () => setActivePanel(activePanel === 'files' ? null : 'files'), color: activePanel === 'files' ? '#4f46e5' : '#374151' },
  ];

  return (
    <div style={s.bar}>
      {buttons.map((btn, i) => (
        <button key={i} onClick={btn.action}
          style={{ ...s.btn, background: btn.color }}
          title={btn.label}>
          <span style={s.icon}>{btn.icon}</span>
          <span style={s.label}>{btn.label}</span>
        </button>
      ))}
      <button onClick={() => navigate('/lobby')} style={s.leaveBtn} title="Leave">
        <span style={s.icon}>📴</span>
        <span style={s.label}>Leave</span>
      </button>
    </div>
  );
};

const s = {
  bar:      { display:'flex', justifyContent:'center', alignItems:'center', gap:'10px', padding:'14px', background:'#111827', flexWrap:'wrap' },
  btn:      { display:'flex', flexDirection:'column', alignItems:'center', gap:'4px', padding:'10px 16px', border:'none', borderRadius:'10px', cursor:'pointer', color:'white', minWidth:'70px' },
  leaveBtn: { display:'flex', flexDirection:'column', alignItems:'center', gap:'4px', padding:'10px 16px', background:'#dc2626', border:'none', borderRadius:'10px', cursor:'pointer', color:'white', minWidth:'70px' },
  icon:     { fontSize:'20px' },
  label:    { fontSize:'11px', color:'white' },
};

export default Controls;