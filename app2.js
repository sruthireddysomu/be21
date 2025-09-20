const express = require('express');
const app = express();

// GET /search route with query parameter
app.get('/search', (req, res) => {
  const keyword = req.query.q;

  if (!keyword) {
    return res.status(400).json({ error: "Missing query parameter 'q'" });
  }

  res.json({
    result: `You searched for ${keyword}`
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
