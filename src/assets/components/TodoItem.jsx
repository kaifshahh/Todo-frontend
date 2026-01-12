import { MdDeleteOutline } from "react-icons/md";
import { MdCheckCircle, MdRadioButtonUnchecked } from "react-icons/md";

function TodoItem({
  id,
  todoName,
  todoDate,
  isCompleted,
  onDeleteClick,
  onCompleteClick,
}) {
  const formatDate = (date) => {
    if (!date) return "No date";
    const options = { month: "short", day: "numeric", year: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  return (
    <div
      className={`rounded-lg shadow-md p-5 flex items-center justify-between group transition-all ${
        isCompleted
          ? "bg-gray-50 border-l-4 border-green-500"
          : "bg-white border-l-4 border-blue-500 hover:shadow-lg"
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
        <button
          type="button"
          onClick={() => onCompleteClick(id)}
          className="shrink-0 text-blue-500 hover:text-green-500 transition-colors"
        >
          {isCompleted ? (
            <MdCheckCircle size={28} className="text-green-500" />
          ) : (
            <MdRadioButtonUnchecked size={28} />
          )}
        </button>
        <div className="flex-1">
          <p
            className={`font-medium text-lg ${
              isCompleted ? "text-gray-400 line-through" : "text-gray-800"
            }`}
          >
            {todoName}
          </p>
          <p
            className={`text-sm mt-1 ${
              isCompleted ? "text-gray-300" : "text-gray-400"
            }`}
          >
            {formatDate(todoDate)}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onDeleteClick(id)}
        className="ml-4 p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 transition-colors opacity-0 group-hover:opacity-100"
      >
        <MdDeleteOutline size={22} />
      </button>
    </div>
  );
}
export default TodoItem;
