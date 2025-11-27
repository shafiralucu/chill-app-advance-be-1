// src/routes/movie.routes.js
import { Router } from "express";
import {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movie.controller.js";

export const router = Router();

// GET all movies
router.get("/movies", getMovies);

// GET single movie
router.get("/movie/:id", getMovieById);

// POST create movie
router.post("/movie", createMovie);

// PATCH update movie
router.patch("/movie/:id", updateMovie);

// DELETE movie
router.delete("/movie/:id", deleteMovie);
