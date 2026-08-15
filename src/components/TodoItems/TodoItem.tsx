import type { ITodoProps } from "../../interfaces/ITodoProps"
import "./TodoItem.css"

function TodoItem({id,title,deadline,completed,onToggle,editToggle,deleteTodo}:ITodoProps){

    return(
        <div className={`todo-item ${completed ? "completed" : ""}`}>
            <div className="todo-content">
                <p className="todo-title">{title}</p>
                <span className="todo-time">{deadline}</span>
            </div>
            <div className="todo-actions">
                <button className="edit-btn" onClick={()=>editToggle(id)}>
                    Edit
                </button>
                <button className="edit-btn" onClick={()=>deleteTodo(id)}>Delete</button>

                <button className="todo-checkbox" onClick={() => onToggle(id)}>
                    {completed && "✓"}
                </button>
            </div>
        </div>
    )
}

export default TodoItem