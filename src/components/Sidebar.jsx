import React from 'react';
import './Sidebar.css';

const NAV_CFG = [
  { k: 'home',    label: 'Anasayfa',      roles: ['admin','manager','employee'],
    icon: <><polyline points="3 9 12 2 21 9"/><path d="M9 22V12h6v10"/><path d="M3 9v13h18V9"/></> },
  { k: 'tasks',   label: 'Görevler',      roles: ['admin','manager','employee'],
    icon: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></> },
  { k: 'newtask', label: 'Görev Oluştur', roles: ['admin','manager'],
    icon: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></> },
  { k: 'users',   label: 'Kullanıcılar',  roles: ['admin'],
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></> },
];

export default function Sidebar({ user, nav, onNav }) {
  return (
    <div className="sidebar">
      <div className="nav-sec">Menü</div>
      {NAV_CFG.filter(n => n.roles.includes(user.role)).map(n => (
        <div key={n.k} className={`nav-i ${nav === n.k ? 'active' : ''}`} onClick={() => onNav(n.k)}>
          <svg className="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {n.icon}
          </svg>
          {n.label}
        </div>
      ))}
    </div>
  );
}
