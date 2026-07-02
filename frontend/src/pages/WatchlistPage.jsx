import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { useRemoveWatchlist, useWatchlist } from "../hooks/useMovies.js";

export default function WatchlistPage() {
  const { data: items = [], isLoading } = useWatchlist();
  const removeWatchlist = useRemoveWatchlist();

  if (isLoading) {
    return <SkeletonGrid />;
  }

  if (!items.length) {
    return (
      <section className="mx-auto max-w-xl py-24 text-center">
        <h1 className="text-3xl font-black">Your watchlist is empty</h1>
        <p className="mt-3 text-slate-400">Browse movies to add some favorites for later.</p>
        <Link to="/browse" className="mt-6 inline-block rounded bg-accent px-5 py-3 font-bold text-white">
          Browse movies
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-black">Watchlist</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((movie) => (
          <MovieCard key={movie.tmdbId} movie={movie} onRemove={(tmdbId) => removeWatchlist.mutate(tmdbId)} />
        ))}
      </div>
    </section>
  );
}
