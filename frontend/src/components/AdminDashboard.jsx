import React from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import UserManagement from './UserManagement';

export default function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <UserManagement />
        </div>
        <div style={{flex:2}}>
          <TaskForm />
          <TaskList />
        </div>
      </div>
    </div>
  );
}
