import React from 'react';
import { pLbl, sLbl, isOD, fmtS } from '../data/data';
import './TaskCard.css';

export default function TaskCard({ task, showAssignee, delay = 0, onClick }) {
  const od = isOD(task);
  const sCls = task.st === 'pending' ? 'spp' : task.st === 'ongoing' ? 'spo' : 'spd';
  const barColor = task.st === 'done' ? '#1D9E75' : task.pri === 'high' ? '#E24B4A' : task.pri === 'medium' ? '#185FA5' : '#639922';
  const priCls = task.pri === 'high' ? 'ph2' : task.pri === 'medium' ? 'pm' : 'pl';

  return (
    <div
      className={`tc ${priCls} ${task.st === 'done' ? 'done-card' : ''}`}
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
    >
      <div className="tc-top">
        <span className="tc-n">{task.name}</span>
        <span className={`pb pb${task.pri[0]}`}>{pLbl(task.pri)}</span>
      </div>
      <div className="tc-meta">
        <div className="mr"><span className="ml">Başlangıç</span><span className="mv">{fmtS(task.start)}</span></div>
        <div className="mr"><span className="ml">Bitiş</span><span className={`mv ${od ? 'od' : ''}`}>{fmtS(task.due)}{od ? ' · Gecikmeli' : ''}</span></div>
        <div className="mr"><span className="ml">Atayan</span><span className="mv">{task.by}</span></div>
        {showAssignee && <div className="mr"><span className="ml">Atanan</span><span className="mv">{task.emp}</span></div>}
      </div>
      <div className="tc-foot">
        <div className="tc-sr">
          <span className={`spl ${sCls}`}>{sLbl(task.st)}</span>
          <span className="pct">{task.prog}%</span>
        </div>
        <div className="ptr">
          <div className="pfil" style={{ '--pw': `${task.prog}%`, width: `${task.prog}%`, background: barColor }} />
        </div>
      </div>
    </div>
  );
}
