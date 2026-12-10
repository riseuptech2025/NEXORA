const User = require('../models/User');
const Business = require('../models/Business');
const Event = require('../models/Event');

const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

exports.unifiedSearch = async (req, res) => {
  try {
    const query = String(req.query.q || '').trim();
    if (!query) return res.json({ users: [], companies: [], events: [] });

    const rx = { $regex: escapeRegex(query), $options: 'i' };
    const [users, companies, events] = await Promise.all([
      User.find({
        isBlocked: { $ne: true },
        $or: [{ name: rx }, { occupation: rx }, { skills: rx }],
      })
        .select('name occupation profileImageUrl company')
        .limit(10)
        .lean(),
      Business.find({
        status: 'Verified',
        $or: [{ brandName: rx }, { legalName: rx }, { businessCategory: rx }],
      })
        .select('brandName legalName logoUrl businessCategory followers')
        .limit(10)
        .lean(),
      Event.find({
        status: { $in: ['Published', 'Ongoing'] },
        $or: [{ title: rx }, { tags: rx }, { description: rx }],
      })
        .populate('business', 'brandName logoUrl')
        .select('title eventType eventStart mode bannerUrl business')
        .sort({ eventStart: 1 })
        .limit(10)
        .lean(),
    ]);

    res.json({ users, companies, events });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
