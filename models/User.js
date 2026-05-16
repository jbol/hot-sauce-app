const { db } = require('../config/database');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

const User = {
  /**
   * Create a new user. Returns the created user (without password_hash).
   * Throws if username or email already exists.
   */
  async create({ username, email, password }) {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const stmt = db.prepare(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)'
    );
    const result = stmt.run(username, email.toLowerCase(), hash);
    return { id: result.lastInsertRowid, username, email: email.toLowerCase() };
  },

  /**
   * Find a user by email. Returns the full row (including password_hash) or undefined.
   */
  findByEmail(email) {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());
  },

  /**
   * Find a user by ID. Returns the row without password_hash, or undefined.
   */
  findById(id) {
    return db.prepare(
      'SELECT id, username, email, created_at FROM users WHERE id = ?'
    ).get(id);
  },

  /**
   * Verify a password against a stored hash.
   */
  async verifyPassword(plaintext, hash) {
    return bcrypt.compare(plaintext, hash);
  }
};

module.exports = User;
