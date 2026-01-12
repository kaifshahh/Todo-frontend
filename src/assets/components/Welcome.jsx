const Welcome = ({ todoItems }) => {
  const activeTodos = todoItems.filter((item) => !item.isCompleted);
  return (
    activeTodos.length === 0 && (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">✨</div>
        <p className="text-2xl font-semibold text-gray-600 mb-2">
          No tasks yet!
        </p>
        <p className="text-gray-400">
          Enjoy your day and add a task when you need to!
        </p>
      </div>
    )
  );
};
export default Welcome;
