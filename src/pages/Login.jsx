import React, { useState } from 'react';
import { USERS } from '../data/data';
import './Login.css';

export default function Login({ onLogin }) {
  const [selected, setSelected] = useState('');

  return (
    <div className="login-bg">
      <div className="login-deco d1" />
      <div className="login-deco d2" />
      <div className="login-card">
        <div className="l-logo">
          <div className="l-logo-icon">
            <svg width="18" height="18" fill="white" viewBox="0 0 22 22">
              <rect x="2" y="3" width="18" height="3" rx="1.5"/>
              <rect x="2" y="9" width="13" height="3" rx="1.5"/>
              <rect x="2" y="15" width="9" height="3" rx="1.5"/>
            </svg>
          </div>
          <span className="l-logo-name">TaskFlow</span>
          <span className="l-logo-badge">Pro</span>
        </div>
        <h1 className="l-h">Tekrar hoş geldiniz</h1>
        <p className="l-sub">Hesabınıza giriş yapın</p>
        <div className="lf">
          <label>Kullanıcı</label>
          <div className="sw">
            <select value={selected} onChange={e => setSelected(e.target.value)}>
              <option value="">— Seçin —</option>
              <option value="admin">Ahmet Yılmaz — Admin</option>
              <option value="manager">Selin Kaya — Yönetici</option>
              <option value="emp1">Murat Demir — Çalışan</option>
              <option value="emp2">Elif Şahin — Çalışan</option>
            </select>
          </div>
        </div>
        <div className="lf">
          <label>Şifre</label>
          <input type="password" defaultValue="demo123" />
        </div>
        <button className="l-btn" onClick={() => { if (!selected) { alert('Lütfen kullanıcı seçin.'); return; } onLogin(USERS[selected]); }}>
          Giriş Yap →
        </button>
        <p className="l-hint">Demo — 4 kullanıcıyı deneyin, bildirimleri karşılaştırın</p>
      </div>
    </div>
  );
}
