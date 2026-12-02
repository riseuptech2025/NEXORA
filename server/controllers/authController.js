// server/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { randomInt } = require('crypto');
const User = require('../models/User');
const OTP = require('../models/OTP');

const OTP_TTL_MS = 10 * 60 * 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^\+?\d{7,15}$/;

// ---------- helpers ----------
async function generateReferralCode() {
  for (let attempt = 0; attempt < 8; attempt++) {
    const suffix = randomInt(0x1000000).toString(16).padStart(6, '0').toUpperCase();
    const code = `NEX-${suffix}`;
    const exists = await User.exists({ referralCode: code });
    if (!exists) return code;
  }
  throw new Error('Could not generate a unique referral code. Try again.');
}

function signToken(id) {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET not configured');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

// ---------- OTP ----------
exports.requestOTP = async (req, res) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const mobile = typeof req.body?.mobile === 'string' ? req.body.mobile.trim() : '';

    if (!email || !EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'A valid email is required' });
    }

    if (await User.exists({ email })) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    if (mobile) {
      if (!MOBILE_RE.test(mobile)) {
        return res.status(400).json({ error: 'Invalid mobile number' });
      }
      if (await User.exists({ mobile })) {
        return res.status(409).json({ error: 'Mobile number already registered' });
      }
    }

    const otp = randomInt(100000, 1000000).toString();
    await OTP.deleteMany({ email });
    await OTP.create({ email, otp });

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(`[TEST MODE] OTP for ${email}: ${otp}`);
      return res.status(200).json({ success: true, message: 'OTP logged to console (no email creds)' });
    }

    // ... (email HTML unchanged; keep as-is)

    await transporter.sendMail({
      from: `"Nexora" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Nexora Verification Code',
      html: buildOtpEmail(otp),
    });

    return res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    console.error('Email error:', err.message);
    return res.status(500).json({ error: 'Failed to send OTP' });
  }
};

function buildOtpEmail(otp) {
  // Paste your existing email HTML template here, using `${otp}` and `process.env.FRONTEND_URL`
  return `<div>...your existing template with ${otp}...</div>`;
}

exports.verifyOTP = async (req, res) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const otp = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ error: 'Email and a valid 6-digit OTP are required' });
    }

    const valid = await OTP.findOne({
      email,
      otp,
      createdAt: { $gt: new Date(Date.now() - OTP_TTL_MS) },
    });
    if (!valid) return res.status(400).json({ error: 'Invalid or expired OTP' });

    return res.status(200).json({ success: true, message: 'OTP verified successfully' });
  } catch (err) {
    console.error('OTP verification error:', err.message);
    return res.status(500).json({ error: 'Server error during OTP verification' });
  }
};

// ---------- SIGNUP ----------
exports.signup = async (req, res) => {
  try {
    const body = req.body || {};
    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const mobile = String(body.mobile || '').trim();
    const otp = String(body.otp || '').trim();

    const invalidNames = [];
    if (firstName.length < 3) invalidNames.push('first name');
    if (lastName.length < 3) invalidNames.push('last name');
    if (invalidNames.length) {
      return res.status(400).json({
        error: `Please enter a valid ${invalidNames.join(' and ')}.`,
      });
    }

    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Invalid email' });
    if (typeof body.password !== 'string' || body.password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    if (!MOBILE_RE.test(mobile)) {
      return res.status(400).json({ error: 'Invalid mobile number' });
    }

    if (await User.exists({ email })) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    if (await User.exists({ mobile })) {
      return res.status(409).json({ error: 'Mobile number already registered' });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }
    const validOTP = await OTP.findOne({
      email,
      otp,
      createdAt: { $gt: new Date(Date.now() - OTP_TTL_MS) },
    });
    if (!validOTP) {
      return res.status(400).json({ error: 'Email not verified. Please verify a valid OTP.' });
    }

    const hashed = await bcrypt.hash(body.password, 10);
    const newUserReferralCode = await generateReferralCode();

    const user = await User.create({
      name: `${firstName} ${lastName}`.trim(),
      email,
      password: hashed,
      mobile,
      gender: body.gender || undefined,
      dob: body.dob || undefined,
      address: body.address || undefined,
      education: body.education || undefined,
      occupation: body.occupation || undefined,
      skills: Array.isArray(body.skills) ? body.skills : [],
      company: body.company || undefined,
      website: body.website || undefined,
      referralCode: newUserReferralCode,
      isVerified: true,
      coins: 0,
    });

    await OTP.deleteMany({ email });

    const submittedReferralCode = String(body.referralCode || '').trim().toUpperCase();
    if (submittedReferralCode) {
      await User.findOneAndUpdate(
        { referralCode: submittedReferralCode },
        {
          $inc: { coins: 5 },
          $push: {
            notifications: {
              type: 'suggestion',
              sender: user._id,
              message: `You earned 5 coins for referring ${user.name}!`,
              isRead: false,
            },
          },
        }
      );
    }

    return res.status(201).json({
      token: signToken(String(user._id)),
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
        coins: user.coins,
        createdAt: user.createdAt,
        followers: user.followers || [],
        following: user.following || [],
        settings: user.settings,
      },
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ error: err.message || 'Server error during signup' });
  }
};

// ---------- LOGIN ----------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    return res.status(200).json({
      token: signToken(String(user._id)),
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
        profileImageUrl: user.profileImageUrl,
        linkedinUrl: user.linkedinUrl,
        githubUrl: user.githubUrl,
        bio: user.bio,
        referralCode: user.referralCode,
        coins: user.coins,
        createdAt: user.createdAt,
        followers: user.followers || [],
        following: user.following || [],
        settings: user.settings,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error during login' });
  }
};

// ---------- ME ----------
exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password -notifications');
    if (!user) return res.status(401).json({ error: 'User not found' });
    return res.status(200).json({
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
        profileImageUrl: user.profileImageUrl,
        linkedinUrl: user.linkedinUrl,
        githubUrl: user.githubUrl,
        bio: user.bio,
        referralCode: user.referralCode,
        coins: user.coins,
        createdAt: user.createdAt,
        followers: user.followers || [],
        following: user.following || [],
        settings: user.settings,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
};

// ---------- SEARCH ----------
exports.searchUsers = async (req, res) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.status(200).json({ users: [] });
    const users = await User.find({ name: { $regex: q, $options: 'i' } })
      .select('name occupation profileImageUrl company')
      .limit(10);
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ error: 'Search failed' });
  }
};

// ---------- UPDATE PROFILE (whitelisted) ----------
const ALLOWED_PROFILE_FIELDS = [
  'name', 'mobile', 'address', 'education', 'occupation',
  'skills', 'company', 'website', 'profileImageUrl',
  'linkedinUrl', 'githubUrl', 'bio', 'gender', 'dob',
];

exports.updateProfile = async (req, res) => {
  try {
    const updates = {};
    for (const key of ALLOWED_PROFILE_FIELDS) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    if (updates.mobile) {
      if (!/^\+?\d{7,15}$/.test(updates.mobile)) {
        return res.status(400).json({ error: 'Invalid mobile number' });
      }
      const clash = await User.findOne({ mobile: updates.mobile, _id: { $ne: req.userId } });
      if (clash) return res.status(409).json({ error: 'Mobile already in use' });
    }
    if (updates.skills && !Array.isArray(updates.skills)) {
      return res.status(400).json({ error: 'skills must be an array' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password -notifications');

    if (!updatedUser) return res.status(404).json({ error: 'User not found' });
    return res.status(200).json({ success: true, user: updatedUser });
  } catch (err) {
    console.error('Profile Update Error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// NOTE: getUserProfile in authController is DELETED — use socialController.getUserProfile.
// Removes the unauthenticated /api/auth/user/:id route that leaked user data.