function TaskList({ tasks, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state">Loading tasks…</div>;
  }

  if (!tasks.length) {
    return <div className="empty-state">No tasks found. Create your first task to get started.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article key={task.id} className={`task-card status-${task.status.replace(' ', '-').toLowerCase()}`}>
          <div className="task-card-header">
            <h3>{task.title}</h3>
            <span>{task.status}</span>
          </div>
          <p>{task.description || 'No description added.'}</p>
          <div className="task-meta">
            <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span>
            <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="task-actions">
            <button className="button button-small" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="button button-small button-secondary" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
