function AssigmentSidebar({ assignments, selectedId, onSelect }) {
  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Assignments</h3>

      {assignments.map((item) => (
        <div
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={`sidebar-card ${
            selectedId === item.id ? "active" : ""
          }`}
        >
          <div className="sidebar-card-title">
            {item.title}
          </div>

          <span className={`difficulty-badge ${item.difficulty.toLowerCase()}`}>
            {item.difficulty}
          </span>
        </div>
      ))}
    </div>
  );
}

export default AssigmentSidebar;