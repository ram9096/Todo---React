import { useEffect, useState } from "react";
import type { ITaskModal } from "../../interfaces/IModal";
import "./addTaskModal.css";

function AddTaskModal({ editingTodo,isOpen, onClose,onTaskAdd,onEdit }: ITaskModal) {
  if (!isOpen) return null;

  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  
  const handleSubmit = ()=>{
    if (!title.trim() || !deadline) {
      return;
    }

    if(editingTodo){
      onEdit(editingTodo.id,title,deadline)
    }else{
      onTaskAdd(title,deadline)
    }
    setTitle("")
    setDeadline("")
  }

  useEffect(()=>{
    if(editingTodo){
      setTitle(editingTodo.title)
      setDeadline(editingTodo.deadline)
    }else{
      setTitle("")
      setDeadline("")
    }
  },[editingTodo])

  return (
    <div className="modal-overlay">
      <div className="add-task-modal">
        <div className="modal-header">
          <h2>Add Task</h2>

          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="task-title">Task</label>
          <input id="task-title" type="text" placeholder="Enter task name" onChange={(event)=>setTitle(event.target.value)} value={title} />
        </div>

        <div className="form-group">
          <label htmlFor="task-time">Deadline</label>
          <input id="task-time" type="datetime-local" onChange={(event)=>setDeadline(event.target.value)} value={deadline}/>
        </div>

        <div className="modal-actions">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>

          <button className="save-button" onClick={handleSubmit}>{editingTodo? "Edit Task":"Add Task"}</button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModal;
