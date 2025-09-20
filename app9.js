const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Global todos array
const todos = [];

// POST /todos – Add a task
app.post('/todos', (req, res) => {
  const { id, task, status } = req.body;

  if (!id || !task || !status) {
    return res.status(400).json({ error: "Fields 'id', 'task', and 'status' are required" });
  }

  todos.push({ id, task, status });

  res.json({
    message: "Task added successfully",
    todos
  });
});

// GET /todos – Retrieve all tasks
app.get('/todos', (req, res) => {
  res.json({ todos });
});

// PUT /todos/:id – Update task status
app.put('/todos/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const { status } = req.body;

  const task = todos.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (!status) {
    return res.status(400).json({ error: "New status is required" });
  }

  task.status = status;

  res.json({
    message: "Task status updated",
    task
  });
});

// DELETE /todos/:id – Remove a task by ID
app.delete('/todos/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const removedTask = todos.splice(index, 1);

  res.json({
    message: "Task deleted successfully",
    removed: removedTask[0],
    todos
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
