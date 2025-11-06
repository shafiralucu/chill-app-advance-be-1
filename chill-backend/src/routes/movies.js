import { Router } from "express";
import { pool } from "../lib/db.js";

const router = Router();

// GET /api/movies
router.get("/movies", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, title, release_year, rating, poster_url, duration_min
         FROM contents
        WHERE type='MOVIE'
        ORDER BY id DESC
        LIMIT 100`
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

// GET /api/movie/:id
router.get("/movie/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [[row]] = await pool.query(
      `SELECT id, title, synopsis, release_year, rating, poster_url, trailer_url, duration_min
         FROM contents
        WHERE id = :id AND type='MOVIE'`,
      { id }
    );
    if (!row) return res.status(404).json({ error: "Movie not found" });
    res.json(row);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch movie" });
  }
});

// POST /api/movie
router.post("/movie", async (req, res) => {
  try {
    const {
      title,
      synopsis = null,
      release_year = null,
      rating = null,
      poster_url = null,
      trailer_url = null,
      duration_min = null,
    } = req.body || {};
    if (!title) return res.status(400).json({ error: "title is required" });

    const [r] = await pool.query(
      `INSERT INTO contents
       (type, title, synopsis, release_year, rating, poster_url, trailer_url, duration_min)
       VALUES ('MOVIE', :title, :synopsis, :release_year, :rating, :poster_url, :trailer_url, :duration_min)`,
      { title, synopsis, release_year, rating, poster_url, trailer_url, duration_min }
    );

    const id = r.insertId;
    const [[row]] = await pool.query(
      `SELECT id, title, release_year, rating, poster_url, duration_min
         FROM contents WHERE id=:id`,
      { id }
    );
    res.status(201).json(row);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create movie" });
  }
});

// PATCH /api/movie/:id
router.patch("/movie/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const fields = [];
    const params = { id };

    ["title","synopsis","release_year","rating","poster_url","trailer_url","duration_min"].forEach(k => {
      if (req.body[k] !== undefined) {
        fields.push(`${k} = :${k}`);
        params[k] = req.body[k];
      }
    });

    if (fields.length === 0)
      return res.status(400).json({ error: "No fields to update" });

    const [r] = await pool.query(
      `UPDATE contents SET ${fields.join(", ")} WHERE id = :id AND type='MOVIE'`,
      params
    );
    if (r.affectedRows === 0) return res.status(404).json({ error: "Movie not found" });

    const [[row]] = await pool.query(
      `SELECT id, title, release_year, rating, poster_url, duration_min
         FROM contents WHERE id=:id`,
      { id }
    );
    res.json(row);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to update movie" });
  }
});

// DELETE /api/movie/:id
router.delete("/movie/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [r] = await pool.query(`DELETE FROM contents WHERE id = :id AND type='MOVIE'`, { id });
    if (r.affectedRows === 0) return res.status(404).json({ error: "Movie not found" });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to delete movie" });
  }
});

export default router;
