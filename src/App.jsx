import React from 'react';
import TaskCard from './Components/TaskCard/TaskCard';
import { tasks } from './data/tasks';
import Header from './Components/Header/Header';
import './App.css'

const App = () => {

  return (
    <>
    <Header/>
    <div className="card-container">
       {tasks.map((task)=>(
      <TaskCard key={task.id} {...task}/>
     ))}
    </div>
    
    
    </>
   
  )
}

export default App