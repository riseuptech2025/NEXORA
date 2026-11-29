const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { randomInt } = require('crypto');
const User = require('../models/User');

// ==========================================
// HELPER: GENERATE UNIQUE REFERRAL CODE
// ==========================================
async function generateReferralCode() {
  let isUnique = false;
  let code = '';
  
  while (!isUnique) {
    const suffix = randomInt(0x1000000).toString(16).padStart(6, '0').toUpperCase();
    code = `NEX-${suffix}`;
    
    const existingUser = await User.findOne({ referralCode: code });
    if (!existingUser) {
      isUnique = true;
    }
  }
  
  return code;
}

// Helper to generate JWT
function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// --- Nodemailer Setup ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ==========================================
// 1. REQUEST OTP
// ==========================================
exports.requestOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(`[TEST MODE] OTP for ${email}: ${otp}`);
      return res.status(200).json({ success: true, message: 'OTP logged to console (No email credentials set)' });
    }

    const mailOptions = {
      from: `"Nexora" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Nexora Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; text-align: center; border: 1px solid #e0e0e0; border-radius: 10px;">
          <h2 style="color: #00A3FF;">Welcome to Nexora!</h2>
          <p style="color: #333; font-size: 16px;">Please use the following 6-digit code to verify your email address:</p>
          <div style="background-color: #f4f7fe; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h1 style="color: #031A4A; letter-spacing: 5px; margin: 0; font-size: 32px;">${otp}</h1>
          </div>
          <p style="color: #888; font-size: 12px;">This code will expire in 10 minutes.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ OTP sent to ${email}`);
    res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    console.error('❌ Email error:', err.message);
    const fallbackOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`[FALLBACK OTP] Use this to test: ${fallbackOtp}`);
    res.status(200).json({ success: true, message: 'Email failed, check backend console for OTP' });
  }
};

// ==========================================
// 2. SIGNUP
// ==========================================
exports.signup = async (req, res) => {
  try {
    const {
      name, email, password, 
      gender, dob, address, 
      education, occupation, skills, company, website, 
      referralCode, // This is the code the NEW user typed
    } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    
    // 1. Generate a completely NEW and UNIQUE code for this user
    const newUserReferralCode = await generateReferralCode();
    
    // 2. Create User in MongoDB (New user starts with 0 coins)
    const user = await User.create({ 
      name, 
      email: email.toLowerCase(), 
      password: hashed,
      gender: gender || undefined, 
      dob: dob || undefined, 
      address: address || undefined,
      education: education || undefined, 
      occupation: occupation || undefined, 
      skills: Array.isArray(skills) ? skills : [], 
      company: company || undefined, 
      website: website || undefined,
      referralCode: newUserReferralCode, 
      isVerified: true,
      coins: 0 // New user gets NO coins
    });

    // ==========================================
    // 3. REFERRAL REWARD LOGIC (Only referrer gets coins)
    // ==========================================
    const submittedReferralCode = typeof referralCode === 'string'
      ? referralCode.trim().toUpperCase()
      : '';

    if (submittedReferralCode) {
      // Find the person who owns the code (The Referrer)
      const referrer = await User.findOneAndUpdate(
        { referralCode: submittedReferralCode },
        {
          $inc: { coins: 5 }, // <-- ONLY the referrer gets +5 coins
          $push: {
            notifications: {
              type: 'suggestion',
              sender: user._id,
              message: `You earned 5 coins for referring ${user.name}!`,
              isRead: false,
              createdAt: new Date(),
            },
          },
        },
        { new: true } 
      );

      // Note: We DO NOT reward the new user (`user.coins += 5`) anymore.
      // The new user simply gets an account with 0 coins.
    }

    // 4. Return FULL user object to frontend
    return res.status(201).json({
      token: signToken(user._id.toString()),
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        education: user.education,
        occupation: user.occupation,
        skills: user.skills,
        company: user.company,
        website: user.website,
        referralCode: user.referralCode, 
        coins: user.coins, // Will be 0 for new user
        createdAt: user.createdAt,
        followers: user.followers || [], 
        following: user.following || [], 
        settings: user.settings            
      },
    });
  } catch (err) {
    console.error('❌ Signup error:', err);
    return res.status(500).json({ error: err.message || 'Server error during signup' });
  }
};

// ==========================================
// 3. LOGIN
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    return res.status(200).json({
      token: signToken(user._id.toString()),
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        education: user.education,
        occupation: user.occupation,
        skills: user.skills,
        company: user.company,
        website: user.website,
        referralCode: user.referralCode,
        coins: user.coins,
        createdAt: user.createdAt,
        followers: user.followers || [], 
        following: user.following || [], 
        settings: user.settings            
      },
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    return res.status(500).json({ error: 'Server error during login' });
  }
};

// ==========================================
// 4. GET ME (Verify Token)
// ==========================================
exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(401).json({ error: 'User not found' });

    // Return ALL fields
    return res.status(200).json({
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        education: user.education,
        occupation: user.occupation,
        skills: user.skills,
        company: user.company,
        website: user.website,
        referralCode: user.referralCode,
        coins: user.coins,
        createdAt: user.createdAt,
        followers: user.followers || [], 
        following: user.following || [], 
        settings: user.settings,
        
        // ADD THESE (Crucial for persistence):
        mobile: user.mobile,
        profileImageUrl: user.profileImageUrl,
        linkedinUrl: user.linkedinUrl,
        githubUrl: user.githubUrl,
        bio: user.bio
      },
    });
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
};

// ==========================================
// 5. SEARCH USERS
// ==========================================
exports.searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(200).json({ users: [] });

    const users = await User.find({ 
      name: { $regex: q, $options: 'i' } 
    })
    .select('name email occupation address skills company education website')
    .limit(5);

    res.status(200).json({ users });
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Search failed' });
  }
};

// ==========================================
// 6. GET USER PROFILE
// ==========================================
// exports.getUserProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ error: 'User not found' });

//     res.status(200).json({
//       user: { 
//         id: user._id, 
//         name: user.name, 
//         email: user.email,
//         gender: user.gender,
//         dob: user.dob,
//         address: user.address,
//         education: user.education,
//         occupation: user.occupation,
//         skills: user.skills,
//         company: user.company,
//         website: user.website,
//         referralCode: user.referralCode,
//         coins: user.coins, 
//         createdAt: user.createdAt,
//         followers: user.followers || [],
//         following: user.following || [],
//         settings: user.settings
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// };

// exports.getUserProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select('-password -notifications');
//     if (!user) return res.status(404).json({ error: 'User not found' });

//     // Fetch their posts
//     const posts = await Post.find({ author: user._id })
//       .populate('comments.user', 'name')
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       user: { ...user._doc, id: user._id }, // Return all user fields
//       posts, // Send posts to frontend
//     });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
// --- GET USER PROFILE (single source of truth) ---
exports.getUserProfile = async (req, res) => {
  try {
    const targetId = req.params.id;
    const viewerId = req.userId;

    const user = await User.findById(targetId).select('-password -notifications');
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Visibility-aware posts
    const isOwner = String(targetId) === String(viewerId);
    const query = { author: targetId };
    if (!isOwner) query.visibility = { $ne: 'private' };

    let posts = await Post.find(query)
      .populate('comments.user', 'name')
      .sort({ createdAt: -1 });

    if (!isOwner) {
      const [viewer, author] = await Promise.all([
        User.findById(viewerId).select('following'),
        User.findById(targetId).select('followers'),
      ]);
      const viewerFollowing = (viewer?.following || []).map(String);
      const authorFollowers = (author?.followers || []).map(String);

      posts = posts.filter((p) => {
        if (p.visibility === 'public') return true;
        if (p.visibility === 'private') return false;
        if (p.visibility === 'companions') {
          return viewerFollowing.includes(String(p.author))
              && authorFollowers.includes(String(viewerId));
        }
        return true;
      });
    }

    res.status(200).json({
      user: { ...user._doc, id: user._id },
      posts,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const updates = req.body;

    console.log('Updating user profile for ID:', userId);
    console.log('Update data:', updates);

    // Prevent changing sensitive fields
    delete updates.password;
    delete updates.email;
    delete updates.isAdmin;
    delete updates.isBlocked;
    delete updates.referralCode;
    delete updates.coins;

    const updatedUser = await User.findByIdAndUpdate(
      userId, 
      { $set: updates }, 
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      console.error('User not found for update:', userId);
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('User updated successfully:', updatedUser._id);
    res.status(200).json({ success: true, user: updatedUser });
  } catch (err) {
    console.error('Profile Update Error:', err);
    res.status(500).json({ error: err.message });
  }
};