const authMiddlewareMock = (req, res, next) => {
  // Simulate an authenticated user
  // Tests can override req.user for specific scenarios if needed
  req.user = { 
    userId: 'test-user-id', 
    email: 'test@example.com' 
  };
  next();
};

module.exports = authMiddlewareMock;
