import React, { useState, useEffect, useCallback } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TaskDetail from './pages/TaskDetail';
import Topbar from './components/Topbar';
import useNotifications from './hooks/useNotifications';
import { INITIAL_TASKS, USERS } from './data/data';
import './index.css';

export default function App() {
  const [user, setUser]         = useState(null);
  const [tasks, setTasks]       = useState(INITIAL_TASKS);
  const [detailId, setDetailId] = useState(null); // null = dashboard, number = detail
  const { store, push, pushForTask, markRead, markAllRead, unreadCount } = useNotifications();

  // auto-reply simulation
  useEffect(() => {
    if (!user) return;
    const t = setTimeout(() => {
      const myTask = tasks.find(t => t.empKey === user.key || t.byKey === user.key);
      if (myTask) {
        push(user.key, {
          type: 'msg',
          title: 'Yeni mesaj geldi',
          body: `<b>${myTask.by === user.name ? myTask.emp : myTask.by}</b> bir mesaj gönderdi.`,
          taskId: myTask.id,
          time: new Date(),
        });
      }
    }, 3000);
    return () => clearTimeout(t);
  }, [user]); // eslint-disable-line

  const handleSendMsg = useCallback((taskId, text) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      const updated = { ...t, msgs: [...t.msgs, { from: user.name, text, time: new Date() }] };
      // notify other party
      pushForTask(updated, user.key, {
        type: 'msg',
        title: 'Yeni mesaj — ' + t.name,
        body: `<b>${user.name}</b>: "${text.slice(0, 45)}${text.length > 45 ? '...' : ''}"`,
        taskId: t.id,
        time: new Date(),
      });
      // auto-reply if sender is manager/admin
      if (user.role !== 'employee') {
        setTimeout(() => {
          const reply = 'Teşekkürler, en kısa sürede ilgileneceğim.';
          setTasks(prev2 => prev2.map(t2 => {
            if (t2.id !== taskId) return t2;
            const u2 = { ...t2, msgs: [...t2.msgs, { from: t2.emp, text: reply, time: new Date() }] };
            pushForTask(u2, u2.empKey, { type: 'msg', title: 'Yeni mesaj — ' + t2.name, body: `<b>${t2.emp}</b>: "${reply}"`, taskId: t2.id, time: new Date() });
            return u2;
          }));
        }, 1400);
      }
      return updated;
    }));
  }, [user, pushForTask]);

  const handleUpload = useCallback((taskId, file) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      const updated = { ...t, docs: [...t.docs, file] };
      pushForTask(updated, user.key, {
        type: 'doc',
        title: 'Belge yüklendi — ' + t.name,
        body: `<b>${user.name}</b> "<b>${file.name}</b>" dosyasını yükledi.`,
        taskId: t.id,
        time: new Date(),
      });
      return updated;
    }));
  }, [user, pushForTask]);

  if (!user) return <Login onLogin={setUser} />;

  const detailTask = detailId ? tasks.find(t => t.id === detailId) : null;

  if (detailTask) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Topbar
          user={user}
          pageName="Görev Detayı"
          notifStore={store}
          unreadCount={unreadCount}
          onMarkRead={markRead}
          onMarkAllRead={markAllRead}
          onNavigateTask={setDetailId}
          onBack={() => setDetailId(null)}
          onLogout={() => { setUser(null); setDetailId(null); }}
        />
        <TaskDetail
          task={detailTask}
          user={user}
          onSendMsg={text => handleSendMsg(detailTask.id, text)}
          onUpload={file => handleUpload(detailTask.id, file)}
        />
      </div>
    );
  }

  return (
    <Dashboard
      user={user}
      tasks={tasks}
      setTasks={setTasks}
      notifStore={store}
      unreadCount={unreadCount}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      pushNotif={push}
      pushForTask={pushForTask}
      onLogout={() => setUser(null)}
      onOpenDetail={setDetailId}
    />
  );
}
