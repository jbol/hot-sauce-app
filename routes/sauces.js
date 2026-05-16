const express = require('express');
const router = express.Router();
const Sauce = require('../models/Sauce');
const { requireLogin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// --- Browse all sauces (with search, filter, pagination) ---
router.get('/sauces', (req, res) => {
  const { search, pepper_type, sort } = req.query;
  const page = parseInt(req.query.page) || 1;

  const { sauces, total, totalPages } = Sauce.list({ search, pepper_type, sort, page });
  const pepperTypes = Sauce.pepperTypes();

  // Build query string for pagination links (preserve filters)
  const qs = new URLSearchParams();
  if (search) qs.set('search', search);
  if (pepper_type) qs.set('pepper_type', pepper_type);
  if (sort) qs.set('sort', sort);
  const filterQs = qs.toString();

  res.render('sauces/index', {
    title: 'Browse Sauces',
    sauces,
    total,
    page,
    totalPages,
    pepperTypes,
    filters: { search, pepper_type, sort },
    filterQs
  });
});

// --- Add a sauce (form) ---
router.get('/sauces/new', requireLogin, (req, res) => {
  res.render('sauces/new', {
    title: 'Add a Sauce',
    errors: [],
    form: {}
  });
});

// --- Add a sauce (submit with optional image upload) ---
router.post('/sauces', requireLogin, upload.single('image'), (req, res) => {
  const { name, brand, description, pepper_type, scoville_min, scoville_max, image_url } = req.body;
  const errors = [];

  if (!name || name.trim().length === 0) errors.push('Sauce name is required.');
  if (!brand || brand.trim().length === 0) errors.push('Brand is required.');
  if (scoville_min && scoville_max && Number(scoville_min) > Number(scoville_max)) {
    errors.push('Scoville minimum cannot be greater than maximum.');
  }

  if (errors.length > 0) {
    return res.render('sauces/new', {
      title: 'Add a Sauce',
      errors,
      form: req.body
    });
  }

  // Use uploaded file if present, otherwise fall back to URL
  let finalImageUrl = null;
  if (req.file) {
    finalImageUrl = `/uploads/${req.file.filename}`;
  } else if (image_url && image_url.trim()) {
    finalImageUrl = image_url.trim();
  }

  const sauce = Sauce.create({
    name: name.trim(),
    brand: brand.trim(),
    description: description ? description.trim() : null,
    pepper_type: pepper_type ? pepper_type.trim() : null,
    scoville_min: scoville_min ? Number(scoville_min) : null,
    scoville_max: scoville_max ? Number(scoville_max) : null,
    image_url: finalImageUrl,
    added_by: res.locals.user.id
  });

  res.redirect(`/sauces/${sauce.id}`);
});

// --- View a single sauce ---
router.get('/sauces/:id', (req, res) => {
  const Review = require('../models/Review');
  const sauce = Sauce.findById(req.params.id);

  if (!sauce) {
    return res.status(404).render('error', {
      title: 'Not Found',
      message: 'Sauce not found.'
    });
  }

  const reviews = Review.findBySauce(req.params.id);

  let existingReview = null;
  if (res.locals.user) {
    existingReview = Review.findByUserAndSauce(res.locals.user.id, req.params.id);
  }

  res.render('sauces/show', {
    title: sauce.name,
    sauce,
    reviews,
    existingReview,
    reviewErrors: [],
    reviewForm: {}
  });
});

module.exports = router;
