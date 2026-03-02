import React from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import Filter from "./components/Filter";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Redux Todo App</h1>
      <AddTodo />
      <Filter />
      <TodoList />
    </div>
  );
}

export default App;