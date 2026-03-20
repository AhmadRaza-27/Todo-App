import { useState } from "react";

export const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks([newTask, ...tasks]); // latest on top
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

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center tracking-tight">
          ✨ Todo App
        </h1>

        {/* Add Task Box */}
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-md px-5 py-3 rounded-full 
                        shadow-lg border border-gray-200 
                        focus-within:ring-2 focus-within:ring-blue-500 
                        transition mb-4">

          <span className="text-gray-400 text-lg">➕</span>

          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
          />

          <button
            onClick={addTask}
            className="px-5 py-2 rounded-full text-sm font-semibold
                       bg-gradient-to-r from-blue-500 to-indigo-500 text-white
                       hover:from-blue-600 hover:to-indigo-600
                       active:scale-95 transition-all shadow-md"
          >
            Add
          </button>
        </div>

        {/* Search Box */}
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-md px-5 py-3 rounded-full 
                        shadow-lg border border-gray-200 
                        focus-within:ring-2 focus-within:ring-purple-500 
                        transition mb-6">

          <span className="text-gray-400 text-lg">🔍</span>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400"
          />
        </div>

        {/* Task List */}
        <ul className="space-y-4">
          {filteredTasks.length === 0 ? (
            <p className="text-gray-500 text-center mt-6">
              No tasks found
            </p>
          ) : (
            filteredTasks.map((task, index) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-white/80 backdrop-blur-md px-5 py-4 
                           rounded-2xl border border-gray-200 
                           shadow-md hover:shadow-xl 
                           hover:-translate-y-1 transition-all duration-200"
              >
                {/* Left */}
                <div
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <span className="text-gray-400 text-sm">
                    {index + 1}.
                  </span>

                  <span
                    className={`text-lg ${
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
                  className="px-4 py-2 rounded-full text-sm font-medium
                             bg-red-100 text-red-600
                             hover:bg-red-200 hover:scale-105
                             active:scale-95 transition-all"
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};