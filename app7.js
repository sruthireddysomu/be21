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

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
