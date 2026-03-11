import React,{useState} from "react";
import api from "../api/axios";

function AddTodo({fetchTodos}){

 const [title,setTitle] = useState("");

 const addTask = async (e)=>{
  e.preventDefault();

  await api.post("/todos/add",{
   todo:title,
   completed:false,
   userId:1
  });

  setTitle("");

  fetchTodos();
 }

 return(

  <form className="add-task" onSubmit={addTask}>

   <input
    placeholder="Enter new task"
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
   />

   <button>Add</button>

  </form>

 )

}

export default AddTodo