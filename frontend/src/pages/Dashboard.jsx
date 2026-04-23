import { useEffect, useMemo, useState } from 'react';
import { taskService } from '../api/api';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';

const DEFAULT_QUERY = {
  page: 1,
  limit: 8,
  status: '',
  sortBy: 'createdAt',
  order: 'desc',
  search: '',
};

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 8, pages: 0, total: 0 });
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [error, setError] = useState('');

  const fetchTasks = async (params = query) => {
    setLoading(true);
    setError('');
    try {
      const data = await taskService.getTasks(params);
      setTasks(data.items);
      setMeta(data.meta);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleQueryChange = (changes) => {
    setQuery((prev) => ({ ...prev, ...changes, page: changes.page ?? prev.page }));
  };

  const handleTaskCreated = async () => {
    await fetchTasks(query);
    setSelectedTask(null);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
  };

  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      await fetchTasks(query);
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const currentMode = useMemo(() => (selectedTask ? 'Edit Task' : 'Create Task'), [selectedTask]);

  return (
    <main className="dashboard-shell">
      <section className="dashboard-panel">
        <div className="dashboard-header">
          <div>
            <h1>My Tasks</h1>
            <p>Manage task workflows, filter, sort, and paginate your list.</p>
          </div>
        </div>

        <TaskFilter query={query} onChange={handleQueryChange} />
        <div className="panel-grid">
          <div className="panel-card">
            <h2>{currentMode}</h2>
            <TaskForm
              task={selectedTask}
              onSaved={handleTaskCreated}
              onCancel={() => setSelectedTask(null)}
            />
          </div>

          <div className="panel-card panel-full">
            <div className="panel-card-header">
              <h2>Task list</h2>
              <span>{meta.total} tasks</span>
            </div>
            {error && <div className="alert">{error}</div>}
            <TaskList
              tasks={tasks}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            <Pagination meta={meta} onPageChange={(page) => handleQueryChange({ page })} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
