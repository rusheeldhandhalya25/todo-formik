import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([
      ...tasks,
      {
        id: Date.now(), // 🔑 IMPORTANT
        text,
        completed: false,
      },
    ]);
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

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-black text-white flex justify-center pt-10">
      <div className="w-full max-w-md bg-gray-900 p-6 rounded-lg shadow-lg">

        <h1 className="text-2xl font-semibold text-center mb-4">
          My Todo List
        </h1>

        <TodoForm onAddTask={addTask} />

        {/* FILTER BUTTONS */}
        <div className="flex justify-between my-4">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-sm ${
                filter === f
                  ? "bg-blue-600"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {f === "all" ? "All" : f === "completed" ? "Done" : "Pending"}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-3">
          Total: {tasks.length} | Done:{" "}
          {tasks.filter((t) => t.completed).length}
        </p>

        <ul className="space-y-2">
          {visibleTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-gray-800 px-3 py-2 rounded"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="accent-green-500"
                />

                <span
                  className={
                    task.completed
                      ? "line-through text-gray-400"
                      : ""
                  }
                >
                  {task.text}
                </span>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-500 text-sm"
              >
                delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
