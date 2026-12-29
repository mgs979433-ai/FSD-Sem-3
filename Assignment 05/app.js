const express = require('express');
const studentRoutes = require('./routes/studentRoutes');
const app = express();

app.use(express.json());
app.use('/students', studentRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
// Express 5 passes rejected async route handlers to this middleware.
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
  if (error.status === 413) return res.status(413).json({ error: 'Request too large.' });
  if (error.code === 11000) return res.status(409).json({ error: 'Email already exists.' });
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid student data.' });
  }
  console.error('Request failed:', error.message);
  res.status(500).json({ error: 'Internal server error.' });
});

module.exports = app;