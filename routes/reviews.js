const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Sauce = require('../models/Sauce');
const { requireLogin } = require('../middleware/auth');

// --- Submit a review (or update existing) ---
router.post('/sauces/:id/reviews', requireLogin, (req, res) => {
  const sauceId = req.params.id;
  const sauce = Sauce.findById(sauceId);

  if (!sauce) {
    return res.status(404).render('error', {
      title: 'Not Found',
      message: 'Sauce not found.'
    });
  }

  const { overall_rating, heat_rating, flavor_rating, review_text } = req.body;
  const errors = [];

  // Validate ratings
  const overall = Number(overall_rating);
  const heat = Number(heat_rating);
  const flavor = Number(flavor_rating);

  if (!overall || overall < 1 || overall > 5) errors.push('Overall rating must be 1–5.');
  if (!heat || heat < 1 || heat > 5) errors.push('Heat rating must be 1–5.');
  if (!flavor || flavor < 1 || flavor > 5) errors.push('Flavor rating must be 1–5.');

  if (errors.length > 0) {
    const reviews = Review.findBySauce(sauceId);
    const existingReview = Review.findByUserAndSauce(res.locals.user.id, sauceId);
    return res.render('sauces/show', {
      title: sauce.name,
      sauce,
      reviews,
      existingReview,
      reviewErrors: errors,
      reviewForm: req.body
    });
  }

  try {
    const existing = Review.findByUserAndSauce(res.locals.user.id, sauceId);

    if (existing) {
      // Update existing review
      Review.update(existing.id, {
        overall_rating: overall,
        heat_rating: heat,
        flavor_rating: flavor,
        review_text: review_text ? review_text.trim() : null
      });
    } else {
      // Create new review
      Review.create({
        user_id: res.locals.user.id,
        sauce_id: sauceId,
        overall_rating: overall,
        heat_rating: heat,
        flavor_rating: flavor,
        review_text: review_text ? review_text.trim() : null
      });
    }

    res.redirect(`/sauces/${sauceId}`);
  } catch (err) {
    console.error('Review error:', err);
    const reviews = Review.findBySauce(sauceId);
    res.render('sauces/show', {
      title: sauce.name,
      sauce,
      reviews,
      existingReview: null,
      reviewErrors: ['Something went wrong. Please try again.'],
      reviewForm: req.body
    });
  }
});

// --- Delete a review ---
router.post('/sauces/:id/reviews/delete', requireLogin, (req, res) => {
  const sauceId = req.params.id;
  const existing = Review.findByUserAndSauce(res.locals.user.id, sauceId);

  if (existing) {
    Review.deleteByUser(existing.id, res.locals.user.id);
  }

  res.redirect(`/sauces/${sauceId}`);
});

module.exports = router;
