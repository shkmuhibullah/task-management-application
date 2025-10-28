import React from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function UserDashboard() {
  return (
    <div>
      <h2>Your Tasks</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}
