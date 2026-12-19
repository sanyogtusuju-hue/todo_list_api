import { useEffect, useState, useMemo } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';
import Skeleton from '../components/Skeleton.jsx';
import Banner from '../components/Banner.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filter, setFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    setError('');
    try { setTasks(await api.listTasks()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  // Each handler resolves true on success so the child can close its editor / clear its form.
  const guard = async (fn, okMsg) => {
    setError('');
    try { await fn(); if (okMsg) setSuccess(okMsg); return true; }
    catch (e) { setError(e.message); return false; }
  };

  const create = (payload) => guard(async () => {
    const t = await api.createTask(payload);
    setTasks((prev) => [t, ...prev]);
  }, 'Task added.');

  const save = (id, payload) => guard(async () => {
    const t = await api.updateTask(id, payload);
    setTasks((prev) => prev.map((x) => (x._id === id ? t : x)));
  }, 'Task updated.');

  const toggle = (task) => guard(async () => {
    const t = await api.updateTask(task._id, { isCompleted: !task.isCompleted });
    setTasks((prev) => prev.map((x) => (x._id === task._id ? t : x)));
  });

  // Only remove from local state after the server confirms the delete
  const remove = (id) => guard(async () => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((x) => x._id !== id));
  }, 'Task deleted.');

  const visible = useMemo(() => tasks.filter((t) => filter === 'all' || (filter === 'done' ? t.isCompleted : !t.isCompleted)), [tasks, filter]);
  const openCount = tasks.filter((t) => !t.isCompleted).length;

  return (
    <div className="shell">
      <header className="top">
        <div>
          <h1>Taskboard</h1>
          <p className="muted">{user.name} · {openCount} open</p>
        </div>
        <button className="btn" onClick={() => logout()}>Sign out</button>
      </header>

      <TaskForm onSubmit={create} />

      <Banner onClose={() => setError('')}>{error}</Banner>
      <Banner kind="success" onClose={() => setSuccess('')}>{success}</Banner>

      <div className="tabs" role="tablist" aria-label="Filter tasks">
        {[['all', 'All'], ['open', 'Open'], ['done', 'Completed']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? 'tab on' : 'tab'} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>

      {loading ? (
        <Skeleton />
      ) : error && tasks.length === 0 ? (
        <div className="empty"><p>We couldn’t load your tasks.</p><button className="btn" onClick={load}>Try again</button></div>
      ) : visible.length === 0 ? (
        <div className="empty"><p>{tasks.length === 0 ? 'No tasks yet. Add your first one above.' : 'Nothing in this view.'}</p></div>
      ) : (
        <ul className="grid">
          {visible.map((t) => <TaskCard key={t._id} task={t} onToggle={toggle} onSave={save} onDelete={remove} />)}
        </ul>
      )}
    </div>
  );
}
