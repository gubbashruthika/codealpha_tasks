import { useEffect, useRef } from 'react';

const VideoTile = ({ stream, userName, isMuted = false, isLocal = false }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div style={s.tile}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={isLocal || isMuted}
        style={s.video}
      />
      <div style={s.label}>
        {isLocal ? '🟢 You' : `👤 ${userName || 'User'}`}
        {isMuted && ' 🔇'}
      </div>
      {!stream && (
        <div style={s.noVideo}>
          <div style={s.avatar}>{userName?.[0]?.toUpperCase() || '?'}</div>
          <p style={s.noVideoText}>{isLocal ? 'You' : userName}</p>
        </div>
      )}
    </div>
  );
};

const s = {
  tile:       { position:'relative', background:'#1a1a2e', borderRadius:'12px', overflow:'hidden', aspectRatio:'16/9' },
  video:      { width:'100%', height:'100%', objectFit:'cover', transform:'scaleX(-1)' },
  label:      { position:'absolute', bottom:'8px', left:'8px', background:'rgba(0,0,0,0.6)', color:'white', padding:'4px 10px', borderRadius:'20px', fontSize:'12px' },
  noVideo:    { position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'#2d2d44' },
  avatar:     { width:'64px', height:'64px', borderRadius:'50%', background:'#4f46e5', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'28px', fontWeight:'bold' },
  noVideoText:{ color:'#aaa', fontSize:'13px', marginTop:'8px' },
};

export default VideoTile;