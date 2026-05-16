const User = require('../models/User');

/**
 * Load the current user from session and attach to res.locals
 * so every EJS template can access `user`.
 */
function loadCurrentUser(req, res, next) {
  if (req.session && req.session.userId) {
    const user = User.findById(req.session.userId);
    res.locals.user = user || null;
  } else {
    res.locals.user = null;
  }
  next();
}

/**
 * Protect a route — redirect to login if not authenticated.
 */
function requireLogin(req, res, next) {
  if (!res.locals.user) {
    req.session.returnTo = req.originalUrl;
    return res.redirect('/login');
  }
  next();
}

module.exports = { loadCurrentUser, requireLogin };
