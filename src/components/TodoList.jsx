// TodoList.jsx
import React, { useState } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';

function TodoList() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    const newTodo = { id: Date.now(), task };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      <AddTodoForm onAddTodo={addTodo} />
      {todos.map(todo => (
        <TodoItem key={todo.id} task={todo.task} onDelete={() => deleteTodo(todo.id)} />
      ))}
    </div>
  );
}

export default TodoList;
