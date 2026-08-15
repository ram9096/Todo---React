
import { useEffect, useState } from "react"
import TodoItem from "../TodoItems/TodoItem"
import "./TodoCard.css"
import AddTaskModal from "../TaskModal/AddTaskModal"
import type { ITodo } from "../../interfaces/ITodo"

function TodoCard(){

    const [modalOpen,setModalOpen] = useState(false)
    const [todo,setTodo] = useState<ITodo[]>([])

    const [editingTodo,setEditingTodo] = useState<ITodo|null>(null)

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

    const toggleTodo = (id:string)=>{
        
        setTodo((prev)=>{
            const updatedTodo = prev.map((todo)=>todo.id==id?{...todo,completed:!todo.completed}:todo)
            localStorage.setItem("Todos",JSON.stringify(updatedTodo))
            return updatedTodo 
        })

    }

    const toggleEditTask = (id:string)=>{
        const task = todo.find((item)=>item.id == id)
        if(task){
            setEditingTodo(task)
            setModalOpen(true)
        }
    }
    function editTask(id:string,title:string,deadline:string){
        setTodo((prev)=>{
            const updatedTodo = prev.map((todo)=>todo.id==id?{...todo,title,deadline}:todo)
            localStorage.setItem("Todos",JSON.stringify(updatedTodo))
            return updatedTodo 
        })
        setModalOpen(false)
    }

    function deleteTodo(id:string){
        setTodo((prev)=>{
            const updatedTodo = prev.filter((todo)=>todo.id!=id)
            localStorage.setItem("Todos",JSON.stringify(updatedTodo))
            return updatedTodo
        })
    }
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
                    <TodoItem key={todos.id} id={todos.id} title={todos.title} deadline={todos.deadline} completed={todos.completed} onToggle={toggleTodo}  editToggle={toggleEditTask} deleteTodo={deleteTodo}/>
                ))}
                
            </div>

            <button className="add-task-button" onClick={()=>{
                setEditingTodo(null)
                setModalOpen(true)
            }}>
                <span>+</span>
                Add Task
            </button>

            <AddTaskModal editingTodo={editingTodo} isOpen={modalOpen} onClose={()=>setModalOpen(false)} onTaskAdd={addTask} onEdit={editTask}/>
        </div>
    )
}

export default TodoCard