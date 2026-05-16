const { db } = require('../config/database');

const Review = {
  /**
   * Get all reviews for a sauce, with usernames, most recent first.
   */
  findBySauce(sauceId) {
    return db.prepare(`
      SELECT r.*, u.username
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.sauce_id = ?
      ORDER BY r.created_at DESC
    `).all(sauceId);
  },

  /**
   * Get a specific user's review for a sauce (or undefined).
   */
  findByUserAndSauce(userId, sauceId) {
    return db.prepare(
      'SELECT * FROM reviews WHERE user_id = ? AND sauce_id = ?'
    ).get(userId, sauceId);
  },

  /**
   * Create a new review. Throws if user already reviewed this sauce.
   */
  create({ user_id, sauce_id, overall_rating, heat_rating, flavor_rating, review_text }) {
    const stmt = db.prepare(`
      INSERT INTO reviews (user_id, sauce_id, overall_rating, heat_rating, flavor_rating, review_text)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      user_id, sauce_id,
      overall_rating, heat_rating, flavor_rating,
      review_text || null
    );
    return { id: result.lastInsertRowid };
  },

  /**
   * Update an existing review.
   */
  update(id, { overall_rating, heat_rating, flavor_rating, review_text }) {
    db.prepare(`
      UPDATE reviews
      SET overall_rating = ?, heat_rating = ?, flavor_rating = ?, review_text = ?
      WHERE id = ?
    `).run(overall_rating, heat_rating, flavor_rating, review_text || null, id);
  },

  /**
   * Delete a review by ID (only if owned by the given user).
   */
  deleteByUser(id, userId) {
    return db.prepare(
      'DELETE FROM reviews WHERE id = ? AND user_id = ?'
    ).run(id, userId);
  }
};

module.exports = Review;
