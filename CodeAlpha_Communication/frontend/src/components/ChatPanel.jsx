import { useState, useEffect, useRef } from 'react';

const ChatPanel = ({ messages, sendMessage, userName }) => {
  const [text, setText] = useState('');
  const bottomRef       = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(text);
    setText('');
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>💬 Chat</div>
      <div style={s.messages}>
        {messages.length === 0 && <p style={s.empty}>No messages yet</p>}
        {messages.map((msg, i) => (
          <div key={i} style={{ ...s.msg, alignSelf: msg.userName === userName ? 'flex-end' : 'flex-start' }}>
            <div style={{ ...s.bubble, background: msg.userName === userName ? '#4f46e5' : '#374151' }}>
              {msg.userName !== userName && <p style={s.name}>{msg.userName}</p>}
              <p style={s.text}>{msg.message}</p>
              <p style={s.time}>{msg.time}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSend} style={s.form}>
        <input
          style={s.input}
          placeholder="Type a message..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button style={s.sendBtn} type="submit">➤</button>
      </form>
    </div>
  );
};

const s = {
  panel:    { display:'flex', flexDirection:'column', height:'100%', background:'#1f2937' },
  header:   { padding:'14px', fontWeight:'bold', color:'white', borderBottom:'1px solid #374151', fontSize:'15px' },
  messages: { flex:1, overflowY:'auto', padding:'12px', display:'flex', flexDirection:'column', gap:'8px' },
  empty:    { textAlign:'center', color:'#6b7280', fontSize:'13px', marginTop:'2rem' },
  msg:      { display:'flex', flexDirection:'column', maxWidth:'80%' },
  bubble:   { padding:'8px 12px', borderRadius:'12px' },
  name:     { margin:'0 0 2px', fontSize:'11px', color:'#9ca3af' },
  text:     { margin:0, fontSize:'13px', color:'white' },
  time:     { margin:'2px 0 0', fontSize:'10px', color:'#9ca3af', textAlign:'right' },
  form:     { display:'flex', gap:'8px', padding:'12px', borderTop:'1px solid #374151' },
  input:    { flex:1, padding:'10px', borderRadius:'8px', border:'1px solid #374151', background:'#374151', color:'white', fontSize:'13px' },
  sendBtn:  { padding:'10px 14px', background:'#4f46e5', border:'none', borderRadius:'8px', color:'white', cursor:'pointer', fontSize:'16px' },
};

export default ChatPanel;