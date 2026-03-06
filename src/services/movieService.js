import Movie from "../models/moviemodel.js";

export const getAllMoviesService = async () => {

    try {
          const movies= await Movie.find();
          return movies

    } catch (error) {
        throw new Error("Error fetching all movies");
    }
};

export const getMovieByNameService = async (name) => {
  return await Movie.findOne({ name: name });
};

export const getHighRatedMoviesService = async () => {

  return await Movie.find().sort({ rating: -1 }).limit(3);
};

export const getPopularMoviesService = async () => {
  const popularmovies = await Movie.find({achievements: { $nin: ["", null] }
 })
  return popularmovies;
}

export const updateMovieService = async (movieId, movieDetails) => {
  return await Movie.updateOne(
    { _id: movieId },
    { $set: { achievements: movieDetails.achievements } }
  );
};