const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    isAdmin: { type: Boolean, default: false }, // <-- ADD THIS
    isBlocked: { type: Boolean, default: false }, // <-- ADD THIS
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    gender: { type: String, enum: ['Male', 'Female', 'Other', ''] },
    dob: { type: Date },
    address: { type: String, trim: true },
    education: { type: String, trim: true },
    occupation: { type: String, trim: true },
    skills: [{ type: String }],
    company: { type: String, trim: true },
    website: { type: String, trim: true },
    referralCode: { type: String, trim: true, unique: true }, // Make unique
    isVerified: { type: Boolean, default: false },
    
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    notifications: [{
      type: { type: String, enum: ['follow', 'like', 'comment', 'share', 'suggestion'] },
      sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      message: String,
      isRead: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now }
    }],

    settings: {
      notifications: {
        suggestions: { type: Boolean, default: true },
        likes: { type: Boolean, default: true },
        comments: { type: Boolean, default: true },
        shares: { type: Boolean, default: true },
        newFollowers: { type: Boolean, default: true },
      }
    },
    
    // --- NEW: COINS ---
    coins: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);