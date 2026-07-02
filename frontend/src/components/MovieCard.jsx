import { Heart, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { imageUrl } from "../api/client.js";

export default function MovieCard({ movie, onAdd, onRemove, reason }) {
  const id = movie.id || movie.tmdbId;
  const posterPath = movie.poster_path || movie.posterPath;
  const title = movie.title || "Untitled";
  const rating = movie.vote_average ?? movie.voteAverage;

  return (
    <article className="group relative aspect-[2/3] w-full overflow-hidden rounded border border-white/10 bg-panel">
      <Link to={`/movies/${id}`} className="absolute inset-0">
        <img
          src={imageUrl(posterPath)}
          alt={`${title} poster`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="line-clamp-2 text-sm font-bold">{title}</h3>
          {reason ? <p className="mt-1 line-clamp-2 text-xs text-teal-200">{reason}</p> : null}
        </div>
      </Link>

      {rating ? (
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-1 text-xs font-bold text-amber-300">
          <Star size={13} fill="currentColor" /> {Number(rating).toFixed(1)}
        </span>
      ) : null}

      {onAdd ? (
        <button
          type="button"
          onClick={() => onAdd(movie)}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-accent text-white opacity-0 shadow-glow transition group-hover:opacity-100"
          title="Add to watchlist"
        >
          <Heart size={17} />
        </button>
      ) : null}

      {onRemove ? (
        <button
          type="button"
          onClick={() => onRemove(id)}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white opacity-0 transition group-hover:opacity-100"
          title="Remove from watchlist"
        >
          <Trash2 size={17} />
        </button>
      ) : null}
    </article>
  );
}
