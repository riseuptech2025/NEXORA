const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // core content
    type: {
      type: String,
      enum: ['bug', 'feature', 'review', 'general'],
      required: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    rating: { type: Number, min: 1, max: 5, default: null }, // for reviews

    // user-chosen priority
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },

    // admin status
    status: {
      type: String,
      enum: ['New', 'Under Review', 'In Progress', 'Fixed', 'Rejected'],
      default: 'New',
    },

    attachmentUrl: { type: String, default: null },

    // internal fields (not exposed to user)
    adminNotes: { type: String, default: '' },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Feedback || mongoose.model('Feedback', feedbackSchema);