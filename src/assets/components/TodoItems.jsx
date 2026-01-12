import TodoItem from "./TodoItem";
const todoItems = ({ todoItems, onDeleteClick, onCompleteClick }) => {
  const activeTodos = todoItems.filter((item) => !item.isCompleted);
  const completedTodos = todoItems.filter((item) => item.isCompleted);

  return (
    <div>
      {/* Active Tasks */}
      <div className="space-y-2">
        {activeTodos.length > 0
          ? activeTodos.map((item) => (
              <TodoItem
                key={item.id}
                id={item.id}
                todoName={item.name}
                todoDate={item.dueDate}
                isCompleted={item.isCompleted}
                onDeleteClick={onDeleteClick}
                onCompleteClick={onCompleteClick}
              />
            ))
          : null}
      </div>

      {/* Completed Tasks */}
      {completedTodos.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-gray-600 mb-4 pb-2 border-b-2 border-gray-200">
            ✓ Completed ({completedTodos.length})
          </h2>
          <div className="space-y-2">
            {completedTodos.map((item) => (
              <TodoItem
                key={item.id}
                id={item.id}
                todoName={item.name}
                todoDate={item.dueDate}
                isCompleted={item.isCompleted}
                onDeleteClick={onDeleteClick}
                onCompleteClick={onCompleteClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default todoItems;
