import type { ITodo } from "../../interfaces/ITodo"
import "./TodoItem.css"

function TodoItem({title,deadline,completed}:ITodo){
    return(
        <div className={`todo-item ${completed ? "completed" : ""}`}>
            <div className="todo-content">
                <p className="todo-title">{title}</p>
                <span className="todo-time">{deadline}</span>
            </div>

            <button className="todo-checkbox" >
                {completed && "✓"}
            </button>
        </div>
    )
}

export default TodoItem