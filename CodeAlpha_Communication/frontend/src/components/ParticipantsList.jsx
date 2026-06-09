const ParticipantsList = ({ participants }) => (
  <div style={s.panel}>
    <div style={s.header}>👥 Participants ({participants.length})</div>
    {participants.map((p, i) => (
      <div key={i} style={s.item}>
        <div style={s.avatar}>{p.userName?.[0]?.toUpperCase()}</div>
        <span style={s.name}>{p.userName}</span>
        <span style={s.dot}>🟢</span>
      </div>
    ))}
  </div>
);

const s = {
  panel:  { background:'#1f2937', borderRadius:'10px', overflow:'hidden' },
  header: { padding:'12px 14px', fontWeight:'bold', color:'white', borderBottom:'1px solid #374151', fontSize:'14px' },
  item:   { display:'flex', alignItems:'center', gap:'10px', padding:'10px 14px', borderBottom:'1px solid #374151' },
  avatar: { width:'32px', height:'32px', borderRadius:'50%', background:'#4f46e5', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:'bold', fontSize:'14px' },
  name:   { flex:1, color:'white', fontSize:'13px' },
  dot:    { fontSize:'12px' },
};

export default ParticipantsList;