import { useState } from "react";
import { deepCopy } from "../../utils/copy.js";
import { addTodo } from "../../utils/todoUtils.js";
import "./TodoForm.css";

function TodoForm({ setTodoList }) {
  const initialFormData = { todoText: "" };
  const [formData, setFormData] = useState(deepCopy(initialFormData));

  function handleFormSubmit(event) {
    event.preventDefault();

    if (formData.todoText) {
      addTodo(formData.todoText, setTodoList);

      setFormData(deepCopy(initialFormData));
    }
  }

  function setFormDataOnChange(e, dataType) {
    const value = e.target.value;

    setFormData({ ...formData, [dataType]: value });
  }

  return (
    <form className="todoForm" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Enter new todo"
        value={formData.todoText}
        onChange={(e) => setFormDataOnChange(e, "todoText")}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default TodoForm;
