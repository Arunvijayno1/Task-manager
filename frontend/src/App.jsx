import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

export default function App() {
  const { tasks, loading, error, addTask, toggleTask, editTask, removeTask, refetch } = useTasks();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <h1 className="app-title">
            <span className="title-mark">▸</span> Tasks
          </h1>
          <p className="app-subtitle">Stay focused. Get it done.</p>
        </div>
      </header>

      <main className="app-main">
        <TaskForm onAdd={addTask} />

        {loading && (
          <div className="status-message loading">
            <span className="spinner" /> Loading tasks…
          </div>
        )}

        {error && !loading && (
          <div className="status-message error">
            <strong>Error:</strong> {error}
            <button className="btn-retry" onClick={refetch}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={removeTask}
            onEdit={editTask}
          />
        )}
      </main>
    </div>
  );
}
