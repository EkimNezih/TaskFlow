import React from 'react';
import { rCls } from '../data/data';
import BellNotifications from './BellNotifications';
import './Topbar.css';

export default function Topbar({ user, pageName, notifStore, unreadCount, onMarkRead, onMarkAllRead, onNavigateTask, onBack, onLogout }) {
  return (
    <div className="topbar">
      <div className="tb-l">
        <div className="tb-logo">
          <div className="tb-li">
            <svg width="14" height="14" fill="white" viewBox="0 0 22 22">
              <rect x="2" y="3" width="18" height="3" rx="1.5"/>
              <rect x="2" y="9" width="13" height="3" rx="1.5"/>
              <rect x="2" y="15" width="9" height="3" rx="1.5"/>
            </svg>
          </div>
          <span className="tb-ln">TaskFlow</span>
        </div>
        <div className="tb-sep" />
        <span className="tb-pg">{pageName}</span>
      </div>
      <div className="tb-r">
        {onBack && (
          <button className="tb-back" onClick={onBack}>
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Geri Dön
          </button>
        )}
        <span className="tb-u">{user.name}</span>
        <span className={`rtag ${rCls(user.role)}`}>{user.label}</span>
        <BellNotifications
          userKey={user.key}
          notifStore={notifStore}
          unreadCount={unreadCount(user.key)}
          onMarkRead={onMarkRead}
          onMarkAllRead={onMarkAllRead}
          onNavigate={onNavigateTask}
        />
        <button className="tb-out" onClick={onLogout}>Çıkış</button>
      </div>
    </div>
  );
}
