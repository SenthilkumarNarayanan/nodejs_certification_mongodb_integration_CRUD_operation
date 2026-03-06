import express from "express";

import {
  getAllMovies,
  getMovieByName,
  getHighratedMovies,
  updateMovie,
  getPopularMovies
} from "../controller/movieContorller.js";

const router = express.Router();

router.get("/", getAllMovies);
router.get("/toprating", getHighratedMovies);
router.get("/popular", getPopularMovies);
router.get("/:name", getMovieByName);
router.put("/:movieId", updateMovie);

export default router;