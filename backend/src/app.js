const express = require('express');
const cors = require('cors');
const ticketRoutes = require('./routes/ticket.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/tickets', ticketRoutes);

// Error Handler (ต้องอยู่ล่างสุดเสมอ)
app.use(errorHandler);

module.exports = app;