import React from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo } from "../features/todos/todoSlice";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <li className={todo.completed ? "completed" : ""}>
      <span>
        {todo.title} - {todo.completed ? "Completed" : "Pending"}
      </span>

      <div className="todo-buttons">
        <button
          className="complete-btn"
          onClick={() => dispatch(toggleTodo(todo.id))}
        >
          Toggle
        </button>

        <button
          className="delete-btn"
          onClick={() => dispatch(deleteTodo(todo.id))}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
