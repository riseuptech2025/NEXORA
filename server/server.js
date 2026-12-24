
/**
 * ============================================================
 * NEXORA BACKEND - MAIN SERVER FILE
 * ============================================================
 *
 * Project: Nexora
 * Organization: Riseup-Tech Software Company Pvt. Ltd.
 * File: server/index.js
 *
 * Purpose:
 * This is the main entry point of the Nexora backend.
 * It initializes the Express application, connects the
 * database, configures security, handles CORS, initializes
 * Socket.IO, registers API routes, and starts the server.
 *
 * Students should understand:
 * 1. Environment variables
 * 2. Express.js server configuration
 * 3. CORS and security
 * 4. Rate limiting
 * 5. API route management
 * 6. MongoDB connection
 * 7. Socket.IO integration
 * 8. Production vs local development
 *
 * ============================================================
 */


// ============================================================
// 1. LOAD ENVIRONMENT VARIABLES
// ============================================================

/**
 * dotenv loads variables from the .env file.
 *
 * Example:
 * MONGODB_URI=mongodb+srv://...
 * JWT_SECRET=your_secret_key
 * PORT=5000
 *
 * Why?
 * We should not directly write passwords, API keys,
 * database URLs, or other sensitive information in code.
 */

require('dotenv').config();


// ============================================================
// 2. IMPORT REQUIRED PACKAGES AND MODULES
// ============================================================

/**
 * HTTP:
 * Creates the underlying HTTP server.
 * We use this because Socket.IO needs an HTTP server.
 */

const http = require('http');

/**
 * Express:
 * Express is a Node.js framework used to build APIs
 * and handle HTTP requests and responses.
 */

const express = require('express');

/**
 * CORS:
 * Cross-Origin Resource Sharing allows our frontend
 * application to communicate with the backend.
 */

const cors = require('cors');

/**
 * Helmet:
 * Adds HTTP security headers to protect the application
 * against several common web vulnerabilities.
 */

const helmet = require('helmet');

/**
 * Express Rate Limit:
 * Limits the number of requests a user can make
 * within a specified period.
 *
 * Helps prevent brute-force attacks and API abuse.
 */

const rateLimit = require('express-rate-limit');

/**
 * Database:
 * Imports our custom MongoDB connection function.
 */

const connectDB = require('./config/db');

/**
 * Socket.IO:
 * Enables real-time communication between clients
 * and the Nexora backend.
 */

const { Server } = require('socket.io');

/**
 * Socket Configuration:
 * Contains the logic for initializing Socket.IO events,
 * connections, messaging, and other real-time features.
 */

const { setupSocket } = require('./socket');

/**
 * Cleanup Worker:
 * Handles background cleanup of deleted accounts.
 */

const { startCleanupWorker } = require('./workers/cleanupDeletedAccounts');


// ============================================================
// 3. VALIDATE REQUIRED ENVIRONMENT VARIABLES
// ============================================================

/**
 * Before starting the application, we must ensure that
 * all essential environment variables are available.
 *
 * Why is this important?
 *
 * Imagine starting Nexora without a MongoDB URL.
 * The application may start successfully but fail when
 * it tries to access the database.
 *
 * This validation catches configuration problems early.
 */

const REQUIRED_ENV = [
  'MONGODB_URI',
  'JWT_SECRET',
  'FRONTEND_URL',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
];

/**
 * Check every required environment variable.
 *
 * If even one variable is missing:
 * 1. Display an error message.
 * 2. Stop the application.
 */

for (const variable of REQUIRED_ENV) {
  if (!process.env[variable]) {
    console.error(`❌ Missing required environment variable: ${variable}`);

    // Stop the application because configuration is incomplete.
    process.exit(1);
  }
}


// ============================================================
// 4. INITIALIZE EXPRESS APPLICATION AND HTTP SERVER
// ============================================================

/**
 * express() creates our backend application.
 *
 * All middleware, API routes, and error handlers
 * will be registered on this application.
 */

const app = express();

/**
 * Create an HTTP server using our Express application.
 *
 * We use a separate HTTP server because Socket.IO
 * will be attached to this server.
 */

const server = http.createServer(app);


// ============================================================
// 5. CONFIGURE ALLOWED FRONTEND ORIGINS (CORS)
// ============================================================

/**
 * CORS stands for Cross-Origin Resource Sharing.
 *
 * Example:
 *
 * Frontend:
 * https://nexora.riseuptech.com.np
 *
 * Backend:
 * https://your-api-domain.com
 *
 * Since these are different origins, the backend
 * must explicitly allow the frontend to communicate.
 *
 * We support multiple frontend URLs through FRONTEND_URL.
 */

const allowedOrigins = [
  'https://nexora.riseuptech.com.np',

  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
];

/**
 * Express CORS configuration.
 *
 * Requests are allowed when:
 * 1. They do not contain an Origin header.
 *    Example: Postman or certain mobile requests.
 *
 * 2. Their origin exists in allowedOrigins.
 *
 * Other browser origins are rejected.
 */

app.use(
  cors({
    origin(origin, callback) {

      // Allow requests without an Origin header.
      if (!origin) {
        return callback(null, true);
      }

      // Allow only trusted frontend origins.
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Reject untrusted origins.
      return callback(new Error('Not allowed by CORS'));
    },

    // Allow credentials such as cookies.
    credentials: true,
  })
);


// ============================================================
// 6. INITIALIZE SOCKET.IO FOR REAL-TIME COMMUNICATION
// ============================================================

/**
 * Socket.IO allows the frontend and backend to exchange
 * real-time information without repeatedly refreshing.
 *
 * Possible Nexora use cases:
 *
 * - Real-time chat
 * - Live notifications
 * - Online user status
 * - Messaging updates
 *
 * We apply the same trusted-origin policy to Socket.IO.
 */

const io = new Server(server, {
  cors: {
    origin(origin, callback) {

      // Allow requests without an Origin header.
      if (!origin) {
        return callback(null, true);
      }

      // Check whether the origin is trusted.
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },

    credentials: true,
  },
});

/**
 * Register all custom Socket.IO event handlers.
 *
 * The actual socket logic is maintained separately
 * inside the ./socket module.
 */

setupSocket(io);

/**
 * Make Socket.IO available inside Express routes.
 *
 * Example inside a route:
 *
 * const io = req.app.get('io');
 * io.emit('notification', notificationData);
 */

app.set('io', io);


// ============================================================
// 7. APPLY SECURITY MIDDLEWARE
// ============================================================

/**
 * Helmet adds security-related HTTP headers.
 *
 * These headers help protect the application
 * against several common browser-based attacks.
 *
 * crossOriginOpenerPolicy:
 * Allows same-origin pages to open certain popup
 * authentication windows, which can be useful for
 * Google OAuth login flows.
 */

app.use(
  helmet({
    crossOriginOpenerPolicy: {
      policy: 'same-origin-allow-popups',
    },
  })
);


// ============================================================
// 8. CONFIGURE JSON REQUEST BODY PARSER
// ============================================================

/**
 * express.json() allows Express to understand JSON
 * data sent by the frontend.
 *
 * Example request body:
 *
 * {
 *   "email": "student@example.com",
 *   "password": "password123"
 * }
 *
 * The data becomes available through:
 *
 * req.body.email
 * req.body.password
 *
 * The 1mb limit prevents excessively large JSON bodies.
 */

app.use(express.json({ limit: '1mb' }));


// ============================================================
// 9. CONFIGURE API RATE LIMITING
// ============================================================

/**
 * Rate limiting controls how frequently a client
 * can send requests to specific API endpoints.
 *
 * This helps protect Nexora from:
 *
 * - Brute-force login attempts
 * - OTP request abuse
 * - Automated API attacks
 *
 * We use different limits for development and production.
 */


// ------------------------------------------------------------
// 9.1 AUTHENTICATION RATE LIMITER
// ------------------------------------------------------------

/**
 * Authentication includes sensitive operations such as:
 *
 * - Login
 * - Google authentication
 * - Account deletion
 *
 * Production:
 * Maximum 30 requests per 15 minutes.
 *
 * Development:
 * Maximum 300 requests per 15 minutes.
 */

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: process.env.NODE_ENV === 'production' ? 30 : 300,

  standardHeaders: true,
  legacyHeaders: false,

  /**
   * Skip OPTIONS requests during development.
   * OPTIONS requests are commonly used by browsers
   * for CORS preflight checks.
   */

  skip: (req) =>
    process.env.NODE_ENV !== 'production' &&
    req.method === 'OPTIONS',

  message: {
    error: 'Too many attempts. Please wait a few minutes and try again.',
  },
});


// ------------------------------------------------------------
// 9.2 OTP RATE LIMITER
// ------------------------------------------------------------

/**
 * OTP means One-Time Password.
 *
 * OTP endpoints need stricter limits because attackers
 * could repeatedly request verification codes.
 *
 * Production:
 * Maximum 5 requests per 10 minutes.
 *
 * Development:
 * Maximum 100 requests per 10 minutes.
 */

const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,

  max: process.env.NODE_ENV === 'production' ? 5 : 100,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    error: 'Too many OTP requests. Try again in a few minutes.',
  },
});


// ============================================================
// 10. CREATE A BASIC API HEALTH-CHECK ROUTE
// ============================================================

/**
 * This is the root endpoint of our backend.
 *
 * URL:
 * GET /
 *
 * Purpose:
 * Allows developers and monitoring services to
 * check whether the API application is responding.
 *
 * Expected response:
 *
 * {
 *   "ok": true,
 *   "service": "Nexora API"
 * }
 */

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'Nexora API',
  });
});


// ============================================================
// 11. APPLY RATE LIMITERS TO SPECIFIC AUTH API ENDPOINTS
// ============================================================

/**
 * We apply rate limiting before registering the main
 * authentication router.
 *
 * This ensures that sensitive endpoints are protected.
 */

// OTP request protection.
app.use('/api/auth/request-otp', otpLimiter);

// Account deletion OTP protection.
app.use('/api/auth/account/deletion-otp', otpLimiter);

// Account deletion protection.
app.use('/api/auth/account/delete', authLimiter);

// Login protection.
app.use('/api/auth/login', authLimiter);

// Google authentication protection.
app.use('/api/auth/google', authLimiter);


// ============================================================
// 12. REGISTER ALL API ROUTES
// ============================================================

/**
 * This section connects different backend modules
 * with the main Express application.
 *
 * Each route file is responsible for a specific
 * feature of the Nexora platform.
 *
 * Example:
 *
 * app.use('/api/auth', require('./routes/auth'));
 *
 * If the auth router contains:
 * router.post('/login', loginController);
 *
 * The complete API URL becomes:
 * POST /api/auth/login
 */


// ------------------------------------------------------------
// AUTHENTICATION ROUTES
// ------------------------------------------------------------

/**
 * Handles:
 * - Registration
 * - Login
 * - Logout
 * - Google authentication
 * - OTP verification
 * - Account management
 */

app.use('/api/auth', require('./routes/auth'));


// ------------------------------------------------------------
// CHAT ROUTES
// ------------------------------------------------------------

/**
 * Handles chat-related API operations.
 * Real-time communication is handled through Socket.IO.
 */

app.use('/api/chat', require('./routes/chat'));


// ------------------------------------------------------------
// SOCIAL MEDIA ROUTES
// ------------------------------------------------------------

/**
 * Handles Nexora social networking features.
 *
 * Examples:
 * - Creating posts
 * - Viewing posts
 * - Likes and comments
 * - Social interactions
 */

app.use('/api/social', require('./routes/social'));


// ------------------------------------------------------------
// FEEDBACK ROUTES
// ------------------------------------------------------------

/**
 * Handles user feedback, suggestions,
 * and other feedback-related operations.
 */

app.use('/api/feedback', require('./routes/feedback'));


// ------------------------------------------------------------
// EVENTS ROUTES
// ------------------------------------------------------------

/**
 * Handles event management operations.
 *
 * Examples:
 * - Creating events
 * - Event registration
 * - Managing participants
 * - Event-related information
 */

app.use('/api/events', require('./routes/events'));


// ------------------------------------------------------------
// NEXON AI ROUTES
// ------------------------------------------------------------

/**
 * Handles Nexora's AI-related backend operations.
 *
 * Nexon AI is the AI assistant integrated
 * into the Nexora ecosystem.
 */

app.use('/api/nexon-ai', require('./routes/nexonAi'));


// ------------------------------------------------------------
// WALLET ROUTES
// ------------------------------------------------------------

/**
 * Handles Nexora wallet operations.
 *
 * Examples:
 * - Wallet information
 * - Coin balance
 * - Wallet transactions
 * - Related payment operations
 */

app.use('/api/wallet', require('./routes/wallet'));


// ============================================================
// 13. HANDLE UNKNOWN API ROUTES (404 ERROR)
// ============================================================

/**
 * This middleware runs when no registered route
 * matches the requested URL.
 *
 * Example:
 * GET /api/unknown
 *
 * Response:
 * {
 *   "error": "Not found"
 * }
 *
 * IMPORTANT:
 * Keep this middleware AFTER all API routes.
 */

app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
  });
});


// ============================================================
// 14. GLOBAL ERROR HANDLING MIDDLEWARE
// ============================================================

/**
 * This is the centralized error handler.
 *
 * Instead of handling every unexpected error
 * independently, Express can forward errors here.
 *
 * Common errors:
 *
 * 1. ValidationError:
 *    Mongoose validation failed.
 *
 * 2. CastError:
 *    An invalid value was supplied for a MongoDB field.
 *
 * 3. Other errors:
 *    Unexpected server-side errors.
 */

app.use((err, req, res, next) => {

  // Log the complete error on the server.
  console.error(err);

  /**
   * Mongoose ValidationError:
   * Returned when database validation rules fail.
   *
   * CastError:
   * Returned when Mongoose cannot convert a value
   * into the expected database type.
   *
   * HTTP 400 means Bad Request.
   */

  if (
    err.name === 'ValidationError' ||
    err.name === 'CastError'
  ) {
    return res.status(400).json({
      error: err.message,
    });
  }

  /**
   * All other errors receive HTTP 500.
   * HTTP 500 means Internal Server Error.
   */

  res.status(500).json({
    error: err.message || 'Server error',
  });
});


// ============================================================
// 15. CONFIGURE SERVER PORT
// ============================================================

/**
 * process.env.PORT:
 * Hosting providers such as Vercel may provide
 * a port through environment variables.
 *
 * 5000:
 * Default port for local development.
 */

const PORT = process.env.PORT || 5000;


// ============================================================
// 16. START APPLICATION: PRODUCTION OR DEVELOPMENT
// ============================================================

/**
 * Nexora supports two execution environments:
 *
 * 1. Production environment (Vercel)
 * 2. Local development environment
 *
 * These environments need slightly different
 * server initialization strategies.
 */


// ------------------------------------------------------------
// 16.1 PRODUCTION: VERCEL
// ------------------------------------------------------------

if (process.env.VERCEL) {

  /**
   * Vercel uses serverless functions.
   *
   * Therefore, we export the Express application
   * instead of manually calling server.listen().
   *
   * Database connection is initialized for the
   * serverless application.
   *
   * The cleanup worker is also started after
   * the database connection succeeds.
   */

  connectDB()
    .then(() => {
      startCleanupWorker();
    })
    .catch((err) => {
      console.error('❌ DB connection failed:', err.message);
    });

  // Export the Express application for Vercel.
  module.exports = app;

}


// ------------------------------------------------------------
// 16.2 DEVELOPMENT: LOCAL COMPUTER
// ------------------------------------------------------------

else {

  /**
   * In local development:
   *
   * 1. Connect to MongoDB.
   * 2. Start the cleanup worker.
   * 3. Start the HTTP server.
   *
   * The server listens on PORT (default 5000).
   */

  connectDB()
    .then(() => {

      // Start background account cleanup operations.
      startCleanupWorker();

      // Start Express and Socket.IO HTTP server.
      server.listen(PORT, () => {

        console.log(`🚀 Nexora API running at http://localhost:${PORT}`);

      });

    })
    .catch((err) => {

      // Display the database connection error.
      console.error('❌ DB connection failed:', err.message);

      // Stop the application if the database is unavailable.
      process.exit(1);

    });

}


// ============================================================
// END OF NEXORA MAIN SERVER FILE
// ============================================================
