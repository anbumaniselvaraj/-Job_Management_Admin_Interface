const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  jobType: { type: String, required: true },
  salaryMin: { type: Number, required: true },
  salaryMax: { type: Number, required: true },
  description: { type: String, required: true },
  applicationDeadline: { type: Date, required: true },
  logo: { type: String },
  logoColor: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('userjob', jobSchema);