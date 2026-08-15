
import { useEffect, useState } from "react"
import TodoItem from "../TodoItems/TodoItem"
import "./TodoCard.css"
import AddTaskModal from "../TaskModal/AddTaskModal"
import type { ITodo } from "../../interfaces/ITodo"

function TodoCard(){

    const [modalOpen,setModalOpen] = useState(false)
    const [todo,setTodo] = useState<ITodo[]>([])

    function addTask(title:string,deadline:string){
        const newTodo: ITodo = {
            id:crypto.randomUUID(),
            title,
            deadline,
            completed:false
        }
        
        setTodo((prev)=>{
            const updatedTodo = [...prev,newTodo]

            localStorage.setItem("Todos",JSON.stringify(updatedTodo))
            return updatedTodo
        })

        setModalOpen(false)
    }

    useEffect(()=>{
        const savedTodo = localStorage.getItem("Todos");
        if(savedTodo){
            setTodo(JSON.parse(savedTodo))
        }
    },[])
    
    return(
        <div className="todo-card">
            <div className="todo-card-header">
                <div className="title-row">
                <h1>My Everyday</h1>
                </div>

                <div className="info-row">
                    
                <span className="date"> Wed Apr 22, 2026</span>
                <span className="filter">☷ All Tasks</span>
                </div>
            </div>

            <div className="todo-list">
                {todo.map((todos)=>(
                    <TodoItem id={todos.id} title={todos.title} deadline={todos.deadline} completed={todos.completed} />
                ))}
                
            </div>

            <button className="add-task-button" onClick={()=>setModalOpen(true)}>
                <span>+</span>
                Add Task
            </button>

            <AddTaskModal isOpen={modalOpen} onClose={()=>setModalOpen(false)} onTaskAdd={addTask}/>
        </div>
    )
}

export default TodoCard