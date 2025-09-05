const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', authRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/donation_app', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
  app.listen(4000, () => {
    console.log('Server running on http://localhost:4000');
  });
}).catch((err) => {
  console.error('MongoDB connection failed:', err);
});
