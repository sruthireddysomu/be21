const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// POST /add route
app.post('/add', (req, res) => {
  const { a, b } = req.body;

  // Validate input
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: "Both 'a' and 'b' must be numbers" });
  }

  const sum = a + b;
  res.json({ sum });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
