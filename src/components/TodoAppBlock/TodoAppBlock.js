import TodoForm from "../TodoForm/TodoForm.js";
import TodoList from "../Todos/TodoList/TodoList.js";
import TodoController from "../TodoController/TodoController.js";

import "./TodoAppBlock.css";

import { useState } from "react";

function TodoAppBlock() {
  const [todoList, setTodoList] = useState([]);

  return (
    <>
      <h1>Todo App</h1>
      <TodoForm setTodoList={setTodoList} />
      <TodoController setTodoList={setTodoList} />
      <TodoList todoList={todoList} setTodoList={setTodoList} />
    </>
  );
}

export default TodoAppBlock;
