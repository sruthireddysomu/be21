const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// POST /welcome route
app.post('/welcome', (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username is required" });
  }

  res.send(`Welcome, ${username}!`);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
