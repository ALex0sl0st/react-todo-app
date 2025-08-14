import { getRandomId } from "./getRandomId.js";

function findTodoById(id, todoList) {
  return todoList.find((todo) => todo.id === id);
}

function addTodo(text, setTodoList) {
  setTodoList((prev) => [
    ...prev,
    { text, finished: false, id: getRandomId() },
  ]);
}

function deleteTodo(id, setTodoList) {
  setTodoList((prev) => prev.filter((todo) => todo.id !== id));
}

function toggleFinishTodo(id, setTodoList) {
  setTodoList((prev) =>
    prev.map((todo) =>
      todo.id === id ? { ...todo, finished: !todo.finished } : todo
    )
  );
}

function resetAllTodos(setTodoList) {
  setTodoList([]);
}

function deleteFinishedTodos(setTodoList) {
  setTodoList((prev) => prev.filter((todo) => !todo.finished));
}

export {
  findTodoById,
  deleteTodo,
  toggleFinishTodo,
  resetAllTodos,
  deleteFinishedTodos,
  addTodo,
};
