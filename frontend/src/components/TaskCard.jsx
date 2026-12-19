import { useState } from 'react';

const toInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const pretty = (d) =>
  d ? new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : 'No due date';

export default function TaskCard({ task, onToggle, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState({ title: task.title, description: task.description, dueDate: toInput(task.dueDate) });

  const overdue = !task.isCompleted && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString());

  const run = async (fn) => { setBusy(true); const ok = await fn(); setBusy(false); return ok; };

  const save = async (e) => {
    e.preventDefault();
    const ok = await run(() => onSave(task._id, { ...draft, dueDate: draft.dueDate || null }));
    if (ok) setEditing(false);
  };

  if (editing) {
    return (
      <li className="card editing">
        <form onSubmit={save}>
          <label className="sr" htmlFor={`e-t-${task._id}`}>Title</label>
          <input id={`e-t-${task._id}`} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required maxLength={120} />
          <label className="sr" htmlFor={`e-d-${task._id}`}>Description</label>
          <textarea id={`e-d-${task._id}`} rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} maxLength={1000} />
          <label className="sr" htmlFor={`e-due-${task._id}`}>Due date</label>
          <input id={`e-due-${task._id}`} type="date" value={draft.dueDate} onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })} />
          <div className="row">
            <button className="btn primary" disabled={busy}>Save changes</button>
            <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`card ${task.isCompleted ? 'done' : ''}`}>
      <div className="card-head">
        <input
          type="checkbox"
          className="check"
          checked={task.isCompleted}
          disabled={busy}
          onChange={() => run(() => onToggle(task))}
          aria-label={`Mark "${task.title}" as ${task.isCompleted ? 'not completed' : 'completed'}`}
        />
        <h3>{task.title}</h3>
      </div>
      <p className="desc">{task.description || 'No description'}</p>
      <p className={`due ${overdue ? 'overdue' : ''}`}>{overdue ? 'Overdue: ' : ''}{pretty(task.dueDate)}</p>
      <div className="row">
        <button className="btn" onClick={() => setEditing(true)} disabled={busy}>Edit</button>
        <button className="btn danger" onClick={() => run(() => onDelete(task._id))} disabled={busy}>{busy ? 'Working…' : 'Delete'}</button>
      </div>
    </li>
  );
}
