import { useRef, useEffect, useState } from 'react';

const drawLine = (ctx, x0, y0, x1, y1, strokeColor, strokeSize) => {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = strokeSize;
  ctx.lineCap = 'round';
  ctx.stroke();
};

const Whiteboard = ({ socket, roomId }) => {
  const canvasRef   = useRef(null);
  const isDrawing   = useRef(false);
  const lastPos     = useRef({ x: 0, y: 0 });
  const [color, setColor]   = useState('#ffffff');
  const [size, setSize]     = useState(3);
  const [isEraser, setIsEraser] = useState(false);

  const COLORS = ['#ffffff','#ff4444','#44ff44','#4444ff','#ffff44','#ff44ff','#44ffff','#ff8800'];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Receive drawing from others
    socket.on('draw', (data) => {
      drawLine(ctx, data.x0, data.y0, data.x1, data.y1, data.color, data.size);
    });

    socket.on('clearBoard', () => {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    });

    return () => { socket.off('draw'); socket.off('clearBoard'); };
  }, [socket]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top)  * scaleY,
    };
  };

  const startDraw = (e) => {
    isDrawing.current = true;
    lastPos.current = getPos(e, canvasRef.current);
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    const pos    = getPos(e, canvas);
    const drawColor = isEraser ? '#1a1a2e' : color;
    const drawSize  = isEraser ? size * 4 : size;

    drawLine(ctx, lastPos.current.x, lastPos.current.y, pos.x, pos.y, drawColor, drawSize);

    socket.emit('draw', {
      roomId,
      drawData: { x0: lastPos.current.x, y0: lastPos.current.y, x1: pos.x, y1: pos.y, color: drawColor, size: drawSize },
    });

    lastPos.current = pos;
  };

  const stopDraw = () => { isDrawing.current = false; };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    socket.emit('clearBoard', roomId);
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>
        <span>✏️ Whiteboard</span>
        <div style={s.tools}>
          {COLORS.map(c => (
            <div key={c} onClick={() => { setColor(c); setIsEraser(false); }}
              style={{ ...s.colorDot, background:c, border: color===c && !isEraser ? '3px solid white' : '2px solid transparent' }} />
          ))}
          <button onClick={() => setIsEraser(!isEraser)}
            style={{ ...s.toolBtn, background: isEraser ? '#6b7280' : '#374151' }}>
            🧹
          </button>
          <input type="range" min="1" max="20" value={size}
            onChange={e => setSize(Number(e.target.value))}
            style={{ width:'80px' }} />
          <button onClick={clearBoard} style={s.toolBtn}>🗑️ Clear</button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={800} height={500}
        style={s.canvas}
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
      />
    </div>
  );
};

const s = {
  panel:    { display:'flex', flexDirection:'column', height:'100%', background:'#1f2937' },
  header:   { padding:'10px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #374151', color:'white', flexWrap:'wrap', gap:'8px' },
  tools:    { display:'flex', alignItems:'center', gap:'6px', flexWrap:'wrap' },
  colorDot: { width:'20px', height:'20px', borderRadius:'50%', cursor:'pointer' },
  toolBtn:  { padding:'4px 10px', background:'#374151', border:'none', borderRadius:'6px', color:'white', cursor:'pointer', fontSize:'13px' },
  canvas:   { flex:1, width:'100%', cursor:'crosshair' },
};

export default Whiteboard;
