const express = require('express');
const app = express();

// GET /health – Check server health
app.get('/health', (req, res) => {
  const uptimeInSeconds = Math.floor(process.uptime());

  res.json({
    status: "ok",
    uptime: `${uptimeInSeconds} seconds`
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
