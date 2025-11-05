import React from 'react';
import TaskForm from './components/TaskForm.jsx';
import './App.css';
import TaskColumn from './components/TaskColumn.jsx';
import todoIcon from './assets/direct-hit.png';
import doingIcon from './assets/glowing-star.png';
import doneIcon from './assets/fire.png';

const App = () => {
  return (
    <div className="app">
      <TaskForm/>
      <main className="app_main">
        <TaskColumn title="To do" icon={todoIcon} status="todo" />
        <TaskColumn title="In Progress" icon={doingIcon} status="doing" />
        <TaskColumn title="Completed" icon={doneIcon} status="done" />
      </main>
    </div>
  );
};

export default App;