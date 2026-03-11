import React from "react";

function TodoItem({todo}){

 return(

  <div className="todo-card">

   <span style={{
    textDecoration:todo.completed ? "line-through":"none"
   }}>
    {todo.todo}
   </span>

   <span className={`badge ${todo.completed ? "completed":"pending"}`}>
    {todo.completed ? "Completed":"Pending"}
   </span>

  </div>

 )

}

export default TodoItem