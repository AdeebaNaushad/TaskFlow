import {useState }from 'react';
import TaskCard from './Components/TaskCard/TaskCard';
import { tasks as initialTasks } from './data/tasks';
import Header from './Components/Header/Header';
import './App.css'
import AddTask from './Components/AddTask/AddTask';

const App = () => {

const [tasks,setTasks] = useState(initialTasks);

const deleteTask = (id) =>{
  setTasks((prev)=>  prev.filter((task)=> task.id !== id))
}
const statusChange = (id,newStatus) =>{
  setTasks((prev) =>
  prev.map((task)=>
  task.id === id 
  ? {...task,status : newStatus}
  : task
  )
  )
}
const addTask = (newTask) =>{
  setTasks((prev)=>[...prev,newTask])
}

  return (
    <>
    <Header/>
    <AddTask addTask={addTask}/>
    <div className="card-container">
       {tasks.map((task)=>(
      <TaskCard key={task.id} {...task} onDelete = {deleteTask} onStatusChange={statusChange}  />
     ))}
    </div>
    
    
    </>
   
  )
}

export default App