export default function SkeletonGrid({ count = 10, horizontal = false }) {
  const items = Array.from({ length: count });
  const className = horizontal
    ? "mt-4 flex gap-4 overflow-hidden"
    : "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";

  return (
    <div className={className}>
      {items.map((_, index) => (
        <div key={index} className="aspect-[2/3] w-full min-w-40 animate-pulse rounded bg-white/10" />
      ))}
    </div>
  );
}
