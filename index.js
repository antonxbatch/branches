const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Server is running',
    environment: process.env.APP_ENV || 'development'
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
