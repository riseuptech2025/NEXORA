const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['Job', 'Internship'], required: true },
  
  // New Fields
  category: { type: String }, // e.g., Engineering, Marketing
  workType: { type: String, enum: ['Remote', 'On-site', 'Hybrid'], required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  postImageUrl: { type: String },
  applicationDeadline: { type: Date },
  
  // Job specific
  salary: { type: String },
  experience: { type: String },
  eligibility: { type: String },
  
  // Internship specific
  stipend: { type: String },
  duration: { type: String },
  requirements: [{ type: String }],
  responsibilities: [{ type: String }],
  recruitmentProcess: { type: String },

  status: { type: String, enum: ['Open', 'Closed'], default: 'Open' },
}, { timestamps: true });

module.exports = mongoose.models.Job || mongoose.model('Job', jobSchema);