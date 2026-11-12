import { useState } from "react";

const Priority_Tag = {high: "High", low: "Low", medium: "Medium"}
const AddTask = ({addTask}) =>{
const [formData,setFormData] = useState({title:"",description:"", priority:"medium"})
return(
<div className="flex flex-column  justify-center card">
    <h4>Add Task</h4>
<form action="Submit">
        <div>
        <label htmlFor="priority">Priority:</label>
        {/* <select name="" value={priority} id="priority" onchange={(e)=> e.target.value}>
       {Object.entries(Priority_Tag).map(([value,label])=> 
       <option key={value} value={value}>{label}</option>
       
    )}
        </select> */}
    </div>
    
    <div>
        <label htmlFor="title">Title:</label>
        <input 
        type="text"        
        id="title" 
        value={formData.title} 
        className="title" 
        onChange={(e) =>
           setFormData({
            ...formData,
            title:e.target.value
           })
         }
       />
    </div>
    <div>
        <label htmlFor="description">Description:</label>
        <textarea type="text" className="description" />

    </div>
    <button onClick={addTask}>+ Add Task</button>
</form>
</div>
)
}
export default AddTask;