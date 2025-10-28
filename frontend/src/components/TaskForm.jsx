import React, { useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../contexts/AuthContext';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [assignedToModel, setAssignedToModel] = useState('');
  const [managers, setManagers] = useState([]);
  const [regulars, setRegulars] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(()=> {
    async function fetchLists() {
      try {
        const resManagers = await api.get('/users?role=manager');
        setManagers(resManagers.data);
        const resRegulars = await api.get('/users?role=regular');
        setRegulars(resRegulars.data);
      } catch (err) {
        // ignore
      }
    }
    fetchLists();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { title, description };
    if (assignedTo) {
      payload.assignedTo = assignedTo;
      payload.assignedToModel = assignedToModel;
    }
    await api.post('/tasks', payload);
    setTitle(''); setDescription(''); setAssignedTo('');
    alert('Task created');
  };

  return (
    <form onSubmit={submit}>
      <h4>Create Task</h4>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <div>
        <label>Assign to:</label>
        <select onChange={(e) => {
          const val = e.target.value;
          if(!val){ setAssignedTo(''); setAssignedToModel(''); return; }
          const [model, id] = val.split(':');
          setAssignedTo(id); setAssignedToModel(model);
        }}>
          <option value="">-- none --</option>
          <optgroup label="Managers">
            {managers.map(m => <option key={m._id} value={`managers:${m._id}`}>{m.name} (manager)</option>)}
          </optgroup>
          <optgroup label="Regular Users">
            {regulars.map(u => <option key={u._id} value={`regularusers:${u._id}`}>{u.name} (user)</option>)}
          </optgroup>
        </select>
      </div>
      <button type="submit">Create</button>
    </form>
  );
}
