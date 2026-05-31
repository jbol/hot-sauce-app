const { db } = require('../config/database');

const PER_PAGE = 12;

const Sauce = {
  /**
   * Get sauces with average ratings, search, filter, sort, and pagination.
   * Returns { sauces, total, page, totalPages }.
   */
  list({ search, pepper_type, sort, page = 1 } = {}) {
    let where = [];
    let params = [];

    if (search) {
      where.push('(s.name LIKE ? OR s.brand LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    if (pepper_type) {
      where.push('s.pepper_type = ?');
      params.push(pepper_type);
    }

    const whereClause = where.length > 0 ? 'WHERE ' + where.join(' AND ') : '';

    let orderBy;
    switch (sort) {
      case 'heat-asc':
        orderBy = 'ORDER BY s.scoville_max ASC NULLS LAST';
        break;
      case 'heat-desc':
        orderBy = 'ORDER BY s.scoville_max DESC NULLS LAST';
        break;
      case 'rating':
        orderBy = 'ORDER BY avg_overall DESC NULLS LAST';
        break;
      case 'name':
        orderBy = 'ORDER BY s.name ASC';
        break;
      case 'most-reviewed':
        orderBy = 'ORDER BY review_count DESC';
        break;
      default:
        orderBy = 'ORDER BY s.scoville_max DESC NULLS LAST, s.name ASC';
    }

    // Count total
    const countSql = `
      SELECT COUNT(DISTINCT s.id) as total
      FROM sauces s
      ${whereClause}
    `;
    const { total } = db.prepare(countSql).get(...params);

    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
    const currentPage = Math.max(1, Math.min(page, totalPages));
    const offset = (currentPage - 1) * PER_PAGE;

    const sql = `
      SELECT s.*,
             u.username AS added_by_username,
             ROUND(AVG(r.overall_rating), 1) AS avg_overall,
             ROUND(AVG(r.heat_rating), 1)    AS avg_heat,
             ROUND(AVG(r.flavor_rating), 1)  AS avg_flavor,
             COUNT(r.id) AS review_count
      FROM sauces s
      LEFT JOIN users u   ON s.added_by = u.id
      LEFT JOIN reviews r ON r.sauce_id = s.id
      ${whereClause}
      GROUP BY s.id
      ${orderBy}
      LIMIT ? OFFSET ?
    `;

    const sauces = db.prepare(sql).all(...params, PER_PAGE, offset);

    return { sauces, total, page: currentPage, totalPages };
  },

  /**
   * Get a single sauce by ID with its average ratings.
   */
  findById(id) {
    return db.prepare(`
      SELECT s.*,
             u.username AS added_by_username,
             ROUND(AVG(r.overall_rating), 1) AS avg_overall,
             ROUND(AVG(r.heat_rating), 1)    AS avg_heat,
             ROUND(AVG(r.flavor_rating), 1)  AS avg_flavor,
             COUNT(r.id) AS review_count
      FROM sauces s
      LEFT JOIN users u   ON s.added_by = u.id
      LEFT JOIN reviews r ON r.sauce_id = s.id
      WHERE s.id = ?
      GROUP BY s.id
    `).get(id);
  },

  /**
   * Create a new sauce. Returns the created row.
   */
  create({ name, brand, description, pepper_type, scoville_min, scoville_max, image_url, added_by }) {
    const stmt = db.prepare(`
      INSERT INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, image_url, added_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      name, brand,
      description || null,
      pepper_type || null,
      scoville_min || null,
      scoville_max || null,
      image_url || null,
      added_by
    );
    return this.findById(result.lastInsertRowid);
  },

  /**
   * Get all distinct pepper types for the filter dropdown.
   */
  pepperTypes() {
    return db.prepare(
      "SELECT DISTINCT pepper_type FROM sauces WHERE pepper_type IS NOT NULL ORDER BY pepper_type"
    ).all().map(r => r.pepper_type);
  }
};

module.exports = Sauce;
