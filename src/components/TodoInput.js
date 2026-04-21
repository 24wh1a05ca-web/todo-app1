import React from "react";

function TodoInput({ task, setTask, addTodo }) {
  return (
    <div>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoInput;