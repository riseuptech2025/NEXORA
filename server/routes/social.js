const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getMyBusiness, registerBusiness, uploadBusinessDoc, getJobDetails,
   toggleJobLike,submitApplication, toggleJobSave, addJobComment, shareJob, createStory, getStories, getNetwork ,getMyApplications,
  getMySavedPosts, } = require('../controllers/socialController');
const { getBusinessDashboard, createJob, deleteJob, updateApplicationStatus } = require('../controllers/businessController');
const { 
  toggleFollow, getUserProfile, getSuggestions, 
  createPost, getPosts, getUserPosts,
  getNotifications, markNotificationsRead, updateSettings,
  incrementView, toggleLike, addComment, sharePost, toggleSave,  getAllJobs, updatePostVisibility
} = require('../controllers/socialController');
const { requireAuth } = require('../middleware/auth');
const socialController = require('../controllers/socialController');
const upload = multer({ storage: multer.memoryStorage() });

router.post('/follow/:id', requireAuth, toggleFollow);
router.get('/user/:id', requireAuth, getUserProfile);
router.get('/suggestions', requireAuth, getSuggestions);

router.post('/posts', requireAuth, upload.single('media'), createPost);
router.put('/posts/:id/view', requireAuth, incrementView); // <-- Add this
router.get('/posts', requireAuth, getPosts);
router.get('/posts/user/:id', requireAuth, getUserPosts); // <-- New

router.get('/notifications', requireAuth, getNotifications); // <-- New
router.put('/notifications/read', requireAuth, markNotificationsRead); // <-- New
router.put('/settings', requireAuth, updateSettings); // <-- New

// Post Interactions
router.put('/posts/:id/like', requireAuth, toggleLike);        // Like/Unlike
router.post('/posts/:id/comment', requireAuth, addComment);    // Add Comment
router.put('/posts/:id/share', requireAuth, sharePost);        // Share
router.put('/posts/:id/save', requireAuth, toggleSave);        // Save/Bookmark
router.put('/posts/:id/view', requireAuth, incrementView); 

// Business Routes
router.get('/business/my', requireAuth, getMyBusiness);
router.post('/business/register', requireAuth, registerBusiness);
router.post('/business/upload', requireAuth, upload.single('file'), uploadBusinessDoc);

router.post('/jobs/:jobId/apply', requireAuth, submitApplication);

// Business Dashboard Routes
router.get('/business/dashboard', requireAuth, getBusinessDashboard);
router.post('/business/jobs', requireAuth, createJob);
router.delete('/business/jobs/:id', requireAuth, deleteJob);
router.put('/business/applications/:id', requireAuth, updateApplicationStatus);
router.get('/jobs', requireAuth, getAllJobs); // <-- Now this will work
// Jobs & Stories
router.get('/jobs/:id', requireAuth, getJobDetails);
router.post('/stories', requireAuth, upload.single('media'), createStory);
router.get('/jobs/:id', requireAuth, getJobDetails);
router.put('/jobs/:id/like', requireAuth, toggleJobLike);
router.put('/jobs/:id/save', requireAuth, toggleJobSave);
router.post('/jobs/:id/comment', requireAuth, addJobComment);
router.put('/jobs/:id/share', requireAuth, shareJob);
router.get('/stories', requireAuth, getStories);
// router.patch('/posts/:id/visibility', requireAuth, updatePostVisibility);
router.patch('/posts/:id/visibility', requireAuth, socialController.updatePostVisibility);
router.get('/network', requireAuth, getNetwork);
router.get('/posts/saved/my', requireAuth, getMySavedPosts);   // MUST be before /posts/:id-style catch-alls
router.get('/applications/my', requireAuth, getMyApplications);
module.exports = router;