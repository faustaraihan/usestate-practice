import React from 'react';
import { useState } from 'react/cjs/react.production.min';

/**
 * @todo
 * Lengkapi komponen "Todo" sesuai dengan kriteri berikut:
 *  1. Dapat menambahkan to-do.
 *  2. Dapat menampilkan daftar to-do.
 *  3. Dapat menghapus daftar to-do.
 */

function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodoHandler = () => {
    setTodos((prevTodo) => {
      return [...prevTodo, { id: +new Date(), name: input }];
    });

    setInput('');
  };

  const removeTodoHandler = (id) => {
    setTodos((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== id);
    });
  };

  const inputChangeHandler = (event) => {
    setInput(event.target.value);
  };

  return (
    <div>
      <div>
        <input value={input} onChange={inputChangeHandler} />
        <button onClick={addTodoHandler}>Add to-do</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.name}
            <button onClick={() => removeTodoHandler(todo.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
