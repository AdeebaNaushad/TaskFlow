import React from 'react';
//   {
//     id: 1,
//     title: "Design login page",
//     description: "Create wireframes and final UI for the sign-in and sign-up screens.",
//     status: "done",
//     priority: "high",
//     assignee: { name: "Ravi Sharma" },
//     tags: ["ui", "auth"],
//     dueDate: "2026-11-05",
//   },
const TaskCard = ({id,title,description, status,priority,assignee,tags,dueDate}) => {
  return (
    <>

    <div className='card'>
       <div className='flex space-between align-center'> <span className='status-badge badge'> {status}</span> <span className='priority-badge badge'>{priority}</span></div>
        <h3 className='task-title'>{title}</h3>
        <p className='description'>{description}</p>
        
        

    </div>
    </>
  )
}

export default TaskCard;