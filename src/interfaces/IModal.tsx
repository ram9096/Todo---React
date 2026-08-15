import type { ITodo } from "./ITodo";

export interface ITaskModal{
    isOpen: boolean;
    onClose: ()=>void;
    onTaskAdd:(title:string,deadline:string)=>void;
    editingTodo:ITodo|null;
    onEdit:(id:string,title:string,deadline:string)=>void;
}