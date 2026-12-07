// scripts/fixReferralIndex.js
require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const collection = mongoose.connection.collection('users');

    // 1. Show existing indexes
    const indexes = await collection.indexes();
    console.log('Existing indexes:', indexes.map((i) => i.name));

    // 2. Drop referralCode index if it exists
    if (indexes.some((i) => i.name === 'referralCode_1')) {
      console.log('Dropping referralCode_1 ...');
      await collection.dropIndex('referralCode_1');
      console.log('Dropped.');
    } else {
      console.log('referralCode_1 not found — nothing to drop.');
    }

    // 3. Recreate as sparse + unique
    await collection.createIndex(
      { referralCode: 1 },
      { unique: true, sparse: true, name: 'referralCode_1' }
    );
    console.log('Recreated referralCode_1 as sparse + unique.');

    // 4. Verify
    const after = await collection.indexes();
    console.log('Final indexes:');
    after.forEach((i) => console.log(' -', i.name, i.unique ? '(unique)' : '', i.sparse ? '(sparse)' : ''));

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Fix failed:', err);
    process.exit(1);
  }
})();