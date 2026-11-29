const User = require('../models/User');
const Post = require('../models/Post');
const Application = require('../models/Application');
const cloudinary = require('cloudinary').v2;
const Business = require('../models/Business');
const Story = require('../models/Story'); 
const Job = require('../models/Job'); 

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- 1. FOLLOW / UNFOLLOW ---
exports.toggleFollow = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.userId;

    if (targetUserId === currentUserId) return res.status(400).json({ error: "You can't follow yourself" });

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      // Unfollow
      currentUser.following.pull(targetUserId);
      targetUser.followers.pull(currentUserId);
    } else {
      // Follow
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);
      
      if (targetUser.settings?.notifications?.newFollowers !== false) {
        targetUser.notifications.push({
          type: 'follow',
          sender: currentUserId,
          message: `${currentUser.name} started following you.`
        });
      }
    }

    await currentUser.save();
    await targetUser.save();

    res.status(200).json({ success: true, isFollowing: !isFollowing });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- 2. GET USER PROFILE WITH MUTUAL FRIENDS ---
exports.getUserProfile = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.userId; // Assuming auth middleware

    const targetUser = await User.findById(targetUserId)
      .select('-password -notifications')
      .populate('followers', 'name occupation')
      .populate('following', 'name occupation');

    const currentUser = await User.findById(currentUserId);
    if (!targetUser) return res.status(404).json({ error: 'User not found' });

    // Calculate Mutual Friends
    const currentFollowing = currentUser.following.map(id => id.toString());
    const targetFollowers = targetUser.followers.map(user => user._id.toString());
    const mutualFriends = targetUser.followers.filter(user => 
      currentFollowing.includes(user._id.toString()) && user._id.toString() !== currentUserId
    );

    // Relationship Status
    const isFollowing = currentFollowing.includes(targetUserId);
    const isFollower = targetUser.following.some(user => user._id.toString() === currentUserId); // Do they follow me?
    let relationship = 'None';
    if (isFollowing && isFollower) relationship = 'Companion';
    else if (isFollowing) relationship = 'Following';
    else if (isFollower) relationship = 'Follower';

    res.status(200).json({
      user: targetUser,
      isFollowing,
      relationship,
      mutualFriends
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- 3. GET SUGGESTIONS (Mutual Friends Algorithm) ---
exports.getSuggestions = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId).populate('following');
    
    // Get IDs of people I already follow + myself
    const excludedIds = [...currentUser.following.map(u => u._id.toString()), req.userId];

    // Find users I don't follow
    const potentialUsers = await User.find({ _id: { $nin: excludedIds } })
      .select('name occupation followers')
      .limit(20);

    // Sort by number of mutual connections
    const suggestions = potentialUsers.map(user => {
      const mutuals = user.followers.filter(f => currentUser.following.includes(f));
      return { ...user.toObject(), mutualCount: mutuals.length };
    }).sort((a, b) => b.mutualCount - a.mutualCount).slice(0, 5);

    res.status(200).json(suggestions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- 4. CREATE POST (With Cloudinary Upload) ---
// exports.createPost = async (req, res) => {
//   try {
//     const { content } = req.body;
//     let mediaUrl = '';
//     let mediaType = 'none';

//     if (req.file) {
//       // Upload to Cloudinary using a Promise wrapper for memory storage
//       const result = await new Promise((resolve, reject) => {
//         const uploadStream = cloudinary.uploader.upload_stream(
//           { resource_type: 'auto', folder: 'nexora_posts' },
//           (error, result) => {
//             if (error) reject(error);
//             else resolve(result);
//           }
//         );
//         uploadStream.end(req.file.buffer);
//       });

//       mediaUrl = result.secure_url;
//       // Determine media type
//       if (result.resource_type === 'image') mediaType = 'image';
//       else if (result.resource_type === 'video') mediaType = 'video';
//       else mediaType = 'pdf';
//     }

//     const post = await Post.create({
//       author: req.userId,
//       content,
//       mediaUrl,
//       mediaType
//     });

//     const populatedPost = await Post.findById(post._id).populate('author', 'name occupation');

//     res.status(201).json(populatedPost);
//   } catch (err) {
//   console.error("CREATE POST ERROR:", err);
//   res.status(500).json({ error: err.message });
// }
// };
// --- 4. CREATE POST (With Cloudinary Upload) ---
exports.createPost = async (req, res) => {
  try {
    const { content, visibility } = req.body;

    const allowedVisibility = ['public', 'private', 'companions'];
    const finalVisibility = allowedVisibility.includes(visibility) ? visibility : 'public';

    let mediaUrl = '';
    let mediaType = 'none';

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { resource_type: 'auto', folder: 'nexora_posts' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(req.file.buffer);
      });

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
      visibility: finalVisibility, // ✅ save it
    });

    const populatedPost = await Post.findById(post._id).populate('author', 'name occupation profileImageUrl');

    res.status(201).json(populatedPost);
  } catch (err) {
    console.error("CREATE POST ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// --- 5. GET ALL POSTS (Feed) ---
// exports.getPosts = async (req, res) => {
//   try {
//     const posts = await Post.find()
//       .populate('author', 'name occupation')
//       .populate('comments.user', 'name')
//       .sort({ createdAt: -1 });
//     res.status(200).json(posts);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
// --- GET POSTS (With Tabs Logic + Visibility) ---
exports.getPosts = async (req, res) => {
  try {
    const { tab } = req.query;
    const userId = req.userId;

    // Following tab — public + companions only
    if (tab === 'following') {
      const currentUser = await User.findById(userId).select('following');
      const posts = await Post.find({
        author: { $in: currentUser.following },
        visibility: { $in: ['public', 'companions'] },
      })
        .populate('author', 'name occupation profileImageUrl')
        .populate('comments.user', 'name')
        .sort({ createdAt: -1 })
        .limit(50);
      return res.status(200).json(posts);
    }

    // Trending — public only
    if (tab === 'trending') {
      const posts = await Post.aggregate([
        { $match: { visibility: 'public' } },   // ✅ KEY FILTER
        // ... rest
      ]);
      return res.status(200).json(posts);
    }

    // For You — public only
    const posts = await Post.find({ visibility: 'public' })   // ✅ KEY FILTER
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name')
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ... existing imports (User, Post, cloudinary)

// --- GET POSTS BY USER ID ---
// exports.getUserPosts = async (req, res) => {
//   try {
//     const posts = await Post.find({ author: req.params.id })
//       .populate('author', 'name occupation')
//       .populate('comments.user', 'name')
//       .sort({ createdAt: -1 });
//     res.status(200).json(posts);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
// --- GET POSTS BY USER ID (Visibility-aware) ---
exports.getUserPosts = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const viewerId = req.userId;
    const isOwner = String(targetUserId) === String(viewerId);

    const query = { author: targetUserId };

    // Non-owners never see private posts
    if (!isOwner) {
      query.visibility = { $ne: 'private' };
    }

    const posts = await Post.find(query)
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name')
      .sort({ createdAt: -1 });

    // Companions check: is viewer a mutual follower of author?
    if (!isOwner) {
      const [viewer, author] = await Promise.all([
        User.findById(viewerId).select('following'),
        User.findById(targetUserId).select('followers'),
      ]);

      const viewerFollowing = (viewer?.following || []).map(String);
      const authorFollowers = (author?.followers || []).map(String);

      const filtered = posts.filter((p) => {
        if (p.visibility === 'public') return true;
        if (p.visibility === 'private') return false; // not owner
        if (p.visibility === 'companions') {
          // Mutual follow = companion
          return viewerFollowing.includes(String(p.author._id))
              && authorFollowers.includes(String(viewerId));
        }
        return true;
      });

      return res.status(200).json(filtered);
    }

    // Owner sees everything (including private)
    return res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// --- UPDATE POST VISIBILITY (Owner only) ---
// exports.updatePostVisibility = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { visibility } = req.body;

//     const allowed = ['public', 'private', 'companions'];
//     if (!allowed.includes(visibility)) {
//       return res.status(400).json({ error: 'Invalid visibility value' });
//     }

//     const post = await Post.findById(id);
//     if (!post) return res.status(404).json({ error: 'Post not found' });

//     if (String(post.author) !== String(req.userId)) {
//       return res.status(403).json({ error: 'You can only change visibility of your own posts' });
//     }

//     post.visibility = visibility;
//     await post.save();

//     res.status(200).json({ success: true, visibility: post.visibility });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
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
      return res.status(403).json({ error: 'You can only change visibility of your own posts' });
    }

    post.visibility = visibility;
    await post.save();

    res.status(200).json({ success: true, visibility: post.visibility });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// --- GET MY NOTIFICATIONS ---
exports.getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('notifications.sender', 'name')
      .select('notifications');
      
    // Sort notifications newest first
    const sorted = user.notifications.sort((a, b) => b.createdAt - a.createdAt);
    res.status(200).json(sorted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- MARK NOTIFICATIONS AS READ ---
exports.markNotificationsRead = async (req, res) => {
  try {
    await User.updateOne(
      { _id: req.userId },
      { $set: { "notifications.$[].isRead": true } }
    );
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- UPDATE SETTINGS ---
exports.updateSettings = async (req, res) => {
  try {
    const { settings } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: { settings } },
      { new: true }
    );
    res.status(200).json({ success: true, settings: user.settings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ... existing imports ...

// --- GET POSTS (With Tabs Logic) ---
exports.getPosts = async (req, res) => {
  try {
    const { tab } = req.query; // 'foryou', 'following', 'trending'
    const userId = req.userId; // Provided by auth middleware

    let query = {};

    // 1. Following Tab: Only show posts from people the user follows
    if (tab === 'following') {
      const currentUser = await User.findById(userId).select('following');
      if (!currentUser) return res.status(404).json({ error: 'User not found' });
      
      query = { author: { $in: currentUser.following } };
    }

    // 2. Trending Tab: Sort by most likes + comments + shares + views
    if (tab === 'trending') {
      // We use an aggregation pipeline to calculate total engagement
      const posts = await Post.aggregate([
        {
          $addFields: {
            engagementScore: {
              $add: [
                { $size: { $ifNull: ["$likes", []] } },
                { $size: { $ifNull: ["$comments", []] } },
                { $ifNull: ["$shares", 0] },
                { $ifNull: ["$views", 0] }
              ]
            }
          }
        },
        { $sort: { engagementScore: -1, createdAt: -1 } }, // Sort by score first, then newest
        { $limit: 50 }
      ]);

      // Populate author and comments for the aggregated results
      const populatedPosts = await Post.populate(posts, [
        { path: 'author', select: 'name occupation' },
        { path: 'comments.user', select: 'name' }
      ]);

      return res.status(200).json(populatedPosts);
    }

    // 3. For You Tab (Default): Show all posts sorted by newest
    const posts = await Post.find(query)
      .populate('author', 'name occupation')
      .populate('comments.user', 'name')
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(posts);
  } catch (err) {
    console.error('Get posts error:', err);
    res.status(500).json({ error: err.message });
  }
};

// --- ADD NEW: INCREMENT VIEW (Optional, for better trending) ---
exports.incrementView = async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const isLiked = post.likes.includes(req.userId);

    if (isLiked) {
      post.likes.pull(req.userId);
    } else {
      post.likes.push(req.userId);
      
      // Add notification to post author (if not liking own post)
      if (post.author.toString() !== req.userId.toString()) {
        const currentUser = await User.findById(req.userId);
        await User.findByIdAndUpdate(post.author, {
          $push: {
            notifications: {
              type: 'like',
              sender: req.userId,
              message: `${currentUser.name} liked your post.`,
              isRead: false
            }
          }
        });
      }
    }

    await post.save();
    res.status(200).json({ isLiked: !isLiked, likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- ADD COMMENT ---
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Comment text is required' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const newComment = {
      user: req.userId,
      text: text,
      createdAt: new Date()
    };

    post.comments.push(newComment);
    await post.save();

    // Populate user info for the new comment to send back to frontend
    const populatedPost = await Post.findById(post._id).populate('comments.user', 'name');
    const addedComment = populatedPost.comments[populatedPost.comments.length - 1];

    // Notify post author
    if (post.author.toString() !== req.userId.toString()) {
      const currentUser = await User.findById(req.userId);
      await User.findByIdAndUpdate(post.author, {
        $push: {
          notifications: {
            type: 'comment',
            sender: req.userId,
            message: `${currentUser.name} commented on your post.`,
            isRead: false
          }
        }
      });
    }

    res.status(201).json({ comment: addedComment, commentsCount: post.comments.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- SHARE POST ---
exports.sharePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    post.shares += 1;
    await post.save();

    // Notify post author
    if (post.author.toString() !== req.userId.toString()) {
      const currentUser = await User.findById(req.userId);
      await User.findByIdAndUpdate(post.author, {
        $push: {
          notifications: {
            type: 'share',
            sender: req.userId,
            message: `${currentUser.name} shared your post.`,
            isRead: false
          }
        }
      });
    }

    res.status(200).json({ sharesCount: post.shares });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- TOGGLE SAVE (Bookmark) ---
exports.toggleSave = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const isSaved = post.saves.includes(req.userId);

    if (isSaved) {
      post.saves.pull(req.userId);
    } else {
      post.saves.push(req.userId);
    }

    await post.save();
    res.status(200).json({ isSaved: !isSaved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// --- GET ALL JOBS (For Users to Browse) ---
exports.getAllJobs = async (req, res) => {
  try {
    // Import Job and Business models at the top of the file if not already done
    const Job = require('../models/Job');
    const Business = require('../models/Business');

    // Fetch jobs and populate the business details
    const jobs = await Job.find({ status: 'Open' })
      .populate({
        path: 'business',
        select: 'brandName legalName logoUrl status'
      })
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- GET SINGLE JOB DETAILS (With Related Jobs) ---
exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('business', 'brandName legalName logoUrl description website fullAddress companyEmail contactNumber status')
      .populate('comments.user', 'name');

    if (!job) return res.status(404).json({ error: 'Job not found' });

    // Fetch Related Jobs (same category or same business, excluding current job)
    const relatedJobs = await Job.find({
      _id: { $ne: job._id },
      status: 'Open',
      $or: [
        { category: job.category },
        { business: job.business._id }
      ]
    })
    .populate('business', 'brandName legalName logoUrl')
    .limit(3);

    res.status(200).json({ job, relatedJobs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- TOGGLE JOB LIKE ---
exports.toggleJobLike = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const isLiked = job.likes.includes(req.userId);
    if (isLiked) {
      job.likes.pull(req.userId);
    } else {
      job.likes.push(req.userId);
    }
    await job.save();
    res.status(200).json({ isLiked: !isLiked, likesCount: job.likes.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- TOGGLE JOB SAVE ---
exports.toggleJobSave = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const isSaved = job.saves.includes(req.userId);
    if (isSaved) {
      job.saves.pull(req.userId);
    } else {
      job.saves.push(req.userId);
    }
    await job.save();
    res.status(200).json({ isSaved: !isSaved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- ADD JOB COMMENT ---
exports.addJobComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Comment text required' });

    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    job.comments.push({ user: req.userId, text });
    await job.save();

    // Populate the new comment to send back
    const populatedJob = await Job.findById(job._id).populate('comments.user', 'name');
    const addedComment = populatedJob.comments[populatedJob.comments.length - 1];

    res.status(201).json({ comment: addedComment, commentsCount: job.comments.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- SHARE JOB ---
exports.shareJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, { $inc: { shares: 1 } }, { new: true });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.status(200).json({ sharesCount: job.shares });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// --- CREATE STORY ---
exports.createStory = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Media is required' });

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto', folder: 'nexora_stories' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(req.file.buffer);
    });

    const story = await Story.create({
      author: req.userId,
      mediaUrl: result.secure_url,
      mediaType: result.resource_type === 'video' ? 'video' : 'image'
    });

    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- GET ACTIVE STORIES ---
exports.getStories = async (req, res) => {
  try {
    const stories = await Story.find()
      .populate('author', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json(stories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- GET BUSINESS STATUS ---
exports.getMyBusiness = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.userId });
    if (!business) return res.status(200).json({ hasBusiness: false });
    
    res.status(200).json({ hasBusiness: true, business });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- SUBMIT JOB APPLICATION ---
exports.submitApplication = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.userId;
    const data = req.body;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    // Check if already applied
    const existingApp = await Application.findOne({ job: jobId, applicant: userId });
    if (existingApp) return res.status(400).json({ error: 'You have already applied for this job.' });

    const application = await Application.create({
      ...data,
      job: jobId,
      applicant: userId,
      business: job.business
    });

    res.status(201).json({ success: true, application });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// --- SUBMIT BUSINESS APPLICATION ---
exports.registerBusiness = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.userId;

    // Generate an Application ID (e.g., NEX-12345678)
    const appId = `NEX-${Math.floor(10000000 + Math.random() * 90000000)}`;

    // Check if user already has a business
    let business = await Business.findOne({ owner: userId });
    
    if (business) {
      // Update existing draft
      business = await Business.findOneAndUpdate({ owner: userId }, { ...data, isSubmitted: true, status: 'Pending' }, { new: true });
    } else {
      // Create new
      business = await Business.create({
        ...data,
        owner: userId,
        applicationId: appId,
        isSubmitted: true,
        status: 'Pending'
      });
    }

    res.status(201).json({ success: true, business });
  } catch (err) {
    console.error('Business reg error:', err);
    res.status(500).json({ error: err.message });
  }
};

// --- UPLOAD BUSINESS DOCUMENT (To Cloudinary) ---
// In server/controllers/socialController.js

exports.uploadBusinessDoc = async (req, res) => {
  try {
    if (!req.file) {
      console.error('Upload Error: No file provided');
      return res.status(400).json({ error: 'No file provided' });
    }

    console.log('Uploading file:', req.file.originalname, 'Size:', req.file.size);

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto', folder: 'nexora_profiles' }, // Changed folder for profiles
        (error, result) => {
          if (error) {
            console.error('Cloudinary Error:', error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
      uploadStream.end(req.file.buffer);
    });

    console.log('Upload successful:', result.secure_url);
    res.status(200).json({ url: result.secure_url });
  } catch (err) {
    console.error('Upload API Error:', err.message);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
};




// --- GET NETWORK (Followers, Following, Companions, Suggestions) ---
exports.getNetwork = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId)
      .populate('followers', 'name occupation')
      .populate('following', 'name occupation');

    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const followers = currentUser.followers;
    const following = currentUser.following;

    // Companions = Users who are in BOTH followers and following
    const companionIds = new Set(followers.map(f => f._id.toString()));
    const companions = following.filter(f => companionIds.has(f._id.toString()));

    // Suggestions = Users I don't follow (for the bottom of Companions tab)
    const followingIds = following.map(f => f._id.toString());
    const excludedIds = [...followingIds, req.userId];
    
    // We reuse the existing getSuggestions logic but inline it for speed
    const potentialUsers = await User.find({ _id: { $nin: excludedIds } })
      .select('name occupation followers')
      .limit(10);

    const suggestions = potentialUsers.map(user => {
      const mutuals = user.followers.filter(f => currentUser.following.includes(f));
      return { ...user.toObject(), mutualCount: mutuals.length };
    }).sort((a, b) => b.mutualCount - a.mutualCount);

    res.status(200).json({ followers, following, companions, suggestions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// --- GET MY APPLICATIONS (jobs I applied to) ---
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.userId })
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

    // Filter out applications whose job was deleted
    const valid = applications.filter((a) => a.job);

    res.status(200).json(valid);
  } catch (err) {
    console.error('getMyApplications error:', err);
    res.status(500).json({ error: err.message });
  }
};
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.userId })
      .populate({ path: 'job', populate: { path: 'business', select: 'brandName legalName logoUrl' } })
      .sort({ createdAt: -1 }).lean();
    res.json(apps.filter(a => a.job));
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.getMySavedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ saves: req.userId })
      .populate('author', 'name profileImageUrl').sort({ createdAt: -1 }).lean();
    res.json(posts);
  } catch (e) { res.status(500).json({ error: e.message }); }
};
// --- GET MY SAVED POSTS (posts I bookmarked) ---
exports.getMySavedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ saves: req.userId })
      .populate('author', 'name occupation profileImageUrl')
      .populate('comments.user', 'name')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(posts);
  } catch (err) {
    console.error('getMySavedPosts error:', err);
    res.status(500).json({ error: err.message });
  }
};