const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { randomInt } = require('crypto');
const User = require('../models/User');
const OTP = require('../models/OTP');
const OTP_TTL_MS = 10 * 60 * 1000;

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
    const email = typeof req.body?.email === 'string'
      ? req.body.email.trim().toLowerCase()
      : '';
    const mobile = typeof req.body?.mobile === 'string'
      ? req.body.mobile.trim()
      : '';
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const existingEmail = await User.findOne({ email });
    if (existingEmail) return res.status(409).json({ error: 'Email already registered' });
    if (mobile) {
      const existingMobile = await User.findOne({ mobile });
      if (existingMobile) {
        return res.status(409).json({ error: 'Mobile number already registered' });
      }
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      if (process.env.NODE_ENV === 'production') {
        return res.status(503).json({ error: 'Email verification is temporarily unavailable' });
      }
    }

    const otp = randomInt(100000, 1000000).toString();
    await OTP.deleteMany({ email });
    await OTP.create({ email, otp });

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(`[TEST MODE] OTP for ${email}: ${otp}`);
      return res.status(200).json({ success: true, message: 'OTP logged to console (No email credentials set)' });
    }

    const mailOptions = {
      from: `"Nexora" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Nexora Verification Code',
      html: `
        
<div style="
  font-family: Arial, Helvetica, sans-serif;
  max-width: 500px;
  margin: 0 auto;
  background-color: #ffffff;
  border: 1px solid #dce6f3;
  border-radius: 18px;
  overflow: hidden;
  text-align: center;
">

  <!-- Header -->
  <div style="
    background-color: #061B50;
    padding: 30px 20px;
  ">

    <img
  src="${process.env.FRONTEND_URL?.replace(/\/$/, '')}/logo.png"
  alt="Nexora Logo"
  width="90"
  height="90"
  style="width:90px;height:90px;object-fit:contain;display:block;margin:0 auto 15px;"
/>

    <h1 style="
      color: #ffffff;
      font-size: 28px;
      font-weight: 800;
      letter-spacing: 5px;
      margin: 0 0 6px;
    ">
      NEXORA
    </h1>

    <p style="
      color: #00A3FF;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 3px;
      margin: 0;
    ">
      BY RISEUP-TECH
    </p>

  </div>

  <!-- Main Content -->
  <div style="padding: 35px 25px;">

    <h2 style="
      color: #061B50;
      font-size: 24px;
      margin: 0 0 15px;
    ">
      Welcome to Nexora!
    </h2>

    <p style="
      color: #475569;
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 22px;
    ">
      We're excited to have you with us. Please use the
      verification code below to complete your registration
      and activate your Nexora account.
    </p>

    <!-- OTP Box -->
    <div style="
      background-color: #F1F7FF;
      border: 1px solid #D9EAFF;
      border-radius: 14px;
      padding: 25px 15px;
      margin: 20px 0;
    ">

      <p style="
        color: #64748B;
        font-size: 11px;
        font-weight: bold;
        letter-spacing: 2px;
        margin: 0 0 15px;
      ">
        YOUR VERIFICATION CODE
      </p>

      <h1 style="
        color: #031A4A;
        letter-spacing: 9px;
        margin: 0;
        font-size: 36px;
        font-weight: 800;
      ">
        ${otp}
      </h1>

      <p style="
        color: #64748B;
        font-size: 11px;
        margin: 15px 0 0;
      ">
        Enter this code on the Nexora signup page.
      </p>

    </div>

    <!-- Expiration -->
    <div style="
      background-color: #FFF8E8;
      border-left: 4px solid #F5A623;
      border-radius: 6px;
      padding: 13px 15px;
      margin: 22px 0;
      text-align: left;
    ">

      <p style="
        color: #8A5A12;
        font-size: 12px;
        line-height: 1.7;
        margin: 0;
      ">
        <strong>Important:</strong> This verification code
        will expire in <strong>10 minutes.</strong>
      </p>

    </div>

    <!-- Security Notice -->
    <p style="
      color: #64748B;
      font-size: 12px;
      line-height: 1.8;
      margin: 20px 0 0;
    ">
      <strong style="color: #061B50;">Security Reminder</strong><br />
      Never share your verification code with anyone.
      Nexora will never ask you to disclose your OTP.
    </p>

    <p style="
      color: #94A3B8;
      font-size: 11px;
      line-height: 1.7;
      margin: 18px 0 0;
    ">
      Didn't request this code? You can safely ignore this email.
    </p>

  </div>

  <!-- Footer -->
  <div style="
    background-color: #061B50;
    padding: 23px 15px;
  ">

    <p style="
      color: #ffffff;
      font-size: 15px;
      font-weight: bold;
      letter-spacing: 2px;
      margin: 0 0 8px;
    ">
      NEXORA
    </p>

    <p style="
      color: #00A3FF;
      font-size: 11px;
      letter-spacing: 1px;
      margin: 0 0 15px;
    ">
      CONNECT. CREATE. GROW.
    </p>

    <p style="
      color: #A7BAD6;
      font-size: 11px;
      line-height: 1.7;
      margin: 0;
    ">
      Powered by <strong style="color: #ffffff;">
        Riseup-Tech Software Company
      </strong>
    </p>

    <p style="
      color: #7087A8;
      font-size: 10px;
      margin: 10px 0 0;
    ">
      You Grow. We Manage.
    </p>

    <p style="
      color: #526A8E;
      font-size: 10px;
      margin: 15px 0 0;
    ">
      © ${new Date().getFullYear()} Nexora. All rights reserved.
    </p>

  </div>

</div>

      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ OTP sent to ${email}`);
    res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    console.error('❌ Email error:', err.message);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const email = typeof req.body?.email === 'string'
      ? req.body.email.trim().toLowerCase()
      : '';
    const otp = typeof req.body?.otp === 'string'
      ? req.body.otp.trim()
      : '';

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ error: 'Email and a valid 6-digit OTP are required' });
    }

    const validOTP = await OTP.findOne({
      email,
      otp,
      createdAt: { $gt: new Date(Date.now() - OTP_TTL_MS) },
    });
    if (!validOTP) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    return res.status(200).json({ success: true, message: 'OTP verified successfully' });
  } catch (err) {
    console.error('❌ OTP verification error:', err.message);
    return res.status(500).json({ error: 'Server error during OTP verification' });
  }
};

// ==========================================
// 2. SIGNUP
// ==========================================
exports.signup = async (req, res) => {
  try {
    const {
      firstName, lastName, email, password, mobile, otp,
      gender, dob, address, 
      education, occupation, skills, company, website, 
      referralCode, // This is the code the NEW user typed
    } = req.body || {};
    const normalizedFirstName = typeof firstName === 'string' ? firstName.trim() : '';
    const normalizedLastName = typeof lastName === 'string' ? lastName.trim() : '';
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const normalizedMobile = typeof mobile === 'string' ? mobile.trim() : '';
    const normalizedOTP = typeof otp === 'string' ? otp.trim() : '';
    const invalidNames = [];
    if (normalizedFirstName.length < 3) invalidNames.push('first name');
    if (normalizedLastName.length < 3) invalidNames.push('last name');

    if (invalidNames.length) {
      return res.status(400).json({
        error: `Please enter a valid ${invalidNames.join(' and ')}. `,
      });
    }
    const name = `${normalizedFirstName} ${normalizedLastName}`;

    if (
      !normalizedEmail ||
      typeof password !== 'string' || !password ||
      !normalizedMobile
    ) {
      return res.status(400).json({ error: 'Email, password, and mobile are required' });
    }

    const existingEmail = await User.findOne({ email: normalizedEmail });
    if (existingEmail) return res.status(409).json({ error: 'Email already registered' });
    const existingMobile = await User.findOne({ mobile: normalizedMobile });
    if (existingMobile) return res.status(409).json({ error: 'Mobile number already registered' });

    const validOTP = await OTP.findOne({
      email: normalizedEmail,
      otp: normalizedOTP,
      createdAt: { $gt: new Date(Date.now() - OTP_TTL_MS) },
    });
    if (!/^\d{6}$/.test(normalizedOTP) || !validOTP) {
      return res.status(400).json({ error: 'Email not verified. Please verify a valid OTP.' });
    }

    const hashed = await bcrypt.hash(password, 10);
    
    // 1. Generate a completely NEW and UNIQUE code for this user
    const newUserReferralCode = await generateReferralCode();
    
    // 2. Create User in MongoDB (New user starts with 0 coins)
    const user = await User.create({ 
      name: name.trim(),
      email: normalizedEmail,
      password: hashed,
      mobile: normalizedMobile,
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
    await OTP.deleteMany({ email: normalizedEmail });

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
        mobile: user.mobile,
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