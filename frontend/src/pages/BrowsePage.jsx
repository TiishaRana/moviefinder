import { Play } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { imageUrl } from "../api/client.js";
import FilterBar from "../components/FilterBar.jsx";
import MovieCard from "../components/MovieCard.jsx";
import MovieRow from "../components/MovieRow.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { useAddWatchlist, useHomeMovies, useMovieSearch } from "../hooks/useMovies.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function BrowsePage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [filters, setFilters] = useState({ query, page: 1, sortBy: "popularity.desc", rating: 0 });
  const { user } = useAuth();
  const addWatchlist = useAddWatchlist();
  const home = useHomeMovies();
  const movies = useMovieSearch({ ...filters, query });

  const featured = home.data?.featured;
  const rows = home.data?.rows || [];
  const showSearchGrid = query || filters.genre || Number(filters.rating) > 0 || filters.sortBy !== "popularity.desc";

  const heroStyle = useMemo(
    () => ({
      backgroundImage: featured?.backdrop_path
        ? `linear-gradient(90deg, rgba(7,8,12,0.98) 0%, rgba(7,8,12,0.72) 45%, rgba(7,8,12,0.22) 100%), url(${imageUrl(featured.backdrop_path, "original")})`
        : undefined
    }),
    [featured]
  );

  function handleAdd(movie) {
    if (user) {
      addWatchlist.mutate(movie);
    }
  }

  return (
    <div>
      <section
        className="min-h-[30rem] rounded bg-cover bg-center p-6 sm:p-10"
        style={heroStyle}
      >
        <div className="flex min-h-[24rem] max-w-2xl flex-col justify-end">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-accent">Featured tonight</p>
          <h1 className="mt-3 text-4xl font-black sm:text-6xl">{featured?.title || "Find your next movie"}</h1>
          <p className="mt-4 line-clamp-3 max-w-xl text-slate-300">{featured?.overview}</p>
          {featured ? (
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/movies/${featured.id}`} className="inline-flex items-center gap-2 rounded bg-accent px-5 py-3 text-sm font-bold text-white shadow-glow">
                <Play size={17} fill="currentColor" /> Details
              </Link>
              <Link to="/mood" className="rounded border border-white/15 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                Mood search
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <FilterBar filters={filters} setFilters={setFilters} />

      {showSearchGrid ? (
        <section className="mt-8">
          <h2 className="text-xl font-bold">{query ? `Results for "${query}"` : "Browse results"}</h2>
          {movies.error ? (
            <p className="mt-4 rounded border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-100">
              Movie data could not load from TMDB right now. Check your internet connection, VPN/firewall, and TMDB API key.
            </p>
          ) : null}
          {movies.isLoading ? (
            <div className="mt-4">
              <SkeletonGrid />
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {(movies.data?.results || []).map((movie) => (
                <MovieCard key={movie.id} movie={movie} onAdd={handleAdd} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {home.error ? (
            <p className="mt-8 rounded border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-100">
              Movie rows could not load from TMDB right now. Check your internet connection, VPN/firewall, and TMDB API key.
            </p>
          ) : null}
          {home.isLoading ? <MovieRow title="Loading movies" isLoading /> : null}
          {rows.map((row) => (
            <MovieRow key={row.title} title={row.title} movies={row.movies} isLoading={home.isLoading} onAdd={handleAdd} />
          ))}
        </>
      )}
    </div>
  );
}
