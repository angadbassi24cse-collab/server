// Simple auth middleware for demo/testing purposes.
// Accepts either `x-user-id` (legacy) or `x-user-email` headers. It sets
// `req.user.id` and/or `req.user.email` accordingly. Replace with proper
// JWT/session auth in a real application.
module.exports = (req, res, next) => {
  const userId = req.header('x-user-id');
  const userEmail = req.header('x-user-email');
  const userName = req.header('x-user-name');

  if (!userId && !userEmail && !userName) {
    const err = new Error('Authentication required: set x-user-id, x-user-email or x-user-name header');
    err.status = 401;
    return next(err);
  }

  req.user = {};
  if (userId) req.user.id = userId;
  if (userEmail) req.user.email = userEmail;
  if (userName) req.user.name = userName;
  return next();
};
