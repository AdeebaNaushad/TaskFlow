const STATUS_LABEL = {todo: "To Do", doing:"In Progress", done:"Done"}

const TaskCard = ({title,description, status,priority,assignee,tags,dueDate}) => {
  const Formatted_date = new Date(dueDate).toLocaleDateString('en-IN', {day:"numeric", month:"short", year: "numeric"})
  return (

    <div className='card' >
       <div className='flex space-between align-center'> <span className={`badge status-${status}`}>{STATUS_LABEL[status]}</span> <span className={`badge priority priority-${priority}`}>{priority}</span></div>
        <h3 className='task-title'>{title}</h3>
        <p className='description'>{description}</p>
        <div className="tags-container flex flex-wrap align-center">
        {tags.map((tag)=>  <span className='tag' key={tag}>{tag}</span> )}
        </div>
         <hr />
         <div className="flex space-between align-center">
          <span className="assignee-name">{assignee?.name ?? "Unassigned"}</span>
          <span className="due-date">{Formatted_date}</span>
          </div>
        
        

    </div>
  )
}

export default TaskCard;