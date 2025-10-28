import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { format } from 'date-fns';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [dueFrom, setDueFrom] = useState('');
  const [dueTo, setDueTo] = useState('');

  const fetchTasks = async () => {
    const params = {};
    if (status) params.status = status;
    if (q) params.q = q;
    if (dueFrom) params.dueFrom = dueFrom;
    if (dueTo) params.dueTo = dueTo;
    const res = await api.get('/tasks', { params });
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div>
      <h3>Tasks</h3>

      <div style={{display:'flex', gap:8}}>
        <input placeholder="Search title..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <input type="date" value={dueFrom} onChange={e=>setDueFrom(e.target.value)} />
        <input type="date" value={dueTo} onChange={e=>setDueTo(e.target.value)} />
        <button onClick={fetchTasks}>Filter</button>
      </div>

      <ul>
        {tasks.map(t => (
          <li key={t._id} style={{border:'1px solid #ddd', margin:8, padding:8}}>
            <strong>{t.title}</strong> — {t.description}<br/>
            Status: {t.status} | Due: {t.dueDate ? format(new Date(t.dueDate), 'yyyy-MM-dd') : '—'}<br/>
            Created by: {t.creatorType} | {t.creatorId}
          </li>
        ))}
      </ul>
    </div>
  );
}
