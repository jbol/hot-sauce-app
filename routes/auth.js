const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { validateRegistration, validateLogin } = require('../middleware/validation');

// --- Registration ---

router.get('/register', (req, res) => {
  if (res.locals.user) return res.redirect('/');
  res.render('auth/register', {
    title: 'Register',
    errors: [],
    form: {}
  });
});

router.post('/register', validateRegistration, async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Check for existing user
    if (User.findByEmail(email)) {
      return res.render('auth/register', {
        title: 'Register',
        errors: ['An account with that email already exists.'],
        form: { username, email }
      });
    }

    const user = await User.create({ username, email, password });

    // Regenerate session to prevent fixation, then log in
    req.session.regenerate((err) => {
      if (err) console.error('Session regeneration error:', err);
      req.session.userId = user.id;
      req.session.save(() => res.redirect('/'));
    });
  } catch (err) {
    // Handle unique constraint on username
    if (err.message && err.message.includes('UNIQUE constraint failed: users.username')) {
      return res.render('auth/register', {
        title: 'Register',
        errors: ['That username is already taken.'],
        form: { username, email }
      });
    }
    console.error('Registration error:', err);
    res.render('auth/register', {
      title: 'Register',
      errors: ['Something went wrong. Please try again.'],
      form: { username, email }
    });
  }
});

// --- Login ---

router.get('/login', (req, res) => {
  if (res.locals.user) return res.redirect('/');
  res.render('auth/login', {
    title: 'Login',
    errors: [],
    form: {}
  });
});

router.post('/login', validateLogin, async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = User.findByEmail(email);

    if (!user || !(await User.verifyPassword(password, user.password_hash))) {
      return res.render('auth/login', {
        title: 'Login',
        errors: ['Invalid email or password.'],
        form: { email }
      });
    }

    // Preserve returnTo before regeneration
    const returnTo = req.session.returnTo || '/';

    // Regenerate session to prevent fixation, then log in
    req.session.regenerate((err) => {
      if (err) console.error('Session regeneration error:', err);
      req.session.userId = user.id;
      req.session.save(() => res.redirect(returnTo));
    });
  } catch (err) {
    console.error('Login error:', err);
    res.render('auth/login', {
      title: 'Login',
      errors: ['Something went wrong. Please try again.'],
      form: { email }
    });
  }
});

// --- Logout ---

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
