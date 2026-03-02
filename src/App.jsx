import { useState, useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remaining = tasks.filter(task => !task.completed).length;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 transition-colors duration-500
                    bg-gradient-to-br from-blue-100 via-white to-purple-100
                    dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      <div className="w-full max-w-md p-8 rounded-3xl shadow-2xl transition-all duration-500
                      bg-white/80 backdrop-blur-md border border-white/40
                      dark:bg-gray-800/80 dark:border-gray-700">

        {/* Botón Dark Mode */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300
                       bg-gray-200 hover:bg-gray-300
                       dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
          >
            {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
        </div>

        {/* Título */}
        <h1 className="text-3xl font-bold mb-6 text-center transition-colors duration-500
                       bg-gradient-to-r from-blue-600 to-purple-600
                       dark:from-indigo-400 dark:to-purple-400
                       bg-clip-text text-transparent">
          Task Manager
        </h1>

        <TaskForm addTask={addTask} />

        <FilterBar filter={filter} setFilter={setFilter} />

        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

        {/* Contador */}
        <div className="mt-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300
                           bg-blue-100 text-blue-700
                           dark:bg-gray-700 dark:text-gray-200">
            {remaining} tareas pendientes
          </span>
        </div>

      </div>
    </div>
  );
}

export default App;