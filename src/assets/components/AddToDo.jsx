import { useRef } from "react";
import { FcTodoList } from "react-icons/fc";

function AddToDo({ onNewItem }) {
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
    if (todoName === "" || todoName === "") {
      alert("Please enter a task name.");
      return;
    }

    onNewItem(todoName, dueDate);
  };
  return (
    <div className="mb-8">
      <form
        onSubmit={handleAddButtonClicked}
        className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <input
              type="text"
              ref={todoNameElement}
              placeholder="What needs to be done?"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors text-gray-700"
            />
          </div>
          <div>
            <input
              type="date"
              ref={dueDateElement}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors text-gray-700"
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-4 w-full bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <FcTodoList size={20} />
          Add Task
        </button>
      </form>
    </div>
  );
}
export default AddToDo;
