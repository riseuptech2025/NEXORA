// backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Uses the model from the admin backend folder

const seedAdmin = async () => {
  try {
    // 1. Connect to MongoDB
    console.log('⏳ Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB.');

    const adminEmail = 'ramanand@riseuptech.com.np';
    const adminPassword = 'Roshy//@001//';

    // 2. Check if the admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
    
    if (existingAdmin) {
      console.log('⚠️ User with this email already exists.');
      
      // If they exist but are not an admin, upgrade them
      if (!existingAdmin.isAdmin) {
        existingAdmin.isAdmin = true;
        await existingAdmin.save();
        console.log('✅ Existing user has been upgraded to Admin.');
      } else {
        console.log('✅ User is already an Admin. No changes made.');
      }
      
      process.exit(0);
    }

    // 3. Hash the password
    console.log('⏳ Hashing password...');
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // 4. Create the Admin User
    // Note: We provide default values for required fields like referralCode and name
    // so that the User schema doesn't throw validation errors.
    const newAdmin = await User.create({
      name: 'Ramanand Admin',
      email: adminEmail.toLowerCase(),
      password: hashedPassword,
      isAdmin: true,
      isVerified: true,
      coins: 0,
      referralCode: `ADMIN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      // Basic required fields for your schema
      gender: 'Male',
      address: 'Saptari, Nepal',
      occupation: 'Administrator',
      company: 'Riseup-Tech'
    });

    console.log('🎉 Admin account created successfully!');
    console.log('-----------------------------------------');
    console.log('📧 Email:    ', adminEmail);
    console.log('🔑 Password: ', adminPassword);
    console.log('🆔 User ID:  ', newAdmin._id);
    console.log('-----------------------------------------');
    console.log('⚠️  Please save these credentials securely.');
    
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    process.exit(1);
  }
};

// Run the function
seedAdmin();