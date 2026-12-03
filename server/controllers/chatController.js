const mongoose = require('mongoose');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');
const { emitNewMessage } = require('../socket');

// Helper — get or create the conversation between the current user and target
async function getOrCreateConversation(currentUserId, otherUserId) {
  if (String(currentUserId) === String(otherUserId)) {
    throw new Error('Cannot create a conversation with yourself');
  }
  let convo = await Conversation.findOne({
    participants: { $all: [currentUserId, otherUserId], $size: 2 },
  });
  if (convo) return convo;

  convo = await Conversation.create({
    participants: [currentUserId, otherUserId],
    state: [
      { user: currentUserId, unreadCount: 0 },
      { user: otherUserId, unreadCount: 0 },
    ],
  });
  return convo;
}

// GET /api/chat/conversations?tab=all|unread|starred
exports.getConversations = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { tab = 'all' } = req.query;

    const convos = await Conversation.find({ participants: currentUserId })
      .populate('participants', 'name profileImageUrl occupation email')
      .populate('lastMessage')
      .sort({ lastMessageAt: -1 })
      .lean();

    const shaped = convos.map((c) => {
      const state = (c.state || []).find(
        (s) => String(s.user) === String(currentUserId)
      ) || { unreadCount: 0, starred: false };
      const other = c.participants.find(
        (p) => String(p._id) !== String(currentUserId)
      );
      return {
        _id: c._id,
        other,
        lastMessage: c.lastMessage
          ? {
              text: c.lastMessage.text,
              mediaType: c.lastMessage.mediaType,
              sender: c.lastMessage.sender,
              createdAt: c.lastMessage.createdAt,
            }
          : null,
        unreadCount: state.unreadCount || 0,
        starred: state.starred || false,
        lastMessageAt: c.lastMessageAt,
      };
    });

    let filtered = shaped;
    if (tab === 'unread') filtered = shaped.filter((c) => c.unreadCount > 0);
    if (tab === 'starred') filtered = shaped.filter((c) => c.starred);

    res.status(200).json(filtered);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/chat/:userId/messages  — full message history + conversation id
exports.getMessages = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    if (String(userId) === String(currentUserId)) {
      return res.status(400).json({ error: 'Cannot chat with yourself' });
    }

    const otherUser = await User.findById(userId).select(
      'name profileImageUrl occupation email'
    );
    if (!otherUser) return res.status(404).json({ error: 'User not found' });

    const convo = await getOrCreateConversation(currentUserId, userId);

    const messages = await Message.find({
      conversation: convo._id,
      deletedAt: null,
    })
      .sort({ createdAt: 1 })
      .limit(200)
      .lean();

    // mark as read
    await Conversation.updateOne(
      { _id: convo._id, 'state.user': currentUserId },
      {
        $set: {
          'state.$.unreadCount': 0,
          'state.$.lastReadAt': new Date(),
        },
      }
    );

    res.status(200).json({
      conversationId: convo._id,
      other: otherUser,
      messages,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/chat/:userId/messages  — send a message
exports.sendMessage = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { userId } = req.params;
    const { text } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Message text required' });
    }

    const convo = await getOrCreateConversation(currentUserId, userId);
    const msg = await Message.create({
      conversation: convo._id,
      sender: currentUserId,
      text: text.trim(),
    });

    // Update conversation
    convo.lastMessage = msg._id;
    convo.lastMessageAt = new Date();

    // Increment unread for other user
    await Conversation.updateOne(
      { _id: convo._id, 'state.user': userId },
      { $inc: { 'state.$.unreadCount': 1 } }
    );
    await convo.save();

    const io = req.app.get('io');
    if (io) {
      emitNewMessage(io, {
        conversationId: convo._id,
        message: msg.toObject(),
        recipientIds: [String(currentUserId), String(userId)],
      });
    }

    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/chat/:conversationId/star  — toggle starred
exports.toggleStar = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const { conversationId } = req.params;

    const convo = await Conversation.findById(conversationId);
    if (!convo) return res.status(404).json({ error: 'Conversation not found' });

    const state = convo.state.find(
      (s) => String(s.user) === String(currentUserId)
    );
    if (!state) {
      convo.state.push({
        user: currentUserId,
        starred: true,
        unreadCount: 0,
      });
    } else {
      state.starred = !state.starred;
    }
    await convo.save();

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/chat/search-companions?q=
exports.searchCompanions = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const q = String(req.query.q || '').trim();

    const me = await User.findById(currentUserId).select('followers following');
    if (!me) return res.status(404).json({ error: 'User not found' });

    // Companions = mutual follow
    const followingSet = new Set((me.following || []).map(String));
    const companionIds = (me.followers || [])
      .map(String)
      .filter((id) => followingSet.has(id));

    const filter = { _id: { $in: companionIds } };
    if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };

    const users = await User.find(filter)
      .select('name profileImageUrl occupation')
      .limit(20);

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};