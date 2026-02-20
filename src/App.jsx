import { useState, useEffect } from 'react';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('beautiful-todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      { id: '1', text: 'Experience the beautiful UI', completed: false },
      { id: '2', text: 'Add your first task', completed: false },
      { id: '3', text: 'Create an awesome project', completed: true }
    ];
  });

  useEffect(() => {
    localStorage.setItem('beautiful-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (!text.trim()) return;
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Tasks</h1>
        <p className="app-subtitle">
          {todos.length === 0 
            ? "No tasks yet" 
            : `${completedCount} of ${todos.length} completed`}
        </p>
      </header>

      <TodoInput onAdd={addTodo} />
      
      <TodoList 
        todos={todos} 
        onToggle={toggleComplete} 
        onDelete={deleteTodo} 
      />
    </div>
  );
}

export default App;
