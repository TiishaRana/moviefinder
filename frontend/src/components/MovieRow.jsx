import MovieCard from "./MovieCard.jsx";
import SkeletonGrid from "./SkeletonGrid.jsx";

export default function MovieRow({ title, movies = [], isLoading, onAdd }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">{title}</h2>
      {isLoading ? (
        <SkeletonGrid horizontal />
      ) : (
        <div className="poster-scroll mt-4 flex gap-4 overflow-x-auto pb-4">
          {movies.map((movie) => (
            <div key={movie.id} className="w-40 shrink-0 sm:w-48">
              <MovieCard movie={movie} onAdd={onAdd} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
