import { useState } from "react";
import type { ITaskModal } from "../../interfaces/IModal";
import "./addTaskModal.css";

function AddTaskModal({ isOpen, onClose,onTaskAdd }: ITaskModal) {
  if (!isOpen) return null;

  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = ()=>{
    if (!title.trim() || !deadline) {
      return;
    }
    
    onTaskAdd(title,deadline)
    setTitle("")
    setDeadline("")
  }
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
          <input id="task-title" type="text" placeholder="Enter task name" onChange={(event)=>setTitle(event.target.value)} />
        </div>

        <div className="form-group">
          <label htmlFor="task-time">Deadline</label>
          <input id="task-time" type="datetime-local" onChange={(event)=>setDeadline(event.target.value)}/>
        </div>

        <div className="modal-actions">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>

          <button className="save-button" onClick={handleSubmit}>Add Task</button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModal;
