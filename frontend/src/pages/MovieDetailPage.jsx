import YouTube from "react-youtube";
import { Heart, Star } from "lucide-react";
import { useParams } from "react-router-dom";
import { imageUrl } from "../api/client.js";
import MovieRow from "../components/MovieRow.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { useAddWatchlist, useMovieDetails } from "../hooks/useMovies.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function MovieDetailPage() {
  const { id } = useParams();
  const { data: movie, isLoading, error } = useMovieDetails(id);
  const addWatchlist = useAddWatchlist();
  const { user } = useAuth();
  const trailer = movie?.videos?.results?.find((video) => video.site === "YouTube" && video.type === "Trailer");

  if (isLoading) {
    return <SkeletonGrid count={5} />;
  }

  if (error) {
    return <p className="text-red-300">{error.response?.data?.message || error.message}</p>;
  }

  return (
    <div>
      <section
        className="rounded bg-cover bg-center p-6 sm:p-10"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(7,8,12,0.98), rgba(7,8,12,0.72), rgba(7,8,12,0.28)), url(${imageUrl(movie.backdrop_path, "original")})`
        }}
      >
        <div className="flex flex-col gap-8 md:flex-row">
          <img src={imageUrl(movie.poster_path)} alt={`${movie.title} poster`} className="w-52 rounded border border-white/10 object-cover shadow-2xl" />
          <div className="max-w-3xl self-end">
            <h1 className="text-4xl font-black sm:text-6xl">{movie.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Star size={16} fill="currentColor" /> {movie.vote_average?.toFixed(1)}
              </span>
              <span>{movie.release_date}</span>
              {movie.genres?.map((genre) => (
                <span key={genre.id} className="rounded-full bg-white/10 px-3 py-1">
                  {genre.name}
                </span>
              ))}
            </div>
            <p className="mt-5 text-slate-200">{movie.overview}</p>
            {user ? (
              <button
                type="button"
                onClick={() => addWatchlist.mutate(movie)}
                className="mt-6 inline-flex items-center gap-2 rounded bg-accent px-5 py-3 font-bold text-white shadow-glow"
              >
                <Heart size={18} /> Add to Watchlist
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {trailer ? (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Trailer</h2>
          <div className="aspect-video overflow-hidden rounded border border-white/10 bg-black">
            <YouTube videoId={trailer.key} className="h-full w-full" iframeClassName="h-full w-full" />
          </div>
        </section>
      ) : null}

      {movie.credits?.cast?.length ? (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Cast</h2>
          <div className="poster-scroll flex gap-4 overflow-x-auto pb-4">
            {movie.credits.cast.slice(0, 14).map((person) => (
              <div key={person.cast_id} className="w-28 shrink-0">
                <img src={imageUrl(person.profile_path, "w185")} alt={person.name} className="aspect-[2/3] rounded object-cover" />
                <p className="mt-2 text-sm font-semibold">{person.name}</p>
                <p className="text-xs text-slate-400">{person.character}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {movie.recommendations?.results?.length ? (
        <MovieRow title="More like this" movies={movie.recommendations.results} onAdd={user ? (item) => addWatchlist.mutate(item) : undefined} />
      ) : null}
    </div>
  );
}
