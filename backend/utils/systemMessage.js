const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

async function getSystemUserId() {
  const systemUser = await User.findOne({ email: 'system@nexora.app' }).select('_id');
  if (!systemUser) {
    throw new Error('System user not found. Run npm run create-system-user in server.');
  }
  return systemUser._id;
}

async function sendSystemMessage(targetUserId, text) {
  const systemUserId = await getSystemUserId();
  if (String(systemUserId) === String(targetUserId)) {
    throw new Error('Cannot send a system message to the system user');
  }
  if (!(await User.exists({ _id: targetUserId }))) {
    throw new Error('Feedback submitter not found');
  }

  const participants = [systemUserId, targetUserId];
  let conversation = await Conversation.findOne({
    participants: { $all: participants, $size: 2 },
  });
  if (!conversation) {
    conversation = await Conversation.create({
      participants,
      state: participants.map((user) => ({ user, unreadCount: 0 })),
    });
  }

  const message = await Message.create({
    conversation: conversation._id,
    sender: systemUserId,
    text,
  });

  conversation.lastMessage = message._id;
  conversation.lastMessageAt = new Date();
  await Conversation.updateOne(
    { _id: conversation._id, 'state.user': targetUserId },
    { $inc: { 'state.$.unreadCount': 1 } }
  );
  await conversation.save();

  return message;
}

module.exports = { sendSystemMessage };
