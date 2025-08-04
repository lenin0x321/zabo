const express = require('express');
const morgan = require('morgan');
const app = express();
require('dotenv').config();
const connectDB = require('./config/db');

// Use Morgan for logging
app.use(morgan('dev'));


// Connect DB
// connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/get-cookie', require('./routes/Services'));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
