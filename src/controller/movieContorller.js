import {
  getAllMoviesService,
  getMovieByNameService,
  getHighRatedMoviesService,
  updateMovieService,
  getPopularMoviesService
} from "../services/movieService.js";

export const getAllMovies = async (req, res) => {
  try {
    const Allmovies = await getAllMoviesService();
    res.json(Allmovies);
  } catch (error) {
    console.error("Error in getAllMovies:", error);
    
    // Check for specific mongoose connection errors
    if (error.message.includes('buffering timed out')) {
      res.status(503).json({ 
        message: "Database connection timeout. Please try again later.",
        error: error.message 
      });
    } else {
      res.status(500).json({ message: error.message });
    }
  }
};
export const getMovieByName = async (req, res) => {
  try {
    const movie = await getMovieByNameService(req.params.name);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

    export const getHighratedMovies = async (req, res) => {
    try {
        const movies = await getHighRatedMoviesService();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };
export const getPopularMovies = async (req, res) => {
  try {
    const popularmovies = await getPopularMoviesService();
    res.json(popularmovies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const result = await updateMovieService(req.params.movieId, req.body);
    res.json(result);
    console.log(result);
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};