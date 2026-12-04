const jwt = require('jsonwebtoken');

function optionalAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (token) {
    try {
      req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    } catch {
      // Invalid tokens are treated as guest requests.
    }
  }

  next();
}

module.exports = { optionalAuth };
