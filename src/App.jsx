import React, { useState } from "react";
import "./App.css";

function App() {
  const [taskText, setTaskText] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setTaskText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const remainingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">React To-Do App</h1>
        <p className="subtitle">
          Add your tasks, mark them as complete, and stay organized.
        </p>

        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            placeholder="Enter a task..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            className="todo-input"
          />
          <button type="submit" className="add-btn">Add</button>
        </form>

        {todos.length === 0 ? (
          <p className="empty-state">No tasks yet. Start by adding one! ✨</p>
        ) : (
          <>
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} className="todo-item">
                  <label className="todo-left">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span
                      className={
                        todo.completed ? "todo-text completed" : "todo-text"
                      }
                    >
                      {todo.text}
                    </span>
                  </label>

                  <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            <div className="footer">
              <span>
                Total: <strong>{todos.length}</strong> | Remaining:{" "}
                <strong>{remainingCount}</strong>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;


