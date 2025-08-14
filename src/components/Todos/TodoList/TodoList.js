import "./TodoList.css";
import Todo from "../Todo/Todo.js";

function TodoList({ setTodoList, todoList }) {
  const amountFinishedTodos = todoList.filter((todo) => todo.finished).length;

  return (
    <>
      <div className="todoList">
        {todoList.length < 1 && <h2>Todo list is empty</h2>}
        {todoList
          .map((todo) => (
            <Todo
              text={todo.text}
              setTodoList={setTodoList}
              todoList={todoList}
              id={todo.id}
              key={todo.id}
            />
          ))
          .reverse()}
      </div>
      {amountFinishedTodos ? (
        <h2>
          You have completed {amountFinishedTodos} todo
          {amountFinishedTodos > 1 ? "s" : ""}
        </h2>
      ) : (
        ""
      )}
    </>
  );
}

export default TodoList;
