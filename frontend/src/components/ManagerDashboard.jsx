import React from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function ManagerDashboard() {
  return (
    <div>
      <h2>Manager Dashboard</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}
