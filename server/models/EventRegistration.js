const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  clientId: { type: String },
  teamName: String,
  teamMembers: [{ name: String, email: String }],
  formAnswers: { type: mongoose.Schema.Types.Mixed, default: {} },
  documents: [{ label: String, url: String }],
  ticketType: String,
  paymentStatus: { type: String, enum: ['NotRequired', 'Pending', 'Paid', 'Failed'], default: 'NotRequired' },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'], default: 'Pending' },
  registeredAt: { type: Date, default: Date.now },
}, { timestamps: true });

registrationSchema.index({ event: 1, user: 1 }, { unique: true });
registrationSchema.index({ clientId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.models.EventRegistration || mongoose.model('EventRegistration', registrationSchema);
