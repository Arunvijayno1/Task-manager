import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const handleToggle = async () => {
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await onDelete(task.id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmed = editValue.trim();
    if (!trimmed) return;
    setBusy(true);
    setError(null);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const cancelEdit = () => {
    setEditValue(task.title);
    setEditing(false);
    setError(null);
  };

  return (
    <li className={`task-item ${task.completed ? "completed" : ""} ${busy ? "busy" : ""}`}>
      <button
        className="checkbox"
        onClick={handleToggle}
        disabled={busy}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed && (
          <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="task-body">
        {editing ? (
          <form className="edit-form" onSubmit={handleEditSubmit}>
            <input
              className="edit-input"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              maxLength={200}
              autoFocus
              disabled={busy}
            />
            <div className="edit-actions">
              <button className="btn-save" type="submit" disabled={busy || !editValue.trim()}>Save</button>
              <button className="btn-cancel" type="button" onClick={cancelEdit} disabled={busy}>Cancel</button>
            </div>
          </form>
        ) : (
          <span className="task-title" onDoubleClick={() => !task.completed && setEditing(true)}>
            {task.title}
          </span>
        )}
        {error && <span className="item-error">{error}</span>}
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="task-actions">
        {!editing && !task.completed && (
          <button className="btn-icon" onClick={() => setEditing(true)} disabled={busy} aria-label="Edit task">
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <button className="btn-icon btn-delete" onClick={handleDelete} disabled={busy} aria-label="Delete task">
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </li>
  );
}
