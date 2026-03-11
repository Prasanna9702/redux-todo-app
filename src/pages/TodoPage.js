import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";
import Filter from "../components/Filter";

function TodoPage() {

  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data.todos);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="todo-container">

      <div className="todo-header">
        <h1>My Todo List</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <AddTodo fetchTodos={fetchTodos} />

      <Filter setFilter={setFilter} filter={filter} />

      <TodoList todos={todos} filter={filter} />

    </div>
  );
}

export default TodoPage;