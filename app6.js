const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Global todos array
const todos = [];

// POST /todos route to add a task
app.post('/todos', (req, res) => {
  const { id, task, status } = req.body;

  // Basic validation
  if (!id || !task || !status) {
    return res.status(400).json({ error: "Fields 'id', 'task', and 'status' are required" });
  }

  // Add to todos array
  todos.push({ id, task, status });

  res.json({
    message: "Task added successfully",
    todos
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
