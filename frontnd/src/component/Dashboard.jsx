import React, { useState } from 'react';

import SearchBar from './searchBar';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addTask = (text) => {
    setTasks([...tasks, { text, done: false }]);
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const filteredTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1> Creative Todo Dashboard </h1>
    
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TaskForm onAdd={addTask} />
      <TaskList tasks={filteredTasks} onToggle={toggleTask} />
    </div>
  );
}