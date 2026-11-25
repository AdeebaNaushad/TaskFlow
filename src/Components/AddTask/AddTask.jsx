import { useState } from "react";


const AddTask = ({onAdd}) =>{
    const [form,setForm] = useState({
        title: "",
        priority: "medium",
        dueDate:"",
    });

    const [error,setError] = useState("");

    const handleChange = (e) =>{
        const {name,value} = e.target;
        setForm((prev) => ({...prev,[name]:value}))
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if (!form.title.trim()) {
            setError("title is required")
            return;
        };
        if(form.title.trim().length<3){
            setError("title must be at least 3 chanracters ")
            return;
        }
        setError("")
        onAdd({...form, title:form.title.trim()});
        setForm({
        title: "",
        priority: "medium",
        dueDate:"",})


    }

return (
  <form className="add-task-form" onSubmit={handleSubmit}>
    <div className="form-row">
      <input
        type="text"
        name="title"
        placeholder="What needs to be done?"
        value={form.title}
        onChange={handleChange}
      />

      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
      />

      <button type="submit">Add task</button>
    </div>

    {error && <p className="form-error">{error}</p>}
  </form>
);
}
export default AddTask;