const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import student routes
const studentRoutes = require('./routes/studentroutes');

// Use student routes
app.use('/', studentRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});