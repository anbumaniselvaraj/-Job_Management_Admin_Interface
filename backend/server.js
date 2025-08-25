const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jobRoutes = require('./routes/job');  // ✅ Import route
const port = 4000;

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Mount routes
app.use('/api/jobs', jobRoutes);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/local', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
