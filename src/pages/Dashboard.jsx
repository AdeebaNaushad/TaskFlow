import { useState } from "react";
import TaskCard from "../Components/TaskCard/TaskCard";
import Header from "../Components/Header/Header";
import AddTask from "../Components/AddTask/AddTask";
import { tasks as initialTasks } from "../data/tasks";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const statusChange = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const addTask = (formData) => {
    const newTask = {
      id: Date.now(),
      description: "",
      status: "todo",
      priority: "medium",
      assignee: null,
      tags: [],
      ...formData,
      dueDate: formData.dueDate || new Date().toISOString().slice(0, 10),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  return (
    <>
      <Header />
      <AddTask onAdd={addTask} />
      <div className="card-container">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            {...task}
            onDelete={deleteTask}
            onStatusChange={statusChange}
          />
        ))}
      </div>
    </>
  );
};

export default Dashboard;