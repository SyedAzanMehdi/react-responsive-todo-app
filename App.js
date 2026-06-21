import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setTodos((current) => [
      ...current,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setText('');
  };

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="todo-shell">
          <h1>Todo App</h1>
          <form className="todo-form" onSubmit={handleSubmit}>
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Add a new task"
              aria-label="Add a new task"
            />
            <button type="submit">Add</button>
          </form>

          <div className="todo-summary">
            {todos.length === 0
              ? 'No todos yet. Add one to get started.'
              : `${todos.filter((todo) => !todo.completed).length} task(s) remaining`}
          </div>

          <ul className="todo-list">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <button
                  type="button"
                  className="todo-toggle"
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed ? '✓' : '○'}
                </button>
                <span className="todo-text">{todo.text}</span>
                <button
                  type="button"
                  className="todo-delete"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;
