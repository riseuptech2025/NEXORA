const Business = require('../models/Business');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// Get Business Dashboard Stats
exports.getBusinessDashboard = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) return res.status(404).json({ error: 'Business not found' });

    const jobs = await Job.find({ business: business._id }).sort({ createdAt: -1 });
    const applications = await Application.find({ business: business._id })
      .populate('job', 'title type')
      .populate('applicant', 'name email occupation skills')
      .sort({ createdAt: -1 });

    res.json({ business, jobs, applications });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create Job/Internship
exports.createJob = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) return res.status(403).json({ error: 'You must register a business first' });

    const job = await Job.create({ ...req.body, business: business._id });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Job
exports.deleteJob = async (req, res) => {
  try {
    await Job.findOneAndDelete({ _id: req.params.id, business: req.body.businessId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Application Status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, interviewDetails } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.id, 
      { status, interviewDetails }, 
      { new: true }
    );
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};