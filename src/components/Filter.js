import React from "react";

function Filter({ setFilter, filter }) {

  return (
    <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>

      <button
        onClick={() => setFilter("all")}
        style={{
          padding: "8px 15px",
          background: filter === "all" ? "#4facfe" : "#ccc",
          border: "none",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer"
        }}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        style={{
          padding: "8px 15px",
          background: filter === "completed" ? "#28c76f" : "#ccc",
          border: "none",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer"
        }}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        style={{
          padding: "8px 15px",
          background: filter === "pending" ? "#ff9f43" : "#ccc",
          border: "none",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer"
        }}
      >
        Pending
      </button>

    </div>
  );
}

export default Filter;