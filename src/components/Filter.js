import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/todos/todoSlice";

const Filter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.todo.filter);

  return (
    <div className="filter-buttons">
      {["all", "completed", "pending"].map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={currentFilter === f ? "active" : ""}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default Filter;
