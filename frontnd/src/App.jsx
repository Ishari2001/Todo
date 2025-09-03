import React, { useState } from 'react';
import './css/style.css';
import Dashboard from './component/Dashboard';
import Login from './page/Login';
import { createBrowserRouter, createRoutesFromElements , Route , RouterProvider } from 'react-router-dom'

export default function App() {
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


 const router = createBrowserRouter(createRoutesFromElements(

    <>

    <Route path='/' element={<Login/>}></Route>
   <Route path="/dashboard" element={<Dashboard />} />
    
    
  

    </>
 ))

  return (

     
    <div className="container">
      <RouterProvider router={router} />
     
    </div>
  );
}