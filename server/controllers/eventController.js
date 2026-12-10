const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const EventScore = require('../models/EventScore');
const Business = require('../models/Business');
const User = require('../models/User');
const { includesId } = require('../utils/arrayHelpers');

const ALLOWED_FIELDS = [
  'eventType', 'title', 'description', 'bannerUrl', 'category', 'tags',
  'registrationStart', 'registrationDeadline', 'eventStart', 'eventEnd', 'timeZone',
  'mode', 'venueName', 'fullAddress', 'googleMapsLocation', 'meetingPlatform', 'meetingLink',
  'registrationMode', 'participationType', 'maxParticipants', 'minAge', 'eligibilityCriteria',
  'registrationFormFields', 'requiredDocuments', 'isFree', 'ticketTypes', 'typeSpecific',
  'contactPerson', 'contactEmail', 'phoneNumber', 'termsAndConditions', 'cancellationPolicy',
  'faqs', 'socialLinks',
];

function pick(payload) {
  const result = {};
  for (const key of ALLOWED_FIELDS) {
    if (payload[key] !== undefined) result[key] = payload[key];
  }
  return result;
}

async function ownedBusiness(userId) {
  return Business.findOne({ owner: userId }).select('_id owner followers brandName');
}

exports.createEvent = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'You must register a business first' });
    const payload = pick(req.body);
    if (!payload.eventType || !payload.title || !payload.description || !payload.eventStart || !payload.eventEnd || !payload.mode) {
      return res.status(400).json({ error: 'Missing required event fields' });
    }
    const status = req.body.status === 'Published' ? 'Published' : 'Draft';
    const event = await Event.create({
      ...payload,
      business: business._id,
      createdBy: req.userId,
      status,
      publishedAt: status === 'Published' ? new Date() : undefined,
    });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOne({ _id: req.params.id, business: business._id });
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    Object.assign(event, pick(req.body));
    if (req.body.status && ['Draft', 'PendingReview', 'Published', 'Ongoing', 'Completed', 'Cancelled'].includes(req.body.status)) {
      event.status = req.body.status;
      if (req.body.status === 'Published' && !event.publishedAt) event.publishedAt = new Date();
    }
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOneAndDelete({ _id: req.params.id, business: business._id });
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    await Promise.all([
      EventRegistration.deleteMany({ event: event._id }),
      EventScore.deleteMany({ event: event._id }),
    ]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyEvents = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.json([]);
    const events = await Event.find({ business: business._id }).sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPublicEvents = async (req, res) => {
  try {
    const filter = { status: { $in: ['Published', 'Ongoing'] } };
    if (req.query.type) filter.eventType = req.query.type;
    if (req.query.q) {
      const escaped = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: escaped, $options: 'i' } },
        { category: { $regex: escaped, $options: 'i' } },
      ];
    }
    const events = await Event.find(filter)
      .populate('business', 'brandName legalName logoUrl')
      .sort({ eventStart: 1 })
      .limit(100);
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('business', 'brandName legalName logoUrl fullAddress website')
      .populate('judges.user', 'name profileImageUrl occupation');
    if (!event) return res.status(404).json({ error: 'Event not found' });
    const data = event.toObject();
    if (req.userId) {
      const registration = await EventRegistration.findOne({
        event: event._id,
        user: req.userId,
        status: 'Approved',
      });
      if (!registration) delete data.meetingLink;
    } else {
      delete data.meetingLink;
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (!['Published', 'Ongoing'].includes(event.status)) return res.status(400).json({ error: 'Event is not open for registration' });
    if (event.registrationDeadline && new Date() > event.registrationDeadline) return res.status(400).json({ error: 'Registration deadline passed' });
    const existing = await EventRegistration.findOne({ event: event._id, user: req.userId });
    if (existing) return res.status(409).json({ error: 'Already registered' });
    const count = await EventRegistration.countDocuments({ event: event._id, status: { $ne: 'Cancelled' } });
    if (event.maxParticipants && count >= event.maxParticipants) return res.status(409).json({ error: 'Event is full' });
    const registration = await EventRegistration.create({
      event: event._id,
      user: req.userId,
      teamName: req.body.teamName,
      teamMembers: req.body.teamMembers || [],
      formAnswers: req.body.formAnswers || {},
      documents: req.body.documents || [],
      ticketType: req.body.ticketType,
      paymentStatus: event.isFree ? 'NotRequired' : 'Pending',
      status: event.registrationMode === 'Open' ? 'Approved' : 'Pending',
    });
    res.status(201).json(registration);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEventRegistrations = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOne({ _id: req.params.id, business: business._id });
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    const registrations = await EventRegistration.find({ event: event._id })
      .populate('user', 'name email profileImageUrl occupation')
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRegistrationStatus = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOne({ _id: req.params.id, business: business._id });
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    if (!['Pending', 'Approved', 'Rejected', 'Cancelled'].includes(req.body.status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const registration = await EventRegistration.findOneAndUpdate(
      { _id: req.params.regId, event: event._id },
      { status: req.body.status },
      { new: true },
    );
    if (!registration) return res.status(404).json({ error: 'Registration not found' });
    res.json(registration);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.searchJudges = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    if (!business.followers?.length) return res.json([]);
    const filter = { _id: { $in: business.followers } };
    if (req.query.q) {
      const escaped = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { occupation: { $regex: escaped, $options: 'i' } },
      ];
    }
    const users = await User.find(filter).select('name occupation profileImageUrl bio').limit(20);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.inviteJudge = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOne({ _id: req.params.id, business: business._id });
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    if (!includesId(business.followers, req.params.judgeId)) {
      return res.status(403).json({ error: 'User must follow your company to be invited' });
    }
    if (event.judges.some((judge) => String(judge.user) === String(req.params.judgeId))) {
      return res.status(409).json({ error: 'Already invited' });
    }
    event.judges.push({ user: req.params.judgeId, status: 'Invited', invitedAt: new Date() });
    await event.save();
    await User.findByIdAndUpdate(req.params.judgeId, {
      $push: { notifications: {
        type: 'event_judge_invite',
        sender: req.userId,
        message: `You have been invited to judge "${event.title}".`,
        targetType: 'event',
        targetId: event._id,
        eventId: event._id,
        isRead: false,
        createdAt: new Date(),
      } },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.respondToJudgeInvite = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    const entry = event.judges.find((judge) => String(judge.user) === String(req.userId));
    if (!entry) return res.status(404).json({ error: 'No invite found' });
    if (entry.status !== 'Invited') return res.status(400).json({ error: 'Already responded' });
    entry.status = req.body.accept ? 'Accepted' : 'Declined';
    entry.respondedAt = new Date();
    await event.save();
    const business = await Business.findById(event.business).select('owner');
    if (business?.owner) {
      await User.findByIdAndUpdate(business.owner, {
        $push: { notifications: {
          type: entry.status === 'Accepted' ? 'event_judge_accepted' : 'event_judge_declined',
          sender: req.userId,
          message: `${entry.status === 'Accepted' ? 'accepted' : 'declined'} your judge invitation for "${event.title}".`,
          targetType: 'event',
          targetId: event._id,
          eventId: event._id,
          isRead: false,
          createdAt: new Date(),
        } },
      });
    }
    res.json({ success: true, status: entry.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.submitScore = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    const judge = event.judges.find((item) => String(item.user) === String(req.userId) && item.status === 'Accepted');
    if (!judge) return res.status(403).json({ error: 'You are not an accepted judge for this event' });
    if (!req.body.participantId) return res.status(400).json({ error: 'participantId is required' });
    const criteria = Array.isArray(req.body.criteria) ? req.body.criteria : [];
    const total = criteria.reduce((sum, item) => sum + (Number(item.score) || 0), 0);
    const score = await EventScore.findOneAndUpdate(
      { event: event._id, judge: req.userId, participant: req.body.participantId },
      {
        event: event._id,
        judge: req.userId,
        participant: req.body.participantId,
        registration: req.body.registrationId,
        criteria,
        total,
        comment: req.body.comment || '',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    res.json(score);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEventScores = async (req, res) => {
  try {
    const scores = await EventScore.find({ event: req.params.id })
      .populate('judge', 'name profileImageUrl')
      .populate('participant', 'name profileImageUrl');
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getResults = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (!event.resultsPublished) return res.status(403).json({ error: 'Results are not published' });
    const results = await EventScore.aggregate([
      { $match: { event: event._id } },
      { $group: { _id: '$participant', total: { $avg: '$total' } } },
      { $sort: { total: -1 } },
    ]);
    await User.populate(results, { path: '_id', select: 'name profileImageUrl' });
    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.publishResults = async (req, res) => {
  try {
    const business = await ownedBusiness(req.userId);
    if (!business) return res.status(403).json({ error: 'No business' });
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, business: business._id },
      { resultsPublished: true, resultsPublishedAt: new Date(), status: 'Completed' },
      { new: true },
    );
    if (!event) return res.status(404).json({ error: 'Event not found or not yours' });
    const registrations = await EventRegistration.find({ event: event._id, status: 'Approved' }).select('user');
    await User.updateMany(
      { _id: { $in: registrations.map((item) => item.user) } },
      { $push: { notifications: {
        type: 'event_result',
        sender: req.userId,
        message: `Results are published for "${event.title}".`,
        targetType: 'event',
        targetId: event._id,
        eventId: event._id,
        isRead: false,
        createdAt: new Date(),
      } } },
    );
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
