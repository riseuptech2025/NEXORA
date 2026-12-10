// server/controllers/socialController.js
const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const Application = require('../models/Application');
const Business = require('../models/Business');
const Story = require('../models/Story');
const Job = require('../models/Job');
const Event = require('../models/Event');
const cloudinary = require('cloudinary').v2;
const { includesId, removeId } = require('../utils/arrayHelpers');
const { orderFeed, stripViewers } = require('../utils/feedOrder');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ---------- helpers ----------
function uploadBufferToCloudinary(buffer, folder) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: 'auto', folder },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    stream.end(buffer);
  });
}

// ============================================================
// FOLLOW
// ============================================================
exports.toggleFollow = async (req, res) => {
  try {
    const targetUserId = String(req.params.id || '');
    const currentUserId = String(req.userId || '');

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    if (targetUserId === currentUserId) {
      return res.status(400).json({ error: "You can't follow yourself" });
    }

    const [targetUser, currentUser] = await Promise.all([
      User.findById(targetUserId).select('_id settings name'),
      User.findById(currentUserId).select('_id following name'),
    ]);
    if (!targetUser) return res.status(404).json({ error: 'Target user not found' });
    if (!currentUser) return res.status(401).json({ error: 'Your account not found' });

    const alreadyFollowing = includesId(currentUser.following, targetUserId);

    if (alreadyFollowing) {
      await Promise.all([
        User.updateOne({ _id: currentUserId }, { $pull: { following: targetUserId } }),
        User.updateOne({ _id: targetUserId }, { $pull: { followers: currentUserId } }),
      ]);
      return res.status(200).json({ success: true, isFollowing: false });
    }

    const followResult = await User.updateOne(
      { _id: currentUserId },
      { $addToSet: { following: targetUserId } }
    );
    if (followResult.matchedCount === 0) {
      return res.status(401).json({ error: 'Your account not found' });
    }

    if (followResult.modifiedCount === 0) {
      return res.status(200).json({ success: true, isFollowing: true });
    }

    const updates = [
      User.updateOne({ _id: targetUserId }, { $addToSet: { followers: currentUserId } }),
    ];

    if (targetUser.settings?.notifications?.newFollowers !== false) {
      updates.push(
        User.updateOne(
          { _id: targetUserId },
          {
            $push: {
              notifications: {
                type: 'follow',
                sender: currentUserId,
                message: `${currentUser.name} started following you.`,
                targetType: 'profile',
                targetId: currentUserId,
                isRead: false,
                createdAt: new Date(),
              },
            },
          }
        )
      );
    }

    await Promise.all(updates);
    return res.status(200).json({ success: true, isFollowing: true });
  } catch (err) {
    console.error('toggleFollow error:', err);
    return res.status(500).json({
      error: err.message || 'Failed to toggle follow',
      stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined,
    });
  }
};

// ============================================================
// GET PROFILE (with mutuals + relationship + posts)
// FIX: added posts (was missing → ProfileView was empty)
// ============================================================
exports.getUserProfile = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.userId ? String(req.userId) : null;

    const targetUser = await User.findById(targetUserId)
      .select('-password -notifications')
      .populate('followers', 'name occupation profileImageUrl')
      .populate('following', 'name occupation profileImageUrl');
    if (!targetUser) return res.status(404).json({ error: 'User not found' });

    if (!currentUserId) {
      const posts = await Post.find({ author: targetUserId, visibility: 'public' })
        .select('+viewers')
        .populate('author', 'name occupation profileImageUrl')
        .populate('comments.user', 'name profileImageUrl')
        .populate('comments.replies.user', 'name profileImageUrl')
        .sort({ createdAt: -1 });

      return res.status(200).json({
        user: targetUser,
        isFollowing: false,
        relationship: 'None',
        mutualFriends: [],
        posts: orderFeed(posts, null).map(stripViewers),
      });
    }

    const currentUser = await User.findById(currentUserId).select('following');
    if (!currentUser) return res.status(404).json({ error: 'Viewer not found' });

    const currentFollowingSet = new Set(
      (currentUser.following || []).map((id) => String(id))
    );
    const targetFollowerSet = new Set(
      (targetUser.followers || []).map((u) => String(u._id || u))
    );

    const isFollowing = currentFollowingSet.has(String(targetUserId));
    const isFollower = targetFollowerSet.has(currentUserId);

    let relationship = 'None';
    if (isFollowing && isFollower) relationship = 'Companion';
    else if (isFollowing) relationship = 'Following';
    else if (isFollower) relationship = 'Follower';

    const mutualFriends = (targetUser.followers || []).filter(
      (u) => currentFollowingSet.has(String(u._id)) && String(u._id) !== currentUserId
    );

    // FIX: return visibility-aware posts so ProfileView can render them
    const isOwner = String(targetUserId) === currentUserId;
    const postQuery = { author: targetUserId };
    if (!isOwner) postQuery.visibility = { $ne: 'private' };

    let posts = await Post.find(postQuery)
      .select('+viewers')
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl')
      .sort({ createdAt: -1 });

    if (!isOwner) {
      posts = posts.filter((p) => {
        if (p.visibility === 'public') return true;
        if (p.visibility === 'private') return false;
        if (p.visibility === 'companions') {
          return currentFollowingSet.has(String(p.author._id || p.author))
              && targetFollowerSet.has(currentUserId);
        }
        return true;
      });
    }

    return res.status(200).json({
      user: targetUser,
      isFollowing,
      relationship,
      mutualFriends,
      posts: orderFeed(posts, currentUserId).map(stripViewers),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// SUGGESTIONS
// FIX: mutual count now actually works
// ============================================================
exports.getSuggestions = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId).select('following');
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const followingSet = new Set(
      (currentUser.following || []).map((id) => String(id))
    );
    const excludedIds = [...followingSet, String(req.userId)];

    const potentialUsers = await User.find({ _id: { $nin: excludedIds } })
      .select('name occupation followers profileImageUrl')
      .limit(20);

    const suggestions = potentialUsers
      .map((u) => {
        const mutualCount = (u.followers || []).filter((f) =>
          followingSet.has(String(f))
        ).length;
        return { ...u.toObject(), mutualCount };
      })
      .sort((a, b) => b.mutualCount - a.mutualCount)
      .slice(0, 5);

    return res.status(200).json(suggestions);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// CREATE POST
// ============================================================
exports.createPost = async (req, res) => {
  try {
    const { content, visibility } = req.body;
    const allowedVisibility = ['public', 'private', 'companions'];
    const finalVisibility = allowedVisibility.includes(visibility)
      ? visibility
      : 'public';

    let mediaUrl = '';
    let mediaType = 'none';

    if (req.file) {
      const result = await uploadBufferToCloudinary(req.file.buffer, 'nexora_posts');
      mediaUrl = result.secure_url;
      if (result.resource_type === 'image') mediaType = 'image';
      else if (result.resource_type === 'video') mediaType = 'video';
      else mediaType = 'pdf';
    }

    const post = await Post.create({
      author: req.userId,
      content,
      mediaUrl,
      mediaType,
      visibility: finalVisibility,
    });

    const populated = await Post.findById(post._id).populate(
      'author',
      'name occupation profileImageUrl'
    );
    return res.status(201).json(populated);
  } catch (err) {
    console.error('CREATE POST ERROR:', err);
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// GET POSTS (single definition — removes dead code)
// ============================================================
exports.getPosts = async (req, res) => {
  try {
    const { tab } = req.query;
    const userId = req.userId;

    if (tab === 'following') {
      if (!userId) return res.status(200).json([]);
      const currentUser = await User.findById(userId).select('following');
      if (!currentUser) return res.status(404).json({ error: 'User not found' });

      const posts = await Post.find({
        author: { $in: currentUser.following },
        visibility: { $in: ['public', 'companions'] },
      })
        .select('+viewers')
        .populate('author', 'name occupation profileImageUrl')
        .populate('comments.user', 'name profileImageUrl')
        .populate('comments.replies.user', 'name profileImageUrl')
        .sort({ createdAt: -1 })
        .limit(50);

      return res.status(200).json(orderFeed(posts, userId).map(stripViewers));
    }

    if (tab === 'trending') {
      const posts = await Post.aggregate([
        { $match: { visibility: 'public' } },
        {
          $addFields: {
            engagementScore: {
              $add: [
                { $size: { $ifNull: ['$likes', []] } },
                { $size: { $ifNull: ['$comments', []] } },
                { $ifNull: ['$shares', 0] },
                { $ifNull: ['$views', 0] },
              ],
            },
          },
        },
        { $sort: { engagementScore: -1, createdAt: -1 } },
        { $limit: 50 },
      ]);

      const populated = await Post.populate(posts, [
        { path: 'author', select: 'name occupation profileImageUrl' },
        { path: 'comments.user', select: 'name profileImageUrl' },
        { path: 'comments.replies.user', select: 'name profileImageUrl' },
      ]);
      return res.status(200).json(orderFeed(populated, userId).map(stripViewers));
    }

    const posts = await Post.find({ visibility: 'public' })
      .select('+viewers')
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl')
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json(orderFeed(posts, userId).map(stripViewers));
  } catch (err) {
    console.error('Get posts error:', err);
    return res.status(500).json({ error: err.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const post = await Post.findById(id)
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const viewerId = String(req.userId);
    const authorReference = post.author?._id || post.author;
    if (!authorReference) return res.status(404).json({ error: 'Post not found' });
    const authorId = String(authorReference);
    if (post.visibility === 'private' && viewerId !== authorId) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.visibility === 'companions' && viewerId !== authorId) {
      const [viewer, author] = await Promise.all([
        User.findById(viewerId).select('following'),
        User.findById(authorId).select('followers'),
      ]);
      const followsAuthor = (viewer?.following || []).some(
        (userId) => String(userId) === authorId
      );
      const authorFollowsViewer = (author?.followers || []).some(
        (userId) => String(userId) === viewerId
      );
      if (!followsAuthor || !authorFollowsViewer) {
        return res.status(404).json({ error: 'Post not found' });
      }
    }

    return res.status(200).json(post);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// GET POSTS BY USER
// ============================================================
exports.getUserPosts = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const viewerId = String(req.userId);
    const isOwner = targetUserId === viewerId;

    const query = { author: targetUserId };
    if (!isOwner) query.visibility = { $ne: 'private' };

    const posts = await Post.find(query)
      .select('+viewers')
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl')
      .sort({ createdAt: -1 });

    if (isOwner) {
      return res.status(200).json(orderFeed(posts, viewerId).map(stripViewers));
    }

    const [viewer, author] = await Promise.all([
      User.findById(viewerId).select('following'),
      User.findById(targetUserId).select('followers'),
    ]);
    const viewerFollowingSet = new Set((viewer?.following || []).map(String));
    const authorFollowerSet = new Set((author?.followers || []).map(String));

    const filtered = posts.filter((p) => {
      if (p.visibility === 'public') return true;
      if (p.visibility === 'private') return false;
      if (p.visibility === 'companions') {
        return viewerFollowingSet.has(String(p.author._id || p.author))
            && authorFollowerSet.has(viewerId);
      }
      return true;
    });

    return res.status(200).json(orderFeed(filtered, viewerId).map(stripViewers));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// UPDATE POST VISIBILITY
// ============================================================
exports.updatePostVisibility = async (req, res) => {
  try {
    const { id } = req.params;
    const { visibility } = req.body;
    const allowed = ['public', 'private', 'companions'];
    if (!allowed.includes(visibility)) {
      return res.status(400).json({ error: 'Invalid visibility value' });
    }

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (String(post.author) !== String(req.userId)) {
      return res.status(403).json({ error: 'You can only change your own posts' });
    }

    post.visibility = visibility;
    await post.save();
    return res.status(200).json({ success: true, visibility: post.visibility });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// NOTIFICATIONS
// ============================================================
exports.getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('notifications.sender', 'name profileImageUrl')
      .select('notifications');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const sorted = [...user.notifications].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const newNotifications = sorted.filter(
      (notification) =>
        !notification.isRead || new Date(notification.createdAt).getTime() > dayAgo
    );
    const oldNotifications = sorted.filter(
      (notification) =>
        notification.isRead && new Date(notification.createdAt).getTime() <= dayAgo
    );

    return res.status(200).json({
      all: sorted,
      newNotifications,
      oldNotifications,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.markNotificationsRead = async (req, res) => {
  try {
    await User.updateOne(
      { _id: req.userId },
      { $set: { 'notifications.$[].isRead': true } }
    );
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const { settings } = req.body;
    if (!settings || typeof settings !== 'object') {
      return res.status(400).json({ error: 'settings object required' });
    }
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: { settings } },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.status(200).json({ success: true, settings: user.settings });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// ENGAGEMENT
// ============================================================
exports.incrementView = async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.markPostSeen = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const post = await Post.findByIdAndUpdate(
      id,
      { $addToSet: { viewers: req.userId } },
      { new: false }
    ).select('_id');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getPostLikers = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }
    const post = await Post.findById(req.params.id)
      .populate('likes', 'name profileImageUrl occupation')
      .select('likes');
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post.likes || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTrendingCompanies = async (req, res) => {
  try {
    const companies = await Business.aggregate([
      { $match: { status: { $in: ['Verified', 'Pending'] } } },
      { $addFields: { followerCount: { $size: { $ifNull: ['$followers', []] } } } },
      { $sort: { followerCount: -1, createdAt: -1 } },
      { $limit: 12 },
      {
        $project: {
          brandName: 1,
          legalName: 1,
          logoUrl: 1,
          businessCategory: 1,
          description: 1,
          followerCount: 1,
        },
      },
    ]);
    res.json(companies);
  } catch (err) {
    console.error('getTrendingCompanies error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getUpcomingEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: 'Published' })
      .populate('business', 'brandName logoUrl')
      .sort({ eventStart: 1 })
      .limit(10)
      .lean();
    res.json(events);
  } catch (err) {
    console.error('getUpcomingEvents error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    // FIX: reliable toggle
    const isLiked = includesId(post.likes, req.userId);
    post.likes = isLiked
      ? removeId(post.likes, req.userId)
      : [...post.likes, req.userId];

    if (!isLiked && String(post.author) !== String(req.userId)) {
      const currentUser = await User.findById(req.userId).select('name');
      await User.findByIdAndUpdate(post.author, {
        $push: {
          notifications: {
            type: 'like',
            sender: req.userId,
            message: `${currentUser.name} liked your post.`,
            targetType: 'post',
            targetId: post._id,
            isRead: false,
          },
        },
      });
    }

    await post.save();
    return res
      .status(200)
      .json({ isLiked: !isLiked, likesCount: post.likes.length });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Comment text is required' });
    }
    if (text.trim().length > 1000) {
      return res.status(400).json({ error: 'Comment text cannot exceed 1000 characters' });
    }
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    post.comments.push({ user: req.userId, text: text.trim(), likes: [], replies: [] });
    await post.save();

    const populated = await Post.findById(post._id).populate(
      'comments.user',
      'name profileImageUrl'
    ).populate('comments.replies.user', 'name profileImageUrl');
    const addedComment = populated.comments[populated.comments.length - 1];

    if (String(post.author) !== String(req.userId)) {
      const currentUser = await User.findById(req.userId).select('name');
      await User.findByIdAndUpdate(post.author, {
        $push: {
          notifications: {
            type: 'comment',
            sender: req.userId,
            message: `${currentUser.name} commented on your post.`,
            targetType: 'post',
            targetId: post._id,
            commentId: addedComment._id,
            isRead: false,
          },
        },
      });
    }

    return res
      .status(201)
      .json({ comment: addedComment, commentsCount: post.comments.length });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.toggleCommentLike = async (req, res) => {
  try {
    const { id: postId, commentId } = req.params;
    if (
      !mongoose.Types.ObjectId.isValid(postId) ||
      !mongoose.Types.ObjectId.isValid(commentId)
    ) {
      return res.status(400).json({ error: 'Invalid post or comment id' });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comment = post.comments.id(commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    const isLiked = comment.likes.some(
      (userId) => String(userId) === String(req.userId)
    );
    if (isLiked) comment.likes.pull(req.userId);
    else comment.likes.addToSet(req.userId);
    await post.save();

    let notificationError;
    if (!isLiked && String(comment.user) !== String(req.userId)) {
      try {
        const actor = await User.findById(req.userId).select('name');
        if (!actor) throw new Error('Acting user not found');
        const recipient = await User.findByIdAndUpdate(comment.user, {
          $push: {
            notifications: {
              type: 'like',
              sender: req.userId,
              message: `${actor.name} liked your comment: "${comment.text.slice(0, 100)}"`,
              targetType: 'post',
              targetId: post._id,
              commentId: comment._id,
              isRead: false,
              createdAt: new Date(),
            },
          },
        });
        if (!recipient) throw new Error('Comment author not found');
      } catch (error) {
        console.error('Comment like saved, but notification failed:', error);
        notificationError = 'The like was saved, but its notification could not be delivered.';
      }
    }

    return res.status(200).json({
      isLiked: !isLiked,
      likes: comment.likes.map(String),
      likesCount: comment.likes.length,
      ...(notificationError ? { notificationError } : {}),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.replyToComment = async (req, res) => {
  try {
    const { id: postId, commentId } = req.params;
    const text = req.body?.text;
    if (
      !mongoose.Types.ObjectId.isValid(postId) ||
      !mongoose.Types.ObjectId.isValid(commentId)
    ) {
      return res.status(400).json({ error: 'Invalid post or comment id' });
    }
    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Reply text is required' });
    }
    if (text.trim().length > 1000) {
      return res.status(400).json({ error: 'Reply cannot exceed 1000 characters' });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comment = post.comments.id(commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    comment.replies.push({ user: req.userId, text: text.trim() });
    const replyId = comment.replies[comment.replies.length - 1]._id;
    await post.save();

    let notificationError;
    if (String(comment.user) !== String(req.userId)) {
      try {
        const actor = await User.findById(req.userId).select('name');
        if (!actor) throw new Error('Acting user not found');
        const recipient = await User.findByIdAndUpdate(comment.user, {
          $push: {
            notifications: {
              type: 'comment',
              sender: req.userId,
              message: `${actor.name} replied to your comment: "${text.trim().slice(0, 100)}"`,
              targetType: 'post',
              targetId: post._id,
              commentId: comment._id,
              replyId,
              isRead: false,
              createdAt: new Date(),
            },
          },
        });
        if (!recipient) throw new Error('Comment author not found');
      } catch (error) {
        console.error('Comment reply saved, but notification failed:', error);
        notificationError = 'The reply was saved, but its notification could not be delivered.';
      }
    }

    await post.populate('comments.replies.user', 'name profileImageUrl');
    const updatedComment = post.comments.id(commentId);
    const reply = updatedComment.replies[updatedComment.replies.length - 1];
    return res.status(201).json({
      reply,
      ...(notificationError ? { notificationError } : {}),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { id: postId, commentId } = req.params;
    if (
      !mongoose.Types.ObjectId.isValid(postId) ||
      !mongoose.Types.ObjectId.isValid(commentId)
    ) {
      return res.status(400).json({ error: 'Invalid post or comment id' });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comment = post.comments.id(commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    const isCommentAuthor = String(comment.user) === String(req.userId);
    const isPostAuthor = String(post.author) === String(req.userId);
    if (!isCommentAuthor && !isPostAuthor) {
      return res.status(403).json({ error: 'You cannot delete this comment' });
    }

    post.comments.pull(commentId);
    await post.save();
    return res.status(200).json({ success: true, commentId });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteCommentReply = async (req, res) => {
  try {
    const { id: postId, commentId, replyId } = req.params;
    if (
      !mongoose.Types.ObjectId.isValid(postId) ||
      !mongoose.Types.ObjectId.isValid(commentId) ||
      !mongoose.Types.ObjectId.isValid(replyId)
    ) {
      return res.status(400).json({ error: 'Invalid post, comment, or reply id' });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const comment = post.comments.id(commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    const reply = comment.replies.id(replyId);
    if (!reply) return res.status(404).json({ error: 'Reply not found' });

    const isReplyAuthor = String(reply.user) === String(req.userId);
    const isCommentAuthor = String(comment.user) === String(req.userId);
    const isPostAuthor = String(post.author) === String(req.userId);
    if (!isReplyAuthor && !isCommentAuthor && !isPostAuthor) {
      return res.status(403).json({ error: 'You cannot delete this reply' });
    }

    comment.replies.pull(replyId);
    await post.save();
    return res.status(200).json({ success: true, replyId });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.sharePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { shares: 1 } },
      { new: true }
    );
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (String(post.author) !== String(req.userId)) {
      const currentUser = await User.findById(req.userId).select('name');
      await User.findByIdAndUpdate(post.author, {
        $push: {
          notifications: {
            type: 'share',
            sender: req.userId,
            message: `${currentUser.name} shared your post.`,
            targetType: 'post',
            targetId: post._id,
            isRead: false,
          },
        },
      });
    }

    return res.status(200).json({ sharesCount: post.shares });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.toggleSave = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const isSaved = includesId(post.saves, req.userId);
    post.saves = isSaved
      ? removeId(post.saves, req.userId)
      : [...post.saves, req.userId];

    await post.save();
    return res.status(200).json({ isSaved: !isSaved });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// JOBS
// ============================================================
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'Open' })
      .populate({ path: 'business', select: 'brandName legalName logoUrl status' })
      .populate('comments.user', 'name profileImageUrl')
      .sort({ createdAt: -1 });
    return res.status(200).json(jobs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate(
        'business',
        'brandName legalName logoUrl description website fullAddress companyEmail contactNumber status'
      )
      .populate('comments.user', 'name profileImageUrl');
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const relatedJobs = await Job.find({
      _id: { $ne: job._id },
      status: 'Open',
      $or: [{ category: job.category }, { business: job.business._id }],
    })
      .populate('business', 'brandName legalName logoUrl')
      .limit(3);

    return res.status(200).json({ job, relatedJobs });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.toggleJobLike = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const isLiked = includesId(job.likes, req.userId);
    job.likes = isLiked
      ? removeId(job.likes, req.userId)
      : [...job.likes, req.userId];

    await job.save();
    return res
      .status(200)
      .json({ isLiked: !isLiked, likesCount: job.likes.length });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.toggleJobSave = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const isSaved = includesId(job.saves, req.userId);
    job.saves = isSaved
      ? removeId(job.saves, req.userId)
      : [...job.saves, req.userId];

    await job.save();
    return res.status(200).json({ isSaved: !isSaved });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.addJobComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Comment text required' });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    job.comments.push({ user: req.userId, text: text.trim() });
    await job.save();

    const populated = await Job.findById(job._id).populate(
      'comments.user',
      'name profileImageUrl'
    );
    const added = populated.comments[populated.comments.length - 1];

    return res
      .status(201)
      .json({ comment: added, commentsCount: job.comments.length });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.shareJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { $inc: { shares: 1 } },
      { new: true }
    );
    if (!job) return res.status(404).json({ error: 'Job not found' });
    return res.status(200).json({ sharesCount: job.shares });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// STORIES
// ============================================================
exports.createStoryUploadSignature = async (req, res) => {
  try {
    const { mediaType } = req.body || {};
    if (!['image', 'video'].includes(mediaType)) {
      return res.status(400).json({ error: 'Media type must be image or video' });
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = 'nexora_stories';
    const signature = cloudinary.utils.api_sign_request(
      { folder, timestamp },
      process.env.CLOUDINARY_API_SECRET
    );

    return res.status(200).json({
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      folder,
      signature,
      timestamp,
    });
  } catch (err) {
    console.error('createStoryUploadSignature error:', err);
    return res.status(500).json({ error: 'Could not authorize story upload' });
  }
};

exports.createStory = async (req, res) => {
  try {
    const { mediaUrl, mediaType } = req.body || {};
    if (!['image', 'video'].includes(mediaType)) {
      return res.status(400).json({ error: 'Media type must be image or video' });
    }

    let parsedMediaUrl;
    try {
      parsedMediaUrl = new URL(mediaUrl);
    } catch {
      return res.status(400).json({ error: 'A valid media URL is required' });
    }
    const uploadPath = `/${process.env.CLOUDINARY_CLOUD_NAME}/${mediaType}/upload/`;
    const uploadPathIndex = parsedMediaUrl.pathname.indexOf(uploadPath);
    const uploadedAssetPath = uploadPathIndex === 0
      ? parsedMediaUrl.pathname.slice(uploadPath.length)
      : '';
    const assetPathParts = uploadedAssetPath.split('/').filter(Boolean);
    const hasStoryFolder = assetPathParts.includes('nexora_stories');
    if (
      parsedMediaUrl.protocol !== 'https:' ||
      parsedMediaUrl.hostname !== 'res.cloudinary.com' ||
      !hasStoryFolder ||
      assetPathParts.at(-1) === 'nexora_stories'
    ) {
      return res.status(400).json({ error: 'Media URL must be a Cloudinary story upload' });
    }

    const story = await Story.create({
      author: req.userId,
      mediaUrl: parsedMediaUrl.toString(),
      mediaType,
    });
    return res.status(201).json(story);
  } catch (err) {
    console.error('createStory error:', err);
    return res.status(500).json({ error: err.message || 'Story upload failed' });
  }
};

exports.getStories = async (req, res) => {
  try {
    const stories = await Story.find()
      .populate('author', 'name profileImageUrl')
      .sort({ createdAt: -1 });
    const currentUserId = String(req.userId);
    const byAuthor = new Map();

    for (const story of stories) {
      const authorId = String(story.author?._id || '');
      if (!authorId || byAuthor.has(authorId)) continue;

      byAuthor.set(authorId, {
        authorId,
        author: story.author,
        latestStoryId: story._id,
        latestMediaUrl: story.mediaUrl,
        latestMediaType: story.mediaType,
        seen: (story.viewers || []).some(
          (viewerId) => String(viewerId) === currentUserId
        ),
        createdAt: story.createdAt,
      });
    }

    return res.status(200).json(Array.from(byAuthor.values()));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getStoryById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid story id' });
    }

    const story = await Story.findById(id).populate(
      'author',
      'name profileImageUrl'
    );
    if (!story) return res.status(404).json({ error: 'Story not found' });

    const storyData = story.toObject();
    delete storyData.viewers;

    return res.status(200).json({
      ...storyData,
      seenByMe: (story.viewers || []).some(
        (viewerId) => String(viewerId) === String(req.userId)
      ),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getStoriesByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }

    const stories = await Story.find({
      author: userId,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    })
      .select('-viewers')
      .populate('author', 'name profileImageUrl')
      .sort({ createdAt: -1 });
    return res.status(200).json(stories);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// BUSINESS
// ============================================================
exports.getBusinesses = async (req, res) => {
  try {
    const filter = { status: 'Verified' };
    if (req.query.q) {
      const escaped = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { brandName: { $regex: escaped, $options: 'i' } },
        { legalName: { $regex: escaped, $options: 'i' } },
      ];
    }
    const businesses = await Business.find(filter)
      .select('brandName legalName logoUrl businessCategory fullAddress followers')
      .limit(50);
    res.json(businesses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBusinessProfile = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) return res.status(404).json({ error: 'Business not found' });
    res.json({
      ...business.toObject(),
      isFollowing: req.userId ? (business.followers || []).some((id) => String(id) === String(req.userId)) : false,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.toggleBusinessFollow = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) return res.status(404).json({ error: 'Business not found' });
    const isFollowing = (business.followers || []).some((id) => String(id) === String(req.userId));
    if (isFollowing) {
      business.followers = business.followers.filter((id) => String(id) !== String(req.userId));
    } else {
      business.followers.push(req.userId);
    }
    await business.save();
    res.json({ success: true, isFollowing: !isFollowing });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyBusiness = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) return res.status(200).json({ hasBusiness: false });
    return res.status(200).json({ hasBusiness: true, business });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// FIX: whitelist fields to prevent injection of status/owner/etc.
const ALLOWED_BUSINESS_FIELDS = [
  'accountType', 'countryOfRegistration', 'userRole',
  'legalName', 'brandName', 'registrationNumber', 'registrationDate',
  'panNumber', 'isVatRegistered', 'vatNumber', 'companyEmail',
  'contactNumber', 'website', 'logoUrl', 'establishmentYear',
  'businessCategory', 'businessSubcategory', 'industrySector',
  'description', 'employeeCount', 'companySize', 'productsServices',
  'operatingAreas',
  'country', 'province', 'district', 'municipality', 'wardNumber',
  'tole', 'buildingNumber', 'fullAddress', 'googleMapsLocation',
  'repFullName', 'repJobTitle', 'repMobile', 'repEmail',
  'repRelationship', 'idDocType', 'idDocNumber', 'idDocUrl',
  'isAuthorized', 'authLetterUrl', 'documents',
  'services', 'hiringStatus', 'lookingForRoles',
];

function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (obj[k] !== undefined) out[k] = obj[k];
  return out;
}

exports.registerBusiness = async (req, res) => {
  try {
    const userId = req.userId;
    const data = pick(req.body, ALLOWED_BUSINESS_FIELDS);

    const existing = await Business.findOne({ owner: userId });
    let business;
    if (existing) {
      business = await Business.findOneAndUpdate(
        { owner: userId },
        { $set: { ...data, isSubmitted: true, status: 'Pending' } },
        { new: true }
      );
    } else {
      const appId = `NEX-${Math.floor(10000000 + Math.random() * 90000000)}`;
      business = await Business.create({
        ...data,
        owner: userId,
        applicationId: appId,
        isSubmitted: true,
        status: 'Pending',
      });
    }
    return res.status(201).json({ success: true, business });
  } catch (err) {
    console.error('Business reg error:', err);
    return res.status(500).json({ error: err.message });
  }
};

exports.uploadBusinessDoc = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' });
    const result = await uploadBufferToCloudinary(req.file.buffer, 'nexora_profiles');
    return res.status(200).json({ url: result.secure_url });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Upload failed' });
  }
};

// ============================================================
// NETWORK
// ============================================================
exports.getNetwork = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId)
      .populate('followers', 'name occupation profileImageUrl')
      .populate('following', 'name occupation profileImageUrl');
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const followerIds = new Set(currentUser.followers.map((u) => String(u._id)));
    const companions = currentUser.following.filter((u) =>
      followerIds.has(String(u._id))
    );

    const followingIdSet = new Set(currentUser.following.map((u) => String(u._id)));
    const excludedIds = [...followingIdSet, String(req.userId)];

    const potential = await User.find({ _id: { $nin: excludedIds } })
      .select('name occupation followers profileImageUrl')
      .limit(10);

    const suggestions = potential
      .map((u) => {
        const mutualCount = (u.followers || []).filter((f) =>
          followingIdSet.has(String(f))
        ).length;
        return { ...u.toObject(), mutualCount };
      })
      .sort((a, b) => b.mutualCount - a.mutualCount);

    return res.status(200).json({
      followers: currentUser.followers,
      following: currentUser.following,
      companions,
      suggestions,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// APPLICATIONS
// ============================================================
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.userId })
      .populate({
        path: 'job',
        select: 'title type location workType salary stipend status createdAt business',
        populate: {
          path: 'business',
          select: 'brandName legalName logoUrl district',
        },
      })
      .sort({ createdAt: -1 })
      .lean();
    return res.status(200).json(apps.filter((a) => a.job));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getMySavedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ saves: req.userId })
      .select('+viewers')
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl')
      .sort({ createdAt: -1 })
      .lean();
    return res.status(200).json(orderFeed(posts, req.userId).map(stripViewers));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// JOB APPLICATION SUBMIT (with Open check)
// ============================================================
exports.submitApplication = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.userId;
    const data = req.body;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.status !== 'Open') {
      return res.status(400).json({ error: 'This job is no longer accepting applications' });
    }

    const existing = await Application.findOne({ job: jobId, applicant: userId });
    if (existing) {
      return res.status(400).json({ error: 'You have already applied for this job.' });
    }

    const application = await Application.create({
      ...data,
      job: jobId,
      applicant: userId,
      business: job.business,
    });

    return res.status(201).json({ success: true, application });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};





// ============================================================
// EDIT POST (content + optional visibility)
// ============================================================
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, visibility } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (String(post.author) !== String(req.userId)) {
      return res.status(403).json({ error: 'You can only edit your own posts' });
    }

    if (content !== undefined) {
      if (typeof content !== 'string' || !content.trim()) {
        return res.status(400).json({ error: 'Post content cannot be empty' });
      }
      post.content = content.trim();
    }

    if (visibility !== undefined) {
      const allowed = ['public', 'private', 'companions'];
      if (!allowed.includes(visibility)) {
        return res.status(400).json({ error: 'Invalid visibility value' });
      }
      post.visibility = visibility;
    }

    await post.save();

    const populated = await Post.findById(post._id)
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name profileImageUrl')
      .populate('comments.replies.user', 'name profileImageUrl');

    return res.status(200).json(populated);
  } catch (err) {
    console.error('updatePost error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// ============================================================
// DELETE POST (and its media from Cloudinary)
// ============================================================
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid post id' });
    }

    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (String(post.author) !== String(req.userId)) {
      return res.status(403).json({ error: 'You can only delete your own posts' });
    }

    // Try to clean up Cloudinary media (best-effort, don't fail the request)
    if (post.mediaUrl) {
      try {
        const parts = post.mediaUrl.split('/');
        const filename = parts[parts.length - 1];
        const publicId = filename.split('.')[0];
        const folder = post.mediaType === 'video' ? 'nexora_posts' : 'nexora_posts';
        await cloudinary.uploader.destroy(`${folder}/${publicId}`, {
          resource_type: post.mediaType === 'video' ? 'video' : 'image',
        });
      } catch (e) {
        console.warn('Cloudinary cleanup skipped:', e.message);
      }
    }

    await Post.findByIdAndDelete(id);

    return res.status(200).json({ success: true, deletedId: id });
  } catch (err) {
    console.error('deletePost error:', err);
    return res.status(500).json({ error: err.message });
  }
};


exports.markStorySeen = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid story id' });
    }

    const story = await Story.findByIdAndUpdate(
      id,
      { $addToSet: { viewers: req.userId } },
      { new: true }
    );
    if (!story) return res.status(404).json({ error: 'Story not found' });
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};