const Feedback = require('../models/Feedback');
const User = require('../models/User');

// GET /api/admin/manage/feedback
exports.listFeedback = async (req, res) => {
  try {
    const { status, type, priority } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (priority) filter.priority = priority;

    const items = await Feedback.find(filter)
      .populate('user', 'name email profileImageUrl')
      .sort({ createdAt: -1 })
      .lean();

    res.json(items);
  } catch (err) {
    console.error('listFeedback error:', err);
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/admin/manage/feedback/:id/status
exports.updateFeedbackStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const allowed = ['New', 'Under Review', 'In Progress', 'Fixed', 'Rejected'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const update = { status };
    if (adminNotes !== undefined) update.adminNotes = adminNotes;
    if (status === 'Fixed') update.resolvedAt = new Date();

    const updated = await Feedback.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ error: 'Feedback not found' });

    res.json({ success: true, feedback: updated });
  } catch (err) {
    console.error('updateFeedbackStatus error:', err);
    res.status(500).json({ error: err.message });
  }
};