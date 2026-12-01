const Feedback = require('../models/Feedback');
const cloudinary = require('cloudinary').v2;

// POST /api/feedback  — submit new feedback
exports.createFeedback = async (req, res) => {
  try {
    const { type, title, description, rating, priority } = req.body;

    if (!type || !title || !description) {
      return res.status(400).json({ error: 'Type, title, and description are required.' });
    }

    let attachmentUrl = null;

    // Upload attachment to Cloudinary if present
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { resource_type: 'auto', folder: 'nexora_feedback' },
          (error, result) => (error ? reject(error) : resolve(result))
        );
        uploadStream.end(req.file.buffer);
      });
      attachmentUrl = result.secure_url;
    }

    const feedback = await Feedback.create({
      user: req.userId,
      type,
      title,
      description,
      rating: rating ? Number(rating) : null,
      priority: priority || 'medium',
      attachmentUrl,
    });

    res.status(201).json({ success: true, feedback });
  } catch (err) {
    console.error('createFeedback error:', err);
    res.status(500).json({ error: err.message });
  }
};

// GET /api/feedback/my — user's own submissions
exports.getMyFeedback = async (req, res) => {
  try {
    const items = await Feedback.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .lean();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};