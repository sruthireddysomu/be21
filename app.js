const express = require('express');
const app = express();

// Single route with static response
app.get('/about', (req, res) => {
  res.json({
    company: "Web Plus Academy",
    service: "Backend Training"
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
