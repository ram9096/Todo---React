import type { ITodo } from "./ITodo";


export interface ITodoProps extends ITodo{
    onToggle:(id:string)=>void;
    editToggle:(id:string)=>void;
    deleteTodo:(id:string)=>void;
}