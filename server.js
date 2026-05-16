require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const crypto = require('crypto');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { migrate } = require('./config/database');
const { loadCurrentUser } = require('./middleware/auth');

// --- Run migrations on startup ---
migrate();

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Trust proxy in production (behind Hostinger's reverse proxy)
if (isProduction) {
  app.set('trust proxy', 1);
}

// --- Security Headers (helmet) ---
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],  // needed for inline styles
      imgSrc: ["'self'", "data:", "https:"],     // allow external sauce images
      scriptSrc: ["'self'"]
    }
  }
}));

// --- Middleware ---
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: isProduction ? '7d' : 0
}));

// Sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction
  }
}));

// --- CSRF Protection (session-based) ---
app.use((req, res, next) => {
  // Generate a token per session (reuse if already set)
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  // Make token available to all templates
  res.locals.csrfToken = req.session.csrfToken;
  next();
});

// Validate CSRF token on state-changing requests
app.use((req, res, next) => {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const token = req.body._csrf || req.headers['x-csrf-token'];
    if (!token || token !== req.session.csrfToken) {
      if (!res.locals.user) res.locals.user = null;
      return res.status(403).render('error', {
        title: 'Invalid Request',
        message: 'Your form session expired. Please go back and try again.'
      });
    }
  }
  next();
});

// Make current user available to all templates
app.use(loadCurrentUser);

// --- Rate Limiting ---
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15,                   // 15 attempts per window
  message: 'Too many attempts. Please try again in 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,                  // 200 requests per 15 min
  standardHeaders: true,
  legacyHeaders: false
});

app.use(generalLimiter);

// --- View engine ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Routes ---
const authRoutes = require('./routes/auth');
const sauceRoutes = require('./routes/sauces');
const reviewRoutes = require('./routes/reviews');

// Apply stricter rate limit to auth routes
app.use('/login', authLimiter);
app.use('/register', authLimiter);

app.use('/', authRoutes);
app.use('/', sauceRoutes);
app.use('/', reviewRoutes);

app.get('/', (req, res) => {
  const Sauce = require('./models/Sauce');
  const { sauces } = Sauce.list({ page: 1 });

  res.render('home', {
    title: 'La Mas Brava',
    sauces: sauces.slice(0, 6)
  });
});

// --- 404 handler ---
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Not Found',
    message: 'The page you were looking for doesn\'t exist.'
  });
});

// --- Global error handler ---
app.use((err, req, res, next) => {
  // Ensure user is defined for error page header
  if (!res.locals.user) res.locals.user = null;

  console.error('Unhandled error:', err);

  // Multer file size error
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).render('error', {
      title: 'File Too Large',
      message: 'Image must be under 5MB.'
    });
  }

  // Multer file type error
  if (err.message && err.message.includes('Only image files')) {
    return res.status(400).render('error', {
      title: 'Invalid File',
      message: err.message
    });
  }

  res.status(500).render('error', {
    title: 'Server Error',
    message: isProduction ? 'Something went wrong.' : err.message
  });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`La Mas Brava running at http://localhost:${PORT}`);
});
