import { useState } from "react";

export const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <h1 className="text-3xl font-semibold text-gray-900 mb-6">
          Todo App
        </h1>

        {/* Chrome-style Input Bar */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full 
                        shadow-md border border-gray-200 
                        focus-within:ring-2 focus-within:ring-blue-500 
                        transition mb-6">

          {/* Icon */}
          <span className="text-gray-400">🔍</span>

          {/* Input */}
          <input
            type="text"
            placeholder="Enter task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-gray-800 
                       placeholder-gray-400"
          />

          {/* Add Button */}
          <button
            onClick={addTask}
            className="px-4 py-1.5 rounded-full text-sm font-medium
                       bg-gray-100 text-gray-700
                       hover:bg-gray-200 active:scale-95 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task, index) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-white px-4 py-3 
                         rounded-xl border border-gray-200 
                         hover:border-gray-300 transition"
            >
              {/* Left side */}
              <div
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-3 cursor-pointer"
              >
                <span className="text-gray-400 text-sm">
                  {index + 1}.
                </span>

                <span
                  className={`${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {task.text}
                </span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => deleteTask(task.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium
                           text-red-600 bg-red-50
                           hover:bg-red-100 active:scale-95
                           transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};