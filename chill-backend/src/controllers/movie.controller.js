// src/controllers/movie.controller.js
// src/controllers/movie.controller.js
import pool from "../lib/db.js";

// ...rest of your controller code...

/**
 * GET /movies
 * List all movies
 */
export const getMovies = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contents");
    res.json(rows);
  } catch (err) {
    console.error("Error getMovies:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * GET /movie/:id
 * Get single movie by id
 */
export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM contents WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("Error getMovieById:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * POST /movie
 * Create new movie
 */
export const createMovie = async (req, res) => {
  try {
    const { title, release_year, rating, poster_url, duration_min } = req.body;

    if (!title) {
      return res.status(400).json({ error: "title is required" });
    }

    const [result] = await pool.query(
      `INSERT INTO contents (type, title, release_year, rating, poster_url, duration_min)
       VALUES ('MOVIE', ?, ?, ?, ?, ?)`,
      [title, release_year ?? null, rating ?? null, poster_url ?? null, duration_min ?? null]
    );

    const [rows] = await pool.query("SELECT * FROM contents WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error createMovie:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * PATCH /movie/:id
 * Update movie
 */
export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, release_year, rating, poster_url, duration_min } = req.body;

    const [existing] = await pool.query(
      "SELECT * FROM contents WHERE id = ?",
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const movie = existing[0];

    const newTitle = title ?? movie.title;
    const newYear = release_year ?? movie.release_year;
    const newRating = rating ?? movie.rating;
    const newPoster = poster_url ?? movie.poster_url;
    const newDuration = duration_min ?? movie.duration_min;

    await pool.query(
      `UPDATE contents
       SET title = ?, release_year = ?, rating = ?, poster_url = ?, duration_min = ?
       WHERE id = ?`,
      [newTitle, newYear, newRating, newPoster, newDuration, id]
    );

    const [rows] = await pool.query("SELECT * FROM contents WHERE id = ?", [
      id,
    ]);

    res.json(rows[0]);
  } catch (err) {
    console.error("Error updateMovie:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * DELETE /movie/:id
 * Delete movie
 */
export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await pool.query(
      "SELECT * FROM contents WHERE id = ?",
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    await pool.query("DELETE FROM contents WHERE id = ?", [id]);

    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    console.error("Error deleteMovie:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
