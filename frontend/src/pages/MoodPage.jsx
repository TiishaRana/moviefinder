import { Sparkles } from "lucide-react";
import { useState } from "react";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import { useAddWatchlist, useMoodSearch } from "../hooks/useMovies.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function MoodPage() {
  const [mood, setMood] = useState("");
  const moodSearch = useMoodSearch();
  const addWatchlist = useAddWatchlist();
  const { user } = useAuth();

  function handleSubmit(event) {
    event.preventDefault();
    moodSearch.mutate(mood);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <section className="py-12 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded bg-accent shadow-glow">
          <Sparkles />
        </div>
        <h1 className="mt-5 text-4xl font-black sm:text-5xl">Describe your movie mood</h1>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded border border-accent/60 bg-white/[0.04] p-2 shadow-glow sm:flex-row">
          <input
            value={mood}
            onChange={(event) => setMood(event.target.value)}
            placeholder="Slow-burn mystery with rainy-night atmosphere..."
            className="min-h-14 flex-1 rounded bg-transparent px-4 outline-none placeholder:text-slate-500"
          />
          <button type="submit" className="rounded bg-accent px-6 py-3 font-bold text-white" disabled={moodSearch.isPending}>
            Find movies
          </button>
        </form>
      </section>

      {moodSearch.isPending ? <SkeletonGrid /> : null}

      {moodSearch.data ? (
        <section>
          <div className="mb-4 rounded border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300">
            <strong className="text-white">Mood read:</strong> {moodSearch.data.parsedMood.tone} - {moodSearch.data.parsedMood.explanation}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {moodSearch.data.results.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                reason={movie.moodTone}
                onAdd={user ? (item) => addWatchlist.mutate(item) : undefined}
              />
            ))}
          </div>
        </section>
      ) : null}

      {moodSearch.error ? <p className="text-center text-sm text-red-300">{moodSearch.error.response?.data?.message || moodSearch.error.message}</p> : null}
    </div>
  );
}
