export interface ITaskModal{
    isOpen: boolean;
    onClose: ()=>void;
    onTaskAdd:(title:string,deadline:string)=>void;
}