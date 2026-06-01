import React, { useState, useEffect, useRef } from 'react';
import { fmtT } from '../data/data';
import './BellNotifications.css';

const ICONS = { task: '📋', msg: '💬', doc: '📎', warn: '⚠️' };
const ICON_CLS = { task: 'ni-task', msg: 'ni-msg', doc: 'ni-doc', warn: 'ni-warn' };

export default function BellNotifications({ userKey, notifStore, unreadCount, onMarkRead, onMarkAllRead, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [ringing, setRinging] = useState(false);
  const ref = useRef(null);
  const prevCount = useRef(unreadCount);

  // shake bell when new notification arrives
  useEffect(() => {
    if (unreadCount > prevCount.current) {
      setRinging(true);
      setTimeout(() => setRinging(false), 600);
    }
    prevCount.current = unreadCount;
  }, [unreadCount]);

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const list = notifStore[userKey] || [];

  const handleClick = (n) => {
    onMarkRead(userKey, n.id);
    setOpen(false);
    if (n.taskId) onNavigate(n.taskId);
  };

  return (
    <div className="bell-container" ref={ref}>
      <button className={`bell-btn ${ringing ? 'ringing' : ''}`} onClick={() => setOpen(o => !o)}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
      </button>
      {unreadCount > 0 && (
        <div className="bell-badge">{unreadCount > 9 ? '9+' : unreadCount}</div>
      )}
      {open && (
        <div className="notif-dropdown">
          <div className="nd-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="nd-title">Bildirimler</span>
              {unreadCount > 0 && <span className="nd-count">{unreadCount} yeni</span>}
            </div>
            <button className="nd-clear" onClick={() => { onMarkAllRead(userKey); }}>
              Tümünü okundu işaretle
            </button>
          </div>
          <div className="nd-list">
            {list.length === 0 ? (
              <div className="nd-empty"><div className="nd-empty-icon">🔔</div>Bildirim yok</div>
            ) : list.map((n, i) => (
              <div
                key={n.id}
                className={`nd-item ${n.read ? '' : 'unread'}`}
                style={{ animationDelay: `${i * 0.04}s` }}
                onClick={() => handleClick(n)}
              >
                <div className={`nd-icon ${ICON_CLS[n.type] || 'ni-task'}`}>{ICONS[n.type] || '📋'}</div>
                <div className="nd-body">
                  <div className="nd-text" dangerouslySetInnerHTML={{ __html: `<b>${n.title}</b><br/>${n.body}` }} />
                  <div className="nd-time">{fmtT(new Date(n.time))}</div>
                </div>
                {!n.read && <div className="nd-dot" />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
