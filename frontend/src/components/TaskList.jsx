
function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks found. Add your first task!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div className="task-info">
            <div className="task-title-row">
              <h3 className={task.completed ? "completed" : ""}>
                {task.title}
              </h3>

              <span className={`priority-badge ${(task.priority || "Medium").toLowerCase()}`}>
                {task.priority || "Medium"}
              </span>
            </div>

            <p>{task.description || "No description"}</p>

            {task.dueDate && (
              <small>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </small>
            )}
          </div>

          <div className="task-actions">
            <button
              className="complete-btn"
              onClick={() => onToggle(task._id)}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
