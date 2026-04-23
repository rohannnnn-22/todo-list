function TaskFilter({ query, onChange }) {
  return (
    <div className="filter-bar">
      <label>
        Search
        <input
          value={query.search}
          onChange={(event) => onChange({ search: event.target.value, page: 1 })}
          placeholder="Title or description"
        />
      </label>
      <label>
        Status
        <select value={query.status} onChange={(event) => onChange({ status: event.target.value, page: 1 })}>
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </label>
      <label>
        Sort
        <select value={`${query.sortBy}_${query.order}`} onChange={(event) => {
          const [sortBy, order] = event.target.value.split('_');
          onChange({ sortBy, order, page: 1 });
        }}>
          <option value="createdAt_desc">Newest</option>
          <option value="createdAt_asc">Oldest</option>
          <option value="dueDate_asc">Due date ↑</option>
          <option value="dueDate_desc">Due date ↓</option>
          <option value="status_asc">Status A-Z</option>
          <option value="status_desc">Status Z-A</option>
          <option value="title_asc">Title A-Z</option>
          <option value="title_desc">Title Z-A</option>
        </select>
      </label>
    </div>
  );
}

export default TaskFilter;
