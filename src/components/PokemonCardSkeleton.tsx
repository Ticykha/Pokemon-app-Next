export default function PokemonCardSkeleton() {
  return (
    <article className="pokemon-card skeleton-card">
      <div className="skeleton-number"></div>
      <div className="pokemon-art skeleton-art"></div>
      <div className="skeleton-name"></div>
    </article>
  );
}