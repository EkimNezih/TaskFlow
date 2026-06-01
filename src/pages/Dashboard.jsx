import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import NewTaskModal from '../components/NewTaskModal';
import { USERS, isOD, fmtD, fmtS } from '../data/data';
import './Dashboard.css';

const today = new Date();

export default function Dashboard({ user, tasks, setTasks, notifStore, unreadCount, onMarkRead, onMarkAllRead, pushNotif, pushForTask, onLogout, onOpenDetail }) {
  const [nav, setNav]           = useState('home');
  const [showModal, setModal]   = useState(false);

  const pageNames = { home: 'Anasayfa', tasks: 'Görevler', users: 'Kullanıcılar' };

  const myTasks = user.role === 'employee' ? tasks.filter(t => t.emp === user.name) : tasks;

  const handleNav = k => {
    if (k === 'newtask') { setModal(true); return; }
    setNav(k);
  };

  const handleSave = ({ name, emp, pri, due }) => {
    const empEntry = Object.entries(USERS).find(([, u]) => u.name === emp);
    const empKey = empEntry ? empEntry[0] : 'emp1';
    const nt = { id: Date.now(), name, emp, empKey, by: user.name, byKey: user.key, pri, st: 'pending', start: today, due, prog: 0, msgs: [], docs: [] };
    setTasks(prev => [nt, ...prev]);
    pushNotif(empKey, { type: 'task', title: 'Yeni görev atandı', body: `<b>${user.name}</b> size "<b>${name}</b>" görevini atadı.`, taskId: nt.id, time: new Date() });
    if (user.role !== 'admin') {
      Object.values(USERS).filter(u => u.role === 'admin').forEach(u =>
        pushNotif(u.key, { type: 'task', title: 'Görev oluşturuldu', body: `<b>${user.name}</b> yeni görev oluşturdu: "<b>${name}</b>"`, taskId: nt.id })
      );
    }
  };

  const sortedCards = (list) => {
    const active = list.filter(t => !isOD(t) && t.st !== 'done');
    const done   = list.filter(t => t.st === 'done');
    return [...active, ...done];
  };

  const overdueBanner = (list) => {
    const ods = list.filter(t => isOD(t));
    if (!ods.length) return null;
    return (
      <div className="overdue-banner">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A32D2D" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <span className="od-label">Süresi Geçmiş</span>
        <div className="od-tasks">
          {ods.map(t => <span key={t.id} className="od-pill" onClick={() => onOpenDetail(t.id)}>{t.name}</span>)}
        </div>
      </div>
    );
  };

  return (
    <div className="dash-root">
      <Topbar
        user={user} pageName={pageNames[nav] || 'Anasayfa'}
        notifStore={notifStore} unreadCount={unreadCount}
        onMarkRead={onMarkRead} onMarkAllRead={onMarkAllRead}
        onNavigateTask={onOpenDetail} onLogout={onLogout}
      />
      <div className="layout">
        <Sidebar user={user} nav={nav} onNav={handleNav} />
        <div className="main">
          {nav === 'home' && <HomeView user={user} tasks={myTasks} sortedCards={sortedCards} overdueBanner={overdueBanner} onNewTask={() => setModal(true)} onOpenDetail={onOpenDetail} />}
          {nav === 'tasks' && <TasksView user={user} tasks={myTasks} sortedCards={sortedCards} overdueBanner={overdueBanner} onNewTask={() => setModal(true)} onOpenDetail={onOpenDetail} />}
          {nav === 'users' && <UsersView tasks={tasks} />}
        </div>
      </div>
      {showModal && <NewTaskModal user={user} onSave={handleSave} onClose={() => setModal(false)} />}
    </div>
  );
}

function AddBtn({ onClick }) {
  return (
    <button className="add-b" onClick={onClick}>
      <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg>
      Yeni Görev
    </button>
  );
}

function HomeView({ user, tasks, sortedCards, overdueBanner, onNewTask, onOpenDetail }) {
  const done    = tasks.filter(t => t.st === 'done').length;
  const ongoing = tasks.filter(t => t.st === 'ongoing').length;
  const overdue = tasks.filter(t => isOD(t)).length;
  const greet   = user.role === 'admin' ? 'Yönetim Paneli' : user.role === 'manager' ? 'Yönetici Paneli' : 'Görevlerim';

  return (
    <>
      {overdueBanner(tasks)}
      <div className="main-inner">
        <div className="ph"><div className="pt">{greet}</div><div className="ps">Merhaba, {user.name.split(' ')[0]}! · {fmtD(today)}</div></div>
        <div className="sg">
          <div className="sc sb"><div className="sl">Toplam</div><div className="sv">{tasks.length}</div><div className="ss">Tüm görevler</div></div>
          <div className="sc sam"><div className="sl">Devam eden</div><div className="sv">{ongoing}</div><div className="ss">Aktif</div></div>
          <div className="sc sg2"><div className="sl">Tamamlanan</div><div className="sv">{done}</div><div className="ss">Bu dönem</div></div>
          <div className="sc sr"><div className="sl">Gecikmeli</div><div className="sv" style={{ color: '#A32D2D' }}>{overdue}</div><div className="ss">Acil</div></div>
        </div>
        <div className="sec-hd">
          <span className="sec-t">{user.role === 'employee' ? 'Bana atanan görevler' : 'Son görevler'}</span>
          {user.role !== 'employee' && <AddBtn onClick={onNewTask} />}
        </div>
        <div className="tg">
          {sortedCards(tasks).slice(0, 8).map((t, i) => (
            <TaskCard key={t.id} task={t} showAssignee={user.role !== 'employee'} delay={i * 0.05} onClick={() => onOpenDetail(t.id)} />
          ))}
          {tasks.length === 0 && <div className="empty-s">Henüz görev yok</div>}
        </div>
      </div>
    </>
  );
}

function TasksView({ user, tasks, sortedCards, overdueBanner, onNewTask, onOpenDetail }) {
  return (
    <>
      {overdueBanner(tasks)}
      <div className="main-inner">
        <div className="ph"><div className="pt">Tüm Görevler</div><div className="ps">{tasks.length} görev listeleniyor</div></div>
        <div className="sec-hd"><span />{user.role !== 'employee' && <AddBtn onClick={onNewTask} />}</div>
        <div className="tg">
          {sortedCards(tasks).map((t, i) => (
            <TaskCard key={t.id} task={t} showAssignee={user.role !== 'employee'} delay={i * 0.05} onClick={() => onOpenDetail(t.id)} />
          ))}
          {tasks.length === 0 && <div className="empty-s">Görev yok</div>}
        </div>
      </div>
    </>
  );
}

function UsersView({ tasks }) {
  const all = Object.values(USERS);
  const maxT = Math.max(...all.map(u => tasks.filter(t => t.emp === u.name).length), 1);
  return (
    <div className="main-inner">
      <div className="ph"><div className="pt">Kullanıcılar</div><div className="ps">{all.length} kullanıcı</div></div>
      <div className="users-table-wrap">
        <table className="ut">
          <thead><tr><th>İsim</th><th>Rol</th><th>Görev sayısı</th></tr></thead>
          <tbody>
            {all.map(u => {
              const cnt = tasks.filter(t => t.emp === u.name).length;
              return (
                <tr key={u.key}>
                  <td><div className="uname"><div className="av">{u.init}</div>{u.name}</div></td>
                  <td><span className={`rtag2 ${u.role === 'admin' ? 'ra' : u.role === 'manager' ? 'rm' : 're'}`}>{u.label}</span></td>
                  <td>
                    <div className="tcb-row">
                      <div className="tcb-track"><div className="tcb-fill" style={{ width: `${Math.round(cnt / maxT * 100)}%` }} /></div>
                      <span className="tcb-num">{cnt}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
