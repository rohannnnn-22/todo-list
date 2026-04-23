import { useEffect, useState } from 'react';
import { taskService } from '../api/api';

const statusOptions = ['Pending', 'In-Progress', 'Completed'];

function TaskForm({ task, onSaved, onCancel }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending', dueDate: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description || '',
        status: task.status,
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      });
      setError('');
    }
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      if (task) {
        await taskService.updateTask(task.id, form);
      } else {
        await taskService.createTask(form);
      }
      setForm({ title: '', description: '', status: 'Pending', dueDate: '' });
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={onSubmit}>
      <label>
        Title
        <input name="title" value={form.title} onChange={handleChange} required />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} rows="3" />
      </label>

      <label>
        Status
        <select name="status" value={form.status} onChange={handleChange}>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <label>
        Due date
        <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
      </label>

      {error && <div className="alert">{error}</div>}
      <div className="form-actions">
        <button className="button" type="submit" disabled={saving}>
          {saving ? 'Saving…' : task ? 'Update Task' : 'Add Task'}
        </button>
        {task && (
          <button type="button" className="button button-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
