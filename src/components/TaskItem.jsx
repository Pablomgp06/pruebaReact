const TaskItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className="flex justify-between items-center p-3 border-b hover:bg-gray-50 transition rounded-lg">
      <span
        onClick={() => toggleTask(task.id)}
        className={`cursor-pointer ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {task.text}
      </span>

      <button
  onClick={() => deleteTask(task.id)}
  className="text-red-400 hover:text-red-600 hover:scale-110 transition"
>
  ✕
</button>
    </div>
  );
};

export default TaskItem;