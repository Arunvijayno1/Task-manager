const express = require("express");
const router = express.Router();
const store = require("../data/taskStore");

// GET /tasks — return all tasks
router.get("/", (req, res) => {
  const tasks = store.getAll();
  res.json({ data: tasks, count: tasks.length });
});

// POST /tasks — create a new task
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({ error: "Title is required and must be a non-empty string." });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ error: "Title must be 200 characters or fewer." });
  }

  const task = store.create(title);
  res.status(201).json({ data: task });
});

// PATCH /tasks/:id — update task (completed, title)
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  const existing = store.getById(id);
  if (!existing) {
    return res.status(404).json({ error: "Task not found." });
  }

  const updates = {};

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be a boolean." });
    }
    updates.completed = completed;
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ error: "Title must be a non-empty string." });
    }
    if (title.trim().length > 200) {
      return res.status(400).json({ error: "Title must be 200 characters or fewer." });
    }
    updates.title = title.trim();
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: "No valid fields provided to update." });
  }

  const updated = store.update(id, updates);
  res.json({ data: updated });
});

// DELETE /tasks/:id — delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const deleted = store.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: "Task not found." });
  }
  res.json({ message: "Task deleted successfully." });
});

module.exports = router;
