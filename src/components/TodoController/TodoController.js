import "./TodoController.css";
import { TfiReload } from "react-icons/tfi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { resetAllTodos, deleteFinishedTodos } from "../../utils/todoUtils";

function TodoController({ setTodoList }) {
  return (
    <div className="todoController">
      <TfiReload
        className="resetAllTodos"
        title="Reset Todos"
        onClick={() => resetAllTodos(setTodoList)}
      />
      <RiDeleteBin2Line
        className="deleteFinishedTodos"
        title="Delete finished todos"
        onClick={() => deleteFinishedTodos(setTodoList)}
      />
    </div>
  );
}

export default TodoController;
