import {
  discoverMovies,
  getGenres,
  getMovieDetails,
  getRecentlyReleasedMovies,
  getTopRatedMovies,
  getTrendingMovies,
  searchMovies
} from "../services/tmdbService.js";

export async function homeCollections(req, res, next) {
  try {
    const [trending, topRated, recent] = await Promise.all([
      getTrendingMovies(),
      getTopRatedMovies(),
      getRecentlyReleasedMovies()
    ]);

    res.json({
      featured: trending.results?.[0],
      rows: [
        { title: "Trending Now", movies: trending.results || [] },
        { title: "Top Rated", movies: topRated.results || [] },
        { title: "Recently Released", movies: recent.results || [] }
      ]
    });
  } catch (error) {
    next(error);
  }
}

export async function listMovies(req, res, next) {
  try {
    const { query, page, genre, rating, sortBy, releaseFrom, releaseTo } = req.query;
    const data = query
      ? await searchMovies(query, page)
      : await discoverMovies({ page, genre, rating, sortBy, releaseFrom, releaseTo });

    res.json(data);
  } catch (error) {
    next(error);
  }
}

export async function movieDetails(req, res, next) {
  try {
    const movie = await getMovieDetails(req.params.id);
    res.json(movie);
  } catch (error) {
    next(error);
  }
}

export async function movieGenres(req, res, next) {
  try {
    res.json({ genres: await getGenres() });
  } catch (error) {
    next(error);
  }
}
