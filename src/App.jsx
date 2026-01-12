import AppName from "./assets/components/AppName";
import AddToDo from "./assets/components/AddToDo";
import "./assets/App.css";
import TodoItems from "./assets/components/TodoItems";
import { useState } from "react";
import Welcome from "./assets/components/Welcome";
import {
  addItemToServer,
  deleteItemFromServer,
  fetchItemsFromServer,
  markItemCompletedOnServer,
} from "./services/itemsServices";
import { useEffect } from "react";
function App() {
  const [todoItems, setTodoItems] = useState([]);
  useEffect(() => {
    fetchItemsFromServer().then((items) => setTodoItems(items));
  }, []);

  const handleNewItem = async (itemName, itemDueDate) => {
    const item = await addItemToServer(itemName, itemDueDate);
    const newTodoItems = [...todoItems, item];
    setTodoItems(newTodoItems);
  };
  const handleDeleteItem = async (id) => {
    const deletedId = await deleteItemFromServer(id);
    const newTodoItems = todoItems.filter((item) => item.id !== deletedId);
    setTodoItems(newTodoItems);
  };
  const handleCompleteItem = async (id) => {
    const completedItem = await markItemCompletedOnServer(id);
    const newTodoItems = todoItems.map((item) =>
      item.id === id ? completedItem : item
    );
    setTodoItems(newTodoItems);
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <AppName />
        <AddToDo onNewItem={handleNewItem} />
        <Welcome todoItems={todoItems} />
        <TodoItems
          todoItems={todoItems}
          onDeleteClick={handleDeleteItem}
          onCompleteClick={handleCompleteItem}
        />
      </div>
    </div>
  );
}
export default App;
