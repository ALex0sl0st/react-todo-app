import "./Todo.css";
import { RiTodoFill } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { RiDeleteBin2Line } from "react-icons/ri";
import {
  findTodoById,
  toggleFinishTodo,
  deleteTodo,
} from "../../../utils/todoUtils";

function Todo({ text, id, setTodoList, todoList }) {
  const finishedThisTodo = findTodoById(id, todoList).finished;

  return (
    <div className={`todoBlock ${finishedThisTodo ? "finishedTodo" : ""}`}>
      <div className="todoLeftPart ">
        <RiTodoFill className="todoIcon" />
        <p>{text}</p>
      </div>

      <div className="todoRightPart">
        <RiDeleteBin2Line
          className="todoControlIcon deleteTodoIcon"
          onClick={() => deleteTodo(id, setTodoList)}
        />
        <FaCheck
          className="todoControlIcon finishTodoIcon"
          onClick={() => toggleFinishTodo(id, setTodoList)}
        />
      </div>
    </div>
  );
}

export default Todo;
