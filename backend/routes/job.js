const express = require('express');
const router = express.Router();
const Job = require('../models/userjob.js');

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Create a job
router.post('/create', async (req, res) => {
  const job = new Job({
    title: req.body.title,
    company: req.body.company,
    location: req.body.location,
    jobType: req.body.jobType,
    salaryMin: req.body.salaryMin,
    salaryMax: req.body.salaryMax,
    description: req.body.description,
    applicationDeadline: req.body.applicationDeadline,
    logo: req.body.logo,
    logoColor: req.body.logoColor
  });

  try {
    const newJob = await job.save();
    res.status(201).json(newJob);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// // Update a job
// router.put('/update/:id', async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id);
//     if (!job) return res.status(404).json({ message: 'Job not found' });

//     Object.assign(job, req.body);
//     const updatedJob = await job.save();
//     res.json(updatedJob);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // Delete a job
// router.delete('/delete/:id', async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id);
//     if (!job) return res.status(404).json({ message: 'Job not found' });

//     await job.remove();
//     res.json({ message: 'Job deleted' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

module.exports = router;