import React, { useState, useEffect } from 'react';
import api from '../api/api';

export default function UserManagement() {
  const [role, setRole] = useState('manager');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [managerId, setManagerId] = useState('');
  const [managers, setManagers] = useState([]);
  const [regulars, setRegulars] = useState([]);

  useEffect(()=> {
    async function fetchData() {
      const resManagers = await api.get('/users?role=manager');
      setManagers(resManagers.data);
      const resRegulars = await api.get('/users?role=regular');
      setRegulars(resRegulars.data);
    }
    fetchData();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { name, email, password, role, managerId: role === 'regular' ? managerId : undefined };
    await api.post('/users', payload);
    alert('created');
  };

  return (
    <div>
      <h3>User Management</h3>
      <form onSubmit={submit}>
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="manager">Manager</option>
          <option value="regular">Regular User</option>
        </select>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        {role === 'regular' && (
          <select value={managerId} onChange={e=>setManagerId(e.target.value)}>
            <option value="">--assign manager (optional)--</option>
            {managers.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>
        )}
        <button type="submit">Create</button>
      </form>

      <h4>Regular Users</h4>
      <ul>
        {regulars.map(u => <li key={u._id}>{u.name} ({u.email})</li>)}
      </ul>
    </div>
  );
}
