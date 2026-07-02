import axios from "axios";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 20000
});

tmdb.interceptors.request.use((config) => {
  config.params = {
    api_key: process.env.TMDB_API_KEY,
    language: "en-US",
    ...config.params
  };
  return config;
});

function requireTmdbKey() {
  if (!process.env.TMDB_API_KEY) {
    const error = new Error("TMDB_API_KEY is missing. Add it to backend/.env.");
    error.statusCode = 500;
    throw error;
  }
}

export async function getTrendingMovies() {
  requireTmdbKey();
  const { data } = await tmdb.get("/trending/movie/week");
  return data;
}

export async function getTopRatedMovies(page = 1) {
  requireTmdbKey();
  const { data } = await tmdb.get("/movie/top_rated", { params: { page } });
  return data;
}

export async function getRecentlyReleasedMovies(page = 1) {
  requireTmdbKey();
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await tmdb.get("/discover/movie", {
    params: {
      page,
      sort_by: "primary_release_date.desc",
      "primary_release_date.lte": today,
      "vote_count.gte": 50
    }
  });
  return data;
}

export async function searchMovies(query, page = 1) {
  requireTmdbKey();
  const { data } = await tmdb.get("/search/movie", {
    params: { query, page, include_adult: false }
  });
  return data;
}

export async function discoverMovies(filters = {}) {
  requireTmdbKey();
  const { data } = await tmdb.get("/discover/movie", {
    params: {
      include_adult: false,
      page: filters.page || 1,
      sort_by: filters.sortBy || "popularity.desc",
      with_genres: filters.genre || filters.with_genres,
      "vote_average.gte": filters.rating,
      "primary_release_date.gte": filters.releaseFrom,
      "primary_release_date.lte": filters.releaseTo,
      with_keywords: filters.keywords || filters.with_keywords
    }
  });
  return data;
}

export async function getMovieDetails(id) {
  requireTmdbKey();
  const { data } = await tmdb.get(`/movie/${id}`, {
    params: { append_to_response: "videos,credits,recommendations" }
  });
  return data;
}

export async function getGenres() {
  requireTmdbKey();
  const { data } = await tmdb.get("/genre/movie/list");
  return data.genres;
}

export function imageUrl(path, size = "w500") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
