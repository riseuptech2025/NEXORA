require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (Same DB as the user app)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Admin connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB error:', err));

// --- Admin Routes ---
const adminAuthRoutes = require('./routes/adminAuth');
const adminManageRoutes = require('./routes/adminManage');

app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/manage', adminManageRoutes);

app.get('/', (req, res) => res.json({ message: 'Nexora Admin API Running' }));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Admin API on http://localhost:${PORT}`));