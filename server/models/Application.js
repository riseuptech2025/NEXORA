const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  resumeUrl: { type: String },
  coverLetter: { type: String },
  status: { 
    type: String, 
    enum: ['Pending', 'Reviewed', 'Shortlisted', 'Interviewing', 'Accepted', 'Rejected'], 
    default: 'Pending' 
  },
  interviewDetails: {
    date: String,
    time: String,
    link: String,
    message: String
  }
}, { timestamps: true });

module.exports = mongoose.models.Application || mongoose.model('Application', applicationSchema);