const FilterBar = ({ filter, setFilter }) => {
  return (
    <div className="flex justify-center gap-3 mb-4">
      {[
        { key: "all", label: "Todas" },
        { key: "active", label: "Activas" },
        { key: "completed", label: "Completadas" },
      ].map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`px-4 py-1 rounded-full text-sm font-medium transition ${
            filter === key
              ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;