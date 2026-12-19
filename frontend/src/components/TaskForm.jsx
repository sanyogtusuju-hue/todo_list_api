import { useState } from 'react';

const empty = { title: '', description: '', dueDate: '' };

export default function TaskForm({ onSubmit }) {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setBusy(true);
    const ok = await onSubmit({ ...form, dueDate: form.dueDate || null });
    setBusy(false);
    if (ok) setForm(empty);
  };

  return (
    <form className="composer" onSubmit={submit}>
      <div className="field">
        <label htmlFor="t-title">Title</label>
        <input id="t-title" value={form.title} onChange={set('title')} maxLength={120} required placeholder="Submit lab report" />
      </div>
      <div className="field">
        <label htmlFor="t-desc">Description</label>
        <textarea id="t-desc" value={form.description} onChange={set('description')} maxLength={1000} rows={2} placeholder="Add screenshots and the GitHub link" />
      </div>
      <div className="field narrow">
        <label htmlFor="t-due">Due date</label>
        <input id="t-due" type="date" value={form.dueDate} onChange={set('dueDate')} />
      </div>
      <button className="btn primary" disabled={busy}>{busy ? 'Adding…' : 'Add task'}</button>
    </form>
  );
}
