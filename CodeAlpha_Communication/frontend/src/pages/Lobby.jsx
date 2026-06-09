import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRooms, createRoom, joinRoom } from '../services/api';
import { useAuth } from '../context/auth-context';

const Lobby = () => {
  const [rooms, setRooms]         = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm]           = useState({ name:'', password:'' });
  const [joinForm, setJoinForm]   = useState({ roomId:'', password:'' });
  const [error, setError]         = useState('');
  const { user, logout }          = useAuth();
  const navigate                  = useNavigate();

  useEffect(() => {
    getRooms().then(({ data }) => setRooms(data)).catch(() => {});
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await createRoom(form);
      navigate(`/room/${data.roomId}?name=${encodeURIComponent(user.name)}`);
    } catch { alert('Failed to create room'); }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await joinRoom(joinForm);
      navigate(`/room/${data.roomId}?name=${encodeURIComponent(user.name)}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join');
    }
  };

  const handleQuickJoin = async (room) => {
    try {
      const pwd = room.password ? prompt('Enter room password:') : '';
      await joinRoom({ roomId: room.roomId, password: pwd || '' });
      navigate(`/room/${room.roomId}?name=${encodeURIComponent(user.name)}`);
    } catch { alert('Wrong password'); }
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.topBar}>
          <div>
            <h1 style={s.heading}>🎥 Video Rooms</h1>
            <p style={s.sub}>Welcome, {user?.name}!</p>
          </div>
          <div style={s.topBtns}>
            <button onClick={() => setShowCreate(!showCreate)} style={s.createBtn}>
              ➕ Create Room
            </button>
            <button onClick={() => { logout(); navigate('/login'); }} style={s.logoutBtn}>
              Logout
            </button>
          </div>
        </div>

        {/* Create Room Form */}
        {showCreate && (
          <div style={s.formBox}>
            <h3 style={s.formTitle}>Create New Room</h3>
            <form onSubmit={handleCreate}>
              <input style={s.input} placeholder="Room Name *" value={form.name} onChange={e => setForm({...form, name:e.target.value})} required />
              <input style={s.input} type="password" placeholder="Password (optional)" value={form.password} onChange={e => setForm({...form, password:e.target.value})} />
              <div style={s.formBtns}>
                <button type="button" onClick={() => setShowCreate(false)} style={s.cancelBtn}>Cancel</button>
                <button type="submit" style={s.submitBtn}>Create & Join</button>
              </div>
            </form>
          </div>
        )}

        {/* Join by ID */}
        <div style={s.formBox}>
          <h3 style={s.formTitle}>🔗 Join by Room ID</h3>
          {error && <p style={s.error}>{error}</p>}
          <form onSubmit={handleJoin} style={s.joinForm}>
            <input style={{...s.input, flex:1}} placeholder="Room ID (e.g. ABC12345)" value={joinForm.roomId} onChange={e => setJoinForm({...joinForm, roomId:e.target.value.toUpperCase()})} required />
            <input style={{...s.input, flex:1}} type="password" placeholder="Password (if any)" value={joinForm.password} onChange={e => setJoinForm({...joinForm, password:e.target.value})} />
            <button type="submit" style={s.submitBtn}>Join →</button>
          </form>
        </div>

        {/* Active Rooms */}
        <h2 style={s.roomsTitle}>🟢 Active Rooms</h2>
        <div style={s.grid}>
          {rooms.length === 0 ? (
            <p style={s.empty}>No active rooms. Create one!</p>
          ) : (
            rooms.map(room => (
              <div key={room._id} style={s.roomCard}>
                <div style={s.roomHeader}>
                  <h3 style={s.roomName}>{room.name}</h3>
                  {room.password && <span style={s.lock}>🔒</span>}
                </div>
                <p style={s.roomId}>ID: <strong>{room.roomId}</strong></p>
                <p style={s.host}>Host: {room.host?.name}</p>
                <button onClick={() => handleQuickJoin(room)} style={s.joinBtn}>
                  Join Room →
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const s = {
  page:       { background:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', minHeight:'100vh', padding:'2rem' },
  container:  { maxWidth:'1000px', margin:'0 auto' },
  topBar:     { display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem' },
  heading:    { margin:0, color:'white', fontSize:'28px' },
  sub:        { margin:'4px 0 0', color:'#9ca3af', fontSize:'14px' },
  topBtns:    { display:'flex', gap:'10px' },
  createBtn:  { padding:'10px 20px', background:'#4f46e5', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:'bold' },
  logoutBtn:  { padding:'10px 20px', background:'#374151', color:'white', border:'none', borderRadius:'10px', cursor:'pointer' },
  formBox:    { background:'rgba(255,255,255,0.05)', borderRadius:'14px', padding:'1.5rem', marginBottom:'1.5rem', border:'1px solid rgba(255,255,255,0.1)' },
  formTitle:  { margin:'0 0 1rem', color:'white', fontSize:'16px' },
  input:      { width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'8px', border:'1px solid #374151', background:'#1f2937', color:'white', fontSize:'14px', boxSizing:'border-box' },
  joinForm:   { display:'flex', gap:'10px', flexWrap:'wrap' },
  formBtns:   { display:'flex', gap:'10px', marginTop:'4px' },
  cancelBtn:  { flex:1, padding:'10px', background:'#374151', border:'none', borderRadius:'8px', color:'white', cursor:'pointer' },
  submitBtn:  { flex:1, padding:'10px', background:'#4f46e5', border:'none', borderRadius:'8px', color:'white', cursor:'pointer', fontWeight:'bold' },
  error:      { color:'#ef4444', fontSize:'13px', marginBottom:'8px' },
  roomsTitle: { color:'white', fontSize:'20px', marginBottom:'1rem' },
  grid:       { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:'1rem' },
  empty:      { color:'#9ca3af', textAlign:'center', padding:'2rem' },
  roomCard:   { background:'rgba(255,255,255,0.05)', borderRadius:'12px', padding:'1.2rem', border:'1px solid rgba(255,255,255,0.1)' },
  roomHeader: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px' },
  roomName:   { margin:0, color:'white', fontSize:'16px' },
  lock:       { fontSize:'16px' },
  roomId:     { margin:'0 0 4px', color:'#9ca3af', fontSize:'13px' },
  host:       { margin:'0 0 12px', color:'#6b7280', fontSize:'12px' },
  joinBtn:    { width:'100%', padding:'8px', background:'#4f46e5', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold' },
};

export default Lobby;
