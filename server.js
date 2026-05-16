require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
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

// Make current user available to all templates
app.use(loadCurrentUser);

// --- View engine ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Routes ---
const authRoutes = require('./routes/auth');
const sauceRoutes = require('./routes/sauces');
const reviewRoutes = require('./routes/reviews');

app.use('/', authRoutes);
app.use('/', sauceRoutes);
app.use('/', reviewRoutes);

app.get('/', (req, res) => {
  const Sauce = require('./models/Sauce');
  const { sauces } = Sauce.list({ page: 1 });

  res.render('home', {
    title: 'Hot Sauce Tracker',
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
  console.log(`Hot Sauce Tracker running at http://localhost:${PORT}`);
});
