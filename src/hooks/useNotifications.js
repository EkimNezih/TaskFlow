import { useState, useCallback } from 'react';
import { SEED_NOTIFS, USERS } from '../data/data';

function uid() { return Math.random().toString(36).slice(2); }

function buildSeeded() {
  const store = { admin: [], manager: [], emp1: [], emp2: [] };
  Object.entries(SEED_NOTIFS).forEach(([key, list]) => {
    list.forEach(n => store[key].unshift({ ...n, id: uid(), read: false }));
  });
  return store;
}

export default function useNotifications() {
  const [store, setStore] = useState(buildSeeded);

  const push = useCallback((userKey, notif) => {
    setStore(prev => ({
      ...prev,
      [userKey]: [{ ...notif, id: uid(), read: false, time: notif.time || new Date() }, ...prev[userKey]],
    }));
  }, []);

  // send to all task participants except sender; admins always receive
  const pushForTask = useCallback((task, senderKey, notif) => {
    const recipients = new Set([task.empKey, task.byKey]);
    recipients.delete(senderKey);
    Object.values(USERS).forEach(u => { if (u.role === 'admin' && u.key !== senderKey) recipients.add(u.key); });
    recipients.forEach(k => push(k, notif));
  }, [push]);

  const markRead = useCallback((userKey, notifId) => {
    setStore(prev => ({
      ...prev,
      [userKey]: prev[userKey].map(n => n.id === notifId ? { ...n, read: true } : n),
    }));
  }, []);

  const markAllRead = useCallback((userKey) => {
    setStore(prev => ({
      ...prev,
      [userKey]: prev[userKey].map(n => ({ ...n, read: true })),
    }));
  }, []);

  const unreadCount = useCallback((userKey) => {
    return store[userKey]?.filter(n => !n.read).length || 0;
  }, [store]);

  return { store, push, pushForTask, markRead, markAllRead, unreadCount };
}
