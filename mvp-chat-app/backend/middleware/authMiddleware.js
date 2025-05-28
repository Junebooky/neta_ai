const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided or token is malformed.' });
  }

  const token = authHeader.split(' ')[1];
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    console.error('JWT_SECRET is not defined. Check your .env file.');
    return res.status(500).json({ error: 'Internal server error: JWT configuration missing.' });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded; // Add decoded user information (e.g., userId, email) to the request object
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired.' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token.' });
    }
    console.error('JWT verification error:', error);
    return res.status(500).json({ error: 'Failed to authenticate token.' });
  }
};

module.exports = authMiddleware;
