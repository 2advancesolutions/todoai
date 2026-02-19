import React from 'react';
import './TodoItem.css';

function TodoItem({ todo, onDelete }) {
  return (
    <li className="todo-item">
      <span className="todo-text">{todo.text}</span>
      <button 
        className="todo-delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
