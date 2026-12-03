// server/controllers/feedbackAdminController.js
const Feedback = require('../models/Feedback');
const User = require('../models/User');

// GET /api/admin/manage/feedback
exports.listFeedback = async (req, res) => {
  try {
    const { status, priority, type } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (type) filter.type = type;

    const items = await Feedback.find(filter)
      .populate('user', 'name email profileImageUrl')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 })
      .lean();

    return res.json(items);
  } catch (err) {
    console.error('listFeedback error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// PUT /api/admin/manage/feedback/:id/priority
exports.updateFeedbackPriority = async (req, res) => {
  try {
    const { priority } = req.body;
    const allowed = ['low', 'medium', 'high', 'critical'];
    if (!allowed.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { priority },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Feedback not found' });

    return res.json({ success: true, feedback: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// PUT /api/admin/manage/feedback/:id/accept
exports.acceptFeedback = async (req, res) => {
  try {
    const { priority, adminNotes, rewardNXC = 5 } = req.body || {};
    const allowedPriorities = ['low', 'medium', 'high', 'critical'];
    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }
    const reward = Math.min(Math.max(Number(rewardNXC) || 5, 1), 100);

    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ error: 'Feedback not found' });

    if (feedback.status !== 'New') {
      return res.status(400).json({ error: 'This feedback has already been reviewed' });
    }

    feedback.status = 'Accepted';
    if (priority) feedback.priority = priority;
    if (adminNotes !== undefined) feedback.adminNotes = adminNotes;
    feedback.rewardNXC = reward;
    feedback.rewardedAt = new Date();
    feedback.reviewedBy = req.adminId;
    feedback.reviewedAt = new Date();
    feedback.resolvedAt = new Date();
    await feedback.save();

    // Reward the submitting user
    const user = await User.findById(feedback.user);
    if (user) {
      user.coins = (user.coins || 0) + reward;

      // Notify the user that their reward was credited.
      user.notifications.push({
        type: 'feedback',
        sender: req.adminId,
        message: `Feedback accepted!\n\n+${reward} NXC\n\nThank you for helping improve Nexora. Your reward has been credited to your account. ❤️`,
        isRead: false,
        createdAt: new Date(),
      });

      await user.save();
    }

    return res.json({ success: true, feedback, rewarded: reward });
  } catch (err) {
    console.error('acceptFeedback error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// PUT /api/admin/manage/feedback/:id/reject
exports.rejectFeedback = async (req, res) => {
  try {
    const { adminNotes } = req.body || {};

    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ error: 'Feedback not found' });

    if (feedback.status !== 'New') {
      return res.status(400).json({ error: 'This feedback has already been reviewed' });
    }

    feedback.status = 'Rejected';
    if (adminNotes !== undefined) feedback.adminNotes = adminNotes;
    feedback.reviewedBy = req.adminId;
    feedback.reviewedAt = new Date();
    feedback.resolvedAt = new Date();
    await feedback.save();

    // Notify the user (no coins)
    await User.findByIdAndUpdate(feedback.user, {
      $push: {
        notifications: {
          type: 'feedback',
          sender: req.adminId,
          message: `Your feedback was reviewed and could not be accepted at this time. Thank you for helping improve Nexora.`,
          isRead: false,
          createdAt: new Date(),
        },
      },
    });

    return res.json({ success: true, feedback });
  } catch (err) {
    console.error('rejectFeedback error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// PUT /api/admin/manage/feedback/:id/already-reported
exports.alreadyReportedFeedback = async (req, res) => {
  try {
    const { adminNotes } = req.body || {};

    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ error: 'Feedback not found' });

    if (feedback.status !== 'New') {
      return res.status(400).json({ error: 'This feedback has already been reviewed' });
    }

    feedback.status = 'Already Reported';
    if (adminNotes !== undefined) feedback.adminNotes = adminNotes;
    feedback.reviewedBy = req.adminId;
    feedback.reviewedAt = new Date();
    feedback.resolvedAt = new Date();
    await feedback.save();

    await User.findByIdAndUpdate(feedback.user, {
      $push: {
        notifications: {
          type: 'feedback',
          sender: req.adminId,
          message: `Your feedback matched an issue our team already knows about. Thanks for reporting — it helps us prioritize.`,
          isRead: false,
          createdAt: new Date(),
        },
      },
    });

    return res.json({ success: true, feedback });
  } catch (err) {
    console.error('alreadyReportedFeedback error:', err);
    return res.status(500).json({ error: err.message });
  }
};