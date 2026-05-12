import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask } from './taskSlice';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === '') return;
    
    dispatch(addTask(input));
    setInput('');
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>୨ tasks ୧</h1>
        <div className="input-group">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Write a little task..." 
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index}>• {task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;