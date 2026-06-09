import { useRef } from 'react';
import { uploadFile } from '../services/api';

const FileShare = ({ sharedFiles, shareFile }) => {
  const fileRef = useRef(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await uploadFile(formData);
      shareFile(data);
    } catch { alert('Upload failed'); }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024)       return bytes + ' B';
    if (bytes < 1024*1024)  return (bytes/1024).toFixed(1) + ' KB';
    return (bytes/(1024*1024)).toFixed(1) + ' MB';
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>📁 File Sharing</div>
      <div style={s.body}>
        <button onClick={() => fileRef.current.click()} style={s.uploadBtn}>
          ⬆️ Upload & Share File
        </button>
        <input ref={fileRef} type="file" style={{ display:'none' }} onChange={handleUpload} />

        <div style={s.fileList}>
          {sharedFiles.length === 0 ? (
            <p style={s.empty}>No files shared yet</p>
          ) : (
            sharedFiles.map((f, i) => (
              <div key={i} style={s.fileItem}>
                <div style={s.fileInfo}>
                  <span style={s.fileName}>📄 {f.originalname}</span>
                  <span style={s.fileSize}>{formatSize(f.size)}</span>
                </div>
                <a href={f.url} target="_blank" rel="noreferrer" style={s.downloadBtn}>
                  ⬇️ Download
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const s = {
  panel:       { display:'flex', flexDirection:'column', height:'100%', background:'#1f2937' },
  header:      { padding:'14px', fontWeight:'bold', color:'white', borderBottom:'1px solid #374151', fontSize:'15px' },
  body:        { padding:'14px', flex:1, overflowY:'auto' },
  uploadBtn:   { width:'100%', padding:'12px', background:'#4f46e5', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontSize:'14px', fontWeight:'bold', marginBottom:'1rem' },
  fileList:    { display:'flex', flexDirection:'column', gap:'8px' },
  empty:       { textAlign:'center', color:'#6b7280', fontSize:'13px', marginTop:'2rem' },
  fileItem:    { display:'flex', justifyContent:'space-between', alignItems:'center', background:'#374151', padding:'10px 12px', borderRadius:'8px' },
  fileInfo:    { display:'flex', flexDirection:'column', gap:'2px' },
  fileName:    { fontSize:'13px', color:'white' },
  fileSize:    { fontSize:'11px', color:'#9ca3af' },
  downloadBtn: { padding:'6px 12px', background:'#059669', color:'white', borderRadius:'6px', textDecoration:'none', fontSize:'12px' },
};

export default FileShare;