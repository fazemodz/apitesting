const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get('/Checkhealth', (req, res) => {
  console.log('Health check endpoint called');
  res.status(200).send('200');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

