const STATUS_LABEL = {todo: "To Do", doing:"In Progress", done:"Done"}

const TaskCard = ({id,title,description, status,priority,assignee,tags,dueDate,onDelete,onStatusChange}) => {
  const Formatted_date = new Date(dueDate).toLocaleDateString('en-IN', {day:"numeric", month:"short", year: "numeric"})
  const isOverdue = new Date(dueDate) < new Date() && status !== "done";
  return (

    <div className={`card card-${priority}`} >
       <div className='flex space-between align-center'> <span className={`badge status-${status}`}>{STATUS_LABEL[status]}</span> <span className={`badge priority priority-${priority}`}>{priority}</span></div>
        <h3 className='task-title'>{title}</h3>
        <p className='description'>{description}</p>
        <div className="tags-container flex flex-wrap align-center">
        {tags.map((tag)=>  <span className='tag' key={tag}>{tag}</span> )}
        </div>
         <hr />
         <div className="flex space-between align-center">
          <span className="assignee-name">{assignee?.name ?? "Unassigned"}</span>
          <span className={`due-date ${isOverdue? "overdue":""}`}>{Formatted_date}</span>
          </div>
       <div className="card-actions">
      <select className="status-select" value={status} onChange={(e) => onStatusChange(id, e.target.value)}>
        {Object.entries(STATUS_LABEL).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <button className="btn-delete" onClick={() => onDelete(id)}>Delete</button>
    </div>
    
      

    </div>
  )
}

export default TaskCard;