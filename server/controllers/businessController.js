// server/controllers/businessController.js
const Business = require('../models/Business');
const Job = require('../models/Job');
const Application = require('../models/Application');

exports.getBusinessDashboard = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) return res.status(404).json({ error: 'Business not found' });

    const [jobs, applications] = await Promise.all([
      Job.find({ business: business._id }).sort({ createdAt: -1 }),
      Application.find({ business: business._id })
        .populate('job', 'title type')
        .populate('applicant', 'name email occupation skills')
        .sort({ createdAt: -1 }),
    ]);

    return res.json({ business, jobs, applications });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const ALLOWED_JOB_FIELDS = [
  'title', 'type', 'category', 'workType', 'location', 'description',
  'postImageUrl', 'applicationDeadline', 'salary', 'experience', 'eligibility',
  'stipend', 'duration', 'requirements', 'responsibilities',
  'recruitmentProcess',
];

exports.createJob = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) {
      return res.status(403).json({ error: 'You must register a business first' });
    }
    const payload = {};
    for (const k of ALLOWED_JOB_FIELDS) {
      if (req.body[k] !== undefined) payload[k] = req.body[k];
    }
    if (!payload.title || !payload.type || !payload.workType || !payload.location || !payload.description) {
      return res.status(400).json({ error: 'Missing required job fields' });
    }

    const job = await Job.create({ ...payload, business: business._id });
    return res.status(201).json(job);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    // FIX: verify ownership via authenticated user, not client-supplied businessId
    const business = await Business.findOne({ owner: req.userId }).select('_id');
    if (!business) return res.status(403).json({ error: 'No business found' });

    const deleted = await Job.findOneAndDelete({
      _id: req.params.id,
      business: business._id,
    });
    if (!deleted) return res.status(404).json({ error: 'Job not found or not yours' });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId }).select('_id');
    if (!business) return res.status(403).json({ error: 'No business found' });

    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });
    if (String(application.business) !== String(business._id)) {
      return res.status(403).json({ error: 'You do not own this application' });
    }

    const { status, interviewDetails } = req.body;
    const allowed = ['Pending', 'Reviewed', 'Shortlisted', 'Interviewing', 'Accepted', 'Rejected'];
    if (status !== undefined && !allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    if (status !== undefined) application.status = status;
    if (interviewDetails !== undefined) application.interviewDetails = interviewDetails;

    await application.save();
    return res.json(application);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};