import React, { useState, useEffect, useRef } from 'react';
import { pLbl, sLbl, isOD, fmtS, fmtT } from '../data/data';
import './TaskDetail.css';

const FAKE_FILES = ['Rapor_v2.pdf','Sunum_Final.pptx','Analiz.xlsx','Guncelleme.docx','Ekran.png'];
const FILE_TYPES = { pdf:'pdf', pptx:'doc', xlsx:'xls', docx:'doc', png:'img' };
const DOC_ICONS  = { pdf:'📄', xls:'📊', doc:'📝', img:'🖼' };

export default function TaskDetail({ task, user, onSendMsg, onUpload }) {
  const [input, setInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState(null);
  const msgsRef = useRef(null);
  const od = isOD(task);
  const barClr = task.st === 'done' ? '#1D9E75' : task.pri === 'high' ? '#E24B4A' : task.pri === 'medium' ? '#185FA5' : '#639922';

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [task.msgs.length]);

  const send = () => {
    const txt = input.trim();
    if (!txt) return;
    setInput('');
    onSendMsg(txt);
  };

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      const fname = FAKE_FILES[Math.floor(Math.random() * FAKE_FILES.length)];
      const ext = fname.split('.').pop();
      onUpload({ name: fname, type: FILE_TYPES[ext] || 'doc', by: user.name, date: new Date() });
      setUploading(false);
      setUploadMsg(`✓ Yüklendi: ${fname}`);
      setTimeout(() => setUploadMsg(null), 2500);
    }, 800);
  };

  // group messages by date
  let lastDay = '';

  return (
    <div className="detail-wrap">
      {/* Header */}
      <div className="detail-header">
        <div className="dh-top">
          <div className="dh-title">{task.name}</div>
          <div className="dh-badges">
            <span className={`pb pb${task.pri[0]}`}>{pLbl(task.pri)}</span>
            <span className={`spl ${task.st === 'pending' ? 'spp' : task.st === 'ongoing' ? 'spo' : 'spd'}`}>{sLbl(task.st)}</span>
            {od && <span className="spl" style={{ background: '#FCEBEB', color: '#A32D2D' }}>Gecikmeli</span>}
          </div>
        </div>
        <div className="dh-meta">
          <div className="dm"><span className="dm-l">Başlangıç:</span>{fmtS(task.start)}</div>
          <div className="dm"><span className="dm-l">Bitiş:</span><span style={od ? { color: '#A32D2D', fontWeight: 500 } : {}}>{fmtS(task.due)}</span></div>
          <div className="dm"><span className="dm-l">Atayan:</span>{task.by}</div>
          <div className="dm"><span className="dm-l">Atanan:</span>{task.emp}</div>
        </div>
        <div className="progress-wrap">
          <div className="prog-row"><span>İlerleme</span><span style={{ fontWeight: 500, color: 'var(--navy)' }}>{task.prog}%</span></div>
          <div className="prog-track"><div className="prog-bar" style={{ '--pw': `${task.prog}%`, width: `${task.prog}%`, background: barClr }} /></div>
        </div>
      </div>

      {/* Body */}
      <div className="detail-body">
        {/* Chat */}
        <div className="chat-panel">
          <div className="cp-hd"><div className="cp-dot" />{task.by} &amp; {task.emp} — Mesajlaşma</div>
          <div className="msgs" ref={msgsRef}>
            {task.msgs.length === 0 && <div className="msg-day">Henüz mesaj yok</div>}
            {task.msgs.map((m, i) => {
              const isMe = m.from === user.name;
              const day = new Date(m.time).toLocaleDateString('tr-TR');
              const showDay = day !== lastDay;
              lastDay = day;
              return (
                <React.Fragment key={i}>
                  {showDay && <div className="msg-day">{day}</div>}
                  <div className={`msg ${isMe ? 'me' : 'them'}`}>
                    <div className="msg-bubble">{m.text}</div>
                    <div className="msg-meta"><span className="msg-sender">{m.from}</span> · {fmtT(new Date(m.time))}</div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
          <div className="chat-inp">
            <input
              type="text" value={input} placeholder="Mesaj yazın..."
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button className="send-btn" onClick={send}>Gönder</button>
          </div>
        </div>

        {/* Docs */}
        <div className="docs-panel">
          <div className="dp-hd">
            <div>Belgeler</div>
            <div className="dp-sub">Durum güncellemeleri &amp; dosyalar</div>
          </div>
          <div className="doc-list">
            {task.docs.length === 0 && <div className="doc-empty">Henüz belge yok</div>}
            {task.docs.map((d, i) => (
              <div className="doc-item" key={i}>
                <div className={`doc-icon ${d.type}`}>{DOC_ICONS[d.type] || '📎'}</div>
                <div className="doc-info">
                  <div className="doc-name">{d.name}</div>
                  <div className="doc-meta">{d.by} · {fmtS(d.date)}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="upload-btn" onClick={handleUpload} disabled={uploading}>
            <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg>
            {uploading ? 'Yükleniyor...' : 'Belge Yükle'}
          </button>
          {uploadMsg && (
            <div className="upload-flash success">{uploadMsg}</div>
          )}
          {uploading && (
            <div className="upload-flash">Yükleniyor...</div>
          )}
        </div>
      </div>
    </div>
  );
}
