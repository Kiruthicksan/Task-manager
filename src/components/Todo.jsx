import { useEffect, useState } from "react";
import { FaTasks } from "react-icons/fa";

const Todo = () => {
  const [todoItems, setTodoItems] = useState(() => {
    try {
      const savedTask = localStorage.getItem("tasks");
      return savedTask ? JSON.parse(savedTask) : [];
    } catch (error) {
      console.error("Error parsing tasks from localStorage:", error);
      return [];
    }
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(todoItems));
  }, [todoItems]);

  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      task: input,
      isCompleted: false,
    };

    setTodoItems([...todoItems, newTask]);
    setInput("");
  };

  const handletoggle = (id) => {
    setTodoItems(
      todoItems.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const handleDelete = (id) => {
    setTodoItems(todoItems.filter((item) => item.id !== id));
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-gray-300 p-5 rounded-lg  w-[30rem] h-[30rem] text-center">
        <div className="flex justify-center items-center gap-3 mb-6">
          <span>
            <FaTasks size={20} />
          </span>
          <h1 className="text-2xl font-extrabold text-red-500">Task Manager</h1>
        </div>

        <div className="flex justify-center items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter Your Tasks"
            value={input}
            className="border px-4 py-2 rounded-lg border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="bg-red-500 px-4 py-2 rounded-xl focus:outline-none"
            onClick={addTask}
          >
            Add Task
          </button>
        </div>

        <ul>
          {todoItems.map((item) => (
            <li
              key={item.id}
              className={`flex items-center py-3  rounded-2xl px-4 mb-2 ${
                item.isCompleted ? "bg-green-500" : "bg-teal-400"
              }`}
            >
              <div className="flex-1 flex gap-2 items-center">
                <input
                  type="checkbox"
                  onClick={() => handletoggle(item.id)}
                  className="w-4 h-4 accent-green-500 border-2 border-green-500"
                />
                <span className={`font-bold text-lg`}>{item.task}</span>
              </div>

              <div className="flex-1 flex justify-end gap-3">
                <button
                  className="bg-orange-500 px-4 py-1 rounded-lg text-gray-800 hover:bg-red-600"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Todo;
