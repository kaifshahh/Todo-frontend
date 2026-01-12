export const addItemToServer = async (task, date) => {
  const response = await fetch(
    "https://todo-backend-inky-omega.vercel.app/api/items",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, date }),
    }
  );
  const item = await response.json();
  return serverItemtolocalItem(item);
};

export const fetchItemsFromServer = async () => {
  const response = await fetch(
    "https://todo-backend-inky-omega.vercel.app/api/items"
  );
  const items = await response.json();
  return items.map(serverItemtolocalItem);
};
export const deleteItemFromServer = async (id) => {
  await fetch(`https://todo-backend-inky-omega.vercel.app/api/items/${id}`, {
    method: "DELETE",
  });
  return id;
};

export const markItemCompletedOnServer = async (id) => {
  const response = await fetch(
    `https://todo-backend-inky-omega.vercel.app/api/items/${id}/completed`,
    {
      method: "PUT",
    }
  );
  const item = await response.json();
  return serverItemtolocalItem(item);
};

const serverItemtolocalItem = (serverItem) => {
  return {
    name: serverItem.task,
    dueDate: serverItem.date,
    isCompleted: serverItem.completed,
    createdAt: serverItem.createdAt,
    id: serverItem._id,
  };
};
