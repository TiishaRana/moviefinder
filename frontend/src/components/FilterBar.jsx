import { SlidersHorizontal } from "lucide-react";
import { useGenres } from "../hooks/useMovies.js";

export default function FilterBar({ filters, setFilters }) {
  const { data: genres = [] } = useGenres();

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value, page: 1 }));
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 rounded border border-white/10 bg-white/[0.04] p-3">
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200">
        <SlidersHorizontal size={17} /> Filters
      </span>
      <select
        value={filters.genre || ""}
        onChange={(event) => updateFilter("genre", event.target.value)}
        className="h-10 rounded border border-white/10 bg-panel px-3 text-sm"
      >
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
      <select
        value={filters.sortBy || "popularity.desc"}
        onChange={(event) => updateFilter("sortBy", event.target.value)}
        className="h-10 rounded border border-white/10 bg-panel px-3 text-sm"
      >
        <option value="popularity.desc">Most popular</option>
        <option value="vote_average.desc">Highest rated</option>
        <option value="primary_release_date.desc">Newest first</option>
      </select>
      <label className="flex items-center gap-2 text-sm text-slate-300">
        Rating
        <input
          type="range"
          min="0"
          max="9"
          step="0.5"
          value={filters.rating || 0}
          onChange={(event) => updateFilter("rating", event.target.value)}
          className="accent-accent"
        />
        <span className="w-8 text-right">{filters.rating || 0}+</span>
      </label>
    </div>
  );
}
