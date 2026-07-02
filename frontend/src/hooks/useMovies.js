import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";

export function useHomeMovies() {
  return useQuery({
    queryKey: ["movies", "home"],
    queryFn: async () => {
      const { data } = await api.get("/movies/home");
      return data;
    }
  });
}

export function useGenres() {
  return useQuery({
    queryKey: ["genres"],
    queryFn: async () => {
      const { data } = await api.get("/movies/genres");
      return data.genres;
    }
  });
}

export function useMovieSearch(filters) {
  return useQuery({
    queryKey: ["movies", filters],
    queryFn: async () => {
      const { data } = await api.get("/movies", { params: filters });
      return data;
    }
  });
}

export function useMovieDetails(id) {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: async () => {
      const { data } = await api.get(`/movies/${id}`);
      return data;
    },
    enabled: Boolean(id)
  });
}

export function useMoodSearch() {
  return useMutation({
    mutationFn: async (mood) => {
      const { data } = await api.post("/mood/search", { mood });
      return data;
    }
  });
}

export function useWatchlist() {
  return useQuery({
    queryKey: ["watchlist"],
    queryFn: async () => {
      const { data } = await api.get("/watchlist");
      return data.items;
    }
  });
}

export function useAddWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (movie) => {
      const payload = {
        tmdbId: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        backdropPath: movie.backdrop_path,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
        overview: movie.overview
      };
      const { data } = await api.post("/watchlist", payload);
      return data.item;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["watchlist"] })
  });
}

export function useRemoveWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (tmdbId) => api.delete(`/watchlist/${tmdbId}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["watchlist"] })
  });
}
