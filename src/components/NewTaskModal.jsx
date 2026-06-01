import React, { useState } from 'react';
import { addD } from '../data/data';
import './NewTaskModal.css';

export default function NewTaskModal({ user, onSave, onClose }) {
  const [name, setName]   = useState('');
  const [emp, setEmp]     = useState('Murat Demir');
  const [pri, setPri]     = useState('medium');
  const [due, setDue]     = useState(addD(new Date(), 7).toISOString().split('T')[0]);
  const [desc, setDesc]   = useState('');

  const save = () => {
    if (!name.trim()) { alert('Görev adı giriniz.'); return; }
    onSave({ name, emp, pri, due: new Date(due), desc });
    onClose();
  };

  return (
    <div className="modal-ov" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-t">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#185FA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          Yeni Görev Oluştur
        </div>
        <div className="mf"><label>Görev adı</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Görev başlığı..." /></div>
        <div className="mf"><label>Atanacak çalışan</label><select value={emp} onChange={e => setEmp(e.target.value)}><option>Murat Demir</option><option>Elif Şahin</option></select></div>
        <div className="mf-row">
          <div className="mf"><label>Öncelik</label><select value={pri} onChange={e => setPri(e.target.value)}><option value="high">Yüksek</option><option value="medium">Orta</option><option value="low">Düşük</option></select></div>
          <div className="mf"><label>Bitiş tarihi</label><input type="date" value={due} onChange={e => setDue(e.target.value)} /></div>
        </div>
        <div className="mf"><label>Açıklama</label><textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Görev detayları..." /></div>
        <div className="m-acts">
          <button className="m-can" onClick={onClose}>İptal</button>
          <button className="m-sav" onClick={save}>Oluştur</button>
        </div>
      </div>
    </div>
  );
}
