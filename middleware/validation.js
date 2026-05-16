/**
 * Simple validation helpers (no external dependency needed for now).
 */

function validateRegistration(req, res, next) {
  const { username, email, password, password_confirm } = req.body;
  const errors = [];

  if (!username || username.trim().length < 3) {
    errors.push('Username must be at least 3 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters.');
  }
  if (password !== password_confirm) {
    errors.push('Passwords do not match.');
  }

  if (errors.length > 0) {
    return res.render('auth/register', {
      title: 'Register',
      errors,
      form: { username, email }
    });
  }

  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body;
  const errors = [];

  if (!email) errors.push('Email is required.');
  if (!password) errors.push('Password is required.');

  if (errors.length > 0) {
    return res.render('auth/login', {
      title: 'Login',
      errors,
      form: { email }
    });
  }

  next();
}

module.exports = { validateRegistration, validateLogin };
