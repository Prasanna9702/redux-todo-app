import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, filter }) {

  const filteredTodos = todos.filter((todo) => {

    if (filter === "completed") {
      return todo.completed === true;
    }

    if (filter === "pending") {
      return todo.completed === false;
    }

    return true;
  });

  return (
    <div>

      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}

    </div>
  );
}

export default TodoList;