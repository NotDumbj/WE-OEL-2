require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// Note: Document says POST /feedback, GET /feedbacks, GET /feedbacks/:subject
// To match the document strictly:
app.use('/', (req, res, next) => {
  // We'll map the exact routes required in the document using the router
  next();
});

// Map routes from assignment
app.post('/feedback', (req, res, next) => {
  req.url = '/'; // reroute for the router
  feedbackRoutes(req, res, next);
});

app.use('/feedbacks', feedbackRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_feedback')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });
