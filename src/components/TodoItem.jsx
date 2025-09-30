// TodoItem.jsx
import React, { useState } from 'react';

function TodoItem({ task, onDelete }) {
  const [completed, setCompleted] = useState(false);

  return (
    <div
      className="todo-item"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        margin: '5px 0'
      }}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={() => setCompleted(!completed)}
        style={{ marginTop: '4px' }}
      />
      <span
        style={{
          flex: 1,
          marginLeft: '10px',
          textDecoration: completed ? 'line-through' : 'none',
          color: completed ? 'gray' : 'black',
          whiteSpace: 'normal',
          overflowWrap: 'anywhere',
          wordBreak: 'break-word'
        }}
      >
        {task}
      </span>
      <button
        onClick={onDelete}
        style={{
          marginLeft: '10px',
          padding: '5px 10px',
          border: 'none',
          backgroundColor: '#f44336',
          color: 'white',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Видалити
      </button>
    </div>
  );
}

export default TodoItem;
